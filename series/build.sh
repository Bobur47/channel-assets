#!/bin/bash
set -e
mkdir -p ~/.fonts out
G=https://github.com/google/fonts/raw/main/ofl
curl -sfL -o ~/.fonts/FiraSans-Black.ttf $G/firasans/FiraSans-Black.ttf
curl -sfL -o ~/.fonts/ComicRelief-Regular.ttf $G/comicrelief/ComicRelief-Regular.ttf || true
curl -sfL -o ~/.fonts/ComicRelief-Bold.ttf $G/comicrelief/ComicRelief-Bold.ttf || true
fc-cache -f >/dev/null; fc-list | grep -i -E "fira|comic" || true
B=https://github.com/Bobur47/channel-assets/releases/download
dl(){ curl -sfL -o $1.mp3 $B/$1/$1.mp3; curl -sfL -o $1.words.json $B/$1/$1.words.json; }
dl tts-2026-12-20-lift-ep1-v3; for e in 2 3 4; do dl tts-2026-12-20-lift-ep$e; done
python prep_voice.py lines.json tts-2026-12-20-lift-ep1-v3.mp3 tts-2026-12-20-lift-ep1-v3.words.json ep1
for e in 2 3 4; do python prep_voice.py lines_ep$e.json tts-2026-12-20-lift-ep$e.mp3 tts-2026-12-20-lift-ep$e.words.json ep$e; done
python audio2.py tim_ep1.json && mv bed.wav bed_ep1.wav
for e in 2 3 4; do python audio3.py tim_ep$e.json ep$e bed_ep$e.wav; done
python branding.py
python render.py tim_ep1.json v_ep1.mp4 > log1.txt 2>&1 &
python engine.py tim_ep2.json ep2 v_ep2.mp4 > log2.txt 2>&1 &
python engine.py tim_ep3.json ep3 v_ep3.mp4 > log3.txt 2>&1 &
python engine.py tim_ep4.json ep4 v_ep4.mp4 > log4.txt 2>&1 &
wait; tail -n 3 log*.txt
for e in 1 2 3 4; do
  D=$(python -c "import json;print(json.load(open('tim_ep$e.json'))['total']+2.8)")
  ffmpeg -loglevel error -y -i voice_ep$e.wav -i bed_ep$e.wav -filter_complex "[0:a]aformat=channel_layouts=stereo,asplit=2[v1][v2];[1:a]volume=0.7[bb];[bb][v2]sidechaincompress=threshold=0.04:ratio=4:attack=15:release=300[b];[v1][b]amix=inputs=2:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=10[o]" -map "[o]" -ar 48000 -t $D mix_ep$e.wav
  ffmpeg -loglevel error -y -i v_ep$e.mp4 -i mix_ep$e.wav -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out/lift_ep$e.mp4
done
python -c "from PIL import Image; Image.open('out/banner.png').convert('RGB').save('out/banner.jpg', quality=90)"
ls -la out
