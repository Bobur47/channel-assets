# assemble per-line TTS clips -> voice.wav + tim.json  usage: prep_wide.py voicedir
import json, os, sys, subprocess, re
from script import S
D = sys.argv[1]; SR = 44100
LONG = {'year', 'stop', 'poll', 'poll3', 'title'}
def dur(p):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).decode())
def to_wav(src, dst, trim=True):
    af = 'areverse,silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,areverse' if trim else 'anull'
    subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', af, '-ar', str(SR), '-ac', '1', dst])
os.makedirs('vt', exist_ok=True)
_ptr = {}
def norm(x): return re.sub(r'[^\wёЁ-]', '', x.lower())
def punct(i, tx):
    toks = S[i][0].split(); k = _ptr.get(i, 0)
    for j in range(k, min(k + 4, len(toks))):
        if norm(toks[j]) == norm(tx):
            _ptr[i] = j + 1; return toks[j]
    return tx
clips = []; words = []; starts = []; ends = []; t = 0.35
for i, (txt, shots) in enumerate(S):
    base = f'{D}/{i:03d}.mp3'
    if os.path.exists(base + '.json'): parts = [(base, json.load(open(base + '.json')))]
    else:
        n = json.load(open(base + '.parts'))['parts']
        parts = [(f'{D}/{i:03d}_{j}.mp3', json.load(open(f'{D}/{i:03d}_{j}.mp3.json'))) for j in range(n)]
    # pause before line
    first = shots[0][0]
    if i > 0:
        t += 0.75 if first in LONG or S[i - 1][1][-1][0] in LONG else 0.42
    starts.append(t)
    for j, (p, wb) in enumerate(parts):
        w = f'vt/{i:03d}_{j}.wav'; to_wav(p, w); d = dur(w)
        clips.append((t, w))
        for (o, du, tx) in wb:
            words.append([round(t + o, 3), round(t + o + du, 3), punct(i, tx), i])
        t += d + (0.18 if j < len(parts) - 1 else 0)
    ends.append(t)
total = t + 0.3
# fix punctuation: attach trailing punctuation from text to words
json.dump(dict(words=words, starts=starts, ends=ends, total=total), open('tim.json', 'w'), ensure_ascii=False)
# build voice track with adelay mixing via concat of silence+clips
with open('vlist.txt', 'w') as fl:
    cur = 0.0
    for k, (at, w) in enumerate(clips):
        gap = at - cur
        if gap > 0.001:
            sp = f'vt/sil_{k}.wav'
            subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', f'anullsrc=r={SR}:cl=mono', '-t', f'{gap:.4f}', sp])
            fl.write(f"file '{sp}'\n")
        fl.write(f"file '{w}'\n"); cur = at + dur(w)
subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'vlist.txt', '-c:a', 'pcm_s16le', 'voice.wav'])
print('total', round(total, 2), 'words', len(words), 'voice', round(dur('voice.wav'), 2))