"""Build a local Chrome preview overlay. Never uploads, installs, or deploys."""
import base64
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'kmk/release/browser-preview-extension'


def main():
    css_path = ROOT / 'kmk/theme/oltapazari.css'
    js_path = ROOT / 'kmk/theme/oltapazari.js'
    policy_path = ROOT / 'kmk/browser-preview/policy.js'
    images = [ROOT / 'assets/home' / ('hero-' + name + '-v1.jpg')
              for name in ['coast', 'lake', 'boat']]
    sources = [css_path, js_path, policy_path, *images]
    hashes = {str(p.relative_to(ROOT)): hashlib.sha256(p.read_bytes()).hexdigest()
              for p in sources}
    version = hashlib.sha256(json.dumps(hashes, sort_keys=True).encode()).hexdigest()[:12]
    css = css_path.read_text()
    js = js_path.read_text()
    data_images = ['data:image/jpeg;base64,' + base64.b64encode(p.read_bytes()).decode('ascii')
                   for p in images]
    # The shared theme body is included verbatim, not reimplemented or evaluated as a string.
    bundle = '''/* Generated local preview. No server writes, API, storage, or telemetry. */
(() => {
  'use strict';
''' + policy_path.read_text() + '''
  if (!isOltaPreviewFrame(window)) {
    if (document.defaultView.frameElement) console.info('[Olta preview] skipped iframe: ' + oltaPreviewFrameReason(window));
    return;
  }
  console.info('[Olta preview] allowed iframe');
  if (!document.head || !document.body || document.body.classList.contains('op-v2')) return;
  if (document.querySelector('[data-op-browser-preview-style]')) return;
  const style = document.createElement('style');
  style.dataset.opBrowserPreviewStyle = ''' + json.dumps(version) + ''';
  style.textContent = ''' + json.dumps(css, ensure_ascii=True) + ''';
  document.head.append(style);
  // Fail closed if the page's CSP prevents the local stylesheet.
  if (!style.sheet) { style.remove(); console.info('[Olta preview] stylesheet blocked'); return; }
  const config = document.createElement('script');
  config.type = 'application/json';
  config.dataset.opThemeConfig = 'browser-preview';
  const images = ''' + json.dumps(data_images) + ''';
  images.forEach((url, index) => config.setAttribute('data-hero-' + (index + 1), url));
  document.head.append(config);
  /* BEGIN SHARED THEME - verbatim */
''' + js + '''
  /* END SHARED THEME */
  config.remove();
  if (!document.body.classList.contains('op-v2')) { style.remove(); console.info('[Olta preview] unrecognized layout'); return; }
  console.info('[Olta preview] theme ready');
  document.documentElement.dataset.opBrowserPreview = ''' + json.dumps(version) + ''';
})();
'''
    manifest = {
        'manifest_version': 3,
        'name': 'Olta Pazarı — Yerel Tasarım Önizlemesi',
        'version': '0.1.0',
        'version_name': '0.1.0 (' + version + ')',
        'minimum_chrome_version': '111',
        'description': 'Yalnız /preview?oltapazariyeni içindeki mağaza çerçevesine yerel tasarımı uygular.',
        'content_scripts': [{
            'matches': ['https://www.oltapazari.com.tr/*', 'https://oltapazari.com.tr/*'],
            'exclude_matches': [
                'https://www.oltapazari.com.tr/OAsystem/*',
                'https://oltapazari.com.tr/OAsystem/*',
                'https://www.oltapazari.com.tr/includes/*',
                'https://oltapazari.com.tr/includes/*',
            ],
            'all_frames': True,
            'run_at': 'document_idle',
            'world': 'MAIN',
            'js': ['preview.js'],
        }],
    }
    OUTPUT.mkdir(parents=True, exist_ok=True)
    (OUTPUT / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2))
    (OUTPUT / 'preview.js').write_text(bundle)
    (OUTPUT / 'source-hashes.json').write_text(json.dumps({
        'version': version, 'sources': hashes,
        'bundleSha256': hashlib.sha256(bundle.encode()).hexdigest(),
        'installsExtension': False,
        'scope': 'Only a direct storefront iframe under the exact new-theme preview URL',
    }, indent=2))
    (OUTPUT / 'README.txt').write_text(
        'YEREL TARAYICI ÖNİZLEMESİ — SUNUCUYA YAYIN YAPMAZ\n\n'
        'Kurulum yönergesi: docs/kmk/BROWSER-PREVIEW.md\n'
        'Kurulum için kullanıcı onayı gerekir; araç kendiliğinden kurmaz.\n'
        'Yalnız /preview?oltapazariyeni içindeki doğrudan mağaza çerçevesinde çalışır.\n'
        'Normal üst düzey site sekmesinde hiçbir CSS/JS uygulanmaz.\n'
        'KMK ayarlarını, dosyalarını, veri tabanını veya API adreslerini değiştirmez.\n'
        'Yerel dosya ve fotoğraflar pakete gömülüdür; telemetri/anahtar yoktur.\n'
        'Bu ayrı test veri tabanı değildir: mevcut KMK alışveriş işlemleri gerçektir.\n'
        'Kapatma: eklentiyi devre dışı bırakıp önizlemeyi yenileyin.\n'
    )
    print(json.dumps({'directory': str(OUTPUT), 'version': version,
                      'bundleBytes': len(bundle.encode()), 'installsExtension': False}))


if __name__ == '__main__':
    main()
