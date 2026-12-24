import sys, tarfile, json, os, shutil, glob
N = sys.argv[1]; os.makedirs('/tmp/out', exist_ok=True)
mp = {}
try: mp = json.load(open('../ttsl/fix2map.json')).get(N, [])
except Exception: pass
p = '../tmp/bilet-fix2/ep%s.tar' % N
if os.path.exists(p):
    d = '/tmp/fx'; shutil.rmtree(d, True); os.makedirs(d); tarfile.open(p).extractall(d)
    for f in glob.glob(d + '/out/ep%s_*' % N):
        b = os.path.basename(f); k, ext = b[len('ep%s_' % N):].split('.')
        shutil.copy(f, '/tmp/out/ep%s_%d.%s' % (N, mp[int(k)], ext))
for p in sorted(glob.glob('../tmp/bilet-wb*.tar')):
    d = '/tmp/wbx'; shutil.rmtree(d, True); os.makedirs(d); tarfile.open(p).extractall(d)
    for f in glob.glob(d + '/**/ep%s_*' % N, recursive=True): shutil.copy(f, '/tmp/out/' + os.path.basename(f))
print('merged', sorted(os.listdir('/tmp/out')))
