# Free voiceover: edge-tts, one line at a time, word timings per line.
# job: {"id":..., "voice":"ru-RU-DmitryNeural", "rate":"+0%", "pitch":"+0Hz", "gap":0.35,
#       "lines":["...", {"text":"...","voice":"...","rate":"...","pitch":"..."}]}
import sys, os, json, asyncio, subprocess, wave, edge_tts, imageio_ffmpeg
FF = imageio_ffmpeg.get_ffmpeg_exe()
job = json.load(open(sys.argv[1])); jid = job['id']; os.makedirs('out', exist_ok=True); os.makedirs('tmp', exist_ok=True)
async def one(i, L):
    if isinstance(L, str): L = {'text': L}
    voice = L.get('voice', job.get('voice', 'ru-RU-DmitryNeural'))
    tries = [(L.get('rate', job.get('rate', '+0%')), L.get('pitch', job.get('pitch', '+0Hz')))] * 3 + [('+0%', '+0Hz')] * 3
    for k, (rate, pitch) in enumerate(tries):
        audio = b''; words = []
        try:
            c = edge_tts.Communicate(L['text'], voice, rate=rate, pitch=pitch, boundary='WordBoundary')
            async for ch in c.stream():
                if ch['type'] == 'audio': audio += ch['data']
                elif ch['type'] == 'WordBoundary': words.append({'w': ch['text'], 's': ch['offset'] / 1e7, 'd': ch['duration'] / 1e7})
            if len(audio) > 2000: break
        except Exception as e:
            print('retry', i, k, rate, pitch, e)
        await asyncio.sleep(4 + 4 * k)
    if len(audio) < 2000: raise SystemExit('tts failed line %d' % i)
    open(f'tmp/{i}.mp3', 'wb').write(audio); return words
lines = job['lines']; gap = job.get('gap', 0.35)
allw = []; starts = []; t = 0.0
for i, L in enumerate(lines):
    ws = asyncio.run(one(i, L))
    subprocess.run([FF, '-y', '-loglevel', 'error', '-i', f'tmp/{i}.mp3', '-ar', '44100', '-ac', '1', f'tmp/{i}.wav'], check=True)
    with wave.open(f'tmp/{i}.wav') as wf: dur = wf.getnframes() / wf.getframerate()
    starts.append(round(t, 3))
    for w in ws: allw.append({'line': i, 'w': w['w'], 's': round(t + w['s'], 3), 'd': round(w['d'], 3)})
    t += dur + gap
with open('tmp/list.txt', 'w') as f:
    subprocess.run([FF, '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', f'anullsrc=r=44100:cl=mono', '-t', str(gap), 'tmp/gap.wav'], check=True)
    for i in range(len(lines)): f.write(f"file '{i}.wav'\nfile 'gap.wav'\n")
subprocess.run([FF, '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'tmp/list.txt', '-c:a', 'libmp3lame', '-b:a', '192k', f'out/{jid}.mp3'], check=True)
json.dump({'starts': starts, 'total': round(t, 3), 'words': allw}, open(f'out/{jid}.words.json', 'w'), ensure_ascii=False)
print('TTS OK', jid, round(t, 2))
