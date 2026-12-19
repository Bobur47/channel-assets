cuts = [3.9, 8.8, 11.9, 16.85, 20.55, 24.25, 28.3]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .55)
put(fx, impact(), 1.65, .7)
for k in range(5): put(fx, coin(), 1.8+k*.2, .35)
put(fx, impact(), 19.25, .7)
for k in range(6): put(fx, coin(), 19.4+k*.15, .35)
put(fx, impact(), 24.3, .6)
for k in range(5): put(fx, coin(), 24.8+k*.2, .35)
