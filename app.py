from flask import Flask, render_template, request, jsonify
from pathlib import Path
import json, math
from bkt import BKT
app = Flask(__name__)
model = BKT()
def load(name):
    return json.loads((Path(__file__).parent / 'data' / (name+'.json')).read_text(encoding='utf-8'))
@app.get('/')
def home():
    return render_template('index.html', config_data={k:load(k) for k in ('companions','presets')})
@app.post('/api/question')
def question():
    d=request.get_json(); skill=d.get('skill'); mastery=d.get('mastery',.3)
    if type(mastery) not in (int,float) or not 0<=mastery<=1: return jsonify(error='Invalid mastery'),400
    rows=[q for q in load('questions') if q['skill']==skill]
    if not rows: return jsonify(error='Invalid skill'),400
    q=next(q for q in rows if q['difficulty']==model.difficulty(mastery))
    return jsonify({k:v for k,v in q.items() if k!='answer'})
@app.post('/api/answer')
def answer():
    d=request.get_json(); q=next((q for q in load('questions') if q['id']==d.get('id')),None)
    m=d.get('mastery'); choice=d.get('choice'); assisted=d.get('assisted',False)
    if not q or type(m) not in (int,float) or not 0<=m<=1 or type(choice) is not int or not 0<=choice<len(q['options']) or type(assisted) is not bool: return jsonify(error='Invalid answer'),400
    correct=choice==q['answer']; new=model.update(m,correct,assisted)
    return jsonify(correct=correct,mastery=new,answer=q['options'][q['answer']],difficulty=model.difficulty(new))
if __name__ == '__main__':
    app.run(host='127.0.0.1', debug=False)
