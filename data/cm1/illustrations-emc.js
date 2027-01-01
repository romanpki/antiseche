// Illustrations des cours CM1 (EMC) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['emc-cm1']=(function(){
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

  // ═══ 1. Civisme ═══
  const comptoir=(y)=>r(290,y-32,50,32,'#D9B27C',S)+r(286,y-36,54,5,'#B98A3E',S)+emoji(314,y-38,'🍲',20);
  const file=svg(262,r(0,0,340,129,rose)+r(0,133,340,129,vert)
    +tx(170,17,'Intérêt particulier : bon pour moi seul',12,R)
    +comptoir(122)+[[92,{c:'#D9A441',long:1}],[126,{c:'#6FA287',pe:PX,ch:CN}],[160,{c:'#9C7BB5'}],[194,{c:'#6A7FB5',pe:PM,ch:CN,long:1}]].map(([x,o])=>enf(x,122,{...o,h:'colere'})).join('')
    +enf(262,122,{c:'#C5352B',h:'joie'})+fleche(48,112,246,104,R,-62,2.5,'stroke-dasharray="5 4"')+bulle(276,24,['Moi d’abord !'],264,72)
    +tx(170,150,'Intérêt général : utile à tous',12,V)
    +comptoir(254)+[[92,{c:'#C5352B'}],[130,{c:'#D9A441',long:1}],[168,{c:'#6FA287',pe:PX,ch:CN}],[206,{c:'#9C7BB5'}],[244,{c:'#6A7FB5',pe:PM,ch:CN,long:1}]].map(([x,o])=>enf(x,254,o)).join('')
    +bulle(84,160,['J’attends mon tour.'],92,204),'À la cantine : un élève double toute la file, puis le même élève attend son tour');

  const papiers=svg(228,r(0,0,340,228,'#F3F6EA')
    +enf(24,52,{c:'#D9A441',k:.9})+papier(44,48)+tx(58,36,'1 élève laisse 1 papier par jour.',12,N,'start')
    +[0,1,2,3].map(j=>{let s=r(16+j*80,76,68,106,'#fff','rx="5" stroke="#8B8376"');for(let i=0;i<200;i++)s+=r(20+j*80+(i%10)*6.1,80+Math.floor(i/10)*4.9,4.2,3.2,'#C77B30');return s+tx(50+j*80,70,`Jour ${j+1}`)+tx(50+j*80,196,'200',12,R)+(j<3?tx(90+j*80,196,'+',12,R):'');}).join('')
    +tx(170,218,'200 × 4 = 800 papiers en une semaine',13,R),'Quatre carrés de deux cents papiers chacun, soit huit cents papiers');

  const seul=svg(140,r(0,0,340,140,'#DDEFFA')+r(0,104,340,36,'#CFE3B4')+[[24,94],[306,92]].map(a=>arbre(...a)).join('')+r(50,92,46,5,'#9A6B3F',S)+`<path d="M56 97v12M90 97v12" stroke="#4A4036" stroke-width="3"/>`
    +enf(150,128,{c:'#6FA287',k:1.15,pe:PM,ch:CN,d:[19,-20]})+papier(174,100)+poubelle(236,128)+fleche(186,98,232,94,V,-14)
    +bulle(168,8,['Personne ne me regarde.','Je le fais quand même :','c’est utile à tous.'],154,72),'Un élève seul dans un parc jette son papier à la poubelle');

  // ═══ 2. Civilité ═══
  const bus=svg(226,r(0,0,340,226,'#DDEFFA')+r(0,112,340,46,'#B9BCC4')+r(0,158,340,68,'#E6DDCB')+`<path d="M0 158H340" stroke="#8B8376" stroke-width="3"/>`
    +r(40,22,250,112,'#F2C230','rx="12" stroke="#4A4036" stroke-width="2"')+[54,104].map(x=>r(x,36,44,46,'#EAF5FB',S)).join('')+r(212,36,62,46,'#EAF5FB',S)
    +r(158,34,44,98,'#EAF5FB',S)+`<path d="M180 34V132" stroke="#4A4036" stroke-width="1.5"/>`
    +[84,246].map(x=>`<circle cx="${x}" cy="136" r="15" fill="#3A342C"/><circle cx="${x}" cy="136" r="6" fill="#C9C4BA"/>`).join('')
    +`<svg x="54" y="36" width="44" height="46" viewBox="54 36 44 46">${enf(74,98,{c:'#8A5BA0',pe:PX,ch:CN,k:1.1})}</svg>`+emoji(108,34,'🎵',17)+emoji(101,66,'🎶',14)
    +`<svg x="104" y="36" width="44" height="46" viewBox="104 36 44 46">${enf(132,98,{c:'#6FA287',h:'colere',ch:CG,k:1.1})}</svg>`
    +enf(180,130,{c:'#C5352B',k:1.4,g:[-15,-28],d:[15,-28]})
    +enf(44,212,{c:'#4C6A92',d:[18,-18]})+emoji(84,212,'🐕',26)+`<path d="M62 194Q72 190 78 198" fill="none" stroke="${R}" stroke-width="2"/>`+emoji(112,214,'💩',15)
    +enf(250,212,{c:'#D98A3A',long:1,g:[-18,-20]})+papier(208,206)+papier(220,212)+fleche(230,190,214,202,'#4A4036',6,2)
    +num(1,64,30)+num(2,212,110)+num(3,206,186)+num(4,130,192),'Un bus et un trottoir avec quatre incivilités numérotées');

  const reagir=svg(330,r(0,0,340,330,'#F6F5FB')
    +bte(95,6,150,['Une incivilité'],jaune,'#B98A3E')+fleche(130,31,84,48,N,0,2)+fleche(210,31,256,48,N,0,2)
    +bte(8,50,154,['C’est moi l’auteur'],rose,R)+bte(176,50,158,['Je suis témoin','ou victime'],bleu,B)
    +[['Je m’arrête.',92],['Je reconnais.',134],['Je m’excuse.',176]].map(([s,y])=>fleche(85,y-17,85,y-1,R,0,2)+bte(18,y,134,[s])).join('')+fleche(85,201,85,217,R,0,2)+bte(18,218,134,['Je répare : je nettoie,','je range, j’aide.'],vert,V)
    +emoji(85,292,'🧹',26)
    +fleche(255,89,255,105,B,0,2)+bte(176,106,158,['Je reste calme','et je peux parler.'])+fleche(255,145,255,161,B,0,2)
    +bte(176,162,158,['Cela continue','ou c’est dangereux ?'],jaune,'#B98A3E')
    +fleche(215,201,205,232,B,0,2)+fleche(295,201,302,232,B,0,2)+tx(190,220,'OUI',12,R)+tx(319,220,'NON',12,V)
    +bte(168,234,82,['Je vais','chercher','un adulte.'],vert,V)+bte(262,234,74,['C’est','réglé.'],vert,V)
    +tx(252,308,'Je ne réponds pas par',11,R)+tx(252,322,'une autre incivilité.',11,R),'Arbre de décision : que faire si je suis auteur, témoin ou victime d’une incivilité');

  const clair=svg(218,r(0,0,340,218,bleu)+r(0,196,340,22,'#C9D6E2')
    +enf(46,206,{c:'#C77B30',k:1.5,long:1,h:'triste',d:[17,-24]})+enf(300,206,{c:'#4F8A45',k:1.5,pe:PM,ch:CN,h:'neutre'})
    +[['1. Ce qui s’est passé','« Quand tu m’as bousculé…'],['2. Ce que j’ai ressenti','…j’ai eu peur et j’ai eu mal.'],['3. Ce que je souhaite','Je voudrais que tu fasses','attention. »']].map((l,i)=>{const y=[8,54,100][i],h=[40,40,54][i];return r(76,y,188,h,'#fff','rx="8" stroke="#4A4036" stroke-width="1.5"')+tx(170,y+16,l[0],11,[R,'#8A5A00',V][i])+lig(170,y+31,l.slice(1));}).join('')
    +p('M76 124L62 145L76 138Z','#fff',S)+`<path d="M76.500 125.500V137" stroke="#fff" stroke-width="3"/>`,'Une élève dit à un camarade un message clair en trois parties');

  // ═══ 3. Danger ═══
  const maisonD=svg(246,r(0,0,340,246,'#DDEFFA')+r(0,228,340,18,'#CFE3B4')+p('M14 60L170 8L326 60Z','#A65B45',S)+r(26,60,288,168,'#FBF4E4',S)+r(26,140,288,6,'#8B6A48')+r(167,60,6,168,'#8B6A48')
    // chambre : fenêtre ouverte
    +r(62,76,48,50,'#9CCBEA',S)+p('M62 76L44 84V134L62 126ZM110 76L128 84V134L110 126Z','#EAF5FB',S)+`<path d="M62 101H44M110 101H128" stroke="#4A4036"/>`+r(132,122,28,4,'#9A6B3F',S)+`<path d="M136 126v14M156 126v14" stroke="#4A4036" stroke-width="2.5"/>`
    // salle de bains : médicaments
    +r(186,78,46,48,'#fff',S)+`<path d="M186 102H232" stroke="#4A4036"/>`+r(192,88,9,14,'#D95F4B',S)+r(205,90,9,12,'#E9C04B',S)+r(218,86,8,16,'#6A9CC4',S)+r(192,110,16,9,'#F0E2C0',S)+`<path d="M196 114.5h8M200 110.5v8" stroke="${R}" stroke-width="2"/>`+emoji(222,120,'💊',13)
    +r(256,116,50,24,'#EAF5FB','rx="8" stroke="#4A4036" stroke-width="1.5"')+`<path d="M300 116V98h-10v5" fill="none" stroke="#8B8376" stroke-width="3"/>`
    // salon : feu et prise
    +r(38,172,58,56,'#C98B6B',S)+r(48,188,38,40,'#3A2A20')+r(34,166,66,7,'#9A6B3F',S)+emoji(67,224,'🔥',28)
    +r(122,178,20,20,'#fff','rx="4" stroke="#4A4036" stroke-width="1.5"')+`<circle cx="128" cy="188" r="2" fill="#333"/><circle cx="136" cy="188" r="2" fill="#333"/>`+p('M150 196l-7 12h5l-3 11l10 -14h-5l4 -9Z','#F2C230',S)
    // cuisine : casserole et placard ouvert
    +r(184,186,52,42,'#DAD8D2',S)+r(190,198,40,24,'#4A4036')+r(194,170,32,16,'#8B95A3',S)+`<path d="M226 174h13" stroke="#4A4036" stroke-width="4"/><path d="M202 165q-4 -5 0 -9t0 -8M211 165q-4 -5 0 -9t0 -8M220 165q-4 -5 0 -9t0 -8" fill="none" stroke="#6F8DA3" stroke-width="2"/>`
    +r(246,186,60,42,'#D9B27C',S)+r(251,192,50,32,'#6B4A2B')+[['#4F8A45',258],['#3F6FA8',272],['#C5352B',286]].map(([c,x])=>p(`M${x} 222v-15l3 -4v-6h5v6l3 4v15Z`,c,S)).join('')
    +num(1,26+14,196)+num(2,132,168)+num(3,300,178)+num(4,242,84)+num(5,86,90)+num(6,184,166),'Une maison en coupe avec six dangers numérotés');

  const pas3=svg(176,[['1. Protéger',jaune,0],['2. Alerter',bleu,115],['3. Secourir',vert,230]].map(([s,c,x])=>r(x,0,110,176,c)+tx(x+55,18,s,13,R)).join('')
    +r(0,118,110,58,'#E6DDCB')+r(115,118,110,58,'#E6DDCB')+r(230,118,110,58,'#E6DDCB')
    +p('M76 124L90 98L104 124Z','#fff',S)+`<path d="M90 106v9" stroke="${R}" stroke-width="3"/><circle cx="90" cy="119.5" r="1.7" fill="${R}"/>`+enf(30,126,{c:'#D98A3A',d:[18,-24],g:[-16,-24]})+fleche(70,92,48,92,R,0,2)
    +lig(55,144,['Je m’éloigne et','j’éloigne les autres.'],10.5)
    +enf(150,126,{c:'#6A7FB5',k:1.15,d:[11,-31],long:1})+r(160,82,6,13,'#2B2B3A','rx="1.5"')+r(169,56,54,38,'#fff','rx="6" stroke="#4A4036"')+tx(196,72,'15 · 17',11,R)+tx(196,87,'18 · 112',11,R)
    +lig(170,144,['J’appelle un adulte','ou les secours.'],10.5)
    +`<g transform="translate(244 110) rotate(90) translate(0 -46)">${enf(0,46,{c:'#8C6B3F',ch:CG,h:'neutre',g:[-9,-10],d:[9,-10]})}</g>`+enf(322,126,{c:'#6FA287',pe:PX,ch:CN,k:.95,g:[-16,-14]})+bulle(284,30,['Je reste là.'],314,80)
    +lig(285,144,['Je rassure la','personne sans','la déplacer.'],10.5),'Trois vignettes : protéger, alerter, secourir');

  const message=svg(252,r(0,0,340,252,'#FDF3EE')+enf(40,206,{c:'#3F7FA8',k:1.6,d:[10,-32],h:'neutre',pe:PM,ch:CN})+r(55,143,8,20,'#2B2B3A','rx="2"')+emoji(40,52,'📞',24)+bte(6,62,70,['15 · 17','18 · 112'],'#fff',R,R)
    +[['Qui ?',['Je dis mon nom','et mon numéro.'],lilas],['Où ?',['12, rue des Lilas, à Dijon,','au deuxième étage.'],jaune],['Quoi ?',['Mon grand-père','est tombé.'],rose],['Combien ?',['Un blessé. Il ne répond','pas, mais il respire.'],bleu]].map(([q,l,c],i)=>{const y=8+i*48;return r(84,y,250,42,c,'rx="9" stroke="#8B8376" stroke-width="1.5"')+num(i+1,98,y+21)+tx(142,y+25,q,12,R)+lig(250,y+18,l)+(i<3?'':'');}).join('')
    +r(84,202,250,42,vert,`rx="9" stroke="${V}" stroke-width="1.5"`)+num(5,98,223)+lig(218,220,['Je réponds. Je raccroche','seulement quand on me le dit.']),'Un enfant au téléphone donne l’alerte en cinq étapes');

  // ═══ 4. Civisme numérique ═══
  const source=svg(236,r(0,0,340,236,lilas)+tel(133,56,74,124,'#fff')+r(140,68,60,42,'#9CCBEA')+p('M140 110L160 84L176 102L186 92L200 110Z','#4F8A45')+`<circle cx="190" cy="78" r="5" fill="#F2C230"/>`+`<path d="M142 120H198M142 129H198M142 138H180" stroke="#8B8376" stroke-width="3"/>`+tx(170,162,'Est-ce vrai ?',10.5,R)
    +[[6,12,'Qui parle ?',['Spécialiste,','journaliste, marque,','inconnu ?'],jaune,112,80],[224,12,'Quand ?',['L’information','est-elle récente ?',''],bleu,228,80],[6,166,'Pourquoi ?',['Informer, vendre,','faire rire,','convaincre ?'],rose,112,160],[224,166,'Ailleurs ?',['D’autres sources','fiables disent-elles','pareil ?'],vert,228,160]].map(([x,y,q,l,c],i)=>{const w=i%2?122:122,X=i%2?212:6;return r(X,y,w,62,c,'rx="8" stroke="#8B8376" stroke-width="1.5"')+tx(X+w/2,y+16,q,12,R)+lig(X+w/2,y+30,l.filter(Boolean),10.5);}).join('')
    +fleche(104,76,129,92,N,0,2)+fleche(236,76,211,92,N,0,2)+fleche(104,164,129,148,N,0,2)+fleche(236,164,211,148,N,0,2),'Une information sur un écran et quatre questions à se poser');

  const inond=x=>r(x,34,150,84,'#C4CEDA',S)+[[10,'#EBD9B4',44],[44,'#E0B89A',52],[78,'#EBD9B4',40],[112,'#D8CFBC',48]].map(([d,c,h])=>r(x+d,104-h,28,h,c,S)+p(`M${x+d-3} ${104-h}l17 -11l17 11Z`,'#9A5A48',S)+r(x+d+5,104-h+8,6,8,'#6A9CC4')+r(x+d+17,104-h+8,6,8,'#6A9CC4')).join('')
    +r(x+1,88,148,29,'#5E93B5','opacity=".93"')+`<path d="M${x+6} 96q7 -5 14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0" fill="none" stroke="#DDEFFA" stroke-width="2"/><path d="M${x+14} 108q7 -5 14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0" fill="none" stroke="#DDEFFA" stroke-width="2"/>`+p(`M${x+62} 94q2 -10 10 -10h12q8 0 12 10Z`,'#C5352B',S);
  const photo=svg(206,r(0,0,340,206,'#F6F5FB')+tx(170,20,'Une seule photo, deux informations',12.5)+inond(12)+inond(178)
    +bte(12,124,150,['A. Inondation ce matin','dans notre ville.'],jaune,'#B98A3E')+bte(178,124,150,['B. Inondation de 1995','dans un autre pays.'],bleu,B)
    +tx(170,188,'Je vérifie la date et le lieu.',13,R),'Deux fois la même photo d’une rue inondée, avec deux textes différents');

  const serveur=(x,y)=>r(x,y,26,62,'#3F4A5C',S)+[6,17,28,39,50].map((d,i)=>r(x+4,y+d,18,7,'#8B95A3')+`<circle cx="${x+18}" cy="${y+d+3.5}" r="1.8" fill="${i%2?'#F2C230':'#7BD07B'}"/>`).join('');
  const serveurs=svg(196,r(0,0,340,196,'#EAF3EE')+enf(36,112,{c:'#C77B30',k:1.3,d:[17,-22],long:1,ch:CN,pe:PM})+r(55,68,10,18,'#2B2B3A','rx="2"')
    +[196,226,256].map(x=>serveur(x,48)).join('')+tx(240,40,'Les serveurs',12)
    +fleche(76,66,188,66,B,-8)+tx(130,48,'Je demande une vidéo.',10.5,B)+fleche(188,92,76,92,V,-8)+tx(132,114,'Elle arrive.',10.5,V)
    +p('M318 54l-12 22h9l-5 20l17 -26h-9l7 -16Z','#F2C230',S)+fleche(304,80,286,80,'#8A5A00',0,2.5)+lig(262,128,['Ils consomment beaucoup','d’électricité.'],11,'#8A5A00')
    +bte(20,152,300,['Moins de vidéos ou une qualité plus basse :','moins de données circulent.'],'#fff',V),'Le trajet d’une vidéo entre un téléphone et les serveurs, qui consomment de l’électricité');

  // ═══ 5. Publier ═══
  const tri=svg(300,r(0,0,340,300,'#F6F5FB')
    +[['C’est un fait ?',34,['Opinion','« La fête sera géniale. »']],['C’est vérifié ?',106,['Rumeur','« Il paraît que la fête','est annulée. »']],['Cela intéresse','',['C’est vrai, mais…','« J’ai mangé une','pomme. »']]].map(([q,,l],i)=>{const y=8+i*76;
      return p(`M76 ${y}L146 ${y+28}L76 ${y+56}L6 ${y+28}Z`,jaune,S)+(i===2?lig(76,y+25,['Cela intéresse','un public ?'],10.5):tx(76,y+32,q,11.5))
        +fleche(146,y+28,186,y+28,R)+tx(164,y+20,'NON',11,R)+fleche(76,y+56,76,y+75,V)+tx(98,y+70,'OUI',11,V)
        +r(188,y+(i?0:7),148,i?56:42,rose,`rx="8" stroke="${R}" stroke-width="1.5"`)+tx(262,y+(i?16:23),l[0],11.5,R)+lig(262,y+(i?31:39),l.slice(1),10.5);}).join('')
    +r(6,236,328,54,vert,`rx="8" stroke="${V}" stroke-width="2"`)+tx(170,254,'Information',13,V)+lig(170,269,['« La fête de l’école aura lieu le 20 juin,','annonce la directrice. »']),'Arbre de décision pour reconnaître une information, une opinion ou une rumeur');

  const et=[['💡',['Je choisis','un sujet']],['🎤',['Je cherche','des sources']],['🔍',['Je vérifie avec','une autre source']],['❓',['Je réponds aux','six questions']],['🖼️',['Titre, image','et légende']],['👀',['Je fais','relire']],['📰',['Je publie !']]];
  const pos=[[58,40],[170,40],[282,40],[282,128],[170,128],[58,128],[58,216]];
  const article=svg(262,r(0,0,340,262,'#F3F6EA')+`<path d="M58 40H282V128H58V216" fill="none" stroke="#E2CFA3" stroke-width="16" stroke-linejoin="round"/>`
    +[[104,40,124,40],[216,40,236,40],[236,128,216,128],[124,128,104,128]].map(a=>fleche(...a,R)).join('')+fleche(282,90,282,102,R)+fleche(58,178,58,190,R)
    +pos.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="22" fill="${i===6?'#DDEEDB':'#fff'}" stroke="#4A4036" stroke-width="1.5"/>`+emoji(x,y+8,et[i][0],22)+num(i+1,x-20,y-16)+lig(x,y+35,et[i][1],10.5)).join('')
    +r(112,186,216,66,'#fff',S)+tx(220,203,'Dix arbres plantés derrière l’école',10.5)+`<path d="M122 212H200M122 221H200M122 230H200M122 239H176" stroke="#A9A39A" stroke-width="3"/>`+r(210,210,108,34,'#DDEFFA')+r(210,236,108,8,'#CFE3B4')+Array.from({length:10},(_,i)=>216.7+i*10.5).map(x=>r(x-1,226,2,11,'#7A5230')+`<circle cx="${x.toFixed(1)}" cy="223" r="4.6" fill="#4F8A45"/>`).join(''),
    'Parcours en sept étapes, du choix du sujet à la publication');

  const classeP=svg(150,r(0,0,340,150,bleu)
    +[[18,{c:'#C5352B'}],[46,{c:'#D9A441',long:1,pe:PX,ch:CN}],[74,{c:'#6FA287',ch:CB}]].map(([x,o])=>enf(x+4,92,o)).join('')+tx(50,110,'La classe')+tx(50,126,'ÉMETTEUR',11.5,R)
    +r(142,42,48,56,'#fff',S)+tx(166,56,'JOURNAL',9.5)+r(148,61,16,14,'#9CCBEA')+`<path d="M168 64H184M168 71H184M148 82H184M148 90H184" stroke="#A9A39A" stroke-width="2.5"/>`+tx(166,116,'Le message')
    +fleche(100,70,136,70,R)+fleche(196,70,228,70,R)
    +[[246,{c:'#4C6A92',ch:CG}],[276,{c:'#8A5BA0',long:1}],[306,{c:'#C77B30',pe:PM,ch:CN}]].map(([x,o])=>enf(x+4,92,o)).join('')+tx(282,110,'Les lecteurs')+tx(282,126,'RÉCEPTEURS',11.5,B)
    +tx(170,22,'La classe est responsable de ce qu’elle écrit.',11.5),'La classe, émetteur, envoie un journal aux lecteurs, récepteurs');

  // ═══ 6. Écologie ═══
  const bout=(x,y)=>p(`M${x} ${y}v-16l4 -6v-5h6v5l4 6v16Z`,'#9CCBEA',S)+r(x+3.5,y-30,7,4,'#2F5D8C');
  const robinet=svg(226,r(0,0,340,226,'#F3F8FC')+p('M14 26H52Q66 26 66 42V50H54V44Q54 38 48 38H14Z','#A9B4C0',S)+r(30,14,12,12,'#A9B4C0',S)+r(22,8,28,7,'#C5352B',S)+`<path d="M60 52V82" stroke="#5FA8D6" stroke-width="8"/>`+p('M34 82H88Q86 98 61 98Q36 98 34 82Z','#fff',S)
    +tx(214,24,'Le robinet coule pendant le brossage.',11)+tx(214,46,'Robinet économe : 6 litres par minute',12,B)+tx(214,66,'6 × 2 minutes = 12 litres',12,B)+tx(214,86,'1 bouteille dessinée = 1 litre',10.5,'#5A5A66')
    +['Matin','Soir'].map((s,j)=>{let o=tx(28,136+j*44,s,11.5)+'';for(let i=0;i<12;i++)o+=bout(54+i*20,144+j*44);return o+tx(314,136+j*44,'12 L',12,R);}).join('')
    +tx(170,215,'12 + 12 = 24 litres gaspillés par jour',13,R),'Un robinet ouvert et deux rangées de douze bouteilles d’un litre');

  const troisR=svg(216,[[0,vert],[72,jaune],[144,bleu]].map(([y,c])=>r(0,y,340,70,c)).join('')
    +num(1,18,35)+tx(36,22,'Réduire',13,V,'start')+lig(36,40,['Je remplis ma gourde :','pas de bouteille à jeter.'],11,N,'start')
    +p('M224 60V26q0 -6 6 -6h12q6 0 6 6v34Z','#4F8A45',S)+r(229,10,14,10,'#3A342C',S)+p('M284 60v-26l5 -8v-9h10v9l5 8v26Z','#DDEFFA',S)+r(288,11,12,6,B)+`<path d="M272 62L316 10" stroke="${R}" stroke-width="4"/>`
    +num(2,18,107)+tx(36,94,'Réutiliser',13,'#8A5A00','start')+lig(36,112,['Un vieux pot devient','un pot à crayons.'],11,N,'start')
    +r(206,98,30,32,'#DDEFFA',S)+r(203,92,36,7,'#C5352B',S)+fleche(246,114,272,114,N)+`<path d="M288 104V82M297 104V78M306 104V84" stroke="#C77B30" stroke-width="5"/><path d="M288 84v-5M297 80v-5M306 86v-5" stroke="#2B2B3A" stroke-width="3"/>`+r(282,100,30,30,'#DDEFFA',S)
    +num(3,18,179)+tx(36,166,'Recycler',13,B,'start')+lig(36,184,['La matière triée sert','à fabriquer autre chose.'],11,N,'start')
    +r(194,164,26,34,'#E9D27A',S)+r(194,164,26,6,'#C9A93A',S)+fleche(226,182,246,182,N)+p('M250 198V186h34v12Z','#F2C230',S)+`<path d="M252 190h30M252 194h30" stroke="#8B7A52"/>`+fleche(288,190,304,190,N)+r(308,168,26,30,'#D9B27C',S)+`<path d="M321 168v30" stroke="#A5783F" stroke-width="3"/>`,
    'Trois bandes : réduire avec une gourde, réutiliser un pot, recycler du carton');

  const voit=(x,y,c)=>r(x,y,20,32,c,'rx="5" stroke="#4A4036" stroke-width="1.5"')+r(x+3,y+7,14,6,'#CFE6F4')+r(x+3,y+22,14,4,'#CFE6F4');
  const place=(x,y)=>`<path d="M${x} ${y}v38M${x+28} ${y}v38" stroke="#fff" stroke-width="2"/>`;
  const col=['#C5352B','#3F6FA8','#F2C230','#E8E4DA','#6FA287','#8A5BA0','#D98A3A','#4A5568'];
  const jardin=svg(250,r(0,0,340,250,'#F6F5FB')
    +enf(62,110,{c:'#4F8A45',long:1,d:[18,-24]})+bulle(84,8,['Un jardin : de l’ombre','pour les enfants !'],66,60)
    +enf(284,110,{c:'#4C6A92',pe:PX,ch:CN,h:'peur'})+bulle(252,8,['Où vont se garer','mes clients ?'],280,60)+tx(62,125,'Un parent',10.5)+tx(284,125,'Un commerçant',10.5)+tx(173,92,'Chacun donne',11,R)+tx(173,106,'ses raisons.',11,R)
    +r(8,134,132,92,'#9AA0AA',S)+[0,1,2,3].map(i=>place(18+i*28,138)+voit(22+i*28,141,col[i])+place(18+i*28,184)+voit(22+i*28,188,col[i+4])).join('')+tx(74,242,'Avant : le parking')
    +fleche(146,180,192,180,V,0,3)+tx(169,166,'solution',11,V)
    +r(200,134,132,92,'#BFDDA4',S)+r(200,180,132,46,'#9AA0AA',S)+[0,1,2].map(i=>place(222+i*28,184)+voit(226+i*28,188,col[i])).join('')+[[222,162],[250,156],[280,162],[310,156]].map(a=>arbre(...a)).join('')+tx(266,242,'Des arbres et des places'),
    'Un parent et un commerçant donnent leur avis, puis le parking devient un jardin avec quelques places');

  // ═══ 7. Démocratie ═══
  const cit=(x,y,k=.72)=>[{c:'#C5352B'},{c:'#D9A441',long:1,pe:PX,ch:CN},{c:'#4C6A92',ch:CG},{c:'#6FA287',long:1,pe:PM,ch:CN}].map((o,i)=>enf(x+i*19,y,{...o,k})).join('');
  const suff=svg(232,r(0,0,340,112,vert)+r(0,116,340,116,lilas)
    +tx(170,18,'Suffrage direct : les citoyens choisissent eux-mêmes',11.5,V)+cit(20,76)+tx(48,92,'Les citoyens')+fleche(96,60,228,60,V,0,3)+tx(162,50,'votent pour',11,V)+enf(272,80,{c:'#2F3E5C',k:1,long:1})+p('M264 54L279 78','none')+`<path d="M266 54L279 72" stroke="#2F5D8C" stroke-width="3"/><path d="M268.5 53.5L281 70" stroke="#C5352B" stroke-width="2"/>`+lig(272,94,['Président, députés'],11)
    +tx(170,134,'Suffrage indirect : des élus votent à leur place',11.5,'#5B3E8C')+cit(20,192)+tx(48,208,'Les citoyens')+fleche(94,176,130,176,'#5B3E8C',0,3)+tx(112,166,'élisent',10.5,'#5B3E8C')
    +[150,172,194].map((x,i)=>enf(x,192,{c:['#C77B30','#3F7FA8','#8A5BA0'][i],k:.8,long:i===1,ch:[CB,CN,CG][i]})).join('')+tx(172,208,'Des personnes')+tx(172,222,'élues')+fleche(212,176,252,176,'#5B3E8C',0,3)+tx(232,166,'votent',10.5,'#5B3E8C')+enf(276,192,{c:'#4A4036',ch:CG,k:.9})+enf(302,192,{c:'#8C2F39',long:1,k:.9,pe:PM,ch:CN})+tx(288,208,'Les sénateurs'),
    'Deux schémas : suffrage direct et suffrage indirect');

  const urne=(x,y)=>r(x,y-32,40,32,'#DDEFFA','stroke="#4A4036" stroke-width="2"')+[[6,8],[16,12],[24,6],[12,18]].map(([a,b])=>r(x+a,y-b-3,12,7,'#C9B27A','stroke="#7A6A3A"')).join('')+r(x-2,y-37,44,6,'#8B95A3',S)+r(x+13,y-36,14,3,'#222');
  const table=(x,y,w)=>r(x,y-22,w,5,'#9A6B3F',S)+`<path d="M${x+5} ${y-17}V${y}M${x+w-5} ${y-17}V${y}" stroke="#4A4036" stroke-width="3"/>`;
  const vote=svg(268,r(0,0,340,132,'#F3F6EA')+r(0,136,340,132,'#F3F6EA')+r(0,108,340,24,'#DCD3BF')+r(0,240,340,28,'#DCD3BF')
    +num(1,14,16)+table(50,116,48)+r(54,88,11,7,'#fff',S)+r(68,88,11,7,'#fff',S)+r(82,86,13,9,'#C9B27A',S)+enf(28,118,{c:'#C77B30',k:1.1,d:[17,-26]})+r(42,82,11,8,'#CFE6F4',S)
    +lig(64,20,['bulletins','et enveloppe'],11)
    +fleche(106,76,124,76,R)
    +num(2,138,16)+r(134,40,70,78,'#E8E4DA',S)+`<path d="M130 40H208" stroke="#4A4036" stroke-width="4"/>`+r(144,70,50,46,'#CFC7B5')+enf(168,118,{c:'#C77B30',k:1.1})+p('M134 42H152Q146 80 152 104H134ZM204 42H186Q192 80 186 104H204Z','#5E7FB0',S)+tx(182,20,'l’isoloir',11)
    +fleche(212,76,230,76,R)
    +num(3,246,16)+urne(286,104)+r(282,104,48,14,'#9A6B3F',S)+enf(258,118,{c:'#C77B30',k:1.1,d:[22,-44]})+r(282,61,15,10,'#C9B27A','transform="rotate(20 289 66)" stroke="#4A4036" stroke-width="1.2"')+tx(300,20,'l’urne',11)
    +fleche(306,122,306,150,R)
    +num(4,212,152)+enf(296,250,{c:'#C77B30',k:1.1,g:[-19,-26]})+table(224,250,50)+r(232,220,26,8,'#fff',S)+`<path d="M272 222l-9 5" stroke="${B}" stroke-width="3"/>`+lig(262,164,['signer','la liste'],11)
    +fleche(206,204,188,204,R)
    +num(5,14,152)+table(26,250,140)+[36,52,68].map(x=>r(x,220,13,8,'#fff',S)).join('')+r(118,218,22,10,'#fff',S)+[[50,'#6A7FB5',0],[96,'#8A5BA0',1],[142,'#4F8A45',0]].map(([x,c,l],i)=>`<svg x="${x-24}" y="176" width="48" height="50" viewBox="${x-24} 176 48 50">${enf(x,244,{c,k:1.1,long:l,pe:[PX,,PM][i],ch:[CN,CB,CG][i]})}</svg>`).join('')
    +tx(98,158,'Le dépouillement',11)+tx(98,172,'on compte en public',10.5),'Les cinq étapes d’un vote : bulletins, isoloir, urne, signature, dépouillement');

  const carre=(x,y,c,s)=>r(x,y,15,20,c,S)+s(x+7.5,y+10);
  const rang=(y,n,c,s)=>Array.from({length:n},(_,i)=>carre(88+i*18,y,c,s)).join('');
  const resultat=svg(196,r(0,0,340,196,'#F6F5FB')+tx(170,18,'25 bulletins dépouillés',12.5)
    +tx(6,58,'Candidat A',11.5,B,'start')+rang(44,13,'#9CC3E6',(x,y)=>`<circle cx="${x}" cy="${y}" r="3.5" fill="${B}"/>`)+tx(6,74,'13 voix',12,B,'start')
    +tx(6,98,'Candidate B',11.5,'#8A5A00','start')+rang(84,9,'#F3CE73',(x,y)=>r(x-3.5,y-3.5,7,7,'#8A5A00'))+tx(6,114,'9 voix',12,'#8A5A00','start')
    +tx(6,138,'Blancs',11.5,N,'start')+rang(124,3,'#fff',()=>'')+tx(6,154,'3 bulletins',12,N,'start')
    +`<path d="M284.5 32V112" stroke="${R}" stroke-width="2.5" stroke-dasharray="5 3"/>`+tx(284,126,'la moitié de 22 : 11',10.5,R)
    +tx(170,172,'13 + 9 = 22 voix pour les candidats',11.5)+tx(170,188,'13, c’est plus de la moitié : A est élu.',12,V),'Treize bulletins pour A, neuf pour B, trois blancs, et un trait à la moitié de vingt-deux');

  // ═══ 8. Déclaration de 1789 ═══
  const foule=(x,y,n,k=.62)=>Array.from({length:n},(_,i)=>enf(x+i*17,y+(i%2?4:0),{c:col[i%8]==='#E8E4DA'?'#D98A3A':col[i%8],k,long:i%3===1,pe:[,PX,,PM][i%4],ch:[,CN,CB,CN][i%4]})).join('');
  const art3=svg(212,r(0,0,166,212,'#F1EBDD')+r(174,0,166,212,vert)+tx(83,18,'Avant 1789',12.5,'#6B4A2B')+tx(257,18,'Article 3',12.5,V)
    +lig(83,36,['Le roi dit tenir son','pouvoir de Dieu.'],11)+fleche(83,56,83,78,'#8A5A00',0,3)+ILLU.perso(83,128,'#8C2F39','couronne')+fleche(83,130,83,150,'#8A5A00',0,3)+foule(32,186,7)+tx(83,202,'le peuple',11)
    +lig(257,36,['Personne ne dirige sans','l’accord de la nation.'],11)+enf(240,104,{c:'#2F3E5C',k:1})+enf(272,104,{c:'#8A5BA0',k:1,long:1,pe:PM,ch:CN})+fleche(257,148,257,110,V,0,4)+tx(222,132,'pouvoir',11,V)+foule(206,186,7)+tx(257,202,'la nation : les citoyens',11),
    'Avant 1789 le pouvoir descend du roi, avec l’article 3 il monte de la nation');

  const loi=(x,y,w=52,h=62)=>r(x,y,w,h,'#F7E9C4',S)+tx(x+w/2,y+18,'LOI',13,R)+`<path d="M${x+8} ${y+27}H${x+w-8}M${x+8} ${y+36}H${x+w-8}M${x+8} ${y+45}H${x+w-8}" stroke="#8B7A52" stroke-width="2.5"/>`;
  const art6=svg(214,r(0,0,340,214,'#F6F5FB')+foule(22,66,5,.8)+tx(56,88,'Les citoyens')
    +[[238,'#4C6A92',0],[262,'#C77B30',1],[286,'#4A4036',0]].map(([x,c,l],i)=>enf(x,66,{c,long:l,k:.9,ch:[CG,CN,CB][i],pe:[,PX,][i]})).join('')+tx(262,84,'Les représentants')
    +fleche(112,44,216,44,B,-6,3)+tx(164,32,'choisissent',11,B)+fleche(274,92,222,124,B,8,3)+tx(284,118,'votent la loi',11,B)
    +loi(160,100)+fleche(152,134,98,162,V,0,3)+tx(66,132,'la même',11.5,V)+tx(66,146,'pour tous',11.5,V)
    +enf(30,204,{c:'#2F3E5C',k:.85})+enf(60,204,{c:'#8C6B3F',k:.85,pe:PM,ch:CN,long:1})+enf(90,204,{c:'#C5352B',k:.85,ch:CG})
    +bte(122,172,212,['Riche ou pauvre, célèbre','ou inconnu : mêmes règles.'],vert,V),'Les citoyens choisissent des représentants qui votent la loi, la même pour tous');

  const temple=(x,y,w,f)=>p(`M${x-4} ${y-44}L${x+w/2} ${y-62}L${x+w+4} ${y-44}Z`,f,S)+r(x,y-44,w,44,'#F5EFDF',S)+[.14,.38,.62,.86].map(q=>r(x+w*q-3,y-42,6,38,'#D8CFBC','stroke="#8B8376"')).join('')+r(x-4,y-5,w+8,6,'#CFC7B5',S);
  const art16=svg(214,[[0,bleu],[115,jaune],[230,rose]].map(([x,c])=>r(x,0,110,214,c)).join('')+[['Législatif',55,B],['Exécutif',170,'#8A5A00'],['Judiciaire',285,R]].map(([s,x,c])=>tx(x,20,s,13,c)).join('')
    +temple(20,98,70,'#6A9CC4')+temple(135,98,70,'#D9A441')+temple(250,98,70,'#C9776A')
    +[55,170,285].map((x,i)=>tx(x,120,['Voter les lois','Faire appliquer','Juger'][i],11.5)).join('')+tx(170,134,'les lois, gouverner',10.5)+lig(285,134,['ceux qui ne','respectent pas','la loi'],10.5)
    +lig(55,178,['Le Parlement :','députés','et sénateurs'],10.5,B)+lig(170,178,['Le président de','la République et','le gouvernement'],10.5,'#8A5A00')+lig(285,185,['Les juges et','les tribunaux'],10.5,R),
    'Trois bâtiments séparés : pouvoirs législatif, exécutif et judiciaire');

  // ═══ 9. Égalité ═══
  const livre=(x,y,gros)=>p(`M${x} ${y}q-13 -6 -26 0v28q13 -6 26 0q13 -6 26 0v-28q-13 -6 -26 0Z`,'#fff',S)+`<path d="M${x} ${y}v28" stroke="#4A4036"/>`+(gros?tx(x-13,y+19,'A',17)+tx(x+13,y+19,'B',17):`<path d="M${x-21} ${y+5}h16M${x-21} ${y+10}h16M${x-21} ${y+15}h16M${x-21} ${y+20}h16M${x+5} ${y+5}h16M${x+5} ${y+10}h16M${x+5} ${y+15}h16M${x+5} ${y+20}h16" stroke="#777" stroke-width="1.5"/>`);
  const lun=(x,y)=>`<g fill="none" stroke="#1E2A44" stroke-width="2"><circle cx="${x-4.3}" cy="${y}" r="4"/><circle cx="${x+4.3}" cy="${y}" r="4"/></g>`;
  const equite=svg(246,r(0,0,340,120,rose)+r(0,126,340,120,vert)
    +tx(170,17,'Le même livre pour tous',12.5,R)+enf(50,112,{c:'#D9A441',k:1.4,long:1,d:[13,-20]})+livre(98,76)+oui(136,60)+enf(214,112,{c:'#6A7FB5',k:1.4,h:'triste',pe:PM,ch:CN,d:[13,-20]})+lun(214,112-51)+livre(262,76)+non(306,94)+lig(278,48,['Je ne vois pas','les lettres.'],11)
    +tx(170,143,'À chacun le livre dont il a besoin',12.5,V)+enf(50,238,{c:'#D9A441',k:1.4,long:1,d:[13,-20]})+livre(98,202)+oui(136,186)+enf(214,238,{c:'#6A7FB5',k:1.4,pe:PM,ch:CN,d:[13,-20]})+lun(214,238-51)+livre(262,202,1)+oui(306,220)+lig(278,172,['Gros caractères :','je peux lire !'],11),
    'Deux élèves avec un livre : l’élève malvoyant peut lire quand le livre est en gros caractères');

  const stereo=svg(216,r(0,0,340,105,jaune)+r(0,111,340,105,bleu)
    +bte(12,12,150,['« Les filles n’aiment','pas le foot. »'])+`<path d="M18 46L156 16" stroke="${R}" stroke-width="3"/>`+enf(232,98,{c:'#4F8A45',k:1.5,long:1,h:'joie',pe:PX,ch:CN,g:[-16,-28]})+ballon(266,88,10)+bulle(288,8,['Moi, j’adore !'],246,44)+tx(87,76,'C’est un stéréotype :',11,R)+tx(87,90,'une idée toute faite.',11,R)
    +bte(12,123,150,['« Les garçons','ne pleurent pas. »'])+`<path d="M18 157L156 127" stroke="${R}" stroke-width="3"/>`+enf(204,209,{c:'#C77B30',k:1.5,h:'triste',extra:'larme'})+bulle(284,124,['Si, quand je','suis triste.'],219,154)+tx(87,187,'Chaque personne',11,B)+tx(87,201,'est unique.',11,B),
    'Deux stéréotypes barrés, une fille qui joue au foot et un garçon qui pleure');

  const troisCas=svg(262,[[0,vert],[88,rose],[176,jaune]].map(([y,c])=>r(0,y,340,84,c)).join('')
    // toise : 1 px = 2,4 cm ; le repère 1 m 20 est à 50 px du sol, l’enfant mesure 42 px (environ 1 m)
    +r(0,78,160,6,'#CFE3B4')+`<path d="M58 78V12" stroke="#4A4036" stroke-width="3"/><path d="M50 28H104" stroke="${R}" stroke-width="3"/>`+tx(30,32,'1 m 20',11,R)+enf(84,78,{c:'#D98A3A',k:.91})+emoji(134,72,'🎠',36)+[78,65.5,53,40.5,28,15.5].map(y=>`<path d="M58 ${y}h-5" stroke="#4A4036" stroke-width="1.5"/>`).join('')
    +tx(252,20,'Règle de sécurité',12.5,V)+lig(252,38,['Trop petit pour ce manège :','c’est pour protéger.','Ce n’est pas une','discrimination.'],10.5)
    +enf(30,166,{c:'#6A7FB5',k:1,h:'triste',ch:CN,pe:PM})+enf(108,166,{c:'#C5352B',h:'colere'})+enf(136,166,{c:'#8A5BA0',h:'neutre',long:1})+bulle(88,92,['Pas avec ton accent !'],106,124)
    +tx(252,110,'Rejet injuste',12.5,R)+lig(252,128,['Il est mis à l’écart','à cause de son origine.'],10.5)
    +maison(14,236,24,18)+maison(46,236,24,18)+maison(100,236,24,18)+maison(132,236,24,18)+r(80,184,3,70,'#8B8376')+emoji(42,215,'📚',20)+tx(128,212,'?',18,R)+tx(42,192,'bibliothèque',10)+tx(124,192,'aucune',10)
    +tx(252,198,'Inégalité',12.5,'#8A5A00')+lig(252,216,['Un quartier n’a pas de','bibliothèque : tous n’ont','pas les mêmes possibilités.'],10.5),
    'Trois situations : règle de sécurité du manège, rejet à cause de l’accent, quartier sans bibliothèque');

  // ═══ 10. Dignité ═══
  // Personne assise dans un fauteuil roulant, de trois quarts.
  const fauteuil=(x,y,c,pe,ch)=>`<path d="M${x-12} ${y-32}V${y-13}H${x+8}L${x+13} ${y-4}H${x+19}" fill="none" stroke="#2B2B3A" stroke-width="2.5"/>`+p(`M${x-8} ${y-14}L${x-6} ${y-31}Q${x-1} ${y-35} ${x+4} ${y-31}L${x+6} ${y-14}Z`,c,S)
    +`<path d="M${x-2} ${y-15}H${x+11}V${y-5}" fill="none" stroke="#4A5568" stroke-width="6" stroke-linejoin="round"/><path d="M${x+2} ${y-28}L${x+10} ${y-20}" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/><circle cx="${x+10}" cy="${y-20}" r="2.6" fill="${pe}"/>`
    +`<circle cx="${x-1}" cy="${y-41}" r="8.5" fill="${pe}" stroke="#4A4036" stroke-width="1.3"/>`+p(`M${x-9.8} ${y-41}Q${x-10} ${y-51.5} ${x-1} ${y-51}Q${x+8} ${y-51.5} ${x+7.8} ${y-41}Q${x+4} ${y-46} ${x-1} ${y-46}Q${x-6} ${y-46} ${x-9.8} ${y-41}Z`,ch)
    +`<circle cx="${x-4}" cy="${y-41.5}" r="1.1" fill="#222"/><circle cx="${x+2}" cy="${y-41.5}" r="1.1" fill="#222"/><path d="M${x-4} ${y-38}q3 3.5 6 0" fill="none" stroke="#5A2A20" stroke-width="1.2"/>`
    +`<circle cx="${x-5}" cy="${y-9}" r="10" fill="none" stroke="#2B2B3A" stroke-width="2.5"/><circle cx="${x-5}" cy="${y-9}" r="2" fill="#2B2B3A"/>`;
  const coeur=(x,y)=>p(`M${x} ${y+7}C${x-14} ${y-3} ${x-8} ${y-12} ${x} ${y-5}C${x+8} ${y-12} ${x+14} ${y-3} ${x} ${y+7}Z`,'#D4455A',S);
  const gens=[34,88,142,196,250,304];
  const dignite=svg(178,r(0,0,340,178,'#FDF3EE')+r(0,118,340,60,'#F3E1D6')+tx(170,20,'La même valeur pour chaque être humain',12.5,R)
    +r(14,34,312,26,'#fff','rx="13" stroke="#D4455A" stroke-width="1.5"')+gens.map(x=>coeur(x,48)+`<path d="M${x} 62V72" stroke="#D4455A" stroke-width="2"/>`).join('')
    +p('M20 108h28q0 14 -14 14t-14 -14Z','#6A9CC4',S)+`<circle cx="26" cy="126" r="4" fill="#3A342C"/><circle cx="42" cy="126" r="4" fill="#3A342C"/><path d="M48 108l8 -10" stroke="#4A4036" stroke-width="2.5"/><circle cx="33" cy="101" r="8" fill="#E8BE98" stroke="#4A4036" stroke-width="1.3"/><circle cx="30" cy="100" r="1" fill="#222"/><circle cx="36" cy="100" r="1" fill="#222"/><path d="M30.500 103.500q2.500 2.500 5 0" fill="none" stroke="#5A2A20"/>`
    +enf(88,130,{c:'#8C6B3F',ch:CG,d:[15,-16]})+`<path d="M103 130V112q0 -4 4 -4" fill="none" stroke="#6B4A2B" stroke-width="2.500"/>`
    +enf(142,130,{c:'#2F3E5C',pe:PM,ch:CN})+p('M142 105l-3 4l3 10l3 -10Z','#C5352B')+enf(196,130,{c:'#A79C88',long:1})+r(198,112,6,6,'#C77B30')
    +r(228,106,50,22,'#fff',S)+p('M240 110H278V128H240Z','#9CC3E6',S)+`<path d="M228 98V132M278 106V132" stroke="#4A4036" stroke-width="2.500"/><circle cx="242" cy="100" r="8" fill="${PX}" stroke="#4A4036" stroke-width="1.3"/><path d="M234 100q0 -9 8 -9t8 9q-4 -5 -8 -5t-8 5Z" fill="${CN}"/><circle cx="239.500" cy="100.500" r="1" fill="#222"/><circle cx="245" cy="100.500" r="1" fill="#222"/>`
    +fauteuil(302,131,'#6FA287','#E8BE98',CB)
    +['bébé','âgé','riche','pauvre','malade','en fauteuil'].map((s,i)=>tx(gens[i]-(i===5?2:0),150,s,10.5)).join('')+tx(170,169,'Personne ne peut la perdre ni la nier.',11.5),
    'Six personnes très différentes, avec chacune le même cœur au-dessus d’elle');

  const droits=svg(226,r(0,0,340,226,bleu)+`<circle cx="170" cy="118" r="42" fill="#fff" stroke="${B}" stroke-width="2"/>`+enf(170,150,{c:'#D98A3A',k:1.35,h:'joie',g:[-17,-32],d:[17,-32]})
    +[[62,34,'🏷️','un nom'],[170,30,'🩺','la santé'],[278,34,'📖','l’éducation'],[62,150,'🗣️','donner son avis'],[278,150,'🛡️','être protégé'],[170,186,'🪁','le jeu']].map(([x,y,e,s],i)=>{const w=i===5||i===1?76:104,yy=i===5?178:i===1?6:i<3?30:130;return r(x-w/2,yy,w,i===4?58:44,'#fff','rx="9" stroke="#8B8376" stroke-width="1.500"')+emoji(x,yy+22,e,18)+tx(x,yy+38,s,11);}).join('')
    +tx(278,181,'des violences',11)+trait(112,70,132,92,B)+trait(228,70,208,92,B)+trait(170,50,170,76,B)+trait(114,142,130,134,B)+trait(226,142,210,134,B)+trait(170,160,170,178,B),
    'Un enfant entouré de six droits : nom, santé, éducation, avis, protection, jeu');

  const limites=svg(252,[[0,vert],[84,vert],[168,rose]].map(([y,c])=>r(0,y,340,80,c)).join('')
    +[[0,'Je n’aime pas',['ta musique.'],'C’est un goût :','on l’accepte.',1],[84,'Je ne suis pas d’accord,',['et voici pourquoi…'],'C’est un débat :','c’est permis.',1],[168,'Les gens comme toi ne',['devraient pas être ici.'],'Atteinte à la dignité :','ce n’est pas acceptable.',0]].map(([y,a,l,c,d,ok],i)=>
      enf(26,y+74,{c:['#6A7FB5','#D9A441','#4A5568'][i],k:1.15,long:i===1,h:['ok','neutre','colere'][i],pe:i===1?PX:undefined,ch:i===1?CN:undefined})+bulle(126,y+10,[a,...l],38,y+36)+(ok?oui(204+14,y+64):non(218,y+64))+tx(270,y+30,c,i===2?10.5:11,ok?V:R)+tx(270,y+44,d,i===2?10.5:11,ok?V:R)).join(''),
    'Trois phrases : un goût et un débat sont acceptés, une atteinte à la dignité ne l’est pas');

  // ═══ 11. Harcèlement ═══
  const jours=(x,y,l,c)=>Array.from({length:10},(_,i)=>{const a=x+(i%5)*26,b=y+Math.floor(i/5)*22;return r(a,b,23,19,'#fff','stroke="#8B8376"')+(l.includes(i)?`<path d="M${a+6} ${b+4}l11 11M${a+17} ${b+4}l-11 11" stroke="${c}" stroke-width="3"/>`:'');}).join('');
  const dispute=svg(236,r(0,0,166,236,jaune)+r(174,0,166,236,lilas)+tx(83,19,'Dispute',13,'#8A5A00')+tx(257,19,'Harcèlement',13,'#5B3E8C')
    +enf(58,92,{c:'#4F8A45',h:'colere',k:1.1})+enf(108,92,{c:'#C77B30',h:'colere',k:1.1,pe:PM,ch:CN,long:1})
    +enf(200,92,{c:'#6A7FB5',h:'triste',k:1.1})+[252,284,316].map((x,i)=>enf(x,92,{c:['#8C2F39','#4A5568','#8A5BA0'][i],h:['colere','neutre','neutre'][i],k:1.1,long:i===1,ch:[CN,CB,CN][i]})).join('')
    +lig(83,112,['Les deux peuvent','se défendre.'])+lig(257,112,['Un élève est seul','face à un groupe.'])
    +jours(19,138,[6],'#8A5A00')+jours(193,138,[0,1,3,4,5,7,8],'#5B3E8C')+lig(83,198,['De temps en temps.','On peut se réconcilier.'])+lig(257,198,['Cela recommence souvent.','La victime a peur.']),
    'Comparaison entre une dispute et un harcèlement, avec deux semaines de calendrier');

  const triangle=svg(270,r(0,0,340,270,'#F6F5FB')
    +enf(170,62,{c:'#6A7FB5',k:1.2,h:'triste'})+bte(94,66,152,['La victime','jamais responsable'],bleu,B)
    +enf(54,206,{c:'#4A5568',k:1.2,h:'colere'})+bte(4,212,112,['L’auteur','doit arrêter'],'#EDEDF0','#4A5568')
    +enf(252,206,{c:'#D9A441',k:1.2,long:1,pe:PX,ch:CN,h:'neutre'})+enf(284,206,{c:'#6FA287',k:1.2,h:'neutre'})+bte(206,212,128,['Les témoins','un rôle essentiel'],jaune,'#B98A3E')
    +trait(128,108,70,148,'#4A5568')+lig(56,104,['Violences','répétées'],11,'#4A5568')
    +fleche(262,146,222,110,V,0,3.5)+lig(292,104,['Soutenir,','prévenir','un adulte'],11,V)+oui(292,84,.9)
    +fleche(228,186,82,186,R,0,3)+lig(155,206,['Rire, partager'],11,R)+tx(155,176,'cela l’encourage',11,R)+non(155,154,.9),
    'Triangle entre la victime, l’auteur et les témoins');

  const agir=svg(300,r(0,0,340,300,'#F3F8FC')+bte(8,8,156,['Je suis victime'],bleu,B)+bte(176,8,156,['Je suis témoin'],jaune,'#B98A3E')
    +[['Je parle à un adulte','de confiance.'],['En ligne, je ne réponds','pas. Je garde des preuves.'],['Je bloque et je signale','avec un adulte.']].map((l,i)=>fleche(86,33+i*57,86,50+i*57,B,0,2)+bte(8,51+i*57,156,l,'#fff',B)).join('')+fleche(86,204,86,221,B,0,2)
    +r(8,222,156,70,'#DDEEDB',`rx="9" stroke="${V}" stroke-width="2"`)+emoji(36,256,'📞',22)+tx(98,254,'3018',26,V)+lig(86,279,['gratuit et confidentiel'],11,V)
    +[['Je ne partage pas','la photo ou le message.'],['Je soutiens l’élève.']].map((l,i)=>fleche(254,33+i*57,254,50+i*57,'#8A5A00',0,2)+bte(176,51+i*57,156,l,'#fff','#B98A3E')).join('')
    +bulle(254,140,['Ce n’est pas normal,','je suis avec toi.'],216,196)+enf(208,246,{c:'#D9A441',long:1,pe:PX,ch:CN})+enf(238,246,{c:'#6A7FB5',h:'triste'})+fleche(252,232,278,232,V,0,3)+enf(304,246,{c:'#4C6A92',k:1.25,ch:CG})
    +lig(254,266,['Je montre le message','à un adulte.'],11,V),
    'Que faire si je suis victime ou si je suis témoin de harcèlement');

  // ═══ 12. Fraternité ═══
  const devise=svg(190,[[0,bleu,'Liberté',B],[115,jaune,'Égalité','#8A5A00'],[230,rose,'Fraternité',R]].map(([x,c,s,k])=>r(x,0,110,190,c)+tx(x+55,20,s,14,k)).join('')
    +enf(38,132,{c:'#4C6A92',k:1.15,long:1,d:[16,-44]})+enf(82,132,{c:'#6FA287',k:1.15,pe:PM,ch:CN})+bulle(54,32,['À mon avis…'],42,78)+lig(55,154,['Je donne mon avis,','les autres aussi.'],10.5)
    +r(138,34,64,42,'#F7E9C4',S)+tx(170,50,'RÈGLES',11,R)+`<path d="M148 58H192M148 66H192" stroke="#8B7A52" stroke-width="2.5"/>`+[140,170,200].map((x,i)=>enf(x,132,{c:['#C77B30','#6A7FB5','#8A5BA0'][i],long:i===2,pe:[PX,,PM][i],ch:[CN,CB,CN][i]})).join('')+lig(170,154,['Les mêmes règles','pour chaque élève.'],10.5)
    +enf(262,132,{c:'#D98A3A',k:1.15,d:[20,-25]})+enf(308,132,{c:'#4F8A45',k:1.15,long:1,g:[-20,-25],pe:PX,ch:CN})+coeur(285,66)+lig(285,154,['J’aide un élève,','j’accueille','un nouveau.'],10.5),
    'Trois scènes d’école : liberté, égalité, fraternité');

  const piece=(x,y)=>`<circle cx="${x}" cy="${y}" r="5.5" fill="#F2C230" stroke="#8A6A10" stroke-width="1.3"/>`;
  const secu=svg(226,r(0,0,340,226,'#F3F6EA')
    +enf(28,70,{c:'#2F3E5C'})+[0,1,2,3].map(i=>piece(50+i*12,56)).join('')+enf(28,124,{c:'#C77B30',long:1,pe:PM,ch:CN})+[0,1].map(i=>piece(50+i*12,110)).join('')+enf(28,178,{c:'#6FA287',ch:CB})+piece(50,164)
    +r(132,78,76,66,'#DDEFFA','rx="6" stroke="#4A4036" stroke-width="2"')+p('M126 78H214V70H126Z','#6A9CC4',S)+lig(170,104,['Sécurité','sociale'],12)+tx(170,136,'1945',12,R)
    +fleche(102,58,128,84,B,0,2.5)+fleche(80,112,126,112,B,0,2.5)+fleche(66,162,126,138,B,0,2.5)
    +fleche(212,92,238,68,V,0,2.5)+fleche(212,126,238,148,V,0,2.5)
    +r(246,64,76,22,'#fff',S)+p('M264 68H322V86H264Z','#9CC3E6',S)+`<path d="M246 54V92M322 64V92" stroke="#4A4036" stroke-width="2.5"/><circle cx="260" cy="58" r="8" fill="#E8BE98" stroke="#4A4036" stroke-width="1.3"/><circle cx="257.5" cy="58" r="1" fill="#222"/><circle cx="263" cy="58" r="1" fill="#222"/><path d="M252 57q0 -8 8 -8t8 8q-4 -4 -8 -4t-8 4Z" fill="#5A3A22"/>`+emoji(296,54,'💊',18)+emoji(318,54,'🩺',18)
    +enf(262,170,{c:'#8A5BA0',long:1,pe:PX,ch:CN})+r(253,128,9,5,'#F0E2C0','stroke="#8B8376"')+emoji(296,162,'🩹',18)
    +tx(284,108,'gros soins',10.5,V)+tx(284,188,'petits soins',10.5,V)
    +tx(170,18,'La solidarité : la fraternité en action',12.5)+lig(66,200,['Chacun cotise','selon ses moyens'],11,B)+lig(270,206,['Chacun reçoit','selon ses besoins'],11,V),
    'Des personnes versent plus ou moins de pièces à la Sécurité sociale, qui aide selon les besoins');

  const nouvelle=svg(218,r(0,0,340,104,'#E7E7EC')+r(0,110,340,108,vert)+r(0,84,340,20,'#CFCFD6')+r(0,196,340,22,'#CFE3B4')
    +tx(8,18,'Elle reste seule…',12,'#4A5568','start')+enf(54,98,{c:'#8A5BA0',h:'triste',long:1,pe:PM,ch:CN,k:1.15})+[226,260,294].map((x,i)=>enf(x,98,{c:['#C5352B','#D9A441','#4F8A45'][i],k:1.15,long:i===1,ch:[,CB,CN][i],pe:[,,PX][i]})).join('')+ballon(320,92)+bulle(132,24,['Je ne comprends','pas tout…'],67,56)
    +tx(8,128,'… et je vais vers elle.',12,V,'start')+enf(54,210,{c:'#8A5BA0',h:'joie',long:1,pe:PM,ch:CN,k:1.15,d:[17,-34]})+enf(104,210,{c:'#4F8A45',k:1.15,pe:PX,ch:CN,g:[-17,-34]})+bulle(222,116,['Bonjour ! Tu viens jouer ?','Comment dit-on « ballon »','dans ta langue ?'],118,161)+[268,302].map((x,i)=>enf(x,210,{c:['#C5352B','#D9A441'][i],k:.88,long:i===1,ch:[,CB][i]})).join('')+ballon(326,203),
    'Une nouvelle élève seule, puis un élève va vers elle et l’invite à jouer');

  // ═══ 13. Empathie ═══
  const emos=svg(262,[[0,0,'Tristesse',bleu,B,{c:'#6A7FB5',h:'triste',extra:'larme',long:1},['tête baissée,','larmes, silence'],['Je reste à côté.']],[173,0,'Colère',rose,R,{c:'#C5352B',h:'colere',ch:CN,pe:PM,g:[-15,-16],d:[15,-16]},['poings serrés,','voix forte'],['Je parle calmement.']],[0,133,'Peur',lilas,'#5B3E8C',{c:'#8A5BA0',h:'peur',g:[-10,-29],d:[10,-29],pe:PX,ch:CN},['corps tendu,','recul'],['Je rassure.']],[173,133,'Joie',jaune,'#8A5A00',{c:'#D9A441',h:'joie',long:1,ch:CB,g:[-18,-38],d:[18,-38]},['sourire,','énergie'],['Je la partage.']]].map(([x,y,s,c,k,o,l,a],i)=>r(x,y,167,129,c)
      +tx(x+118,y+24,s,13,k)+(i?enf(x+42,y+96,{...o,k:1.7}):`<g transform="rotate(0)">${enf(x+42,y+96,{...o,k:1.7})}</g>`)+lig(x+118,y+46,l,10.5)+fleche(x+118,y+66,x+118,y+84,k,0,2)+r(x+10,y+102,147,21,'#fff',`rx="7" stroke="${k}"`)+tx(x+83.5,y+116.5,a[0],11,k)).join('')
    +`<path d="M14 62q-5 5 0 10" fill="none"/>`+`<path d="M196 12l-5 -7M208 7v-6M222 12l5 -7" stroke="${R}" stroke-width="2.5" transform="translate(7 2)"/>`,'Quatre personnages : tristesse, colère, peur et joie, avec les signes et ce que je peux faire');

  const but=(y)=>`<path d="M268 ${y}V${y-52}H334V${y}" fill="none" stroke="#fff" stroke-width="5"/><path d="M268 ${y}V${y-52}H334V${y}" fill="none" stroke="#4A4036" stroke-width="1"/><path d="M279 ${y}V${y-50}M290 ${y}V${y-50}M301 ${y}V${y-50}M312 ${y}V${y-50}M323 ${y}V${y-50}M270 ${y-12}H332M270 ${y-25}H332M270 ${y-38}H332" stroke="#8B95A3" stroke-width=".8"/>`;
  const tir=svg(244,r(0,0,340,119,'#DDEFFA')+r(0,92,340,27,'#A9CF8C')+r(0,125,340,119,'#DDEFFA')+r(0,217,340,27,'#A9CF8C')+but(106)+but(231)+ballon(256,46)
    +tx(8,17,'Sans empathie',12.5,R,'start')+enf(214,112,{c:'#4C6A92',k:1.25,h:'triste',extra:'larme'})+enf(54,112,{c:'#4C6A92',k:1.25,h:'colere',pe:PM,ch:CN,d:[20,-26]})+bulle(136,22,['C’est ta faute','si on a perdu !'],68,57)+non(326,16)
    +tx(8,142,'Avec empathie',12.5,V,'start')+enf(186,237,{c:'#4C6A92',k:1.25})+enf(150,237,{c:'#4C6A92',k:1.25,pe:PM,ch:CN,d:[17,-30]})+bulle(69,154,['C’est dur de rater.','Tu viens rejouer ?'],139,186)+ballon(218,229)+oui(326,141),
    'Après un tir raté : un camarade accuse, puis un camarade réconforte');

  const conflit=svg(276,[[0,rose],[92,jaune],[184,vert]].map(([y,c])=>r(0,y,340,88,c)).join('')
    +num(1,16,18)+enf(120,84,{c:'#C5352B',h:'colere',d:[18,-20]})+ballon(147,64,9)+enf(174,84,{c:'#3F6FA8',h:'colere',g:[-18,-20],long:1,pe:PX,ch:CN})+bulle(74,10,['Je le veux !'],112,46)+bulle(222,10,['Moi aussi !'],182,46)+lig(272,64,['Chacun explique','ce qu’il veut.'],11,R)
    +num(2,16,110)+enf(164,176,{c:'#C5352B',h:'neutre'})+enf(212,176,{c:'#3F6FA8',h:'neutre',long:1,pe:PX,ch:CN})+bulle(90,112,['Tu voudrais jouer','au ballon ?'],154,142)+lig(282,136,['Chacun répète ce','que l’autre a dit.'],11,'#8A5A00')
    +num(3,16,202)+enf(62,268,{c:'#C5352B',h:'joie'})+ballon(90,262)+enf(118,268,{c:'#3F6FA8',h:'joie',long:1,pe:PX,ch:CN})+tx(90,212,'jouer ensemble',11,V)+tx(170,240,'ou',12)+`<circle cx="238" cy="240" r="19" fill="#fff" stroke="#4A4036" stroke-width="2"/><path d="M238 240V225M238 240L251 232.5" stroke="${R}" stroke-width="2.5"/>`+p('M238 240V223A17 17 0 0 1 252.7 231.5Z','#F2C230','opacity=".6"')+lig(298,237,['dix minutes','chacun'],11,V)+tx(262,206,'On cherche une solution.',11.5,V),
    'Deux élèves veulent le même ballon et trouvent une solution en trois étapes');

  // ═══ 14. Débat ═══
  const debat=svg(226,r(0,0,340,226,'#F3F6EA')+`<ellipse cx="170" cy="130" rx="106" ry="44" fill="#E2CFA3" stroke="#B98A3E" stroke-width="1.5"/>`
    +enf(170,78,{c:'#C5352B',k:1.2,long:1,d:[20,-32]})+enf(84,112,{c:'#3F6FA8',k:1.2,pe:PM,ch:CN,g:[-13,-22]})+`<circle cx="66" cy="84" r="11" fill="#fff" stroke="#4A4036" stroke-width="2"/><path d="M66 84V76M66 84H72" stroke="${R}" stroke-width="2"/><path d="M66 73v-4" stroke="#4A4036" stroke-width="3"/>`
    +enf(258,112,{c:'#8A5BA0',k:1.2,d:[13,-20]})+r(268,80,20,24,'#fff',S)+`<path d="M272 87h12M272 92h12M272 97h8" stroke="#8B8376" stroke-width="2"/>`
    +[[108,182,{c:'#D9A441',long:1,pe:PX,ch:CN}],[150,194,{c:'#4F8A45',d:[14,-46]}],[192,194,{c:'#C77B30',ch:CB,long:1}],[234,182,{c:'#6FA287',pe:PM,ch:CN}]].map(([x,y,o])=>enf(x,y,{...o,k:1.2})).join('')
    +enf(24,214,{c:'#4A5568',long:1,ch:CB})+enf(316,214,{c:'#4A5568',pe:PX,ch:CN})
    +bulle(266,8,['C’est à toi.'],184,30)
    +num(1,138,34)+num(2,106,60)+num(3,304,74)+num(4,171,212)+num(5,24,156)+num(5,316,156),'Une classe en cercle pour un débat, avec cinq rôles numérotés');

  const opinion=svg(226,r(0,0,340,226,'#F6F5FB')+tx(170,18,'Des ballons à chaque récréation ?',12.5)
    +[[30,bleu,B,'Opinion : ce que je pense',['Je pense que non.'],20,300],[98,jaune,'#8A5A00','Argument : la raison',['Les ballons prennent beaucoup de place,','certains n’osent plus traverser la cour.'],20,300],[170,vert,V,'Exemple : il illustre l’argument',['Hier, un élève de CP a été renversé.'],20,300]].map(([y,c,k,a,l,x,w])=>r(x,y,w,l.length>1?52:40,c,`rx="8" stroke="${k}" stroke-width="2"`)+tx(170,y+17,a,12,k)+lig(170,y+32,l,11)).join('')
    +fleche(150,71,150,96,N,0,2.5)+tx(200,88,'parce que…',11.5,R)+fleche(150,151,150,168,N,0,2.5)+tx(206,165,'par exemple…',11.5,R),'L’opinion s’appuie sur un argument, illustré par un exemple');

  const fin=svg(272,r(0,0,340,272,'#F3F8FC')+bte(10,8,150,['Arguments pour'],vert,V)+bte(180,8,150,['Arguments contre'],rose,R)+fleche(100,34,140,52,N,0,2)+fleche(240,34,200,52,N,0,2)
    +bte(70,54,200,['On note les points d’accord','et de désaccord.'])+fleche(170,93,170,110,N,0,2)
    +p('M170 112L240 138L170 164L100 138Z',jaune,S)+lig(170,135,['Il faut','décider ?'],11)
    +fleche(100,138,70,138,B)+tx(86,130,'NON',11,B)+bte(4,118,64,['On reste','en','désaccord'].slice(0,0).concat(['On se','respecte.']),'#fff',B)
    +fleche(170,164,170,182,V)+tx(192,178,'OUI',11,V)
    +r(40,184,178,80,vert,`rx="8" stroke="${V}" stroke-width="2"`)+tx(129,200,'On cherche un compromis',11.5,V)+enf(104,256,{c:'#C5352B',d:[22,-22],k:.95})+enf(150,256,{c:'#3F6FA8',g:[-22,-22],k:.95,long:1,pe:PX,ch:CN})
    +fleche(218,224,252,224,R)+tx(236,215,'sinon',11,R)+urne(272,246)+tx(292,202,'On vote.',12,R),'Schéma de la fin d’un débat : compromis ou vote');

  return {
    civisme:[
      {id:'emc-cm1-cantine',titre:'Mon intérêt ou l’intérêt général ?',avant:"Qu'est-ce que le civisme ?",svg:file},
      {id:'emc-cm1-papiers',titre:'Un petit papier, multiplié par tous',avant:'Seul ou ensemble',svg:papiers,note:'Dans une école de 200 élèves, chaque petit rectangle est un papier par terre.'},
      {id:'emc-cm1-seul',titre:'Civique, même sans témoin',avant:'Civisme, politesse et loi',svg:seul},
    ],
    'civilite-incivilites':[
      {id:'emc-cm1-incivilites',titre:'Trouve les quatre incivilités',avant:'Les incivilités',svg:bus,legende:['Écouter de la musique très fort','Bloquer la porte','Jeter un papier par terre','Ne pas ramasser la crotte de son chien']},
      {id:'emc-cm1-reagir',titre:'Une incivilité : que faire ?',avant:'Que faire face à une incivilité ?',svg:reagir},
      {id:'emc-cm1-message-clair',titre:'Le message clair en trois parties',avant:'Parler avec un message clair',svg:clair},
    ],
    'danger-alerter':[
      {id:'emc-cm1-dangers-maison',titre:'Six dangers dans la maison',avant:'Reconnaître un danger',svg:maisonD,legende:['Le feu','L’électricité','Les produits ménagers','Les médicaments','La fenêtre ouverte','L’eau bouillante']},
      {id:'emc-cm1-proteger',titre:'Protéger, alerter, secourir',avant:"Que faire en cas d'accident ?",svg:pas3,note:'Je déplace la personne seulement en cas de danger immédiat. Je fais seulement les gestes que j’ai appris.'},
      {id:'emc-cm1-alerte',titre:'Donner l’alerte par téléphone',avant:"Passer un message d'alerte",svg:message},
    ],
    'civisme-numerique':[
      {id:'emc-cm1-source',titre:'Quatre questions avant de croire',avant:'Chercher une information',svg:source},
      {id:'emc-cm1-photo',titre:'Le texte change le sens de l’image',avant:"L'émetteur, le récepteur, l'image",svg:photo},
      {id:'emc-cm1-serveurs',titre:'Le voyage d’une vidéo',avant:'La sobriété numérique',svg:serveurs},
    ],
    'publier-information':[
      {id:'emc-cm1-information',titre:'Information, opinion ou rumeur ?',avant:"Qu'est-ce qu'une information ?",svg:tri},
      {id:'emc-cm1-article',titre:'Du sujet à la publication',avant:'Écrire un article, pas à pas',svg:article,note:'Les six questions : qui, quoi, quand, où, comment, pourquoi. Je fais relire par un camarade, puis par un adulte.'},
      {id:'emc-cm1-emetteur',titre:'Émetteur et récepteurs',avant:'Émetteur et récepteurs',svg:classeP},
    ],
    'civisme-ecologique':[
      {id:'emc-cm1-robinet',titre:'L’eau gaspillée en se brossant les dents',avant:'Des écogestes',svg:robinet},
      {id:'emc-cm1-trois-r',titre:'Réduire, réutiliser, recycler',avant:'Réduire, réutiliser, recycler',svg:troisR,note:'On commence par réduire : le meilleur déchet est celui que l’on ne produit pas.'},
      {id:'emc-cm1-jardin',titre:'Le parking devient un jardin',avant:'Réfléchir à un choix',svg:jardin},
    ],
    'democratie-vote':[
      {id:'emc-cm1-suffrage',titre:'Direct ou indirect ?',avant:'Le suffrage direct',svg:suff},
      {id:'emc-cm1-vote',titre:'Le parcours de l’électeur',avant:'Comment se passe un vote ?',svg:vote,legende:['L’électeur montre sa carte d’identité, prend des bulletins et une enveloppe.','Seul dans l’isoloir, il met un bulletin dans l’enveloppe.','Il glisse l’enveloppe dans l’urne transparente.','Il signe la liste des électeurs.','À la fin, on compte les voix en public.']},
      {id:'emc-cm1-resultat',titre:'La majorité absolue, bulletin par bulletin',avant:'Lire un résultat',svg:resultat},
    ],
    'ddhc-articles':[
      {id:'emc-cm1-article-3',titre:'D’où vient le pouvoir ?',avant:'Article 3',svg:art3},
      {id:'emc-cm1-article-6',titre:'La loi, faite pour tous',avant:'Article 6',svg:art6,note:'Les citoyens participent à la loi eux-mêmes ou par leurs représentants, comme les députés.'},
      {id:'emc-cm1-article-16',titre:'Trois pouvoirs bien séparés',avant:'Article 16',svg:art16,note:'Ainsi, une seule personne n’a pas tout le pouvoir.'},
    ],
    'egalite-droits':[
      {id:'emc-cm1-equite',titre:'Aider chacun selon ses besoins',avant:'Égal ne veut pas dire identique',svg:equite,note:'Les deux élèves ont le même droit : apprendre à lire. L’équité permet à chacun de l’exercer.'},
      {id:'emc-cm1-stereotypes',titre:'Des idées toutes faites… et fausses',avant:'Les préjugés et les stéréotypes',svg:stereo},
      {id:'emc-cm1-trois-cas',titre:'Juste ou injuste ?',avant:'Inégalité, discrimination ou règle juste ?',svg:troisCas},
    ],
    'dignite-tolerance':[
      {id:'emc-cm1-dignite',titre:'Tous différents, la même dignité',avant:'La dignité de la personne humaine',svg:dignite},
      {id:'emc-cm1-droits-enfant',titre:'Des droits pour chaque enfant (1989)',avant:'Des textes importants',svg:droits},
      {id:'emc-cm1-limites',titre:'Ce qu’on accepte, ce qu’on refuse',avant:'Les limites de la tolérance',svg:limites},
    ],
    'harcelement-cyberviolences':[
      {id:'emc-cm1-dispute',titre:'Dispute ou harcèlement ?',avant:'Dispute ou harcèlement ?',svg:dispute,note:'Un exemple sur dix jours d’école. Une croix : un jour où cela arrive.'},
      {id:'emc-cm1-triangle',titre:'Les témoins peuvent tout changer',avant:'Le triangle du harcèlement',svg:triangle,note:'L’auteur répond de ses actes. Il peut aussi avoir besoin d’aide.'},
      {id:'emc-cm1-agir',titre:'Victime ou témoin : que faire ?',avant:'Que faire ?',svg:agir,note:'Parler n’est pas trahir. La victime n’est jamais responsable.'},
    ],
    fraternite:[
      {id:'emc-cm1-devise',titre:'La devise, à l’école',avant:'Les trois mots de la devise vont ensemble',svg:devise},
      {id:'emc-cm1-solidarite',titre:'Comment marche la Sécurité sociale ?',avant:"La fraternité organisée par l'État",svg:secu},
      {id:'emc-cm1-nouvelle',titre:'Accueillir une nouvelle élève',avant:'La fraternité de tous les jours',svg:nouvelle},
    ],
    empathie:[
      {id:'emc-cm1-emotions',titre:'Reconnaître quatre émotions',avant:'Reconnaître les émotions',svg:emos,note:'Ces signes ne sont pas une preuve. Le mieux est de demander.'},
      {id:'emc-cm1-tir',titre:'Sans empathie, avec empathie',avant:"Les étapes de l'empathie",svg:tir},
      {id:'emc-cm1-conflit',titre:'Un ballon pour deux',avant:'Régler un conflit',svg:conflit},
    ],
    'debat-regle':[
      {id:'emc-cm1-roles',titre:'Chacun son rôle',avant:'Les rôles',svg:debat,legende:['L’animatrice donne la parole.','Le gardien du temps surveille la durée.','Le secrétaire note les idées importantes.','Les participants donnent des idées et écoutent.','Les observateurs vérifient que les règles sont respectées.']},
      {id:'emc-cm1-opinion',titre:'Construire son avis',avant:'Opinion, argument, exemple',svg:opinion},
      {id:'emc-cm1-compromis',titre:'Comment finir un débat ?',avant:'Finir un débat',svg:fin},
    ],
  };
})();
