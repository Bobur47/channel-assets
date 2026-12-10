cuts = [2.55, 9.25, 14.52, 21.22, 25.45]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .6)
def tick():
    t = tt(.05); return np.sign(np.sin(2*np.pi*1200*t))*np.exp(-t*80)*.15
def bellfx():
    t = tt(2.0); return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,k in [(660,1.5),(990,2.2),(1320,3)])*.15
def blip(f=880):
    t = tt(.09); return np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*30)*.12
put(fx, impact(), 1.3, .8)
for a in [5.83, 6.85, 8.04]: put(fx, popfx(), a, .8); put(fx, blip(660), a+.1, .6)
for k in range(10): put(fx, tick(), 10.9+k*.12, .6)
put(fx, whoosh(), 10.85, .5)
put(fx, whoosh(), 14.6, .5); put(fx, popfx(), 16.0, .7); put(fx, popfx(), 17.3, .7); put(fx, impact(), 19.4, .6)
for k in range(12): put(fx, blip(440+k*60), 21.4+k*.25, .5)
put(fx, coin(), 24.3, .8)
put(fx, bellfx(), 25.7, .5)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
