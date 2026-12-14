function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['PAC-MAN','ИЗ ПИЦЦЫ?!'],390,lt,['#fff',YEL]);if(lt>1.8)pill('ПРИДУМАЛИ ЗА ОБЕДОМ',630,lt-1.8,NV,'#fff',40)}
  if(o.id==='year'){big(['1980'],410,lt,[YEL]);if(lt>.9)pill('ТОРУ ИВАТАНИ · NAMCO',550,lt-.9,NV,'#fff',40)}
  if(o.id==='slice'){big(['ОДИН КУСОК','ВЗЯЛ'],390,lt,['#fff',YEL]);if(lt>2.6)pill('КРУГЛЫЙ ГЕРОЙ С РТОМ',630,lt-2.6,PINK,'#fff',40)}
  if(o.id==='food'){big(['НЕ СТРЕЛЬБА,','А ЕДА!'],390,lt,['#fff',YEL]);if(lt>2.3)pill('ЧТОБЫ ИГРАЛИ И ДЕВУШКИ',630,lt-2.3,PINK,'#fff',38)}
  if(o.id==='name'){big(['ПАКУ-ПАКУ'],410,lt,[YEL]);if(lt>.9)pill('ТАК ЖУЮТ ПО-ЯПОНСКИ',550,lt-.9,NV,'#fff',40);if(lt>2.4)stamp('PUCK-MAN',lt-2.4,1120,YEL)}
  if(o.id==='usa'){big(['В АМЕРИКЕ'],410,lt,['#fff']);if(lt>1.0)pill('PUCK-MAN → PAC-MAN',550,lt-1.0,PINK,'#fff',44);if(lt>3.1)stamp('ОТ ХУЛИГАНОВ',lt-3.1,1120)}
  if(o.id==='end'){big(['А ТЫ','ЗНАЛ?'],400,lt,['#fff',YEL]);if(lt>2.4)pill('ПИШИ В КОММЕНТАХ',1220,lt-2.4,PINK)}
  ovTail(t,lt,'ИСТОРИЯ PAC-MAN')}
