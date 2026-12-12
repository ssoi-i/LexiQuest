"""Optional AI selects reviewed teaching material; offline is always available."""
import os, json, logging, sqlite3, time
from pathlib import Path
from contextlib import closing
from datetime import date
from learning_engine import remediate, load_bank

LOG = logging.getLogger(__name__)
ROOT = Path(__file__).resolve().parent
try:
    from dotenv import load_dotenv
    load_dotenv(ROOT / '.env')
except ImportError:
    pass

class AIEngine:
    def __init__(self, mode=None, client=None, ledger=None):
        self.mode = (mode or os.getenv('AI_MODE','OFFLINE')).upper()
        self.client = client
        self.ledger = Path(ledger or ROOT / 'instance' / 'ai_usage.sqlite3')
        self.cache = {}
        self.cooldown = 0

    def reserve(self):
        # Persistent per-installation daily and lifetime attempt caps, including failures.
        self.ledger.parent.mkdir(parents=True, exist_ok=True)
        with closing(sqlite3.connect(self.ledger, timeout=2)) as db:
            with db:
                db.execute('CREATE TABLE IF NOT EXISTS attempts (day TEXT NOT NULL)')
                db.execute('BEGIN IMMEDIATE')
                total = db.execute('SELECT COUNT(*) FROM attempts').fetchone()[0]
                daily = db.execute('SELECT COUNT(*) FROM attempts WHERE day=?',(date.today().isoformat(),)).fetchone()[0]
                if total >= 100 or daily >= (3 if self.mode == 'AI_TEST' else 10):
                    return False
                db.execute('INSERT INTO attempts VALUES (?)',(date.today().isoformat(),))
                return True

    def help(self, question_id, choice, seen=(), *, requested=False, failures=1):
        base = remediate(question_id, choice, seen)
        if self.mode not in ('AUTO','AI_TEST') or not (requested or failures >= 2):
            return base
        if time.monotonic() < self.cooldown:
            return base
        try:
            q = next(x for x in load_bank() if x['id']==question_id)
            if choice == q['answer']:
                return base
            # Model may choose only from reviewed alternatives; never controls correctness.
            candidates = [x for x in load_bank() if x['point']==q['point'] and x['subskill']==q['subskill'] and x['id']!=question_id]
            unseen = [x for x in candidates if x['id'] not in seen]
            candidates = unseen or candidates
            if not candidates:
                return base
            ids = tuple(x['id'] for x in candidates)
            key = (question_id, choice, ids)
            if key in self.cache:
                return self.cache[key]
            if self.client is None:
                if not os.getenv('OPENAI_API_KEY'):
                    return base
                from openai import OpenAI
                self.client = OpenAI(timeout=8.0,max_retries=0)
            if not self.reserve():
                return base
            payload = {'question':q['question'],'wrong_option':q['options'][choice], 'reviewed_explanation':base['explanation'],'candidates':[{'id':x['id'],'question':x['question'],'level':x['level']} for x in candidates]}
            response = self.client.responses.create(model='gpt-6-luna', instructions='Choose the best reviewed follow-up question for this error. Return only JSON with one key practice_id. Do not invent IDs.',input=json.dumps(payload,ensure_ascii=False),max_output_tokens=100,store=False)
            result = json.loads(response.output_text)
            if not isinstance(result,dict) or set(result)!= {'practice_id'} or result['practice_id'] not in ids:
                raise ValueError('invalid selection')
            chosen = next(x for x in candidates if x['id']==result['practice_id'])
            out = dict(base,source='ai_selected',practice={k:v for k,v in chosen.items() if k not in ('answer','feedback','hints')})
            if len(self.cache)>=128: self.cache.clear()
            self.cache[key]=out
            return out
        except Exception as exc:
            LOG.warning('AI fallback: %s',type(exc).__name__)
            self.cooldown = time.monotonic()+60
            return base
