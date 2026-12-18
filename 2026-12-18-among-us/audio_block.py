cuts = [4.75, 9.7, 13.3, 17.25, 20.6, 23.5, 25.5]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .55)
put(fx, impact(), 2.45, .7)
for k in range(6): put(fx, coin(), 2.6+k*.25, .35)
for k in range(8): put(fx, popfx(), 17.3+k*.12, .35)
put(fx, impact(), 22.95, .7)
for k in range(5): put(fx, coin(), 23.6+k*.15, .4)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
