#!/bin/bash
set -e
ID=$(tr -d ' \n' < trigger.txt); J=$ID
mkdir -p ~/.fonts out
curl -sfL -o ~/.fonts/FiraSans-Black.ttf https://github.com/google/fonts/raw/main/ofl/firasans/FiraSans-Black.ttf
fc-cache -f >/dev/null
TTS=$(python -c "import json;print(json.load(open('$J/job.json'))['tts'])"); ROLES=$(python -c "import json;print(json.load(open('$J/job.json'))['roles'])"); EPM=$(python -c "import json;print(json.load(open('$J/job.json'))['ep'])")
B=https://github.com/Bobur47/channel-assets/releases/download
if [ -f $J/v.mp3 ]; then cp $J/v.mp3 v.mp3; cp $J/v.words.json v.words.json; else curl -sfL -o v.mp3 $B/$TTS/$TTS.mp3; curl -sfL -o v.words.json $B/$TTS/$TTS.words.json; fi
export PYTHONPATH=$PWD/$J:$PWD
python prep2.py $ROLES v.mp3 v.words.json ep
python audio_toon.py tim_ep.json $EPM bed.wav
python toon.py tim_ep.json $EPM v.mp4 > log.txt 2>&1; tail -n 2 log.txt
D=$(python -c "import json;print(json.load(open('tim_ep.json'))['total']+1.2)")
ffmpeg -loglevel error -y -i voice_ep.wav -i bed.wav -filter_complex "[0:a]aformat=channel_layouts=stereo,asplit=2[v1][v2];[1:a]aformat=channel_layouts=stereo,volume=0.55[bb];[bb][v2]sidechaincompress=threshold=0.04:ratio=5:attack=15:release=250[b];[v1][b]amix=inputs=2:normalize=0:duration=longest,loudnorm=I=-15:TP=-2:LRA=9[o]" -map "[o]" -ar 48000 -t $D mix.wav
ffmpeg -loglevel error -y -i v.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart out/$ID.mp4
python toon.py tim_ep.json $EPM x.mp4 $(python -c "import json;t=json.load(open('tim_ep.json'))['total'];print(','.join(str(round(t*k/12,2)) for k in range(12)))")
python -c "
from PIL import Image,glob
" 2>/dev/null || true
python - <<'PY'
import glob
from PIL import Image
fs=sorted(glob.glob('st_*.png'),key=lambda f:float(f[3:-4]))
s=Image.new('RGB',(270*6,480*2))
for i,f in enumerate(fs[:12]): s.paste(Image.open(f).resize((270,480)),((i%6)*270,(i//6)*480))
s.save('out/sheet.jpg',quality=85)
PY
ls -la out
