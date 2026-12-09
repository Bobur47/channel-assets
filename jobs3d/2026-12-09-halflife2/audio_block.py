cuts = [5.74, 9.6, 12.04, 16.18, 18.49, 22.35, 26.74]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .6)
def tick():
    t = tt(.05); return np.sign(np.sin(2*np.pi*1200*t))*np.exp(-t*80)*.15
def bellfx():
    t = tt(2.0); return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,k in [(660,1.5),(990,2.2),(1320,3)])*.15
for k in range(36): put(fx, tick(), 0.3+k*.08+ (k%4)*.02, .5)
put(fx, alarm(), 3.3, .5)
for k in range(8): put(fx, popfx(), 6.0+k*.35, .3)
put(fx, impact(), 10.85, .8)
put(fx, whoosh(), 13.0, .6); put(fx, bellfx(), 14.9, .4)
for k in range(4): put(fx, tick(), 16.5+k*.5, .8)
put(fx, impact(), 18.95, 1.0)
put(fx, alarm(), 22.4, .45)
put(fx, impact(), 24.45, .9)
put(fx, bellfx(), 26.9, .5)
