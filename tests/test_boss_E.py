import unittest
from trial_engine import select_question,grade
from learning_engine import load_challenges, evaluate
class EliasE(unittest.TestCase):
 def test_pool(self):
  order=[['reading','vocabulary','grammar','reading'],['grammar','reading','vocabulary','grammar'],['vocabulary','grammar','reading','vocabulary'],['reading','grammar','vocabulary','reading']]
  seen=[]
  for phase in order:
   for domain in phase*2:
    q=select_question(domain,{},seen,context='boss:elias',floor=2,exclude=seen)
    self.assertNotIn(q['id'],seen);self.assertGreaterEqual(q['level'],2);seen.append(q['id'])
  self.assertEqual(len(set(seen)),32)
 def test_added(self):
  qs=[q for q in load_challenges() if q['id'].startswith('E-elias-')];self.assertEqual(len(qs),12)
  for q in qs:
   self.assertTrue(evaluate(q,q['answer'])[0]);self.assertTrue(grade(q['id'],q['answer'],.3,False,[],0)['correct'])
if __name__=='__main__':unittest.main()
