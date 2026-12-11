cuts = [2.60, 8.77, 12.00, 18.12, 21.67, 25.22]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .6)
def siren(d=1.2):
    t = tt(d); f = 700+250*np.sign(np.sin(2*np.pi*2.5*t)); ph = np.cumsum(f)/sr
    return np.sin(2*np.pi*ph)*.09*np.minimum(1,t*8)*np.minimum(1,(d-t)*8)
put(fx, siren(2.2), .2, .7)
put(fx, impact(), 10.0, .7)
for k in range(4): put(fx, siren(1.4), 12.1+k*1.45, .8)
for k in range(5): put(fx, impact(), 13.0+k*1.1, .6)
put(fx, coin(), 18.4, .7)
put(fx, siren(2.6), 21.8, .7); put(fx, impact(), 23.0, .6)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
