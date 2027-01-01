import json, os, time, urllib.request, sys, tarfile
K = os.environ['SV_KEY']; B = 'https://secretvoicer.com/api/v1'
def rq(m, p, d=None):
    r = urllib.request.Request(B + p, method=m, data=json.dumps(d).encode() if d else None,
        headers={'X-API-Key': K, 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0'})
    return json.load(urllib.request.urlopen(r, timeout=120))
job = json.load(open(sys.argv[1])); out = 'sv_out'; os.makedirs(out, exist_ok=True)
print('balance', rq('GET', '/balance'))
def find(o, keys):
    if isinstance(o, dict):
        for k, v in o.items():
            if k in keys and v: return v
            f = find(v, keys)
            if f: return f
    if isinstance(o, list):
        for v in o:
            f = find(v, keys)
            if f: return f
try:
  for i, (role, text) in enumerate(job['l']):
    fn = f'{out}/{i:03d}.json'
    if not text.strip() or os.path.exists(fn): continue
    for att in range(3):
        try:
            t = rq('POST', '/synthesize', {'text': text, 'voice_id': job['v'][role], 'mode': 'realistic', 'stability': 0.5,
                   'similarity_boost': 0.75, 'style': 0, 'rate': 1, 'with_timestamps': True})
            if i == 0: print(json.dumps(t)[:500])
            tid = find(t, {'task_id', 'id'})
            for _ in range(150):
                s = rq('GET', f'/task/{tid}'); st = str(find(s, {'status'}) or '').lower()
                if st in ('completed', 'done', 'success', 'finished') or find(s, {'audio_url'}): break
                if st in ('failed', 'error'): raise Exception(json.dumps(s)[:300])
                time.sleep(3)
            if i == 0: print(json.dumps(s)[:800])
            url = find(s, {'audio_url', 'url'})
            if url.startswith('/'): url = 'https://secretvoicer.com' + url
            urllib.request.urlretrieve(url, f'{out}/{i:03d}.mp3')
            json.dump(s, open(fn, 'w'), ensure_ascii=False); print(i, role, 'ok', flush=True); break
        except Exception as e:
            print(i, 'err', e, flush=True); time.sleep(5)
finally:
  try: print('balance', rq('GET', '/balance'))
  except Exception as e: print(e)
  with tarfile.open(f'tmp/{job["id"]}_voice.tgz', 'w:gz') as tf: tf.add(out)
