import unittest
from trial_engine import select_question,grade,lookup
from learning_engine import load_bank
class AdaptiveATests(unittest.TestCase):
 def test_all_difficulties(self):
  for lvl in range(4):
   for domain in ['grammar','reading','vocabulary']:
    q=select_question(domain,{},[],{p['point']:lvl for p in load_bank()});self.assertEqual(q['level'],lvl);self.assertNotIn('answer',q)
 def test_floor(self):
  for floor in [1,2,3]: self.assertGreaterEqual(select_question('grammar',{},[],{},floor)['level'],floor)
 def test_expert_grade_and_remediation(self):
  for q in load_bank():
   if q['level']==3:
    r=grade(q['id'],q['answer'],.3,False,[],0);self.assertTrue(r['correct'])
    r=grade(q['id'],(q['answer']+1)%len(q['options']),.3,False,[],0);self.assertEqual(r['practice']['subskill'],q['subskill']);self.assertNotEqual(r['practice']['id'],q['id'])
 def test_no_recent(self):
  q=select_question('grammar',{},[],{'third_person':2});q2=select_question('grammar',{},[q['id']],{'third_person':2});self.assertNotEqual(q['id'],q2['id'])
 def test_invalid(self):
  for lev in [-1,4,True]:
   with self.assertRaises(ValueError):select_question('grammar',{},[],{'third_person':lev})
if __name__=='__main__':unittest.main()
