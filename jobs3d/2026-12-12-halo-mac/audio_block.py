cuts = [2.84, 8.73, 12.31, 15.20, 18.59, 22.51, 25.42]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .55)
def clap(d=1.6):
    t = tt(d); return np.random.RandomState(5).randn(len(t))*.08*np.minimum(1,t*6)*np.minimum(1,(d-t)*3)
put(fx, clap(2.2), 9.0, .9)
for k in range(8): put(fx, coin(), 12.6+k*.3, .45)
put(fx, impact(), 13.6, .6)
put(fx, impact(), 15.4, .7)
for k in range(4): put(fx, impact(), 18.8+k*.8, .45)
put(fx, coin(), 24.0, .7)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
