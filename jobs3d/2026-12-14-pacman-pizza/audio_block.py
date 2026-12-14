cuts = [4.0, 6.85, 11.6, 15.9, 19.8, 24.95]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .55)
put(fx, impact(), 4.9, .55)
for k in range(6): put(fx, popfx(), 12.6+k*.18, .5)
for k in range(9): put(fx, popfx(), 16.0+k*.45, .45)
for k in range(5): put(fx, coin(), 16.5+k*.5, .3)
put(fx, impact(), 22.9, .6)
