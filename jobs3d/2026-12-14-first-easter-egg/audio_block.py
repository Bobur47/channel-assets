cuts = [2.96, 7.13, 12.1, 16.17, 18.15, 23.71, 25.66]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .55)
put(fx, impact(), 9.6, .6)
put(fx, coin(), 14.4, .9); put(fx, impact(), 14.5, .5)
put(fx, coin(), 21.8, .9)
put(fx, whoosh(), 22.8, .6)
for k in range(10): put(fx, popfx(), 23.75+k*.08, .35)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
