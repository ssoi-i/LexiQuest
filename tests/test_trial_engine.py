import unittest
from unittest.mock import patch
from trial_engine import select_question, grade, lookup
class TrialTests(unittest.TestCase):
    def test_selection(self):
        q=select_question('grammar',{},[])
        self.assertNotIn('answer',q); self.assertNotIn('hints',q)
        self.assertNotEqual(q['id'],select_question('grammar',{},[q['id']])['id'])
    def test_wrong(self):
        with patch('trial_engine.engine.mode','OFFLINE'):
            r=grade('grammar-0',0,.3,False,[],0)
        self.assertLess(r['mastery'],.3); self.assertEqual(r['practice']['point'],'third_person'); self.assertNotIn('answer',r['practice'])
    def test_assisted(self):
        self.assertEqual(grade('grammar-0',1,.3,True,[],0)['mastery'],.3)
    def test_invalid(self):
        with self.assertRaises(ValueError): grade('grammar-0',99,.3,False,[],0)
