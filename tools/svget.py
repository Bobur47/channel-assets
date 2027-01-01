import json, os, time, urllib.request, sys, tarfile
K = os.environ['SV_KEY']; H = 'https://secretvoicer.com'
def get(p, raw=False):
    r = urllib.request.Request(p if p.startswith('http') else H + p, headers={'X-API-Key': K, 'User-Agent': 'Mozilla/5.0'})
    d = urllib.request.urlopen(r, timeout=120).read()
    return d if raw else json.loads(d)
def post(p, d):
    r = urllib.request.Request(H + p, method='POST', data=json.dumps(d).encode(), headers={'X-API-Key': K, 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0'})
    return json.load(urllib.request.urlopen(r, timeout=120))
job = json.load(open(sys.argv[1])); out = 'sv_get'; os.makedirs(out, exist_ok=True)
def fetch(tid, name):
    for _ in range(200):
        s = get(f'/api/v1/task/{tid}')
        if s.get('status') == 'COMPLETED' and s.get('alignment_status') == 'ready': break
        if s.get('status') in ('FAILED', 'ERROR'): raise Exception(str(s)[:300])
        time.sleep(4)
    open(f'{out}/{name}.mp3', 'wb').write(get(s['audio_url'], True))
    al = s.get('alignment_url')
    w = None
    for u in [al, f'/api/v1/task/{tid}/timings/json', f'/api/v1/task/{tid}/timings']:
        if not u: continue
        try: w = get(u); break
        except Exception as e: print('tim fail', u, e)
    json.dump({'task': s, 'tim': w}, open(f'{out}/{name}.json', 'w'), ensure_ascii=False)
    print(name, 'ok', flush=True)
for tid in job.get('ids', []):
    try: fetch(tid, str(tid))
    except Exception as e: print(tid, 'err', e, flush=True)
for i, role, text in job.get('synth', []):
    for att in range(3):
        try:
            t = post('/api/v1/synthesize', {'text': text, 'voice_id': job['v'][role], 'mode': 'realistic', 'stability': 0.5, 'similarity_boost': 0.75, 'style': 0, 'rate': 1, 'with_timestamps': True})
            fetch(t['task_id'], f'L{i}'); break
        except Exception as e: print(i, 'err', e, flush=True); time.sleep(5)
with tarfile.open('tmp/svget.tgz', 'w:gz') as tf: tf.add(out)
