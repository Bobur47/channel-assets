import sys,os,json,re,shutil,subprocess,asyncio,time,requests
import edge_tts
KIT=os.path.dirname(os.path.abspath(__file__))
job=json.load(open(sys.argv[1]));jid=job['id'];wd=os.path.abspath(f'work/{jid}');os.makedirs(wd+'/img',exist_ok=True)
H={'User-Agent':'ChannelAssetsBot/1.0 (github actions render)'}
def wm(title):
    for k in range(5):
        try:
            r=requests.get('https://commons.wikimedia.org/w/api.php',params={'action':'query','titles':title,'prop':'imageinfo','iiprop':'url|size','iiurlwidth':1600,'format':'json'},headers=H,timeout=30).json()
            ii=list(r['query']['pages'].values())[0]['imageinfo'][0];return [u for u in ([ii.get('thumburl')] if ii.get('width',0)>1600 else [])+[ii['url']] if u]
        except Exception as e: time.sleep(3+3*k)
    raise SystemExit('no image '+title)
for name,src in job.get('images',{}).items():
    if src.startswith('repo:'):
        shutil.copy(os.path.join(os.path.dirname(KIT),src[5:]),f'{wd}/img/{name}');continue
    urls=wm(src) if src.startswith('File:') else [src]
    ok=False
    for k in range(6):
        url=urls[k%len(urls)]
        try:
            rr=requests.get(url,headers=H,timeout=60)
            if rr.status_code==429: time.sleep(20)
            if rr.status_code==200 and len(rr.content)>5000:
                open(f'{wd}/img/{name}','wb').write(rr.content);ok=True;break
            print('retry',name,rr.status_code,url[:90])
        except Exception as e: print('err',e)
        time.sleep(5+5*k)
    if not ok: raise SystemExit('download failed '+name)
    from PIL import Image
    im=Image.open(f'{wd}/img/{name}').convert('RGB');im.thumbnail((1800,1800));im.save(f'{wd}/img/{name}',quality=90)
    time.sleep(1.5)
async def tts():
    c=edge_tts.Communicate(job['script'],job.get('voice','en-US-AndrewNeural'),rate=job.get('rate','+8%'),boundary='WordBoundary')
    words=[];audio=b''
    async for ch in c.stream():
        if ch['type']=='audio':audio+=ch['data']
        elif ch['type']=='WordBoundary':words.append({'w':ch['text'],'s':ch['offset']/1e7,'d':ch['duration']/1e7})
    open(wd+'/voice.mp3','wb').write(audio);return words
words=asyncio.run(tts())
norm=lambda s:re.sub(r'[^a-z0-9$]','',s.lower())
toks=[]
for i,w in enumerate(words):
    for part in w['w'].split(): toks.append((norm(part),i))
def find(phrase,start=0):
    ph=[norm(p) for p in phrase.split() if norm(p)]
    for j in range(start,len(toks)-len(ph)+1):
        if all(toks[j+k][0]==ph[k] for k in range(len(ph))): return j,words[toks[j][1]]['s']
    raise SystemExit(f'phrase not found: {phrase}')
cur=0;shots=[]
for sh in job['shots']:
    s={'type':sh['type'],'p':dict(sh.get('p',{}))}
    if 'at' in sh: j,t=find(sh['at'],cur);cur=j;s['t']=max(0,round(t-0.05,2))
    else: s['t']=sh.get('t',0)
    for k in list(s['p'].keys()):
        if k.endswith('_at'):
            _,t=find(s['p'].pop(k),cur);s['p'][k[:-3]]=round(t,2)
    shots.append(s)
end=round(words[-1]['s']+words[-1]['d']+job.get('end_pad',0.9),2)
for i,s in enumerate(shots): s['e']=shots[i+1]['t'] if i+1<len(shots) else end
json.dump({'shots':shots,'words':words,'end':end,'title':job.get('header',job.get('title',''))},open(wd+'/plan.json','w'))
shutil.copy(f'{KIT}/v.html',wd)
for _f in ['three.min.js','s3d.js']:
    if os.path.exists(f'{KIT}/{_f}'):shutil.copy(f'{KIT}/{_f}',wd)
for d in ['package','jbm']:
    if not os.path.exists(f'{wd}/{d}'):shutil.copytree(f'{KIT}/{d}',f'{wd}/{d}')
subprocess.run([sys.executable,f'{KIT}/vr.py',wd,'video.mp4'],check=True)
subprocess.run([sys.executable,f'{KIT}/mk_audio.py',wd],check=True)
os.makedirs('out',exist_ok=True);shutil.copy(wd+'/final.mp4',f'out/{jid}.mp4');shutil.copy(wd+'/plan.json',f'out/{jid}.plan.json')
import imageio_ffmpeg;FF=imageio_ffmpeg.get_ffmpeg_exe()
subprocess.run([FF,'-y','-loglevel','error','-i',wd+'/final.mp4','-vf',f'fps={min(1,20/end):.4f},scale=216:384,tile=10x2','-frames:v','1',f'out/{jid}.sheet.jpg'],check=False)
print('BUILT',jid,end)
