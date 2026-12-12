cuts = [3.59, 8.35, 13.19, 16.16, 20.42, 24.58, 27.70]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .55)
def drone(d=3.0):
    t = tt(d); return (np.sin(2*np.pi*55*t)+.5*np.sin(2*np.pi*82.5*t))*.12*np.minimum(1,t*2)*np.minimum(1,(d-t)*2)
put(fx, drone(3.4), 0.0, .8)
for k in range(4): put(fx, popfx(), 8.7+k*.9, .6)
put(fx, impact(), 11.6, .6)
put(fx, coin(), 16.7, .8)
put(fx, drone(4.0), 20.5, .9); put(fx, impact(), 22.4, .7)
for k in range(5): put(fx, coin(), 24.8+k*.5, .45)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
