"""Offline engine checks run even on a machine without Flask; API check is explicit."""
import unittest
from unittest.mock import patch
from trial_engine import grade,select_question
from learning_engine import load_bank
try:
    from app import app
except ModuleNotFoundError as exc:
    if exc.name != 'flask':
        raise
    app=None
class OfflineRelease(unittest.TestCase):
 def test_no_external(self):
  with patch('trial_engine.engine.help',side_effect=AssertionError('network path')):
   self.assertEqual(grade('grammar-0',0,.3,False,[],5,True)['source'],'offline')
 def test_rotation(self):
  bank=[q for q in load_bank() if q['skill']=='grammar']
  ids=[q['id'] for q in bank]
  result=select_question('grammar',{},ids)
  self.assertIn(result['id'],ids)
  self.assertNotIn('answer',result)
  self.assertEqual(select_question('grammar',{},ids)['id'],result['id'])
 @unittest.skipIf(app is None,'Flask is not installed; local API integration still requires verification')
 def test_review(self):
  with app.test_client() as c:
   self.assertEqual(c.get('/').status_code,200)
   r=c.post('/api/review',json={'id':'grammar-0'});self.assertEqual(r.status_code,200);self.assertNotIn('answer',r.json)
   self.assertEqual(c.post('/api/review',json={'id':'missing'}).status_code,400)
   q=c.post('/api/question',json={'skill':'grammar','mastery':{},'seen':[]});self.assertEqual(q.status_code,200);self.assertNotIn('answer',q.json)
 def test_bank(self):
  bank=load_bank();self.assertEqual(len(bank),len({q['id'] for q in bank}));self.assertTrue(all(len(set(q['options']))==len(q['options']) for q in bank))
