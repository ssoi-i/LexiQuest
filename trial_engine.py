from bkt import BKT
from learning_engine import load_bank, remediate
from ai_engine import AIEngine

model = BKT()
engine = AIEngine("OFFLINE")

def valid_mastery(v):
    return type(v) in (int,float) and 0 <= v <= 1

def public(q):
    return {k:v for k,v in q.items() if k not in ('answer','feedback','hints','hint')}

def lookup(id):
    return next((q for q in load_bank() if q['id']==id),None)

def select_question(skill, mastery, seen):
    rows=[q for q in load_bank() if q['skill']==skill]
    if not rows: raise ValueError('Invalid skill')
    if not isinstance(mastery,dict) or not all(valid_mastery(v) for v in mastery.values()): raise ValueError('Invalid mastery')
    last={qid:i for i,qid in enumerate(seen)}
    rows.sort(key=lambda q:(q['id'] in last, last.get(q['id'],-1), mastery.get(q['point'],.3), abs(q['level']-['easy','medium','hard'].index(model.difficulty(mastery.get(q['point'],.3))))))
    return public(rows[0])

def grade(id, choice, mastery, assisted, seen, failures, requested=False):
    q=lookup(id)
    if not q or type(choice) is not int or not 0<=choice<len(q['options']) or not valid_mastery(mastery) or type(assisted) is not bool or type(failures) is not int or not 0<=failures<=10000 or type(requested) is not bool: raise ValueError('Invalid answer')
    correct=choice==q['answer']
    result={'correct':correct,'point':q['point'],'mastery':model.update(mastery,correct,assisted),'explanation':q['feedback'][choice]}
    if not correct:
        help=remediate(id,choice,seen)
        result.update(practice=public(lookup(help['practice']['id'])),source=help['source'])
    return result
