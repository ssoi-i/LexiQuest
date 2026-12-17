import unittest
from trial_engine import select_question
from learning_engine import load_challenges
class BookD2(unittest.TestCase):
 def test_book_pool_capacity(self):
  # At most 24 questions; each group of 4 core or extra slots allocates at most 2 to the weak domain.
  for weak in ['grammar','reading','vocabulary']:
   others=[x for x in ['grammar','reading','vocabulary'] if x!=weak]; pattern=[weak,others[0],weak,others[1]]
   seen=[]
   for i in range(24):
    q=select_question(pattern[i%4],{},seen,floor=2,context='boss:dragon',exclude=seen)
    self.assertGreaterEqual(q['level'],2);self.assertNotIn(q['id'],seen);seen.append(q['id'])
   self.assertEqual(len(set(seen)),24)
 def test_added_question_count(self):
  self.assertEqual(sum(q['id'].startswith('D2-book-') for q in load_challenges()),12)
if __name__=='__main__':unittest.main()
