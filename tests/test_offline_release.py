import unittest
from unittest.mock import patch
from app import app
from trial_engine import grade,select_question
from learning_engine import load_bank
class OfflineRelease(unittest.TestCase):
 def test_no_external(self):
  with patch('trial_engine.engine.help',side_effect=AssertionError('network path')):
   self.assertEqual(grade('grammar-0',0,.3,False,[],5,True)['source'],'offline')
 def test_rotation(self):
  ids=[q['id'] for q in load_bank() if q['skill']=='grammar']
  self.assertEqual(select_question('grammar',{},ids)['id'],ids[0])
 def test_review(self):
  with app.test_client() as c:
   r=c.post('/api/review',json={'id':'grammar-0'});self.assertEqual(r.status_code,200);self.assertNotIn('answer',r.json)
   self.assertEqual(c.post('/api/review',json={'id':'missing'}).status_code,400)
 def test_bank(self):
  bank=load_bank();self.assertEqual(len(bank),len({q['id'] for q in bank}));self.assertTrue(all(len(set(q['options']))==len(q['options']) for q in bank))
