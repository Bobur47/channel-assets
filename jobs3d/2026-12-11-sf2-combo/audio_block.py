cuts = [2.62, 6.40, 11.36, 18.18, 22.22, 23.52, 27.85]
for c in cuts: put(fx, whoosh(), c - .2, .5)
for tp in [0.1]+[c+.05 for c in cuts]: put(fx, popfx(), tp, .6)
def hit():
    t = tt(.12); return (np.random.RandomState(3).randn(len(t))*np.exp(-t*40)*.25 + np.sin(2*np.pi*90*t)*np.exp(-t*25)*.35)
for k in range(9): put(fx, hit(), .3+k*.22, .6)
for k in range(8): put(fx, hit(), 7.6+k*.35, .55)
put(fx, impact(), 10.6, .7)
for k in range(16): put(fx, hit(), 11.6+k*(.3-k*.008), .6)
put(fx, impact(), 22.3, .8); put(fx, coin(), 22.5, .7)
for k in range(10): put(fx, hit(), 23.8+k*.25, .5)
put(fx, coin(), 26.0, .7)
sf.write('bed.wav', np.stack([m * .3 + fx, m * .3 + fx], 1).astype(np.float32), sr)
