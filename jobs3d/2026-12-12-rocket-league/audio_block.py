cuts = [3.34, 8.16, 12.89, 15.02, 18.11, 23.51, 26.84]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .55)
def crowd(d=2.0):
    t = tt(d); return np.random.RandomState(9).randn(len(t))*.06*np.minimum(1,t*3)*np.minimum(1,(d-t)*3)
put(fx, impact(), .8, .6); put(fx, impact(), 2.2, .6); put(fx, crowd(2.5), .5, .8)
for k in range(10): put(fx, popfx(), 8.6+k*.35, .3)
for k in range(10): put(fx, popfx(), 15.3+k*.3, .25)
put(fx, impact(), 19.4, .7); put(fx, coin(), 19.6, .8)
put(fx, crowd(3.0), 23.6, 1.0); put(fx, impact(), 24.5, .6)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
