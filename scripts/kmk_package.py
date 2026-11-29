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
    args=parser.parse_args()
    if not re.fullmatch(r'[a-zA-Z0-9_-]+',args.theme_id):raise SystemExit('Invalid theme identifier')
    files={
        'css/oltapazari-v2.css':ROOT/'kmk/theme/oltapazari.css',
        'js/oltapazari-v2.js':ROOT/'kmk/theme/oltapazari.js',
        'fonts/op-dm-sans-latin.woff2':ROOT/'assets/fonts/dm-sans-latin.woff2',
        'fonts/op-dm-sans-latin-ext.woff2':ROOT/'assets/fonts/dm-sans-latin-ext.woff2',
        'fonts/DM-Sans-OFL.txt':ROOT/'assets/fonts/DM-Sans-OFL.txt',
    }
    for name in ['hero-coast-v1.jpg','hero-lake-v1.jpg','hero-boat-v1.jpg']:
        files['img/oltapazari/'+name]=ROOT/'assets/home'/name
    hashes={name:hashlib.sha256(source.read_bytes()).hexdigest() for name,source in files.items()}
    version=hashlib.sha256(json.dumps(hashes,sort_keys=True).encode()).hexdigest()[:12]
    release=ROOT/'kmk/release'/('candidate-'+version)
    release.mkdir(parents=True,exist_ok=True)
    for name,source in files.items():
        dest=release/'theme-files'/name;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(source,dest)
    snippet=f'''<!-- Olta Pazarı theme candidate {version}. Append; preserve all existing KMK variables. -->
<link rel="stylesheet" href="/theme/{args.theme_id}/css/oltapazari-v2.css?v={version}">
<script src="/theme/{args.theme_id}/js/oltapazari-v2.js?v={version}" defer></script>
'''
    (release/'header-append.html').write_text(snippet)
    manifest={'version':version,'targetTheme':args.theme_id,'status':'candidate; live compatibility not yet approved',
        'files':[{'source':'theme-files/'+name,'target':'/theme/'+args.theme_id+'/'+name,'sha256':value} for name,value in hashes.items()],
        'activation':'Append header-append.html to the existing verified theme-specific header. No existing placeholder is replaced.',
        'rollback':'Remove the appended include block; restore original header and prior theme if needed.',
        'excluded':['offline runtime','captured HTML','personal fixtures','mock commerce','independent demo','KMK vendor libraries']}
    (release/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
    (release/'README.txt').write_text('ADAY PAKET — YAYIN YAPILMADI\n\nÖnce docs/kmk/DEPLOYMENT.md ve ACCEPTANCE.md okunmalı.\nTema dosyaları yerel önizlemeyle byte byte aynıdır.\nBu arşiv bir KMK otomatik içe aktarma formatı değildir. Dosyalar manifestteki konumlarına panelden yüklenir.\nEtkinleştirme öncesi kopya tema izolasyonu ve KMK özgün betikleriyle uyum doğrulanmalıdır.\n')
    archive=release.with_suffix('.zip')
    with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
        for file in sorted(release.rglob('*')):
            if file.is_file():z.write(file,file.relative_to(release))
    print(json.dumps({'version':version,'directory':str(release),'archive':str(archive),'status':manifest['status']},ensure_ascii=False))

if __name__=='__main__':main()
