cuts = [4.45, 9.89, 12.81, 17.25, 20.54, 24.73]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .6)
def thud():
    t = tt(.35); return np.sin(2*np.pi*(70+40*np.exp(-t*20))*t)*np.exp(-t*9)*.5
def blip(f=880):
    t = tt(.09); return np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*30)*.12
for k in range(3): put(fx, thud(), 0.9+k*1.5, .7)
put(fx, impact(), 2.95, .7)
put(fx, popfx(), 4.6, .7)
for k in range(10): put(fx, popfx(), 7.1+k*.22, .35)
put(fx, coin(), 11.5, .6)
for k in range(12): put(fx, blip(520+(k%3)*180), 13.0+k*.33, .45)
put(fx, alarm(), 17.6, .45); put(fx, alarm(), 18.9, .35)
for k in range(4): put(fx, impact(), 20.54+k*.75+.2, .5)
put(fx, coin(), 23.5, .9)
put(fx, popfx(), 25.1, .7)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
