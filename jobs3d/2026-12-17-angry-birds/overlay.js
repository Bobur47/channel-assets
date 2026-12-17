function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['СТУДИЯ','НА ГРАНИ?!'],390,lt,['#fff','#ff5a6a']);if(lt>1.6)pill('ПЕРЕД ANGRY BIRDS',630,lt-1.6,NV,'#fff',42)}
  if(o.id==='fin'){big(['2009'],410,lt,[YEL]);pill('ФИНЛЯНДИЯ · ROVIO',550,lt-.4,NV,'#fff',42);if(lt>1.2)counter((o.left||50)+' ЧЕЛОВЕК',690,lt-1.2,110,o.left<=12?'#ff5a6a':'#fff')}
  if(o.id==='fails'){big(['51 ИГРА'],410,lt,['#fff']);if(lt>.6)pill('ДО ANGRY BIRDS',550,lt-.6,NV,'#fff',42);if(lt>2.3)stamp('НИ ОДНОГО ХИТА',lt-2.3,1130)}
  if(o.id==='sketch'){big(['ОДНА','КАРТИНКА'],390,lt,['#fff',YEL]);if(lt>2.2)pill('КРУГЛЫЕ СЕРДИТЫЕ ПТИЦЫ',630,lt-2.2,PINK,'#fff',38)}
  if(o.id==='enemy'){big(['ВРАГИ —','СВИНЬИ'],390,lt,['#fff',GRN]);if(lt>1.8)stamp('БАХ!',lt-1.8,1130,YEL)}
  if(o.id==='phone'){counter('№'+(o.rank||500),430,lt,180,o.rank===1?YEL:'#fff');if(lt>.5)pill('ТОП ИГР НА АЙФОНЕ',590,lt-.5,NV,'#fff',42)}
  if(o.id==='world'){big(['МИЛЛИАРДЫ','СКАЧИВАНИЙ'],390,lt,[YEL,'#fff'])}
  if(o.id==='end'){big(['А ТЫ БЫ','СДАЛСЯ?'],400,lt,['#fff',YEL]);if(lt>1.5)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.5,PINK)}
  ovTail(t,lt,'КАК ДЕЛАЛИ ANGRY BIRDS')}
