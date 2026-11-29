"""Helper boundary and request checks; no real provider requests or credentials."""
import importlib.util
from pathlib import Path
import unittest
from unittest.mock import patch
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('helper',ROOT/'scripts/deepseek_helper.py')
h=importlib.util.module_from_spec(spec);spec.loader.exec_module(h)
class HelperTests(unittest.TestCase):
    def test_private_external_and_traversal_sources_rejected(self):
        for source in ['.local/kmk/manifest.json','.env','../private.py','kmk/theme/../../../private.js']:
            with self.subTest(source=source),self.assertRaises(ValueError):h.snippet(source)
    def test_selects_only_requested_lines(self):
        name,content=h.snippet('kmk/theme/oltapazari.js:2:4')
        self.assertEqual(name,'kmk/theme/oltapazari.js');self.assertEqual(len(content.splitlines()),3);self.assertTrue(content.startswith('2:'))
    def test_secrets_and_oversized_context_rejected(self):
        with self.assertRaises(ValueError):h.payload('Review sk-'+'x'*32,['kmk/theme/oltapazari.js:1:3'])
        with self.assertRaises(ValueError):h.payload('Review',['kmk/theme/oltapazari.css'])
    def test_request_is_bounded_without_tools(self):
        body,names=h.payload('Review timer',['kmk/theme/oltapazari.js:1:3'])
        self.assertEqual(body['thinking'],{'type':'disabled'});self.assertEqual(body['max_tokens'],1800)
        self.assertFalse(body['stream']);self.assertNotIn('tools',body);self.assertEqual(len(names),1)
    def test_draft_mode_requests_code_without_tools_or_scope_expansion(self):
        body,names=h.payload('Write a mobile CSS patch',['kmk/theme/oltapazari.css:14:19'],mode='draft')
        self.assertEqual(body['messages'][0]['content'],h.DRAFT_SYSTEM)
        self.assertNotIn('tools',body);self.assertEqual(body['max_tokens'],1800)
        with self.assertRaises(ValueError):h.payload('Write',['kmk/theme/oltapazari.css:14:19'],mode='execute')
    def test_dry_run_never_opens_network(self):
        body,names=h.payload('Review',['kmk/theme/oltapazari.js:1:3'])
        with patch.object(h,'build_opener') as opener,patch('builtins.print'):
            h.run_review(body,names,True);opener.assert_not_called()
if __name__=='__main__':unittest.main(verbosity=2)
