// Illustrations des cours d’EMC CE2 : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['emc-ce2']=(function(){
  const {svg,r,p,num,S,arbre,maison,fleche,emoji,cases}=ILLU;
  const R='#B3261E',V='#2F6B3A',B='#2F5D8C',N='#2B2B3A';
  const rose='#FBE9E4',vert='#E6F2E1',bleu='#E3EEF8',jaune='#FFF3D1',lilas='#EEEAF7';
  const PX='#8A5A3C',PM='#C68E63',CN='#2A211C',CB='#C9963F',CG='#C9C9CE';   // peaux et cheveux variés

  const tx=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const lig=(x,y,l,f=11,c=N,a)=>l.map((s,i)=>tx(x,+(y+i*(f+2.5)).toFixed(1),s,f,c,a)).join('');
  const H=n=>n*13.5+11;
  // Boîte de texte : coin en (x,y), largeur w, lignes l.
  const bte=(x,y,w,l,f='#fff',c='#8B8376',ct=N)=>r(x,y,w,H(l.length),f,`rx="7" stroke="${c}" stroke-width="1.5"`)+lig(x+w/2,y+15.5,l,11,ct);
  // Bulle centrée en cx, haut en y, pointe vers (px,py).
  const bulle=(cx,y,l,px,py,f='#fff')=>{
    const w=Math.max(...l.map(s=>s.length))*6+16,h=H(l.length),x=cx-w/2,bas=py>y+h/2,yb=bas?y+h:y,b=Math.min(Math.max(px,x+16),x+w-16);
    if(py>=y&&py<=y+h&&(px<x||px>x+w)){const d=px<x?x:x+w,m=Math.min(Math.max(py,y+14),y+h-14);   // pointe sur le côté
      return p(`M${d} ${m-6}L${px} ${py}L${d} ${m+6}Z`,f,'stroke="#4A4036" stroke-width="1.5" stroke-linejoin="round"')+r(x,y,w,h,f,'rx="9" stroke="#4A4036" stroke-width="1.5"')+`<path d="M${d} ${m-5}V${m+5}" stroke="${f}" stroke-width="3"/>`+lig(cx,y+15.5,l);}
    return p(`M${b-6} ${yb}L${px} ${py}L${b+6} ${yb}Z`,f,'stroke="#4A4036" stroke-width="1.5" stroke-linejoin="round"')+r(x,y,w,h,f,'rx="9" stroke="#4A4036" stroke-width="1.5"')
      +`<path d="M${b-5} ${yb}H${b+5}" stroke="${f}" stroke-width="3"/>`+lig(cx,y+15.5,l);
  };
  const oui=(x,y,k=1)=>`<circle cx="${x}" cy="${y}" r="${9*k}" fill="${V}"/><path d="M${x-4*k} ${y}l${3*k} ${4*k}l${5*k} ${-8*k}" fill="none" stroke="#fff" stroke-width="${2.5*k}"/>`;
  const non=(x,y,k=1)=>`<circle cx="${x}" cy="${y}" r="${9*k}" fill="${R}"/><path d="M${x-4*k} ${y-4*k}l${8*k} ${8*k}M${x+4*k} ${y-4*k}l${-8*k} ${8*k}" stroke="#fff" stroke-width="${2.5*k}"/>`;
  // Personnage avec visage : pieds en (x,y), hauteur 46 x k. h : humeur ; g et d : mains gauche et droite (par rapport aux pieds).
  const enf=(x,y,{c='#6A7FB5',k=1,h='ok',pe='#E8BE98',ch='#5A3A22',long=0,g=[-13,-13],d=[13,-13],pan='#4A5568',extra=''}={})=>{
    const bouche={ok:'M-3 -33q3 3.5 6 0',triste:'M-3 -31q3 -3.5 6 0',colere:'M-3 -31.5h6',peur:'M-1.5 -32a1.5 1.8 0 1 0 3 0a1.5 1.8 0 1 0 -3 0',neutre:'M-2.5 -32h5',joie:'M-4 -34q4 6.5 8 0Z'}[h];
    const sourcil={colere:'M-5 -40l4 2M5 -40l-4 2',triste:'M-5 -38l3.5 -1.5M5 -38l-3.5 -1.5',peur:'M-5 -40h3M5 -40h-3'}[h]||'';
    return `<g transform="translate(${x} ${y}) scale(${k})">`+(long?p('M-9 -38Q-11 -24 -8 -22H8Q11 -24 9 -38Z',ch):'')
      +r(-6,-12,5,11,pan)+r(1,-12,5,11,pan)+r(-8,-2.5,7,3,'#3A342C')+r(1,-2.5,7,3,'#3A342C')
      +[g,d].map(([a,b],i)=>`<path d="M${i?6:-6} -24L${a} ${b}" stroke="#4A4036" stroke-width="6.5" stroke-linecap="round"/><path d="M${i?6:-6} -24L${a} ${b}" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/><circle cx="${a}" cy="${b}" r="2.7" fill="${pe}"/>`).join('')
      +p('M-9 -9L-6.5 -26Q0 -30 6.5 -26L9 -9Z',c,S)
      +`<circle cx="0" cy="-36" r="8.5" fill="${pe}" stroke="#4A4036" stroke-width="1.3"/>`+p('M-8.8 -36Q-9 -46.5 0 -46Q9 -46.5 8.8 -36Q5 -41 0 -41Q-5 -41 -8.8 -36Z',ch)
      +`<circle cx="-3" cy="-36.5" r="1.1" fill="#222"/><circle cx="3" cy="-36.5" r="1.1" fill="#222"/><path d="${bouche}" fill="${h==='joie'?'#fff':'none'}" stroke="#5A2A20" stroke-width="1.2" stroke-linecap="round"/>`
      +(sourcil?`<path d="${sourcil}" stroke="#3A2A20" stroke-width="1.2"/>`:'')+(h==='triste'&&extra==='larme'?'<path d="M3.5 -34.5q-1.6 3 0 3.6q1.6 -.6 0 -3.6Z" fill="#3F8FD0"/>':'')+'</g>';
  };
  const poubelle=(x,y)=>p(`M${x-10} ${y-24}H${x+10}L${x+8} ${y}H${x-8}Z`,'#4F8A45',S)+r(x-12,y-28,24,5,'#3B6B34',S);
  const papier=(x,y,s=7)=>p(`M${x} ${y}l${s} -2l2 ${s-1}l${-s} 2Z`,'#fff',S);
  const tel=(x,y,w=26,h=44,ecran='#CFE6F4')=>r(x,y,w,h,'#2B2B3A','rx="5"')+r(x+3,y+5,w-6,h-12,ecran)+`<circle cx="${x+w/2}" cy="${y+h-3.5}" r="1.6" fill="#fff"/>`;
  const ballon=(x,y,s=8)=>`<circle cx="${x}" cy="${y}" r="${s}" fill="#fff" stroke="#4A4036" stroke-width="1.5"/>`+p(`M${x} ${y-s*.45}l${s*.43} ${s*.31}l${-s*.17} ${s*.5}h${-s*.52}l${-s*.17} ${-s*.5}Z`,'#2B2B3A');
  const trait=(x1,y1,x2,y2,c='#8B8376')=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="1.5" stroke-dasharray="4 4"/>`;

  const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const tr=(d,c,e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  // Une classe : tenues, peaux et cheveux variés.
  const E=[{c:'#C5352B'},{c:'#D9A441',long:1,pe:PX,ch:CN},{c:'#4C6A92',ch:CB},{c:'#6FA287',long:1,pe:PM,ch:CN},{c:'#8A5BA0'},{c:'#D98A3A',pe:PX,ch:CN},{c:'#4F8A45',long:1,ch:CB}];
  const el=(i,x,y,o={})=>enf(x,y,{...E[i%7],...o});
  const coupe=(x,y,w,h,c)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" style="width:${w}px;height:${h}px;max-width:none;margin:0;border-radius:0">${c}</svg>`;
  const pomp=(x,y,o={})=>enf(x,y,{c:'#26365C',pan:'#26365C',...o})+p(`M${x-10} ${y-40}Q${x-9} ${y-51} ${x} ${y-51}Q${x+9} ${y-51} ${x+10} ${y-40}Z`,'#F2C230',S);
  const coeur=(x,y)=>p(`M${x} ${y+9}C${x-16} ${y-2} ${x-8} ${y-13} ${x} ${y-5}C${x+8} ${y-13} ${x+16} ${y-2} ${x} ${y+9}Z`,'#C5352B');
  const mairie=(x,y)=>r(x,y-40,76,40,'#F3E6C8',S)+p(`M${x-4} ${y-40}L${x+38} ${y-60}L${x+80} ${y-40}Z`,'#6D7B93',S)+tx(x+38,y-29,'MAIRIE',10)+r(x+31,y-20,14,20,'#6B4A2B',S)+[8,54].map(d=>r(x+d,y-22,13,13,'#9CC3E6',S)).join('')+tr(`M${x+38} ${y-60}V${y-78}`,'#4A4036',1.5)+r(x+38,y-78,6,11,'#2F5D8C')+r(x+44,y-78,6,11,'#fff')+r(x+50,y-78,6,11,'#C5352B');
  const ecole=(x,y)=>r(x,y-34,64,34,'#F3DFC0',S)+p(`M${x-4} ${y-34}L${x+32} ${y-52}L${x+68} ${y-34}Z`,'#9A5A48',S)+r(x+26,y-18,12,18,'#6B4A2B',S)+[6,46].map(d=>r(x+d,y-25,12,12,'#9CC3E6',S)).join('')+tx(x+32,y-37,'école',9.5,'#fff');

  // ═══ 1. Bien commun ═══
  const cour=svg(284,r(0,0,340,138,rose)+r(0,144,340,140,vert)
    +tx(170,17,'Intérêt particulier : bon pour moi',12.5,R)+r(8,26,324,104,'#DAD6CC',S)
    +r(14,32,216,92,'none',`stroke="${R}" stroke-width="3" stroke-dasharray="8 5"`)+el(0,62,112,{h:'joie'})+ballon(112,92,9)+el(2,164,112,{h:'joie',d:[18,-30]})+bulle(122,36,['Tout est pour nous !'],76,70)
    +el(1,256,92,{h:'triste'})+el(3,284,92,{h:'triste'})+el(5,312,92,{h:'triste'})+tx(284,112,'plus de place',11,R)
    +tx(170,161,'Intérêt général : bon pour tous',12.5,V)+r(8,170,324,106,'#DAD6CC',S)+tr('M116 172V274M224 172V274',V,3)
    +el(0,38,244,{h:'joie'})+el(2,86,244,{h:'joie'})+ballon(62,238,8)+el(1,146,244,{h:'joie',d:[20,-22]})+el(3,194,244,{h:'joie',g:[-20,-22]})+tr('M166 222Q170 262 174 222','#C77B30',2.5)+el(5,254,244)+el(4,300,244)+r(266,228,22,14,'#9CC3E6',S)+tr('M277 228V242','#4A4036',1)
    +tx(62,266,'ballon',11,V)+tx(170,266,'corde',11,V)+tx(278,266,'lecture',11,V),'Une cour occupée par un seul jeu, puis la même cour partagée en trois');

  const papierS=svg(222,r(0,0,166,222,jaune)+r(174,0,166,222,rose)
    +tx(83,20,'Un seul papier',12.5,'#8A5A00')+tx(257,20,'Si tout le monde',12.5,R)+tx(257,35,'fait pareil…',12.5,R)
    +r(10,120,146,70,'#DAD6CC',S)+el(0,62,164,{k:1.25,d:[18,-20]})+papier(108,172)+fleche(88,150,106,166,N,-5,2)+bulle(83,38,['Ce n’est qu’un','petit papier.'],66,98)
    +r(184,48,146,142,'#DAD6CC',S)+range(25,i=>papier(193+(i%5)*27+(i%3)*3,62+Math.floor(i/5)*26+(i%2)*6,8))
    +tx(83,210,'1 élève : 1 papier',12)+tx(257,210,'25 élèves : 25 papiers',12,R),'Un papier par terre à gauche, vingt-cinq papiers à droite');

  // ═══ 2. Règles ═══
  const avantReg=svg(236,r(0,0,340,104,rose)+r(0,132,340,104,vert)
    +tx(10,18,'Avant : on ne s’entend pas',12.5,R,'start')+[40,100,160].map((x,i)=>el(i,x+20,100,{h:'joie'})).join('')+[[60,24],[120,24],[180,24]].map(([x,y],i)=>bulle(x,y,[['bla bla','bla bla','bla bla'][i]],x,56)).join('')+enf(296,100,{c:'#4A5568',k:1.25,h:'triste',ch:CG})
    +fleche(40,108,40,128,N,0,3)+tx(182,122,'On discute et on écrit une règle.',12)
    +tx(10,150,'Après : chacun son tour',12.5,V,'start')+el(0,60,230,{d:[12,-50]})+el(1,120,230,{d:[12,-50]})+el(2,180,230,{h:'joie'})+bulle(180,156,['Je propose…'],180,186)
    +r(230,174,50,36,'#fff',S)+lig(255,189,['Je lève','la main.'],10)+enf(312,230,{c:'#4A5568',k:1.25,ch:CG}),'Des élèves parlent tous ensemble, puis lèvent la main après avoir écrit une règle');

  const paires=svg(276,tx(112,16,'J’ai le droit…',12.5,B)+tx(262,16,'J’ai le devoir…',12.5,V)+[['📖','d’apprendre',['de travailler','et laisser travailler']],['💬','de m’exprimer',['d’écouter','les autres']],['🛡️','d’être protégé',['de ne blesser','personne']],['✏️','d’utiliser','']].map(([e,a,b],i)=>{const y=24+i*63;
      return r(4,y,160,56,bleu,`rx="9" stroke="${B}" stroke-width="1.5"`)+r(186,y,150,56,vert,`rx="9" stroke="${V}" stroke-width="1.5"`)+emoji(26,y+37,e,24)+(i<3?tx(100,y+32,a,12):lig(100,y+25,['d’utiliser','le matériel'],12))+lig(261,y+25,b||['d’en','prendre soin'],11.5)+tr(`M164 ${y+28}H186`,N,4);}).join(''),'Quatre droits reliés à quatre devoirs');

  const pot=(x,y,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})">${r(-9,-18,18,18,'#C9CCD6',S)+r(-9,-18,18,5,'#3F7FA8',S)}</g>`;
  const tache=(x,y,k=1)=>p(`M${x-26*k} ${y}Q${x-20*k} ${y-8*k} ${x} ${y-7*k}T${x+26*k} ${y}Q${x+14*k} ${y+8*k} ${x-4*k} ${y+6*k}T${x-26*k} ${y}Z`,'#3F7FA8');
  const reparer=svg(176,[[0,rose],[115,jaune],[230,vert]].map(([x,c])=>r(x,0,110,176,c)+r(x,112,110,20,'#E0D4BC')).join('')
    +num(1,14,14)+num(2,129,14)+num(3,244,14)
    +el(0,34,124,{h:'peur',k:1.1})+tache(78,124)+pot(66,122,-80)
    +el(0,136,124,{k:1.05})+enf(200,124,{c:'#4A5568',k:1.3,ch:CG})+bulle(176,26,['C’est moi.'],142,70)
    +el(0,268,124,{k:1.1,d:[20,-8]})+emoji(302,126,'🧽',20)+tr('M292 92l4 -6M304 90l2 -7M316 96l6 -4',B,2)
    +lig(55,150,['J’ai renversé','la peinture.'])+lig(170,150,['Je le dis.'])+lig(285,150,['Je nettoie :','je répare.']),'Trois vignettes : la peinture renversée, le dire, nettoyer');

  // ═══ 3. Fraternité, laïcité ═══
  const epic=(x,y)=>r(x,y-44,78,44,'#FBF4E4',S)+range(6,i=>r(x-3+i*14,y-52,14,11,i%2?'#fff':'#4F8A45',S))+r(x+50,y-26,18,26,'#6B4A2B',S)+r(x+8,y-32,34,18,'#DDEFFA',S)+emoji(25+x,y-16,'🥫',14);
  const collecte=svg(178,r(0,0,340,178,'#F3F6EA')+r(0,118,340,10,'#DCD3BF')
    +el(1,20,122,{d:[16,-22]})+el(0,48,122)+p('M62 96H104V124H62Z','#D9A566',S)+tx(83,113,'dons',11)+emoji(72,95,'🍚',16)+emoji(94,95,'🍝',16)+emoji(83,82,'🧼',15)
    +fleche(108,106,130,106,R,0,3)+epic(138,122)+fleche(220,106,240,106,R,0,3)
    +enf(264,122,{c:'#4C6A92',k:1.25,pe:PM,ch:CN})+enf(296,122,{c:'#8A5BA0',k:1.2,long:1,pe:PM,ch:CN})+enf(324,122,{c:'#D9A441',k:.85,pe:PM,ch:CN})+coeur(280,48)
    +lig(54,145,['La classe','fait une collecte.'])+lig(178,145,['Une épicerie','solidaire'])+lig(286,145,['aide une famille','qui a peu d’argent.'],10.5)+tx(170,20,'On partage ce qui est nécessaire',12.5,V),'Des dons de la classe vont à une épicerie solidaire, puis à une famille');

  const laic=svg(196,r(0,0,340,196,bleu)+r(0,150,340,46,'#DCD3BF')
    +bulle(58,10,['Je crois','en un dieu.'],58,74)+bulle(170,10,['J’ai une autre','religion.'],170,74)+bulle(282,10,['Je ne crois','pas.'],282,74)
    +el(0,58,142,{k:1.4})+el(3,170,142,{k:1.4})+el(5,282,142,{k:1.4})
    +tx(114,120,'=',26,V)+tx(226,120,'=',26,V)
    +tx(170,170,'La même école, les mêmes droits',13.5,V)+tx(170,187,'Chacun est libre et respecte les autres.',11.5),'Trois élèves aux croyances différentes ont les mêmes droits à l’école');

  const harcel=svg(246,r(0,0,340,246,'#F6F5FB')+r(0,98,340,10,'#E0DCEB')
    +el(4,78,102,{h:'triste',k:1.2})+el(1,122,102,{k:1.2,g:[-20,-22]})+fleche(146,78,198,78,V,0,3)+enf(226,102,{c:'#4A5568',k:1.5,ch:CG})
    +bulle(100,4,['Viens, je reste avec toi.','On va le dire.'],126,46)+tx(292,70,'un adulte',11.5)+tx(292,84,'de confiance',11.5)
    +bte(8,118,104,['Victime :','ce n’est pas','ma faute,','j’en parle.'],bleu,B)+bte(118,118,104,['Témoin :','je ne ris pas,','j’aide et je','préviens.'],vert,V)+bte(228,118,104,['J’ai fait','du mal :','j’arrête et','j’en parle.'],rose,R)
    +r(8,192,158,46,'#fff',`rx="9" stroke="${B}" stroke-width="2"`)+tx(50,222,'3018',20,B)+lig(122,212,['contre le','harcèlement'],10.5)
    +r(174,192,158,46,'#fff',`rx="9" stroke="${R}" stroke-width="2"`)+tx(208,222,'119',20,R)+lig(282,212,['enfants','en danger'],10.5),'Un témoin reste avec la victime et prévient un adulte ; numéros 3018 et 119');

  // ═══ 4. Accord ═══
  const feuR=(x,y,a)=>r(x,y,24,62,'#2B2B3A','rx="7"')+[['#E0453A',0],['#F2B035',1],['#3FA75A',2]].map(([c,i])=>rond(x+12,y+13+i*18,7,a===i?c:'#55556A',a===i?'stroke="#fff" stroke-width="1.5"':'')).join('');
  const reponses=svg(282,[[0,vert],[95,jaune],[190,rose]].map(([y,c])=>r(0,y,340,92,c)).join('')
    +feuR(8,15,2)+feuR(8,110,1)+feuR(8,205,0)
    +el(1,62,84,{k:1.3,h:'joie'})+bulle(152,10,['Oui, je veux bien.'],78,34)+tx(218,62,'C’est un oui :',13,V)+tx(218,79,'je peux.',13,V)+oui(312,66,1.5)
    +el(2,62,179,{k:1.3,h:'neutre'})+bulle(122,103,['Bof… Je ne','sais pas.'],78,130)+tx(226,146,'Ce n’est pas un oui :',12.5,'#8A5A00')+tx(226,163,'je n’insiste pas.',12.5,'#8A5A00')
    +el(3,62,274,{k:1.3,h:'colere',d:[17,-34]})+bulle(146,200,['Non ! Arrête !'],78,224)+tx(218,252,'C’est un non :',13,R)+tx(218,269,'j’arrête tout de suite.',12,R)+non(312,222,1.5),'Trois réponses : oui, je ne sais pas, non');

  const avis=svg(172,r(0,0,165,172,vert)+r(175,0,165,172,rose)+r(0,126,165,14,'#CFE3B4')+r(175,126,165,14,'#E8CFC6')
    +tx(82,18,'Au début',12.5,V)+tx(257,18,'Ensuite',12.5,R)+el(0,58,134,{k:1.35,h:'joie',d:[22,-24]})+el(6,106,134,{k:1.35,h:'joie'})+tx(56,46,'ha ha !',12)+tx(112,46,'ha ha !',12)
    +el(0,212,134,{k:1.35,h:'neutre'})+el(6,292,134,{k:1.35,h:'neutre',g:[-18,-32]})+bulle(290,28,['Stop !'],291,66)+non(250,92,1.3)
    +tx(82,160,'Les deux sont d’accord.',11.5)+tx(257,160,'Le jeu s’arrête aussitôt.',11.5),'Deux élèves jouent à se chatouiller, puis l’un dit stop et le jeu s’arrête');

  // ═══ 5. Services publics ═══
  const piece=(x,y)=>rond(x,y,5.5,'#F2C230','stroke="#8A6A10" stroke-width="1.3"');
  const impots=svg(226,r(0,0,340,226,'#F3F6EA')+tx(50,20,'Les habitants',12,B)+tx(50,35,'paient des impôts',11,B)
    +enf(26,92,{c:'#4C6A92',k:1.1})+enf(58,92,{c:'#C77B30',k:1.1,long:1,pe:PX,ch:CN})+enf(26,160,{c:'#6FA287',k:1.1,ch:CG})+enf(58,160,{c:'#8A5BA0',k:1.1,pe:PM,ch:CN})
    +[90,102,114].map(x=>piece(x,64)+piece(x,136)).join('')+fleche(122,74,138,92,N,0,2.5)+fleche(122,126,138,110,N,0,2.5)
    +rond(168,101,27,'#fff',`stroke="${N}" stroke-width="2"`)+lig(168,97,['argent','de tous'],11)
    +[['🏫','école',26],['🏥','hôpital',76],['🚒','pompiers',126],['📚','bibliothèque',176]].map(([e,s,y])=>fleche(196,101+(y-82)*.15,222,y+6,N,0,2.2)+r(226,y-16,110,42,'#fff','rx="9" stroke="#8B8376" stroke-width="1.5"')+emoji(245,y+13,e,24)+tx(296,y+9,s,11)).join('')
    +tx(110,194,'Tous participent,',12,V)+tx(110,210,'tous sont aidés.',12,V),'L’argent des impôts sert à payer l’école, l’hôpital, les pompiers et la bibliothèque');

  const inond=svg(232,r(0,0,340,232,'#C9D5E0')+r(0,70,340,162,'#DCE8C8')
    +p('M0 232V140Q60 128 110 150T170 232Z','#5E93B5')+tr('M8 160q7 -5 14 0t14 0t14 0t14 0t14 0M10 196q7 -5 14 0t14 0t14 0t14 0t14 0t14 0t14 0','#DDEFFA',2)
    +maison(26,126,40,26,'#EBD9B4','#9A5A48')+p('M76 184H132L124 198H84Z','#C5352B',S)+pomp(94,188,{k:.95})+el(3,114,188,{k:.85})
    +r(166,150,174,30,'#9AA0AA')+tr('M172 165H336','#fff',2,'stroke-dasharray="10 8"')+r(196,148,60,10,'#fff',S)+range(5,i=>r(198+i*12,149,6,8,R))+tr('M202 158V172M250 158V172','#4A4036',3)+enf(276,180,{c:'#2F5D8C',pan:'#26365C',k:1})+p('M266 138H286V134H281V129H271V134H266Z','#26365C',S)
    +r(214,62,108,58,'#F3E6C8',S)+p('M208 62Q268 24 328 62Z','#6D7B93',S)+tx(268,58,'GYMNASE',10,'#fff')+r(252,84,32,36,'#FBF6EC',S)+el(1,262,120,{k:.66})+el(2,277,120,{k:.62})
    +enf(182,122,{c:'#D98A3A',k:1,d:[16,-20]})+r(192,92,22,13,'#8A5BA0',S)+tr('M192 98H214','#fff',1.5)
    +num(1,112,132)+num(2,310,160)+num(3,326,84)+num(4,162,88),'Inondation : pompiers, police, gymnase ouvert par la mairie, bénévoles');

  // ═══ 6. Environnement ═══
  const ress=svg(216,r(0,0,166,216,vert)+r(174,0,166,216,rose)+tx(83,20,'Elles se renouvellent',12.5,V)+tx(257,20,'Elles peuvent s’épuiser',12.5,R)
    +emoji(42,68,'☀️',32)+tx(42,86,'le soleil')+tr('M100 46H132q9 0 9 -7t-8 -6M96 56H146q8 1 6 9t-10 4M104 66H124','#3F7FA8',3)+tx(122,86,'le vent')
    +r(22,146,7,18,'#7A5230')+rond(25.5,134,15,'#4F8A45')+fleche(46,148,66,148,V,0,2.5)+r(70,146,24,10,'#9A6B3F',S)+`<ellipse cx="94" cy="151" rx="3" ry="5" fill="#E3C08A" stroke="#4A4036"/>`+fleche(104,148,124,148,V,0,2.5)+tr('M138 162V146M138 152q-8 -2 -9 -10q8 0 9 10M138 148q8 -2 9 -10q-8 0 -9 10','#2F7D3A',2.5)+fleche(134,172,32,172,V,-9,2.5)+tx(83,204,'le bois, si l’on replante',11)
    +p('M204 74V38H232V74Z','#3A4050',S)+r(202,36,32,5,'#55607A',S)+r(202,54,32,4,'#55607A',S)+tx(218,91,'le pétrole')+p('M276 74L282 54L296 48L312 58L316 74Z','#2B2B33',S)+tr('M286 62l8 -6M300 66l6 -4','#6B6B78',2)+tx(296,91,'le charbon')
    +[[214,1],[257,.55],[300,.15]].map(([x,q])=>r(x-14,112,28,50,'#fff',S)+r(x-13,112+50*(1-q)+.5,26,50*q-1,'#3A4050')).join('')+fleche(232,138,241,138,R,0,2.2)+fleche(275,138,284,138,R,0,2.2)+lig(257,182,['On en prend, il en reste','de moins en moins.'],11),'À gauche soleil, vent et bois ; à droite pétrole et charbon dont la réserve baisse');

  const eco=svg(262,r(0,0,340,262,'#DDEFFA')+r(0,214,340,48,'#CFE3B4')+p('M8 52L116 10L224 52Z','#A65B45',S)+r(16,52,200,162,'#FBF4E4',S)+r(16,130,200,6,'#8B6A48')+r(113,52,6,162,'#8B6A48')
    +r(24,100,32,8,'#fff',S)+p('M28 108H52L48 130H32Z','#fff',S)+tr('M50 98V86H42v5','#8B95A3',4)+el(4,84,130,{k:1.05,g:[-9,-33]})+tr('M75 97h10','#3F7FA8',3)
    +tr('M166 52V64','#4A4036',1.5)+rond(166,71,7,'#D9D9E0',S)+r(124,88,11,18,'#fff',S)+r(127,91,5,6,'#8B95A3')+el(1,150,130,{k:1.05,g:[-16,-30]})+fleche(172,112,204,112,V,0,2.5)
    +r(24,186,82,6,'#9A6B3F',S)+tr('M32 192V214M98 192V214','#4A4036',3)+r(46,180,26,6,'#fff',S)+fleche(60,178,88,178,V,-7,2.2)+r(78,180,20,6,'#F2E7C0',S)
    +r(126,186,82,6,'#9A6B3F',S)+tr('M134 192V214M200 192V214','#4A4036',3)+`<ellipse cx="184" cy="184" rx="14" ry="4" fill="#fff" stroke="#4A4036" stroke-width="1.5"/>`+el(0,148,214,{k:1.05,h:'joie'})+tr('M176 178l3 -6M184 177v-7M192 178l-3 -6',V,2)
    +r(228,236,112,14,'#E6DDCB')+enf(282,240,{c:'#D98A3A',k:1,g:[10,-17],d:[17,-18]})+rond(264,238,10,'none','stroke="#333" stroke-width="2.5"')+rond(304,238,10,'none','stroke="#333" stroke-width="2.5"')+tr('M264 238L274 226H296L282 239H264M274 226L282 239M304 238L296 220H302M270 224H278','#C5352B',2.5)+emoji(300,90,'🐦',16)+arbre(262,118).replace(/r="10"/,'r="22"')+r(260,118,5,30,'#7A5230')
    +num(1,28,66)+num(2,204,66)+num(3,28,150)+num(4,204,150)+num(5,326,200),'Une maison et cinq écogestes numérotés');

  const gourde=(x,y)=>p(`M${x-10} ${y}V${y-32}q0 -6 6 -6h8q6 0 6 6v32Z`,'#4F8A45',S)+r(x-5,y-47,10,9,'#3A342C',S);
  const bouteille=(x,y)=>p(`M${x-8} ${y}v-26l5 -8v-9h6v9l5 8v26Z`,'#DDEFFA',S)+r(x-4,y-48,8,6,B);
  const troisR=svg(216,[[0,vert],[73,jaune],[146,bleu]].map(([y,c])=>r(0,y,340,70,c)).join('')
    +num(1,18,35)+tx(38,30,'Réduire',14,V,'start')+tx(38,48,'moins de déchets',11,N,'start')+gourde(204,61)+oui(228,20)+bouteille(286,61)+tr('M268 62L304 12',R,4)
    +num(2,18,108)+tx(38,103,'Réutiliser',14,'#8A5A00','start')+tx(38,121,'réparer, donner',11,N,'start')+emoji(198,126,'🚲',32)+emoji(232,122,'🔧',22)+emoji(274,120,'🧸',24)+fleche(290,112,306,112,N,0,2.2)+el(1,322,134,{k:.95,h:'joie'})
    +num(3,18,181)+tx(38,176,'Recycler',14,B,'start')+tx(38,194,'une matière nouvelle',11,N,'start')+r(178,160,26,42,'#fff',S)+range(5,i=>tr(`M183 ${168+i*7}H199`,'#A9A39A',1.8))+fleche(210,181,232,181,N,0,2.2)+r(238,170,20,28,'#4C7FB0',S)+r(236,166,24,6,'#2B2B3A',S)+fleche(266,181,286,181,N,0,2.2)+r(294,162,30,38,'#E9D27A',S)+tr('M300 162V200','#8B7A52',2),'Réduire avec une gourde, réutiliser en réparant ou donnant, recycler du papier');

  // ═══ 7. Sécurité ═══
  const panneaux=svg(150,r(0,0,340,150,'#F3F8FC')+[0,1,2,3].map(i=>tr(`M${44+i*84} 82V104`,'#8B95A3',4)).join('')
    +p('M44 22L74 76H14Z','#fff','stroke="#C5352B" stroke-width="7" stroke-linejoin="round"')+r(41.5,40,5,19,N,'rx="2"')+rond(44,67,3,N)
    +rond(128,52,27,'#fff','stroke="#C5352B" stroke-width="8"')+tr('M128 62V44M122 44L128 36L134 44',N,0)+`<g transform="translate(128 65) scale(.58)">${r(-3,-26,6,16,N)+rond(0,-32,5,N)+tr('M0 -12L-7 0M0 -12L7 0M0 -24L-9 -14M0 -24L9 -14',N,5)}</g>`
    +rond(212,52,30,'#2F6FB5','stroke="#fff" stroke-width="2"')+`<circle cx="201" cy="58" r="7.500" fill="none" stroke="#fff" stroke-width="2.500"/><circle cx="224" cy="58" r="7.500" fill="none" stroke="#fff" stroke-width="2.500"/>`+tr('M201 58L207 44H219L224 58M207 44L212 58H201M212 58L219 44M204 42H210M219 44L217 38H222','#fff',2.3)
    +r(266,22,60,60,'#2F6FB5','rx="5" stroke="#fff" stroke-width="2"')+p('M296 30L318 74H274Z','#fff')+`<g transform="translate(296 72) scale(.62)">${r(-3,-26,6,16,N)+rond(0,-32,5,N)+tr('M0 -12L-8 0M0 -12L8 0M0 -24L-9 -16M0 -24L9 -16',N,5)}</g>`
    +[['danger',44,R],['interdiction',128,R],['obligation',212,B],['information',296,B]].map(([s,x,c])=>tx(x,122,s,12.5,c)).join('')
    +[['attention !',44],['aux piétons',128],['aux vélos',212],['passage piéton',296]].map(([s,x])=>tx(x,138,s,10.5)).join(''),'Triangle à bord rouge : danger. Rond à bord rouge : interdiction. Rond bleu : obligation. Carré : information');

  const voiture=(x,y,c)=>p(`M${x} ${y}V${y-12}L${x+10} ${y-14}L${x+18} ${y-25}H${x+42}L${x+50} ${y-13}L${x+60} ${y-10}V${y}Z`,c,S)+p(`M${x+15} ${y-14}L${x+20} ${y-22}H${x+29}V${y-14}ZM${x+32} ${y-22}H${x+40}L${x+46} ${y-14}H${x+32}Z`,'#DDEFFA')+[13,47].map(d=>rond(x+d,y,6,'#333','stroke="#C9C4BA" stroke-width="1.5"')).join('');
  const traverser=svg(244,r(0,0,340,244,'#CFE3B4')+r(0,44,340,112,'#9AA0AA')+r(0,156,340,62,'#E6DDCB')+r(0,26,340,18,'#E6DDCB')+tr('M0 156H340M0 44H340','#8B8376',3)+tr('M4 100H124M216 100H336','#fff',3,'stroke-dasharray="14 10"')
    +range(6,i=>r(138,50+i*18,64,10,'#fff'))
    +voiture(18,140,'#C5352B')+tr('M90 108V154','#fff',4)
    +`<g transform="translate(340 0) scale(-1 1)">${voiture(18,88,'#4C7FB0')}</g>`+tr('M250 50V94','#fff',4)
    +tr('M224 156V104','#4A4036',4)+r(214,74,20,34,'#2B2B3A','rx="4"')+rond(224,82,5,'#5A3A3A')+rond(224,91,2.5,'#3FD06A')+tr('M224 93V99M224 99l-3 5M224 99l3 5M220 97L224 94L228 97','#3FD06A',2)
    +`<g transform="translate(170 212) scale(1.15)">${enf(0,0,{c:'#D98A3A',pe:PM,ch:CN})}<circle cx="0" cy="-37.500" r="8.500" fill="${CN}"/></g>`
    +fleche(146,172,78,172,R,0,4)+fleche(194,172,262,172,R,0,4)+num(1,66,172)+num(2,276,172)+fleche(146,192,78,192,R,0,4)+num(3,66,194)
    +tx(170,238,'à gauche, à droite, encore à gauche',12.5,R),'Un enfant vu de dos au bord d’un passage piéton regarde à gauche, à droite puis à gauche');

  const alerte=svg(236,r(0,0,340,236,'#FDF3EE')+el(1,46,120,{k:1.7,h:'neutre',d:[10,-32]})+r(60,56,8,20,'#2B2B3A','rx="2"')
    +[['Qui je suis','J’ai 8 ans, je m’appelle…',lilas],['Où je suis','Au 12 rue des Lilas, à Dijon.',jaune],['Ce qui se passe','Ma grand-mère est tombée.',bleu]].map(([a,b,c],i)=>r(100,6+i*44,234,39,c,'rx="9" stroke="#8B8376" stroke-width="1.5"')+num(i+1,115,25+i*44)+tx(226,22+i*44,a,12,R)+tx(226,37+i*44,b,11)).join('')
    +[['15','SAMU'],['17','police'],['18','pompiers'],['112','urgences'],['114','par SMS']].map(([n,s],i)=>r(6+i*66,148,62,54,'#fff',`rx="9" stroke="${R}" stroke-width="2"`)+tx(37+i*66,175,n,20,R)+tx(37+i*66,193,s,10.5)).join('')
    +tx(170,224,'Je raccroche seulement quand on me le dit.',12),'Une élève téléphone : qui, où, quoi ; les numéros 15, 17, 18, 112 et 114');

  // ═══ 8. Voter ═══
  const vx=i=>92+i*16;
  const resultat=svg(202,r(0,0,340,202,'#F6F5FB')+tx(170,20,'25 élèves votent : 1 carré = 1 voix',12.5)
    +[['🌱','Potager',14,'#4F8A45'],['🐸','Mare',8,'#4C7FB0'],['','Blanc',3,'#fff']].map(([e,s,n,c],i)=>{const y=34+i*44;return (e?emoji(16,y+22,e,20):r(8,y+6,16,14,'#fff',S))+tx(32,y+20,s,12,N,'start')+range(n,k=>r(vx(k),y+2,13,26,c,S))+tx(vx(n)+6,y+20,n,15,R);}).join('')
    +tx(170,172,'14 + 8 + 3 = 25',14)+tx(170,192,'Le plus de voix : le potager est choisi.',12.5,V),'Résultat du vote : potager 14 voix, mare 8 voix, 3 votes blancs');

  const urne=(x,y)=>r(x,y-32,40,32,'#DDEFFA','stroke="#4A4036" stroke-width="2"')+[[6,8],[16,12],[24,6],[12,18]].map(([a,b])=>r(x+a,y-b-3,12,7,'#C9B27A','stroke="#7A6A3A"')).join('')+r(x-2,y-37,44,6,'#8B95A3',S)+r(x+13,y-36,14,3,'#222');
  const table=(x,y,w)=>r(x,y-22,w,5,'#9A6B3F',S)+`<path d="M${x+5} ${y-17}V${y}M${x+w-5} ${y-17}V${y}" stroke="#4A4036" stroke-width="3"/>`;
  const moi=(x,y,o)=>el(0,x,y,{k:1.1,...o});
  const sc=(x,y,w=108)=>r(x,y,w,112,'#F3F6EA','rx="9"')+r(x,y+98,w,14,'#DCD3BF','rx="5"');
  const vote=svg(290,sc(2,2)+sc(116,2)+sc(230,2)+sc(2,150)+sc(116,150,222)
    +enf(26,108,{...E[1],d:[16,-30]})+r(52,40,46,34,'#fff',S)+emoji(64,64,'🌱',16)+tr('M76 50H92M76 57H92M76 64H88','#8B8376',2.5)+moi(84,110)
    +r(134,34,72,74,'#E8E4DA',S)+tr('M130 34H210','#4A4036',4)+r(144,62,52,46,'#CFC7B5')+moi(170,110)+p('M134 36H152Q146 76 152 100H134ZM206 36H188Q194 76 188 100H206Z','#5E7FB0',S)
    +urne(284,94)+r(280,94,48,14,'#9A6B3F',S)+moi(254,110,{d:[22,-44]})+r(278,52,15,10,'#C9B27A','transform="rotate(20 285 57)" stroke="#4A4036" stroke-width="1.2"')
    +table(44,256,54)+r(52,226,28,8,'#fff',S)+moi(30,258,{d:[18,-25]})+tr('M50 228l8 2',B,3)
    +table(132,256,186)+[[150,0],[168,1],[186,2]].map(([x])=>r(x,226,13,8,'#fff',S)).join('')+r(262,224,40,10,'#fff',S)+[160,205,250,295].map((x,i)=>coupe(x-22,180,44,53,el(i+1,x,250,{k:1.1}))).join('')+range(4,i=>r(150+i*18,227,13,7,'#fff',S))
    +num(1,14,14)+num(2,128,14)+num(3,242,14)+num(4,14,162)+num(5,128,162)
    +tx(56,130,'la campagne')+tx(170,130,'l’isoloir')+tx(284,130,'l’urne')+tx(56,278,'signer la liste')+tx(227,278,'le dépouillement'),'Cinq étapes : campagne, isoloir, urne, signature, dépouillement');

  // ═══ 9. Images ═══
  const salle=(x,y,w,h)=>r(x,y,w,h,'#FBE9C8')+r(x,y+h*.7,w,h*.3,'#D9B27C');
  const fete=(x,y)=>salle(x,y,148,104)+tr(`M${x} ${y+12}Q${x+37} ${y+28} ${x+74} ${y+12}T${x+148} ${y+12}`,'#8B6A48',1.3)+range(7,i=>p(`M${x+10+i*20} ${y+(i%4===1||i%4===0?17:14)}h9l-4.500 9Z`,['#C5352B','#F2C230','#4C7FB0'][i%3]))+r(x+98,y+60,40,5,'#9A6B3F',S)+tr(`M${x+103} ${y+65}V${y+84}M${x+133} ${y+65}V${y+84}`,'#4A4036',2)+[0,1,2].map(i=>el(i,x+26+i*15,y+88,{k:.52,h:'joie'})).join('');
  const cadrage=svg(198,r(0,0,340,198,'#F6F5FB')+tx(83,18,'Photo 1 : de près',12.5,B)+tx(257,18,'Photo 2 : de loin',12.5,'#8A5A00')
    +coupe(9,28,148,104,salle(9,28,148,104)+[0,1,2].map(i=>el(i,38+i*45,170,{k:2.25,h:'joie'})).join(''))+r(9,28,148,104,'none',`stroke="${B}" stroke-width="4"`)
    +coupe(183,28,148,104,fete(183,28))+r(183,28,148,104,'none','stroke="#8A5A00" stroke-width="4"')+r(197,84,54,38,'none',`stroke="${B}" stroke-width="2.5" stroke-dasharray="5 3"`)
    +lig(83,152,['« La fête est pleine','de monde ! »'],11.5)+lig(257,152,['« La salle est','presque vide. »'],11.5)+tx(170,190,'La même fête, le même moment',12.5,R),'La même fête photographiée de près, puis de loin');

  const pluie=(x,y)=>coupe(x,y,148,96,r(x,y,148,96,'#BCC8D4')+r(x,y+70,148,26,'#8B95A3')+range(18,i=>tr(`M${x+8+(i%6)*25+(Math.floor(i/6)%2)*10} ${y+8+Math.floor(i/6)*24}l-4 11`,'#3F7FB5',1.8))+[[44,84],[112,88]].map(([a,b])=>`<ellipse cx="${x+a}" cy="${y+b}" rx="22" ry="4" fill="#CFE6F4"/>`).join('')+`<g transform="rotate(8 ${x+74} ${y+86})">${enf(x+74,y+86,{c:'#F2C230',k:1.3,h:'neutre',g:[-17,-30],d:[17,-22]})}</g>`)+r(x,y,148,96,'none',S);
  const legendes=svg(182,r(0,0,340,182,'#F6F5FB')+tx(170,18,'Une seule photo, deux légendes',12.5)+pluie(10,28)+pluie(182,28)
    +bte(10,128,148,['A. « Il s’amuse','dans les flaques. »'],jaune,'#B98A3E')+bte(182,128,148,['B. « Il est en retard','à l’école. »'],bleu,B),'Deux fois la même photo d’un enfant sous la pluie, avec deux légendes différentes');

  const emet=svg(142,r(0,0,340,142,bleu)+enf(44,98,{c:'#4A5568',k:1.35,long:1,d:[9,-30],g:[-9,-30]})+r(33,52,22,14,'#2B2B3A','rx="2"')+rond(44,59,5,'#9CCBEA','stroke="#fff"')
    +r(138,38,64,50,'#fff',S)+r(143,43,54,34,'#9CCBEA')+p('M143 77L160 55L172 69L180 61L197 77Z','#4F8A45')+rond(187,51,4,'#F2C230')
    +fleche(78,64,130,64,R,0,3)+fleche(210,64,262,64,R,0,3)+el(6,292,98,{k:1.35})
    +tx(44,116,'ÉMETTEUR',12,R)+tx(44,131,'la photographe',11)+tx(170,116,'MESSAGE',12)+tx(170,131,'l’image',11)+tx(292,116,'RÉCEPTEUR',12,B)+tx(292,131,'toi',11),'Une photographe envoie une image à un récepteur : toi');

  // ═══ 10. République ═══
  const quatre=(x,y,c,ti,l,ct,d)=>r(x,y,166,130,c)+tx(x+83,y+18,ti,12.5,ct)+d+lig(x+83,y+110,l,11);
  const manque=svg(270,
    quatre(0,0,rose,'Sans égalité',['Les plus forts','prennent tout.'],R,r(8,28,104,66,'#CFE3B4',S)+enf(34,90,{...E[0],k:1.2})+enf(86,90,{...E[2],k:1.2})+ballon(60,82,7)+el(5,130,90,{k:.8,h:'triste'})+el(3,150,90,{k:.8,h:'triste'}))
    +quatre(174,0,rose,'Sans liberté',['Tous obligés de jouer','au même jeu.'],R,[0,1,2,3].map(i=>el(i,198+i*38,90,{k:.95,h:i===1?'joie':'triste'})+ballon(214+i*38,86,6)).join(''))
    +quatre(0,138,rose,'Sans fraternité',['Un enfant reste seul,','personne ne l’aide.'],R,el(4,28,228,{h:'triste'})+[90,116,142].map((x,i)=>el(i,x,228)).join('')+tr('M58 176V228','#8B8376',1.8,'stroke-dasharray="4 4"'))
    +quatre(174,138,vert,'Avec les trois',['Chacun choisit son jeu','et on invite l’enfant seul.'],V,el(4,204,228,{h:'joie',d:[17,-24]})+el(1,238,228,{h:'joie',g:[-17,-24]})+el(0,284,228)+ballon(302,222,6)+el(2,320,228)),'Quatre scènes de cour : sans égalité, sans liberté, sans fraternité, puis avec les trois');

  const marianne=(x,y)=>p(`M${x-26} ${y}Q${x-24} ${y-20} ${x-8} ${y-22}V${y-32}H${x+8}V${y-22}Q${x+24} ${y-20} ${x+26} ${y}Z`,'#F2EFE8',S)+p(`M${x-15} ${y-44}Q${x-22} ${y-28} ${x-15} ${y-20}L${x-8} ${y-28}ZM${x+15} ${y-44}Q${x+22} ${y-28} ${x+15} ${y-20}L${x+8} ${y-28}Z`,'#D8D2C4',S)+`<ellipse cx="${x}" cy="${y-42}" rx="13" ry="15" fill="#F2EFE8" stroke="#4A4036" stroke-width="1.5"/>`
    +p(`M${x-15} ${y-46}Q${x-16} ${y-70} ${x+4} ${y-72}Q${x+24} ${y-72} ${x+20} ${y-58}Q${x+14} ${y-62} ${x+15} ${y-46}Q${x} ${y-54} ${x-15} ${y-46}Z`,'#C5352B',S)+rond(x-14,y-43,4.5,'#2F5D8C')+rond(x-14,y-43,3,'#fff')+rond(x-14,y-43,1.5,R)+tr(`M${x-7} ${y-43}h4M${x+3} ${y-43}h4M${x} ${y-41}v5M${x-4} ${y-33}q4 2 8 0`,'#4A4036',1.3);
  const symboles=svg(232,[[0,0,bleu],[174,0,'#F1EDE2'],[0,118,jaune],[174,118,'#26304F']].map(([x,y,c])=>r(x,y,166,114,c)).join('')
    +tr('M44 16V92','#6D7688',4)+r(46,18,26,50,'#2F4FA0',S)+r(72,18,26,50,'#fff',S)+r(98,18,26,50,'#D43A35',S)+tx(83,106,'le drapeau',12.5)
    +marianne(257,88)+tx(257,106,'Marianne',12.5)
    +r(38,134,90,62,'#fff',S)+range(2,j=>range(5,i=>tr(`M46 ${146+j*25+i*4}H120`,'#8B8376',.8)))+[[56,160],[70,156],[84,152],[100,158],[58,184],[74,180],[92,186],[108,178]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="3.500" ry="2.600" fill="${N}"/>`+tr(`M${x+3} ${y}V${y-13}`,N,1.4)).join('')+tx(83,212,'La Marseillaise',12.5)+tx(83,225,'l’hymne national',10.5)
    +[[214,158,'#F7CF55'],[262,146,'#fff'],[304,164,'#FF8A7A']].map(([x,y,c])=>range(10,i=>{const a=i*Math.PI/5;return tr(`M${(x+6*Math.cos(a)).toFixed(1)} ${(y+6*Math.sin(a)).toFixed(1)}L${(x+17*Math.cos(a)).toFixed(1)} ${(y+17*Math.sin(a)).toFixed(1)}`,c,2);})).join('')+tx(257,205,'14 juillet',13,'#fff')+tx(257,221,'la fête nationale',11,'#fff'),'Quatre symboles : drapeau, Marianne, La Marseillaise, 14 juillet');

  // ═══ 11. Président ═══
  const C4=[['A',34,'#4C7FB0',{}],['B',28,'#D99A2B',{long:1,pe:PX,ch:CN}],['C',22,'#8A5BA0',{pe:PM,ch:CN}],['D',16,'#6FA287',{long:1,ch:CG}]];
  const bar=(x0,y0,l,w,pas)=>l.map(([s,n,c,o],i)=>{const x=x0+i*pas,h=n*1.35;return r(x-w/2,y0-h,w,h,c,S)+tx(x,y0-h+15,n,13,'#fff')+`<g transform="translate(${x} ${y0-h}) scale(.8)">${enf(0,0,{c,...o})}</g>`+tx(x,y0+15,s,13);}).join('');
  const tours=svg(206,r(0,0,196,206,jaune)+r(204,0,136,206,vert)+tx(98,20,'Premier tour',13,'#8A5A00')+tx(272,20,'Second tour',13,V)
    +tr('M8 92.5H190',R,2,'stroke-dasharray="6 4"')+tx(150,87,'la moitié : 50',10.5,R)+tr('M210 92.5H334',R,2,'stroke-dasharray="6 4"')
    +bar(30,160,C4,32,45)+bar(246,160,[['A',46,'#4C7FB0',{h:'neutre'}],['B',54,'#D99A2B',{long:1,pe:PX,ch:CN,h:'joie'}]],38,54)+tr('M10 160H188M214 160H332','#4A4036',2)
    +fleche(186,120,214,120,N,0,3)+tx(98,195,'personne n’a plus de 50',11.5)+tx(272,195,'B est élue !',13,V),'Premier tour : quatre candidats, aucun n’a plus de la moitié. Second tour : deux candidats, B est élue');

  // ═══ 12. Maire ═══
  const echarpe=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-6 -26L7 -11" stroke="#2F4FA0" stroke-width="2.2"/><path d="M-4.500 -27L8 -12.500" stroke="#fff" stroke-width="2"/><path d="M-3 -28L8.500 -14.500" stroke="#D43A35" stroke-width="2.200"/></g>`;
  const elu=svg(222,r(0,0,340,222,'#F6F5FB')+r(4,8,100,206,bleu,'rx="10"')+r(128,8,100,206,jaune,'rx="10"')+r(252,8,84,206,vert,'rx="10"')
    +[0,1,2,3,4,5,6,0,1].map((e,i)=>enf(24+(i%3)*30,64+Math.floor(i/3)*44,{...E[e],k:.85})).join('')
    +[[152,76,0],[178,76,1],[204,76,3],[152,132,5],[178,132,4],[204,132,6]].map(([x,y,e])=>enf(x,y,{...E[e],c:['#3A4A68','#7A3B4A','#4A5A4A'][e%3],k:1})).join('')
    +enf(294,122,{...E[3],c:'#3A4A68',k:1.5})+echarpe(294,122,1.5)
    +fleche(100,100,134,100,R,0,3.5)+fleche(224,100,262,100,R,0,3.5)
    +num(1,116,76)+num(2,240,76)
    +lig(54,174,['Les électeurs','de la commune'],11.5)+lig(178,174,['Les conseillers','municipaux'],11.5)+lig(294,174,['Le maire ou','la maire'],11.5)
    +tx(54,206,'votent',12,B)+tx(178,206,'votent',12,'#8A5A00')+tx(294,206,'6 ans',12,V),'Les électeurs élisent les conseillers municipaux, qui élisent le maire');

  const commune=svg(238,r(0,0,340,238,'#DCEBC8')+r(0,0,340,26,'#DDEFFA')+mairie(132,88)+ecole(18,92)+r(62,40,26,5,'#F2C230','transform="rotate(27 75 42)"')+tr('M92 92L74 46M100 92L82 46M94 82h7M91 72h7M87 62h7','#8B6A48',2)
    +r(232,48,100,44,'#8DC06E',S)+r(238,54,88,32,'none','stroke="#fff" stroke-width="1.5"')+tr('M282 54V86','#fff',1.5)+ballon(296,70,5)
    +r(0,106,340,46,'#9AA0AA')+tr('M6 122H334','#fff',2,'stroke-dasharray="12 9"')+r(0,136,340,16,'#C7746A')+emoji(286,152,'🚲',20)
    +r(40,94,40,24,'#4F8A45',S)+p('M81 100H94L100 109V118H81Z','#F2C14E',S)+rond(52,119,5,'#333')+rond(90,119,5,'#333')+r(28,98,9,18,'#F2C230',S)
    +`<g transform="translate(40 196) scale(1.5)">${arbre(0,0)}</g><g transform="translate(78 204) scale(1.5)">${arbre(0,0)}</g>`+r(104,204,40,5,'#9A6B3F',S)+tr('M110 209v8M138 209v8','#4A4036',2.5)
    +enf(192,222,{c:'#3A4A68',k:1.15})+echarpe(192,222,1.15)+enf(234,222,{c:'#C77B30',k:1.1,long:1,ch:CN,pe:PX})+enf(266,222,{c:'#4C6A92',k:1.1})+tx(234,166,'mariage',11.5,R)+coeur(250,180)
    +num(1,18,44)+num(2,262,70)+num(3,118,108)+num(4,314,144)+num(5,20,180)+num(6,168,182),'Une commune : école, stade, déchets, piste cyclable, parc, mariage');

  return {
    'bien-commun-ce2':[
      {id:'emc-ce2-cour',titre:'À qui est la cour ?',avant:'Quatre grands sujets',svg:cour},
      {id:'emc-ce2-papier',titre:'Et si tout le monde faisait pareil ?',avant:'Le piège',svg:papierS,note:'Exemple pour une classe de 25 élèves.'}],
    'regles-ce2':[
      {id:'emc-ce2-regle',titre:'Une règle pour s’entendre',avant:'Des droits et des devoirs',svg:avantReg},
      {id:'emc-ce2-droits-devoirs',titre:'Chaque droit va avec un devoir',avant:'Être responsable',svg:paires},
      {id:'emc-ce2-reparer',titre:'Être responsable, c’est réparer',avant:'Le piège',svg:reparer,legende:['Je fais une erreur.','Je reconnais ce que j’ai fait.','Je répare, et je ferai attention la prochaine fois.']}],
    'respect-ce2':[
      {id:'emc-ce2-collecte',titre:'Le voyage d’une collecte',avant:'Tous différents, tous égaux',svg:collecte},
      {id:'emc-ce2-laicite',titre:'Libres et égaux à l’école',avant:'Dire non au harcèlement',svg:laic},
      {id:'emc-ce2-harcelement',titre:'Ne pas rester seul',avant:'Le piège',svg:harcel,note:'Ces numéros sont gratuits.'}],
    'accord-ce2':[
      {id:'emc-ce2-reponses',titre:'Seul un vrai oui veut dire oui',avant:'On peut changer d',svg:reponses,note:'Si l’autre se tait, recule ou baisse la tête, ce n’est pas un oui non plus.'},
      {id:'emc-ce2-stop',titre:'On a le droit de changer d’avis',avant:'Des situations à l',svg:avis}],
    'services-publics-ce2':[
      {id:'emc-ce2-impots',titre:'Qui paie les services publics ?',avant:'L\'école sert l',svg:impots},
      {id:'emc-ce2-inondation',titre:'La rivière déborde : qui fait quoi ?',avant:'Le piège',svg:inond,legende:['Les pompiers mettent les habitants à l’abri.','La police ferme la route.','La mairie ouvre un gymnase.','Des bénévoles apportent des couvertures.']}],
    'environnement-ce2':[
      {id:'emc-ce2-ressources',titre:'Deux sortes de ressources',avant:'La biodiversité',svg:ress},
      {id:'emc-ce2-ecogestes',titre:'Trouve les cinq écogestes',avant:'Réduire, réutiliser, recycler',svg:eco,legende:['Fermer le robinet en se brossant les dents','Éteindre la lumière en sortant','Écrire des deux côtés de la feuille','Finir son assiette','Rouler à vélo pour les petits trajets']},
      {id:'emc-ce2-trois-r',titre:'Réduire, réutiliser, recycler',avant:'Agir ensemble',svg:troisR,note:'Le meilleur déchet est celui que l’on ne produit pas.'}],
    'securite-ce2':[
      {id:'emc-ce2-traverser',titre:'Avant de traverser',avant:'Porter secours',svg:traverser,note:'J’attends le bonhomme vert, je vérifie que les voitures s’arrêtent, puis je traverse sans courir.',legende:['Je regarde à gauche.','Je regarde à droite.','Je regarde encore à gauche.']},
      {id:'emc-ce2-panneaux',titre:'La forme des panneaux parle',avant:'Porter secours',svg:panneaux},
      {id:'emc-ce2-alerte',titre:'Donner l’alerte',avant:'Le piège',svg:alerte,note:'Le 114 est pour les personnes sourdes ou qui ne peuvent pas parler.'}],
    'citoyen-ce2':[
      {id:'emc-ce2-majorite',titre:'Compter les voix',avant:'Élire un délégué',svg:resultat},
      {id:'emc-ce2-vote',titre:'Les étapes d’un vote',avant:'Le piège',svg:vote,legende:['Les candidats présentent leurs idées.','Seul dans l’isoloir, je choisis : le vote est secret.','Je mets l’enveloppe dans l’urne.','Je signe la liste.','On compte les voix devant tous.']}],
    'images-ce2':[
      {id:'emc-ce2-emetteur',titre:'Qui parle à qui ?',avant:'Une image est un point de vue',svg:emet},
      {id:'emc-ce2-cadrage',titre:'De près ou de loin ?',avant:'Le texte change le sens',svg:cadrage,note:'Le cadre bleu en pointillés montre ce que l’on voit sur la photo 1. Les deux photos sont vraies.'},
      {id:'emc-ce2-legende',titre:'La légende change tout',avant:'Méthode pour lire une image',svg:legendes}],
    'republique-ce2':[
      {id:'emc-ce2-trois-mots',titre:'S’il manque un mot…',avant:'Les symboles de la République',svg:manque},
      {id:'emc-ce2-symboles',titre:'Quatre symboles de la République',avant:'Le piège',svg:symboles}],
    'president-ce2':[
      {id:'emc-ce2-deux-tours',titre:'Une élection en deux tours',avant:'Que fait le président',svg:tours,note:'Exemple inventé, sur 100 voix. Premier tour : 34 + 28 + 22 + 16 = 100. Second tour : 46 + 54 = 100.'},
      {id:'emc-ce2-roles-president',titre:'Que fait le président ?',avant:'Comparer avec la classe',svg:cases([['🌍','Il représente','la France dans le monde','#E3EEF8'],['🎖️','Il est le chef','des armées','#FFF3D1'],['🤝','Il nomme','le Premier ministre','#E6F2E1'],['📜','Il veille','au respect de la Constitution','#EEEAF7']],2),note:'Il ne vote pas les lois : c’est le rôle du Parlement.'}],
    'maire-ce2':[
      {id:'emc-ce2-election-maire',titre:'Une élection en deux étapes',avant:'Le maire a deux rôles',svg:elu},
      {id:'emc-ce2-commune',titre:'Ce que fait la commune',avant:'Interroger un élu',svg:commune,legende:['Réparer le toit de l’école','Entretenir le stade','Organiser le ramassage des déchets','Créer une piste cyclable','Planter des arbres et entretenir les parcs','Célébrer les mariages'],note:'Quand il célèbre un mariage, le maire représente l’État.'}],
  };
})();
