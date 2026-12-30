import json, os, subprocess, tarfile, numpy as np, soundfile as sf
from kokoro import KPipeline
J=json.load(open('ko/job.json')); os.makedirs('out',exist_ok=True)
P={'a':KPipeline(lang_code='a'),'b':KPipeline(lang_code='b')}
from faster_whisper import WhisperModel
wm=WhisperModel('small.en',device='cpu',compute_type='int8'); W={}
for i,(role,text,voice,sp) in enumerate(J['lines']):
    if not text: continue
    pp=P[voice[0]]
    aud=[np.asarray(a) for _,_,a in pp(text,voice=voice,speed=sp)]
    a=np.concatenate(aud); sf.write('/tmp/o.wav',a,24000)
    subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/o.wav','-b:a','160k',f'out/{i}.mp3'],check=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/o.wav','-ar','16000','-ac','1','/tmp/a.wav'],check=True)
    x,_=sf.read('/tmp/a.wav',dtype='float32')
    segs,_=wm.transcribe(x,language='en',word_timestamps=True)
    W[str(i)]=[[w.start,w.end,w.word.strip()] for s in segs for w in s.words]
    print(i,role,len(a)/24000,' '.join(w[2] for w in W[str(i)]),flush=True)
json.dump(W,open('out/words.json','w'),ensure_ascii=False)
os.makedirs('tmp',exist_ok=True)
with tarfile.open(f"tmp/{J['id']}_voice_k1.tgz",'w:gz') as tf:
    for f in os.listdir('out'): tf.add('out/'+f,arcname=f)
