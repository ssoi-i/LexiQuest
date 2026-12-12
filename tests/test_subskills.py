import unittest,tempfile
from collections import Counter
from pathlib import Path
from unittest.mock import Mock,patch
from types import SimpleNamespace
from learning_engine import load_bank,remediate
from ai_engine import AIEngine
from trial_engine import grade
class SubskillTests(unittest.TestCase):
 def test_coverage(self):
  self.assertTrue(all(n>=3 for n in Counter(q['subskill'] for q in load_bank()).values()))
 def test_all_pairs(self):
  for q in load_bank():
   for i in range(len(q['options'])):
    r=remediate(q['id'],i)['practice']; self.assertEqual(q['subskill'],r['subskill']); self.assertNotEqual(q['id'],r['id'])
 def test_weekday_chain(self):
  with patch('trial_engine.engine.mode','OFFLINE'):
   r=grade('remedial-6',1,.3,False,[],0); q=r['practice']; self.assertEqual(q['subskill'],'detail_weekday'); r=grade(q['id'],(next(x['answer'] for x in load_bank() if x['id']==q['id'])+1)%3,.3,True,['remedial-6',q['id']],1); self.assertEqual(r['practice']['subskill'],'detail_weekday'); self.assertNotIn(r['practice']['id'],['remedial-6',q['id']])
 def test_ai_reject_other_subskill(self):
  with tempfile.TemporaryDirectory() as d:
   c=Mock(); c.responses.create.return_value=SimpleNamespace(output_text='{"practice_id":"reading-0"}'); e=AIEngine('AUTO',c,Path(d)/'usage.sqlite3'); r=e.help('remedial-6',1,requested=True); self.assertEqual(r['source'],'offline'); self.assertEqual(r['practice']['subskill'],'detail_weekday'); c.responses.create.assert_called_once()
