cuts = [2.6, 7.42, 10.34, 15.55, 19.35, 23.6, 26.88]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .55)
put(fx, impact(), 14.25, .6)
for k in range(4): put(fx, popfx(), 15.6+k*.6, .5); put(fx, impact(), 16.05+k*.6, .3)
put(fx, coin(), 18.2, .8)
put(fx, impact(), 20.8, .5); put(fx, coin(), 21.6, .8)
for k in range(5): put(fx, coin(), 23.8+k*.3, .4)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
