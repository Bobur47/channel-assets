cuts = [2.55, 6.33, 10.5, 15.39, 19.49, 23.15]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .55)
for k in range(3): put(fx, impact(), 4.85+k*.3, .5)
for a in [10.6, 11.85, 13.15, 14.45]: put(fx, popfx(), a, .8); put(fx, coin(), a+.05, .35)
for k in range(8): put(fx, popfx(), 15.6+k*.45, .3)
for k in range(10): put(fx, coin(), 21.3+k*.18, .4)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
