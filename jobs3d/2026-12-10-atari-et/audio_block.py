cuts = [5.30, 8.40, 12.70, 16.38, 19.75, 22.07, 26.27]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .6)
def tick():
    t = tt(.05); return np.sign(np.sin(2*np.pi*1200*t))*np.exp(-t*80)*.15
def bellfx():
    t = tt(2.0); return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,k in [(660,1.5),(990,2.2),(1320,3)])*.15
for k in range(10): put(fx, popfx(), 1.1+k*.07, .25)
put(fx, impact(), 2.4, .6)
put(fx, coin(), 6.3, .7)
for k in range(12): put(fx, tick(), 8.5+k*.33, .7)
put(fx, bellfx(), 10.8, .4)
put(fx, impact(), 14.35, .8)
for k in range(14): put(fx, popfx(), 18.0+k*.1, .22)
put(fx, impact(), 19.4, .7)
put(fx, whoosh(), 20.0, .5)
for k in range(8): put(fx, popfx(), 22.6+k*.45, .3)
put(fx, impact(), 24.4, .9); put(fx, coin(), 24.6, .8)
put(fx, bellfx(), 26.5, .5)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
