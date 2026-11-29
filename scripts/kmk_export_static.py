"""Build a static, anonymous KMK preview for GitHub Pages.

The captured source HTML and assets remain in .local and are copied only into
the deployment artifact; they are never written into the Git checkout.
"""
import argparse
import importlib.util
import json
from pathlib import Path
import re
import shutil
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'dist'
CACHE = ROOT / '.local/kmk'
LINK_PREFIX = ''

spec = importlib.util.spec_from_file_location('kmk_serve', ROOT / 'scripts/kmk_serve.py')
serve = importlib.util.module_from_spec(spec)
spec.loader.exec_module(serve)
import sys
sys.path.insert(0, str(ROOT / 'scripts'))
import kmk_catalog


def with_base(path):
    if not LINK_PREFIX or path.startswith(('//', 'http://', 'https://', '#', 'mailto:', 'tel:', 'data:')):
        return path
    return LINK_PREFIX + path


def rewrite_html(html):
    html = re.sub(
        r'(<head[^>]*>)',
        r'\1<style>html.op-booting body{visibility:hidden}</style>'
        r'<script>document.documentElement.classList.add("op-booting");'
        r'setTimeout(function(){document.documentElement.classList.remove("op-booting")},2500)</script>',
        html,
        count=1,
        flags=re.I,
    )
    if LINK_PREFIX:
        html = re.sub(r'(\b(?:href|src|action|poster|data-src|data-original)=["\'])/(?!/)', lambda m: m.group(1) + LINK_PREFIX + '/', html)
        html = html.replace('url(/', 'url(' + LINK_PREFIX + '/')
        html = html.replace('url("/', 'url("' + LINK_PREFIX + '/')
        html = html.replace("url('/", "url('" + LINK_PREFIX + '/')
    html = html.replace('data-preview-prefix=""', 'data-preview-prefix="' + LINK_PREFIX + '"')
    return html


def copy_file(source, target):
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(source, target)


def asset_url(value):
    if value.startswith('/'):
        return with_base('/__asset' + value)
    if value in serve.MANIFEST['assets']:
        return with_base('/__remote/' + Path(urlsplit(value).path).name)
    return value


def write_route(route, html):
    path = urlsplit(route).path
    if not path.startswith('/'):
        return
    relative = path.lstrip('/')
    rewrite = rewrite_html(html)
    if not relative:
        target = OUT / 'index.html'
    else:
        target = OUT / relative / 'index.html'
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(rewrite, encoding='utf-8')
    # Some hosts serve extensionless URLs from route.html; keep both entry points.
    if relative:
        flat = OUT / (relative.rstrip('/') + '.html')
        flat.parent.mkdir(parents=True, exist_ok=True)
        flat.write_text(rewrite, encoding='utf-8')


def build():
    if not (CACHE / 'manifest.json').is_file():
        raise SystemExit('Run python3 scripts/kmk_capture.py first')
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()

    # Static runtime shared with the local preview.
    for relative in [
        'kmk/preview/offline.css', 'kmk/preview/offline.js',
        'kmk/preview/presentation.js', 'kmk/preview/simulation.js',
        'kmk/preview/static-search.js',
        'kmk/theme/oltapazari.css', 'kmk/theme/oltapazari.js',
    ]:
        copy_file(ROOT / relative, OUT / relative)
    for file in (ROOT / 'assets/fonts').glob('*'):
        if file.is_file():
            copy_file(file, OUT / 'kmk/fonts' / file.name.replace('dm-sans-', 'op-dm-sans-'))
    for file in (ROOT / 'assets/home').glob('hero-*-v1.jpg'):
        copy_file(file, OUT / 'kmk/img/oltapazari' / file.name)
        copy_file(file, OUT / 'theme/progressive/img/oltapazari' / file.name)

    # Captured assets: source paths and remote-image fallbacks.
    for source, relative in serve.MANIFEST['assets'].items():
        if not relative:
            continue
        file = CACHE / relative
        if not file.is_file():
            continue
        if source.startswith(('http://', 'https://')):
            # render() maps remote images to the captured hash name, not the URL basename.
            target = OUT / '__remote' / Path(relative).name
            copy_file(file, target)
        else:
            target = OUT / '__asset' / unquote(source).lstrip('/')
            if source.endswith('.css'):
                text = serve.rewrite_css(file.read_text(encoding='utf-8', errors='replace'), source)
                if LINK_PREFIX:
                    text = text.replace('url(/', 'url(' + LINK_PREFIX + '/').replace('url("/', 'url("' + LINK_PREFIX + '/')
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_text(text, encoding='utf-8')
            else:
                copy_file(file, target)

    # Local simulation catalog. Keep the same shape as /__catalog.
    rows = kmk_catalog.build()
    for row in rows:
        row['image'] = asset_url(row.get('image', ''))
    (OUT / '__catalog').write_text(json.dumps(rows, ensure_ascii=False), encoding='utf-8')

    pages = serve.current_manifest()['pages']
    exported = set()
    for route, record in pages.items():
        if record.get('fixture'):
            continue
        path = urlsplit(route).path
        if path in exported:
            continue
        html = serve.render(path, 'new', prefix='')
        if not html:
            continue
        write_route(path, html.decode())
        exported.add(path)

    # Search is a static catalog page; the small script filters its 86 cards.
    search = serve.render('/arama?w=', 'new', prefix='')
    if search:
        html = search.decode().replace('</body>', '<script src="/kmk/preview/static-search.js" defer></script></body>')
        write_route('/arama', html)
    (OUT / '404.html').write_text((OUT / 'index.html').read_text(encoding='utf-8'), encoding='utf-8')
    (OUT / 'robots.txt').write_text('User-agent: *\nDisallow: /\n', encoding='utf-8')
    (OUT / '.nojekyll').write_text('', encoding='utf-8')
    print(json.dumps({'output': str(OUT), 'pages': len(exported), 'assets': len(serve.MANIFEST['assets']), 'base': LINK_PREFIX or '/'}, ensure_ascii=False))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--base-path', default='/', help='GitHub Pages project path, e.g. /oltapazari-yeni-arayuz/')
    args = parser.parse_args()
    LINK_PREFIX = args.base_path.rstrip('/')
    build()
