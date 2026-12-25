# own music bed + sfx for the long video. usage: audio_wide.py tim.json out.wav
import json, sys, numpy as np, wave
from wide import Ep
SR = 44100
tim = json.load(open(sys.argv[1])); OUT = sys.argv[2]
ep = Ep(tim); D = ep.end + 0.5; N = int(D * SR)
rng = np.random.default_rng(5)
f = lambda m: 440 * 2 ** ((m - 69) / 12)
def env(n, a=0.005, r=0.25):
    x = np.arange(n) / SR; return np.minimum(1, x / a) * np.exp(-x / r)
def put(buf, sig, at, g=1.0):
    i = int(at * SR)
    if i >= len(buf) or i < 0: return
    m = min(len(sig), len(buf) - i); buf[i:i + m] += sig[:m] * g
# moods by line ranges
MOODS = [(0, 3, 'tense'), (4, 24, 'calm'), (25, 27, 'tense'), (28, 37, 'warm'), (38, 48, 'tense'), (49, 58, 'calm'),
         (59, 68, 'warm'), (69, 77, 'tense'), (78, 88, 'up')]
PROG = dict(calm=[[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 65]],      # Am7 Fmaj7 Cmaj7 G7
            warm=[[48, 52, 55, 59], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 66]],
            tense=[[57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59]],                      # Am F Dm E
            up=[[53, 57, 60, 64], [55, 59, 62, 67], [57, 60, 64, 69], [48, 52, 55, 60]])
BPM = dict(calm=86, warm=92, tense=78, up=100)
mus = np.zeros(N)
def section(t0, t1, mood):
    bpm = BPM[mood]; beat = 60 / bpm; prog = PROG[mood]
    nb = int((t1 - t0) / beat) + 1
    for b in range(nb):
        at = t0 + b * beat
        if at > t1: break
        ch = prog[(b // 8) % 4]
        if b % 8 == 0:  # pad
            n = int(beat * 8 * SR); x = np.arange(n) / SR
            pad = sum(np.sin(2 * np.pi * f(m) * x) + 0.4 * np.sin(2 * np.pi * f(m) * 2.003 * x) for m in ch)
            pad *= np.minimum(1, x / 0.8) * np.minimum(1, (x[-1] - x) / 0.8) / len(ch)
            put(mus, pad, at, 0.10 if mood != 'tense' else 0.13)
            n2 = int(beat * 8 * SR); x2 = np.arange(n2) / SR
            put(mus, np.sin(2 * np.pi * f(ch[0] - 24) * x2) * np.minimum(1, x2 / 0.05) * np.exp(-x2 / 3), at, 0.22)
        # plucks (rhodes-like)
        if mood != 'tense' or b % 2 == 0:
            note = ch[[0, 2, 1, 3 % len(ch), 2, 1, 0, 2][b % 8] % len(ch)] + 12
            n = int(0.7 * SR); x = np.arange(n) / SR
            pl = (np.sin(2 * np.pi * f(note) * x) * (1 + 0.5 * np.sin(2 * np.pi * 5 * x) * 0.1) + 0.25 * np.sin(2 * np.pi * f(note) * 3 * x) * np.exp(-x * 20)) * env(n, 0.004, 0.35)
            put(mus, pl, at, 0.11)
        if mood in ('warm', 'up') and b % 2 == 1:
            n = int(0.4 * SR); x = np.arange(n) / SR
            put(mus, np.sin(2 * np.pi * f(ch[-1] + 12) * x) * env(n, 0.003, 0.15), at + beat / 2, 0.05)
        kn = int(0.2 * SR); kx = np.arange(kn) / SR
        kick = np.sin(2 * np.pi * (48 + 80 * np.exp(-kx * 30)) * kx) * np.exp(-kx * 14)
        if mood == 'tense':
            if b % 4 == 0: put(mus, kick, at, 0.30)
            tn = int(0.04 * SR); put(mus, np.sin(2 * np.pi * 1800 * np.arange(tn) / SR) * np.exp(-np.arange(tn) / SR * 120), at, 0.03)
        else:
            if b % 4 in (0, 2) and mood != 'calm' or b % 4 == 0: put(mus, kick, at, 0.26)
            if b % 4 == 2 and mood in ('warm', 'up'):
                sn = int(0.15 * SR); put(mus, rng.normal(0, 1, sn) * np.exp(-np.arange(sn) / SR * 30), at, 0.05)
            hn = int(0.03 * SR); put(mus, rng.normal(0, 1, hn) * np.exp(-np.arange(hn) / SR * 120), at + beat / 2, 0.025)
starts = tim['starts'] + [ep.end]
final = np.zeros(N, dtype=np.float32)
for a, b, mood in MOODS:
    t0 = 0 if a == 0 else starts[a] - 0.3
    t1 = (starts[b + 1] - 0.3) if b + 1 < len(tim['starts']) else ep.end
    mus = np.zeros(N, dtype=np.float32)
    section(t0, t1 + 1.0, mood)
    i0 = int(t0 * SR); i1 = min(N, int((t1 + 1.0) * SR)); fl = int(0.8 * SR)
    seg = mus[i0:i1].copy()
    if a: seg[:fl] *= np.linspace(0, 1, min(fl, len(seg)))[:len(seg[:fl])]
    seg[-fl:] *= np.linspace(1, 0, len(seg[-fl:]))
    final[i0:i1] += seg
    del mus
mus = final
fx = np.zeros(N)
def whoosh():
    n = int(0.3 * SR); x = np.arange(n) / SR; s = rng.normal(0, 1, n); s = np.convolve(s, np.ones(16) / 16, 'same'); return s * np.sin(np.pi * x / x[-1]) ** 2
def pop():
    n = int(0.10 * SR); x = np.arange(n) / SR; return np.sin(2 * np.pi * (900 - 2500 * x) * x) * np.exp(-x * 35)
def hit():
    n = int(0.5 * SR); x = np.arange(n) / SR; return np.sin(2 * np.pi * (55 + 100 * np.exp(-x * 20)) * x) * np.exp(-x * 7) + rng.normal(0, 0.3, n) * np.exp(-x * 25)
def ding():
    n = int(1.2 * SR); x = np.arange(n) / SR; return (np.sin(2 * np.pi * 1318 * x) + 0.5 * np.sin(2 * np.pi * 1975 * x)) * np.exp(-x * 4)
CARDS = {'bigtext', 'year', 'stop', 'fact', 'poll', 'poll3', 'title', 'logo', 'steam', 'fund'}
for (t0, name, a) in ep.shots:
    if t0 < 0.2: continue
    put(fx, whoosh(), t0 - 0.12, 0.10)
    if a.get('shake'): put(fx, hit(), t0, 0.45)
    elif name == 'stop': put(fx, hit(), t0, 0.40)
    elif name in ('poll', 'poll3'): put(fx, ding(), t0 + 0.1, 0.20)
    elif name in CARDS: put(fx, pop(), t0 + 0.05, 0.14)
t = np.arange(N) / SR
mus *= np.clip((D - t) / 2.0, 0, 1) * np.clip(t / 0.5, 0, 1)
out = mus / max(1e-6, np.max(np.abs(mus))) * 0.55 + fx * 0.6
out = out / max(1e-6, np.max(np.abs(out))) * 0.85
with wave.open(OUT, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('bed', round(D, 2))