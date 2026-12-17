import unittest
from trial_engine import select_question
class D1(unittest.TestCase):
    def test_unique_core_and_extra(self):
        for boss,domains in [('king',['vocabulary','vocabulary','reading','grammar','vocabulary','reading']*2),('guardian',['grammar','reading','grammar','vocabulary','grammar','reading','grammar','vocabulary']*2)]:
            ids=[]
            for domain in domains:
                q=select_question(domain,{},ids,floor=1,context='boss:'+boss,exclude=ids)
                self.assertNotIn(q['id'],ids)
                self.assertGreaterEqual(q['level'],1)
                ids.append(q['id'])
    def test_invalid_exclusions(self):
        for invalid in ('abc',[1],['a']*65):
            with self.assertRaises(ValueError):select_question('grammar',{},[],floor=1,context='boss:guardian',exclude=invalid)
