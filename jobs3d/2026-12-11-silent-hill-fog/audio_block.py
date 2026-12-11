cuts = [3.33, 6.97, 10.28, 15.47, 18.98, 23.33, 26.96]
for c in cuts: put(fx, whoosh(), c - .2, .45)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .45)
def static(d=1.0):
    t = tt(d); return np.random.RandomState(7).randn(len(t))*.06*np.minimum(1,t*10)*np.minimum(1,(d-t)*10)
def drone(d=3.0):
    t = tt(d); return (np.sin(2*np.pi*55*t)+.5*np.sin(2*np.pi*82.5*t))*.12*np.minimum(1,t*2)*np.minimum(1,(d-t)*2)
put(fx, drone(3.2), 0.0, .8)
for k in range(5): put(fx, popfx(), 10.6+k*.9, .4)
put(fx, drone(3.5), 15.5, .9)
put(fx, static(1.2), 19.6, .9); put(fx, static(1.6), 21.0, 1.0); put(fx, impact(), 22.6, .6)
put(fx, drone(3.6), 23.3, .7)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
