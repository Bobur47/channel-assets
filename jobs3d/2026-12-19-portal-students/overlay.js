function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){if(lt<1.6)big(['ЭТО СДЕЛАЛИ','СТУДЕНТЫ?!'],390,lt,['#fff',YEL]);else big(['ИХ НАНЯЛИ','НА МЕСТЕ!'],390,lt-1.6,['#fff','#3dff8a'])}
  if(o.id==='college'){big(['2005'],420,lt,[YEL]);if(lt>1.6)pill('ДИПЛОМНАЯ ИГРА СТУДЕНТОВ',550,lt-1.6,NV,'#fff',40)}
  if(o.id==='portals'){big(['ПРИНЦЕССА','НЕ ПРЫГАЕТ'],390,lt,['#fff','#ff8a1a']);if(lt>1.4)pill('ХОДИТ СКВОЗЬ ПОРТАЛЫ',630,lt-1.4,'#2a9aff','#fff',42)}
  if(o.id==='fair'){big(['ЯРМАРКА','ВАКАНСИЙ'],390,lt,['#fff',YEL]);if(lt>1.6)pill('ИГРУ ЗАМЕТИЛИ В VALVE',630,lt-1.6,NV,'#fff',40)}
  if(o.id==='office'){big(['ДЕМО','ДЛЯ ГЕЙБА'],390,lt,['#fff',YEL]);if(lt>2.4)stamp('РАБОТА ВСЕМ!',lt-2.4,1120)}
  if(o.id==='parking'){const n=Math.min(20,Math.floor(20*eo(cl((lt-.3)/2.4))));counter(n+' МИН',420,lt,120,YEL);pill('В ШОКЕ НА ПАРКОВКЕ',560,lt-.4,PINK,'#fff',42)}
  if(o.id==='release'){big(['2007'],420,lt,[YEL]);if(lt>1.6)pill('ТЕ ЖЕ ДВА ПОРТАЛА',550,lt-1.6,'#ff8a1a','#fff',42)}
  if(o.id==='end'){big(['А ТЫ БЫ','ВЗЯЛ ИХ?'],400,lt,['#fff',YEL]);if(lt>1.6)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.6,PINK)}
  ovTail(t,lt,'КАК ПОЯВИЛСЯ ПОРТАЛ')}
