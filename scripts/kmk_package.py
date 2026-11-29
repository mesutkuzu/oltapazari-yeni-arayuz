"""Produce a reviewable KMK theme candidate. Does not upload or deploy."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import shutil
import zipfile

ROOT = Path(__file__).resolve().parents[1]

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--theme-id',default='progressive')
    parser.add_argument('--editor-files',action='store_true',help='Retired unsafe option; replacing native KMK files is not supported')
    args=parser.parse_args()
    if not re.fullmatch(r'[a-zA-Z0-9_-]+',args.theme_id):raise SystemExit('Invalid theme identifier')
    if args.editor_files:raise SystemExit('BLOCKED: presentation overlays must not replace native css/style.css or component/main.js. Preserve KMK base files and verify a separate binding first.')
    files={
        'css/oltapazari-v2.css':ROOT/'kmk/theme/oltapazari.css',
        'js/oltapazari-v2.js':ROOT/'kmk/theme/oltapazari.js',
    }
    for name in ['hero-coast-v1.jpg','hero-lake-v1.jpg','hero-boat-v1.jpg']:
        files['img/oltapazari/'+name]=ROOT/'assets/home'/name
    hashes={name:hashlib.sha256(source.read_bytes()).hexdigest() for name,source in files.items()}
    version=hashlib.sha256(json.dumps({'targetTheme':args.theme_id,'files':hashes},sort_keys=True).encode()).hexdigest()[:12]
    release=ROOT/'kmk/release'/('candidate-'+version)
    release.mkdir(parents=True,exist_ok=True)
    for name,source in files.items():
        dest=release/'theme-files'/name;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(source,dest)
    css_file='css/oltapazari-v2.css'
    js_file='js/oltapazari-v2.js'
    snippet=f'''<!-- Candidate {version}: do not use the shared Header Customize field. Verify theme-only isolation first. -->
<link rel="stylesheet" href="/theme/{args.theme_id}/{css_file}?v={version}">
<script src="/theme/{args.theme_id}/{js_file}?v={version}" data-op-page-classes="none" defer></script>
'''
    (release/'header-append.html').write_text(snippet)
    manifest={'version':version,'targetTheme':args.theme_id,'status':'candidate; isolated preview binding unresolved; do not apply header snippet','mode':'separate-files','requires':'Original KMK CSS and runtime must remain loaded; these files only add the presentation layer','fonts':'DM Sans and OFL license embedded in shared CSS',
        'files':[{'source':'theme-files/'+name,'target':'/theme/'+args.theme_id+'/'+name,'sha256':value} for name,value in hashes.items()],
        'rolloutScope':'Candidate JS defaults to none in the snippet. Enable only observed prg-* page classes after binding and native-runtime validation. This is not server-side canary isolation.',
        'activation':'BLOCKED: Header Customize affected the normal storefront in this installation. Do not append this snippet there. A theme-only binding must be independently verified first.',
        'rollback':'Restore the exact pre-change header if any include was added. Restore backed-up files only inside the new theme if required. Do not toggle the active theme.',
        'excluded':['offline runtime','captured HTML','personal fixtures','mock commerce','independent demo','KMK vendor libraries']}
    (release/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
    (release/'README.txt').write_text('ADAY PAKET — YAYIN YAPILMADI\n\nÖnce docs/kmk/DEPLOYMENT.md ve ACCEPTANCE.md okunmalı.\nTema dosyaları yerel önizlemeyle byte byte aynıdır.\nBu arşiv bir KMK otomatik içe aktarma formatı değildir. Dosyalar manifestteki konumlarına panelden yüklenir.\nEtkinleştirme öncesi kopya tema izolasyonu ve KMK özgün betikleriyle uyum doğrulanmalıdır.\n')
    archive=release.with_suffix('.zip')
    with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
        for file in sorted(release.rglob('*')):
            if file.is_file():z.write(file,file.relative_to(release))
    print(json.dumps({'version':version,'directory':str(release),'archive':str(archive),'status':manifest['status']},ensure_ascii=False))

if __name__=='__main__':main()
