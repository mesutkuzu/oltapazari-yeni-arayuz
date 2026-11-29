"""Offline KMK visual preview. No upstream proxy and no write endpoints."""
import argparse
import html
import hashlib
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
import json
import mimetypes
from pathlib import Path
import re
from urllib.parse import urlsplit, unquote, urljoin, parse_qs, urlencode
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
import sys
sys.path.insert(0,str(ROOT/'scripts'))
import kmk_catalog
CACHE = ROOT / '.local/kmk'
MANIFEST = json.loads((CACHE / 'manifest.json').read_text()) if (CACHE / 'manifest.json').exists() else None

def current_manifest():
    manifest = json.loads((CACHE / 'manifest.json').read_text())
    imported = CACHE / 'fixture-index.json'
    if imported.exists(): manifest['pages'].update(json.loads(imported.read_text()))
    return manifest

def rewrite_css(text, source):
    def replace(match):
        raw = match.group(1).strip(' \t\r\n\'"')
        if raw.startswith('data:'): return match.group(0)
        target = urlsplit(urljoin('https://www.oltapazari.com.tr' + source, raw)).path
        if target in MANIFEST['assets']:
            return 'url("/__asset' + target + '")'
        return 'url("/__missing-asset")'
    return re.sub(r'url\(([^)]+)\)', replace, text)

def render(path, mode, prefix=None):
    pages=current_manifest()['pages']
    parsed=urlsplit(path);params=parse_qs(parsed.query,keep_blank_values=True)
    dynamic=parsed.path=='/arama' or (parsed.query and parsed.path in pages and 'prg-category' in pages[parsed.path].get('bodyClasses',[]))
    page = pages.get(('/balikcilik' if parsed.path=='/arama' else parsed.path) if dynamic else path)
    if not page: return None
    soup = BeautifulSoup((CACHE / page['file']).read_text(), 'html.parser')
    if dynamic:
        try: rows=kmk_catalog.select(params,'/balikcilik' if parsed.path=='/arama' else parsed.path)
        except ValueError:rows=[]
        products=soup.select_one('#main .content .products')
        if products:
            products.clear()
            for product in rows:
                card=BeautifulSoup(product['html'],'html.parser').select_one('.product')
                if card:products.append(card)
            if not rows:
                empty=soup.new_tag('p',attrs={'class':'op-empty-results'});empty.string='Bu seçimle ürün bulunamadı. Farklı bir kelime veya filtre deneyebilirsin.';products.append(empty)
            heading=soup.select_one('h1') or soup.new_tag('h1',attrs={'class':'op-catalog-heading'});query=params.get('w',params.get('s',['']))[0];heading.string=('“'+query+'” için ürünler') if query else page.get('title','Ürünler');
            if not heading.parent:products.insert_before(heading)
            count=soup.new_tag('p',attrs={'class':'op-catalog-count'});count.string=f'{len(rows)} ürün · Önizleme kataloğu';products.insert_before(count)
            for element in soup.select('#main .pagination, #main .pagination-box'):element.decompose()
    if page.get('fixture'):
        shell = BeautifulSoup((CACHE / MANIFEST['pages']['/']['file']).read_text(), 'html.parser')
        source_main = soup.select_one('#main')
        target_main = shell.select_one('#main')
        if source_main and target_main: target_main.replace_with(source_main)
        shell.body['class'] = page['bodyClasses']
        user = shell.select_one('.user-variable-area')
        if user: user.string = 'Örnek Kullanıcı'
        shell.title.string = page['title']
        soup = shell
    if prefix is None: prefix = '/__kmk/' + mode
    # Site scripts can perform financial/account writes. They are evidence only here.
    # The production package does NOT contain this sanitizer or the offline runtime.
    for e in soup.select('script, iframe, object, embed, base, meta[http-equiv=refresh], link[href*="fonts.googleapis."], link[href*="fonts.gstatic."]'): e.decompose()
    for e in soup.find_all(True):
        for attr in list(e.attrs):
            if attr.lower().startswith('on'): del e[attr]
            if attr in ('height', 'width') and str(e.get(attr, '')).strip().lower() == 'auto': del e[attr]
        if e.get('type') == 'hidden' and re.search(r'token|csrf|session|password', e.get('name', ''), re.I):
            e['value'] = ''
        for attr in ['src', 'href', 'action', 'poster', 'data-original', 'data-src']:
            value = e.get(attr)
            if not value or value.startswith(('#', 'data:', 'mailto:', 'tel:')): continue
            if 'objectObject' in value or '[object Object]' in value:
                e.attrs.pop(attr, None); continue
            if value.startswith('javascript:'):
                e[attr] = '#'; continue
            target = urlsplit(urljoin('https://www.oltapazari.com.tr' + page.get('sourcePath', path), value))
            if target.hostname not in ['oltapazari.com.tr', 'www.oltapazari.com.tr']:
                if e.name == 'img' and attr in ('src','data-src','data-original') and target.geturl() in MANIFEST['assets']:
                    e[attr] = '/__remote/' + Path(MANIFEST['assets'][target.geturl()]).name
                    continue
                if attr != 'href': e.attrs.pop(attr, None)
                else: e['data-external'] = 'true'
                continue
            target_path = target.path + ('?' + target.query if target.query else '')
            if e.name == 'a' or attr == 'action': e[attr] = prefix + target_path + ('#' + target.fragment if target.fragment else '')
            else: e[attr] = '/__asset' + target.path
        if e.has_attr('srcset'): del e['srcset']
        if e.has_attr('style'): e['style'] = rewrite_css(e['style'], path)
        if e.name == 'style': e.string = rewrite_css(e.get_text(), path)
        if e.name == 'a': e.attrs.pop('target', None)
    for e in soup.select('meta[name=robots]'): e.decompose()
    meta = soup.new_tag('meta', attrs={'name': 'robots', 'content': 'noindex,nofollow'})
    soup.head.append(meta)
    for src in ['/kmk/preview/offline.css'] + (['/kmk/theme/oltapazari.css'] if mode == 'new' else []):
        version='?v='+hashlib.sha256((ROOT/src.lstrip('/')).read_bytes()).hexdigest()[:12]
        soup.head.append(soup.new_tag('link', rel='stylesheet', href=src+version))
    # The same theme JS and CSS are loaded by the panel installation snippet.
    if mode == 'new':
        for library in ['jquery-3.6.2.min.js','bootstrap-3.4.1.min.js','slick_image_gallery/js/slick.js']:
            soup.head.append(soup.new_tag('script',src='/__asset/theme/progressive/component/'+library))
        soup.body.append(soup.new_tag('script', src='/kmk/theme/oltapazari.js'))
        soup.body.append(soup.new_tag('script', src='/kmk/preview/presentation.js'))
        soup.body['data-preview-ui']='native-presentation'
    if mode == 'new':soup.body.append(soup.new_tag('script',src='/kmk/preview/simulation.js'))
    soup.body.append(soup.new_tag('script', src='/kmk/preview/offline.js'))
    soup.body['data-preview-route'] = path
    soup.body['data-preview-mode'] = mode
    soup.body['data-preview-prefix'] = prefix
    if page.get('fixture'):
        soup.body['data-preview-fixtures'] = json.dumps({v['sourcePath']: k for k, v in current_manifest()['pages'].items() if v.get('fixture')})
        soup.body['data-preview-source'] = page['sourcePath']
    return str(soup).encode()

class Handler(BaseHTTPRequestHandler):
    def do_HEAD(self):
        self.send_response(200 if self.path == '/' else 405)
        self.end_headers()

    def reply(self, data, content_type='text/html; charset=utf-8', status=200):
        self.send_response(status)
        self.send_header('Content-Type', content_type)
        self.send_header('Content-Length', str(len(data)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; form-action 'self'; frame-src 'self'; object-src 'none'; base-uri 'none'")
        self.end_headers(); self.wfile.write(data)

    def blocked_write(self): self.reply(b'{"error":"Offline preview: commerce writes are disabled"}', 'application/json', 405)
    def do_POST(self):
        if self.path != '/__fixture-import': return self.blocked_write()
        if self.headers.get('Origin') != f'http://127.0.0.1:{self.server.server_port}' or not self.headers.get('Content-Type', '').startswith('application/json'):
            return self.reply(b'Forbidden', 'text/plain', 403)
        length = int(self.headers.get('Content-Length', '0'))
        if length <= 0 or length > 2_000_000: return self.reply(b'Invalid length', 'text/plain', 400)
        try:
            payload = json.loads(self.rfile.read(length))
            identifier = payload['id']
            if not re.fullmatch(r'buyer-[a-z-]{2,40}', identifier): raise ValueError('Invalid fixture ID')
            soup = BeautifulSoup(payload['html'], 'html.parser')
            main = soup.select_one('#main')
            if not main: raise ValueError('Missing #main')
            for e in soup.select('script,iframe,object,embed'): e.decompose()
            for e in soup.find_all(True):
                for attr in list(e.attrs):
                    if attr.startswith(('on', 'data-')): del e[attr]
                if e.name in ['input', 'textarea']: e['value'] = ''
                if e.name == 'textarea': e.clear()
            filename = 'fixtures/' + identifier + '.html'
            (CACHE / 'fixtures').mkdir(exist_ok=True)
            (CACHE / filename).write_text(str(main))
            index_path = CACHE / 'fixture-index.json'
            index = json.loads(index_path.read_text()) if index_path.exists() else {}
            route = '/__fixture/' + identifier
            index[route] = {'file': filename, 'title': 'Girişli şablon · ' + payload['label'], 'fixture': True,
                'bodyClasses': [v for v in payload['bodyClasses'] if re.fullmatch(r'[a-zA-Z0-9_-]+', v)],
                'sourcePath': payload['sourcePath'], 'privacy': 'Personal values, table rows and inline handlers removed before import'}
            index_path.write_text(json.dumps(index, ensure_ascii=False, indent=2))
            return self.reply(json.dumps({'ok': True, 'route': route}).encode(), 'application/json')
        except (ValueError, KeyError, TypeError) as exc:
            return self.reply(json.dumps({'error': str(exc)}).encode(), 'application/json', 400)
    do_PUT = blocked_write
    do_DELETE = blocked_write
    do_PATCH = blocked_write

    def do_GET(self):
        parsed = urlsplit(self.path)
        path = unquote(parsed.path)
        if path == '/__lab/':
            return self.reply((ROOT / 'kmk/preview/index.html').read_bytes())
        route = parsed.path + ('?' + parsed.query if parsed.query else '')
        if path == '/' or not path.startswith(('/__', '/kmk/', '/assets/')):
            pages=current_manifest()['pages']
            fixtures={v.get('sourcePath'): k for k,v in pages.items() if v.get('fixture')}
            source=fixtures.get(route,route)
            if source in pages or path=='/arama' or (parsed.query and path in pages and 'prg-category' in pages[path].get('bodyClasses',[])):
                return self.reply(render(source,'new',prefix=''))
            return self.reply(('<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/kmk/preview/offline.css"><main class="offline-empty"><h1>Bu sayfanın yerel kaydı henüz yok.</h1><p>Canlı siteye istek gönderilmedi.</p><a href="/">Ana sayfaya dön</a></main></html>').encode(),status=404)
        if path == '/__catalog':
            products=[{k:v for k,v in item.items() if k not in ['html','routes']} for item in kmk_catalog.load()]
            for item in products:
                url=item['image']
                if url.startswith('/'):item['image']='/__asset'+url
                elif url in MANIFEST['assets']:item['image']='/__remote/'+Path(MANIFEST['assets'][url]).name
            return self.reply(json.dumps(products,ensure_ascii=False).encode(),'application/json')
        if path == '/__cart-template':
            data=render('/__fixture/buyer-cart','new',prefix='')
            return self.reply(data or b'No local cart template',status=200 if data else 404)
        if path == '/__manifest':
            manifest = current_manifest()
            summary = {'capturedAt': manifest['capturedAt'], 'pages': manifest['pages'], 'assetCount': len(manifest['assets']), 'errors': manifest['errors']}
            return self.reply(json.dumps(summary, ensure_ascii=False).encode(), 'application/json')
        if path == '/__compat-runtime.js':
            source=(CACHE/MANIFEST['assets']['/theme/progressive/component/main.js']).read_text()
            start=source.index('function carousel()')
            end=source.index('function thumblist()',start)
            runtime=source[start:end]+'''\ndocument.addEventListener('DOMContentLoaded',function(){carousel();document.body.dataset.compatInitialized=String(jQuery('.carousel-box .carousel').filter(function(){return jQuery(this).data('_cfs_isCarousel');}).length);});'''
            return self.reply(runtime.encode(),'text/javascript; charset=utf-8')
        if path == '/__compat/new/':
            soup=BeautifulSoup(render('/','new'),'html.parser')
            for name in ['jquery-migrate-3.4.0.min.js','jquery.touchSwipe.min.js','jquery.carouFredSel-6.2.1-packed.js']:
                soup.head.append(soup.new_tag('script',src='/__asset/theme/progressive/component/'+name))
            soup.body['data-preview-compat']='true'
            soup.body.append(soup.new_tag('script',src='/__compat-runtime.js'))
            return self.reply(str(soup).encode())
        match = re.match(r'^/__kmk/(new|current)(/.*)$', parsed.path)
        if match:
            route = match[2] + ('?' + parsed.query if parsed.query else '')
            aliases={v.get('sourcePath'):k for k,v in current_manifest()['pages'].items() if v.get('fixture')}
            content = render(aliases.get(route,route) if match[1]=='new' else route, match[1])
            if content: return self.reply(content)
            safe = html.escape(route)
            return self.reply(('<!doctype html><html lang="tr"><meta charset="utf-8"><link rel="stylesheet" href="/kmk/preview/offline.css"><main class="offline-empty"><p>KMK ÖNİZLEME</p><h1>Bu durum henüz yakalanmadı.</h1><p><code>' + safe + '</code></p><p>Eksik sayfa başka bir sayfaymış gibi gösterilmez. Kaynak yakalama listesine bu adres eklenmelidir.</p><a href="/__kmk/' + match[1] + '/">Ana sayfaya dön</a></main></html>').encode(), status=404)
        if path.startswith('/__asset/'):
            source = path[len('/__asset'):]
            # Paths containing literal spaces must match URL-encoded capture keys too.
            asset = MANIFEST['assets'].get(source) or MANIFEST['assets'].get(parsed.path[len('/__asset'):])
            if asset:
                data = (CACHE / asset).read_bytes()
                if source.endswith('.css'): data = rewrite_css(data.decode('utf8', errors='replace'), source).encode()
                return self.reply(data, mimetypes.guess_type(source)[0] or 'application/octet-stream')
            return self.reply(b'', 'text/plain', 404)
        if path.startswith('/__remote/'):
            name=path.rsplit('/',1)[-1]
            if 'assets/'+name in MANIFEST['assets'].values():
                file=CACHE/'assets'/name
                return self.reply(file.read_bytes(),mimetypes.guess_type(name)[0] or 'application/octet-stream')
            return self.reply(b'', 'text/plain', 404)
        if path.startswith('/kmk/img/oltapazari/') or re.match(r'^/theme/[A-Za-z0-9_-]+/img/oltapazari/', path):
            name=path.rsplit('/',1)[-1]
            if name not in ['hero-coast-v1.jpg','hero-lake-v1.jpg','hero-boat-v1.jpg']:return self.reply(b'Not found','text/plain',404)
            relative='assets/home/'+name
        elif path.startswith('/kmk/fonts/op-'):
            relative = 'assets/fonts/' + path.rsplit('/', 1)[-1].removeprefix('op-')
        elif path.startswith(('/kmk/preview/', '/kmk/theme/', '/assets/fonts/')):
            relative = path[1:]
        else: return self.reply(b'Not found', 'text/plain', 404)
        file = (ROOT / relative).resolve()
        if ROOT not in file.parents or not file.is_file() or any(part.startswith('.') for part in file.relative_to(ROOT).parts):
            return self.reply(b'Not found', 'text/plain', 404)
        return self.reply(file.read_bytes(), mimetypes.guess_type(file.name)[0] or 'application/octet-stream')

if __name__ == '__main__':
    parser = argparse.ArgumentParser(); parser.add_argument('--port', type=int, default=4173)
    args = parser.parse_args()
    if not MANIFEST: raise SystemExit('Run python3 scripts/kmk_capture.py first')
    print(f'KMK preview: http://127.0.0.1:{args.port}/', flush=True)
    ThreadingHTTPServer(('127.0.0.1', args.port), Handler).serve_forever()
