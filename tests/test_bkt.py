import unittest
from bkt import BKT

class TestBKT(unittest.TestCase):
    def test_correct(self):
        self.assertAlmostEqual(BKT().update(.3,True), .6926829268292683)
    def test_wrong(self):
        self.assertLess(BKT().update(.3,False), .3)
    def test_assisted(self):
        self.assertEqual(BKT().update(.3,True,True), .3)
    def test_bounds(self):
        for p in [0,.3,1]:
            for c in [True,False]:
                self.assertTrue(0 <= BKT().update(p,c) <= 1)
    def test_invalid(self):
        with self.assertRaises(ValueError): BKT().update(2,True)
    def test_difficulty(self):
        self.assertEqual([BKT().difficulty(p) for p in [.3,.5,.8]],['easy','medium','hard'])
