"""Offline remediation; no network or API dependencies."""
import json
from functools import lru_cache
from pathlib import Path
from bkt import BKT
ROOT = Path(__file__).parent / 'data'
def load_bank():
    return json.loads((ROOT / 'remediation.json').read_text(encoding='utf-8'))
@lru_cache(maxsize=1)
def load_challenges():
    return json.loads((ROOT / 'challenges_b2.json').read_text(encoding='utf-8'))
def all_bank():
    return load_bank()+load_challenges()
def item_signature(q):
    # A reordered copy is still the same exercise. Keep choices in the key, because
    # generic reconstruction prompts can have different words and tasks.
    norm=lambda x: ' '.join(x.casefold().split())
    return (norm(q.get('question',q.get('prompt',''))),tuple(sorted(norm(o) for o in q['options'])))

def family(q):
    return q.get('family_id',q.get('template_id',q['id']))

def evaluate(q, choice):
    kind=q.get('type','single')
    if kind=='single':
        if type(choice) is not int or not 0<=choice<len(q['options']): raise ValueError('Invalid choice')
        return choice==q['answer'],q['feedback'][choice]
    if kind not in ('multi','sequence') or not isinstance(choice,list) or not choice or len(choice)>len(q['options']) or any(type(c) is not int or not 0<=c<len(q['options']) for c in choice) or len(set(choice))!=len(choice): raise ValueError('Invalid selection')
    correct=set(choice)==set(q['answer']) if kind=='multi' else choice==q['answer']
    return correct,q['explanation']
def remediate(question_id, choice, seen=()):
    bank=all_bank()
    q=next((q for q in bank if q['id']==question_id),None)
    if not q: raise ValueError('Invalid question')
    _,explanation=evaluate(q,choice)
    candidates=[x for x in bank if x['point']==q['point'] and x['subskill']==q['subskill'] and x['id']!=q['id']]
    seen_signatures={item_signature(x) for x in bank if x['id'] in set(seen[-12:])}
    original=item_signature(q)
    distinct=[x for x in candidates if item_signature(x)!=original]
    candidates=distinct or candidates
    candidates.sort(key=lambda x: (x['id'] in seen, item_signature(x) in seen_signatures, abs(x['level']-q['level']), family(x)==family(q), x.get('context')!=q.get('context'),bool(x.get('legacy'))))
    next_q=candidates[0] if candidates else q
    return {'source':'offline','point':q['point'],'hints':q['hints'],'explanation':explanation,'practice':{k:v for k,v in next_q.items() if k not in ('answer','feedback','hints','hint','explanation')}}
