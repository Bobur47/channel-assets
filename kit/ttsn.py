# Robust per-line edge-tts: retries each line, writes out/<i>.mp3 + .json, never aborts.
import edge_tts, asyncio, json, os, sys, time
job = json.load(open(sys.argv[1])); ep = sys.argv[2]; L = job[ep]
VO = {'D': 'ru-RU-DmitryNeural', 'S': 'ru-RU-SvetlanaNeural', 'R': 'ru-RU-DariyaNeural'}
os.makedirs('out', exist_ok=True)
async def once(i, l, rate, pitch):
    c = edge_tts.Communicate(l[3], VO[l[0]], rate=rate, pitch=pitch, boundary='WordBoundary'); a = b''; w = []
    async for ch in c.stream():
        if ch['type'] == 'audio': a += ch['data']
        elif ch['type'] == 'WordBoundary': w.append({'w': ch['text'], 's': ch['offset'] / 1e7, 'd': ch['duration'] / 1e7})
    if len(a) > 2000:
        open(f'out/ep{ep}_{i}.mp3', 'wb').write(a); json.dump(w, open(f'out/ep{ep}_{i}.json', 'w'), ensure_ascii=False); return True
t0 = time.time()
while time.time() - t0 < 1500:
    left = [i for i in range(len(L)) if not os.path.exists(f'out/ep{ep}_{i}.mp3')]
    print('left', left, flush=True)
    if not left: break
    for i in left:
        ok = False
        try: ok = asyncio.run(asyncio.wait_for(once(i, L[i], L[i][1], L[i][2]), 25))
        except Exception as e: print(i, type(e).__name__, flush=True)
        time.sleep(1 if ok else 5)
    time.sleep(15)
print('missing', [i for i in range(len(L)) if not os.path.exists(f'out/ep{ep}_{i}.mp3')])
