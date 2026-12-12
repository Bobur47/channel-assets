# usage: python kit3d/build3d.py jobs3d/<id>   (runs on GitHub Actions ubuntu-latest)
import sys, os, json, re, shutil, subprocess, glob, urllib.request
job = os.path.abspath(sys.argv[1]); meta = json.load(open(os.path.join(job, 'meta.json')))
jid = meta['id']; root = os.getcwd(); W = os.path.join(root, 'work', jid); os.makedirs(W, exist_ok=True)
def sh(c): print('+', c, flush=True); subprocess.run(c, shell=True, check=True, cwd=W)
sh(f"tar xzf {root}/kit/kit.tgz")
os.makedirs(W + '/node_modules/three/build', exist_ok=True); os.makedirs(W + '/node_modules/three/examples/jsm/geometries', exist_ok=True)
CDN = 'https://cdn.jsdelivr.net/npm/'
for u, p in [('three@0.170.0/build/three.module.js', 'node_modules/three/build/three.module.js'),
             ('three@0.170.0/examples/jsm/geometries/RoundedBoxGeometry.js', 'node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js')] + \
            [(f'@fontsource/unbounded@5.3.1/files/unbounded-{s}-{w}-normal.woff2', f'unb{w}{s[0]}.woff2') for s in ('cyrillic', 'latin') for w in (700, 900)]:
    urllib.request.urlretrieve(CDN + u, os.path.join(W, p))
K = meta.get('voice', 'voice')
for f in os.listdir(job): shutil.copy(os.path.join(job, f), W)
out = subprocess.run(['python', 'prepvoice.py', K], cwd=W, capture_output=True, text=True, check=True).stdout
dur = float(out.split()[0]); END = round(dur + 0.3, 2); print('END', END)
head = re.sub(r"END=[0-9.]+", f"END={END}", open(W + '/part_head.js').read(), count=1)
ov = open(W + '/part_overlay.js').read(); helpers = ov[:ov.index('function overlay(t)')]
open(W + '/v.html', 'w').write(head + open(W + '/world.js').read() + helpers + open(W + '/overlay.js').read() + open(W + '/part_tail.js').read())
a = open(W + '/audio.py').read()
a = re.sub(r"(^|; )END = [0-9.]+", lambda m_: f"{m_.group(1)}END = {END}", a, count=1, flags=re.M)
a = re.sub(r"hack0, hack1 = [0-9.]+, [0-9.]+", f"hack0, hack1 = {meta.get('hack0', 999)}, {meta.get('hack1', 999)}", a)
i = a.index("cuts = ["); j = a.index("sf.write('bed.wav'")
a = a[:i] + open(W + '/audio_block.py').read() + "\n" + a[j:]
open(W + '/audio.py', 'w').write(a)
sh("python audio.py")
ts = meta.get('stills') or [round(END * k / 9, 2) for k in range(1, 9)]
sh("PORT=8770 python vr.py stills " + ",".join(str(t) for t in ts))
from PIL import Image
ims = [Image.open(f"{W}/st_{t}.jpg").resize((270, 480)) for t in ts]
sheet = Image.new('RGB', (270 * len(ims), 480)); [sheet.paste(im, (k * 270, 0)) for k, im in enumerate(ims)]
os.makedirs(root + '/out', exist_ok=True); sheet.save(f"{root}/out/{jid}.sheet.jpg", quality=85)
n = 4; step = END / n; procs = []
for k in range(n):
    procs.append(subprocess.Popen(f"PORT={8780+k} python vr.py video {round(k*step,3)} {round(min(END,(k+1)*step),3)} part{k}.mp4", shell=True, cwd=W))
for p in procs: assert p.wait() == 0
open(W + '/l.txt', 'w').write(''.join(f"file part{k}.mp4\n" for k in range(n)))
sh("ffmpeg -y -loglevel error -f concat -i l.txt -c copy video.mp4")
sh(f"ffmpeg -y -loglevel error -i video.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -af 'volume=-0.8dB,alimiter=limit=0.66:level=false:attack=1:release=40' -c:a aac -b:a 256k -shortest -movflags +faststart {root}/out/{jid}.mp4")
sh(f"ffmpeg -i {root}/out/{jid}.mp4 -af ebur128=peak=true -f null - 2>&1 | tail -12")
