"""Fetch only already-observed public catalog images from the existing image host."""
import concurrent.futures as futures
import json
import re
import html
from pathlib import Path
from urllib.parse import urljoin,urlsplit
from kmk_capture import OUT,ROOT,fetch,asset_file

manifest=json.loads((OUT/'manifest.json').read_text())
urls=set()
for page in manifest['pages'].values():
    source=(OUT/page['file']).read_text()
    for src in re.findall(r'<img\b[^>]*\bsrc=["\']([^"\']+)["\']',source,re.I):
        url=urljoin('https://www.oltapazari.com.tr/',html.unescape(src))
        if urlsplit(url).hostname=='oltapazari.bahtiyar.me':urls.add(url)
def download(url):
    dest=asset_file(url)
    if not (OUT/dest).exists():(OUT/dest).write_bytes(fetch(url).content)
    return url,dest
added=0
with futures.ThreadPoolExecutor(max_workers=4) as pool:
    jobs={pool.submit(download,url):url for url in urls if url not in manifest['assets']}
    for job in futures.as_completed(jobs):
        try:
            url,dest=job.result();manifest['assets'][url]=dest;added+=1
        except Exception as exc:manifest['errors'].append({'asset':jobs[job],'error':str(exc)})
(OUT/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
public=json.loads((ROOT/'docs/kmk/capture-inventory.json').read_text());public['assetCount']=len(manifest['assets']);public['errors']=manifest['errors']
(ROOT/'docs/kmk/capture-inventory.json').write_text(json.dumps(public,ensure_ascii=False,indent=2))
print(json.dumps({'observedRemoteImages':len(urls),'added':added,'totalAssets':len(manifest['assets'])}))
