# usage: prep2.py roles(e.g. MNNNNDMDNNN) tts.mp3 tts.words.json prefix  -> tim_<p>.json, voice_<p>.wav
import json, subprocess, wave, sys, os, numpy as np
R = sys.argv[1]; MP3 = sys.argv[2]; d = json.load(open(sys.argv[3])); P = sys.argv[4]
st = d['starts']; tot = d['total']; G = 0.28
FX = {'N': (1.12, "atempo=1.12,highpass=f=60,equalizer=f=180:t=q:w=1:g=2,acompressor=threshold=0.12:ratio=2.5:attack=8:release=120"),
      'M': (1.05, "atempo=1.05,highpass=f=90,acompressor=threshold=0.12:ratio=3,volume=1.15"),
      'D': (1.0, "highpass=f=60,equalizer=f=150:t=q:w=1:g=3,acompressor=threshold=0.12:ratio=3")}
os.makedirs('vl_' + P, exist_ok=True); durs = []
for i, r in enumerate(R):
    a = st[i]; b = (st[i + 1] if i + 1 < len(st) else tot) - G
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', str(a), '-t', str(b - a), '-i', MP3, '-af', FX[r][1] + ',areverse,silenceremove=start_periods=1:start_silence=0.06:start_threshold=-42dB,areverse', '-ar', '44100', '-ac', '1', f'vl_{P}/{i}.wav'], check=True)
    with wave.open(f'vl_{P}/{i}.wav') as w: durs.append(w.getnframes() / w.getframerate())
t = 0.25; starts = []
for i in range(len(R)):
    starts.append(round(t, 3)); t += durs[i] + (0.22 if i + 1 < len(R) and R[i + 1] != R[i] else 0.12)
total = t; words = []
for w in d['words']:
    i = w['line']; k = FX[R[i]][0]; s0 = w['s'] - st[i]
    words.append([round(starts[i] + s0 / k, 3), round(starts[i] + (s0 + w['d']) / k, 3), w['w'], R[i], i])
json.dump({'total': round(total, 3), 'words': words, 'starts': starts}, open(f'tim_{P}.json', 'w'), ensure_ascii=False)
SR = 44100; N = int((total + 3) * SR); v = np.zeros(N)
for i in range(len(R)):
    with wave.open(f'vl_{P}/{i}.wav') as w: x = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
    a = int(starts[i] * SR); v[a:a + len(x)] += x[:N - a]
v = v / np.max(np.abs(v)) * 0.9
with wave.open(f'voice_{P}.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((v * 32767).astype(np.int16).tobytes())
print(P, round(total, 2))
