#!/bin/bash
set -e
ID=$(tr -d ' \n' < trigger.txt)
mkdir -p ~/.fonts out st
curl -sfL -o ~/.fonts/FiraSans-Black.ttf https://github.com/google/fonts/raw/main/ofl/firasans/FiraSans-Black.ttf
fc-cache -f >/dev/null
[ -f $ID/script.py ] && cp $ID/script.py script.py || true
mkdir -p vin && for f in $ID/voice*.tgz; do tar xzf $f -C vin; done
VD=$(dirname $(ls vin/*/000.mp3* vin/000.mp3* 2>/dev/null | head -1))
python prep_wide.py $VD
python audio_wide.py tim.json bed.wav
END=$(python -c "import json;print(json.load(open('tim.json'))['total']+2.0)")
NP=4
for k in $(seq 0 $((NP-1))); do
  A=$(python -c "print($END*$k/$NP)"); B=$(python -c "print($END*($k+1)/$NP)")
  python wide.py tim.json part$k.mp4 - $A $B > log$k.txt 2>&1 &
done
wait
for k in $(seq 0 $((NP-1))); do echo "file 'part$k.mp4'"; done > parts.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i parts.txt -c copy v.mp4
ffmpeg -loglevel error -y -i voice.wav -i bed.wav -filter_complex "[0:a]aformat=channel_layouts=stereo,asplit=2[v1][v2];[1:a]aformat=channel_layouts=stereo,volume=0.42[bb];[bb][v2]sidechaincompress=threshold=0.04:ratio=4:attack=20:release=300[b];[v1][b]amix=inputs=2:normalize=0:duration=longest,loudnorm=I=-15:TP=-2:LRA=9[o]" -map "[o]" -ar 48000 -t $END mix.wav
ffmpeg -loglevel error -y -i v.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart out/$ID.mp4
python - <<'PY'
import json,subprocess
t=json.load(open('tim.json'))['total']
ts=','.join(str(round(t*k/24+3,2)) for k in range(24))
subprocess.check_call(['python','wide.py','tim.json','x.mp4',ts])
import glob
from PIL import Image
fs=sorted(glob.glob('st/*.png'),key=lambda f:float(f[3:-4]))
s=Image.new('RGB',(480*6,270*4))
for i,f in enumerate(fs[:24]): s.paste(Image.open(f).resize((480,270)),((i%6)*480,(i//6)*270))
s.save('out/sheet.jpg',quality=85)
PY
cp tim.json out/tim.json
ffmpeg -hide_banner -i out/$ID.mp4 -af ebur128=peak=true -f null - 2>&1 | tail -12 | grep -E "I:|Peak" || true
ls -la out
