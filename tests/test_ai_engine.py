import unittest, tempfile
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock
from ai_engine import AIEngine
class AITests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory(); self.addCleanup(self.tmp.cleanup)
        self.client=Mock(); self.ledger=Path(self.tmp.name)/'usage.sqlite3'
    def engine(self,mode='AUTO'):
        return AIEngine(mode,self.client,self.ledger)
    def test_offline(self):
        self.assertEqual(self.engine('OFFLINE').help('grammar-0',0,requested=True)['source'],'offline'); self.client.responses.create.assert_not_called()
    def test_first_error(self):
        self.assertEqual(self.engine().help('grammar-0',0)['source'],'offline'); self.client.responses.create.assert_not_called()
    def test_timeout(self):
        self.client.responses.create.side_effect=TimeoutError(); self.assertEqual(self.engine().help('grammar-0',0,requested=True)['source'],'offline')
    def test_invalid(self):
        self.client.responses.create.return_value=SimpleNamespace(output_text='{"practice_id":"fake"}'); self.assertEqual(self.engine().help('grammar-0',0,requested=True)['source'],'offline')
    def test_success_cache(self):
        self.client.responses.create.return_value=SimpleNamespace(output_text='{"practice_id":"grammar-1"}'); e=self.engine(); r=e.help('grammar-0',0,requested=True); self.assertEqual(r['source'],'ai_selected'); self.assertEqual(r,e.help('grammar-0',0,requested=True)); self.client.responses.create.assert_called_once()
    def test_cap(self):
        e=self.engine('AI_TEST'); self.assertTrue(all(e.reserve() for _ in range(3))); self.assertFalse(self.engine('AI_TEST').reserve()); self.assertEqual(e.help('grammar-0',0,requested=True)['source'],'offline'); self.client.responses.create.assert_not_called()
    def test_quota(self):
        self.client.responses.create.side_effect=RuntimeError('quota'); e=self.engine(); self.assertEqual(e.help('grammar-0',0,requested=True)['source'],'offline'); e.help('grammar-0',0,requested=True); self.client.responses.create.assert_called_once()
