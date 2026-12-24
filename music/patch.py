import re
p='cloud_build2.sh'; s=open(p).read()
add='[ -f ../music/cachalot.opus ] && ffmpeg -loglevel error -y -stream_loop -1 -i ../music/cachalot.opus -t 150 -ar 44100 -ac 2 bed_ep$N.wav\n'
s=s.replace('sfx_ep$N.wav\n', 'sfx_ep$N.wav\n'+add, 1)
s=s.replace('[2:a]volume=0.16','[2:a]volume=0.22')
open(p,'w').write(s); print(s)
