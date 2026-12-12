cuts = [3.45, 9.0, 10.25, 13.55, 18.8, 24.25, 26.3, 28.1]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .6)
def oink(d=.35):
    t = tt(d); f = 320+120*np.sin(2*np.pi*9*t); ph = np.cumsum(f)/sr
    return np.sign(np.sin(2*np.pi*ph))*.06*np.minimum(1,t*30)*np.minimum(1,(d-t)*20)
def hissfx(d=1.6):
    n = np.random.default_rng(3).standard_normal(int(d*sr)); n = n - lp(n, 6)
    t = tt(d); return n*.08*np.minimum(1,t*3)*np.minimum(1,(d-t)*6)
put(fx, oink(), 9.2, .8); put(fx, oink(), 9.7, .7)
put(fx, alarm(), 11.4, .5)
put(fx, impact(), 14.0, .6); put(fx, oink(.6), 15.8, .6)
put(fx, coin(), 20.0, .5)
put(fx, hissfx(1.9), 22.2, 1.0)
put(fx, hissfx(.6), 24.25, 1.0); put(fx, impact(), 24.75, 1.0); put(fx, impact(), 24.8, .8)
put(fx, coin(), 26.5, .7)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
