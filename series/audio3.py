# Generic dark cinematic bed + per-scene SFX from the episode spec.  usage: audio3.py tim.json epN out.wav
import numpy as np, json, sys, wave, importlib
from scipy.signal import butter, sosfilt
SR = 44100
tim = json.load(open(sys.argv[1])); EP = importlib.import_module(sys.argv[2]); OUTF = sys.argv[3]
SEG = tim['segs']; T = tim['total'] + 2.8
N = int(T * SR); t = np.arange(N) / SR
rng = np.random.default_rng(EP.EPNUM * 7)
L = np.zeros(N); R = np.zeros(N)
def at(x): return int(x * SR)
def lp(x, fc): return sosfilt(butter(2, fc / (SR / 2), 'low', output='sos'), x)
def hp(x, fc): return sosfilt(butter(2, fc / (SR / 2), 'high', output='sos'), x)
def bp(x, lo, hi): return sosfilt(butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band', output='sos'), x)
def add(sig, sec, g=1.0, pan=0.0):
    i = at(sec)
    if i < 0: sig = sig[-i:]; i = 0
    j = min(N, i + len(sig))
    if i >= N or j <= i: return
    s = sig[:j - i] * g; L[i:j] += s * (1 - max(0, pan)); R[i:j] += s * (1 + min(0, pan))
def saw(f, n, ph=0): x = (np.arange(n) / SR * f + ph) % 1.0; return 2 * x - 1
def env(n, a, d): tt = np.arange(n) / SR; return np.minimum(1, tt / max(a, 1e-3)) * np.exp(-tt / d)
def noise(d): return rng.standard_normal(at(d))

# ---- music ----
inten = 0.5 + 0.4 * (t / T) ** 1.5
sub = 0.22 * np.sin(2 * np.pi * 27.5 * t) + 0.16 * np.sin(2 * np.pi * 41.2 * t + 0.3 * np.sin(t * .21))
chords = [[55, 110, 130.8, 164.8, 246.9], [43.65, 87.3, 130.8, 174.6, 220], [36.7, 73.4, 146.8, 174.6, 220], [41.2, 82.4, 123.5, 164.8, 207.7]]
pad = np.zeros(N); CL = 8.0
for ci in range(int(T / CL) + 1):
    ch = chords[(ci + EP.EPNUM) % 4]; a = at(ci * CL); b = min(N, at((ci + 1) * CL + 1.5)); n = b - a
    if n <= 0: continue
    v = np.zeros(n)
    for f in ch:
        for det in (-0.12, 0.0, 0.13): v += saw(f * (1 + det / 100 * 3), n, rng.random()) / 15
    e = np.minimum(1, np.arange(n) / SR / 2.0) * np.minimum(1, (n - np.arange(n)) / SR / 1.5); pad[a:b] += v * e
padL = lp(pad, 520); padR = lp(np.roll(pad, 900), 520)
wob = 0.75 + 0.25 * np.sin(2 * np.pi * t / 11)
eighth = 60 / 92 / 2; pul = np.zeros(N); k = 0; x = 0.0
while x < T:
    f = [55, 55, 55, 65.4, 55, 55, 49, 55][k % 8]; n = at(eighth * .9)
    s = lp(saw(f, n), 380) * env(n, .004, .12); i = at(x); j = min(N, i + n); pul[i:j] += s[:j - i]; x += eighth; k += 1
pul *= np.clip((inten - .55) * 2.2, 0, 1)
glass = 0.03 * np.sin(2 * np.pi * 880 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 7)) * np.clip(inten - .4, 0, 1)
L += (sub * .9 + padL * wob * .9 + pul * .55 + glass) * inten * .5
R += (sub * .9 + padR * wob * .9 + pul * .55 + glass * .8) * inten * .5
# ticking through the middle third
def tick(f): n = at(.03); return hp(rng.standard_normal(n), 2500) * env(n, .0005, .006) * .5 + np.sin(2 * np.pi * f * np.arange(n) / SR) * env(n, .0005, .004) * .2
x = T * 0.3; k = 0
while x < T * 0.62: add(tick(3200 if k % 2 else 2600), x, .45, pan=.3 if k % 2 else -.3); x += .5; k += 1
# heartbeat in the last quarter
def heartbeat():
    out = np.zeros(at(.6))
    for off, g in ((0, 1), (.17, .7)):
        n = at(.25); tt = np.arange(n) / SR; s = np.sin(2 * np.pi * (45 + 30 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 14) * g; i = at(off); out[i:i + n] += s
    return out
x = T * 0.72
while x < T - 3.5: add(heartbeat(), x, .5); x += .85

# ---- sfx library ----
def boom(d=2.2, f0=48):
    n = at(d); tt = np.arange(n) / SR; f = f0 + 70 * np.exp(-tt * 10)
    return np.tanh(2.5 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-tt * 1.6) + lp(noise(d), 300) * np.exp(-tt * 5) * 1.5
def hit():
    n = at(.7); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * np.cumsum(60 + 120 * np.exp(-tt * 25)) / SR) * np.exp(-tt * 7) + hp(noise(.7), 1500) * np.exp(-tt * 30) * .4
def riser(d=1.5):
    n = at(d); tt = np.arange(n) / SR; f = 200 + 1400 * (tt / d) ** 2
    return bp(noise(d), 300, 6000) * (tt / d) ** 2.2 * .8 + np.sin(2 * np.pi * np.cumsum(f) / SR) * (tt / d) ** 3 * .25
def whoosh(d=.5): n = at(d); tt = np.arange(n) / SR; return bp(noise(d), 400, 3000) * np.sin(np.pi * tt / d) ** 2
def snap(): n = at(.35); tt = np.arange(n) / SR; return hp(noise(.35), 1200) * np.exp(-tt * 30) + np.sin(2 * np.pi * 2200 * tt) * np.exp(-tt * 40) * .5 + np.sin(2 * np.pi * 140 * tt) * np.exp(-tt * 12) * .6
def screech(d=1.4):
    n = at(d); tt = np.arange(n) / SR; f = 900 + 300 * np.sin(2 * np.pi * 3 * tt)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 1.2) * .25 + bp(noise(d), 2000, 6000) * np.exp(-tt * 2) * .3
def creak(d=1.2):
    n = at(d); tt = np.arange(n) / SR; f = 180 + 120 * np.sin(2 * np.pi * .8 * tt)
    s = saw(1, n) * 0
    ph = np.cumsum(f) / SR; s = (np.sin(2 * np.pi * ph) > 0.6).astype(float) * 0.5
    return bp(s + noise(d) * .2, 200, 2500) * np.sin(np.pi * tt / d) * 1.4
def static(d=1.2): n = at(d); tt = np.arange(n) / SR; return bp(noise(d), 1000, 5000) * (0.4 + 0.6 * (np.sin(2 * np.pi * 7 * tt) > 0)) * np.exp(-tt * .8) * .6
def scrape(d=3.0):
    n = at(d); tt = np.arange(n) / SR; m = (np.sin(2 * np.pi * 1.6 * tt) > 0).astype(float)
    return bp(noise(d), 1500, 5000) * m * .5 + np.sin(2 * np.pi * (1300 + 200 * np.sin(2 * np.pi * 9 * tt)) * tt) * m * .08
def sting():
    n = at(2.5); tt = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * tt) for f in (110, 116.5, 220, 233)) / 4
    return (s * np.exp(-tt * 1.0) + hp(noise(2.5), 3000) * np.exp(-tt * 6) * .3) * 1.2 + boom(2.5, 40) * .6
def click(): n = at(.12); tt = np.arange(n) / SR; return hp(noise(.12), 2000) * np.exp(-tt * 80) + np.sin(2 * np.pi * 900 * tt) * np.exp(-tt * 70) * .6
def slice_(): n = at(.5); tt = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(3000 - 2500 * tt / .5) / SR) * np.exp(-tt * 8) * .5 + hp(noise(.5), 4000) * np.exp(-tt * 10) * .4
def slide(d=1.0): n = at(d); tt = np.arange(n) / SR; return bp(noise(d), 300, 1800) * np.sin(np.pi * tt / d) * .9
def steps_run(d=3.0):
    out = np.zeros(at(d)); x = 0.0
    while x < d - .2:
        n = at(.15); tt = np.arange(n) / SR; s = lp(noise(.15), 600) * np.exp(-tt * 35) * 2 + np.sin(2 * np.pi * 90 * tt) * np.exp(-tt * 30)
        i = at(x); out[i:i + n] += s[:len(out) - i]; x += 0.27
    return out
def siren(d=4.0):
    n = at(d); tt = np.arange(n) / SR; f = 700 + 300 * (np.sin(2 * np.pi * 1.2 * tt) > 0)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * .18 * np.minimum(1, tt / .5)
def cuffs(): return np.concatenate([click() * 1.2, np.zeros(at(.1)), click()])
def paper_(): return bp(noise(.6), 2000, 7000) * np.sin(np.pi * np.arange(at(.6)) / at(.6)) * .5
def keys():
    out = np.zeros(at(.8))
    for k in range(6):
        n = at(.2); tt = np.arange(n) / SR; s = np.sin(2 * np.pi * (3000 + rng.random() * 2000) * tt) * np.exp(-tt * 30) * .3; i = at(k * .1); out[i:i + n] += s
    return out
def whoosh_big(): return whoosh(1.0) * 1.5 + boom(1.0, 60) * .5
LIB = dict(boom=lambda: boom(), hit=hit, snap=snap, screech=lambda: screech(), creak=lambda: creak(), static=lambda: static(), scrape=lambda: scrape(),
           sting=sting, click=click, slice=slice_, slide=lambda: slide(), steps_run=lambda: steps_run(), siren=lambda: siren(), cuffs=cuffs,
           paper=paper_, keys=keys, whoosh_big=whoosh_big)

def seg(sc):
    for s in SEG:
        if s['scene'] == sc: return s['start'], s['end']
for s in SEG[1:]: add(whoosh(.45), s['start'] - .22, .35, pan=rng.uniform(-.4, .4))
add(boom(2.0, 44), 0.0, .9)
for sc, o in EP.SCENES.items():
    if seg(sc) is None: continue
    a, b = seg(sc)
    for f, kind, g in o.get('sfx', []):
        tt = a + (b - a) * f
        if kind in ('hit', 'boom', 'sting'): add(riser(1.2), tt - 1.2, .35)
        add(LIB[kind](), tt, g)
    if 'stamp' in o:
        tt = a + (b - a) * o['stamp'][1]; add(hit(), tt, .8)
    if 'plaque' in o: add(hit(), a + .1, .5)
add(boom(3.0, 34), T - 2.8, 1.1); add(whoosh(.9), T - 2.8, .5)
out = np.stack([L, R], 1); out = out / (np.max(np.abs(out)) + 1e-9) * .6
w = wave.open(OUTF, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close(); print('bed ok', round(T, 2))
