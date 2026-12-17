cuts = [4.85, 10.38, 14.45, 22.92, 25.68, 29.5]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .55)
put(fx, impact(), 2.65, .7)
for k in range(3): put(fx, impact(), 10.38+1.0+k*1.35, .55)
for k in [16.67,17.28,17.99,18.66,19.35,20.04,20.76,21.32,21.93,22.34]: put(fx, popfx(), k, .7)
for k in range(6): put(fx, coin(), 23.0+k*.3, .45)
put(fx, impact(), 28.4, .6)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
