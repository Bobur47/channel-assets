import json, asyncio, os, tarfile, edge_tts
J=json.load(open('tts/job.json')); D='/tmp/v'; os.makedirs(D,exist_ok=True)
async def one(i,v,r,p,t):
    for att in range(6):
        try:
            c=edge_tts.Communicate(t,v,rate=r,pitch=p,boundary='WordBoundary'); ws=[]; buf=b''
            async for ch in c.stream():
                if ch['type']=='audio': buf+=ch['data']
                elif ch['type']=='WordBoundary': ws.append([ch['offset']/1e7,(ch['offset']+ch['duration'])/1e7,ch['text']])
            open(f'{D}/{i}.mp3','wb').write(buf); return ws
        except Exception as e:
            print('retry',i,e); await asyncio.sleep(5)
    raise SystemExit('fail '+str(i))
async def main():
    W={}
    for i,(v,r,p,t) in enumerate(J['lines']): W[str(i)]=await one(i,v,r,p,t)
    json.dump(W,open(f'{D}/words.json','w'),ensure_ascii=False)
asyncio.run(main())
os.makedirs('tmp',exist_ok=True)
with tarfile.open(f"tmp/{J['id']}_voice_v1.tgz",'w:gz') as tf:
    for fn in os.listdir(D): tf.add(f'{D}/{fn}',arcname=fn)
