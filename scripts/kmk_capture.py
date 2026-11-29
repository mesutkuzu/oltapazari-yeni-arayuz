"""Read public KMK pages and assets. Never sends cookies, credentials or writes."""
import concurrent.futures as futures
import hashlib
import json
from pathlib import Path
import re
import time
from urllib.parse import urljoin, urlsplit, unquote
import requests
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://www.oltapazari.com.tr'
OUT = ROOT / '.local/kmk'
HEADERS = {'User-Agent': 'Mozilla/5.0 (compatible; OltaPazariLocalPreview/1.0)', 'Referer': BASE+'/'}

def fetch(url):
    response = requests.get(url, headers=HEADERS, timeout=40)
    response.raise_for_status()
    if b'Connection Refused!' in response.content:
        raise ValueError('Origin returned its connection refusal page')
    return response

def key(url):
    p = urlsplit(urljoin(BASE, url))
    return p.path + ('?' + p.query if p.query else '')

def local_url(value, base=BASE):
    p = urlsplit(urljoin(base, value))
    if p.hostname not in ('www.oltapazari.com.tr', 'oltapazari.com.tr'):
        return None
    return p.path + ('?' + p.query if p.query else '')

def asset_file(url):
    return 'assets/' + hashlib.sha256(url.encode()).hexdigest()[:24] + Path(unquote(urlsplit(url).path)).suffix.lower()

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    home = BeautifulSoup(fetch(BASE + '/').content, 'html.parser')
    paths = ['/', '/giris', '/kayitol', '/sepetim', '/hesabim', '/satici-ol',
             '/magaza/magaza-giris', '/magaza/magaza-kayitol', '/magazalar', '/markalar',
             '/hakkimizda', '/iletisim', '/destek-merkezi', '/sikca-sorulan-sorular',
             '/iptal-ve-iade-politikasi', '/gizlilik-politikasi', '/uyelik-sozlesmesi',
             '/magaza-sozlesmesi', '/desi-hesaplama', '/blog', '/teklif',
             '/indirimli-urunler', '/cok-satan-urunler', '/en-cok-goruntulenenler', '/yeni-gelenler',
             '/arama?w=shimano', '/arama?w=olmayanurunxyz']
    # Canonical hook category paths observed in the parent category sidebar.
    paths += ['/tekli-olta-igneleri', '/uclu-olta-igneleri', '/offset-worm-igneleri', '/jigging-assist-igneleri', '/jighead-igneleri', '/hazir-jigheadler']
    paths += [a['href'] for a in home.select('header .megamenu > a[href]')]
    paths += list(dict.fromkeys(a['href'] for a in home.select('.product-name a[href]')))[:10]
    paths += list(dict.fromkeys(a['href'] for a in home.select('.storeTitle a[href]')))[:5]
    # Actual category/discipline/promotion destinations, without guessing their slugs.
    paths += [a['href'] for a in home.select('.storyCarousel a[href], .storyCarouselDisiplinler a[href], .metro_1 a[href]')]
    paths += [a['href'] for a in home.select('a[href]') if a['href'].startswith('/') and not a['href'].startswith('//') and not a['href'].startswith(('/cikis', '/magaza/magaza-cikis', '/includes/', '/OAsystem/')) and not re.search(r'\.(xml|pdf|jpg|png|webp|svg)$', a['href'])]
    paths = list(dict.fromkeys(p for p in paths if p.startswith('/') and not p.startswith('//')))
    pages, errors, assets, inventory = {}, [], set(), {}

    def capture(path):
        r = fetch(BASE + path)
        soup = BeautifulSoup(r.content, 'html.parser')
        if not soup.body or len(soup.body.get_text(' ', strip=True)) < 50:
            raise ValueError('No substantial page body')
        if soup.select_one('#loader #message') and 'Site harici aramalar' in soup.get_text():
            raise ValueError('KMK external-search guard returned an error page')
        return path, r, soup

    with futures.ThreadPoolExecutor(max_workers=4) as pool:
        jobs = {pool.submit(capture, p): p for p in paths}
        for job in futures.as_completed(jobs):
            try:
                path, response, soup = job.result()
                filename = 'pages/' + hashlib.sha256(path.encode()).hexdigest()[:20] + '.html'
                (OUT / filename).parent.mkdir(exist_ok=True)
                (OUT / filename).write_text(str(soup), encoding='utf8')
                links = []
                for a in soup.select('a[href]'):
                    href = local_url(a['href'], response.url)
                    if href and not a['href'].startswith('#'):
                        links.append(href)
                        inventory.setdefault(href, a.get_text(' ', strip=True)[:160])
                for e in soup.select('link[rel=stylesheet], img, script[src], source'):
                    val = e.get('href') if e.name == 'link' else e.get('data-original') or e.get('data-src') or e.get('src')
                    if val and not val.startswith('data:'):
                        url = local_url(val, response.url)
                        if url: assets.add(url.split('?')[0])
                        elif e.name == 'img' and urlsplit(urljoin(response.url, val)).hostname == 'oltapazari.bahtiyar.me':
                            assets.add(urljoin(response.url, val))
                for e in soup.select('[style], style'):
                    for val in re.findall(r'url\([\s\'"]*([^\)\'"\s]+)', e.get('style', '') + e.get_text()):
                        url = local_url(val, response.url)
                        if url: assets.add(url.split('?')[0])
                pages[path] = {'file': filename, 'title': soup.title.get_text() if soup.title else path,
                    'bodyClasses': soup.body.get('class', []), 'finalPath': key(response.url),
                    'sha256': hashlib.sha256(str(soup).encode()).hexdigest(),
                    'forms': [{'id': f.get('id'), 'method': f.get('method', 'get'), 'action': f.get('action', '')} for f in soup.select('form')],
                    'links': sorted(set(links))}
                print('PAGE', path, flush=True)
            except Exception as exc:
                errors.append({'path': jobs[job], 'error': str(exc)})
                print('FAIL', jobs[job], str(exc), flush=True)

    asset_map = {}
    old_manifest = OUT / 'manifest.json'
    if old_manifest.exists(): asset_map.update(json.loads(old_manifest.read_text()).get('assets', {}))
    def download(path):
        filename = asset_file(path)
        dest = OUT / filename
        if dest.exists(): return path, filename, dest.read_bytes()
        r = fetch(urljoin(BASE, path))
        dest.parent.mkdir(exist_ok=True)
        dest.write_bytes(r.content)
        return path, filename, r.content

    for depth in range(3):
        pending = sorted(assets - set(asset_map) - {e.get('asset') for e in errors})
        if not pending: break
        print('ASSETS', depth, len(pending), flush=True)
        with futures.ThreadPoolExecutor(max_workers=6) as pool:
            jobs = {pool.submit(download, p): p for p in pending}
            for job in futures.as_completed(jobs):
                try:
                    path, filename, content = job.result()
                    asset_map[path] = filename
                    if path.endswith('.css'):
                        for val in re.findall(r'url\([\s\'"]*([^\)\'"\s]+)', content.decode('utf8', errors='replace')):
                            if not val.startswith('data:'):
                                url = local_url(val, BASE + path)
                                if url: assets.add(url.split('?')[0])
                except Exception as exc:
                    errors.append({'asset': jobs[job], 'error': str(exc)})

    manifest = {'capturedAt': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
        'source': BASE, 'session': 'anonymous; no cookies; read-only GET', 'pages': pages,
        'assets': asset_map, 'errors': errors, 'links': inventory}
    (OUT / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2))
    public = {k: v for k, v in manifest.items() if k != 'assets'}
    public['assetCount'] = len(asset_map)
    for value in public['pages'].values(): value.pop('file', None)
    (ROOT / 'docs/kmk/capture-inventory.json').write_text(json.dumps(public, ensure_ascii=False, indent=2))
    print('DONE', len(pages), 'pages', len(asset_map), 'assets', len(errors), 'errors', flush=True)

if __name__ == '__main__': main()
