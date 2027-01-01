import json, os, time, urllib.request, urllib.error, sys, tarfile
K = os.environ['SV_KEY']; H = 'https://secretvoicer.com'
def get(p, raw=False):
    r = urllib.request.Request(p if p.startswith('http') else H + p, headers={'X-API-Key': K, 'User-Agent': 'Mozilla/5.0'})
    d = urllib.request.urlopen(r, timeout=300).read()
    return d if raw else json.loads(d)
def post(p, d):
    r = urllib.request.Request(H + p, method='POST', data=json.dumps(d).encode(), headers={'X-API-Key': K, 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0'})
    return json.load(urllib.request.urlopen(r, timeout=300))
job = json.load(open(sys.argv[1])); out = 'sv_get'; os.makedirs(out, exist_ok=True)
MODE = job.get('mode', 'realistic')
def fetch(tid, name):
    for _ in range(300):
        try: s = get(f'/api/v1/task/{tid}')
        except Exception as e: print('poll', e); time.sleep(5); continue
        if s.get('status') == 'COMPLETED' and s.get('alignment_status') == 'ready': break
        if s.get('status') in ('FAILED', 'ERROR'): raise Exception(str(s)[:300])
        time.sleep(4)
    open(f'{out}/{name}.mp3', 'wb').write(get(s['audio_url'], True))
    w = None
    for _ in range(4):
        try: w = get(s.get('alignment_url') or f'/api/task/{tid}/timings/json/'); break
        except Exception as e: print('tim fail', e); time.sleep(6)
    json.dump({'task': s, 'tim': w}, open(f'{out}/{name}.json', 'w'), ensure_ascii=False)
    print(name, 'ok', flush=True)
for tid in job.get('ids', []):
    try: fetch(tid, str(tid))
    except Exception as e: print(tid, 'err', e, flush=True)
for i, role, text in job.get('synth', []):
    mode = MODE
    for att in range(4):
        try:
            body = {'text': text, 'voice_id': job['v'][role], 'mode': mode, 'stability': job.get('stability', 0.5), 'similarity_boost': 0.75, 'style': job.get('style', 0), 'rate': 1, 'with_timestamps': True}
            t = post('/api/v1/synthesize', body)
            if att == 0 and i == job['synth'][0][0]: print('first', json.dumps(t)[:300])
            fetch(t['task_id'], f'L{i}'); break
        except urllib.error.HTTPError as e:
            msg = e.read().decode()[:300]; print(i, 'http', e.code, msg, flush=True)
            if e.code in (400, 422) and mode != 'realistic': mode = 'realistic'
            time.sleep(5)
        except Exception as e: print(i, 'err', e, flush=True); time.sleep(8)
with tarfile.open('tmp/svget.tgz', 'w:gz') as tf: tf.add(out)
