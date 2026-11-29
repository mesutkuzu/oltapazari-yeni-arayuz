"""HTTP isolation and fixture/asset checks. No browser and no upstream requests."""
import importlib.util
import json
from pathlib import Path
import threading
import unittest
from urllib.error import HTTPError
from urllib.request import Request, urlopen
from bs4 import BeautifulSoup

ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('kmk_server',ROOT/'scripts/kmk_serve.py')
module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)

class Quiet(module.Handler):
    def log_message(self,*args):pass

class PreviewTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server=module.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
        cls.base='http://127.0.0.1:'+str(cls.server.server_port)
        threading.Thread(target=cls.server.serve_forever,daemon=True).start()
    @classmethod
    def tearDownClass(cls):cls.server.shutdown();cls.server.server_close()
    def request(self,path,method='GET',data=None,headers=None):
        try:
            with urlopen(Request(self.base+path,method=method,data=data,headers=headers or {})) as r:return r.status,r.headers,r.read()
        except HTTPError as e:return e.code,e.headers,e.read()
    def test_writes_are_not_forwarded(self):
        for method in ['POST','PUT','DELETE','PATCH']:
            with self.subTest(method=method):self.assertEqual(self.request('/__kmk/new/sepetim',method,b'amount=1')[0],405)
    def test_import_requires_local_origin_and_valid_schema(self):
        self.assertEqual(self.request('/__fixture-import','POST',b'{}',{'Content-Type':'application/json','Origin':'https://www.oltapazari.com.tr'})[0],403)
        self.assertEqual(self.request('/__fixture-import','POST',b'{}',{'Content-Type':'application/json','Origin':self.base})[0],400)
    def test_private_files_cannot_be_served(self):
        for path in ['/__concept/.git/config','/__concept/.local/kmk/manifest.json','/__concept/../../etc/passwd']:
            with self.subTest(path=path):self.assertEqual(self.request(path)[0],404)
    def test_missing_state_is_explicit(self):
        status,_,data=self.request('/__kmk/new/does-not-exist')
        self.assertEqual(status,404);self.assertIn('henüz yakalanmadı'.encode(),data)
    def test_offline_html_disables_upstream_code(self):
        for mode in ['new','current']:
            status,headers,data=self.request('/__kmk/'+mode+'/')
            self.assertEqual(status,200);s=BeautifulSoup(data,'html.parser')
            self.assertFalse(s.select('iframe,object,embed'))
            self.assertTrue(all(not any(k.startswith('on') for k in e.attrs) for e in s.find_all(True)))
            self.assertEqual([e['src'] for e in s.select('script[src]')],(['/kmk/theme/oltapazari.js'] if mode=='new' else [])+['/kmk/preview/offline.js'])
            self.assertIn("connect-src 'self'",headers['Content-Security-Policy'])
            self.assertIn("form-action 'self'",headers['Content-Security-Policy'])
            self.assertNotIn('unsafe-inline',headers['Content-Security-Policy'].split('script-src')[1].split(';')[0])
    def test_shared_theme_is_served_without_transform(self):
        for filename in ['oltapazari.css','oltapazari.js']:
            _,_,data=self.request('/kmk/theme/'+filename)
            self.assertEqual(data,(ROOT/'kmk/theme'/filename).read_bytes())
        self.assertEqual(self.request('/kmk/fonts/op-dm-sans-latin.woff2')[0],200)
    def test_compatibility_harness_is_local_and_presentation_only(self):
        status,headers,data=self.request('/__compat/new/')
        self.assertEqual(status,200);soup=BeautifulSoup(data,'html.parser')
        self.assertEqual(soup.body['data-preview-compat'],'true')
        scripts=[e['src'] for e in soup.select('script[src]')]
        self.assertTrue(all(src.startswith('/') and not src.startswith('//') for src in scripts))
        self.assertNotIn('/__asset/theme/progressive/component/main.js',scripts)
        self.assertFalse(soup.select('script:not([src])'))
        self.assertTrue(all(not any(k.startswith('on') for k in e.attrs) for e in soup.find_all(True)))
        self.assertIn("connect-src 'self'",headers['Content-Security-Policy'])
        status,_,runtime=self.request('/__compat-runtime.js')
        self.assertEqual(status,200)
        self.assertIn(b'function carousel()',runtime)
        self.assertNotIn(b'function thumblist()',runtime)
        self.assertNotIn(b'$.ajax',runtime)
        self.assertNotIn(b'XMLHttpRequest',runtime)
        for src in scripts:self.assertEqual(self.request(src)[0],200,src)
    def test_all_declared_assets_exist(self):
        for file in module.MANIFEST['assets'].values():self.assertTrue((module.CACHE/file).is_file(),file)
    def test_authenticated_fixtures_have_no_upstream_handlers_or_values(self):
        index_path=module.CACHE/'fixture-index.json'
        if not index_path.exists():self.skipTest('No sanitized account templates imported')
        for route,record in json.loads(index_path.read_text()).items():
            with self.subTest(route=route):
                status,_,data=self.request('/__kmk/new'+route);self.assertEqual(status,200)
                soup=BeautifulSoup(data,'html.parser')
                self.assertTrue(soup.body.has_attr('data-preview-source'))
                self.assertEqual(soup.select_one('.user-variable-area').get_text(),'Örnek Kullanıcı')
                main=soup.select_one('#main')
                self.assertTrue(all(not e.get('value') for e in main.select('input,textarea')))

if __name__=='__main__':unittest.main(verbosity=2)
