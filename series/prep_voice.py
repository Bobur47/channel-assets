# usage: prep_voice.py lines_epN.json tts.mp3 tts.words.json out_prefix
import json, subprocess, wave, sys, numpy as np
L = json.load(open(sys.argv[1])); MP3 = sys.argv[2]; d = json.load(open(sys.argv[3])); P = sys.argv[4]
st = d['starts']; tot = d['total']; G = 0.28
FX = {'N': (1.12, "atempo=1.12,highpass=f=60,equalizer=f=180:t=q:w=1:g=2,acompressor=threshold=0.12:ratio=2.5:attack=8:release=120"),
      'M': (1.05, "atempo=1.05,highpass=f=90,acompressor=threshold=0.12:ratio=3,volume=1.15"),
      'W': (1.06, "atempo=1.06,highpass=f=110,acompressor=threshold=0.12:ratio=2.5,volume=1.05"),
      'D': (1.0, "highpass=f=60,equalizer=f=150:t=q:w=1:g=3,acompressor=threshold=0.12:ratio=3")}
import os; os.makedirs('vl_' + P, exist_ok=True)
durs = []
for i, l in enumerate(L):
    a = st[i]; b = (st[i + 1] if i + 1 < len(st) else tot) - G
    k, fx = FX[l['role']]
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', str(a), '-t', str(b - a), '-i', MP3, '-af', fx, '-ar', '44100', '-ac', '1', f'vl_{P}/{i}.wav'], check=True)
    with wave.open(f'vl_{P}/{i}.wav') as w: durs.append(w.getnframes() / w.getframerate())
gaps = []
for i, l in enumerate(L):
    g = 0.2
    if i + 1 < len(L) and L[i + 1]['role'] != l['role']: g = 0.32
    gaps.append(g)
t = 0.35; starts = []
for i in range(len(L)): starts.append(t); t += durs[i] + gaps[i]
total = t
words = []
for w in d['words']:
    i = w['line']; k = FX[L[i]['role']][0]; s0 = w['s'] - st[i]
    words.append([round(starts[i] + s0 / k, 3), round(starts[i] + (s0 + w['d']) / k, 3), w['w'], L[i]['role']])
segs = []
for i, l in enumerate(L):
    e = starts[i + 1] if i + 1 < len(L) else total
    if segs and segs[-1]['scene'] == l['scene']: segs[-1]['end'] = e
    else: segs.append({'scene': l['scene'], 'start': round(starts[i], 3) if i else 0.0, 'end': e})
json.dump({'segs': segs, 'total': round(total, 3), 'words': words, 'starts': starts}, open(f'tim_{P}.json', 'w'), ensure_ascii=False)
SR = 44100; N = int((total + 3) * SR); v = np.zeros(N)
for i in range(len(L)):
    with wave.open(f'vl_{P}/{i}.wav') as w: x = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
    a = int(starts[i] * SR); v[a:a + len(x)] += x[:N - a]
v = v / np.max(np.abs(v)) * 0.9
with wave.open(f'voice_{P}.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((v * 32767).astype(np.int16).tobytes())
print(P, round(total, 2))
