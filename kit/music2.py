import json,sys,numpy as np,soundfile as sf
planf,out=sys.argv[1:3]
P=json.load(open(planf));T=P['end']+0.5
sr=44100;N=int(T*sr);m=np.zeros(N);rng=np.random.default_rng(7)
bpm=140;beat=60/bpm;bar=beat*4;st=beat/4
def put(sig,t,g=1.0):
    i=int(t*sr)
    if i>=N or i<0:return
    e=min(N,i+len(sig));m[i:e]+=g*sig[:e-i]
def k808(f,L,slide=None):
    tt=np.arange(int(L*sr))/sr
    fr=f*(1+1.5*np.exp(-tt*40))
    if slide: fr=fr*np.where(tt>L*0.6,(slide/f)**np.clip((tt-L*0.6)/(L*0.3),0,1),1)
    ph=2*np.pi*np.cumsum(fr)/sr;s=np.sin(ph)*np.exp(-tt/1.2)*np.minimum(1,tt/0.003)
    return np.tanh(2.2*s)*0.8
def clap():
    L=0.25;tt=np.arange(int(L*sr))/sr;n=rng.standard_normal(len(tt));n=n-np.convolve(n,np.ones(6)/6,'same')
    e=np.exp(-tt/0.06)*(1+0.6*np.sin(2*np.pi*90*tt));return n*e*0.5
def hat(L=0.05,g=1):
    tt=np.arange(int(L*sr))/sr;n=rng.standard_normal(len(tt));n=n-np.convolve(n,np.ones(3)/3,'same');return n*np.exp(-tt/0.012)*0.25*g
def bell(f,L=0.35):
    tt=np.arange(int(L*sr))/sr;s=np.sign(np.sin(2*np.pi*f*tt))*0.5+np.sign(np.sin(2*np.pi*f*1.48*tt))*0.5
    s=np.convolve(s,np.ones(4)/4,'same');return s*np.exp(-tt/0.09)*0.18
def pad(fs,L):
    tt=np.arange(int(L*sr))/sr;s=np.zeros(len(tt))
    for f in fs:
        for dt in(-0.6,0,0.7): s+=((tt*(f+dt))%1*2-1)
    k=np.ones(60)/60;s=np.convolve(s,k,'same');s=np.convolve(s,k,'same')
    return s*np.minimum(1,tt/1.5)*np.minimum(1,(L-tt)/1.5)*0.035
prog=[(55.0,[220,261.6,329.6]),(43.65,[174.6,220,261.6]),(49.0,[196,246.9,293.7]),(41.2,[164.8,207.7,246.9])]
riff=[880,0,1046.5,880,0,784,659.3,0,880,0,1174.7,1046.5,0,880,784,0]
nbar=int(T/bar)+1
for b in range(nbar):
    tb=b*bar;root,ch=prog[(b//2)%4]
    if b%2==0: put(pad(ch,bar*2+0.5),tb,1.0)
    put(k808(root,beat*1.5),tb,1);put(k808(root,beat*0.9),tb+beat*1.5,0.8)
    put(k808(root,beat*1.4,slide=root*1.5 if b%4==3 else None),tb+beat*2.5,0.85)
    put(clap(),tb+beat*2,0.9)
    for h in range(8):put(hat(),tb+h*beat/2,1 if h%2==0 else 0.6)
    if b%4==3:
        for r in range(6):put(hat(0.03,0.7),tb+beat*3+r*beat/6)
    if (b//4)%2==1:
        for i,f in enumerate(riff):
            if f:put(bell(f),tb+i*st,0.8)
gate=np.ones(N)
for sh in P['shots']:
    if sh['type']=='slam' and sh['t']>1:
        a=max(0,int((sh['t']-0.35)*sr));bb=min(N,int((sh['t']+0.05)*sr));gate[a:bb]=0
m*=np.convolve(gate,np.ones(400)/400,'same')
m*=np.clip((T-np.arange(N)/sr)/4,0,1)
m=m/np.max(np.abs(m))*0.9
sf.write(out,m.astype(np.float32),sr)
