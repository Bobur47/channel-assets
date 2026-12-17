cuts = [3.53, 10.14, 14.32, 18.5, 22.5, 28.03]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .55)
for a in [10.44, 11.14, 11.94, 12.74, 13.44]: put(fx, popfx(), a, .6)
put(fx, coin(), 15.15, .8)
for k in range(3): put(fx, impact(), 20.0+k*.25, .5)
for k in range(5): put(fx, coin(), 23.9+k*.25, .45)
put(fx, impact(), 26.1, .6)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
