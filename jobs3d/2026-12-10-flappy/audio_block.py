cuts = [3.74, 7.08, 13.37, 16.86, 21.88]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .6)
def flapfx():
    t = tt(.12); return np.random.default_rng(1).standard_normal(len(t))*np.exp(-t*40)*.25
def ding():
    t = tt(.5); return np.sin(2*np.pi*1500*t)*np.exp(-t*12)*.25
def bellfx():
    t = tt(2.0); return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,k in [(660,1.5),(990,2.2),(1320,3)])*.15
def powerdown():
    t = tt(1.2); f = 220*np.exp(-t*2.2)+30; return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*1.5)*.6
for k in range(14): put(fx, popfx(), 0.3+k*.24, .3)
put(fx, coin(), 5.0, .6); put(fx, coin(), 5.3, .5)
for k in range(30): put(fx, flapfx(), 7.1+k*.21, .6)
for k in range(8): put(fx, ding(), 7.9+k*1.0, .5)
for i in range(20): put(fx, coin(), 10.8+i*.12, .55)
for k in range(10): put(fx, ding(), 13.5+k*.3, .4)
put(fx, impact(), 19.3, .9); put(fx, powerdown(), 19.4, .8)
put(fx, bellfx(), 22.0, .5)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
