import unittest
from collections import defaultdict
from learning_engine import all_bank,load_challenges,item_signature,remediate
from trial_engine import select_question
class QualityG2a(unittest.TestCase):
    def test_duplicate_answers(self):
        groups=defaultdict(set)
        for q in all_bank():
            a=q['answer']; options=q['options']; vals=[options[i].casefold() for i in a] if isinstance(a,list) else [options[a].casefold()]
            if q.get('type')=='multi': vals.sort()
            groups[item_signature(q)].add(tuple(vals))
        self.assertTrue(all(len(v)==1 for v in groups.values()))
    def test_rewritten_templates(self):
        rows=load_challenges(); targets=[q for q in rows if q['family_id'].endswith('word-order')]
        self.assertEqual(len(targets),42)
        for q in targets:
            self.assertEqual(q['question'].count('___'),3)
            self.assertEqual(len(q['answer']),3)
            self.assertNotIn('Glossary:',q['question'])
        self.assertFalse(any('a owl' in q['question'] for q in rows))
    def test_duplicate_remediation(self):
        rows=all_bank(); groups=defaultdict(list)
        for q in rows: groups[item_signature(q)].append(q)
        for g in groups.values():
            if len(g)<2:continue
            q=g[0];choice=0 if isinstance(q['answer'],int) else q['answer'][:1]
            p=remediate(q['id'],choice)['practice']
            self.assertNotEqual(item_signature(q),item_signature(p))
            self.assertEqual(p['subskill'],q['subskill'])
    def test_same_level_diversity(self):
        rows=load_challenges(); q=next(q for q in rows if q['family_id'].endswith('word-order') and q['context']=='boss:dragon')
        levels=dict.fromkeys({x['point'] for x in rows},3)
        picked=select_question(q['skill'],{},[q['id']],levels,context=q['context'])
        self.assertEqual(picked['level'],3);self.assertNotEqual(item_signature(q),item_signature(picked))
if __name__=='__main__': unittest.main()
