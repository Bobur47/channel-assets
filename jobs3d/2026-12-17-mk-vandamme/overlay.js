function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['MORTAL KOMBAT','ПРО ВАН ДАММА?!'],390,lt,['#fff',YEL])}
  if(o.id==='team'){big(['НАЧАЛО 90-Х'],410,lt,[YEL]);if(lt>1.1)pill('ЭД БУН И ДЖОН ТОБИАС',550,lt-1.1,NV,'#fff',40);if(lt>3.3)pill('ОЦИФРОВАННЫЕ АКТЁРЫ',640,lt-3.3,'#ffffff',NV,38)}
  if(o.id==='star'){big(['ЗВЕЗДА','БОЕВИКОВ'],390,lt,['#fff',YEL]);if(lt>.8)pill('MIDWAY ХОТЕЛА ВАН ДАММА',630,lt-.8,NV,'#fff',38)}
  if(o.id==='fail'){stamp('СДЕЛКА СОРВАЛАСЬ',lt,700)}
  if(o.id==='own'){big(['СВОЯ','ИГРА'],390,lt,['#fff',YEL]);if(lt>2.8)pill('ПАРОДИЯ: ДЖОННИ КЕЙДЖ',630,lt-2.8,PINK,'#fff',40)}
  if(o.id==='later'){counter(String(o.yr||1992),420,lt,170,(o.yr||0)>=2023?YEL:'#fff');if(lt>2.6)pill('ВАН ДАММ В ИГРЕ!',600,lt-2.6,GRN,'#fff',44)}
  if(o.id==='end'){big(['А ТЫ','ИГРАЛ?'],400,lt,['#fff',YEL]);if(lt>1.4)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.4,PINK)}
  ovTail(t,lt,'ИСТОРИЯ MORTAL KOMBAT')}
