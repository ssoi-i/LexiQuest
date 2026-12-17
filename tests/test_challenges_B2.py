import unittest
from collections import Counter
from trial_engine import select_question,grade,lookup
from learning_engine import load_bank,load_challenges,evaluate,remediate
class ChallengesB2(unittest.TestCase):
 def test_structure_and_correctness(self):
  base=load_bank();new=load_challenges();self.assertEqual(len(new),860);self.assertEqual(len({q['id'] for q in base+new}),len(base+new));self.assertEqual(len({q['context'] for q in new}),14)
  for q in new:
   self.assertEqual(len(q['options']),len(set(q['options'])),q['id']);self.assertTrue(evaluate(q,q['answer'])[0],q['id'])
   if q['type']=='single':self.assertFalse(evaluate(q,(q['answer']+1)%len(q['options']))[0])
   elif q['type']=='multi':self.assertTrue(evaluate(q,list(reversed(q['answer'])))[0]);self.assertFalse(evaluate(q,q['answer'][:1])[0]);self.assertRaises(ValueError,evaluate,q,[q['answer'][0]]*2)
   else:self.assertFalse(evaluate(q,list(reversed(q['answer'])))[0])
 def test_coverage_and_isolation(self):
  new=load_challenges();contexts={q['context'] for q in new};points={q['point'] for q in new}
  for context in contexts:
   floor=2 if context in ('boss:dragon','boss:elias') else 1 if context.startswith('boss:') else 0
   for level in range(4):
    for domain in ['vocabulary','grammar','reading']:
     q=select_question(domain,{},[],dict.fromkeys(points,level),context=context);self.assertEqual(q['context'],context);self.assertEqual(q['level'],max(floor,level));self.assertNotIn('answer',q);self.assertNotIn('explanation',q);self.assertEqual('time_limit' in q,context.startswith('boss:') and q['level']==3)
  self.assertTrue(select_question('reading',{},[],context='daily')['id'].startswith('B-'))
  with self.assertRaises(ValueError):select_question('reading',{},[],context='boss:fake')
  with self.assertRaises(ValueError):select_question('reading',{},[],ceiling=1,context='boss:dragon')
 def test_grade_review_remediation(self):
  for kind in ('single','multi','sequence'):
   q=next(q for q in load_challenges() if q['context']=='boss:elias' and q['type']==kind)
   self.assertEqual(lookup(q['id']),q);self.assertTrue(grade(q['id'],q['answer'],.3,False,[],0)['correct'])
   wrong=(q['answer']+1)%len(q['options']) if kind=='single' else q['answer'][:1]
   r=grade(q['id'],wrong,.3,False,[],0);self.assertFalse(r['correct']);self.assertEqual(r['practice']['subskill'],q['subskill']);self.assertNotIn('answer',r['practice']);self.assertNotEqual(r['practice']['id'],q['id'])
if __name__=='__main__':unittest.main()
