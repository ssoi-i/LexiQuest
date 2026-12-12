import unittest
from learning_engine import load_bank, remediate
class OfflineTests(unittest.TestCase):
    def test_all_questions(self):
        for q in load_bank():
            for i in range(len(q['options'])):
                r=remediate(q['id'],i)
                self.assertEqual(r['source'],'offline')
                self.assertEqual(r['point'],r['practice']['point'])
                self.assertNotEqual(q['id'],r['practice']['id'])
                self.assertNotIn('answer',r['practice'])
                self.assertEqual(len(r['hints']),3)
    def test_invalid_choice(self):
        with self.assertRaises(ValueError): remediate('grammar-0',-1)
    def test_avoid_seen(self):
        r=remediate('grammar-0',0)
        self.assertNotEqual(r['practice']['id'],remediate('grammar-0',0,[r['practice']['id']])['practice']['id'])
