import json, sys, os, torch, soundfile as sf, subprocess, numpy as np
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(os.cpu_count())
role=sys.argv[1]; J=json.load(open('qtts/job.json')); ch=J['chars'][role]
idx=[i for i,(r,t) in enumerate(J['lines']) if r==role]
os.makedirs('out',exist_ok=True)
if not idx: open('out/words_%s.json'%role,'w').write('{}'); sys.exit()
kw=dict(device_map='cpu', dtype=torch.float32)
m=Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign',**kw)
w,sr=m.generate_voice_design(text=ch['ref_text'],language='Russian',instruct=ch['instruct'])
sf.write('ref.wav',w[0],sr); del m
m=Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base',**kw)
pr=m.create_voice_clone_prompt(ref_audio='ref.wav',ref_text=ch['ref_text'],x_vector_only_mode=False)
for i in idx:
    t=J['lines'][i][1]
    w,sr=m.generate_voice_clone(text=t,language='Russian',voice_clone_prompt=pr)
    sf.write(f'out/{i}.wav',w[0],sr)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'out/{i}.wav','-b:a','160k',f'out/{i}.mp3'],check=True); os.remove(f'out/{i}.wav')
    print('done',i,flush=True)
sf.write('out/ref_%s.wav'%role,*sf.read('ref.wav')[::-1][::-1]) if False else subprocess.run(['ffmpeg','-v','error','-y','-i','ref.wav',f'out/ref_{role}.mp3'])
W={}
try:
    from faster_whisper import WhisperModel
    wm=WhisperModel('small',device='cpu',compute_type='int8')
    for i in idx:
        subprocess.run(['ffmpeg','-v','error','-y','-i',f'out/{i}.mp3','-ar','16000','-ac','1','/tmp/a.wav'],check=True)
        a,_=sf.read('/tmp/a.wav',dtype='float32')
        segs,_=wm.transcribe(a,language='ru',word_timestamps=True)
        W[str(i)]=[[x.start,x.end,x.word.strip()] for s in segs for x in s.words]
except Exception as e: print('whisper fail',e)
for i in idx: W.setdefault(str(i),[])
json.dump(W,open('out/words_%s.json'%role,'w'),ensure_ascii=False)
