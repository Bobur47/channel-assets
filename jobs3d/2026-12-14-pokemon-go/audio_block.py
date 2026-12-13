cuts = [3.13, 8.16, 9.36, 14.39, 18.41, 23.43]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .55)
for k in range(7): put(fx, popfx(), 3.45+k*.55, .45)
for k in range(3): put(fx, coin(), 8.4+k*.3, .4)
put(fx, coin(), 13.0, .9); put(fx, impact(), 13.3, .5)
for k in range(8): put(fx, popfx(), 18.9+k*.15, .35)
for k in range(4): put(fx, coin(), 20.5+k*.45, .45)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
