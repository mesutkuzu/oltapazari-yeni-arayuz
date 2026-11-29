"""Local preview catalog built only from already captured public KMK cards."""
import json
from pathlib import Path
import re
import unicodedata
from bs4 import BeautifulSoup
from urllib.parse import urlsplit, unquote, parse_qs
ROOT=Path(__file__).resolve().parents[1]
CACHE=ROOT/'.local/kmk'
INDEX=CACHE/'catalog.json'

def amount(text):
    match=re.search(r'\d[\d.,]*',text.replace('\xa0',''))
    if not match:return 0
    return float(match[0].replace('.','').replace(',','.'))

def build():
    manifest=json.loads((CACHE/'manifest.json').read_text());products={}
    for route,record in manifest['pages'].items():
        raw=(CACHE/record['file']).read_text()
        for match in re.finditer(r'<div\b[^>]*\bid=["\']products(\d+)["\'][^>]*>',raw):
            identifier=match[1]
            if identifier in products:
                products[identifier]['routes'].append(route);continue
            depth=1;end=None
            for tag in re.finditer(r'<div\b[^>]*>|</div\s*>',raw[match.end():],re.I):
                depth+=-1 if tag[0].startswith('</') else 1
                if not depth:end=match.end()+tag.end();break
            if end is None:continue
            card=raw[match.start():end];soup=BeautifulSoup(card,'html.parser');link=soup.select_one('.product-name a[href]')
            if not link:continue
            href=link['href']
            # Do not create a product destination that has not itself been captured.
            if href not in manifest['pages']:continue
            price=soup.select_one('.price-current') or soup.select_one('.price');image=soup.select_one('.product-image img');store=soup.select_one('.storeTitle a')
            products[identifier]={'id':identifier,'title':link.get_text(' ',strip=True),'href':href,
                'price':amount(price.get_text(' ',strip=True)) if price else 0,
                'image':image.get('data-src') or image.get('data-original') or image.get('src') if image else '',
                'seller':store.get_text(' ',strip=True) if store else '', 'sellerHref':store.get('href','') if store else '',
                'html':card,'routes':[route]}
    INDEX.write_text(json.dumps(list(products.values()),ensure_ascii=False))
    return list(products.values())

def load():return json.loads(INDEX.read_text()) if INDEX.exists() else build()

def normalize(text):return ''.join(c for c in unicodedata.normalize('NFKD',text.casefold().replace('ı','i')) if not unicodedata.combining(c))

def select(params,route='/balikcilik'):
    rows=load();query=normalize(params.get('w',[''])[0] or params.get('s',[''])[0]);terms=query.split()
    if terms:rows=[p for p in rows if all(t in normalize(p['title']+' '+p['seller']) for t in terms)]
    elif route!='/balikcilik':rows=[p for p in rows if route in p['routes']]
    variant=params.get('v',[''])[0]
    if variant:rows=[p for p in rows if any(parse_qs(urlsplit(r).query).get('v',[''])[0]==variant for r in p['routes'])]
    low=params.get('mn',[''])[0];high=params.get('mx',[''])[0]
    if low:rows=[p for p in rows if p['price']>=float(low.replace(',','.'))]
    if high:rows=[p for p in rows if p['price']<=float(high.replace(',','.'))]
    order=params.get('preview_sort',[''])[0]
    if order in ['price-asc','price-desc']:rows.sort(key=lambda p:p['price'],reverse=order=='price-desc')
    elif order in ['name','name-desc']:rows.sort(key=lambda p:normalize(p['title']),reverse=order=='name-desc')
    return rows

if __name__=='__main__':print(json.dumps({'localPreviewProducts':len(build()),'upstreamRequests':0}))
