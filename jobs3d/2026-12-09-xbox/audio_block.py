cuts = [4.68, 10.56, 15.66, 20.8, 26.03]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .6)
def beep():
    t = tt(.18); return np.sin(2*np.pi*880*t)*np.exp(-t*8)*.3
def bellfx():
    t = tt(2.0); return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,k in [(660,1.5),(990,2.2),(1320,3)])*.15
def powerdown():
    t = tt(1.2); f = 220*np.exp(-t*2.2)+30; return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*1.5)*.6
put(fx, impact(), 0.15, .6)
put(fx, powerdown(), 5.8, .9)
for k in range(8): put(fx, beep(), 6.0+k*.45, .5)
for k in range(10): put(fx, beep(), 11.2+k*.12, .3)
put(fx, impact(), 12.0, .7)
put(fx, bellfx(), 18.35, .6)
put(fx, powerdown(), 19.36, .9)
for i in range(18): put(fx, coin(), 21.7+i*.13, .6)
put(fx, bellfx(), 26.1, .5)
