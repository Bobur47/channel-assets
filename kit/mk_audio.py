import json,sys,os,subprocess,numpy as np,soundfile as sf,imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe()
KIT=os.path.dirname(os.path.abspath(__file__));wd=sys.argv[1];os.chdir(wd);P=json.load(open('plan.json'));sr=44100
subprocess.run([FF,'-y','-loglevel','error','-i','voice.mp3','-ar',str(sr),'-ac','1','voice.wav'],check=True)
subprocess.run([sys.executable,os.path.join(KIT,'music2.py'),'plan.json','music.wav'],check=True)
v,_=sf.read('voice.wav');mu,_=sf.read('music.wav');N=int((P['end']+0.5)*sr)
def pad(a):b=np.zeros(N);b[:min(N,len(a))]=a[:N];return b
v=pad(v);mu=pad(mu);fx=np.zeros(N);rng=np.random.default_rng(3)
def add(sig,t,g):
    i=int(t*sr);e=min(N,i+len(sig))
    if 0<=i<N:fx[i:e]+=g*sig[:e-i]
def whoosh():
    L=int(0.35*sr);tt=np.arange(L)/sr;w=rng.standard_normal(L);w=np.convolve(w,np.ones(12)/12,'same');return w*np.sin(np.pi*tt/0.35)**2
def impact():
    L=int(1.2*sr);tt=np.arange(L)/sr;f=38+110*np.exp(-tt*9);s=np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/sr))*np.exp(-tt*3);s+=0.5*rng.standard_normal(L)*np.exp(-tt*25);return s
def riser(L):
    tt=np.arange(int(L*sr))/sr;w=rng.standard_normal(len(tt));w=w-np.convolve(w,np.ones(8)/8,'same');return w*(tt/L)**2
for sh in P['shots']:
    add(whoosh(),sh['t']-0.15,0.35)
    p=sh['p']
    if sh['type']=='slam' or p.get('big') or p.get('stampT'):
        at=p.get('st',sh['t']) if p.get('stampT') else sh['t']
        add(impact(),at,0.6);add(riser(0.8),at-0.8,0.15)
sf.write('bed.wav',np.stack([mu*0.22+fx,mu*0.22+fx],1).astype(np.float32),sr);sf.write('vpad.wav',v.astype(np.float32),sr)
subprocess.run([FF,'-y','-loglevel','error','-i','vpad.wav','-i','bed.wav','-filter_complex',
 '[0:a]highpass=f=80,acompressor=threshold=0.1:ratio=3:attack=5:release=80,aformat=channel_layouts=stereo,asplit=2[v1][v2];[1:a][v2]sidechaincompress=threshold=0.04:ratio=5:attack=10:release=250[b];[v1][b]amix=inputs=2:normalize=0,loudnorm=I=-13:TP=-2:LRA=9,volume=1.4dB,alimiter=limit=0.7:level=false[o]',
 '-map','[o]','-ar','48000','mix.wav'],check=True)
subprocess.run([FF,'-y','-loglevel','error','-i','video.mp4','-i','mix.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','final.mp4'],check=True)
print('ok')
