// Illustrations des cours CE2 (sciences) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['sciences-ce2']=(function(){
  const {svg,r,p,num,S,arbre,fleche,emoji,perso,cases}=ILLU;
  const N='#2B2B3A',ROUGE='#B3261E',VERT='#2F6B34',BLEU='#2C5F93',EAU='#A9D6EF',GRIS='#8B8790',BRUN='#8B6B4A';
  const T=(x,y,s,f=12,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const L=(d,c='#4A4036',e=1.5,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" ${o}/>`;
  const O=(x,y,q,f,o='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`;
  const E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const G=(x,y,c,k=1,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${c}</g>`;
  const fond=(h,c)=>r(0,0,340,h,c);
  const pan=(x,y,w,h,c='#F4F1E6')=>r(x,y,w,h,c,'stroke="#D5CDB8" rx="8"');
  const ROND='stroke-linecap="round" stroke-linejoin="round"';
  const soleil=(x,y,q=12)=>L([0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);return `M${(x+c*(q+3)).toFixed(1)} ${(y+s*(q+3)).toFixed(1)}L${(x+c*(q+8)).toFixed(1)} ${(y+s*(q+8)).toFixed(1)}`;}).join(''),'#E0A21B',2.5)+O(x,y,q,'#F7CB45','stroke="#C98E12" stroke-width="1.5"');
  const nuit=(x,y)=>O(x,y,12,'#3A3F5C')+p(`M${x+2} ${y-8}a8 8 0 1 0 6 12a7 7 0 0 1 -6 -12Z`,'#E9E4C8');
  const goutte=(x,y,k=1,c='#3E8FC4')=>p(`M${x} ${y-9*k}Q${x+8*k} ${y+1*k} ${x+5*k} ${y+5*k}Q${x} ${y+9*k} ${x-5*k} ${y+5*k}Q${x-8*k} ${y+1*k} ${x} ${y-9*k}Z`,c,'stroke="#2C5F93" stroke-width="1"');
  const croix=(x,y,k=9,e=3.5)=>L(`M${x-k} ${y-k}L${x+k} ${y+k}M${x+k} ${y-k}L${x-k} ${y+k}`,ROUGE,e,'stroke-linecap="round"');
  const coche=(x,y,k=1)=>L(`M${x-8*k} ${y}L${x-2*k} ${y+7*k}L${x+9*k} ${y-8*k}`,VERT,4*k,ROND);
  const feuille=(x,y,d,c='#5FA04E')=>p(`M${x} ${y}q${d*.4} ${-Math.abs(d)*.6} ${d} ${-Math.abs(d)*.25}q${-d*.4} ${Math.abs(d)*.6} ${-d} ${Math.abs(d)*.25}Z`,c,'stroke="#3A5A30" stroke-width="1"');
  const pot=(x,y,f='#C9774A')=>p(`M${x-15} ${y}H${x+15}L${x+11} ${y+22}H${x-11}Z`,f,S)+r(x-17,y-4,34,7,f,S);
  const plante=(x,y,h,c='#5FA04E',n=3,f=16,tige='#4F8A45',e=3)=>L(`M${x} ${y-4}V${y-h}`,tige,e)+Array.from({length:n},(_,i)=>{const q=y-h+(h-8)*i/n;return feuille(x,q,f,c)+feuille(x,q,-f,c);}).join('')+pot(x,y);
  const verre=(x,y,w,h,niv,eau=EAU,dans='')=>r(x,y+h-niv,w,niv,eau)+dans+L(`M${x} ${y}V${y+h}H${x+w}V${y}`,'#4A5A6A',2.2,'stroke-linejoin="round"');
  const nuage=(x,y,k=1,c='#fff')=>G(x,y,p('M-26 10a11 11 0 0 1 2 -21a15 14 0 0 1 27 -5a12 12 0 0 1 20 9a9 9 0 0 1 1 17Z',c,S),k);
  const glacon=(x,y,c=24)=>r(x-c/2,y-c,c,c,'#DDF1FB','stroke="#5B8DB0" stroke-width="1.5" rx="4"')+L(`M${x-c*.28} ${y-c*.45}V${y-c*.75}H${x-c*.02}`,'#fff',2.5,ROND);
  const chrono=(x,y,s,f=11)=>r(x-4,y-32,8,8,'#6B7079',S)+O(x,y,25,'#E4E6EA',S)+O(x,y,20,'#fff','stroke="#9AA0A6"')+T(x,y+4,s,f);
  const radiateur=(x,y,w=54,h=26)=>r(x,y,w,h,'#F1EEE6',S)+L(Array.from({length:Math.floor(w/9)-1},(_,i)=>`M${x+9+i*9} ${y+4}V${y+h-4}`).join(''),'#8B8790',2)+r(x+4,y+h,5,5,'#6B7079')+r(x+w-9,y+h,5,5,'#6B7079');
  const chaud=(x,y)=>L(`M${x} ${y}q-4 -4 0 -8t0 -8M${x+12} ${y}q-4 -4 0 -8t0 -8M${x+24} ${y}q-4 -4 0 -8t0 -8`,'#D9483B',2,ROND);
  // Thermomètre vertical : haut en (x,y), hauteur h, remplissage n (en pixels depuis le bas du tube).
  const thermo=(x,y,h,n)=>r(x-6,y,12,h,'#fff',S+' rx="6"')+O(x,y+h+4,10,'#D9483B',S)+r(x-3,y+h-n,6,n+4,'#D9483B');
  const assiette=(x,y,w=22)=>E(x,y,w,4,'#fff',S);

  // ── Démarche ──
  const demarche=svg(222,pan(6,6,106,102)+pan(117,6,106,102)+pan(228,6,106,102)+pan(44,114,124,102)+pan(173,114,124,102)
    +perso(40,98,'#6A7FB5')+T(66,62,'?',30,ROUGE)+glacon(90,98,20)
    +p('M134 48a18 16 0 0 1 24 -22a22 14 0 0 1 38 2a16 16 0 0 1 12 26a16 14 0 0 1 -18 16h-40a16 14 0 0 1 -16 -22Z','#fff',S)+O(144,84,4,'#fff',S)+O(138,95,2.5,'#fff',S)+glacon(172,44,13)+radiateur(150,46,44,14)
    +radiateur(236,72,38,20)+assiette(255,70,15)+glacon(255,68,14)+r(286,70,42,5,BRUN,S)+L('M291 75V97M323 75V97',BRUN,4)+assiette(307,68,15)+glacon(307,66,14)+G(282,42,chrono(0,0,''),.55)+L('M282 42V34',ROUGE,1.5)
    +T(106,136,'Résultats')+radiateur(60,148,40,18)+T(132,162,'8 min',14,ROUGE)+L('M54 176H158','#8B8790',1)+r(60,188,40,5,BRUN,S)+L('M65 193V208M95 193V208',BRUN,4)+T(132,202,'40 min',14,ROUGE)
    +radiateur(208,180,54,24)+assiette(235,178,20)+E(235,176,14,2.5,EAU)+chaud(223,170)+coche(276,150)
    +num(1,18,18)+num(2,129,18)+num(3,240,18)+num(4,56,126)+num(5,185,126),'Cinq étapes : la question, l’hypothèse, l’expérience avec deux glaçons, les résultats et la conclusion');
  const instruments=svg(208,[[6,6,106],[117,6,106],[228,6,106],[44,108,124],[173,108,124]].map(([x,y,w])=>pan(x,y,w,94)).join('')
    +L('M72 58L88 72',BRUN,7,ROND)+O(58,44,20,'#E6F3FA','stroke="#4A5A6A" stroke-width="4"')+emoji(58,52,'🐞',22)
    +r(127,50,86,18,'#F7E3A1',S)+L(Array.from({length:17},(_,i)=>`M${130+i*5} 50v${i%4?5:9}`).join(''),'#4A4036',1)+r(130,34,60,10,'#5FA04E',S+' rx="5"')+L('M130 30V50M190 30V50',ROUGE,1.2,'stroke-dasharray="2 2"')
    +r(247,48,68,5,'#B8BCC4',S)+r(252,53,58,23,'#E4E6EA',S)+r(258,57,46,15,'#CFE3C0','stroke="#5A6B50"')+T(281,69,'150 g')+emoji(281,45,'🍎',26)
    +thermo(92,118,48,24)+L('M100 126h7M100 136h7M100 146h7M100 156h7','#4A4036',1.2)+T(124,146,'°C',13)
    +chrono(235,152,'40 s')
    +T(59,92,'petit détail')+T(170,92,'longueur')+T(281,92,'masse')+T(106,195,'température')+T(235,195,'durée'),'Une loupe, une règle, une balance, un thermomètre et un chronomètre');
  const observation=svg(226,r(0,0,340,226,'#fff','stroke="#D5D0E0"')+T(170,24,'Une fleur',15)+L('M132 29H208',N,1.2)+T(300,24,'le 12 mai',11)
    +`<g fill="none" stroke="#4A4650" stroke-width="2" ${ROND}>${[0,60,120,180,240,300].map(a=>`<ellipse cx="0" cy="-22" rx="9" ry="14" transform="translate(120 78) rotate(${a})"/>`).join('')}<circle cx="120" cy="78" r="8"/><path d="M118 115Q114 160 120 212M122 115Q118 160 124 212M118 172Q84 168 74 142Q110 142 118 172M121 190Q156 186 164 158Q128 160 121 190M118 172L84 148M121 190L154 164"/></g>`
    +L('M152 66H228M121 136H228M158 168H228',N,1.2)+T(234,70,'pétale',13,N,'start')+T(234,140,'tige',13,N,'start')+T(234,172,'feuille',13,N,'start')
    +G(300,200,r(-34,-5,52,10,'#F2C230',S)+p('M18 -5L32 0L18 5Z','#F3DFC0',S)+p('M27 -2L32 0L27 2Z',N),1,-140)
    +num(1,112,20)+num(2,258,20)+num(3,288,66),'Dessin au crayon d’une fleur avec un titre, une date et les noms : pétale, tige, feuille');

  // ── Vivant ──
  const auto=(x,y,c)=>p(`M${x-27} ${y-5}V${y-13}H${x-20}L${x-14} ${y-21}H${x+6}L${x+14} ${y-13}H${x+25}V${y-5}Z`,c,S)+O(x-15,y-4,5,'#333')+O(x+14,y-4,5,'#333');
  const criteres=svg(260,fond(260,'#F6F3EA')+emoji(162,38,'🐈',32)+G(228,20,arbre(0,10),1.3)+auto(298,38,'#D9483B')+r(0,48,340,26,'#E3DCCB')
    +['se déplace','naît','se nourrit','respire','grandit','se reproduit','meurt'].map((s,i)=>{const y=66+i*25;return T(12,y,s,12.5,i?N:'#6B6570','start')+[162,228,298].map((x,k)=>(i?k<2:k!==1)?coche(x,y-5,.75):croix(x,y-5,5.5,2.8)).join('')+(i?L(`M8 ${y+8}H332`,'#D5CDB8',1):'');}).join('')
    +T(162,246,'vivant',13,VERT)+T(228,246,'vivant',13,VERT)+T(298,246,'non vivant',12,ROUGE),'Tableau : le chat et l’arbre ont tous les critères du vivant, la voiture n’en a aucun');
  const ligneO=(y,c,a,b)=>r(0,y,340,62,c)+T(8,y+36,a,12,N,'start')+fleche(192,y+30,236,y+30)+b;
  const familles=svg(260,ligneO(0,'#F9E6DC','animal',emoji(150,44,'🐑',34)+emoji(284,40,'🧶',30)+T(284,56,'laine',11))
    +ligneO(66,'#E6F3E4','végétal',G(150,88,arbre(0,10),1.9)+r(270,74,26,34,'#fff',S)+L('M275 83h16M275 90h16M275 97h16','#8FA6BD',1.5)+T(284,122,'papier',11))
    +ligneO(132,'#EEEAE0','minéral',p('M122 182Q150 140 178 182Z','#E3C276',S)+[[140,174],[150,164],[158,174],[148,178],[166,178]].map(a=>O(a[0],a[1],1.3,'#8B6B2B')).join('')+r(268,138,32,38,'#DDF1F8',S)+L('M274 152l10 -10M274 162l20 -19','#fff',3)+T(284,189,'vitre en verre',11))
    +ligneO(198,'#FFF4D2','élaboré par',T(8,250,'un être vivant',12,N,'start')+emoji(150,242,'🐝',32)+emoji(284,238,'🍯',30)+T(284,254,'miel',11)),'La laine vient du mouton, le papier de l’arbre, le verre du sable, le miel de l’abeille');
  const coton=(x,y)=>p(`M${x-34} ${y}a9 9 0 0 1 8 -14a11 10 0 0 1 18 -3a11 10 0 0 1 18 0a11 10 0 0 1 17 4a8 8 0 0 1 7 13Z`,'#fff','stroke="#9AA6B2" stroke-width="1.5"')+r(x-38,y-1,76,6,'#B8D4E6',S);
  const haricot=(x,y,a=0)=>G(x,y,p('M-11 2Q-12 -8 0 -8Q12 -8 11 2Q9 8 4 4Q0 1 -4 4Q-9 8 -11 2Z','#B9603F',S),1,a);
  const graine=svg(150,fond(150,'#F1F6EA')+[0,1,2].map(i=>pan(6+i*111,6,106,138,'#FAFBF4')).join('')
    +coton(59,104)+haricot(59,82)+goutte(34,46)+goutte(59,38)+goutte(84,46)
    +coton(170,104)+L('M178 84Q190 92 182 108','#A08A58',2.5,ROND)+haricot(170,80)
    +coton(281,104)+L('M281 84Q291 94 284 112M284 98l-9 9M286 96l9 8','#A08A58',2.5,ROND)+L('M281 82Q274 58 281 42','#4F8A45',4,ROND)+feuille(281,44,20)+feuille(281,44,-20)+haricot(281,82)
    +T(59,132,'coton humide',11)+T(170,132,'une racine sort',11)+T(281,132,'puis la tige',11)+num(1,18,18)+num(2,129,18)+num(3,240,18),'Une graine de haricot sur du coton humide : la racine sort, puis la tige');

  // ── Cycles de vie ──
  const oeuf=(x,y,k=1,c='#F7E6CC')=>G(x,y,p('M0 -17C10 -17 14 -3 14 3A14 13 0 0 1 -14 3C-14 -3 -10 -17 0 -17Z',c,S),k);
  const chaton=(x,y,k=1,o='')=>G(x,y,`<g ${o}>`+E(0,0,11,7,'#F2B56B',S)+O(-10,-4,6,'#F2B56B',S)+p('M-15 -7L-15 -13L-10 -10L-6 -13L-5 -7Z','#F2B56B',S)+L('M10 1q7 2 5 -5','#4A4036',2)+'</g>',k);
  const chatte=(x,y)=>L(`M${x+50} ${y-34}Q${x+74} ${y-42} ${x+62} ${y-70}`,'#4A4036',9,ROND)+L(`M${x+50} ${y-34}Q${x+74} ${y-42} ${x+62} ${y-70}`,'#E09A4A',6,ROND)+[-30,-16,26,40].map(d=>r(x+d-5,y-22,10,22,'#E09A4A',S+' rx="3"')).join('')+E(x+6,y-36,50,24,'#E09A4A',S)+O(x-46,y-54,18,'#E09A4A',S)+p(`M${x-62} ${y-62}L${x-61} ${y-82}L${x-50} ${y-71}ZM${x-30} ${y-62}L${x-31} ${y-82}L${x-42} ${y-71}Z`,'#E09A4A',S)+O(x-53,y-56,2,N)+O(x-40,y-56,2,N)+p(`M${x-49} ${y-50}h5l-2.5 3Z`,'#8C2F2A')
    +E(x+10,y-32,34,17,'#FBDDD8','stroke="#B3261E" stroke-width="1.5" stroke-dasharray="4 3"')+chaton(x-4,y-32,.8)+chaton(x+26,y-30,.8);
  const ovivi=svg(178,r(0,0,166,178,'#FFF6DC')+r(174,0,166,178,'#FBEBE6')+T(83,22,'Ovipare',15)+T(257,22,'Vivipare',15)
    +emoji(44,92,'🐔',52)+p('M88 120Q120 138 152 120Q150 138 120 138Q92 138 88 120Z','#C9A24A',S)+oeuf(105,116,.9)+oeuf(135,116,.9)+E(120,122,34,5,'#C9A24A')+emoji(122,82,'🐣',30)
    +chatte(250,134)+T(83,158,'Le petit se forme')+T(83,173,'dans un œuf pondu.')+T(257,158,'Le petit se forme dans')+T(257,173,'le ventre de sa mère.'),'À gauche la poule et ses œufs, à droite une chatte avec deux chatons dans le ventre');
  const rameau=(x,y,w=60)=>p(`M${x-w/2} ${y}Q${x} ${y-22} ${x+w/2} ${y}Q${x} ${y+20} ${x-w/2} ${y}Z`,'#7DB865','stroke="#3A5A30" stroke-width="1.2"')+L(`M${x-w/2} ${y}H${x+w/2}`,'#3A5A30',1);
  const quatre=(c,noms,alt,f)=>svg(244,fond(244,f)+c+fleche(214,54,262,82,ROUGE,5)+fleche(262,152,214,186,ROUGE,5)+fleche(126,186,78,152,ROUGE,5)+fleche(78,82,126,54,ROUGE,5)+T(170,118,'cycle',13,GRIS)+T(170,134,'de vie',13,GRIS)
    +T(170,80,noms[0],12)+T(290,146,noms[1],12)+T(170,236,noms[2],12)+T(55,146,noms[3],12),alt);
  const papillon=quatre(rameau(170,42,74)+[[158,36],[166,33],[174,35],[182,37],[162,42],[171,43]].map(a=>O(a[0],a[1],3.5,'#FFFBE2',S)).join('')
    +rameau(290,118,72)+[0,1,2,3,4].map(i=>O(268+i*10,107-(i%2)*4,7,i%2?'#F2C230':'#8FBF4A',S)).join('')+O(318,103,7.5,'#4A4036')+O(320,101,1.6,'#fff')
    +L('M134 168H206',BRUN,6,ROND)+L('M170 170V176','#4A4036',2)+p('M170 175Q184 184 181 200Q177 214 170 220Q163 214 159 200Q156 184 170 175Z','#A9B55C',S)+L('M160 190Q170 195 180 190M160 200Q170 205 180 200','#5E6B2A',1.5)
    +emoji(50,124,'🦋',44),['œufs','chenille','chrysalide','papillon adulte'],'Cycle du papillon : œufs, chenille, chrysalide, papillon adulte','#F1F6EA');
  // Grenouille vue de dessus. q : longueur de la queue ; m : pattes.
  const gren=(x,y,k,q,m)=>G(x,y,(q?p(`M-5 12Q0 ${12+q*1.3} 0 ${14+q}Q1 ${12+q*1.3} 5 12Z`,'#5A7F3E',S):'')+(m?L('M-10 8L-22 2L-20 18L-28 20M10 8L22 2L20 18L28 20M-9 -6L-19 -12L-22 -4M9 -6L19 -12L22 -4','#4A4036',6,ROND)+L('M-10 8L-22 2L-20 18L-28 20M10 8L22 2L20 18L28 20M-9 -6L-19 -12L-22 -4M9 -6L19 -12L22 -4','#6FA03E',3.5,ROND):'')+E(0,0,12,17,m?'#6FA03E':'#5F6B45',S)+O(-6,-13,3.5,'#F7E38A',S)+O(6,-13,3.5,'#F7E38A',S)+O(-6,-14,1.5,N)+O(6,-14,1.5,N),k);
  const grenouille=quatre(E(170,44,42,20,EAU)+[[152,40],[163,35],[175,37],[187,41],[158,50],[170,48],[182,52]].map(a=>O(a[0],a[1],6.5,'#EAF6FB','stroke="#5B8DB0"')+O(a[0],a[1],2.3,N)).join('')
    +E(290,112,42,24,EAU)+G(300,112,gren(0,0,.75,32,0),1,90)
    +E(170,196,42,26,EAU)+gren(170,190,.85,14,1)+gren(50,108,1.15,0,1),['œufs','têtard','jeune grenouille','grenouille adulte'],'Cycle de la grenouille : œufs, têtard avec une queue, jeune grenouille avec pattes et bout de queue, grenouille adulte sans queue','#EFF5E6');

  // ── Végétaux ──
  const fleurT=(x,y,k=1)=>G(x,y,[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-9" rx="4.5" ry="8" transform="rotate(${a})" fill="#F7D33E" stroke="#A8840F"/>`).join('')+O(0,0,4,'#C98E12'),k);
  const tomate=(x,y,k=1)=>G(x,y,O(0,0,14,'#D9483B',S)+p('M0 -11L-8 -14L-3 -16L0 -20L3 -16L8 -14Z','#4F8A45'),k);
  const coupe=(x,y,k=1)=>G(x,y,O(0,0,14,'#D9483B',S)+O(0,0,10.5,'#F08A78')+[[-5,-4],[5,-4],[-5,5],[5,5],[0,-7],[0,7]].map(a=>E(a[0],a[1],1.6,2.3,'#FFF3C4','stroke="#8A6A10" stroke-width=".7"')).join(''),k);
  const racines=(x,y,k=1)=>G(x,y,L('M0 0V42M0 8Q-18 14 -26 32M0 8Q18 14 28 30M0 20Q-10 26 -12 44M0 20Q12 26 14 42','#EBD9B0',3.5,ROND),k);
  const parties=svg(262,fond(190,'#E4F2FA')+r(0,190,340,72,'#9A7248')+racines(170,190,1.25)+L('M170 190V46M170 130Q200 122 222 100M170 84Q146 70 134 62','#4F8A45',5,ROND)
    +feuille(170,160,-62)+feuille(170,112,-54)+feuille(170,158,56)+feuille(170,72,40)+fleurT(170,42,1.5)+fleurT(132,60,1.1)+tomate(226,108,1.15)+coupe(290,112,1.5)+L('M246 109H264',ROUGE,1.5,'stroke-dasharray="3 2"')+T(290,148,'coupé',11)
    +soleil(36,34,12)+num(1,222,226)+L('M212 226L200 224',ROUGE,1.5)+num(2,190,142)+L('M181 141H173',ROUGE,1.5)+num(3,96,108)+num(4,206,38)+num(5,226,82),'Un plant de tomate avec ses racines dans la terre, sa tige, ses feuilles, ses fleurs et son fruit');
  const cycPl=svg(268,fond(268,'#F1F6EA')
    +E(170,40,11,15,'#F0DDA8',S)+L('M165 34Q170 30 175 34','#B89B55',1.5)+T(170,72,'graine')
    +r(252,106,68,16,'#9A7248')+E(286,106,8,6,'#F0DDA8',S)+L('M286 110V121M286 116l-6 5M286 116l6 4','#F7EAC8',2.5,ROND)+L('M286 101Q282 92 286 84','#4F8A45',3.5,ROND)+T(286,138,'elle germe')
    +r(208,232,68,10,'#9A7248')+L('M242 232V186','#4F8A45',3.5)+feuille(242,218,20)+feuille(242,218,-20)+feuille(242,198,18)+feuille(242,198,-18)+T(242,258,'la plante grandit')
    +r(64,232,68,10,'#9A7248')+L('M98 232V180','#4F8A45',3.5)+feuille(98,218,20)+feuille(98,218,-20)+fleurT(98,180,1.2)+T(98,258,'elle fleurit')
    +coupe(54,100,1.5)+T(54,138,'fruit et graines')
    +fleche(196,46,258,76,ROUGE,6)+fleche(284,146,262,182,ROUGE,5)+fleche(198,212,144,212,ROUGE,4)+fleche(74,184,56,148,ROUGE,5)+fleche(82,76,144,46,ROUGE,6),'Cycle : la graine germe, la plante grandit, elle fleurit, le fruit contient de nouvelles graines');
  const plAB=svg(222,r(0,0,166,222,'#FFF6D6')+r(174,0,166,222,'#5A5F7A')+T(24,26,'A',18)+T(198,26,'B',18,'#fff')+soleil(132,28,11)+nuit(308,26)
    +goutte(83,24,1)+goutte(257,24,1)+T(83,48,'eau',11)+T(257,48,'eau',11,'#fff')
    +plante(83,150,84,'#5FA04E',3,26,'#4F8A45',5)+L('M257 146Q254 112 262 92','#C9B25A',3)+feuille(256,118,20,'#E3CF5A')+feuille(256,122,-20,'#E3CF5A')+L('M262 92Q272 96 274 108','#C9B25A',2)+feuille(261,96,-16,'#E3CF5A')+pot(257,150)
    +T(83,192,'avec lumière',13)+T(257,192,'dans le noir',13,'#fff')+T(83,210,'verte et solide',12)+T(257,210,'jaune et fragile',12,'#fff'),'Deux plantes arrosées : A à la lumière est verte, B dans le noir est jaune');

  // ── Régimes et chaînes ──
  const touffe=(x,y)=>L(`M${x-10} ${y}q-2 -12 -7 -16M${x-5} ${y}v-20M${x} ${y}q0 -14 3 -22M${x+5} ${y}q0 -10 6 -17M${x+10} ${y}q2 -8 7 -12`,'#4F8A45',3,ROND);
  const regimes=svg(246,[['Végétarien','#E6F3E4'],['Carnivore','#F9E3DD'],['Omnivore','#FFF4D2']].map(([s,c],i)=>r(0,i*83,340,80,c)+T(8,i*83+17,s,13,N,'start')+T(112,i*83+50,'mange',11)).join('')
    +emoji(52,66,'🐄',40)+touffe(164,66)+feuille(184,62,24)+emoji(52,149,'🦁',40)+emoji(168,148,'🦓',34)+emoji(52,232,'🐗',40)+emoji(158,231,'🌰',24)+emoji(190,231,'🐛',24)
    +p('M246 46V24Q246 16 254 19Q261 23 268 19Q276 15 283 19Q291 16 291 24V46Q290 64 284 64Q279 64 277 52Q268 46 260 52Q258 64 253 64Q247 64 246 46Z','#fff',S)+T(312,40,'plate',11)+T(268,12,'molaire',10)
    +p('M252 100Q268 94 282 100Q282 130 262 154Q258 130 252 100Z','#fff',S)+T(306,132,'pointue',11)+T(268,95,'canine',10)
    +T(276,212,'des végétaux',11)+T(276,228,'et des animaux',11),'La vache mange de l’herbe, le lion mange des animaux, le sanglier mange les deux');
  const chaine=svg(122,fond(122,'#F1F6EA')+['🥬','🐌','🦔','🦊'].map((e,i)=>emoji(38+i*88,62,e,36)).join('')+['salade','escargot','hérisson','renard'].map((s,i)=>T(38+i*88,84,s,12)).join('')+[0,1,2].map(i=>fleche(66+i*88,48,100+i*88,48,ROUGE,0,3)).join('')+T(170,110,'→ se lit « est mangé par »',13,ROUGE),'salade, escargot, hérisson, renard, reliés par des flèches');
  const rang=(y,l)=>l.map(([e,n,x])=>Array.from({length:n},(_,i)=>emoji(x+(i%2)*28-(n>1?14:0),y+Math.floor(i/2)*28-(n>2?14:0),e,24)).join('')).join('');
  const maillon=svg(224,r(0,0,340,108,'#F1F6EA')+r(0,114,340,110,'#FBEDE4')+T(8,18,'Avant',13,N,'start')+T(8,132,'Plus d’escargots',13,N,'start')
    +rang(62,[['🥬',2,56],['🐌',4,170],['🦔',2,284]])+fleche(94,54,130,54)+fleche(210,54,246,54)+T(56,98,'salades')+T(170,98,'escargots')+T(284,98,'hérissons')
    +rang(176,[['🥬',4,56],['🦔',1,284]])+`<g opacity=".35">${rang(176,[['🐌',4,170]])}</g>`+croix(170,166,22,5)
    +T(56,214,'moins attaquées',11,VERT)+T(284,206,'moins à manger',11,ROUGE),'Sans escargots, les salades sont moins attaquées et les hérissons ont moins à manger');

  // ── Milieux ──
  const roseau=(x,y,h)=>L(`M${x} ${y}V${y-h}`,'#5E8A3E',3)+r(x-3.5,y-h-6,7,20,'#7A5230','rx="3"')+L(`M${x} ${y-4}Q${x-10} ${y-h*.5} ${x-13} ${y-h*.7}M${x} ${y-4}Q${x+9} ${y-h*.4} ${x+13} ${y-h*.6}`,'#6FA03E',3,ROND);
  const libellule=(x,y)=>G(x,y,E(-7,-9,4,13,'#D6EEF7','stroke="#4A5A6A" transform="rotate(-25 -7 -9)"')+E(6,-9,4,13,'#D6EEF7','stroke="#4A5A6A" transform="rotate(25 6 -9)"')+r(-24,-2,34,4,'#2F7FA8','rx="2"')+O(12,0,5,'#2F7FA8',S));
  const tetard=(x,y,a=0,k=.55)=>G(x,y,gren(0,0,k,30,0),1,a);
  const mare=svg(232,fond(96,'#DDEFFA')+r(0,84,340,148,'#B9D78C')+p('M30 110Q60 94 170 94T314 112V190Q300 224 170 224T26 190Z','#9CCBE6','stroke="#5B8DB0" stroke-width="2"')
    +roseau(38,128,72)+roseau(56,122,86)+roseau(20,132,58)+libellule(128,44)+emoji(216,116,'🦆',40)+L('M70 214Q62 200 70 186T68 164M86 218Q78 202 86 190T84 170M104 220Q96 208 104 196T100 180','#3F7F4A',4,ROND)
    +tetard(150,168,90)+tetard(186,186,70)+tetard(190,150,110)
    +O(278,186,25,'#E3F4EC','stroke="#4A5A6A" stroke-width="4"')+L('M297 204L314 222',BRUN,7,ROND)+E(270,180,7,4,'#8FBF4A','stroke="#3A5A30"')+L('M284 194q4 -5 8 0','#8C4A7A',2.5,ROND)+L('M266 196l8 3M270 193l1 9','#3A5A30',1.5)+O(288,178,3,'#E0A21B',S)
    +num(1,84,58)+num(2,120,200)+num(3,166,146)+num(4,158,40)+num(5,246,88)+num(6,278,146),'Une mare avec des roseaux, des algues, des têtards, une libellule, un canard et une loupe qui montre des êtres minuscules');
  const ver=(x,y)=>L(`M${x} ${y}q8 -8 15 0t15 0t14 -3`,'#8C4A42',8,ROND)+L(`M${x} ${y}q8 -8 15 0t15 0t14 -3`,'#E39A8C',5,ROND);
  const liens=svg(258,[[4,4,'Se nourrir','#E8F1F9'],[172,4,'S’abriter','#E6F3E4'],[4,132,'Se reproduire','#FBEAF0'],[172,132,'Nettoyer','#F4ECDD']].map(([x,y,s,c])=>pan(x,y,164,122,c)+T(x+82,y+18,s,13)).join('')
    +emoji(48,82,'🐸',38)+L('M52 78Q84 78 112 60',ROUGE,4,ROND)+emoji(126,64,'🦗',26)+T(86,114,'elle mange un insecte',11)
    +r(246,64,14,36,'#7A5230',S)+O(253,54,26,'#4F8A45',S)+O(228,64,16,'#4F8A45',S)+O(280,64,16,'#4F8A45',S)+p('M236 58Q253 78 270 58Z','#A9824A',S)+emoji(253,58,'🐦',20)+T(254,114,'un nid dans l’arbre',11)
    +emoji(36,210,'🌸',34)+emoji(134,210,'🌸',34)+fleche(50,182,120,182,ROUGE,-7,2.2,'stroke-dasharray="4 3"')+emoji(86,186,'🐝',24)+[[76,194],[84,197],[92,194],[100,198]].map(a=>O(a[0],a[1],2.2,'#E0A21B')).join('')+T(86,242,'du pollen transporté',11)
    +r(176,204,156,22,'#8A6238')+emoji(196,203,'🍂',24)+emoji(226,203,'🍂',24)+emoji(308,204,'🍄',26)+ver(248,216)+T(254,242,'un sol plus riche',11),'Quatre liens : la grenouille mange un insecte, l’oiseau niche dans l’arbre, l’abeille transporte le pollen, le ver et le champignon transforment les feuilles mortes');
  const cloporte=(x,y,k=1)=>G(x,y,L('M-8 5v5M-3 6v5M2 6v5M7 5v5','#4A4036',1.5)+p('M-13 6Q-12 -8 0 -8Q12 -8 13 6Z','#8A929C',S)+L('M-7 -6V6M-1 -8V6M5 -7V6','#5C636C',1.2)+L('M13 2l6 -5','#4A4036',1.3),k);
  const fMorte=(x,y,a)=>G(x,y,p('M-13 0Q0 -10 13 0Q0 10 -13 0Z','#C9803A','stroke="#6B4A2B"')+L('M-13 0H16','#6B4A2B',1.2),1,a);
  const terrarium=svg(206,fond(206,'#F4F1E6')+r(40,160,260,32,'#7A5230')+r(40,30,260,130,'#E9F5FA')+L('M226 164V84','#4F8A45',4)+feuille(226,92,32)+feuille(226,92,-32)+feuille(226,118,34)+feuille(226,118,-34)+feuille(226,142,26)+feuille(226,142,-26)+L('M226 162v14M226 166l-10 10M226 166l10 10','#EBD9B0',2.5,ROND)
    +fMorte(74,154,-8)+fMorte(104,156,12)+fMorte(134,152,-14)+fMorte(160,156,6)+cloporte(90,142,1.15)+cloporte(146,138,1.15)+cloporte(276,151,1)
    +fleche(120,182,206,182,'#F7EAC8',0,3)+r(40,30,260,162,'none','stroke="#4A5A6A" stroke-width="3" rx="3"')+[90,130,170,210,250].map(x=>r(x,28,10,4,'#F4F1E6')).join('')
    +num(1,60,177)+num(2,58,132)+num(3,118,116)+L('M111 123L98 132M125 123L138 130',ROUGE,1.5)+num(4,272,84),'Un terrarium avec de la terre, des feuilles mortes, des cloportes et une plante');

  // ── Éco-gestes ──
  const seau=(x,y)=>p(`M${x-28} ${y-46}H${x+28}L${x+21} ${y}H${x-21}Z`,'#DDE6EE',S)+p(`M${x-26} ${y-38}H${x+26}L${x+20} ${y-2}H${x-20}Z`,'#6FB4DE')+L(`M${x-28} ${y-46}Q${x} ${y-76} ${x+28} ${y-46}`,'#4A5A6A',2);
  const robinet=svg(172,fond(172,'#E8F1F9')+r(16,40,58,12,'#AEB5BE',S)+p('M62 40H78Q90 40 90 54V62H76V54Q76 52 72 52H62Z','#AEB5BE',S)+r(34,30,22,10,'#D9483B',S)+r(77,62,12,70,'#6FB4DE')+p('M36 126H130Q126 152 104 152H62Q40 152 36 126Z','#fff',S)+E(83,128,30,4,'#6FB4DE')
    +chrono(44,96,'2 min',11)+fleche(138,104,166,104)+seau(204,118)+seau(290,118)+T(247,104,'+',20)+T(204,102,'12 L',14)+T(290,102,'12 L',14)+T(204,140,'1re minute',11)+T(290,140,'2e minute',11)+T(247,162,'12 × 2 = 24 litres',14,ROUGE),'Un robinet ouvert pendant 2 minutes remplit deux seaux de 12 litres');
  const bottle=(x,y,c='#CFE8F4',k=1)=>G(x,y,r(-4,-52,8,6,'#3E8FC4',S)+p('M-4 -46H4V-40Q12 -36 12 -28V0H-12V-28Q-12 -36 -4 -40Z',c,S),k);
  const bocal=(x,y)=>r(x-16,y-34,32,34,'#E6F3F8',S+' rx="4"');
  const trois=svg(266,[['Réduire','#E6F3E4'],['Réutiliser','#FFF4D2'],['Recycler','#E8F1F9']].map(([s,c],i)=>r(0,i*89,340,86,c)+T(8,i*89+18,s,14,N,'start')+num(i+1,324,i*89+15)).join('')
    +[60,92,124].map(x=>bottle(x,78,'#CFE8F4',.9)+croix(x,56,8,3)).join('')+fleche(150,52,186,52)+r(214,34,26,44,'#5E9A58',S+' rx="7"')+r(220,24,14,10,'#3C3A45',S)+T(276,62,'une gourde',11)
    +bocal(92,166)+r(78,126,28,7,'#D9483B',S)+r(77,144,30,16,'#F2A0A0')+emoji(92,158,'🍓',15)+fleche(150,144,186,144)+[[217,'#D9483B',-6],[223,'#F2C230',-2],[230,'#3E8FC4',2],[237,'#5E9A58',6]].map(([x,c,a])=>G(x,140,r(-2.5,-22,5,34,c,S)+p('M-2.5 -22L0 -29L2.5 -22Z','#F3DFC0',S),1,a)).join('')+bocal(227,166)+T(290,154,'des crayons',11)
    +bottle(60,256,'#8FC79A',.9)+fleche(82,234,106,234)+p('M118 218H162L157 258H123Z','#3F7F4A',S)+r(114,211,52,8,'#2F6B34',S)+T(140,243,'verre',11,'#fff')+fleche(172,234,206,234)+bottle(228,256,'#B9E0C0',.9)+bocal(262,256)+T(306,232,'nouveaux',11)+T(306,246,'objets',11),'Réduire : une gourde remplace des bouteilles. Réutiliser : un bocal range des crayons. Recycler : le verre trié devient de nouveaux objets');
  const piece=(y,mal)=>r(0,y,340,124,mal?'#FBE9E6':'#E6F3E4')+r(0,y+104,340,20,'#D9C4A0')+L(`M96 ${y}V${y+16}`,'#4A4036',2)+(mal?p(`M78 ${y+32}L50 ${y+74}H142L114 ${y+32}Z`,'#FFE98A','opacity=".7"'):'')+p(`M84 ${y+32}L90 ${y+16}H102L108 ${y+32}Z`,'#6A7FB5',S)+O(96,y+34,5,mal?'#FFD83A':'#D5D5DB',S)
    +r(178,y+14,60,46,'#BFE3F7',S)+soleil(208,y+34,7)+(mal?p(`M178 ${y+14}L160 ${y+22}V${y+68}L178 ${y+60}Z`,'#E4F2FA',S)+p(`M238 ${y+14}L256 ${y+22}V${y+68}L238 ${y+60}Z`,'#E4F2FA',S):L(`M208 ${y+14}V${y+60}`,'#4A4036',3))+radiateur(182,y+74,54,24)+chaud(186,y+72)
    +r(276,y+52,52,34,'#3C3A45',S)+(mal?r(280,y+56,44,26,'#7FC4F0')+p(`M297 ${y+62}L309 ${y+69}L297 ${y+76}Z`,'#fff'):'')+r(299,y+86,6,8,'#3C3A45')+r(270,y+94,64,10,BRUN,S)
    +num(1,126,y+22)+num(2,272,y+20)+L(`M262 ${y+21}L240 ${y+26}`,ROUGE,1.5)+num(3,312,y+36)+(mal?croix(20,y+24)+T(40,y+94,'gaspillage',11,ROUGE):coche(20,y+22)+T(40,y+94,'économie',11,VERT));
  const energie=svg(254,piece(0,1)+piece(130,0),'Deux pièces : en haut lampe allumée, fenêtre ouverte et écran allumé ; en bas lampe éteinte, fenêtre fermée et écran éteint');

  // ── Corps ──
  const os=(d,e=6)=>L(d,'#4A4036',e+3,ROND)+L(d,'#FBF3DC',e,ROND);
  const deux=(f)=>f(0)+`<g transform="translate(340 0) scale(-1 1)">${f(1)}</g>`;
  const joint=(x,y)=>O(x,y,4.5,ROUGE,'stroke="#fff" stroke-width="1.2"');
  const squel=svg(332,fond(332,'#EEF1F8')+deux(()=>os('M166 70L140 74',4)+[0,1,2,3,4].map(i=>L(`M168 ${84+i*11}Q${141-(i<3?i*2:6-i*2)} ${80+i*11} ${146-(i<3?i:4-i)} ${94+i*11}Q150 ${101+i*11} 163 ${98+i*11}`,'#4A4036',5)+L(`M168 ${84+i*11}Q${141-(i<3?i*2:6-i*2)} ${80+i*11} ${146-(i<3?i:4-i)} ${94+i*11}Q150 ${101+i*11} 163 ${98+i*11}`,'#FBF3DC',2.8)).join('')
      +os('M138 78L126 128')+os('M126 130L113 174',5)+os('M112 178L107 192M112 178L113 194',3)+os('M156 186L151 242',8)+os('M151 246L150 302',6)+os('M150 306L138 310',5))
    +p('M143 166Q156 160 170 168Q184 160 197 166Q196 186 184 190Q170 180 156 190Q144 186 143 166Z','#FBF3DC',S)
    +L('M170 58V172','#4A4036',9,'stroke-dasharray="6 2"')+L('M170 58V172','#FBF3DC',6,'stroke-dasharray="6 2"')
    +p('M152 30A18 18 0 0 1 188 30Q188 40 181 44V53H159V44Q152 40 152 30Z','#FBF3DC',S)+E(163,33,4,5,'#4A4036')+E(177,33,4,5,'#4A4036')+L('M163 48H177M167 45V51M173 45V51','#4A4036',1.2)
    +deux(()=>joint(138,76)+joint(126,129)+joint(113,176)+joint(156,184)+joint(151,244)+joint(150,304))+joint(170,62)
    +L('M78 28H150M62 106H142M76 156H164M74 214H148','#4A4036',1.2)
    +T(74,32,'crâne',12,BLEU,'end')+T(58,110,'côtes',12,BLEU,'end')+T(72,153,'colonne',12,BLEU,'end')+T(72,167,'vertébrale',12,BLEU,'end')+T(70,218,'fémur',12,BLEU,'end')
    +L('M176 62H262M208 76L262 84M220 129H262M233 176H262M190 184L262 206M195 244H262M196 304H262',ROUGE,1.2)
    +[['cou',66],['épaule',88],['coude',133],['poignet',180],['hanche',210],['genou',248],['cheville',308]].map(([s,y])=>T(266,y,s,12,ROUGE,'start')).join('')+T(54,326,'os',13,BLEU)+T(284,326,'articulations',13,ROUGE),'Squelette de face : à gauche le nom de quatre os, à droite sept articulations marquées par un point rouge');
  // Muscle en fuseau de (x1,y1) à (x2,y2), renflé de w pixels.
  const mus=(x1,y1,x2,y2,w,c)=>{const a=(x1+x2)/2,b=(y1+y2)/2,l=Math.hypot(x2-x1,y2-y1),u=-(y2-y1)/l*w,v=(x2-x1)/l*w;return p(`M${x1} ${y1}Q${(a+u).toFixed(1)} ${(b+v).toFixed(1)} ${x2} ${y2}Q${(a-u).toFixed(1)} ${(b-v).toFixed(1)} ${x1} ${y1}Z`,c,S);};
  const tendon=d=>L(d,'#4A4036',4.5,ROND)+L(d,'#fff',2.5,ROND);
  const RC='#C8443A',RR='#F0B0A8';
  const bras=svg(246,r(0,0,166,246,'#E8F1F9')+r(174,0,166,246,'#F6EFE6')+T(83,20,'Le bras se plie',13)+T(257,20,'Le bras se tend',13)
    +os('M62 54L62 146',9)+os('M62 150L128 104',7)+O(136,98,9,'#E8BE98',S)+tendon('M68 52L74 64M79 112L80 136')+mus(74,62,79,116,24,RC)+tendon('M55 54L50 64M48 128L54 152')+mus(50,62,48,130,10,RR)+joint(62,148)
    +fleche(136,164,146,122,ROUGE,8)+num(1,112,76)+L('M102 78L90 84',ROUGE,1.5)+num(2,24,96)+L('M34 96H44',ROUGE,1.5)+num(3,106,154)+L('M100 146L83 134',ROUGE,1.5)
    +os('M234 54L234 130',9)+os('M234 134L262 204',7)+O(266,213,9,'#E8BE98',S)+tendon('M240 52L244 62M248 122L247 150')+mus(244,60,248,124,10,RR)+tendon('M227 54L220 66M221 116L227 138')+mus(220,64,221,118,24,RC)+joint(234,132)
    +fleche(304,138,282,202,ROUGE,8)+num(1,272,88)+L('M262 89L254 91',ROUGE,1.5)+num(2,188,88)+L('M198 88H206',ROUGE,1.5)
    +T(83,216,'le biceps est court',11)+T(83,230,'et gonflé',11)+T(212,222,'le triceps',11)+T(212,236,'est gonflé',11),'À gauche le biceps contracté plie le bras ; à droite le triceps contracté tend le bras');
  const pouls=(x,y,n,w)=>L(`M${x} ${y}`+Array.from({length:n},()=>{const q=w/n;return `h${(q*.4).toFixed(1)}l${(q*.15).toFixed(1)} -16l${(q*.2).toFixed(1)} 24l${(q*.15).toFixed(1)} -8h${(q*.1).toFixed(1)}`;}).join(''),ROUGE,2,ROND);
  const coureur=(x,y)=>L(`M${x} ${y-44}L${x-8} ${y-24}L${x+12} ${y-14}L${x+6} ${y}M${x-8} ${y-24}L${x-14} ${y-10}L${x-30} ${y-10}`,'#4A4F66',7,ROND)+L(`M${x+6} ${y-64}L${x-3} ${y-32}`,'#D9773F',15,ROND)+L(`M${x+6} ${y-62}L${x+20} ${y-50}L${x+30} ${y-60}M${x+4} ${y-62}L${x-14} ${y-56}L${x-18} ${y-42}`,'#E8BE98',5.5,ROND)+O(x+12,y-82,10,'#E8BE98',S)+p(`M${x+2} ${y-82}Q${x+2} ${y-94} ${x+13} ${y-93}Q${x+20} ${y-92} ${x+21} ${y-86}Q${x+10} ${y-88} ${x+2} ${y-82}Z`,'#5A3A22');
  const effort=svg(196,r(0,0,166,196,'#E8F1F9')+r(174,0,166,196,'#FDEBDD')+T(83,22,'Au repos',14)+T(257,22,'Pendant l’effort',14)+G(83,118,perso(0,0,'#6A7FB5'),1.7)+coureur(246,125)+goutte(282,34,.55)+goutte(236,38,.55)+goutte(292,48,.55)
    +emoji(24,154,'❤️',18)+emoji(198,154,'❤️',18)+pouls(42,148,3,108)+pouls(216,148,6,108)+T(83,184,'le cœur bat lentement',11)+T(257,184,'le cœur bat plus vite',11),'Au repos, 3 battements ; pendant l’effort, 6 battements dans le même temps, et on transpire');

  // ── Croissance et dents ── (toise : 1 pixel = 1 cm)
  const SOL=176;
  const toise=svg(212,fond(212,'#EEF1F8')+r(0,SOL,340,36,'#E3DCCB')+r(8,SOL-150,24,150,'#F7E3A1',S)+L(Array.from({length:15},(_,i)=>`M32 ${SOL-i*10}h${i%5?-6:-11}`).join(''),'#4A4036',1.2)+T(46,SOL-96,'100',10)+T(44,SOL-46,'50',10)
    +[[84,116,'#6A7FB5','6 ans'],[176,122,'#D9773F','7 ans'],[268,128,'#5E9A58','8 ans']].map(([x,h,c,s])=>G(x,SOL,perso(0,0,c),h/45.5)+L(`M${x-28} ${SOL-h}H${x+48}`,ROUGE,1.5,'stroke-dasharray="4 3"')+T(x,SOL-h-7,h+' cm',13,ROUGE)+T(x,SOL+17,s,13)).join('')
    +T(131,SOL+30,'+ 6 cm',12,BLEU)+T(223,SOL+30,'+ 6 cm',12,BLEU),'Le même enfant à 6, 7 et 8 ans : 116, 122 puis 128 centimètres');
  // Arcade dentaire : n dents réparties à distance égale sur une demi-ellipse. types : I, C ou M.
  const arcade=(cx,cy,a,b,types)=>{const P=[];let l=0;for(let i=0;i<=400;i++){const u=Math.PI+Math.PI*i/400,x=cx+a*Math.cos(u),y=cy+b*Math.sin(u);if(i) l+=Math.hypot(x-P[i-1][0],y-P[i-1][1]);P.push([x,y,l,u]);}
    return p(`M${cx-a} ${cy}A${a} ${b} 0 0 1 ${cx+a} ${cy}`,'#F9D9D6','stroke="#EFA9A3" stroke-width="25" stroke-linecap="round"')+types.split('').map((t,i)=>{const q=P.find(z=>z[2]>=l*(i+.5)/types.length),g=Math.atan2(Math.sin(q[3])/b,Math.cos(q[3])/a)*180/Math.PI+90;
      return G(q[0].toFixed(1),q[1].toFixed(1),t==='I'?r(-6.3,-4,12.6,8,'#fff',S+' rx="2"'):t==='C'?p('M0 -9L6.5 0L0 9L-6.5 0Z','#F7CB45',S):r(-7,-8,14,16,'#9CC8EA',S+' rx="4"')+L('M-4 0H4M0 -4.5V4.5','#4A4036',1.2),1,g.toFixed(1));}).join('');};
  const dents=svg(232,fond(232,'#F6F3EA')+arcade(78,150,44,64,'MMCIIIICMM')+arcade(242,150,68,104,'MMMMMCIIIICMMMMM')
    +T(78,186,'jeune enfant')+T(242,186,'adulte')+T(78,206,'10 en haut, 10 en bas',11)+T(242,206,'16 en haut, 16 en bas',11)+T(78,224,'20 dents de lait',13,ROUGE)+T(242,224,'32 dents',13,ROUGE)
    +num(1,242,76)+L('M237 67L232 56M247 67L252 56',ROUGE,1.3)+num(2,214,96)+L('M209 87L203 77',ROUGE,1.3)+num(3,242,132)+L('M232 132H186M252 132H298',ROUGE,1.3),'Une rangée de dents : 10 dents de lait chez le jeune enfant, 16 dents chez l’adulte, avec incisives, canines et molaires');
  const grosseDent=(x,y,d='')=>G(x,y,p('M-30 -14Q-32 -42 -12 -36Q0 -31 12 -36Q32 -42 30 -14Q29 2 24 20Q20 40 14 38Q9 36 7 18Q0 10 -7 18Q-9 36 -14 38Q-20 40 -24 20Q-29 2 -30 -14Z','#fff',S)+d);
  const bact=(x,y,a=0)=>G(x,y,r(-6,-3,12,6,'#7FAF3E','stroke="#3A5A30" rx="3"'),1,a);
  const carie=svg(150,fond(150,'#FBEFEA')+grosseDent(58,76)+[[40,36],[56,40],[72,34]].map(a=>r(a[0]-5,a[1]-9,10,10,'#fff','stroke="#8B7A7A" stroke-width="1.5"')).join('')+bact(48,50,20)+bact(66,54,-15)+bact(78,46,30)
    +fleche(96,76,126,76)+grosseDent(170,76,p('M-16 -35Q-12 -36 0 -32Q12 -36 16 -35Q12 -20 0 -20Q-12 -20 -16 -35Z','#E6D24A','stroke="#8A7A10"'))+bact(160,34,20)+bact(176,36,-15)+bact(190,30,10)
    +fleche(208,76,238,76)+grosseDent(282,76,p('M-12 -36Q0 -31 12 -36Q16 -18 4 -10Q-10 -10 -12 -36Z','#4A3226',S))
    +T(58,138,'sucre et bactéries',11)+T(170,138,'acide',11)+T(282,138,'trou : la carie',11)+num(1,16,18)+num(2,132,18)+num(3,244,18),'Des bactéries utilisent le sucre, fabriquent un acide, et l’acide fait un trou dans la dent');

  // ── Alimentation ──
  const famAl=cases([['🍎🥕','Fruits et légumes','vitamines, fibres, eau','#E6F3E4'],['🍞🥔','Féculents','énergie qui dure','#FFF0D0'],['🥛🧀','Produits laitiers','calcium pour les os','#E8F1F9'],['🍗🐟🥚','Viandes, poissons, œufs','protéines pour les muscles','#F9E3DD'],['🧈','Matières grasses','à petite dose','#FFF8CF'],['🍬🍰','Produits sucrés','à limiter','#FBEAF4']],2);
  const huile=(x,y)=>r(x-4,y-50,8,6,'#7A5230',S)+p(`M${x-4} ${y-44}H${x+4}V${y-34}L${x+10} ${y-26}V${y}H${x-10}V${y-26}L${x-4} ${y-34}Z`,'#D9C23A',S);
  const olives=(x,y)=>L(`M${x-22} ${y-18}Q${x} ${y-34} ${x+22} ${y-22}`,BRUN,2.5)+feuille(x-4,y-26,20)+feuille(x-8,y-24,-18)+[[-10,-10],[4,-8],[16,-12]].map(a=>E(x+a[0],y+a[1],6,8,'#7F9A3A',S)).join('');
  const origines=svg(262,[['végétale','#E6F3E4'],['animale','#F9E6DC'],['minérale','#E8F1F9']].map(([s,c],i)=>r(0,i*88,340,86,c)+T(8,i*88+18,'Origine '+s,13,N,'start')).join('')
    +emoji(34,58,'🌾',30)+fleche(54,48,80,48)+emoji(106,58,'🍞',30)+T(34,78,'blé',11)+T(106,78,'pain',11)+olives(208,64)+fleche(238,48,264,48)+huile(292,68)+T(208,79,'olives',11)+T(292,81,'huile',11)
    +emoji(34,146,'🥛',30)+fleche(54,136,80,136)+emoji(106,146,'🧀',30)+T(34,166,'lait',11)+T(106,166,'fromage',11)+emoji(208,146,'🐔',32)+fleche(232,136,260,136)+oeuf(292,142,.9)+T(208,166,'poule',11)+T(292,166,'œuf',11)
    +verre(86,204,28,36,28)+T(100,254,'eau',11)+p('M226 240V216H254V240Z','#fff',S)+p('M226 216Q228 204 240 204Q252 204 254 216Z','#AEB5BE',S)+O(235,210,1.2,N)+O(240,208,1.2,N)+O(245,210,1.2,N)+T(240,254,'sel',11),'Le pain vient du blé, l’huile des olives, le fromage du lait, l’œuf de la poule ; l’eau et le sel sont d’origine minérale');
  const repas=svg(218,fond(218,'#F4ECDD')+r(12,8,316,202,'#B98A56',S+' rx="16"')+r(20,16,300,186,'#D9B27C','rx="12"')
    +O(170,112,62,'#fff',S)+O(170,112,48,'#F7F7F4','stroke="#C9C9C4"')+emoji(150,118,'🐟',38)+E(194,122,18,20,'#FFFDF2','stroke="#BFB58F" stroke-width="1.5"')+[[186,112],[194,108],[202,114],[188,122],[197,121],[205,126],[190,131],[199,133],[193,138]].map(([x,y],i)=>E(x,y,3.4,1.6,'#E9DFB8',`stroke="#B5A878" stroke-width=".6" transform="rotate(${i*40} ${x} ${y})"`)).join('')
    +O(62,64,28,'#fff',S)+L('M46 62l20 -8M48 70l26 -10M52 76l24 -6M50 56l20 4M56 50l16 20M46 68l22 6','#E8862E',3.5,ROND)
    +p('M42 132H82L77 168H47Z','#fff',S)+E(62,132,20,5,'#FDFBEF',S)+T(62,154,'yaourt',10)+emoji(278,160,'🍎',34)+verre(262,38,30,46,34)
    +num(1,92,38)+num(2,122,58)+num(3,226,78)+num(4,92,126)+num(5,304,128)+num(6,306,44),'Un plateau : carottes râpées, poisson, riz, yaourt, pomme et eau');

  // ── Santé ──
  const sommeil=svg(170,fond(170,'#E9ECF6')+emoji(40,46,'🛏️',32)+soleil(300,32,10)+O(141,32,13,'#3A3F5C')+p('M143 23a9 9 0 1 0 7 13a8 8 0 0 1 -7 -13Z','#E9E4C8')
    +Array.from({length:10},(_,i)=>r(20+i*30,72,30,26,i<3?'#6A7FB5':'#3F4C7A','stroke="#fff" stroke-width="1.5"')+T(35+i*30,90,i+1,12,'#fff')).join('')+[21,22,23,0,1,2,3,4,5,6,7].map((h,i)=>L(`M${20+i*30} 98v6`,N,1.5)+(i===0||i===3||i===10?'':T(20+i*30,116,h,10,'#6B6570'))).join('')
    +T(20,117,'21 h',13,ROUGE)+T(110,117,'minuit',12,ROUGE)+T(320,117,'7 h',13,ROUGE)+L('M110 62V104',ROUGE,2.5)+T(65,140,'3 heures',12,BLEU)+T(215,140,'7 heures',12,BLEU)+T(170,162,'3 + 7 = 10 heures de sommeil',13,ROUGE),'De 21 heures à 7 heures du matin : dix cases d’une heure, trois avant minuit et sept après');
  const microbe=(x,y,c='#7FAF3E')=>L([0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return `M${x} ${y}L${(x+8*Math.cos(a)).toFixed(1)} ${(y+8*Math.sin(a)).toFixed(1)}`;}).join(''),'#3A5A30',1.6)+O(x,y,5,c,'stroke="#3A5A30"')+O(x-1.5,y-1,1,N)+O(x+1.5,y-1,1,N);
  const main=(x,y)=>G(x,y,[[-15,-30,-12],[-5,-37,-3],[6,-36,4],[16,-29,12]].map(([a,b,g])=>`<rect x="${a-4.5}" y="${b}" width="9" height="34" rx="4.5" fill="#EFC8A2" ${S} transform="rotate(${g} ${a} 0)"/>`).join('')+`<rect x="-29" y="-2" width="9" height="26" rx="4.5" fill="#EFC8A2" ${S} transform="rotate(-48 -22 14)"/>`+p('M-20 -6Q0 -12 20 -6Q23 12 14 30H-13Q-22 14 -20 -6Z','#EFC8A2',S)+p('M-18 -5Q0 -10 18 -5L16 4H-17Z','#EFC8A2'));
  const mains=svg(168,[0,1,2].map(i=>pan(4+i*112,4,108,160,['#F4F1E6','#E8F1F9','#E6F3E4'][i])).join('')+[58,170,282].map(x=>main(x,84)).join('')
    +[[50,72],[66,78],[56,92],[72,94],[46,88],[62,106]].map(a=>microbe(a[0],a[1])).join('')+[[162,76],[178,88],[166,102],[182,104]].map(a=>microbe(a[0],a[1])).join('')
    +goutte(126,40,.9)+goutte(214,44,.9)+goutte(238,40,.9)+r(304,30,26,15,'#F2A0C0',S+' rx="6"')+[[262,66],[300,70],[270,104],[296,100],[284,84],[276,76]].map(([x,y],i)=>O(x,y,i%2?6:8,'#fff','stroke="#7FB4D6" stroke-width="1.5" opacity=".9"')).join('')
    +T(58,136,'avant',13)+T(170,136,'eau seule',13)+T(282,136,'eau et savon',13)+T(58,153,'microbes',11)+T(170,153,'il en reste',11,ROUGE)+T(282,153,'30 secondes',11,VERT)+croix(208,20,7,3)+coche(318,20,.8),'Trois mains : avec des microbes, rincée à l’eau seule il en reste, lavée au savon pendant 30 secondes');
  const urgence=cases([['🚑','15','SAMU : malade ou blessé','#FFF4D2'],['🚒','18','pompiers','#F9E3DD'],['📞','112','toutes les urgences','#E8F1F9']],3);

  // ── Matière ──
  const gaz=(x,y,w,h,n=14)=>Array.from({length:n},(_,i)=>O((x+6+(w-12)*((i*.618+.1)%1)).toFixed(1),(y+6+(h-12)*(i+.5)/n).toFixed(1),2.3,'#7A6FB0')).join('');
  const etats=svg(272,[['Solide','#EEEAE0'],['Liquide','#E2EFF9'],['Gaz','#ECEAF6']].map(([s,c],i)=>r(0,i*91,340,88,c)+T(10,i*91+22,s,15,N,'start')).join('')
    +verre(120,18,40,58,0)+verre(188,34,84,42,0)+glacon(140,75,24)+glacon(230,75,24)+T(40,46,'garde',11)+T(40,60,'sa forme',11)
    +verre(120,109,40,58,42)+verre(188,125,84,42,20)+T(44,137,'prend la forme',10.5)+T(44,151,'du récipient',10.5)
    +r(120,202,40,56,'#F7F5FD')+r(188,216,84,42,'#F7F5FD')+gaz(120,202,40,56)+gaz(188,216,84,42)+L('M120 198H160V258H120Z','#4A5A6A',2.2)+L('M188 212H272V258H188Z','#4A5A6A',2.2)+r(116,194,48,6,'#8B6B4A',S)+r(184,208,92,6,'#8B6B4A',S)+T(44,228,'occupe toute',10.5)+T(44,242,'la place',10.5),'Un glaçon garde sa forme dans deux récipients, l’eau prend la forme de chacun, le gaz remplit tout');
  // Verre de 54 x 84 penché de g degrés vers la droite ; bas au centre en (x,y). plat : surface horizontale, sinon parallèle au fond.
  const penche=(x,y,g,plat)=>{const a=g*Math.PI/180,R=(u,v)=>`${(x+u*Math.cos(a)-v*Math.sin(a)).toFixed(1)} ${(y+u*Math.sin(a)+v*Math.cos(a)).toFixed(1)}`,d=plat?27*Math.tan(a):0;
    return p(`M${R(-27,0)}L${R(27,0)}L${R(27,-44-d)}L${R(-27,-44+d)}Z`,'#8CC7E8')+L(`M${R(-27,-44+d)}L${R(27,-44-d)}`,BLEU,3)+L(`M${R(-27,-84)}L${R(-27,0)}L${R(27,0)}L${R(27,-84)}`,'#4A5A6A',2.5,ROND);};
  const surface=svg(166,fond(166,'#F1F5F8')+r(0,122,340,6,BRUN)+penche(54,121,0,1)+penche(156,109,25,1)+penche(268,109,25,0)+L('M12 77H96M116 69H220',ROUGE,1.5,'stroke-dasharray="4 3"')+coche(54,24)+coche(138,26)+croix(250,26)
    +T(54,148,'droit',13)+T(166,148,'penché',13)+T(284,148,'impossible',13,ROUGE),'Dans le verre droit et dans le verre penché, la surface de l’eau reste horizontale');
  const balEl=(x,y,s)=>r(x-36,y,72,5,'#B8BCC4',S)+r(x-30,y+5,60,23,'#E4E6EA',S)+r(x-25,y+9,50,15,'#CFE3C0','stroke="#5A6B50"')+T(x,y+21,s,12);
  // Bouteille : niveau n (pixels) ; la glace prend environ un dixième de place en plus (70 puis 77).
  const bout=(x,y,n,c,d='')=>r(x-24,y-n,48,n,c)+d+p(`M${x-9} ${y-122}V${y-112}Q${x-24} ${y-104} ${x-24} ${y-90}V${y}H${x+24}V${y-90}Q${x+24} ${y-104} ${x+9} ${y-112}V${y-122}Z`,'none','stroke="#4A5A6A" stroke-width="2.2" stroke-linejoin="round"')+r(x-11,y-131,22,10,'#3E8FC4',S);
  const gel=svg(208,fond(208,'#EEF3FA')+bout(74,158,70,EAU)+bout(262,158,77,'#E3F3FB',L('M246 100l10 14l-6 12M272 92l-4 18l10 12M252 136l12 8M274 136l-6 12','#8FBAD4',1.5)+r(238,81,48,7,'#BFE0F2'))+balEl(74,158,'500 g')+balEl(262,158,'500 g')
    +L('M42 88H294',ROUGE,1.6,'stroke-dasharray="5 4"')+fleche(298,88,298,80,ROUGE,0,2)+T(316,76,'plus',11,ROUGE)+T(316,94,'haut',11,ROUGE)+fleche(120,128,214,128)+emoji(167,68,'❄️',26)+T(167,118,'congélateur',11)+T(74,203,'eau liquide',13)+T(262,203,'glace',13)+T(168,178,'même masse',12,VERT),'La même bouteille avant et après le congélateur : même masse, mais la glace monte plus haut que le repère');

  // ── Changements d'état ──
  const etatsEau=svg(214,fond(214,'#F4F6FA')+glacon(44,122,46)+verre(144,76,52,48,38)+r(270,74,52,50,'#F2F0FA','stroke="#7A6FB0" stroke-width="2" stroke-dasharray="4 3" rx="10"')+gaz(270,74,52,50,11)
    +T(44,144,'glace',13)+T(170,144,'eau liquide',13)+T(296,144,'vapeur d’eau',12)
    +fleche(54,68,150,68,ROUGE,-9,3)+fleche(190,68,286,68,ROUGE,-9,3)+T(102,44,'fusion',13,ROUGE)+T(238,44,'vaporisation',13,ROUGE)+T(170,20,'je chauffe →',13,ROUGE)
    +fleche(150,156,54,156,BLEU,-9,3)+fleche(286,156,190,156,BLEU,-9,3)+T(98,186,'solidification',13,BLEU)+T(242,186,'condensation',13,BLEU)+T(170,208,'← je refroidis',13,BLEU),'Fusion : de la glace à l’eau. Vaporisation : de l’eau à la vapeur. Condensation : de la vapeur à l’eau. Solidification : de l’eau à la glace');
  const monte=(x,y,h)=>fleche(x,y,x,y-h,'#7A6FB0',0,2,'stroke-dasharray="3 3"');
  const vapeur=svg(232,r(0,0,166,232,'#FFF6DC')+r(174,0,166,232,'#F1F5F8')+T(83,20,'Évaporation : lente',12.5)+T(257,20,'Ébullition : rapide',12.5)
    +soleil(36,54,13)+r(0,172,166,60,'#C9C0AE')+E(83,186,62,13,'none','stroke="#5B8DB0" stroke-width="1.5" stroke-dasharray="4 3"')+E(83,186,44,9,'#7FBDE0','stroke="#5B8DB0" stroke-width="1.5"')+monte(62,170,34)+monte(83,168,44)+monte(104,170,34)
    +r(214,142,80,50,EAU)+[[228,182,5],[242,170,7],[258,180,6],[272,166,8],[284,180,5],[250,154,7],[232,158,5],[270,150,5]].map(a=>O(a[0],a[1],a[2],'#fff','stroke="#5B8DB0" stroke-width="1.2"')).join('')+L('M214 132V192H294V132','#5C636C',4,ROND)+L('M294 142H332','#3C3A45',7,ROND)+L('M222 206q4 -12 8 0M240 206q4 -12 8 0M258 206q4 -12 8 0M276 206q4 -12 8 0','#E0742B',4,ROND)
    +monte(240,134,24)+monte(268,134,24)+nuage(254,76,1.15,'#fff')+[[240,74],[250,68],[260,76],[268,70],[246,80]].map(a=>O(a[0],a[1],1.6,'#3E8FC4')).join('')
    +num(1,140,202)+L('M132 196L120 190',ROUGE,1.5)+num(2,196,166)+L('M206 166L234 169',ROUGE,1.5)+num(3,294,112)+L('M284 113H274',ROUGE,1.5)+num(4,306,66),'À gauche une flaque sèche au soleil, à droite l’eau bout dans une casserole avec de grosses bulles');
  const buee=svg(196,fond(196,'#F4F6FA')+r(0,166,340,8,BRUN)+r(30,40,88,126,'#E4E9EE',S+' rx="6"')+L('M30 82H118','#4A4036',1.5)+L('M108 54V72M108 92V118','#6B7079',4,ROND)+emoji(68,72,'❄️',20)+fleche(128,118,170,118)+bout(226,165,70,EAU)
    +[[198,80],[200,100],[197,122],[199,146],[254,84],[252,104],[255,126],[253,148]].map(a=>goutte(a[0],a[1],.6)).join('')+[[288,52],[306,70],[318,98],[300,112],[320,128],[296,146],[178,52],[166,70],[176,86],[278,76]].map(a=>O(a[0],a[1],2.6,'#7A6FB0')).join('')+fleche(296,96,268,100,'#7A6FB0',0,2)+fleche(296,130,268,132,'#7A6FB0',0,2)
    +T(74,190,'réfrigérateur',11)+T(226,190,'bouteille froide et fermée',11)+num(1,304,38)+num(2,284,160)+L('M275 157L262 152',ROUGE,1.5),'Une bouteille froide sortie du réfrigérateur : la vapeur d’eau de l’air devient des gouttes sur la bouteille');

  // ── Eau dans la nature ──
  const pluie=(x,y,n=4,d=10)=>Array.from({length:n},(_,i)=>L(`M${x+i*d} ${y+(i%2)*5}l-3 9`,'#3E8FC4',2.5,ROND)).join('');
  const flocon=(x,y,k=5)=>L(`M${x-k} ${y}H${x+k}M${x-k/2} ${y-k*.87}L${x+k/2} ${y+k*.87}M${x+k/2} ${y-k*.87}L${x-k/2} ${y+k*.87}`,'#5B8DB0',1.6,ROND);
  const cycle=svg(238,fond(238,'#DDEFFA')+p('M0 238V176L44 84L78 120L112 66L186 186V238Z','#A9B88A',S)+p('M112 66L90 97L103 101L112 92L122 102L133 99Z','#fff',S)+p('M0 238V200Q100 176 196 190V238Z','#B58F62')+L('M116 100Q128 124 118 144T150 178T196 190','#5BA8D6',7,ROND)+p('M182 186Q240 180 340 184V238H176Q196 210 182 186Z','#4F97C9')
    +soleil(300,34,14)+nuage(206,52,1.2)+nuage(76,40,1.3,'#D9DEE6')+pluie(56,62)+flocon(98,58)
    +fleche(254,178,248,96,'#E0742B',-6,3.5)+fleche(292,178,290,112,'#E0742B',-4,3.5)+fleche(164,44,118,38,GRIS,0,3)+fleche(46,186,70,222,'#DCEBF5',-3,3)+L('M76 226Q130 232 172 228','#DCEBF5',3,'stroke-dasharray="5 4"')
    +num(1,274,140)+num(2,206,24)+num(3,24,72)+num(4,146,150)+num(4,30,206)+num(5,206,212)+T(286,220,'mer',13,'#fff'),'Cycle de l’eau : la mer s’évapore, des nuages se forment, il pleut ou il neige, l’eau coule ou entre dans le sol et revient à la mer');
  const boxM=(i)=>[4+(i%3)*112,4+Math.floor(i/3)*124];
  const meteo=svg(252,['Nuage','Pluie','Neige','Grêle','Brouillard','Givre'].map((s,i)=>{const [x,y]=boxM(i);return pan(x,y,108,120,'#E3EEF6')+T(x+54,y+98,s,13)+T(x+54,y+113,['gouttes ou glace','liquide','glace','glace','gouttes','glace'][i],11,[BLEU,BLEU,'#6A4FA0','#6A4FA0',BLEU,'#6A4FA0'][i]);}).join('')
    +nuage(60,50,1.4)+nuage(170,36)+pluie(152,54,5)+pluie(150,68,5)+nuage(282,36)+flocon(264,58)+flocon(282,66)+flocon(300,58)+flocon(272,78,4)+flocon(293,79,4)
    +nuage(58,160,1,'#B9C0CB')+[[42,182],[56,190],[70,180],[48,200],[64,204],[78,198]].map(a=>O(a[0],a[1],4,'#fff','stroke="#5B8DB0" stroke-width="1.5"')).join('')
    +G(154,184,arbre(0,10),1.2)+G(188,184,arbre(0,10),1.2)+r(118,207,104,4,'#8FA66A')+[172,182,192,202].map((y,i)=>L(`M${124+(i%2)*6} ${y}h${84-(i%2)*4}`,'#fff',7,'stroke-linecap="round" opacity=".8"')).join('')
    +feuille(252,192,56)+L('M256 190L302 177','#3A5A30',1.2)+[[262,176],[274,170],[288,168],[302,172],[270,190],[286,188],[300,182]].map(a=>flocon(a[0],a[1],4)).join(''),'Nuage, pluie, neige, grêle, brouillard et givre, avec l’état de l’eau');
  const glaces=svg(196,r(0,0,166,196,'#DDEFFA')+r(174,0,166,196,'#DDEFFA')+T(83,20,'Glacier',15)+T(257,20,'Banquise',15)
    +p('M0 150V90L40 40L76 84L112 46L166 120V150Z','#9C9488',S)+p('M40 40L26 58L40 64L54 58ZM112 46L98 61L112 66L124 62Z','#fff','stroke="#8FA6B8"')+p('M62 82L76 84L90 72Q92 96 104 112Q122 130 126 150H56Q72 122 62 82Z','#EAF6FC','stroke="#5B8DB0" stroke-width="1.5"')+L('M74 104q10 -5 18 0M72 122q14 -6 30 0M70 138q18 -6 40 0','#8FBAD4',1.6)
    +r(174,104,166,46,'#4F97C9')+p('M186 98H252L256 104L250 124H192L184 106ZM264 98H326L330 106L322 122H270L260 106Z','#EAF6FC','stroke="#5B8DB0" stroke-width="1.5"')
    +r(0,150,166,46,'#F4F6FA')+r(174,150,166,46,'#F4F6FA')+T(83,168,'neige tassée',12)+T(257,168,'eau de mer gelée',12)+T(83,186,'eau douce',13,BLEU)+T(257,186,'elle flotte sur la mer',12,BLEU),'Le glacier est sur la montagne, en neige tassée ; la banquise flotte sur la mer, en eau de mer gelée');

  // ── Air ──
  const bac=(x)=>r(x,64,146,104,EAU)+L(`M${x} 40V168H${x+146}V40`,'#4A5A6A',3,ROND);
  // Verre retourné penché de 35 degrés : sommets calculés, rebord en (rx,ry).
  const airVerre=svg(206,fond(206,'#F1F5F8')+bac(10)+bac(184)
    +r(60,60,46,80,'#fff')+p('M64 63H102V74Q94 82 83 76Q72 82 64 74Z','#F2C98A',S)+L('M60 140V60H106V140','#4A5A6A',2.5,ROND)+r(61,136,44,4,EAU)+fleche(83,20,83,52,ROUGE,0,3)
    +(()=>{const a=35*Math.PI/180,X=250,Y=146,R=(u,v)=>[X+u*Math.cos(a)-v*Math.sin(a),Y+u*Math.sin(a)+v*Math.cos(a)],f=q=>q.map(z=>z.toFixed(1)).join(' ');const A=R(-23,0),B=R(23,0),C=R(23,-76),D=R(-23,-76),n=A[1]-4,mur=(P,Q)=>{const k=(n-P[1])/(Q[1]-P[1]);return [P[0]+k*(Q[0]-P[0]),n];};
      return p(`M${f(mur(A,D))}L${f(D)}L${f(C)}L${f(mur(B,C))}Z`,'#fff')+L(`M${f(A)}L${f(D)}L${f(C)}L${f(B)}`,'#4A5A6A',2.5,ROND)+[[222,126,6],[214,108,7],[224,92,6],[212,76,7],[222,60,5]].map(b=>O(b[0],b[1],b[2],'#fff','stroke="#5B8DB0" stroke-width="1.5"')).join('')+fleche(238,164,257,136,BLEU,0,2.5);})()
    +num(1,126,78)+L('M116 77L100 72',ROUGE,1.5)+num(2,126,112)+L('M116 112H92',ROUGE,1.5)+num(3,198,92)+T(83,190,'verre bien droit',12.5)+T(257,190,'verre penché',12.5),'À gauche, l’air du verre empêche l’eau d’entrer ; à droite, des bulles d’air sortent du verre penché');
  // Seringue : e = longueur occupée (sur 84), bout bouché par un doigt à gauche.
  const ser=(x,y,e,c,pts)=>r(x+26,y,92,26,'#fff',S)+r(x+27,y+1,e,24,c)+(pts?Array.from({length:10},(_,i)=>O((x+27+e*(.1+.2*(i%5))).toFixed(1),y+8+Math.floor(i/5)*10,2.3,'#7A6FB0')).join(''):'')+r(x+14,y+9,12,8,'#fff',S)+r(x+27+e,y+1,7,24,'#4A4036')+r(x+34+e,y+10,62,6,'#8B8790',S)+r(x+96+e,y+2,6,22,'#8B8790',S)+p(`M${x+14} ${y+6}Q${x-4} ${y+2} ${x-10} ${y+6}V${y+20}Q${x-4} ${y+24} ${x+14} ${y+20}Z`,'#EFC8A2',S);
  const seringue=svg(252,r(0,0,340,123,'#ECEAF6')+r(0,129,340,123,'#E2EFF9')+T(8,20,'Pleine d’air',14,N,'start')+T(8,149,'Pleine d’eau',14,N,'start')
    +ser(24,34,84,'#F7F5FD',1)+ser(24,80,54,'#DDD8F2',1)+fleche(228,93,188,93,ROUGE,0,3.5)+ser(24,163,84,'#8CC7E8',0)+ser(24,209,83,'#8CC7E8',0)+fleche(254,222,218,222,ROUGE,0,3.5)
    +T(282,50,'sans pousser',11)+T(284,90,'je pousse :',11)+T(284,105,'l’air se serre',11,ROUGE)+T(282,179,'sans pousser',11)+T(298,219,'je pousse :',11)+T(298,234,'presque rien',11,ROUGE),'Quand je pousse, le piston s’enfonce un peu avec l’air, presque pas avec l’eau');
  const vent=svg(236,fond(160,'#DDEFFA')+r(0,150,340,86,'#B9D78C')+p('M190 176Q260 160 340 172V236H176Q200 206 190 176Z','#6FB4DE')
    +L('M10 30H62q9 -1 9 -9t-9 -7M10 44H88M10 100H44q8 0 8 8t-8 6','#6B87A8',3,ROND)+T(40,64,'vent →',13,'#4A6588')
    +perso(40,206,'#D9773F')+L('M53 196Q86 150 112 100','#4A4036',1.2)+p('M128 52L146 82L112 100L104 68Z','#D9483B',S)+L('M128 52L112 100M104 68L146 82','#4A4036',1.2)+L('M112 100q10 10 2 20t4 18','#3E8FC4',2.5,ROND)
    +p('M206 176L209 86H215L218 176Z','#fff',S)+[10,130,250].map(a=>G(212,84,p('M-3 0Q-7 -24 0 -46Q5 -24 3 0Z','#fff',S),1,a)).join('')+O(212,84,5,'#AEB5BE',S)
    +p('M240 204H306L296 220H250Z','#8B5E3C',S)+L('M266 204V146','#4A4036',3)+p('M268 148Q308 172 302 198H268Z','#fff',S)
    +p('M262 52A32 28 0 0 1 326 52Q316 44 305 52Q294 44 283 52Q272 44 262 52Z','#F2C230',S)+L('M262 52L292 88M283 52L293 88M305 52L295 88M326 52L296 88','#4A4036',1.1)+G(294,118,perso(0,0,'#6A4FA0'),.72)
    +fleche(328,68,328,104,GRIS,0,2)+num(1,158,68)+num(2,238,110)+num(3,232,188)+num(4,250,30),'Le vent pousse un cerf-volant, une éolienne et un voilier ; l’air freine un parachute');

  // ── Objets techniques ──
  const roue=(x,y)=>O(x,y,42,'none','stroke="#3C3A45" stroke-width="5"')+L([0,1,2,3,4,5].map(i=>{const a=i*Math.PI/6+.2,c=42*Math.cos(a),s=42*Math.sin(a);return `M${(x-c).toFixed(1)} ${(y-s).toFixed(1)}L${(x+c).toFixed(1)} ${(y+s).toFixed(1)}`;}).join(''),'#B9BCC4',1);
  const velo=svg(224,fond(224,'#F2F6EE')+L('M0 200H340','#B7AE98',3)+roue(82,154)+roue(262,154)
    +L('M156 160L82 154L134 84ZM156 160L134 84L226 82Z','#5A6B8C',5,'stroke-linejoin="round"')+L('M156 160L229 94','#5A6B8C',5)+L('M134 84L129 64','#5A6B8C',5)+r(112,57,34,7,'#3C3A45',S+' rx="3"')
    +L('M222 62L230 96Q246 128 262 154','#5A6B8C',6)+L('M222 62H244Q252 64 246 74','#2F8A4A',6,ROND)
    +O(156,160,14,'none','stroke="#C97A12" stroke-width="4"')+O(82,154,7,'#C97A12')+L('M82 147L156 146M82 161L156 174','#C97A12',2.5,'stroke-dasharray="4 2"')+L('M156 160L166 182M156 160L146 138M158 183H176M136 137H152','#4A4036',4,ROND)
    +r(240,108,12,7,ROUGE)+r(98,118,13,7,ROUGE)+L('M240 72Q270 78 250 108M150 84Q110 92 106 118',ROUGE,1.6)
    +num(1,236,38)+num(2,188,188)+num(3,116,184)+L('M117 174L119 168',ROUGE,1.3)+num(4,76,94)+L('M84 101L98 117',ROUGE,1.2)+num(4,286,90)+L('M277 95L254 110',ROUGE,1.2)+num(5,98,48),'Un vélo avec cinq parties numérotées : guidon, pédales, chaîne, freins, selle');
  const treuil=svg(230,fond(230,'#F6F3EA')+r(40,212,260,8,'#B7AE98')+r(92,64,14,150,'#C9A57A',S)+r(222,64,14,150,'#C9A57A',S)+r(70,204,190,10,'#A97F50',S)
    +r(76,72,196,10,'#8A929C',S+' rx="3"')+L(Array.from({length:8},(_,i)=>`M${140+i*5} 69l4 16`).join(''),'#C9803A',4,ROND)+L('M164 84V140','#C9803A',3)+L('M272 77V112H296','#4A4036',7,ROND)+L('M272 77V112H296','#D9483B',4,ROND)
    +L('M146 152Q164 128 182 152','#4A4036',2)+p('M142 152H186L180 186H148Z','#5E9A58',S)+E(164,152,21,5,'#8A8F98',S)+fleche(204,184,204,140,ROUGE,0,3.5)+fleche(312,92,294,62,ROUGE,10,2.5)
    +num(1,314,118)+num(2,114,52)+L('M114 62V71',ROUGE,1.5)+num(3,142,112)+L('M152 112H162',ROUGE,1.5)+num(4,124,168)+L('M134 168H144',ROUGE,1.5)+T(252,48,'je tourne',12)+T(170,24,'La charge monte.',13),'Un treuil : on tourne la manivelle, la ficelle s’enroule autour de l’axe et la charge monte');
  const avantApres=svg(264,[['S’éclairer','#FFF4D2'],['Laver le linge','#E2EFF9'],['Se déplacer','#E6F3E4'],['Écrire','#ECEAF6']].map(([s,c],i)=>r(0,i*66,340,64,c)+T(8,i*66+37,s,12.5,N,'start')+fleche(200,i*66+32,240,i*66+32)).join('')
    +r(148,24,14,32,'#FFF9E6',S)+L('M155 24V18','#4A4036',1.5)+p('M155 4Q164 14 155 20Q146 14 155 4Z','#F2A33A','stroke="#D9773F"')+r(140,54,30,5,'#C9A24A',S)
    +O(290,24,14,'#FFE98A',S)+r(283,37,14,12,'#AEB5BE',S)+L('M283 41H297M283 45H297','#4A4036',1)+L('M285 26l3 -5l4 5l3 -5','#C97A12',1.5)
    +r(136,72,38,52,BRUN,S)+r(141,80,28,36,'#C9CED6',S)+L('M141 86H169M141 92H169M141 98H169M141 104H169M141 110H169','#6B7079',2)+r(268,71,44,54,'#fff',S+' rx="3"')+O(290,102,15,'#8CC7E8','stroke="#6B7079" stroke-width="4"')+L('M273 80H307','#6B7079',1)+O(303,76,2,ROUGE)+p('M279 104Q286 98 290 104T301 104Q299 113 290 113Q281 113 279 104Z','#F2C98A')
    +p('M126 152H182L176 172H132Z','#B98A56',S)+L('M182 156L196 150',BRUN,4,ROND)+O(154,176,14,'#F6EFE0','stroke="#7A5230" stroke-width="3.5"')+L('M154 162V190M140 176H168M144 166L164 186M164 166L144 186','#7A5230',2)
    +G(238,136,`<g transform="scale(.28)">${roue(82,154)+roue(262,154)+L('M156 160L82 154L134 84ZM156 160L134 84L226 82Z','#D9483B',11)+L('M156 160L229 94M134 84L129 60','#D9483B',10)+L('M222 56L230 96Q246 128 262 154M214 56H248','#4A4036',10)+r(106,48,46,12,'#3C3A45')}</g>`)
    +p('M132 254V238Q132 234 138 234H152Q158 234 158 238V254Z','#3C4C8A',S)+r(139,228,12,7,'#3C4C8A',S)+p('M146 230Q158 214 178 202Q180 216 162 226Z','#fff',S)+L('M146 231L176 204','#4A4036',1.2)
    +G(290,230,r(-28,-4,42,8,'#3E8FC4',S)+p('M14 -4L26 0L14 4Z','#AEB5BE',S)+r(-34,-4,8,8,'#2C5F93',S),1,-28),'Bougie puis lampe électrique, planche à laver puis lave-linge, charrette puis vélo, plume et encrier puis stylo');

  // ── Électricité ──
  const FIL='#3C4C8A';
  // Circuit dans une zone de 160 de large. milieu : ce qui est placé dans l'ouverture du fil de gauche (x+18, de y=98 à 138).
  const circuit=(x,on,milieu)=>L(`M${x+80} 92V108H${x+146}V176H${x+118}`,'#C0392B',3,ROND)+L(`M${x+46} 176H${x+18}V138M${x+18} 98V82H${x+70}`,FIL,3,ROND)+milieu(x+18)
    +(on?L([0,1,2,3,4,5,6].map(i=>{const a=Math.PI+i*Math.PI/6;return `M${(x+80+25*Math.cos(a)).toFixed(1)} ${(54+25*Math.sin(a)).toFixed(1)}L${(x+80+33*Math.cos(a)).toFixed(1)} ${(54+33*Math.sin(a)).toFixed(1)}`;}).join(''),'#E0A21B',3,ROND):'')
    +O(x+80,54,20,on?'#FFE34A':'#E8EAEE',S)+L(`M${x+75} 74V56l5 -7l5 7V74`,'#6B7079',1.5)+r(x+71,72,18,16,'#AEB5BE',S)+L(`M${x+71} 77H${x+89}M${x+71} 82H${x+89}`,'#4A4036',1)+O(x+80,90,3,'#4A4036')
    +r(x+48,164,64,24,'#5E9A58',S)+r(x+92,164,20,24,'#C9803A',S)+r(x+112,171,6,10,'#AEB5BE',S)+T(x+60,181,'−',16,'#fff')+T(x+102,181,'+',16,'#fff');
  const inter=f=>x=>L(f?`M${x} 138V98`:`M${x} 138L${x+22} 106`,'#4A4036',4,ROND)+O(x,138,4,'#C9A24A',S)+O(x,98,4,'#C9A24A',S);
  const circuits=svg(246,r(0,0,166,246,'#FFF8DC')+r(174,0,166,246,'#ECEEF3')+circuit(3,1,inter(1))+circuit(177,0,inter(0))+T(83,212,'circuit fermé',14,VERT)+T(257,212,'circuit ouvert',14,ROUGE)+T(83,230,'l’ampoule brille')+T(257,230,'l’ampoule est éteinte')
    +num(1,122,148)+num(2,128,50)+num(3,42,118),'À gauche le circuit forme une boucle fermée et l’ampoule brille ; à droite l’interrupteur est ouvert et l’ampoule est éteinte');
  const conduct=svg(250,r(0,0,166,250,'#FFF8DC')+r(174,0,166,250,'#ECEEF3')+circuit(3,1,x=>r(x-3,100,6,38,'#9AA0A6',S)+r(x-9,95,18,6,'#9AA0A6',S)+T(x+28,122,'clou',11))+circuit(177,0,x=>r(x-8,94,16,48,'#F2A0C0',S)+L([0,1,2,3,4,5,6].map(i=>`M${x+8} ${100+i*6}h${i%2?-4:-7}`).join(''),'#4A4036',1)+T(x+32,122,'règle',11))
    +T(83,212,'clou en fer',13)+T(257,212,'règle en plastique',13)+T(83,232,'conducteur',14,VERT)+T(257,232,'isolant',14,ROUGE),'Un clou en fer laisse passer le courant, une règle en plastique ne le laisse pas passer');
  const jeu=svg(224,fond(224,'#F4F1E6')+r(20,122,214,10,BRUN,S)+L('M40 122V78Q52 38 82 66T130 66T178 62T214 84V122','#6B7079',4.5,ROND)
    +L('M40 122V186H92','#C0392B',3,ROND)+r(98,174,64,24,'#5E9A58',S)+r(98,174,20,24,'#C9803A',S)+r(92,181,6,10,'#AEB5BE',S)+T(108,191,'+',16,'#fff')+T(150,191,'−',16,'#fff')
    +L('M162 186H284V142',FIL,3,ROND)+L('M275 132H262Q246 132 246 110V28Q246 14 226 14H158Q146 14 146 28',FIL,3,ROND)
    +L([0,1,2,3,4,5,6].map(i=>{const a=Math.PI+i*Math.PI/6;return `M${(284+25*Math.cos(a)).toFixed(1)} ${(106+25*Math.sin(a)).toFixed(1)}L${(284+33*Math.cos(a)).toFixed(1)} ${(106+33*Math.sin(a)).toFixed(1)}`;}).join(''),'#E0A21B',3,ROND)+O(284,106,20,'#FFE34A',S)+L('M279 126V108l5 -7l5 7V126','#6B7079',1.5)+r(275,124,18,16,'#AEB5BE',S)+L('M275 129H293M275 134H293','#4A4036',1)+O(284,142,3,'#4A4036')
    +r(140,26,12,24,'#D9483B',S+' rx="3"')+E(146,70,9,20,'none','stroke="#C9A24A" stroke-width="4"')
    +num(1,62,36)+num(2,172,40)+num(3,316,78)+num(4,130,160)+T(246,212,'ça touche : perdu !',12.5,ROUGE),'Jeu d’adresse : la boucle touche le fil de fer, le circuit se ferme et l’ampoule brille');

  // ── Numérique ──
  const ordi=svg(232,fond(232,'#EEF1F8')+r(0,176,340,56,'#D9C4A0')
    +r(22,70,44,108,'#4A4F66',S+' rx="4"')+r(28,80,32,6,'#9AA0A6')+r(28,92,32,6,'#9AA0A6')+O(44,112,5,'#7FD08A',S)+r(34,150,20,3,'#9AA0A6')+r(34,157,20,3,'#9AA0A6')
    +r(88,58,120,82,'#3C3A45',S+' rx="5"')+r(95,65,106,66,'#CBE7F8')+T(148,92,'Bonjour !',14)+L('M110 104H186M110 114H170','#7FA6C4',3)+r(140,140,16,24,'#3C3A45')+r(118,162,60,8,'#3C3A45',S)
    +p('M92 184H206L216 212H82Z','#E4E6EA',S)+L('M96 190H203M93 197H206M90 204H209','#6B7079',4,'stroke-dasharray="7 3"')
    +E(240,200,11,15,'#E4E6EA',S)+L('M240 186V197M230 195H250','#4A4036',1.3)+L('M240 185Q238 172 214 170','#4A4036',1.5)
    +r(252,120,76,44,'#B8BCC4',S+' rx="5"')+r(264,94,52,28,'#fff',S)+r(264,150,52,24,'#fff',S)+L('M271 158H308M271 165H300','#7FA6C4',2)+O(318,130,3,'#5FA04E')+r(252,164,8,10,'#6B7079')+r(320,164,8,10,'#6B7079')
    +r(286,202,26,12,ROUGE,S+' rx="2"')+r(312,204,12,8,'#D5D8DE',S)
    +num(1,44,52)+num(2,148,40)+num(3,70,204)+num(4,240,219)+num(5,290,76)+num(6,272,208),'Un ordinateur : unité centrale, écran, clavier, souris, imprimante et clé USB');
  const tch=(x,y,w,s='',c='#fff',f=11)=>r(x,y,w,26,c,S+' rx="4"')+(s?T(x+w/2,y+17,s,f,c==='#fff'?'#6B6570':'#fff'):'');
  const clavier=svg(190,fond(190,'#EEF1F8')+r(6,22,328,138,'#C9CED6',S+' rx="8"')
    +'1234567890'.split('').map((s,i)=>tch(14+i*26,32,23,s)).join('')+tch(274,32,52,'←',ROUGE,18)
    +'AZERTYUIOP'.split('').map((s,i)=>tch(26+i*26,62,23,s)).join('')+p('M290 62H326V118H300V90H290Z','#2F6B34',S)+T(311,96,'↵',18,'#fff')
    +'QSDFGHJKLM'.split('').map((s,i)=>tch(34+i*26,92,23,s)).join('')
    +tch(14,122,40,'⇧','#6A4FA0',18)+'WXCV'.split('').map((s,i)=>tch(58+i*26,122,23,s)).join('')+tch(164,122,110,'',BLEU)+tch(278,122,22)
    +num(1,219,135)+num(2,34,172)+L('M34 162V150',ROUGE,1.5)+num(3,313,172)+L('M313 162V112',ROUGE,1.5)+num(4,300,12)+L('M300 22V32',ROUGE,1.5),'Un clavier avec quatre touches en couleur : espace, majuscule, entrée, retour arrière');
  const page=(x,y,l)=>r(x,y,84,92,'#fff',S)+l.map((s,i)=>s==='c'?r(x+8,y+10+i*20,58,15,'#FFE34A','stroke="#8A6A10"')+T(x+37,y+22+i*20,'Le chat',11):s?L(`M${x+8} ${y+18+i*20}H${x+(i%2?66:74)}`,'#B9BCC4',4,ROND):'').join('');
  const copier=svg(254,r(0,0,340,124,'#E6F3E4')+r(0,130,340,124,'#E8F1F9')+T(8,20,'Copier',13,N,'start')+T(8,36,'puis coller',13,N,'start')+T(8,150,'Couper',13,N,'start')+T(8,166,'puis coller',13,N,'start')
    +page(96,16,['c',1,1,''])+page(238,16,['c',1,1,'c'])+page(96,146,['c',1,1,''])+page(238,146,['',1,1,'c'])+r(246,158,58,13,'none','stroke="#8B8790" stroke-dasharray="3 3"')+fleche(190,62,228,62)+fleche(190,192,228,192)
    +T(44,78,'2 fois',13,VERT)+T(44,206,'changé',12,BLEU)+T(44,220,'de place',12,BLEU),'Copier puis coller : le texte existe deux fois. Couper puis coller : le texte change de place');

  const F=(id,titre,avant,dessin,legende,note)=>({id:'sciences-ce2-'+id,titre,avant,svg:dessin,...(legende?{legende}:{}),...(note?{note}:{})});
  return {
    'demarche-ce2':[
      F('etapes','L’expérience des glaçons','Les étapes',demarche,['La question : où fond-il le plus vite ?','L’hypothèse : sur le radiateur','L’expérience : un glaçon sur le radiateur, un autre sur la table','Les résultats : je note les durées','La conclusion : il fond plus vite quand il fait plus chaud']),
      F('instruments','À chaque mesure son instrument','Choisir le bon matériel',instruments,null,'La loupe, la règle, la balance, le thermomètre et le chronomètre.'),
      F('observation','Un dessin d’observation','Noter ses résultats',observation,['Le titre','La date','Les noms des parties'])],
    'vivant-ce2':[
      F('familles','D’où vient cet objet ?','Quatre familles',familles),
      F('graine','La graine de haricot se réveille','Mener une petite expérience',graine,['Je mets la graine sur du coton humide','Une racine sort : la graine est vivante','Ensuite, la jeune plante grandit']),
      F('criteres','Vivant ou non vivant ?','Les pièges',criteres,null,'La voiture se déplace, mais elle n’est pas vivante. L’arbre ne se déplace pas, mais il est vivant.')],
    'cycles-vie-ce2':[
      F('naissance','Ovipare ou vivipare ?','Naître dans un œuf',ovivi),
      F('papillon','La métamorphose du papillon','Grandir en changeant de forme',papillon,null,'La chenille est la larve du papillon.'),
      F('grenouille','La métamorphose de la grenouille','Grandir en changeant de forme',grenouille,null,'Regarde : les pattes poussent et la queue disparaît.')],
    'vegetaux-ce2':[
      F('parties','Les parties d’un plant de tomate','Les parties d\'une plante',parties,['Les racines tiennent la plante et puisent l’eau','La tige porte les feuilles et transporte l’eau','Les feuilles captent la lumière','La fleur peut donner un fruit','Le fruit contient les graines']),
      F('cycle','De la graine à la graine','De la graine à la graine',cycPl),
      F('lumiere','Avec ou sans lumière','Prouver un besoin',plAB,null,'Après deux semaines. Même pot, même terre, même eau : seule la lumière change.')],
    'alimentation-animaux-ce2':[
      F('regimes','Trois régimes alimentaires','Que mangent les animaux ?',regimes),
      F('chaine','Qui est mangé par qui ?','La chaîne alimentaire',chaine),
      F('maillon','Un maillon disparaît','Et si un maillon disparaît ?',maillon)],
    'milieux-ce2':[
      F('mare','La vie dans une mare','Des êtres vivants très variés',mare,['Des roseaux','Des algues','Des têtards','Une libellule','Un canard','Des êtres trop petits pour être vus à l’œil nu']),
      F('liens','Ils dépendent les uns des autres','Ils ont besoin',liens),
      F('terrarium','Un terrarium','Un petit milieu en classe',terrarium,['De la terre humide','Des feuilles mortes','Les cloportes mangent les feuilles mortes','La plante profite d’un sol plus riche'])],
    'ecogestes-ce2':[
      F('trois-r','Réduire, réutiliser, recycler','Moins de déchets',trois,['Une gourde à la place de bouteilles en plastique','Un bocal vide sert à ranger des crayons','Le verre trié sert à faire de nouveaux objets']),
      F('robinet','Deux minutes de robinet ouvert','Économiser l\'eau',robinet),
      F('energie','Chasse au gaspillage','Économiser l\'énergie',energie,['La lampe : je l’éteins quand il fait jour','La fenêtre : je la ferme quand le radiateur chauffe','L’écran : je l’éteins vraiment'])],
    'corps-ce2':[
      F('squelette','Des os et des articulations','Les os',squel,null,'Un point rouge montre une articulation.'),
      F('bras','Deux muscles pour un bras','Les muscles',bras,['Le biceps, devant','Le triceps, derrière','Un tendon attache le muscle à l’os'],'En rouge foncé et gonflé : le muscle qui se contracte et tire sur l’os. En rose et mince : le muscle relâché.'),
      F('effort','Le cœur accélère','Quand on fait un effort',effort,null,'Dans le même temps, le cœur bat plus de fois pendant l’effort.')],
    'croissance-ce2':[
      F('toise','De 6 à 8 ans','Lire un tableau de croissance',toise,null,'6 + 6 = 12. L’enfant a grandi de 12 cm en 2 ans.'),
      F('dents','Dents de lait et dents d’adulte','Les dents de lait',dents,['Les incisives (blanches et plates) coupent','Les canines (jaunes et pointues) déchirent','Les molaires et les prémolaires (bleues et larges) broient'],'On voit une seule rangée de dents. Les couleurs aident à les reconnaître : les vraies dents sont blanches.'),
      F('carie','Comment se forme une carie ?','Protéger ses dents',carie,['Les bactéries utilisent le sucre resté sur la dent','Elles fabriquent un acide','L’acide fait un trou dans la dent'])],
    'alimentation-ce2':[
      F('aliments','Six familles d’aliments','Les familles d\'aliments',famAl),
      F('origines','Animal, végétal ou minéral ?','D\'où viennent les aliments ?',origines),
      F('repas','Un repas équilibré','Manger équilibré',repas,['Carottes râpées : fruits et légumes','Poisson : viandes, poissons, œufs','Riz : féculents','Yaourt : produits laitiers','Pomme : fruits et légumes','Eau : la boisson indispensable'])],
    'sante-ce2':[
      F('sommeil','Une nuit de 10 heures','Le sommeil',sommeil),
      F('mains','Pourquoi mettre du savon ?','La propreté',mains,null,'Les microbes sont dessinés très gros. En vrai, ils sont invisibles à l’œil nu.'),
      F('urgence','Les numéros d’urgence','La sécurité',urgence)],
    'matiere-ce2':[
      F('etats','Solide, liquide, gaz','La surface d\'un liquide',etats,null,'Chaque matière est placée dans deux récipients. Le gaz est souvent invisible : ici, des points le représentent.'),
      F('surface','L’eau dans un verre penché','La surface d\'un liquide',surface),
      F('gel','Quand l’eau gèle','Eau liquide et glace',gel,null,'Le trait rouge marque le niveau de l’eau avant le congélateur. La masse de 500 g est un exemple.')],
    'changements-etat-ce2':[
      F('schema','Les quatre changements d’état','Les températures à retenir',etatsEau),
      F('vapeur','Deux façons de devenir vapeur','Deux façons de devenir vapeur',vapeur,['La flaque devient plus petite','De grosses bulles montent','La vapeur d’eau est invisible (flèches violettes)','Le petit nuage blanc est fait de minuscules gouttes liquides']),
      F('buee','Des gouttes sur la bouteille','Faire apparaître l\'eau de l\'air',buee,['La vapeur d’eau est dans l’air (points violets)','Elle se refroidit et devient des gouttes liquides'],'La vapeur d’eau est invisible : les points aident à comprendre.')],
    'eau-nature-ce2':[
      F('meteo','L’eau qui tombe du ciel ou se dépose','L\'eau et la météo',meteo),
      F('cycle-eau','Le cycle de l’eau','Le voyage de l\'eau',cycle,['Le Soleil chauffe la mer, de l’eau s’évapore','La vapeur se refroidit et forme des nuages','La pluie ou la neige tombe','L’eau coule dans les rivières ou entre dans le sol','Elle revient à la mer']),
      F('glaces','Glacier ou banquise ?','Les pièges',glaces)],
    'air-ce2':[
      F('verre','Le verre retourné dans l’eau','Trois preuves que l\'air existe',airVerre,['Le mouchoir reste sec','L’air du verre empêche l’eau d’entrer','Des bulles d’air s’échappent et l’eau entre']),
      F('seringue','La seringue bouchée','L\'air se comprime',seringue,null,'Un doigt bouche le bout de la seringue. Il y a toujours 10 points d’air : ils sont plus serrés quand je pousse.'),
      F('vent','L’air pousse et l’air freine','Le vent',vent,['Le cerf-volant vole grâce au vent','L’éolienne tourne et produit de l’électricité','Le vent pousse le bateau à voile','L’air freine le parachute'])],
    'objets-ce2':[
      F('ancien-actuel','Le même besoin, avant et maintenant','Comprendre comment ça marche',avantApres),
      F('velo','Les pièces du vélo','Comprendre comment ça marche',velo,['Le guidon sert à tourner','J’appuie sur les pédales','La chaîne fait avancer la roue arrière','Les freins ralentissent','La selle permet de s’asseoir']),
      F('treuil','Un treuil','À la maison et au travail',treuil,['La manivelle','L’axe','La ficelle qui s’enroule','La charge'])],
    'electricite-ce2':[
      F('circuit','Circuit fermé, circuit ouvert','L\'interrupteur',circuits,['La pile','L’ampoule','L’interrupteur']),
      F('conducteur','Le test du clou et de la règle','Conducteur ou isolant ?',conduct),
      F('jeu','Le jeu d’adresse','Fabriquer un jeu d\'adresse',jeu,['Le fil de fer tordu','La boucle en métal','L’ampoule','La pile'],'Si la boucle ne touche pas le fil de fer, le circuit est ouvert et l’ampoule est éteinte.')],
    'numerique-ce2':[
      F('elements','Les éléments d’un ordinateur','Les éléments d\'un ordinateur',ordi,['L’unité centrale calcule et garde les données','L’écran affiche','Le clavier sert à écrire','La souris sert à pointer et cliquer','L’imprimante met sur papier','La clé USB transporte des fichiers']),
      F('clavier','Quatre touches à connaître','Le clavier',clavier,['Espace : séparer les mots','Maj : écrire une majuscule','Entrée : aller à la ligne','Retour arrière : effacer le caractère avant le curseur'],'Clavier simplifié : il manque des touches.'),
      F('copier','Copier ou couper ?','Déplacer ou dupliquer',copier)]
  };
})();
