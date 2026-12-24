# bed music + sfx for toon episodes. usage: audio_toon.py tim.json epmodule out.wav
import json, sys, math, importlib, numpy as np, wave
SR = 44100
tim = json.load(open(sys.argv[1])); mod = importlib.import_module(sys.argv[2]); OUT = sys.argv[3]
from toon import Ep
ep = Ep(tim, mod); D = ep.end + 0.5; N = int(D * SR); t = np.arange(N) / SR
rng = np.random.default_rng(3)
bpm = 104; beat = 60 / bpm
mus = np.zeros(N)
def env(n, a=0.005, r=0.25):
    x = np.arange(n) / SR; return np.minimum(1, x / a) * np.exp(-x / r)
def put(buf, sig, at, g=1.0):
    i = int(at * SR)
    if i >= len(buf): return
    m = min(len(sig), len(buf) - i); buf[i:i + m] += sig[:m] * g
# chords (C - Am - F - G), marimba-like plucks + soft bass + light kick/hat
prog = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]
f = lambda m: 440 * 2 ** ((m - 69) / 12)
nb = int(D / beat) + 1
for b in range(nb):
    at = b * beat; ch = prog[(b // 4) % 4]
    n = int(0.6 * SR); x = np.arange(n) / SR
    note = ch[[0, 1, 2, 1][b % 4]] + 12
    pl = (np.sin(2 * np.pi * f(note) * x) + 0.3 * np.sin(2 * np.pi * f(note) * 4 * x) * np.exp(-x * 30)) * env(n, 0.003, 0.18)
    put(mus, pl, at, 0.22)
    if b % 2 == 1: put(mus, pl, at + beat / 2, 0.12)
    if b % 4 == 0:
        nn = int(beat * 4 * SR); xx = np.arange(nn) / SR
        put(mus, np.sin(2 * np.pi * f(ch[0] - 24) * xx) * env(nn, 0.01, 0.9), at, 0.30)
    kn = int(0.18 * SR); kx = np.arange(kn) / SR
    if b % 2 == 0: put(mus, np.sin(2 * np.pi * (50 + 90 * np.exp(-kx * 30)) * kx) * np.exp(-kx * 18), at, 0.35)
    hn = int(0.05 * SR); put(mus, rng.normal(0, 1, hn) * np.exp(-np.arange(hn) / SR * 80), at + beat / 2, 0.05)
fx = np.zeros(N)
def whoosh():
    n = int(0.35 * SR); x = np.arange(n) / SR; s = rng.normal(0, 1, n)
    s = np.convolve(s, np.ones(12) / 12, 'same'); return s * np.sin(np.pi * x / x[-1]) ** 2
def pop():
    n = int(0.12 * SR); x = np.arange(n) / SR; return np.sin(2 * np.pi * (900 - 2500 * x) * x) * np.exp(-x * 35)
def hit():
    n = int(0.5 * SR); x = np.arange(n) / SR
    return (np.sin(2 * np.pi * (60 + 100 * np.exp(-x * 20)) * x) * np.exp(-x * 7) + rng.normal(0, 0.4, n) * np.exp(-x * 25))
for (t0, name, arg) in ep.shots:
    if t0 > 0.2: put(fx, whoosh(), t0 - 0.15, 0.25)
    if arg.get('shake'): put(fx, hit(), t0, 0.5)
    else: put(fx, pop(), t0 + 0.05, 0.18)
for e in getattr(mod, 'SFX', []):
    put(fx, {'pop': pop, 'hit': hit, 'whoosh': whoosh}[e[1]](), e[0], e[2] if len(e) > 2 else 0.4)
# music ducks under voice handled at mix; fade out at end
fade = np.clip((D - t) / 1.2, 0, 1); mus *= fade
out = mus * 0.6 + fx
out = out / max(1e-6, np.max(np.abs(out))) * 0.8
with wave.open(OUT, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('bed', round(D, 2))
