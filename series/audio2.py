# Dark cinematic synth underscore + SFX, in the style of animated survival-thriller shorts.
# usage: audio2.py tim.json  -> bed.wav (stereo)
import numpy as np, json, sys, wave
from scipy.signal import lfilter, butter, sosfilt
SR = 44100
tim = json.load(open(sys.argv[1])); SEG = tim['segs']   # list of {scene, start, end}
T = tim['total'] + 2.8
N = int(T * SR); t = np.arange(N) / SR
rng = np.random.default_rng(11)
L = np.zeros(N); R = np.zeros(N)

def seg(scene):  # first segment for a scene
    for s in SEG:
        if s['scene'] == scene: return s['start'], s['end']
    return None
def at(x): return int(x * SR)
def lp(x, fc, order=2): return sosfilt(butter(order, fc / (SR / 2), 'low', output='sos'), x)
def hp(x, fc, order=2): return sosfilt(butter(order, fc / (SR / 2), 'high', output='sos'), x)
def bp(x, lo, hi): return sosfilt(butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band', output='sos'), x)
def add(sig, sec, g=1.0, pan=0.0):
    i = at(sec)
    if i < 0: sig = sig[-i:]; i = 0
    j = min(N, i + len(sig))
    if i >= N: return
    s = sig[:j - i] * g
    L[i:j] += s * (1 - max(0, pan)); R[i:j] += s * (1 + min(0, pan))
def saw(f, n, ph=0):
    x = (np.arange(n) / SR * f + ph) % 1.0; return 2 * x - 1
def env_ad(n, a, d):
    tt = np.arange(n) / SR; return np.minimum(1, tt / max(a, 1e-3)) * np.exp(-tt / d)

# ---------- music ----------
# intensity curve over time (0..1): builds toward the end, dips before whisper
key_pts = [(0, .55), (seg(3)[0], .7), (seg(5)[0], .5), (seg(9)[0], .55), (seg(11)[0], .75), (seg(12)[0], .85),
           (seg(14)[0], .95), (seg(14)[0] + 0.4, .12), (seg(15)[0], .15), (seg(15)[0] + 0.05, 1.0), (T, .6)]
kx, ky = zip(*key_pts); inten = np.interp(t, kx, ky)

# 1) sub drone (A0/E1) with slow swell
sub = 0.22 * np.sin(2 * np.pi * 27.5 * t) + 0.16 * np.sin(2 * np.pi * 41.2 * t + 0.3 * np.sin(t * .21))
# 2) dark pad: detuned saws Am(add9) -> F -> Dm -> E, 8s per chord, lowpassed with slow filter LFO
chords = [[55, 110, 130.8, 164.8, 246.9], [43.65, 87.3, 130.8, 174.6, 220], [36.7, 73.4, 146.8, 174.6, 220], [41.2, 82.4, 123.5, 164.8, 207.7]]
pad = np.zeros(N); CL = 8.0
for ci in range(int(T / CL) + 1):
    ch = chords[ci % 4]; a = at(ci * CL); b = min(N, at((ci + 1) * CL + 1.5))
    n = b - a
    if n <= 0: continue
    v = np.zeros(n)
    for f in ch:
        for det in (-0.12, 0.0, 0.13):
            v += saw(f * (1 + det / 100 * 3), n, rng.random()) / 15
    e = np.minimum(1, np.arange(n) / SR / 2.0) * np.minimum(1, (n - np.arange(n)) / SR / 1.5)
    pad[a:b] += v * e
padL = lp(pad, 520); padR = lp(np.roll(pad, 900), 520)
# filter "breathing"
wob = 0.75 + 0.25 * np.sin(2 * np.pi * t / 11)
# 3) pulsing low synth (eighths), only when intensity high
bpm = 92; eighth = 60 / bpm / 2
pul = np.zeros(N); k = 0; x = 0.0
while x < T:
    f = [55, 55, 55, 65.4, 55, 55, 49, 55][k % 8]; n = at(eighth * .9)
    s = lp(saw(f, n), 380) * env_ad(n, .004, .12); i = at(x); j = min(N, i + n); pul[i:j] += s[:j - i]
    x += eighth; k += 1
pul *= np.clip((inten - .55) * 2.2, 0, 1)
# 4) high eerie tone (bowed glass)
glass = 0.03 * np.sin(2 * np.pi * 880 * t + 2 * np.sin(2 * np.pi * 5.5 * t) * .02) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 7))
glass *= np.clip(inten - .4, 0, 1)
musL = (sub * .9 + padL * wob * .9 + pul * .55 + glass) * inten
musR = (sub * .9 + padR * wob * .9 + pul * .55 + glass * .8) * inten
L += musL * .5; R += musR * .5

# ticking clock: from cable snap through phone call, faster near 'problem'
def tick(f=3200):
    n = at(.03); return hp(rng.standard_normal(n), 2500) * env_ad(n, .0005, .006) * .5 + np.sin(2 * np.pi * f * np.arange(n) / SR) * env_ad(n, .0005, .004) * .2
tk0 = seg(5)[0]; tk1 = seg(12)[0]; x = tk0; k = 0
while x < tk1:
    add(tick(3200 if k % 2 else 2600), x, .5, pan=.3 if k % 2 else -.3); x += .5; k += 1

# ---------- SFX ----------
def noise(d): return rng.standard_normal(at(d))
def boom(d=2.2, f0=48):
    n = at(d); tt = np.arange(n) / SR; f = f0 + 70 * np.exp(-tt * 10)
    s = np.tanh(2.5 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-tt * 1.6)
    s += lp(noise(d), 300) * np.exp(-tt * 5) * 1.5
    return s
def hit(): # short stamp hit
    n = at(.7); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * np.cumsum(60 + 120 * np.exp(-tt * 25)) / SR) * np.exp(-tt * 7) + hp(noise(.7), 1500) * np.exp(-tt * 30) * .4
def riser(d=2.0):
    n = at(d); tt = np.arange(n) / SR
    w = bp(noise(d), 300, 6000) * (tt / d) ** 2.2
    tone = saw(1, n) * 0; f = 200 + 1400 * (tt / d) ** 2
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * (tt / d) ** 3 * .25
    return w * .8 + tone
def whoosh(d=.5):
    n = at(d); tt = np.arange(n) / SR; return bp(noise(d), 400, 3000) * np.sin(np.pi * tt / d) ** 2
def snap():
    n = at(.35); tt = np.arange(n) / SR
    return hp(noise(.35), 1200) * np.exp(-tt * 30) + np.sin(2 * np.pi * 2200 * tt) * np.exp(-tt * 40) * .5 + np.sin(2 * np.pi * 140 * tt) * np.exp(-tt * 12) * .6
def metal_screech(d=1.4):
    n = at(d); tt = np.arange(n) / SR; f = 900 + 300 * np.sin(2 * np.pi * 3 * tt) + 200 * rng.standard_normal(n).cumsum() / np.sqrt(n) * 3
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 1.2) * .25 + bp(noise(d), 2000, 6000) * np.exp(-tt * 2) * .3
def beep(f=425, d=1.0):
    n = at(d); tt = np.arange(n) / SR; e = np.minimum(1, tt / .01) * np.minimum(1, (d - tt) / .01)
    return np.sin(2 * np.pi * f * tt) * e * .22
def step():
    n = at(.22); tt = np.arange(n) / SR
    return lp(noise(.22), 500) * np.exp(-tt * 28) * 2.2 + np.sin(2 * np.pi * 75 * tt) * np.exp(-tt * 22) * .8 + hp(noise(.22), 3000) * np.exp(-tt * 60) * .15
def heartbeat():
    out = np.zeros(at(.6))
    for off, g in ((0, 1), (.17, .7)):
        n = at(.25); tt = np.arange(n) / SR; s = np.sin(2 * np.pi * (45 + 30 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 14) * g
        i = at(off); out[i:i + n] += s
    return out
def flicker():  # electric buzz
    n = at(.9); tt = np.arange(n) / SR
    return (np.sign(np.sin(2 * np.pi * 100 * tt)) * .12 + hp(noise(.9), 2000) * .05) * (rng.random(n) > .3) * np.exp(-tt * 2)

# transitions on every new scene
for s in SEG[1:]:
    add(whoosh(.45), s['start'] - .22, .35, pan=rng.uniform(-.4, .4))
# 0: hook — falling: boom + screech + riser into first word
add(boom(2.5, 40), 0.0, 1.1); add(metal_screech(1.6), 0.05, .9)
# 2: Mark intro — elevator ding
a, b = seg(2); n = at(1.2); tt = np.arange(n) / SR
add((np.sin(2 * np.pi * 880 * tt) + .5 * np.sin(2 * np.pi * 1318 * tt)) * np.exp(-tt * 3) * .3, a + .2)
# 3: cable snap, lights flicker, drop
a, b = seg(3); add(snap(), a + .1, 1.2); add(flicker(), a + (b - a) * .3, .9); add(riser(1.2), a + (b - a) * .58 - 1.2, .5)
add(boom(2.0, 38), a + (b - a) * .58, 1.3); add(metal_screech(1.0), a + (b - a) * .58, .5)
# 4: НЕЛЬЗЯ stamp
a, b = seg(4); add(riser(1.4), a + (b - a) * .72 - 1.4, .5); add(hit(), a + (b - a) * .72, 1.0)
a, b = seg(5); add(hit(), a + (b - a) * .55, .8); add(snap(), a + (b - a) * .55, .6)
a, b = seg(6); add(hit(), a + .1, .6)
a, b = seg(8); add(hit(), a + .1, .6)
# phone
a, b = seg(9)
x = a + (b - a) * .6
c10 = seg(10)
while x < c10[1] - .3:
    add(beep(425, .9), x, .9, pan=.2); x += 1.7
# 1 проблема
a, b = seg(11); add(riser(1.6), a + (b - a) * .7 - 1.6, .6); add(boom(1.6, 50), a + (b - a) * .7, .9)
# footsteps on roof
a, b = seg(12); x = a + .3; e13 = seg(13)
while x < e13[0] + (e13[1] - e13[0]) * .6:
    add(step(), x, 1.1, pan=-.2 + .4 * ((x - a) / (e13[1] - a))); x += .68
add(step(), e13[0] + (e13[1] - e13[0]) * .72, 1.5)
# heartbeat over 12-14
x = a
while x < seg(14)[1]:
    add(heartbeat(), x, .55); x += .85
# whisper: everything drops, then final boom
a, b = seg(15); add(boom(2.8, 36), a, 1.4); add(riser(.8), a - .8, .3)
add(boom(3.0, 34), T - 2.8, 1.0); add(whoosh(.9), T - 2.8, .5)

out = np.stack([L, R], 1)
out = out / (np.max(np.abs(out)) + 1e-9) * .6
w = wave.open('bed.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
print('bed ok', round(T, 2))
