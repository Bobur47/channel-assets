import json, os, io, tarfile, subprocess, numpy as np, soundfile as sf, librosa, torch
from huggingface_hub import list_repo_files, hf_hub_download
torch.set_num_threads(os.cpu_count())
J=json.load(open('es/job.json')); import sys; SH=int(sys.argv[1]) if len(sys.argv)>1 else 0; NSH=int(sys.argv[2]) if len(sys.argv)>2 else 1; os.makedirs('out',exist_ok=True)
from faster_whisper import WhisperModel
wm=WhisperModel('small',device='cpu',compute_type='int8')
def load16(p):
    subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-ar','16000','-ac','1','/tmp/a.wav'],check=True)
    return sf.read('/tmp/a.wav',dtype='float32')[0]
# ---- pick reference voices from Apache-2.0 dataset
import requests as _rq, difflib, re
REUSE=J.get('reuse')
if REUSE:
    open('/tmp/prev.tgz','wb').write(_rq.get(f'https://raw.githubusercontent.com/Bobur47/channel-assets/main/tmp/{REUSE}',timeout=120).content)
    with tarfile.open('/tmp/prev.tgz') as tf: tf.extractall('out')

import requests
cands=[]; seen=0
resp=None if REUSE else requests.get('https://huggingface.co/datasets/ESpeech/ESpeech-webinars2/resolve/main/webinars_stripped_archive.tar.aa',stream=True,timeout=120)
if not REUSE:
  with tarfile.open(fileobj=resp.raw,mode='r|') as tf:
        for m in tf:
            if not m.isfile() or not m.name.lower().endswith(('.mp3','.wav','.flac','.ogg','.opus')): continue
            seen+=1
            if seen%3: continue
            b=tf.extractfile(m).read(); fn=f'/tmp/c_{len(cands)}'+os.path.splitext(m.name)[1]; open(fn,'wb').write(b)
            try: a=load16(fn)
            except Exception: continue
            d=len(a)/16000
            if not (5.5<=d<=11): continue
            f0,vf,_=librosa.pyin(a,fmin=70,fmax=400,sr=16000,frame_length=1024)
            f0=f0[~np.isnan(f0)]
            if len(f0)<50: continue
            cands.append(dict(fn=fn,d=d,f0=float(np.median(f0)),f0sd=float(np.std(f0)),rms=float(np.sqrt((a**2).mean()))))
            if len(cands)>=J.get('ncand',500): break
print('cands',len(cands))
def asr(fn):
    segs,info=wm.transcribe(load16(fn),language='ru',beam_size=5)
    segs=list(segs); txt=' '.join(s.text.strip() for s in segs)
    lp=np.mean([s.avg_logprob for s in segs]) if segs else -9; nsp=np.mean([s.no_speech_prob for s in segs]) if segs else 1
    return txt,lp,nsp
used=set(); refs={}
if REUSE:
    for role,t in J['reftext'].items():
        a=load16(f'out/ref_{role}.mp3'); segs,_=wm.transcribe(a,language='ru',word_timestamps=True)
        ws=[w for s in segs for w in s.words]; mx=J.get('refmax',6.0)
        keep=[w for w in ws if w.end<=mx] or ws
        cut=keep[-1].end+0.15; sf.write(f'/tmp/r_{role}.wav',a[:int(cut*16000)],16000)
        refs[role]=(f'/tmp/r_{role}.wav',''.join(w.word for w in keep).strip()); print('ref',role,cut,refs[role][1])
for role,spec in ([] if REUSE else J['chars'].items()):
    lo,hi=spec['f0']
    pool=[c for c in cands if lo<=c['f0']<=hi and c['fn'] not in used and c['rms']>0.02]
    pool.sort(key=lambda c:-c['f0sd'])  # more expressive first
    best=None
    for c in pool[:25]:
        t,lp,nsp=asr(c['fn'])
        sc=lp-nsp
        if len(t)>25 and (best is None or sc>best[0]): best=(sc,c,t)
    if best is None: raise SystemExit('no ref for '+role)
    used.add(best[1]['fn']); refs[role]=(best[1]['fn'],best[2])
    subprocess.run(['ffmpeg','-v','error','-y','-i',best[1]['fn'],f'out/ref_{role}.mp3'])
    print(role,best[1]['f0'],best[0],best[2])
# ---- TTS
from ruaccent import RUAccent
acc=RUAccent(); acc.load(omograph_model_size='turbo3.1',use_dictionary=True,tiny_mode=False)
from f5_tts.infer.utils_infer import infer_process, load_model, load_vocoder, preprocess_ref_audio_text
from f5_tts.model import DiT
ck=hf_hub_download('ESpeech/ESpeech-TTS-1_SFT-256K','espeech_tts_256k.pt')
vo=hf_hub_download('ESpeech/ESpeech-TTS-1_podcaster','vocab.txt')
model=load_model(DiT,dict(dim=1024,depth=22,heads=16,ff_mult=2,text_dim=512,conv_layers=4),ck,vocab_file=vo)
voc=load_vocoder()
prep={}
for role,(fn,t) in refs.items():
    prep[role]=preprocess_ref_audio_text(fn, acc.process_all(t))
W=json.load(open('out/words.json')) if REUSE else {}
def norm(s): return re.sub(r'[^а-яё ]','',s.lower().replace('ё','е')).split()
for i,(role,text) in enumerate(J['lines']):
    if REUSE and i not in J['redo']: continue
    if i%NSH!=SH: continue
    ra,rt=prep[role]; sp=J['chars'][role].get('speed',1.0)
    gt=text if '+' in text else acc.process_all(text)
    best=None
    for att in range(J.get('tries',4)):
        torch.manual_seed(1000*i+att)
        wav,sr,_=infer_process(ra,rt,gt,model,voc,cross_fade_duration=0.15,nfe_step=J.get('nfe',32),speed=sp*(1-0.05*att))
        sf.write('/tmp/t.wav',wav,sr)
        segs,_=wm.transcribe(load16('/tmp/t.wav'),language='ru',beam_size=5)
        hyp=' '.join(s.text for s in segs)
        r=difflib.SequenceMatcher(None,' '.join(norm(text)),' '.join(norm(hyp))).ratio()
        print('try',i,att,round(r,3),hyp,flush=True)
        if best is None or r>best[0]: best=(r,wav.copy())
        if r>=0.93: break
    sf.write('/tmp/o.wav',best[1],sr)
    ps=J['chars'][role].get('pitch',0)
    if ps: subprocess.run(['sox','/tmp/o.wav','/tmp/o2.wav','pitch',str(int(ps*100))],check=True); src='/tmp/o2.wav'
    else: src='/tmp/o.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af','silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.08,areverse,silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.12,areverse','-b:a','160k',f'out/{i}.mp3'],check=True)
    segs,_=wm.transcribe(load16(f'out/{i}.mp3'),language='ru',word_timestamps=True)
    W[str(i)]=[[x.start,x.end,x.word.strip()] for s in segs for x in s.words]
    print(i,role,' '.join(w[2] for w in W[str(i)]),flush=True)
os.makedirs('tmp',exist_ok=True); os.makedirs('part',exist_ok=True)
mine=[str(i) for i in range(len(J['lines'])) if (not REUSE or i in J['redo']) and i%NSH==SH]
json.dump({k:W[k] for k in mine},open(f'part/words_{SH}.json','w'),ensure_ascii=False)
with tarfile.open(f"tmp/{J['id']}_part{SH}.tgz",'w:gz') as tf:
    tf.add(f'part/words_{SH}.json',arcname=f'words_{SH}.json')
    for k in mine: tf.add(f'out/{k}.mp3',arcname=f'{k}.mp3')
