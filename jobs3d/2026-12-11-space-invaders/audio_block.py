cuts = [3.50, 9.10, 12.65, 18.20, 19.60, 23.58, 26.13]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .6)
def blip(f=880,d=.08):
    t = tt(d); return np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*25)*.12
def zap():
    t = tt(.15); return np.sin(2*np.pi*(1400-6000*t)*t)*np.exp(-t*20)*.18
for k in range(8): put(fx, zap(), .4+k*.4, .5)
put(fx, impact(), 1.5, .7)
for k in range(10): put(fx, blip(90+k*3,.1), 9.3+k*.33, .7)
for k in range(14): put(fx, zap(), 12.8+k*(.42-k*.018), .45)
put(fx, impact(), 18.25, .8)
put(fx, coin(), 19.8, .7)
for k in range(24): put(fx, blip(110,.07), 23.7+k*max(.09,.3-k*.012), .8)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
