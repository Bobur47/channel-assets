function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function arrowK(x,y,d,s,col){X.save();X.translate(x,y);X.rotate({u:0,r:Math.PI/2,d:Math.PI,l:-Math.PI/2}[d]);X.fillStyle=col;X.strokeStyle=NV;X.lineWidth=8;X.beginPath();X.moveTo(0,-s);X.lineTo(s*.8,0);X.lineTo(s*.3,0);X.lineTo(s*.3,s);X.lineTo(-s*.3,s);X.lineTo(-s*.3,0);X.lineTo(-s*.8,0);X.closePath();X.stroke();X.fill();X.restore();}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['ОН НЕ МОГ ПРОЙТИ','СВОЮ ИГРУ!'],390,lt,['#fff',YEL]);if(lt>2.2)pill('И ПРИДУМАЛ ЧИТ',630,lt-2.2,NV,'#fff',42)}
  if(o.id==='port'){big(['1986'],410,lt,[YEL]);if(lt>1.1)pill('КАДЗУХИСА ХАСИМОТО',550,lt-1.1,NV,'#fff',40);if(lt>3.2)pill('GRADIUS ДЛЯ NES · KONAMI',640,lt-3.2,'#ffffff',NV,36)}
  if(o.id==='hard'){big(['СЛИШКОМ','СЛОЖНО'],390,lt,['#fff','#ff5a6a']);counter('ЖИЗНИ: '+(o.lives??3),640,lt,80,(o.lives??3)>0?'#fff':'#ff5a6a')}
  if(o.id==='combo'){big(['СЕКРЕТНЫЙ','КОД'],370,lt,['#fff',YEL]);const n=o.keys||0;const D=['u','u','d','d','l','r','l','r','b','a'];for(let i=0;i<n;i++){const row=i<5?0:1,col=i%5;const x=W/2+(col-2)*140,y=575+row*125;const pop=Math.min(1,(t-[16.67,17.28,17.99,18.66,19.35,20.04,20.76,21.32,21.93,22.34][i])/.15);if(D[i]==='b'||D[i]==='a'){X.save();X.font=`900 ${Math.round(96*pop)}px U`;X.textAlign='center';X.textBaseline='middle';X.lineWidth=10;X.strokeStyle=NV;X.fillStyle='#ff5a6a';X.strokeText(D[i].toUpperCase(),x,y);X.fillText(D[i].toUpperCase(),x,y);X.restore();}else arrowK(x,y,D[i],46*pop,YEL)}}
  if(o.id==='power'){big(['ВСЁ ОРУЖИЕ','СРАЗУ!'],390,lt,['#fff',GRN])}
  if(o.id==='legend'){big(['КОД ЗАБЫЛИ','УБРАТЬ'],390,lt,['#fff',YEL]);if(lt>1.5)pill('ИГРОКИ НАШЛИ ЕГО',630,lt-1.5,NV,'#fff',40);if(lt>2.9)stamp('ЛЕГЕНДА',lt-2.9,1130,GRN)}
  if(o.id==='end'){big(['А ТЫ ЗНАЕШЬ','КОД КОНАМИ?'],400,lt,['#fff',YEL]);if(lt>2.1)pill('ПИШИ В КОММЕНТАХ',1220,lt-2.1,PINK)}
  ovTail(t,lt,'ИСТОРИЯ КОДА КОНАМИ')}
