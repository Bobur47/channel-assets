import sys,json,subprocess,base64,os,shutil
from playwright.sync_api import sync_playwright
import imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe()
wd,out=sys.argv[1:3];fps=30
P=json.load(open(os.path.join(wd,'plan.json')))
fr='/tmp/frames_'+os.path.basename(wd);os.makedirs(fr,exist_ok=True)
N=int(round(P['end']*fps))
start=len([f for f in os.listdir(fr) if f.endswith('.jpg')])
def prog(s):open(os.path.join(wd,'progress.txt'),'w').write(s)
if start<N:
  with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--allow-file-access-from-files','--disable-web-security','--disable-dev-shm-usage','--no-sandbox','--disable-gpu','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    p=b.new_page(viewport={'width':1080,'height':1920})
    p.goto('file://'+os.path.join(wd,'v.html'));p.evaluate('async P=>{await window.init(P)}',P)
    for n in range(max(0,start-1),N):
        d=p.evaluate('t=>window.frame(t,0.85)',n/fps);open(f'{fr}/f{n:05d}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
        if n%30==0: prog(f'{n}/{N}')
    b.close()
prog('ENCODING')
subprocess.run([FF,'-y','-loglevel','error','-framerate',str(fps),'-i',f'{fr}/f%05d.jpg','-c:v','libx264','-preset','veryfast','-threads','1','-b:v','8M','-maxrate','10M','-bufsize','16M','-pix_fmt','yuv420p',os.path.join(wd,out)],check=True)
shutil.rmtree(fr)
prog('DONE')
