// Illustrations des cours d'EMC CM2 : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['emc']=(function(){
  const {svg,r,p,num,S,arbre,maison,fleche,emoji}=ILLU;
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
  const et=(x,y,s,f='#fff',c)=>ILLU.etiq(x,y,s,Math.round(s.length*6.3+10),f,c);
  const lg=(d,c,e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rd=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const cadre=(x,y,w,h,f,c)=>r(x,y,w,h,f,`rx="9" stroke="${c}" stroke-width="1.5"`);
  const coeur=(x,y)=>p(`M${x} ${y+7}C${x-14} ${y-3} ${x-8} ${y-12} ${x} ${y-5}C${x+8} ${y-12} ${x+14} ${y-3} ${x} ${y+7}Z`,'#D4455A',S);
  const drapeau=(x,y,w,h)=>r(x,y,w/3,h,'#2A4B9B')+r(x+w/3,y,w/3,h,'#fff')+r(x+2*w/3,y,w/3,h,'#D2322D')+r(x,y,w,h,'none',S);
  const etoile=(x,y,a,c='#F7D117')=>p('M'+[...Array(10)].map((_,i)=>{const g=i*Math.PI/5-Math.PI/2,q=i%2?a*.382:a;return `${(x+q*Math.cos(g)).toFixed(2)} ${(y+q*Math.sin(g)).toFixed(2)}`;}).join('L')+'Z',c);
  const drapUE=(x,y,w,h)=>r(x,y,w,h,'#1F3F94',S)+[...Array(12)].map((_,i)=>etoile(x+w/2+h/3*Math.sin(i*Math.PI/6),y+h/2-h/3*Math.cos(i*Math.PI/6),h/18)).join('');
  const urne=(x,y)=>r(x,y-30,38,30,'#DDEFFA','stroke="#4A4036" stroke-width="2"')+[[6,8],[16,12],[22,6]].map(([a,b])=>r(x+a,y-b-3,12,7,'#C9B27A','stroke="#7A6A3A"')).join('')+r(x-2,y-35,42,6,'#8B95A3',S)+r(x+12,y-34,14,3,'#222');
  const mairie=(x,y,w=64,f='#9A5A48')=>r(x,y-34,w,34,'#F5EFDF',S)+p(`M${x-4} ${y-34}L${x+w/2} ${y-52}L${x+w+4} ${y-34}Z`,f,S)+r(x+w/2-6,y-16,12,16,'#6B4A2B',S)+[8,w-18].map(d=>r(x+d,y-25,10,12,'#9CCBEA',S)).join('')+lg(`M${x+w/2} ${y-51}V${y-66}`,'#4A4036',1.5)+drapeau(x+w/2,y-67,14,9);
  const temple=(x,y,w,f)=>p(`M${x-4} ${y-38}L${x+w/2} ${y-54}L${x+w+4} ${y-38}Z`,f,S)+r(x,y-38,w,38,'#F5EFDF',S)+[.14,.38,.62,.86].map(q=>r(x+w*q-3,y-36,6,32,'#D8CFBC','stroke="#8B8376"')).join('')+r(x-4,y-5,w+8,6,'#CFC7B5',S);
  const loi=(x,y,w=44,h=54)=>r(x,y,w,h,'#F7E9C4',S)+tx(x+w/2,y+17,'LOI',12.5,R)+`<path d="M${x+7} ${y+26}H${x+w-7}M${x+7} ${y+34}H${x+w-7}M${x+7} ${y+42}H${x+w-7}" stroke="#8B7A52" stroke-width="2.5"/>`;
  const PE=[{c:'#C5352B'},{c:'#D9A441',long:1,pe:PX,ch:CN},{c:'#4C6A92',ch:CG},{c:'#6FA287',long:1,pe:PM,ch:CN},{c:'#8A5BA0',ch:CB},{c:'#C77B30',pe:PM,ch:CN},{c:'#2F3E5C',long:1}];
  const groupe=(x,y,n,k=.72,e=19,d=0)=>Array.from({length:n},(_,i)=>enf(x+i*e,y,{...PE[(i+d)%7],k})).join('');
  const livre=(x,y)=>p(`M${x} ${y}q-13 -6 -26 0v24q13 -6 26 0q13 -6 26 0v-24q-13 -6 -26 0Z`,'#fff',S)+lg(`M${x} ${y}v24`,'#4A4036',1);

  // ═══ 1. Nationalité et citoyenneté ═══
  const an=a=>20+a*3.75;
  const vie=svg(190,r(0,0,340,190,'#F6F5FB')+enf(an(2)+2,70,{c:'#D9A441',k:.62,ch:CB})+enf(an(10)+4,70,{c:'#C5352B',k:.95,long:1})+enf(an(40),70,{c:'#4C6A92',k:1.25,pe:PM,ch:CN})+enf(an(78),70,{c:'#8C6B3F',k:1.2,ch:CG})
    +[[2,'2 ans'],[11,'10 ans'],[40,'40 ans'],[79,'80 ans']].map(([a,s])=>tx(an(a)+(a===2?-1:a===11?6:0),86,s,11)).join('')
    +r(an(0),96,300,24,B,'rx="5"')+tx(an(49),113,'la nationalité : toute la vie',12.5,'#fff')+r(an(18),134,an(80)-an(18),24,V,'rx="5"')+tx(an(49),151,'le droit de voter et d’être élu',12.5,'#fff')
    +lg(`M${an(18)} 92V166`,R,2.5,'stroke-dasharray="5 4"')+tx(an(18),180,'18 ans',13,R),'La nationalité dure toute la vie, le droit de vote commence à dix-huit ans');

  const carteF=(x,y)=>p(`M${x+14} ${y}L${x+28} ${y+7}V${y+21}L${x+14} ${y+28}L${x} ${y+21}V${y+7}Z`,'#DDEBF8','stroke="#2F5D8C" stroke-width="2"')+drapeau(x+6,y+9,16,10);
  const routes=svg(252,[[0,bleu],[84,vert],[168,jaune]].map(([y,c])=>r(0,y,340,80,c)).join('')+num(1,16,18)+num(2,16,102)+num(3,16,186)
    +enf(48,70,{c:'#4C6A92',k:1.1})+drapeau(38,8,18,11)+enf(82,70,{c:'#C77B30',k:1.1,long:1,pe:PM,ch:CN})+fleche(102,48,124,48,N,0,2.5)+enf(144,70,{c:'#D9A441',k:.62,ch:CN})
    +lig(250,24,['Un parent est français :'],11.5,B)+lig(250,42,['l’enfant est français','dès sa naissance,','même né à l’étranger.'],11)
    +enf(48,154,{c:'#8A5BA0',k:.95})+`<g transform="translate(37 86) scale(.75)">${carteF(0,0)}</g>`+enf(82,154,{c:'#6FA287',k:.95,long:1,ch:CN})+fleche(102,132,124,132,N,0,2.5)+enf(144,154,{c:'#C5352B',k:.62})+carteF(130,92)
    +lig(250,108,['Né en France, et un parent'],11,V)+lig(250,121,['né en France aussi :'],11,V)+lig(250,138,['français dès','sa naissance.'],11)
    +enf(46,238,{c:'#C5352B',k:.62,ch:CN,pe:PM})+carteF(32,176)+fleche(66,222,122,222,N,0,2.5)+tx(92,212,'18 ans',11.5,R)+enf(144,238,{c:'#C5352B',k:1.15,ch:CN,pe:PM})
    +lig(250,190,['Né en France, parents'],11,'#8A5A00')+lig(250,203,['étrangers nés à l’étranger :'],11,'#8A5A00')+lig(250,220,['français à 18 ans,','sous conditions.'],11),'Trois situations pour être ou devenir français');

  const espagnole=svg(166,r(0,0,340,166,'#F6F5FB')+enf(44,140,{c:'#C77B30',k:1.75,long:1,ch:CN})+lig(56,20,['Espagnole, adulte,','elle vit en France.'],11)
    +[['municipales',138,1],['européennes',216,1],['présidentielle',294,0]].map(([s,x,ok])=>urne(x-19,106)+(ok?oui(x,48,1.3):non(x,48,1.3))+tx(x,126,s,11)).join('')+tx(177,150,'elle peut voter',12,V)+tx(294,150,'non',12,R)+lg('M102 134H252','#2F6B3A',2),'Une Espagnole qui vit en France vote aux municipales et aux européennes, pas à la présidentielle');

  // ═══ 2. Devoirs ═══
  const miroir=svg(214,[[0,bleu],[72,jaune],[144,vert]].map(([y,c])=>r(0,y,340,68,c)).join('')
    +[['être respecté','respecter','les autres',0],['parler','écouter','les autres',72],['profiter du parc','le garder','propre',144]].map(([a,b,c,y],i)=>cadre(8,y+10,112,48,'#fff',B)+tx(64,y+28,'J’ai le droit de',10.5,B)+tx(64,y+45,a,12)+cadre(220,y+10,112,48,'#fff',R)+tx(276,y+25,'J’ai le devoir de',10.5,R)+lig(276,y+39,[b,c],11.5)
      +fleche(150,y+12,124,y+22,'#8B8376',0,2)+fleche(190,y+12,216,y+22,'#8B8376',0,2)+enf(158,y+64,{...PE[i],k:.95})+(i===2?poubelle(190,y+64):enf(184,y+64,{...PE[i+3],k:.95}))).join(''),'À chaque droit correspond un devoir : être respecté et respecter, parler et écouter, profiter du parc et le garder propre');

  const pc=(x,y,a=5)=>rd(x,y,a,'#F2C230','stroke="#8A6A10" stroke-width="1.3"');
  const impots=svg(232,r(0,0,340,232,'#F3F6EA')+[[34,{c:'#2F3E5C'},4],[34,{c:'#C77B30',long:1,pe:PM,ch:CN},2],[34,{c:'#6FA287',ch:CB},1]].map(([x,o,n],i)=>enf(x-10,66+i*56,{...o,k:.95})+[...Array(n)].map((_,j)=>pc(48+j*12,48+i*56)).join('')).join('')
    +fleche(100,52,122,84,B,0,2.5)+fleche(78,104,120,104,B,0,2.5)+fleche(64,160,122,126,B,0,2.5)
    +p('M126 86H194V134Q194 142 186 142H134Q126 142 126 134Z','#DDEBF8','stroke="#4A4036" stroke-width="2"')+[138,150,162,174,184].map((x,i)=>pc(x,84-(i%2)*5)).join('')+lig(160,108,['le budget','commun'],12)
    +[['🏫','écoles',34],['🏥','hôpitaux',84],['🚒','pompiers',134],['📚','bibliothèques',184]].map(([e,s,y])=>cadre(236,y-22,98,44,'#fff','#8B8376')+emoji(285,y+2,e,20)+tx(285,y+17,s,10.5)+fleche(198,114+(y-109)*.2,232,y,V,0,2.5)).join('')+lig(62,206,['Chacun paie','selon ses moyens.'],11,B)+tx(285,222,'Cela sert à tous.',11,V),'Des personnes versent leurs impôts selon leurs moyens ; l’argent commun paie écoles, hôpitaux, pompiers et bibliothèques');

  const moraux=svg(214,r(0,0,166,214,rose)+r(174,0,166,214,vert)+loi(8,8,34,40)+tx(102,22,'Écrit dans la loi',12,R)+tx(102,36,'devoir légal',11)+coeur(194,28)+tx(266,22,'Dans ma conscience',11.5,V)+tx(266,36,'devoir moral',11)
    +[['🚦','respecter','le Code de la route'],['💶','payer','ses impôts'],['✋','ne pas frapper,','ne pas voler']].map(([e,a,b],i)=>cadre(8,56+i*52,150,44,'#fff','#8B8376')+emoji(28,85+i*52,e,22)+lig(98,74+i*52,[a,b],11)).join('')
    +[['🗳️','voter quand','on est adulte'],['🙂','être poli,','attendre son tour'],['🤝','tenir sa parole,','aider']].map(([e,a,b],i)=>cadre(182,56+i*52,150,44,'#fff','#8B8376')+emoji(202,85+i*52,e,22)+lig(272,74+i*52,[a,b],11)).join(''),'Devoirs écrits dans la loi à gauche, devoirs moraux à droite');

  // ═══ 3. Vote et loi ═══
  const table=(x,y,w)=>r(x,y-22,w,5,'#9A6B3F',S)+`<path d="M${x+5} ${y-17}V${y}M${x+w-5} ${y-17}V${y}" stroke="#4A4036" stroke-width="3"/>`;
  const el={c:'#2F7D6B',k:1.05,long:1};
  const bureau=svg(252,r(0,0,340,122,'#F3F6EA')+r(0,128,340,124,'#F3F6EA')+[104,232].map((y,i)=>r(0,y,340,i?20:18,'#DCD3BF')).join('')
    +num(1,14,16)+table(50,112,44)+enf(84,112,{c:'#4A5568',ch:CG,k:.95})+table(56,114,48)+enf(26,114,{...el,d:[20,-26]})+r(44,80,16,11,'#CFE6F4',S)+rd(49,85,2.5,'#C68E63')+tx(72,20,'pièce d’identité',11)
    +fleche(112,70,130,70,R)+num(2,138,16)+table(160,114,62)+[166,182].map(x=>r(x,86,12,7,'#fff',S)).join('')+r(199,84,15,9,'#C9B27A',S)+enf(146,114,{...el,d:[17,-27]})+lig(192,20,['bulletins','et enveloppe'],11)
    +fleche(226,70,244,70,R)+num(3,254,16)+r(258,38,66,74,'#E8E4DA',S)+lg('M254 38H328','#4A4036',4)+enf(291,112,el)+p('M258 40H274Q270 76 274 100H258ZM324 40H308Q312 76 308 100H324Z','#5E7FB0',S)+tx(298,20,'l’isoloir',11)
    +fleche(291,116,291,138,R)+num(4,190,144)+urne(262,240)+enf(240,242,{...el,d:[24,-40]})+r(263,193,14,9,'#C9B27A','transform="rotate(20 270 197)" stroke="#4A4036" stroke-width="1.2"')+tx(238,150,'l’urne',11)
    +fleche(212,206,186,206,R)+num(5,14,144)+table(40,242,78)+r(50,212,34,8,'#fff',S)+lg('M100 212l-10 6',B,3)+enf(122,242,{...el,g:[-20,-30]})+tx(72,150,'je signe la liste',11),'Les cinq étapes du vote : identité, bulletins, isoloir, urne, signature');

  const pouvoirs=svg(232,r(0,0,340,232,'#F6F5FB')+loi(148,78)+[[10,64,'#6A9CC4','Législatif',['le Parlement'],'vote la loi',B],[252,64,'#D9A441','Exécutif',['président et','gouvernement'],'la fait appliquer','#8A5A00']].map(([x,y,c,a,l,d,k])=>temple(x+4,y,70,c)+tx(x+39,y+18,a,13,k)+lig(x+39,y+33,l,10.5)).join('')
    +temple(135,210,70,'#C9776A')+tx(170,228,'Judiciaire : les juges',12,R)+fleche(92,58,144,96,B,0,3)+tx(112,122,'vote',12,B)+fleche(246,60,196,96,'#8A5A00',0,3)+tx(240,128,'fait appliquer',11.5,'#8A5A00')+fleche(170,154,170,135,R,0,3)
    +tx(256,178,'fait respecter',11.5,R)+tx(170,16,'Trois pouvoirs séparés',12.5),'Le législatif vote la loi, l’exécutif la fait appliquer, le judiciaire la fait respecter');

  const pas=(n,x,y,w,a,l,f)=>cadre(x,y,w,l.length*13+28,f,'#8B8376')+num(n,x+15,y+16)+tx(x+w/2+10,y+20,a,12)+lig(x+w/2,y+36,l,10.5);
  const trajetLoi=svg(330,r(0,0,340,330,'#F3F6FB')+pas(1,6,6,328,'L’idée',[],jaune)+lig(88,54,['Le gouvernement dépose','un PROJET de loi.'],11,'#8A5A00')+lig(252,54,['Un député ou un sénateur dépose','une PROPOSITION de loi.'],10.5,B)
    +fleche(88,72,120,84,'#8A5A00',0,2.5)+fleche(252,72,220,84,B,0,2.5)+pas(2,60,86,220,'L’étude',['une commission examine le texte'],'#fff')
    +fleche(170,128,170,140,N,0,2.5)+r(6,142,328,96,lilas,'rx="9" stroke="#5B3E8C" stroke-width="1.5"')+num(3,22,158)+tx(84,158,'débat et vote',12)+temple(40,219,64,'#6A9CC4')+temple(236,219,64,'#C9776A')+lig(72,234,['Assemblée nationale'],10.5)+tx(268,234,'Sénat',10.5)
    +num(4,214,158)+tx(262,158,'l’accord',12)+fleche(118,186,222,186,'#5B3E8C',0,2.5)+fleche(222,206,118,206,'#5B3E8C',0,2.5)+tx(170,180,'la navette',11.5,'#5B3E8C')+r(163,189,15,14,'#F7E9C4',S)
    +fleche(90,240,90,254,N,0,2.5)+pas(5,6,256,158,'Le contrôle',['Le Conseil constitutionnel','peut vérifier.'],'#fff')+fleche(167,283,177,283,N,0,2.5)+pas(6,180,256,154,'La promulgation',['Le président signe,','la loi est publiée.'],vert),'Le trajet d’une loi en six étapes, de l’idée à la promulgation');

  // ═══ 4. Élus ═══
  const elire=svg(290,[[0,bleu],[100,jaune],[198,vert]].map(([y,c])=>r(0,y,340,92,c)).join('')
    +groupe(22,66,6,.95,24)+tx(82,84,'les électeurs',11.5)+urne(214,62)+fleche(160,46,206,46,B,0,3)+tx(184,34,'votent',11,B)+lig(296,40,['tous les','6 ans'],11.5,R)
    +fleche(232,68,206,108,B,0,3)+mairie(8,178,70)+groupe(106,168,9,.85,23,2)+tx(198,186,'les conseillers municipaux',11.5)+tx(266,118,'élus par les habitants',10.5,B)
    +fleche(198,190,198,210,V,0,3)+tx(270,214,'choisissent parmi eux',10.5,V)+enf(198,272,{...PE[6],k:1.2})+lg('M191 244L206 258','#2F5D8C',3)+lg('M193 242L208 256','#fff',2)+lg('M195 240L210 254','#C5352B',3)+tx(198,286,'le maire',11.5)
    +groupe(262,268,3,.85,23,3)+tx(285,286,'les adjoints',11),'Les électeurs élisent les conseillers municipaux, qui élisent le maire et ses adjoints');

  const eu=m=>12+m*2.5;
  const budget=svg(196,r(0,0,340,196,'#FBFAFF')+tx(12,18,'Ce que la commune possède',12,V,'start')+r(eu(0),26,250,30,vert,`stroke="${V}" stroke-width="2"`)+tx(eu(50),46,'100 000 €',13.5,V)
    +tx(12,82,'Ce que coûtent les deux projets',12,N,'start')+r(eu(0),90,175,30,'#F0C987',S)+tx(eu(35),110,'toit : 70 000 €',12.5)+r(eu(70),90,125,30,'#9CC3E6',S)+tx(eu(95),110,'aire de jeux : 50 000 €',10.5)
    +lg(`M${eu(100)} 22V88M${eu(100)} 122V138`,R,2.5,'stroke-dasharray="5 4"')+lg(`M${eu(100)+2} 130H${eu(120)}`,R,3)+tx(286,148,'il manque',11,R)+tx(286,162,'20 000 €',12,R)
    +lig(122,148,['Le conseil débat, puis vote :','le toit d’abord, l’aire de jeux','l’année suivante.'],11.5),'Budget de 100 000 euros, projets de 70 000 et 50 000 euros : il manque 20 000 euros');

  // ═══ 5. Symboles ═══
  const cocarde=svg(146,r(0,0,340,146,'#F6F5FB')+r(8,30,52,34,'#2A4B9B',S)+r(8,64,52,34,'#D2322D',S)+lig(38,114,['bleu et rouge','de Paris'],11)+tx(72,70,'+',20)+r(84,42,44,44,'#fff',S)+lig(106,114,['blanc','du roi'],11)+fleche(134,64,152,64,N,0,2.5)
    +rd(184,64,27,'#D2322D',S)+rd(184,64,18,'#fff')+rd(184,64,9.5,'#2A4B9B')+lig(184,114,['la cocarde','de 1789'],11)+fleche(216,64,234,64,N,0,2.5)+lg('M244 26V100','#6B4A2B',4)+drapeau(246,30,86,56)+lig(286,114,['le drapeau : bleu','du côté du mât'],11)+tx(170,16,'D’où viennent les trois couleurs ?',12.5),'Le bleu et le rouge de Paris autour du blanc du roi donnent la cocarde, puis le drapeau');

  const rayon=(x,y)=>r(x,y,52,40,'#9A6B3F',S)+[0,1].map(j=>r(x+4,y+4+j*18,44,14,'#F7F2E4')+['#C5352B','#3F6FA8','#4F8A45','#D9A441','#8A5BA0'].map((c,i)=>r(x+6+i*8,y+6+j*18,6,12,c)).join('')).join('');
  const devise=svg(186,[[0,bleu,'Liberté',B],[115,jaune,'Égalité','#8A5A00'],[230,rose,'Fraternité',R]].map(([x,c,s,k])=>r(x,0,110,186,c)+tx(x+55,20,s,14,k)).join('')
    +rayon(50,44)+enf(32,134,{c:'#4C6A92',k:1.25,long:1,d:[16,-26]})+r(47,94,12,15,'#4F8A45',S)+lig(55,152,['Je choisis','mon livre.'],11)
    +[142,170,198].map((x,i)=>enf(x,134,{...PE[i+3],k:1,d:[9,-46]})+bulle(x,48+(i%2)*6,['…'],x,84)).join('')+lig(170,152,['Chaque élève a','droit à la parole.'],11)
    +enf(264,134,{c:'#D98A3A',k:1.2,h:'triste',d:[17,-24]})+rd(266,123,2.5,R)+enf(304,134,{c:'#4F8A45',k:1.2,long:1,g:[-17,-24],pe:PX,ch:CN})+coeur(285,62)+emoji(285,98,'🩹',13)+lig(285,152,['J’aide un camarade','blessé.'],11),'Liberté : choisir un livre ; égalité : chacun a la parole ; fraternité : aider un camarade blessé');

  const memoire=svg(204,r(0,0,340,204,'#DDE6EE')+r(0,136,340,68,'#CFE0BE')+arbre(18,128)+arbre(322,128)+r(140,120,60,18,'#B8B2A6',S)+r(148,44,44,78,'#D3CDC0',S)+p('M144 44L170 24L196 44Z','#B8B2A6',S)+lig(170,64,['À NOS','MORTS'],11)+lg('M155 88H185M155 96H185M155 104H185','#8B8376',2)+`<ellipse cx="170" cy="129" rx="18" ry="6" fill="#4F8A45"/>`+[158,166,174,182].map((x,i)=>rd(x,128+(i%2)*2,2.6,['#3F6FA8','#fff','#C5352B','#fff'][i])).join('')
    +lg('M218 140V28','#6B4A2B',3)+drapeau(220,30,42,28)+[40,68,96].map((x,i)=>enf(x,152,{...PE[i],k:1.15,h:'neutre'})).join('')+[278,304].map((x,i)=>enf(x,152,{...PE[i*2+2],k:1.25,h:'neutre'})).join('')+lig(170,172,['11 novembre : l’armistice de 1918 et tous les morts','pour la France.  8 mai : la victoire de 1945.'],11),'Des enfants et des adultes se recueillent devant un monument aux morts');

  // ═══ 6. Union européenne ═══
  const SIX=['Germany','Italy','Belgium','Netherlands','Luxembourg'],AUTRES=['Denmark','Ireland','Greece','Spain','Portugal','Austria','Finland','Sweden','Cyprus','Czechia','Estonia','Hungary','Latvia','Lithuania','Poland','Slovakia','Slovenia','Bulgaria','Romania','Croatia'];
  const bouts=MONDE.France.split('M').slice(1),HEXA='M'+bouts.slice(1).join('M');
  const ZU=[-14,70.5,38,34];
  const ue=ILLU.zone(ZU,{'#1F3F94':SIX,'#8DB0E0':AUTRES},pos=>{const [a,b]=ILLU.xy(ZU[0],ZU[1]),k=340/(ILLU.xy(ZU[2],0)[0]-a),hors=(s,x,y,l)=>et(pos(x,y)[0],pos(x,y)[1],s,'#fff','#5A5A66');
      return `<g transform="scale(${k.toFixed(3)}) translate(${-a} ${-b})">${p(HEXA,'#1F3F94','stroke="#fff" stroke-width=".1"')}</g>`+[['France',2.3,46.5],['Allemagne',10.2,51]].map(([s,x,y])=>tx(...pos(x,y),s,10.5,'#fff')).join('')+et(pos(12,0)[0],pos(0,39.8)[1],'Italie')
        +lg(`M${pos(5.3,52.3).join(' ')}L${pos(1,55.6).join(' ')}`,N,1)+et(pos(-.5,56.4)[0],pos(0,55.9)[1],'Pays-Bas')+lg(`M${pos(4.6,50.7).join(' ')}L${pos(-4,48.9).join(' ')}`,N,1)+et(pos(-8,48.6)[0],pos(0,48.5)[1],'Belgique')+lg(`M${pos(6.1,49.7).join(' ')}L${pos(18,47.2).join(' ')}`,N,1)+et(pos(21,46.8)[0],pos(0,46.7)[1],'Luxembourg')
        +hors('Norvège',9,61.5)+lg(`M${pos(-6.5,59.3).join(' ')}L${pos(-3.8,57.2).join(' ')}`,N,1)+hors('Royaume-Uni',-7.4,59.6)+rd(...pos(33.2,35.1),9,'none',`stroke="${N}" stroke-width="1.2" stroke-dasharray="3 2"`);},'Carte de l’Union européenne : les six pays fondateurs et les vingt-et-un autres membres')
    +`<div class="illu-cles"><span><i style="background:#1F3F94"></i>6 pays fondateurs</span><span><i style="background:#8DB0E0"></i>21 autres membres</span></div>`;

  const drapeaux=svg(198,r(0,0,340,198,'#DDEFFA')+r(0,176,340,22,'#CFE3B4')+r(40,110,150,68,'#F3DFC0',S)+p('M32 110L115 78L198 110Z','#9A5A48',S)+r(102,144,26,34,'#6B4A2B',S)+[54,78,140,164].map(x=>r(x,128,14,18,'#9CCBEA',S)).join('')+r(88,114,54,14,'#fff',S)+tx(115,125,'ÉCOLE',10.5)
    +lg('M84 108V34M146 108V34','#6B4A2B',3)+drapeau(40,34,42,28)+drapUE(148,34,42,28)
    +drapUE(222,20,108,72)+lig(276,110,['12 étoiles dorées','en cercle :','l’unité'],11.5,B)+tx(276,160,'12 : ce n’est pas',10.5)+tx(276,172,'le nombre de pays.',10.5),'Le drapeau européen et ses douze étoiles ; sur une école, il est à côté du drapeau français');

  const decide=svg(214,r(0,0,340,214,'#EEF3FB')+cadre(85,8,170,52,jaune,'#B98A3E')+lig(170,28,['la Commission européenne','PROPOSE une loi'],12)+fleche(130,62,92,82,N,0,3)+fleche(210,62,248,82,N,0,3)
    +[[8,'le Parlement européen',['élu tous les 5 ans'],0],[176,'le Conseil de l’UE',['les ministres des pays'],2]].map(([x,a,l,d])=>cadre(x,84,156,82,'#fff',B)+groupe(x+32,130,5,.75,23,d)+tx(x+78,146,a,11.5,B)+lig(x+78,160,l,10.5)).join('')
    +fleche(86,168,118,186,V,0,3)+fleche(254,168,222,186,V,0,3)+tx(170,182,'votent',11.5,V)+cadre(122,188,96,22,vert,V)+tx(170,203,'loi européenne',11,V),'La Commission propose, le Parlement et le Conseil votent la loi européenne');

  // ═══ 7. Droits fondamentaux ═══
  const fy=a=>20+(a-1789)*300/211;
  const frise=svg(188,r(0,0,340,188,'#F6F5FB')+r(10,98,322,10,'#D9D5E6','rx="5"')+[1800,1850,1900,1950].map(a=>lg(`M${fy(a)} 98V108`,'#8A8496',1.5)+(a===1950?'':tx(fy(a),121,a,10,'#6A6475'))).join('')
    +[[1789,62,20,['Droits de l’homme','et du citoyen'],60],[1948,150,20,['Déclaration','universelle'],196],[1989,0,20,['Droits','de l’enfant'],296],[1958,0,150,['Constitution','de la France'],196],[2000,0,150,['Charte de l’Union','européenne'],284]].map(([a,,y,l,x])=>rd(fy(a),103,5.5,R,'stroke="#fff" stroke-width="1.5"')+(y<100?lg(`M${fy(a)} 96L${x} 62`,R,1.5):lg(`M${fy(a)} 110L${x} 134`,R,1.5))+tx(x,y<100?y+4:150,a,14,R)+lig(x,y<100?y+20:165,l,11)).join(''),'Frise de 1789 à 2000 avec cinq grands textes');

  const familles=ILLU.cases([['🗣️','Droits civils et libertés','s’exprimer, croire ou non, circuler','#E3EEF8'],['🗳️','Droits politiques','voter et être élu','#FFF3D1'],['🏥','Droits économiques et sociaux','emploi, santé, enseignement gratuit','#FBE9E4'],['🌍','Droits nouveaux','un environnement équilibré','#E6F2E1']],2);

  const B6=[['un nom','🏷️',58,34],['l’éducation','📖',282,34],['une protection','🛡️',58,104],['le jeu, le repos','🪁',282,104],['donner son avis','🗣️',58,174],['l’égalité','⚖️',282,174]];
  const enfantD=svg(208,r(0,0,340,208,lilas)+rd(170,106,44,'#fff','stroke="#5B3E8C" stroke-width="2"')+enf(170,142,{c:'#2F7D6B',k:1.45,h:'joie',long:1,pe:PM,ch:CN,g:[-17,-34],d:[17,-34]})+B6.map(([s,e,x,y])=>cadre(x-50,y-24,100,48,'#fff','#5B3E8C')+emoji(x,y,e,20)+tx(x,y+17,s,11)+lg(`M${x<170?x+52:x-52} ${y}L${x<170?132:208} ${y+(106-y)*.45}`,'#5B3E8C',1.5,'stroke-dasharray="4 4"')).join(''),'Une enfant entourée de six de ses droits');

  // ═══ 8. Libertés ═══
  const indcol=svg(218,r(0,0,166,218,bleu)+r(174,0,166,218,jaune)+tx(83,18,'Une personne seule',12.5,B)+tx(257,18,'Plusieurs personnes',12.5,'#8A5A00')
    +enf(44,98,{...PE[0],k:1.3})+bulle(108,28,['Je pense','que…'],56,48)+tx(83,116,'avoir une opinion',11.5)+enf(44,188,{...PE[3],k:1.25,d:[16,-20]})+r(56,168,16,20,'#9A6B3F',S+' rx="3"')+fleche(82,170,130,170,B,0,3)+tx(83,207,'aller et venir',11.5)
    +groupe(206,100,5,1,25,1)+[206,256,306].map((x,i)=>lg(`M${x+13} 82V54`,'#6B4A2B',2.5)+r(x-3,34,32,20,'#fff',S)+lg(`M${x+3} 41h20M${x+3} 47h14`,['#C5352B','#3F6FA8','#4F8A45'][i],2.5)).join('')+tx(257,116,'manifester',11.5)
    +groupe(212,186,4,.95,30,3)+table(206,190,104)+r(236,150,42,14,'#fff',S)+tx(257,161,'CLUB',10)+tx(257,207,'créer une association',11.5),'Libertés individuelles et libertés collectives');

  const phrases=svg(270,[[0,vert],[68,vert],[136,rose],[204,rose]].map(([y,c])=>r(0,y,340,64,c)).join('')
    +[['Je ne suis pas d’accord','avec cette idée, car…','une opinion argumentée',1],['Ce film est ennuyeux.','','une critique',1],['Tu es nul, tais-toi !','','une insulte',0],['Il a volé la trousse !','(sans preuve)','une accusation',0]].map(([a,b,c,ok],i)=>{const y=i*68;return enf(24,y+60,{...PE[i],k:1.05,h:i===2?'colere':'neutre'})+bulle(132,y+(b?10:18),b?[a,b]:[a],38,y+34)+(ok?oui(240,y+20):non(240,y+20))+tx(294,y+24,ok?'permis':i===2?'interdit':'danger',12,ok?V:R)+tx(274,y+46,c,10.5,ok?V:R);}).join(''),'Quatre phrases : une opinion et une critique sont permises, une insulte est interdite, une accusation sans preuve est dangereuse');

  const journal=(x,y,c,o='')=>r(x,y,34,44,'#fff',S)+r(x+4,y+4,26,7,c)+lg(`M${x+5} ${y+17}H${x+29}M${x+5} ${y+23}H${x+29}M${x+5} ${y+29}H${x+29}M${x+5} ${y+35}H${x+22}`,'#A9A39A',2)+o;
  const presse=svg(206,r(0,0,166,206,vert)+r(174,0,166,206,'#E4E2EA')+tx(83,18,'Presse libre',13,V)+tx(257,18,'Censure',13,'#4A4650')+journal(18,30,'#C5352B')+journal(66,30,'#3F6FA8')+journal(114,30,'#D9A441')+[35,83,131].map(x=>fleche(x,78,83+(x-83)*.55,96,V,0,2.5)).join('')
    +enf(83,158,{...PE[3],k:1.25,h:'ok',g:[-15,-30],d:[15,-30]})+lig(83,176,['Des points de vue différents :','je compare et je choisis.'],10.5)
    +[192,240,288].map((x,i)=>journal(x,30,'#8A8496',i===1?'':r(x+3,46,28,7,'#222')+r(x+3,56,28,7,'#222')+non(x+17,40,.8))).join('')+fleche(257,78,257,96,'#4A4650',0,2.5)+enf(257,158,{...PE[3],k:1.25,h:'triste'})+bulle(310,98,['?'],272,112)+lig(257,176,['Le pouvoir contrôle :','je ne sais pas tout.'],10.5),'Presse libre avec plusieurs journaux différents ; censure avec des journaux barrés');

  // ═══ 9. Information ═══
  const biblio=svg(276,r(0,0,340,276,'#F6F5FB')+`<g transform="translate(0 16)">`+r(122,88,96,62,'#F3DFC0',S)+p('M114 88L170 62L226 88Z','#9A5A48',S)+r(126,92,88,14,'#fff',S)+tx(170,103,'BIBLIOTHÈQUE',10)+r(158,122,24,28,'#6B4A2B',S)+[132,194].map(x=>r(x,116,14,18,'#9CCBEA',S)).join('')+lg('M110 150H230','#8B8376',2)+'</g>'
    +[['Information',['Elle ouvrira lundi','à 9 h, annonce','la mairie.'],'un fait vérifié',vert,V,4,6],['Opinion',['Elle est trop','petite.'],'ce que je pense',bleu,B,212,6],['Rumeur',['Il paraît qu’elle','va fermer…'],'sans preuve',rose,R,4,182],['Publicité',['Venez vite, tout est','à moitié prix !'],'pour faire acheter',jaune,'#8A5A00',212,182]].map(([a,l,d,f,k,x,y])=>cadre(x,y,124,88,f,k)+tx(x+62,y+17,a,13,k)+lig(x+62,y+34,l,11)+tx(x+62,y+80,d,10.5,k)).join(''),'Quatre phrases sur la même bibliothèque : information, opinion, rumeur, publicité');

  const loup=svg(256,r(0,0,340,256,lilas)+tel(122,38,96,170,'#fff')+r(125,60,90,64,'#9CCBEA')+r(125,104,90,20,'#8B8C94')+[128,186].map(x=>r(x,78,26,28,'#EBD9B4',S)+p(`M${x-2} 78l15 -10l15 10Z`,'#9A5A48',S)).join('')+emoji(170,118,'🐺',24)+lig(170,142,['« Un loup se','promène dans','notre ville ! »'],11)
    +[['Qui ?',['un journaliste ?','un inconnu ?'],56,44],['Où ?',['quelle adresse','de site ?'],284,44],['Quand ?',['c’est peut-être','ancien'],56,122],['Quelles preuves ?',['la mairie','confirme-t-elle ?'],284,122],['Pourquoi ?',['informer ?','tromper ?'],56,200]].map(([q,l,x,y],i)=>cadre(x-52,y-30,104,58,'#fff','#5B3E8C')+tx(x,y-12,q,11.5,R)+lig(x,y+4,l,10.5)+lg(`M${x<170?x+53:x-53} ${y}H${x<170?121:219}`,'#5B3E8C',1.5)).join('')
    +cadre(232,166,104,66,rose,R)+lig(284,184,['Je ne trouve','rien ? Je ne','partage pas.'],11,R),'Une vidéo de loup sur un téléphone et cinq questions pour la vérifier');

  const reflexes=svg(154,r(0,0,340,154,'#F3F8FC')+tx(170,18,'Je reçois un message méchant : je ne réponds pas.',12,R)+[['📸','je fais une','capture',45],['🚫','je bloque','',128],['🚩','je signale','',211],['💬','j’en parle à','un adulte',294]].map(([e,a,b,x],i)=>rd(x,68,28,'#fff','stroke="#2F5D8C" stroke-width="2"')+emoji(x,77,e,26)+num(i+1,x-24,44)+tx(x,114,a,11)+(b?tx(x,128,b,11):'')+(i<3?fleche(x+32,68,x+51,68,B,0,2.5):'')).join('')+tx(170,147,'3018 : aide gratuite',11.5,V),'Quatre gestes : capture, bloquer, signaler, en parler à un adulte');

  // ═══ 10. Environnement ═══
  const charte=svg(196,r(0,0,340,196,'#DDEFFA')+r(0,140,340,56,'#CFE3B4')+p('M150 140Q176 150 166 168T190 196H150Q140 176 146 160T130 140Z','#6FB2DC')+arbre(140,132)+arbre(206,132)+emoji(172,96,'🐦',18)
    +enf(54,146,{...PE[0],k:1.35,g:[-18,-34],d:[18,-34],h:'joie'})+enf(276,146,{...PE[3],k:1.35,g:[-18,-20]})+papier(246,116)+poubelle(232,148)
    +cadre(6,6,134,66,'#fff',B)+tx(73,24,'Un DROIT (article 1)',11.5,B)+lig(73,40,['vivre dans un','environnement sain'],11)+cadre(200,6,134,66,'#fff',R)+tx(267,24,'Un DEVOIR (article 2)',11.5,R)+lig(267,40,['protéger','l’environnement'],11)+fleche(144,30,196,30,N,0,2.5)+fleche(196,48,144,48,N,0,2.5)+tx(54,164,'j’en profite',11.5,B)+tx(276,164,'j’en prends soin',11.5,R),'Article 1 : le droit à un environnement sain ; article 2 : le devoir de le protéger');

  const usine=(x,y)=>r(x,y-26,52,26,'#C9C4BA',S)+p(`M${x} ${y-26}V${y-36}L${x+17} ${y-26}V${y-36}L${x+34} ${y-26}V${y-36}L${x+52} ${y-26}Z`,'#8B95A3',S)+r(x+42,y-50,7,24,'#9A5A48',S);
  const idees=svg(252,[[0,bleu],[84,jaune],[168,vert]].map(([y,c])=>r(0,y,340,80,c)).join('')+[['Prévention',['Le danger est connu :','on l’évite avec un filtre.'],0,B],['Précaution',['Un risque grave est','possible : on étudie avant.'],84,'#8A5A00'],['Réparation',['Celui qui a sali','paie le nettoyage.'],168,V]].map(([a,l,y,c])=>tx(252,y+24,a,13,c)+lig(252,y+44,l,11)).join('')
    +usine(12,48)+lg('M64 42H84','#8A5A2E',6)+r(84,32,18,20,'#fff',S)+lg('M88 34v16M93 34v16M98 34v16','#8B8376',1.5)+lg('M103 42H118V54','#5FA8D6',5)+r(0,56,166,24,'#6FB2DC')+emoji(140,74,'🐟',18)+tx(93,26,'filtre',10.5)
    +p('M38 104h14v16l14 26q2 6 -4 6h-34q-6 0 -4 -6l14 -26Z','#fff',S)+p('M33 132h24l9 15q1 3 -4 3h-34q-5 0 -4 -3Z','#C79BD6')+emoji(96,142,'🔍',26)+tx(140,132,'?',30,'#8A5A00')
    +r(0,222,166,26,'#E9D9A6')+r(0,238,166,10,'#6FB2DC')+p('M12 232q10 -8 22 -2t18 2q-8 7 -20 5t-20 -5Z','#3A342C')+enf(78,238,{...PE[5],k:.95,g:[-18,-16]})+lg('M60 236L72 196','#6B4A2B',2.5)+usine(108,222),'Prévention : un filtre ; précaution : étudier un produit ; réparation : nettoyer la plage');

  const gr=g=>36+g*.22;
  const gouter=svg(188,r(0,0,340,188,'#FBFAFF')+tx(170,16,'Les déchets du goûter en une semaine',12.5)+tx(10,38,'Avant',12,N,'start')+r(36,46,264,28,'#D98A3A',S)+tx(168,65,'1 200 g',14,'#fff')+emoji(18,68,'🍬',18)+tx(10,98,'Après : une boîte et une gourde',12,N,'start')+r(36,106,154,28,'#4F8A45',S)+tx(113,125,'700 g',14,'#fff')+emoji(18,128,'🍎',18)
    +r(190,106,110,28,'#fff',`stroke="${V}" stroke-width="2" stroke-dasharray="5 4"`)+tx(245,125,'500 g de moins',12,V)+[0,300,600,900,1200].map(v=>lg(`M${gr(v)} 142V147`,'#4A4036',1.2)+tx(gr(v),160,v,10,'#555')).join('')+lg('M36 142H300','#4A4036',1.2)+tx(320,160,'g',10,'#555')+tx(170,180,'1 200 - 700 = 500',13,V),'Deux barres : 1 200 grammes de déchets avant, 700 grammes après');

  // ═══ 11. Discriminations ═══
  const marches=svg(252,r(0,0,340,252,'#F6F5FB')+p('M0 252V180H114V122H226V64H340V252Z','#E4DFF0',S)
    +[['Stéréotype','une pensée',['« Les filles ne savent','pas jouer au foot. »'],57,180],['Préjugé','un jugement',['« C’est une fille,','elle doit mal jouer. »'],170,122],['Discrimination','un acte',['On lui refuse','l’équipe.'],283,64]].map(([a,b,l,x,y],i)=>tx(x,y+20,a,i===2?12.5:13,R)+tx(x,y+34,b,11)+lig(x,y+52,l,10)).join('')
    +enf(57,178,{...PE[0],k:1.1,h:'neutre'})+[[42,122,3],[36,112,4.5]].map(([x,y,a])=>rd(x,y,a,'#fff',S)).join('')+cadre(6,74,50,32,'#fff','#4A4036')+ballon(31,90,9)+enf(146,120,{...PE[0],k:1.1,h:'neutre',d:[18,-24]})+enf(194,120,{...PE[3],k:1.05,h:'neutre'})
    +enf(252,62,{...PE[0],k:1.1,h:'colere',d:[17,-26]})+enf(312,62,{...PE[3],k:1.05,h:'triste',extra:'larme'})+ballon(272,56,6)+non(284,30)+fleche(20,60,120,20,'#5B3E8C',0,3)+tx(54,26,'de plus en plus',10.5,'#5B3E8C')+tx(54,39,'grave',10.5,'#5B3E8C'),'Trois marches : stéréotype, préjugé, discrimination');

  const roue=(x,y,a)=>rd(x,y,a,'#2B2B3A')+rd(x,y,a*.45,'#C9C4BA');
  const mecano=svg(214,r(0,0,340,68,rose)+r(0,72,340,142,vert)+bte(14,12,312,['« La mécanique, c’est un métier de garçon. »'],'#fff',R)+lg('M22 34L318 16',R,3)+tx(170,58,'une idée toute faite',11.5,R)
    +tx(170,90,'Des femmes sont mécaniciennes, pilotes, ingénieures.',11,V)+r(0,184,340,30,'#DCD3BF')+p('M86 166q0 -14 14 -16l16 -2q8 -16 22 -16h30q14 0 22 16l16 4q8 2 8 14v8H86Z','#C5352B',S)+p('M122 148q6 -10 16 -10h10v10ZM154 138h12q10 0 14 10h-26Z','#DDEFFA',S)+roue(112,176,11)+roue(190,176,11)
    +enf(58,192,{c:'#2F5D8C',k:1.5,long:1,pe:PX,ch:CN,d:[18,-22],pan:'#2F5D8C'})+lg('M84 160L96 150','#8B95A3',5)+rd(98,148,5,'#8B95A3')+enf(262,192,{c:'#2F3E5C',k:1.3,ch:CG,d:[13,-16]})+enf(306,192,{c:'#6FA287',k:1.3,long:1,ch:CB})+p('M252 138q-3 -13 10 -13t10 13Z','#2F3E5C',S)+r(250,136,24,4,'#2B2B3A')+r(312,162,16,20,'#fff',S)+lg('M315 168h10M315 173h10M315 178h6',B,1.5)+lig(170,204,['On dit plutôt : toute personne formée peut le faire.'],11),'Une mécanicienne répare une voiture, avec une pilote et une ingénieure');

  const feuille=(x,y,gros)=>r(x,y,46,56,'#fff',S)+(gros?tx(x+23,y+24,'Le',17)+tx(x+23,y+46,'chat',17):[8,14,20,26,32,38,44].map(d=>lg(`M${x+6} ${y+d}H${x+40}`,'#777',1.3)).join(''));
  const lun=(x,y)=>`<g fill="none" stroke="#1E2A44" stroke-width="2"><circle cx="${x-4.3}" cy="${y}" r="4"/><circle cx="${x+4.3}" cy="${y}" r="4"/></g>`;
  const equite=svg(184,r(0,0,166,184,rose)+r(174,0,166,184,vert)+tx(83,18,'Le même texte',12.5,R)+tx(257,18,'Un texte adapté',12.5,V)+feuille(84,54)+feuille(258,54,1)+[[48,'triste'],[222,'joie']].map(([x,h])=>enf(x,136,{c:'#C77B30',k:1.6,h,pe:PM,ch:CN,d:[18,-24]})+lun(x,136-58)).join('')+non(146,48)+oui(320,48)+lig(83,156,['L’élève malvoyant','ne peut pas le lire.'],11,R)+lig(257,156,['Il a la même chance','d’apprendre.'],11,V),'Un élève malvoyant ne peut pas lire un texte en petits caractères, mais il peut lire le texte en gros caractères');

  // ═══ 12. Haine en ligne ═══
  const avis=svg(194,r(0,0,340,94,vert)+r(0,100,340,94,rose)+tel(10,10,44,74,'#fff')+tel(10,110,44,74,'#fff')+bulle(146,18,['Je n’aime pas','cette chanson.'],56,42)+emoji(226,46,'🎵',24)+oui(260,24)+tx(300,28,'un avis',12,V)+tx(272,66,'Il parle d’une chanson.',10.5)+tx(272,82,'C’est permis.',11.5,V)
    +bulle(146,112,['Les gens de ce pays','sont tous des… »'.replace(' »','')],56,140)+non(238,118)+tx(292,122,'haineux',12,R)+groupe(118,186,5,.6,15)+tx(262,152,'Il attaque tout',11)+tx(262,166,'un groupe de personnes.',11)+tx(262,184,'C’est interdit.',11.5,R),'Un avis sur une chanson est permis ; un message qui insulte tout un groupe est haineux');

  const cinq=(()=>{const a=-90;let s='';const C=[170,118],o=(x,y)=>`${x.toFixed(1)} ${y.toFixed(1)}`;const pt=(R0,g)=>[C[0]+R0*Math.cos(g),C[1]+R0*Math.sin(g)];const T=Math.PI*2;let l='',d='';
    for(let i=0;i<5;i++){const g=-Math.PI/2+i*T/5,A=pt(36,g);l+=`M${C.join(' ')}L${o(...A)}`;d+=rd(A[0].toFixed(1),A[1].toFixed(1),6,'#D9762B',S);
      for(let j=0;j<5;j++){const h=g+(j-2)*T/25,Q=pt(74,h);l+=`M${o(...A)}L${o(...Q)}`;d+=rd(Q[0].toFixed(1),Q[1].toFixed(1),4,'#8A5BA0','stroke="#fff"');
        for(let k=0;k<5;k++){const m=h+(k-2)*T/125,Z=pt(106,m);l+=`M${o(...Q)}L${o(...Z)}`;d+=rd(Z[0].toFixed(1),Z[1].toFixed(1),2.1,'#3F6FA8');}}}
    s=lg(l,'#B9B3C6',.8)+d+rd(...C,11,R,'stroke="#fff" stroke-width="2"');
    return svg(286,r(0,0,340,286,'#FBFAFF')+s+rd(24,246,6,'#D9762B',S)+tx(36,250,'5',14,N,'start')+tx(56,250,'+',13)+rd(84,246,4.5,'#8A5BA0')+tx(94,250,'25',14,N,'start')+tx(124,250,'+',13)+rd(150,246,3.5,'#3F6FA8')+tx(160,250,'125',14,N,'start')+tx(196,250,'=',13)+tx(268,250,'155 personnes',14,R)+tx(170,274,'en rouge : la personne qui envoie le premier message',10.5,R),'Un message envoyé à 5 amis, puis à 25, puis à 125 personnes');})();

  const temoin=svg(170,r(0,0,340,80,rose)+r(0,86,340,84,vert)+[24,92].map((x,i)=>enf(x,72,{...PE[i],k:1.1,h:i?'neutre':'colere'})).join('')+[160,188,216].map((x,i)=>enf(x,72,{...PE[i+2],k:.95,h:'neutre'})).join('')+fleche(42,50,76,50,R,0,3)+fleche(110,50,144,50,R,0,3)+lig(286,32,['Je partage :','le message','continue.'],11.5,R)
    +[24,92].map((x,i)=>enf(x,158,{...PE[i],k:1.1,h:i?'ok':'colere',d:i?[16,-30]:[13,-13]})).join('')+fleche(42,136,76,136,R,0,3)+r(114,110,8,44,V,'rx="3"')+[[142,'📸'],[172,'🫂'],[204,'🚩']].map(([x,e])=>x===172?coeur(173,134):emoji(x,142,e,20)).join('')+lig(282,112,['Je garde une preuve,','je soutiens,','je signale','avec un adulte.'],11,V),'Le témoin qui partage fait circuler le message ; le témoin qui signale l’arrête');

  // ═══ 13. Harcèlement ═══
  const signes=svg(190,[[0,rose],[115,jaune],[230,lilas]].map(([x,c])=>r(x,0,110,190,c)).join('')+[['la violence',55,R],['la répétition',170,'#8A5A00'],['l’isolement',285,'#5B3E8C']].map(([s,x,c],i)=>num(i+1,x-44,16)+tx(x+8,20,s,i===1?12:12.5,c)).join('')
    +bulle(58,34,['#@!… #!'],36,74)+enf(34,126,{...PE[5],k:1.15,h:'colere'})+enf(80,126,{...PE[2],ch:CB,k:1.15,h:'triste'})+lig(55,150,['mots, gestes','ou exclusion'],11)
    +['L','M','J','V'].map((d,i)=>{const x=122+i*25;return r(x,62,21,44,'#fff',S)+tx(x+10.5,76,d,11)+lg(`M${x+5} 86l11 11M${x+16} 86l-11 11`,R,3);}).join('')+lig(170,150,['cela','recommence'],11)
    +enf(252,126,{...PE[2],ch:CB,k:1.1,h:'triste'})+groupe(292,92,3,.72,16,3)+lg('M272 60V134','#8A8496',2,'stroke-dasharray="5 5"')+lig(285,150,['la victime se','sent seule ou','plus faible'],11),'Trois signes du harcèlement : violence, répétition, isolement');

  const temoins=svg(262,r(0,0,340,262,'#F6F5FB')+enf(90,58,{...PE[5],k:1,h:'colere'})+tx(90,74,'l’auteur',11.5)+fleche(112,40,146,40,R,0,3)+enf(170,58,{...PE[2],ch:CB,k:1,h:'triste'})+tx(170,74,'la victime',11.5)+[240,266].map((x,i)=>enf(x,58,{...PE[i+3],k:1,h:'neutre'})).join('')+tx(253,74,'les témoins',11.5)
    +fleche(240,80,96,106,R,0,3)+fleche(260,80,256,106,V,0,3)+r(6,110,160,146,rose,`rx="9" stroke="${R}" stroke-width="1.5"`)+r(174,110,160,146,vert,`rx="9" stroke="${V}" stroke-width="1.5"`)+lig(86,128,['rire, filmer, partager'],11.5,R)+lig(254,128,['soutenir, alerter'],11.5,V)
    +enf(36,206,{...PE[3],k:1.05,h:'joie'})+enf(66,206,{...PE[4],k:1.05,h:'joie',d:[16,-28]})+r(78,168,8,14,'#2B2B3A','rx="2"')+enf(130,206,{...PE[2],ch:CB,k:1.05,h:'triste',extra:'larme'})+enf(204,206,{...PE[2],ch:CB,k:1.05})+enf(232,206,{...PE[3],k:1.05})+fleche(250,190,276,190,V,0,3)+enf(300,206,{c:'#4C6A92',ch:CG,k:1.25})
    +lig(86,226,['La situation','devient plus grave.'],11.5,R)+lig(254,226,['Cela peut aider','à l’arrêter.'],11.5,V),'Les témoins peuvent aggraver la situation ou aider à l’arrêter');

  const parler=svg(232,r(0,0,340,232,'#F3F8FC')+enf(40,112,{...PE[2],ch:CB,k:1.4,h:'triste'})+tx(40,130,'victime',11.5)+enf(40,206,{...PE[3],k:1.4,h:'neutre'})+tx(40,224,'témoin',11.5)+fleche(66,84,104,100,V,0,3)+fleche(66,176,104,146,V,0,3)
    +cadre(108,64,106,128,'#fff',V)+enf(140,128,{c:'#4C6A92',ch:CG,k:1.25})+enf(182,128,{c:'#C77B30',long:1,ch:CN,pe:PM,k:1.25})+lig(161,146,['un adulte','de confiance :','parent, professeur…'],10.5,V)
    +tx(170,20,'J’en parle, toujours',13.5,V)+lig(170,38,['Si le premier adulte ne réagit pas, j’en parle à un autre.'],11)
    +[['3018','harcèlement',80],['119','enfant en danger',136],['17 · 112','danger immédiat',192]].map(([a,b,y])=>cadre(224,y-20,110,46,y===192?rose:jaune,y===192?R:'#B98A3E')+tx(279,y,a,17,R)+tx(279,y+17,b,10.5)).join(''),'La victime et le témoin parlent à un adulte de confiance ou appellent un numéro');

  // ═══ 14. Laïcité ═══
  const etat=(x,y)=>mairie(x,y,64);
  const culte=(x,y,c)=>r(x,y-22,26,22,'#EFE8D8',S)+p(`M${x-2} ${y-22}L${x+13} ${y-38}L${x+28} ${y-22}Z`,c,S)+r(x+9,y-12,8,12,'#6B4A2B');
  const troisId=svg(192,[[0,bleu,B],[115,jaune,'#8A5A00'],[230,vert,V]].map(([x,c])=>r(x,0,110,192,c)).join('')+lig(55,18,['Liberté','de conscience'],12,B)+lig(170,18,['Égalité'],12.5,'#8A5A00')+lig(285,18,['Neutralité','de l’État'],12,V)
    +[['Je crois.',36,58],['Je ne crois pas.',58,82]].map(([s,x,y],i)=>cadre(i?8:8,y-14,i?96:60,20,'#fff','#4A4036')+tx(i?56:38,y,s,11)).join('')+[26,55,84].map((x,i)=>enf(x,142,{...PE[i],k:1})).join('')
    +[142,170,198].map((x,i)=>r(x-12,118,24,24,'#D9B27C',S)+enf(x,118,{...PE[i],k:.95})+tx(x,134,'=',14)).join('')+lg('M126 66H214','#8A5A00',2,'stroke-dasharray="5 4"')
    +etat(253,142)+lig(55,160,['croire, ne pas croire,','changer d’avis'],10.5)+lig(170,160,['les mêmes droits','pour tous'],10.5)+lig(285,160,['aucune religion','favorisée'],10.5),'Trois idées : liberté de conscience, égalité, neutralité de l’État');

  const sep=svg(196,r(0,0,166,196,bleu)+r(174,0,166,196,jaune)+tx(83,18,'L’État',13,B)+tx(257,18,'Les religions',13,'#8A5A00')+mairie(51,100,64)+[188,222,256,290].map((x,i)=>culte(x+9,100,['#9A5A48','#4C7FB0','#4F8A45','#8A5BA0'][i])).join('')+lg('M170 6V190',R,3,'stroke-dasharray="7 5"')+rd(170,70,19,'#fff',`stroke="${R}" stroke-width="2"`)+tx(170,75,'1905',13,R)
    +lig(83,122,['Il garantit la liberté','de conscience.','Il ne paie et ne favorise','aucune religion.'],11)+lig(257,122,['Chacun pratique','librement, dans le','respect de la loi.'],11),'La loi de 1905 sépare l’État et les religions');

  const ecoleL=svg(212,r(0,0,226,212,bleu)+r(232,0,108,212,vert)+tx(113,18,'À l’école publique',13,B)+tx(286,18,'Dans la rue',13,V)+r(74,34,78,42,'#3F5F4A',S)+tx(113,60,'1905',15,'#fff')+enf(46,142,{c:'#4C6A92',ch:CG,k:1.55,d:[18,-34]})+enf(150,142,{...PE[3],k:1.15})+rd(150,119,2,'#F2C230','stroke="#4A4036" stroke-width=".8"')+enf(186,142,{...PE[0],k:1.15})
    +lig(54,162,['L’enseignante','est neutre.'],11,B)+lig(168,162,['Les élèves : un petit','signe discret, oui.','Un signe très visible,','non.'],11)
    +enf(262,142,{c:'#8A5BA0',k:1.35,pe:PM,ch:CN})+p('M253 92Q262 80 271 92L275 112Q262 120 249 112Z','#D9A441',S)+rd(262,95,8,PM,S)+rd(259.500,95,1,'#222')+rd(264.500,95,1,'#222')+lg('M260 99q2 2 4 0','#5A2A20',1.2)+enf(312,142,{c:'#2F7D6B',k:1.35})+lg('M312 114v9M309 117h6','#F2C230',2.2)+lig(286,162,['Un passant','peut montrer','sa religion.'],11,V),'À l’école publique, l’enseignante est neutre et les élèves portent seulement un signe discret ; dans la rue, un passant peut montrer sa religion');

  // ═══ 15. Charte ═══
  const deux=svg(210,r(0,0,166,210,rose)+r(174,0,166,210,rose)+enf(26,122,{...PE[0],k:1.1,h:'colere'})+enf(54,122,{...PE[4],k:1.1,h:'colere'})+enf(138,122,{...PE[3],k:1.1,h:'triste'})+bulle(83,26,['Tu n’as pas','de religion :','pas de jeu !'],56,70)+non(98,106)
    +enf(206,122,{...PE[1],k:1.1,h:'colere',d:[17,-28]})+enf(306,122,{...PE[2],ch:CB,k:1.1,h:'triste'})+bulle(244,28,['Tu dois prier','comme moi.'],212,70)+non(258,106)+tx(83,18,'Rejeter',13,R)+tx(257,18,'Imposer',13,R)
    +r(8,138,324,64,'#fff',`rx="9" stroke="${V}" stroke-width="2"`)+lig(170,158,['Personne n’est rejeté pour sa croyance.','Personne n’impose sa croyance aux autres.'],11.5,V)+tx(170,192,'Les deux règles vont ensemble.',11.5),'Deux interdits : rejeter quelqu’un pour ses croyances, imposer ses croyances');

  const Q=(y,l,f=jaune)=>cadre(6,y,196,40,f,'#B98A3E')+lig(104,y+(l.length>1?17:25),l,11.5);
  const juger=svg(260,r(0,0,340,260,'#F6F5FB')+Q(6,['Un adulte de l’école montre-t-il','sa religion dans son travail ?'])+Q(76,['Quelqu’un est-il forcé ?'])+Q(146,['Quelqu’un est-il','moqué ou rejeté ?'])+[[26,'article 11'],[96,'article 6'],[166,'article 9']].map(([y,s])=>fleche(203,y,240,y,R,0,2.5)+tx(220,y-6,'OUI',11,R)+cadre(242,y-20,92,40,rose,R)+lig(288,y-3,['non respectée',s],11,R)).join('')
    +[46,116,186].map(y=>fleche(104,y+1,104,y+29,V,0,2.5)+tx(126,y+19,'NON',11,V)).join('')+cadre(6,216,328,38,vert,V)+lig(170,232,['Chacun reste libre : la laïcité est respectée.','Exemple : dire calmement que l’on fête Noël ou l’Aïd.'],11,V),'Trois questions pour juger si une situation respecte la laïcité');

  // ═══ 16. Croyance, opinion, savoir ═══
  const types=svg(262,[[0,vert,V],[88,bleu,B],[176,lilas,'#5B3E8C']].map(([y,c])=>r(0,y,340,84,c)).join('')
    +rd(52,42,13,'#F7CF55',S)+`<ellipse cx="52" cy="42" rx="42" ry="26" fill="none" stroke="#8A8496" stroke-width="1.5" stroke-dasharray="4 3"/>`+rd(88,55,7,'#3F8FD0',S)+fleche(90,40,86,26,V,0,2)
    +rd(36,120,16,'#D9762B')+rd(54,132,13,'#C5352B')+rd(24,136,12,'#E0A92E')+r(36,134,7,32,'#7A5230')+enf(82,168,{...PE[4],k:1.05})+coeur(66,106)
    +enf(50,254,{...PE[1],k:1.35,g:[3,-22],d:[-3,-22]})+[[75,216],[84,210]].map(([x,y],i)=>rd(x,y,2+i,'#fff',S)).join('')+[[99,202,10],[111,198,9],[110,207,8]].map(([x,y,a])=>rd(x,y,a,'#fff')).join('')
    +[['Savoir','« La Terre tourne','autour du Soleil. »','On examine les preuves.',V,0],['Opinion','« L’automne est la plus','belle saison. »','On échange des arguments.',B,88],['Croyance','« Je crois qu’il existe','un dieu. »','Libre : chacun croit ou non.','#5B3E8C',176]].map(([a,b,c,d,k,y])=>tx(228,y+20,a,13.5,k)+lig(228,y+38,[b,c],11)+tx(228,y+72,d,11,k)).join(''),'Savoir : la Terre tourne autour du Soleil ; opinion : l’automne est la plus belle saison ; croyance : je crois qu’il existe un dieu');

  const pot=(x,y)=>p(`M${x-15} ${y-22}H${x+15}L${x+11} ${y}H${x-11}Z`,'#C77B50',S)+r(x-17,y-26,34,6,'#B5654F',S);
  const plante=(x,y,c,tri)=>tri?lg(`M${x} ${y-26}Q${x+2} ${y-50} ${x+12} ${y-60}`,c,3)+p(`M${x+5} ${y-50}q-16 -2 -18 10q14 2 18 -10ZM${x+12} ${y-60}q14 2 13 16q-13 -3 -13 -16Z`,c,S):lg(`M${x} ${y-26}V${y-66}`,c,3)+p(`M${x} ${y-44}q-20 -14 -26 2q14 10 26 -2ZM${x} ${y-50}q20 -14 26 2q-14 10 -26 -2ZM${x} ${y-64}q-14 -14 -20 0q12 8 20 0ZM${x} ${y-66}q14 -14 20 0q-12 8 -20 0Z`,c,S);
  const exper=svg(232,r(0,0,166,176,'#FFF6D6')+r(174,0,166,176,'#3E4258')+r(0,146,166,30,'#D9B27C')+r(174,146,166,30,'#8A7358')+rd(28,30,12,'#F7CF55',S)+[[46,38,62,58],[48,28,72,38],[32,48,38,68]].map(([a,b,c,d])=>lg(`M${a} ${b}L${c} ${d}`,'#E0A92E',2.5)).join('')+pot(100,154)+plante(100,154,'#4F8A45')+pot(262,154)+plante(262,154,'#C9BE62',1)
    +[[40,142],[204,142]].map(([x,y])=>p(`M${x-11} ${y-22}H${x+11}L${x+8} ${y+8}H${x-8}Z`,'#EAF5FC',S)+p(`M${x-9.500} ${y-8}H${x+9.500}L${x+7.500} ${y+7}H${x-7.500}Z`,'#5FA8D6')).join('')+tx(100,18,'à la lumière',12.5)+tx(257,18,'dans le noir',12.5,'#fff')+tx(83,169,'même quantité d’eau',11)+tx(257,169,'même quantité d’eau',11,'#fff')
    +lig(170,194,['On change une seule chose : la lumière.','On observe pendant plusieurs jours, on compare, on conclut.','D’autres personnes peuvent refaire l’expérience.'],11.5,V),'Une plante à la lumière, vigoureuse, et une plante semblable dans le noir, abîmée');

  return {
    'nationalite-citoyennete':[
      {id:'emc-cm2-nationalite-vie',titre:'Nationalité toute la vie, vote à 18 ans',avant:'Deux mots à ne pas confondre',svg:vie,note:'Exemple d’une personne française dès sa naissance. La citoyenneté permet de voter et d’être élu à partir de 18 ans.'},
      {id:'emc-cm2-devenir-francais',titre:'Trois façons d’être ou de devenir français',avant:'Comment a-t-on la nationalité',svg:routes,legende:['Le droit du sang','Le double droit du sol','La naissance en France : français à 18 ans, si l’on vit en France et si l’on y a vécu au moins 5 ans depuis l’âge de 11 ans'],note:'L’hexagone avec le drapeau veut dire « né en France ». Règles simplifiées : des règles particulières existent à Mayotte.'},
      {id:'emc-cm2-espagnole',titre:'À quelles élections peut-elle voter ?',avant:'Citoyen européen',svg:espagnole}],
    'devoirs':[
      {id:'emc-cm2-droit-devoir',titre:'Un droit, un devoir',avant:'Des droits et des devoirs',svg:miroir},
      {id:'emc-cm2-impots',titre:'Le trajet des impôts',avant:'À quoi servent les impôts',svg:impots,note:'Les pièces montrent une idée, pas de vrais montants.'},
      {id:'emc-cm2-legal-moral',titre:'Devoir légal ou devoir moral ?',avant:'Les devoirs moraux',svg:moraux,note:'Attention : porter secours à une personne en danger est aussi une obligation de la loi, si l’on peut agir sans se mettre en danger.'}],
    'loi-elections':[
      {id:'emc-cm2-bureau-vote',titre:'Au bureau de vote',avant:'Comment vote-t-on',svg:bureau,legende:['Je montre ma pièce d’identité','Je prends des bulletins et une enveloppe','Je m’isole dans l’isoloir','Je mets l’enveloppe dans l’urne','Je signe la liste']},
      {id:'emc-cm2-trois-pouvoirs',titre:'Qui fait quoi avec la loi ?',avant:'Trois pouvoirs séparés',svg:pouvoirs,note:'Ainsi, une seule personne n’a pas tous les pouvoirs.'},
      {id:'emc-cm2-trajet-loi',titre:'De l’idée à la loi',avant:"Le trajet d'une loi",svg:trajetLoi,note:'Sans accord, l’Assemblée nationale peut avoir le dernier mot. La loi est publiée au Journal officiel.'}],
    'elus-commune':[
      {id:'emc-cm2-elire-maire',titre:'Des électeurs au maire',avant:'Des citoyens qui se portent candidats',svg:elire,note:'Dessin simplifié : le nombre de conseillers dépend de la commune.'},
      {id:'emc-cm2-budget',titre:'Le budget oblige à choisir',avant:'Les conseillers municipaux juniors',svg:budget,note:'C’est l’exemple du cours : 70 000 + 50 000 = 120 000 euros.'}],
    'symboles':[
      {id:'emc-cm2-cocarde',titre:'De la cocarde au drapeau',avant:'À quoi servent les symboles',svg:cocarde},
      {id:'emc-cm2-devise',titre:'La devise à l’école',avant:'Comprendre la devise',svg:devise},
      {id:'emc-cm2-commemoration',titre:'Se souvenir ensemble',avant:'Respecter et commémorer',svg:memoire,note:'Le monument aux morts est un lieu de mémoire. On écoute, on fait silence.'}],
    'france-europe':[
      {id:'emc-cm2-carte-ue',titre:'Les 27 pays de l’Union européenne',avant:'Une union de 27 pays',svg:ue,note:'6 + 21 = 27. En gris : les pays qui ne sont pas membres, comme la Suisse, la Norvège et le Royaume-Uni. Chypre est entourée. Malte est trop petite pour être dessinée.'},
      {id:'emc-cm2-drapeau-ue',titre:'Le drapeau aux douze étoiles',avant:'Les symboles européens',svg:drapeaux},
      {id:'emc-cm2-qui-decide',titre:'Comment naît une loi européenne',avant:'Qui décide',svg:decide}],
    'droits-fondamentaux':[
      {id:'emc-cm2-frise-textes',titre:'Cinq grands textes',avant:'Les grands textes',svg:frise},
      {id:'emc-cm2-familles-droits',titre:'Quatre familles de droits',avant:'Plusieurs familles de droits',svg:familles},
      {id:'emc-cm2-droits-enfant',titre:'Des droits pour chaque enfant',avant:"Les droits de l'enfant",svg:enfantD,note:'Et aussi : une nationalité, des soins, une nourriture suffisante.'}],
    'libertes':[
      {id:'emc-cm2-individuelle-collective',titre:'Seul ou à plusieurs',avant:'Libertés individuelles et collectives',svg:indcol},
      {id:'emc-cm2-trier-phrases',titre:'Ai-je le droit de le dire ?',avant:'Trier des phrases',svg:phrases},
      {id:'emc-cm2-presse',titre:'À quoi sert une presse libre ?',avant:'La presse libre',svg:presse}],
    'information-reseaux':[
      {id:'emc-cm2-quatre-messages',titre:'Un seul lieu, quatre sortes de messages',avant:'Information, opinion, rumeur, publicité',svg:biblio},
      {id:'emc-cm2-loup',titre:'Un loup dans la ville ?',avant:'Vérifier en cinq questions',svg:loup,note:'Avant de partager une vidéo, je me pose cinq questions.'},
      {id:'emc-cm2-reflexes',titre:'Quatre réflexes',avant:'Les bons réflexes',svg:reflexes}],
    'environnement':[
      {id:'emc-cm2-charte-env',titre:'Un droit et un devoir',avant:"La Charte de l'environnement",svg:charte},
      {id:'emc-cm2-trois-idees',titre:'Éviter, être prudent, réparer',avant:'Trois idées importantes',svg:idees},
      {id:'emc-cm2-gouter',titre:'Mesurer le résultat d’une action',avant:'Mener un projet de classe',svg:gouter,note:'C’est l’exemple du cours.'}],
    'discriminations':[
      {id:'emc-cm2-trois-marches',titre:'De l’idée à l’acte',avant:'Du stéréotype à la discrimination',svg:marches,note:'La pensée peut conduire à l’acte. La discrimination est interdite par la loi.'},
      {id:'emc-cm2-mecanicienne',titre:'Un contre-exemple suffit',avant:'Déconstruire un stéréotype',svg:mecano},
      {id:'emc-cm2-equite',titre:'Aider n’est pas un privilège',avant:'Différence ne veut pas dire injustice',svg:equite,note:'C’est l’équité : donner à chacun ce qu’il lui faut pour avoir la même chance.'}],
    'haine-en-ligne':[
      {id:'emc-cm2-avis-haine',titre:'Un avis ou un message haineux ?',avant:"Qu'est-ce qu'un contenu haineux",svg:avis},
      {id:'emc-cm2-cent-cinquante-cinq',titre:'Un message, trois étapes, 155 personnes',avant:'Comment ces messages se répandent-ils',svg:cinq,note:'Exemple du cours : chaque personne envoie le message à 5 autres.'},
      {id:'emc-cm2-temoin',titre:'Je partage ou j’arrête ?',avant:'Le témoin peut agir',svg:temoin,note:'On peut signaler au réseau social, au 3018 ou à Pharos, le site de l’État.'}],
    'harcelement':[
      {id:'emc-cm2-trois-signes',titre:'Trois signes pour le reconnaître',avant:"Qu'est-ce que le harcèlement",svg:signes,legende:['La violence','La répétition','L’isolement ou le déséquilibre'],note:'Un acte violent qui n’arrive qu’une fois est aussi interdit : il faut aussi en parler.'},
      {id:'emc-cm2-temoins',titre:'Le choix des témoins',avant:'Les rôles',svg:temoins,note:'La victime n’est jamais responsable. L’auteur doit s’arrêter et réparer.'},
      {id:'emc-cm2-parler',titre:'À qui en parler ?',avant:'Que faire',svg:parler,note:'Alerter pour protéger quelqu’un, ce n’est pas rapporter.'}],
    'laicite':[
      {id:'emc-cm2-trois-idees-laicite',titre:'Les trois idées de la laïcité',avant:"Qu'est-ce que la laïcité",svg:troisId},
      {id:'emc-cm2-loi-1905',titre:'La loi de 1905',avant:'Les grandes dates',svg:sep,note:'L’Alsace et la Moselle gardent des règles particulières, à cause de leur histoire.'},
      {id:'emc-cm2-ecole-rue',titre:'À l’école et dans la rue',avant:"À l'école publique",svg:ecoleL,note:'La loi de 2004 parle des signes religieux des élèves à l’école publique.'}],
    'charte-laicite':[
      {id:'emc-cm2-deux-regles',titre:'Ni rejeter, ni imposer',avant:'Deux règles qui vont ensemble',svg:deux},
      {id:'emc-cm2-juger-situation',titre:'Trois questions pour juger',avant:'Méthode pour juger une situation',svg:juger,note:'Les articles sont ceux de la Charte de la laïcité à l’école. Un élève qui refuse une leçon à cause de sa religion ne la respecte pas non plus (article 12).'}],
    'croire-savoir':[
      {id:'emc-cm2-trois-affirmations',titre:'Savoir, opinion, croyance',avant:"Trois types d'affirmations",svg:types},
      {id:'emc-cm2-experience',titre:'Une expérience pour construire un savoir',avant:'Comment construit-on un savoir',svg:exper,note:'Dessin fait après plusieurs jours.'}],
  };
})();
