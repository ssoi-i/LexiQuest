import unittest
from collections import Counter
from learning_engine import load_bank,remediate
from trial_engine import select_question,grade,lookup
class BankB1Tests(unittest.TestCase):
 def test_structure(self):
  rows=load_bank(); new=[q for q in rows if not q.get('legacy')];self.assertEqual(len(new),288);self.assertEqual(len(rows)-len(new),94)
  self.assertEqual(len({q['id'] for q in rows}),len(rows))
  for q in rows:
   self.assertTrue(0<=q['answer']<len(q['options']));self.assertEqual(len(q['options']),len(set(q['options'])));self.assertEqual(len(q['options']),len(q['feedback']));self.assertGreaterEqual(len(q['hints']),3)
  self.assertEqual(set(Counter((q['point'],q['level']) for q in new).values()),{12})
 def test_active_pool(self):
  for skill in ['grammar','reading','vocabulary']:
   for level in range(4):
    levels={q['point']:level for q in load_bank()}; seen=[]
    for _ in range(6):
     q=select_question(skill,{},seen,levels);self.assertTrue(q['id'].startswith('B-'));self.assertEqual(q['level'],level);self.assertNotIn(q['id'],seen);self.assertNotIn('answer',q);seen.append(q['id'])
 def test_old_review_and_remedy(self):
  for q in [x for x in load_bank() if x.get('legacy')][::6]:
   self.assertEqual(lookup(q['id'])['answer'],q['answer']);r=grade(q['id'],q['answer'],.3,False,[],0);self.assertTrue(r['correct'])
   r=remediate(q['id'],(q['answer']+1)%len(q['options']));self.assertEqual(r['practice']['subskill'],q['subskill']);self.assertNotEqual(r['practice']['id'],q['id'])
if __name__=='__main__':unittest.main()
