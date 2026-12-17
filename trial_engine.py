from bkt import BKT
from learning_engine import load_bank,load_challenges,all_bank,remediate,evaluate,item_signature,family
from ai_engine import AIEngine
model=BKT()
engine=AIEngine('OFFLINE')

def valid_mastery(v):
    return type(v) in (int,float) and 0<=v<=1

def public(q):
    return {k:v for k,v in q.items() if k not in ('answer','feedback','hints','hint','explanation')}

def lookup(id):
    return next((q for q in all_bank() if q['id']==id),None)

def select_question(skill,mastery,seen,levels=None,floor=0,ceiling=3,context=None,exclude=None):
    bank=load_bank() if context in (None,'daily') else load_challenges()
    if context not in (None,'daily') and not any(q['context']==context for q in bank): raise ValueError('Invalid context')
    rows=[q for q in bank if q['skill']==skill and (context in (None,'daily') or q.get('context')==context)]
    if not rows: raise ValueError('Invalid skill')
    if not isinstance(mastery,dict) or not all(valid_mastery(v) for v in mastery.values()): raise ValueError('Invalid mastery')
    levels={} if levels is None else levels
    if not isinstance(levels,dict) or any(type(v) is not int or not 0<=v<=3 for v in levels.values()): raise ValueError('Invalid levels')
    if type(floor) is not int or type(ceiling) is not int or not 0<=floor<=ceiling<=3: raise ValueError('Invalid bounds')
    if context in ('boss:king','boss:guardian'): floor=max(floor,1)
    if context in ('boss:dragon','boss:elias'): floor=max(floor,2)
    if floor>ceiling: raise ValueError('No legal difficulty')
    rows=[q for q in rows if floor<=q['level']<=ceiling]
    if not rows: raise ValueError('No questions in permitted range')
    exclude=[] if exclude is None else exclude
    if not isinstance(exclude,list) or len(exclude)>64 or not all(isinstance(x,str) for x in exclude): raise ValueError('Invalid exclusion')
    rows=[q for q in rows if q['id'] not in exclude]
    if not rows: raise ValueError('No unused questions in permitted range')
    rows=[q for q in rows if not q.get('legacy')] or rows
    last={qid:i for i,qid in enumerate(seen)}
    recent=set(seen[-12:]); fresh=[q for q in rows if q['id'] not in recent]
    rows=fresh or rows
    recent_rows=[q for q in all_bank() if q['id'] in set(seen[-12:])]
    recent_signatures={item_signature(q) for q in recent_rows}
    recent_points=[q['point'] for q in recent_rows]
    recent_families=[family(q) for q in recent_rows]
    def target(q):
        p=q['point'];return max(floor,min(ceiling,levels.get(p,['easy','medium','hard'].index(model.difficulty(mastery.get(p,.3))))))
    def score(q):
        p=q['point'];return (abs(q['level']-target(q)),item_signature(q) in recent_signatures,recent_families.count(family(q)),last.get(q['id'],-1),not ('-special-' in q.get('family_id','')),recent_points.count(p),mastery.get(p,.3))
    chosen=min(rows,key=score)
    result=public(chosen);result['target_level']=target(chosen)
    # Only expert core questions use a timer. Other learning and remediation remain untimed.
    if context in ('boss:king','boss:guardian','boss:dragon','boss:elias') and chosen['level']==3:result['time_limit']=75
    return result

def grade(id,choice,mastery,assisted,seen,failures,requested=False):
    q=lookup(id)
    if not q or not valid_mastery(mastery) or type(assisted) is not bool or type(failures) is not int or not 0<=failures<=10000 or type(requested) is not bool: raise ValueError('Invalid answer')
    correct,explanation=evaluate(q,choice)
    result={'correct':correct,'point':q['point'],'mastery':model.update(mastery,correct,assisted),'explanation':explanation}
    if not correct:
        help=remediate(id,choice,seen);result.update(practice=public(lookup(help['practice']['id'])),source=help['source'])
    return result
