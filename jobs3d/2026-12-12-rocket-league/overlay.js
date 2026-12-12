function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['ПРОВАЛ, КОТОРЫЙ','ВЕРНУЛСЯ'],390,lt,['#fff',YEL])}
  if(o.id==='studio'){big(['ФУТБОЛ','НА МАШИНАХ'],390,lt,['#fff',YEL]);if(lt>.8)pill('2008 · СТУДИЯ PSYONIX',630,lt-.8,NV,'#fff',40)}
  if(o.id==='name'){big(['НАЗВАНИЕ:'],410,lt,['#fff']);const s='SUPERSONIC ACROBATIC ROCKET-POWERED BATTLE-CARS';const n=Math.min(s.length,Math.floor(lt*16));const w=s.slice(0,n).split(' ');const l1=w.slice(0,2).join(' '),l2=w.slice(2).join(' ');if(l1)pill(l1,560,1,NV,'#fff',40);if(l2)pill(l2,650,1,'#ff7a2f','#fff',40)}
  if(o.id==='nobody'){big(['НИКТО НЕ','ЗАМЕТИЛ'],390,lt,['#fff','#9aa0aa'])}
  if(o.id==='persist'){big(['7 ЛЕТ','ДОРАБОТКИ'],390,lt,['#fff',YEL])}
  if(o.id==='launch'){big(['ROCKET LEAGUE','2015'],390,lt,['#fff',YEL]);if(lt>1.4)pill('БЕСПЛАТНО В PS PLUS',630,lt-1.4,'#3a7aff','#fff',42)}
  if(o.id==='millions'){big(['МИЛЛИОНЫ','ИГРОКОВ'],390,lt,['#fff','#3dff8a']);if(lt>1.4)pill('ХИТ!',630,lt-1.4,'#ff3d5a','#fff',48)}
  if(o.id==='end'){big(['ИГРАЛ В','ROCKET LEAGUE?'],400,lt,['#fff',YEL]);if(lt>1.6)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.6,PINK)}
  ovTail(t,lt,'ИСТОРИЯ ROCKET LEAGUE')}
