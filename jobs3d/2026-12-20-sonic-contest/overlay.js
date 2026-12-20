function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){if(lt<2.4)big(['ЕЖА ПРИДУМАЛИ','НА КОНКУРСЕ?!'],390,lt,['#fff',YEL]);else big(['ЧТОБЫ ПОБЕДИТЬ','МАРИО!'],390,lt-2.4,['#fff','#5ab0ff'])}
  if(o.id==='rival'){big(['У СЕГИ','НЕТ ГЕРОЯ'],390,lt,['#fff',YEL]);if(lt>1.9)pill('А У НИНТЕНДО — ЕСТЬ',630,lt-1.9,'#d8432a','#fff',42)}
  if(o.id==='contest'){big(['КОНКУРС','ПЕРСОНАЖЕЙ'],390,lt,['#fff',YEL]);if(lt>1.2)pill('РИСУЮТ ВСЕ ХУДОЖНИКИ',630,lt-1.2,NV,'#fff',40)}
  if(o.id==='cands'){const L=[[1.1,'КРОЛИК'],[2.1,'ХВАТАЕТ УШАМИ!'],[3.3,'БРОНЕНОСЕЦ'],[4.1,'СОБАКА'],[5.25,'УСАТЫЙ ТОЛСТЯК']];let cur=null;L.forEach(x=>{if(lt>=x[0])cur=x});
    big(['КАНДИДАТЫ'],420,lt,[YEL]);if(cur)pill(cur[1],560,lt-cur[0],cur[1]==='ХВАТАЕТ УШАМИ!'?PINK:NV,'#fff',44)}
  if(o.id==='winner'){big(['ПОБЕДИЛ ЁЖ'],420,lt,['#fff']);if(lt>1.3)pill('СВОРАЧИВАЕТСЯ В ШАР',550,lt-1.3,'#ff8a1a','#fff',42)}
  if(o.id==='color'){big(['СИНИЙ'],420,lt,['#5ab0ff']);if(lt>1.5)pill('КАК ЛОГОТИП СЕГИ',550,lt-1.5,'#2a6aff','#fff',42)}
  if(o.id==='villain'){big(['А ТОЛСТЯК','СТАЛ ЗЛОДЕЕМ'],390,lt,['#fff','#ff3d5a']);if(lt>2)stamp('ГЛАВНЫЙ ВРАГ',lt-2,1120)}
  if(o.id==='release'){big(['1991'],420,lt,[YEL]);if(lt>.7)pill('ИГРА СТАЛА ХИТОМ',550,lt-.7,GRN,'#fff',42)}
  if(o.id==='end'){big(['А КОГО','ВЫБРАЛ БЫ ТЫ?'],400,lt,['#fff',YEL]);if(lt>1.6)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.6,PINK)}
  ovTail(t,lt,'КАК ПРИДУМАЛИ СОНИКА')}
