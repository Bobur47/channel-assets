cuts = [3.97, 9.78, 17.19, 19.0, 23.77, 27.96]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .55)
for k in range(9): put(fx, popfx(), 12.98+k*.333, .5)
put(fx, impact(), 17.25, .9)
for k in range(6): put(fx, impact(), 19.3+k*.7, .45)
for k in range(8): put(fx, popfx(), 23.9+k*.3, .3)
put(fx, coin(), 26.4, .9)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
