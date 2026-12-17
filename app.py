from flask import Flask, render_template, request, jsonify
from pathlib import Path
import json
from trial_engine import select_question, grade, lookup
app=Flask(__name__)
def load(name):
    return json.loads((Path(__file__).parent/'data'/(name+'.json')).read_text(encoding='utf-8'))
@app.after_request
def no_cache(response):
    response.headers['Cache-Control'] = 'no-store'
    return response
@app.get('/')
def home():
    return render_template('index.html',config_data={k:load(k) for k in ('companions','presets','knowledge_points','dialogues')})
def data():
    d=request.get_json(silent=True)
    if not isinstance(d,dict): raise ValueError('Invalid request')
    return d
def seen(d):
    s=d.get('seen',[])
    if not isinstance(s,list) or len(s)>1000 or not all(isinstance(x,str) for x in s): raise ValueError('Invalid history')
    return s
@app.errorhandler(ValueError)
def invalid(e): return jsonify(error='Invalid request'),400
@app.post('/api/question')
def question():
    d=data(); return jsonify(select_question(d.get('skill'),d.get('mastery',{}),seen(d),d.get('levels'),d.get('floor',0),d.get('ceiling',3),d.get('context'),d.get('exclude')))
@app.post('/api/review')
def review():
    from trial_engine import public
    d=data(); q=lookup(d.get('id'))
    if not q: raise ValueError('Invalid question')
    return jsonify(public(q))
@app.post('/api/hint')
def hint():
    d=data(); q=lookup(d.get('id')); level=d.get('level')
    if not q or type(level) is not int or not 0<=level<=2: raise ValueError('Invalid hint')
    return jsonify(hint=q['hints'][level])
@app.post('/api/answer')
def answer():
    d=data(); return jsonify(grade(d.get('id'),d.get('choice'),d.get('mastery'),d.get('assisted',False),seen(d),d.get('failures',0),d.get('requested',False)))
@app.post('/api/cast')
def cast():
    from trial_engine import model, valid_mastery
    from learning_engine import evaluate
    d=data(); q=lookup(d.get('id')); c=d.get('choice'); m=d.get('mastery')
    if not q or not valid_mastery(m): raise ValueError('Invalid cast')
    correct,explanation=evaluate(q,c)
    return jsonify(correct=correct, mastery=model.update(m,correct,False),explanation=explanation)
if __name__=='__main__': app.run(host='127.0.0.1',debug=False)
