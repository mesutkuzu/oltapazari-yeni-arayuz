"""Reconcile public capture metadata after a targeted, anonymous recapture."""
import hashlib
import json
from pathlib import Path
from bs4 import BeautifulSoup
from kmk_capture import ROOT,OUT,local_url
manifest=json.loads((OUT/'manifest.json').read_text())
for route,record in manifest['pages'].items():
    raw=(OUT/record['file']).read_text();soup=BeautifulSoup(raw,'html.parser')
    record.update(title=soup.title.get_text() if soup.title else route,bodyClasses=soup.body.get('class',[]) if soup.body else [],sha256=hashlib.sha256(raw.encode()).hexdigest(),hasMain=bool(soup.select_one('#main')),
        forms=[{'id':f.get('id'),'method':f.get('method','get'),'action':f.get('action','')} for f in soup.select('form')],
        links=sorted(set(h for a in soup.select('a[href]') if not a['href'].startswith('#') for h in [local_url(a['href'])] if h)))
(OUT/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
public={k:v for k,v in manifest.items() if k!='assets'};public['assetCount']=len(manifest['assets'])
(ROOT/'docs/kmk/capture-inventory.json').write_text(json.dumps(public,ensure_ascii=False,indent=2))
print(json.dumps({'pages':len(manifest['pages']),'withMain':sum(p['hasMain'] for p in manifest['pages'].values()),'assets':len(manifest['assets'])}))
