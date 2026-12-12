"""Offline remediation; no network or API dependencies."""
import json
from pathlib import Path
from bkt import BKT
ROOT = Path(__file__).parent / 'data'
def load_bank():
    return json.loads((ROOT / 'remediation.json').read_text(encoding='utf-8'))
def remediate(question_id, choice, seen=()):
    bank = load_bank()
    q = next(q for q in bank if q['id'] == question_id)
    if type(choice) is not int or not 0 <= choice < len(q['options']):
        raise ValueError('Invalid choice')
    candidates = [x for x in bank if x['point'] == q['point'] and x['subskill'] == q['subskill'] and x['id'] != q['id']]
    candidates.sort(key=lambda x: (x['id'] in seen, abs(x['level']-q['level'])))
    next_q = candidates[0] if candidates else q
    return {'source':'offline','point':q['point'],'hints':q['hints'], 'explanation':q['feedback'][choice], 'practice':{k:v for k,v in next_q.items() if k not in ('answer','feedback','hints')}}
