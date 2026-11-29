import json,sys,os,subprocess,numpy as np,soundfile as sf,imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe()
KIT=os.path.dirname(os.path.abspath(__file__));SFX=os.path.join(KIT,'sfx')
wd=sys.argv[1];os.chdir(wd);P=json.load(open('plan.json'));sr=44100
subprocess.run([FF,'-y','-loglevel','error','-i','voice.mp3','-ar',str(sr),'-ac','1','voice.wav'],check=True)
subprocess.run([sys.executable,os.path.join(KIT,'music2.py'),'plan.json','music.wav'],check=True)
v,_=sf.read('voice.wav');mu,_=sf.read('music.wav');N=int((P['end']+0.5)*sr)
def pad(a):b=np.zeros(N);b[:min(N,len(a))]=a[:N];return b
v=pad(v);mu=pad(mu);fx=np.zeros(N);rng=np.random.default_rng(3)
def add(sig,t,g):
    i=int(t*sr)
    if i<0: sig=sig[-i:];i=0
    e=min(N,i+len(sig))
    if 0<=i<N:fx[i:e]+=g*sig[:e-i]
CACHE={}
def S(name):
    # Bobur's SFX pack (kit/sfx/*.wav, see catalog.json); None if missing
    if name in CACHE:return CACHE[name]
    p=os.path.join(SFX,name+'.wav');a=None
    if os.path.exists(p):
        a,r=sf.read(p)
        if a.ndim>1:a=a.mean(1)
        if r!=sr:
            x=np.arange(0,len(a),r/sr);a=np.interp(x,np.arange(len(a)),a)
    CACHE[name]=a;return a
def whoosh():
    L=int(0.35*sr);tt=np.arange(L)/sr;w=rng.standard_normal(L);w=np.convolve(w,np.ones(12)/12,'same');return w*np.sin(np.pi*tt/0.35)**2
def impact():
    L=int(1.2*sr);tt=np.arange(L)/sr;f=38+110*np.exp(-tt*9);s=np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/sr))*np.exp(-tt*3);s+=0.5*rng.standard_normal(L)*np.exp(-tt*25);return s
def riser(L):
    tt=np.arange(int(L*sr))/sr;w=rng.standard_normal(len(tt));w=w-np.convolve(w,np.ones(8)/8,'same');return w*(tt/L)**2
TR=['tr_whoosh','tr_swoosh','tr_fast_whoosh']
for i,sh in enumerate(P['shots']):
    p=sh['p'];t=sh['t'];ty=sh['type']
    if p.get('sfx'):
        a=S(p['sfx'])
        if a is not None: add(a,t+p.get('sfx_off',0),p.get('sfx_gain',0.45))
    w=S(TR[i%3]) if i>0 else None
    if w is not None: add(w[:int(0.9*sr)]*np.linspace(1,0,min(len(w),int(0.9*sr))),t-0.12,0.28)
    else: add(whoosh(),t-0.15,0.35)
    if ty=='slam' or p.get('big') or p.get('stampT'):
        at=p.get('st',t) if p.get('stampT') else t
        h=S('fx_whoosh_hit') if ty=='slam' else S('dr_punch')
        if h is not None: add(h,at-0.05,0.5);add(impact(),at,0.35)
        else: add(impact(),at,0.6)
        r=S('tr_riser')
        if r is not None and at>1.3: add(r,at-len(r)/sr,0.22)
        else: add(riser(0.8),at-0.8,0.15)
    if ty in('photo','card') and i>0 and S('ui_camera_shutter') is not None and not p.get('sfx'): add(S('ui_camera_shutter'),t+0.02,0.18)
    if ty in('redact','note') and S('ui_keyboard') is not None: add(S('ui_keyboard'),t+0.3,0.3)
    if ty=='counter' and S('game_coin') is not None: add(S('game_coin')[:int(0.8*sr)],t+0.2,0.25)
    if ty=='counter' and S('ui_ding') is not None: add(S('ui_ding'),t+(sh['e']-t)*0.6,0.3)
    if p.get('rt') and S('tr_glass_shine') is not None: add(S('tr_glass_shine'),p['rt'],0.3)
sf.write('bed.wav',np.stack([mu*0.22+fx,mu*0.22+fx],1).astype(np.float32),sr);sf.write('vpad.wav',v.astype(np.float32),sr)
subprocess.run([FF,'-y','-loglevel','error','-i','vpad.wav','-i','bed.wav','-filter_complex',
 '[0:a]highpass=f=80,acompressor=threshold=0.1:ratio=3:attack=5:release=80,aformat=channel_layouts=stereo,asplit=2[v1][v2];[1:a][v2]sidechaincompress=threshold=0.04:ratio=5:attack=10:release=250[b];[v1][b]amix=inputs=2:normalize=0,loudnorm=I=-13:TP=-2:LRA=9,volume=1.4dB,alimiter=limit=0.7:level=false[o]',
 '-map','[o]','-ar','48000','mix.wav'],check=True)
subprocess.run([FF,'-y','-loglevel','error','-i','video.mp4','-i','mix.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','final.mp4'],check=True)
print('ok sfx' if os.path.isdir(SFX) else 'ok synth')
