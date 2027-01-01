// Illustrations des cours CM1 (sciences) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['sciences-cm1']=(function(){
  const {svg,r,p,num,S,arbre,fleche,etiq,emoji,perso,etapes}=ILLU;
  const N='#2B2B3A',ROUGE='#B3261E',VERT='#2F6B34',BLEU='#2C5F93',EAU='#A9D6EF',GRIS='#8B8790';
  const T=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const L=(d,c='#4A4036',e=1.5,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" ${o}/>`;
  const O=(x,y,q,f,o='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`;
  const E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const soleil=(x,y,q=12)=>L([0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);return `M${(x+c*(q+3)).toFixed(1)} ${(y+s*(q+3)).toFixed(1)}L${(x+c*(q+8)).toFixed(1)} ${(y+s*(q+8)).toFixed(1)}`;}).join(''),'#E0A21B',2.5)+O(x,y,q,'#F7CB45','stroke="#C98E12" stroke-width="1.5"');
  const nuit=(x,y)=>O(x,y,12,'#3A3F5C')+p(`M${x+2} ${y-8}a8 8 0 1 0 6 12a7 7 0 0 1 -6 -12Z`,'#E9E4C8');
  const goutte=(x,y,c='#3E8FC4',k=1)=>p(`M${x} ${y-9*k}Q${x+8*k} ${y+1*k} ${x+5*k} ${y+5*k}Q${x} ${y+9*k} ${x-5*k} ${y+5*k}Q${x-8*k} ${y+1*k} ${x} ${y-9*k}Z`,c,'stroke="#2C5F93" stroke-width="1"');
  const croix=(x,y,k=9)=>L(`M${x-k} ${y-k}L${x+k} ${y+k}M${x+k} ${y-k}L${x-k} ${y+k}`,ROUGE,3.5,'stroke-linecap="round"');
  const coche=(x,y)=>L(`M${x-8} ${y}L${x-2} ${y+7}L${x+9} ${y-8}`,VERT,4,'stroke-linecap="round" stroke-linejoin="round"');
  const feuille=(x,y,d,c)=>p(`M${x} ${y}q${d*.4} ${-Math.abs(d)*.6} ${d} ${-Math.abs(d)*.25}q${-d*.4} ${Math.abs(d)*.6} ${-d} ${Math.abs(d)*.25}Z`,c,'stroke="#3A5A30" stroke-width="1"');
  // Plante en pot : haut du pot en (x,y), tige de hauteur h, n paires de feuilles.
  const pot=(x,y,f='#C9774A')=>p(`M${x-15} ${y}H${x+15}L${x+11} ${y+22}H${x-11}Z`,f,S)+r(x-17,y-4,34,7,f,S);
  const plante=(x,y,h,c='#5FA04E',n=3,f=16,tige='#4F8A45',e=3)=>L(`M${x} ${y-4}V${y-h}`,tige,e)+Array.from({length:n},(_,i)=>{const q=y-h+(h-8)*i/n;return feuille(x,q,f,c)+feuille(x,q,-f,c);}).join('')+pot(x,y);
  const verre=(x,y,w,h,niv,eau=EAU,dans='')=>r(x,y+h-niv,w,niv,eau)+dans+L(`M${x} ${y}V${y+h}H${x+w}V${y}`,'#4A5A6A',2.2,'stroke-linejoin="round"');
  const grains=(pts,c,q=2)=>pts.map(([x,y])=>O(x,y,q,c,'stroke="#6B4A2B" stroke-width=".4"')).join('');
  const tas=(x,y,w,c,q=2)=>{const l=[];for(let j=0;j<3;j++)for(let i=j*1.5;i*q*2<=w-j*q*3;i++)l.push([x+i*q*2,y-j*q*1.7]);return grains(l,c,q);};

  // ── Démarche scientifique ──
  const vign=(i)=>[6+(i%3)*111,6+Math.floor(i/3)*108];
  const demarche=svg(222,[0,1,2,3,4,5].map(i=>{const [x,y]=vign(i);return r(x,y,106,102,'#F4F1E6','stroke="#D5CDB8" rx="8"');}).join('')
    +r(34,18,58,84,'#8B6B4A',S)+r(39,23,48,74,'#4A3A2C')+plante(63,74,38,'#E3CF5A',3,13,'#B9A94A')
    +perso(170,98,'#6A7FB5')+T(200,62,'?',34,ROUGE)
    +p('M246 40a24 20 0 0 1 48 -10a20 18 0 0 1 24 30a20 14 0 0 1 -24 14h-26a22 18 0 0 1 -22 -34Z','#fff',S)+O(262,88,4,'#fff',S)+O(256,98,2.5,'#fff',S)+`<g transform="translate(106 -26) scale(.9)">${plante(182,102,34,'#5FA04E',2,13)}</g>`+soleil(300,45,6)
    +r(60,122,46,86,'#4A4F66')+soleil(38,140,7)+plante(36,188,30,'#5FA04E',2,13)+plante(84,188,30,'#5FA04E',2,13)
    +r(140,128,66,82,'#fff',S)+T(173,143,'Résultats',10)+L('M146 150H200M146 176H200M146 202H200M172 150V202','#8B8790',1)+soleil(159,163,4)+nuit(159,189)+feuille(178,168,16,'#5FA04E')+feuille(178,194,16,'#E3CF5A')
    +plante(268,190,46,'#5FA04E',3,15)+coche(302,172)+soleil(306,142,7)
    +num(1,18,18)+num(2,129,18)+num(3,240,18)+num(4,18,126)+num(5,129,126)+num(6,240,126),'Six étapes dessinées, de la plante jaunie dans un placard jusqu’à la conclusion');
  const condit=(x,y,nom,lum,eau)=>r(x,y,74,84,lum?'#FFF6D6':'#5A5F7A','rx="6"')+(lum?soleil(x+17,y+20,7):nuit(x+17,y+18))+goutte(x+58,y+18)+(eau?'':croix(x+58,y+18))+plante(x+37,y+58,26,'#5FA04E',2,12)+`<text x="${x+10}" y="${y+77}" font-size="14" font-weight="800" fill="${lum?N:'#fff'}">${nom}</text>`;
  const juste=svg(216,r(0,0,340,104,'#FBE9E6')+r(0,110,340,106,'#E6F3E4')
    +condit(8,14,'A',1,1)+condit(90,14,'B',0,0)+croix(188,30)+T(252,35,'Mauvaise')+T(252,58,'la lumière change')+T(252,74,'et l’eau change')+T(252,92,'2 changements',11,ROUGE)
    +condit(8,122,'A',1,1)+condit(90,122,'B',0,1)+coche(188,138)+T(252,143,'Bonne')+T(252,166,'seule la lumière')+T(252,182,'change')+T(252,200,'1 changement',11,VERT),'Deux expériences : dans la mauvaise, lumière et eau changent ; dans la bonne, seule la lumière change');
  const schema=svg(206,r(0,0,340,206,'#fff','stroke="#D5D0E0"')+T(150,24,'Une plante en pot',14)+L('M88 29H212','#2B2B3A',1.2)
    +`<g fill="none" stroke="#4A4650" stroke-width="2"><path d="M130 142V58M130 76q12 -18 30 -10q-12 16 -30 10M130 76q-12 -18 -30 -10q12 16 30 10M130 106q12 -18 30 -10q-12 16 -30 10M130 106q-12 -18 -30 -10q12 16 30 10M102 142H158V152H102ZM106 152L112 190H148L154 152"/></g>`
    +L('M152 68H226M130 124H226M150 172H226','#2B2B3A',1.2)+T(232,72,'feuille',12,N,'start')+T(232,128,'tige',12,N,'start')+T(232,176,'pot',12,N,'start')
    +num(1,240,20)+num(2,198,98)+num(3,292,68)+L('M198 108V121','#B3261E',1.5),'Schéma au crayon d’une plante en pot, avec un titre et trois légendes');

  // ── Masse ──
  // Balance à plateaux : pivot (x,y), d = descente du plateau gauche (négatif : il monte).
  const plateaux=(x,y,d,g,dr,w=46)=>{const pl=(cx,cy,o)=>L(`M${cx} ${cy}L${cx-17} ${cy+30}M${cx} ${cy}L${cx+17} ${cy+30}`,'#6B6570',1.2)+o(cx,cy+30)+r(cx-20,cy+30,40,5,'#C9A24A',S);
    return r(x-3,y,6,74,'#8B6B4A',S)+r(x-24,y+72,48,7,'#8B6B4A',S)+pl(x-w,y+d,g)+pl(x+w,y-d,dr)+L(`M${x-w} ${y+d}L${x+w} ${y-d}`,'#4A4036',4)+O(x,y,4,'#C9A24A',S);};
  const boule=(q)=>(x,y)=>O(x,y-q,q,'#8A929C',S)+L(`M${x-q+1} ${y-q-1}H${x+q-1}`,'#5C636C',1.2);
  const plage=(q)=>(x,y)=>O(x,y-q,q,'#fff',S)+p(`M${x} ${y-2*q}Q${x-q} ${y-q} ${x} ${y}Q${x+q*.1} ${y-q} ${x} ${y-2*q}Z`,'#E2574C')+p(`M${x} ${y-2*q}A${q} ${q} 0 0 1 ${x} ${y}Q${x+q} ${y-q} ${x} ${y-2*q}Z`,'#4C87C5');
  const dispositifs=svg(266,r(0,0,340,266,'#F6F3EA')+L('M170 6V260M6 133H334','#D5CDB8',1.5,'stroke-dasharray="4 4"')
    +plateaux(84,32,14,boule(7),plage(12))
    +p('M254 72L244 98H264Z','#8B6B4A',S)+`<g transform="rotate(-14 254 70)">${r(194,67,120,6,'#C9A24A',S)+boule(8)(206,67)+plage(14)(298,67)}</g>`+O(254,70,3.5,'#4A4036')
    +L('M50 150H118','#8B6B4A',5)+L('M84 150V164','#4A4036',2)+O(84,176,14,'#D9D4C8',S)+O(84,176,3,'#4A4036')+L('M70 176V214M98 176V186','#6B4A2B',2)+boule(9)(70,232)+plage(13)(98,212)
    +L('M224 146V168','#4A4036',2)+O(224,169,3.5,'#4A4036')+r(200,168,124,5,'#C9A24A',S)+L('M236 168v-5M248 168v-5M260 168v-5M272 168v-5M284 168v-5M296 168v-5M308 168v-5','#4A4036',1.2)+L('M206 173V188','#4A4036',1.5)+emoji(206,212,'🍎',24)+L('M272 173V181','#4A4036',1.5)+p('M265 181H279L282 199H262Z','#6B7079',S)
    +num(1,16,18)+num(2,186,18)+num(3,16,150)+num(4,186,150)+T(84,128,'plateaux',11)+T(254,128,'fléau',11)+T(84,256,'poulie',11)+T(254,232,'équilibre',11,VERT)+T(254,256,'balance romaine',11),'Quatre dispositifs pour comparer des masses : plateaux, fléau, poulie, balance romaine');
  const mm=(x,y,w,h,s)=>r(x-w/2,y-h,w,h,'#C9A24A',S)+r(x-3,y-h-5,6,5,'#C9A24A',S)+T(x,y-h/2+4,s,10);
  const marquees=svg(190,r(0,0,340,190,'#F6F3EA')+r(166,52,8,100,'#8B6B4A',S)+r(130,150,80,8,'#8B6B4A',S)+L('M70 52H270','#4A4036',5)+O(170,52,5,'#C9A24A',S)
    +L('M70 52L38 112M70 52L102 112M270 52L214 112M270 52L326 112','#6B6570',1.3)+r(34,112,72,6,'#C9A24A',S)+r(210,112,120,6,'#C9A24A',S)
    +emoji(70,108,'🍎',34)+mm(238,112,34,36,'100')+mm(277,112,28,28,'50')+mm(308,112,22,20,'10')
    +T(170,28,'même niveau : les masses sont égales',12,VERT)+T(70,136,'la pomme',12)+T(270,136,'masses en grammes',11)+T(170,180,'100 + 50 + 10 = 160 g',14,ROUGE),'Balance en équilibre : une pomme d’un côté, des masses de 100, 50 et 10 grammes de l’autre');
  const elec=(x,y,a)=>r(x-36,y,72,5,'#B8BCC4',S)+r(x-30,y+5,60,23,'#E4E6EA',S)+r(x-25,y+9,50,15,'#CFE3C0','stroke="#5A6B50"')+T(x,y+21,a,12);
  const bol=(x,y,riz)=>(riz?E(x,y-21,20,8,'#FFFDF2','stroke="#BFB58F"')+grains([[x-10,y-23],[x-3,y-26],[x+5,y-25],[x+11,y-22]],'#F3EBCB',1.5):'')+p(`M${x-23} ${y-20}H${x+23}Q${x+20} ${y} ${x+8} ${y}H${x-8}Q${x-20} ${y} ${x-23} ${y-20}Z`,'#6FA3C9',S);
  const tare=svg(262,r(0,0,340,128,'#E8F1F9')+r(0,134,340,128,'#FFF4DC')+T(8,18,'Méthode 1 : la tare',12,BLEU,'start')+T(8,152,'Méthode 2 : la soustraction',12,'#8A5A00','start')
    +bol(56,76)+elec(56,76,'180 g')+bol(170,76)+elec(170,76,'0 g')+bol(284,76,1)+elec(284,76,'250 g')+fleche(98,80,128,80)+fleche(212,80,242,80)
    +T(56,120,'bol vide')+T(170,120,'touche tare')+T(284,120,'je verse le riz')
    +bol(56,210)+elec(56,210,'180 g')+bol(170,210,1)+elec(170,210,'430 g')+T(56,254,'bol vide')+T(170,254,'bol plein')+T(276,202,'430 - 180',14)+T(276,224,'= 250 g',15,ROUGE)+T(276,254,'masse du riz'),'Avec la tare, la balance affiche 250 grammes. Avec la soustraction, 430 moins 180 égale 250 grammes');

  // ── Mélanges ──
  const sable=(x,y,w)=>p(`M${x} ${y}V${y-10}Q${x+w/2} ${y-18} ${x+w} ${y-10}V${y}Z`,'#D9B56A')+grains([[x+8,y-5],[x+16,y-9],[x+25,y-5],[x+33,y-10],[x+41,y-4]].filter(a=>a[0]<x+w-2),'#A97F38',1.4);
  const melanges=svg(176,r(0,0,166,176,'#F9E6DC')+r(174,0,166,176,'#E2EFF9')+T(83,20,'Hétérogène',13)+T(257,20,'Homogène',13)
    +verre(20,42,52,80,62,EAU,sable(20,122,52))+verre(94,42,52,80,62,EAU,r(94,60,52,20,'#F2C94C')+L('M94 80H146','#B98A1E',1.5))
    +verre(194,42,52,80,62,EAU)+verre(268,42,52,80,62,'#EE9AA8')
    +T(46,140,'eau')+T(46,154,'et sable')+T(120,140,'eau')+T(120,154,'et huile')+T(220,140,'eau')+T(220,154,'salée')+T(294,140,'sirop')+T(294,154,'dans l’eau')
    +T(83,170,'je vois 2 matières',10)+T(257,170,'je n’en vois qu’une',10),'Quatre verres : eau et sable, eau et huile, eau salée, sirop dans l’eau');
  const caillou=(x,y)=>p(`M${x-12} ${y}Q${x-14} ${y-12} ${x-3} ${y-15}Q${x+11} ${y-16} ${x+12} ${y-5}Q${x+12} ${y} ${x+6} ${y}Z`,'#9AA0A6',S);
  const tamis=(y,trou)=>{let s=L(`M90 ${y}V${y-26}M230 ${y}V${y-26}`,'#8B5E3C',5),x=90;const plein=trou<10?4:10;while(x<230){s+=r(x,y-2,Math.min(plein,230-x),4,'#4A4036');x+=plein+trou;}return s;};
  const tamisage=svg(262,r(0,0,340,262,'#F6F3EA')
    +[[108,26],[143,24],[178,26],[212,24]].map(a=>caillou(a[0],a[1]+46)).join('')+tamis(74,18)
    +grains([[104,136],[118,138],[134,137],[150,138],[166,136],[182,138],[198,137],[214,138]],'#B08D57',6)+tamis(148,7)
    +grains([[112,96],[140,104],[170,94],[200,104]],'#B08D57',6)+grains([[126,92],[156,108],[186,100],[214,94],[120,112],[148,90]],'#E3C276',2)
    +grains([[108,164],[124,174],[140,162],[156,178],[172,166],[188,176],[204,164],[218,174]],'#E3C276',2)
    +p('M94 226Q160 198 226 226V236H94Z','#E3C276')+L('M88 200V238H232V200','#4A5A6A',3)
    +fleche(48,40,48,226,'#8B8790')+T(160,20,'cailloux, gravier et sable mélangés')+T(160,254,'bac')
    +num(1,256,66)+num(2,256,138)+num(3,256,222)+T(272,70,'cailloux',11,N,'start')+T(272,142,'gravier',11,N,'start')+T(272,226,'sable',11,N,'start'),'Deux tamis superposés : grands trous en haut, trous moyens dessous, bac en bas');
  const bout=(x,y,c,dans='')=>p(`M${x-9} ${y}V${y+14}Q${x-27} ${y+22} ${x-27} ${y+40}V${y+110}H${x+27}V${y+40}Q${x+27} ${y+22} ${x+9} ${y+14}V${y}Z`,'#F4FAFD')+r(x-26,y+40,52,70,c)+dans+L(`M${x-9} ${y}V${y+14}Q${x-27} ${y+22} ${x-27} ${y+40}V${y+110}H${x+27}V${y+40}Q${x+27} ${y+22} ${x+9} ${y+14}V${y}`,'#4A5A6A',2);
  // Entonnoir, filtre et récipient. (x,y) : milieu du haut de l'entonnoir. reste : solide retenu.
  const filtre=(x,y,reste,liq,coul=EAU)=>verre(x-24,y+74,48,52,22,coul)+p(`M${x-36} ${y}L${x-5} ${y+44}V${y+66}H${x+5}V${y+44}L${x+36} ${y}Z`,'#DCE3EA',S)+p(`M${x-32} ${y-4}L${x} ${y+40}L${x+32} ${y-4}Z`,'#FFFDF5','stroke="#8B7A52" stroke-width="1.5" stroke-dasharray="3 2"')+p(`M${x-22} ${y+10}L${x} ${y+40}L${x+22} ${y+10}Z`,liq)+reste+goutte(x,y+76,'#3E8FC4',.5)+goutte(x,y+89,'#3E8FC4',.5);
  const boue=svg(212,r(0,0,340,212,'#F4F6F2')
    +bout(48,46,'#B58F62',grains([[30,96],[42,108],[58,92],[66,116],[34,128],[50,138],[62,146],[40,150],[56,122]],'#6B4A2B',2))
    +bout(146,46,'#D8E2DA',r(120,140,52,16,'#7A5230')+grains([[136,104],[154,118],[160,98]],'#8B6B4A',1))
    +L('M173 132H184','#4A5A6A',5)+L('M178 132Q196 133 196 148','#8FBFD2',3.5)
    +fleche(80,110,112,110)+T(96,98,'repos',10)+p('M183 162V180H209V162Z','#D8E2DA')+L('M183 154V180H209V154','#4A5A6A',2)
    +fleche(214,118,242,92,'#B3261E',-6)
    +filtre(290,48,grains([[284,78],[290,83],[295,77],[289,74]],'#6B4A2B',1.7),'#D8E2DA','#CFE8F4')
    +num(1,48,22)+num(2,146,22)+num(3,290,22)+num(4,108,148)+L('M118 148H128',ROUGE,1.5)+num(5,222,138)+L('M212 137L186 133',ROUGE,1.5),'Eau boueuse au repos, dépôt de terre au fond, trou au-dessus du dépôt, puis filtration');

  // ── Dissolution ──
  const cuil=(x,y,tasS)=>L(`M${x} ${y}L${x+34} ${y-16}`,'#7B828C',3,'stroke-linecap="round"')+E(x-4,y+2,9,5,'#AEB5BE',S)+(tasS?E(x-4,y-1,7,4,'#fff','stroke="#B9B9C4"'):'');
  const pts=(l)=>l.map(([x,y])=>r(x-1.5,y-1.5,3,3,'#fff','stroke="#7F8FA0" stroke-width=".7"')).join('');
  const dissout=svg(164,r(0,0,340,164,'#F1F5F8')+cuil(52,34,1)+pts([[46,46],[52,54],[44,60]])+verre(26,50,60,78,56,EAU,pts([[40,84],[52,92],[62,80],[46,106],[66,112],[36,120],[56,122],[72,122]]))
    +verre(140,50,60,78,56,EAU,pts([[154,92],[178,84],[166,112],[188,108]]))+L('M170 118L184 30','#7B828C',3,'stroke-linecap="round"')+E(169,118,5,8,'#AEB5BE',S)+fleche(152,70,190,70,ROUGE,-8)
    +verre(254,50,60,78,56,EAU)+fleche(98,96,128,96)+fleche(212,96,242,96)
    +T(56,148,'je verse le sel')+T(170,148,'je remue')+T(284,148,'sel dissous')+num(1,16,18)+num(2,130,18)+num(3,244,18),'Trois verres : on verse le sel, on remue, on ne voit plus le sel');
  const deuxFiltres=svg(204,r(0,0,166,204,'#F9EFDC')+r(174,0,166,204,'#E2EFF9')+T(83,20,'eau et sable',13)+T(257,20,'eau et sel',13)
    +filtre(83,48,sable(74,86,18)+p('M67 70L83 90L99 70Q83 62 67 70Z','#D9B56A')+grains([[76,73],[83,79],[90,73],[83,70]],'#A97F38',1.5),EAU)+filtre(257,48,'',EAU)
    +T(83,192,'le sable reste')+T(257,192,'le sel passe avec l’eau'),'Deux filtres : le sable reste dans le filtre, le sel passe avec l’eau');
  const satV=(x,n,dep)=>verre(x,58,64,84,62,EAU,dep?p(`M${x} 142V136Q${x+32} 126 ${x+64} 136V142Z`,'#fff','stroke="#9AA6B2"')+pts([[x+18,137],[x+30,134],[x+42,136]]):'')+Array.from({length:n},(_,i)=>{const cx=x+8+(i%4)*16,cy=24+Math.floor(i/4)*16;return E(cx,cy,6.5,4.5,'#AEB5BE','stroke="#4A4036"')+E(cx,cy-1.5,5,2.5,'#fff','stroke="#B9B9C4" stroke-width=".7"');}).join('');
  const saturation=svg(196,r(0,0,340,196,'#F1F5F8')+satV(26,1)+satV(138,7)+satV(250,8,1)
    +T(58,160,'1 cuillère')+T(170,160,'7 cuillères')+T(282,160,'8 cuillères')+T(58,177,'5 g dissous',11,VERT)+T(170,177,'35 g dissous',11,VERT)+T(282,177,'il en reste au fond',11,ROUGE)+T(282,191,'eau saturée',11,ROUGE),'Trois verres de 100 mL : 1 cuillère et 7 cuillères de sel dissoutes, avec 8 cuillères il reste du sel au fond');

  // ── Distance et durée ──
  const drapeau=(x,y,c)=>L(`M${x} ${y}V${y-34}`,'#4A4036',2)+p(`M${x} ${y-34}L${x+17} ${y-28}L${x} ${y-22}Z`,c,S);
  const gabarit=svg(224,r(0,0,340,118,'#F6F3EA')+r(0,124,340,100,'#EAF3E2')+T(8,18,'Chemin droit : je reporte un gabarit de 20 cm',11.5,N,'start')
    +drapeau(30,72,'#5E9A58')+drapeau(310,72,'#D9483B')+Array.from({length:7},(_,i)=>r(30+i*40,74,40,14,i%2?'#F7CB45':'#8FB8DE',S)+T(50+i*40,85,i+1)).join('')+T(36,104,'départ',11)+T(304,104,'arrivée',11)+T(170,106,'7 × 20 = 140 cm',13,ROUGE)
    +T(8,142,'Chemin courbe : je pose une ficelle',11.5,N,'start')+L('M30 184C50 140 90 150 100 178S150 210 165 168','#D2C29B',14)+L('M30 184C50 140 90 150 100 178S150 210 165 168',ROUGE,2.5)
    +fleche(180,180,204,180,'#4A4036')+L('M214 168H328',ROUGE,2.5)+r(214,174,114,16,'#F7E3A1',S)+L(Array.from({length:9},(_,i)=>`M${220+i*12.5} 174v${i%4?5:9}`).join(''),'#4A4036',1)+T(96,216,'je suis le chemin')+T(271,208,'je mesure la ficelle tendue',10.5),'Sept bandes de 20 centimètres entre le départ et l’arrivée, puis une ficelle posée sur un chemin courbe');
  const chrono=(x,y,s)=>r(x-4,y-32,8,8,'#6B7079',S)+O(x,y,25,'#E4E6EA',S)+O(x,y,20,'#fff','stroke="#9AA0A6"')+T(x,y+4,s,11);
  const duree=svg(166,r(0,0,340,166,'#EEF3FA')+perso(40,74,'#6A7FB5')+`<g transform="translate(266 28)">${ILLU.maison(0,18,44,28,'#EBD9B4','#9A5A48')}</g>`+T(288,24,'école',11)+chrono(165,46,'7 min')
    +L('M30 124H310','#4A4036',2.5)+Array.from({length:8},(_,i)=>L(`M${30+i*40} 118V130`,i%7?'#4A4036':ROUGE,i%7?1.8:4)).join('')+Array.from({length:7},(_,i)=>L(`M${32+i*40} 114Q${50+i*40} 94 ${68+i*40} 114`,BLEU,1.8)+T(50+i*40,99,i+1,10,BLEU)).join('')
    +T(36,146,'10 h 15',13,ROUGE)+T(304,146,'10 h 22',13,ROUGE)+T(36,160,'instant',10)+T(304,160,'instant',10)+T(170,148,'durée : 7 minutes',12,BLEU),'Frise de 10 h 15 à 10 h 22 : sept minutes');
  const auto=(x,y,c)=>p(`M${x-27} ${y-5}V${y-13}H${x-20}L${x-14} ${y-21}H${x-3}L${x+2} ${y-13}H${x+6}V${y-5}Z`,c,S)+O(x-20,y-4,4.5,'#333')+O(x,y-4,4.5,'#333');
  // 1 cm = 1,5 px à partir de la ligne de départ (x = 84) : 150 cm -> 309 ; 156 -> 318 ; 147 -> 304,5. Repère : avant de la roue avant (centre + 4,5).
  const px=c=>84+c*1.5;
  const voiture=svg(208,r(0,0,340,208,'#F6F3EA')+p('M8 84V44L84 84Z','#C9A57A',S)+r(0,84,340,8,'#B8AE98')+`<g transform="rotate(27.8 40 60)">${auto(48,61,'#D9483B')}</g>`+L('M84 58V102',ROUGE,3)+auto(px(150)-4.5,84,'#D9483B')+L(`M${px(150)} 84V102`,ROUGE,2)
    +fleche(110,70,262,70,GRIS)+T(186,62,'elle roule pendant 3 s')+T(90,42,'ligne de départ',10.5,N,'start')
    +[[150,1],[156,2],[147,3]].map(([c,n],i)=>{const y=120+i*28;return T(40,y+5,'Essai '+n)+r(84,y-7,c*1.5,14,['#8FB8DE','#A9CF9C','#F2C98A'][i],S)+T(190,y+4,c+' cm',11);}).join('')+L('M84 102V196',ROUGE,1.5,'stroke-dasharray="3 3"'),'Une voiture descend une pente et s’arrête. Trois essais : 150, 156 et 147 centimètres');

  // ── Lumière et ombres ──
  const torche=(x,y)=>r(x-34,y-6,20,12,'#4A5A78',S)+p(`M${x-14} ${y-6}L${x} ${y-12}V${y+12}L${x-14} ${y+6}Z`,'#6C7FA3',S)+E(x,y,3,12,'#FBE38A',S);
  const J='#E0A21B';
  const materiaux=svg(252,[['Transparent','vitre',0],['Translucide','papier calque',1],['Opaque','carton',2]].map(([a,b,k])=>{const y=42+k*84;return r(0,k*84,340,80,['#EEF6FB','#F3F1F7','#F6EFE6'][k])
    +torche(44,y)+[-9,0,9].map(d=>fleche(52,y+d,114,y+d,J,0,2.5)).join('')+r(118,y-26,12,52,['#CBE7F5','#D9D5E0','#B98A56'][k],S+(k?'':' fill-opacity=".6"'))
    +(k===0?[-9,0,9].map(d=>fleche(134,y+d,182,y+d,J,0,2.5)).join(''):k===1?fleche(134,y-4,180,y-18,J,0,1.3)+fleche(134,y,182,y,J,0,1.3)+fleche(134,y+4,180,y+18,J,0,1.3):'')
    +r(194,y-18,50,36,k===2?'#B98A56':'#fff',S)+(k===0?T(219,y+6,'abc',17):k===1?[8,5,2.5].map(e=>L(`M211 ${y-4}v9M211 ${y+1}a4 4 0 1 0 -8 0a4 4 0 1 0 8 0M215 ${y-8}v13M215 ${y+1}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M235 ${y-2}a4 4 0 1 0 0 6`,'#2B2B3A',e,'opacity=".14" stroke-linecap="round"')).join(''):'')
    +T(292,y-10,a,12)+T(292,y+5,b,10)+T(292,y+20,['je vois net','je vois flou','je ne vois rien'][k],10,BLEU);}).join(''),'La lumière traverse la vitre, passe en partie dans le papier calque et ne passe pas dans le carton');
  // Ombre d'une boule : S source, C centre, rayon q ; les deux rayons tangents touchent la table (calculés).
  const ombre=(()=>{const sx=40,sy=40,cx=150,cy=120,q=30,sol=150,a=Math.atan2(cy-sy,cx-sx),b=Math.asin(q/Math.hypot(cx-sx,cy-sy));
    const x1=sx+(sol-sy)/Math.tan(a+b),x2=sx+(sol-sy)/Math.tan(a-b),u=a+Math.PI/2,P=(k)=>`${(cx+k*q*Math.cos(u)).toFixed(1)} ${(cy+k*q*Math.sin(u)).toFixed(1)}`;
    return svg(214,r(0,0,340,214,'#F2F0F7')+p('M30 138H330L340 176H0Z','#E9D3AE',S)+E((x1+x2)/2,sol+2,(x2-x1)/2,10,'#6B6070')
      +L(`M${sx} ${sy}L${x1.toFixed(1)} ${sol}M${sx} ${sy}L${x2.toFixed(1)} ${sol}`,J,2)+O(cx,cy,q,'#F0746A')+p(`M${P(-1)}A${q} ${q} 0 0 1 ${P(1)}Z`,'#8C2F2A')+O(cx,cy,q,'none',S)
      +emoji(sx-4,sy+8,'💡',28)+num(1,66,20)+num(2,128,112)+num(3,166,128)+num(4,232,152)+num(5,40,164)+T(170,200,'L’ombre est à l’opposé de la source.',12),'Une lampe à gauche éclaire une balle : sa partie droite est sombre et une ombre se forme sur la table à droite');})();
  const taille=(y,ox)=>{const sx=34,ec=300,h=13,d=h*(ec-sx)/(ox-sx);return p(`M${ox} ${y-h}L${ec} ${y-d}V${y+d}L${ox} ${y+h}Z`,'#CFCADB')+L(`M${sx} ${y}L${ec} ${y-d}M${sx} ${y}L${ec} ${y+d}`,J,2)+r(ox-4,y-h,8,2*h,'#7A5230',S)+r(ec,y-56,8,112,'#fff',S)+r(ec,y-d,8,2*d,'#3C3A45')+emoji(sx-8,y+8,'💡',24)+T(ox,y+h+16,'objet',10.5)+T(ec+22,y+4,'écran',10);};
  const tailleOmbre=svg(262,r(0,0,340,128,'#F2F0F7')+r(0,134,340,128,'#FBF3E2')+taille(68,220)+taille(200,106)+T(8,18,'Objet loin de la lampe : petite ombre',11.5,N,'start')+T(8,152,'Objet près de la lampe :',11.5,N,'start')+T(8,166,'grande ombre',11.5,N,'start'),'Le même objet forme une petite ombre loin de la lampe et une grande ombre près de la lampe');

  // ── Soleil et Lune ──
  const baton=svg(250,r(0,0,340,112,'#CFE8F8')+r(0,112,340,138,'#E3DCCB')+L('M36 90Q170 -50 304 90','#E0A21B',2,'stroke-dasharray="5 5"')
    +soleil(36,88,11)+soleil(170,24,11)+soleil(304,88,11)
    +L('M170 160L312 178','#5A5568',6)+L('M170 160L170 192','#5A5568',6)+L('M170 160L28 178','#5A5568',6)+L('M170 161V92','#8B5E3C',6,'stroke-linecap="round"')
    +T(24,124,'EST',11,BLEU)+T(312,124,'OUEST',11,BLEU)+T(200,124,'SUD',11,BLEU)+T(170,242,'NORD',11,BLEU)
    +T(74,92,'matin')+T(170,54,'milieu de la journée')+T(268,92,'soir')+T(262,196,'ombre du matin')+T(78,196,'ombre du soir')+T(170,208,'la plus courte'),'Le matin, le Soleil est à l’est et l’ombre va vers l’ouest. Vers midi, l’ombre est courte et va vers le nord. Le soir, elle va vers l’est');
  const lune=(x,y,q,k)=>{ // k : numéro de phase de 1 à 8, vue depuis la France
    const C='#F7EBB8',N0='#474C69',fond=O(x,y,q,N0,'stroke="#8A8FB0" stroke-width="1"'),dr=(rx,s)=>`M${x} ${y-q}A${q} ${q} 0 0 1 ${x} ${y+q}A${rx} ${q} 0 0 ${s} ${x} ${y-q}Z`,m=c=>`<g transform="translate(${2*x} 0) scale(-1 1)">${c}</g>`;
    const f={1:'',2:p(dr(q*.66,0),C),3:p(`M${x} ${y-q}A${q} ${q} 0 0 1 ${x} ${y+q}Z`,C),4:p(dr(q*.6,1),C),5:O(x,y,q,C)};
    return fond+(k<=5?f[k]:m(f[10-k]));};
  const noms=[['Nouvelle','lune'],['Premier','croissant'],['Premier','quartier'],['Gibbeuse','croissante'],['Pleine','lune'],['Gibbeuse','décroissante'],['Dernier','quartier'],['Dernier','croissant']];
  const phases=svg(220,r(0,0,340,220,'#1E2340')+noms.map(([a,b],i)=>{const x=44+(i%4)*84,y=44+Math.floor(i/4)*110;return lune(x,y,24,i+1)+T(x,y+42,a,11,'#fff')+T(x,y+55,b,11,'#fff')+T(x-34,y-18,i+1,12,'#F7CB45');}).join(''),'Les huit phases de la Lune dans l’ordre, éclairées à droite puis à gauche');
  const orbite=svg(252,r(0,0,340,252,'#1E2340')+O(150,126,90,'none','stroke="#7C82A8" stroke-width="1.5" stroke-dasharray="4 4"')
    +[40,84,126,168,212].map(y=>fleche(296,y,262,y,'#F7CB45',0,2)).join('')+p('M340 46Q292 126 340 206Z','#F7CB45','stroke="#E0A21B" stroke-width="2"')
    +O(150,126,17,'#3E8FC4')+p('M150 109A17 17 0 0 0 150 143Z','#1B3F5E')+p('M152 115q8 -2 10 5q-6 6 -9 2ZM153 130q6 0 7 4q-4 4 -6 3Z','#6FB267')
    +Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,x=+(150+90*Math.cos(a)).toFixed(1),y=+(126-90*Math.sin(a)).toFixed(1),nx=+(150+(i%4?58:60)*Math.cos(a)).toFixed(1),ny=+(126-(i%4?58:60)*Math.sin(a)+4).toFixed(1);return O(x,y,12,'#474C69')+p(`M${x} ${y-12}A12 12 0 0 1 ${x} ${y+12}Z`,'#F7EBB8')+T(nx,ny,i+1,13,'#F7CB45');}).join('')
    +T(150,158,'Terre',11,'#fff')+T(308,24,'Soleil',11,'#fff')+fleche(36,64,24,94,'#C9CDE8',-3),'La Lune tourne autour de la Terre. Sa moitié tournée vers le Soleil est toujours éclairée');

  // ── Espèces ──
  const merle=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${L('M-2 8V16M4 8V16','#8A5A10',2)+p('M-26 10L-10 -2Q-4 -12 6 -12Q10 -20 17 -16Q23 -12 19 -4Q16 10 0 10Q-8 10 -12 6L-24 14Z','#2E2C33')+p('M20 -13L29 -10L20 -7Z','#F2A31B')+O(16,-11,1.8,'#fff','stroke="#F2A31B"')+L('M-10 1Q0 6 9 -1','#77737F',1.5)}</g>`;
  const espece=svg(172,r(0,0,340,82,'#E6F3E4')+r(0,88,340,84,'#FBE9E6')+emoji(44,46,'🐩',34)+T(86,42,'+',20)+emoji(128,46,'🐕',34)+T(44,68,'caniche')+T(128,68,'labrador')+fleche(160,36,196,36,VERT)+emoji(226,46,'🐶',24)+emoji(256,46,'🐶',24)+T(241,68,'des petits')+coche(308,38)
    +emoji(44,134,'🐕',34)+T(86,130,'+',20)+emoji(128,134,'🐈',34)+T(44,156,'chien')+T(128,156,'chat')+fleche(160,124,196,124,ROUGE)+T(241,128,'pas de petits',12)+croix(308,124)+T(241,156,'2 espèces'),'Un caniche et un labrador peuvent avoir des petits, pas un chien et un chat');
  const boites=svg(246,r(4,4,332,238,'#DCEAF6','stroke="#2C5F93" stroke-width="2.5" rx="10"')+T(170,23,'Squelette avec vertèbres : les vertébrés',12,BLEU)
    +r(92,36,236,198,'#E4F1D9','stroke="#2F6B34" stroke-width="2.5" rx="10"')+T(210,55,'Quatre membres',12,VERT)+r(176,68,144,158,'#FBE6CF','stroke="#9A5A10" stroke-width="2.5" rx="10"')+T(248,87,'Poils et mamelles :',12,'#7A4300')+T(248,102,'les mammifères',12,'#7A4300')
    +emoji(48,128,'🐟',36)+T(48,150,'truite')+emoji(134,104,'🐸',34)+T(134,124,'grenouille')+merle(134,176)+T(134,206,'merle')+emoji(248,138,'🐈',34)+T(248,156,'chat')+emoji(248,196,'🦇',34)+T(248,215,'chauve-souris'),'Trois boîtes emboîtées : vertébrés, quatre membres, mammifères');
  const question=(y,s)=>r(12,y,142,26,'#E7E2F5','stroke="#6A5AA8" stroke-width="1.5" rx="8"')+T(83,y+17,s,12);
  const cloporte=(x,y)=>L([0,1,2,3,4,5,6].map(i=>`M${x-13+i*4.3} ${y-9}V${y+9}`).join(''),'#4A4650',1.6)+E(x,y,18,7,'#8A8794',S)+L([0,1,2,3,4,5].map(i=>`M${x-11+i*4.3} ${y-5}V${y+5}`).join(''),'#4A4650',1)+L(`M${x+17} ${y-2}l7 -5M${x+17} ${y+2}l7 5`,'#4A4650',1.4);
  const millep=(x,y)=>L(Array.from({length:16},(_,i)=>`M${x-28+i*3.7} ${y-7}V${y+7}`).join(''),'#6B4A2B',1.3)+r(x-31,y-3.5,62,7,'#A8642F',S+' rx="3.5"')+L(`M${x+30} ${y-2}l7 -5M${x+30} ${y+2}l7 5`,'#6B4A2B',1.4);
  const cle=svg(266,r(0,0,340,266,'#F7F5FC')+question(12,'1. Des pattes ?')+question(74,'2. Six pattes ?')+question(136,'3. Huit pattes ?')+question(198,'4. Quatorze pattes ?')
    +[[12,'non'],[74,'oui'],[136,'oui'],[198,'oui']].map(([y,s])=>fleche(156,y+13,204,y+13,s==='oui'?VERT:ROUGE)+T(178,y+8,s,11,s==='oui'?VERT:ROUGE)).join('')
    +[[38,'oui'],[100,'non'],[162,'non']].map(([y,s])=>fleche(83,y+2,83,y+34,s==='oui'?VERT:ROUGE)+T(102,y+22,s,11,s==='oui'?VERT:ROUGE)).join('')+fleche(83,226,83,242,ROUGE)+T(102,238,'non',11,ROUGE)
    +emoji(232,34,'🐌',24)+T(292,22,'ver de terre,',10.5)+T(292,35,'limace, escargot',10.5)+emoji(232,96,'🐜',24)+T(292,91,'insecte')+emoji(232,158,'🕷️',24)+T(292,153,'araignée')+cloporte(232,211)+T(292,215,'cloporte')+millep(50,255)+T(96,259,'peut-être un mille-pattes',11,N,'start'),'Clé de détermination : quatre questions sur le nombre de pattes');

  // ── Reproduction ──
  const sperm=(x,y)=>L(`M${x-5} ${y}q-6 -5 -11 0t-11 0`,'#4A5A78',1.6)+E(x,y,6,4,'#6C7FA3',S);
  const ovule=(x,y)=>O(x,y,15,'#F8D5A8',S)+O(x,y,5,'#E0894A');
  const etapesRep=svg(300,r(0,0,340,104,'#FDF6EC')+r(0,110,166,190,'#FFF3D2')+r(174,110,166,190,'#E8EFF8')
    +sperm(50,40)+T(44,70,'spermatozoïde',10.5)+T(44,84,'(mâle)',10)+T(90,45,'+',18)+ovule(132,40)+T(132,70,'ovule',10.5)+T(132,84,'(femelle)',10)+fleche(166,40,206,40)+T(186,58,'fécondation',10.5,ROUGE)+O(262,40,17,'#F8D5A8','stroke="#B3261E" stroke-width="2.5"')+O(262,40,6,'#B3261E')+T(262,74,'œuf fécondé',12)+num(1,232,20)
    +T(83,128,'Dans un œuf pondu',12)+emoji(56,174,'🐔',30)+p('M104 158q0 -20 13 -20t13 20q0 15 -13 15t-13 -15Z','#FFF8EA',S)+O(117,159,6,'#F2B632')+O(117,158,2,'#B3261E')+T(83,196,'l’embryon grandit')+fleche(83,206,83,232)+emoji(83,266,'🐣',30)+T(83,288,'éclosion',12,ROUGE)
    +T(257,128,'Dans le corps de la mère',12)+emoji(257,176,'🐈',38)+T(257,196,'l’embryon grandit')+fleche(257,206,257,232)+emoji(257,266,'🐱',28)+T(257,288,'naissance',12,ROUGE)
    +num(2,16,172)+num(3,16,262),'De la fécondation à l’éclosion du poussin ou à la naissance du chaton');
  const chatte=p('M196 96Q184 54 206 38L208 22L220 32H232L244 22L246 42Q252 54 244 64Q300 54 312 100Q318 140 300 146H212Q196 136 196 96Z','#D9A066',S)+L('M306 132Q332 126 324 96','#D9A066',8,'stroke-linecap="round"')+O(215,48,2.5,N)+O(233,48,2.5,N)+p('M221 55H227L224 59Z','#B3261E')+p('M238 84Q270 66 300 92Q308 132 284 136H244Q226 116 238 84Z','#FBE3DC','stroke="#9A5A48" stroke-width="1.5"')
    +[[256,96],[280,104],[254,120]].map(([x,y])=>E(x,y,12,8,'#B97A42',S)+p(`M${x-15} ${y-3}l0 -8l5 3h3l4 -3l1 8q-2 5 -7 5t-6 -5Z`,'#C98B52',S)).join('');
  const ovivi=svg(216,r(0,0,166,216,'#FFF3D2')+r(174,0,166,216,'#E8EFF8')+T(83,18,'Ovipare : la poule',12)+T(257,18,'Vivipare : la chatte',12)
    +p('M28 104Q30 34 83 32T138 104Q136 154 83 154T28 104Z','#E8C9A0',S)+p('M35 104Q37 41 83 39T131 104Q129 147 83 147T35 104Z','#FCFCF7')+O(83,104,27,'#F2B632','stroke="#C98E12" stroke-width="1.5"')+p('M72 90q8 -11 18 -5q8 6 -1 12q-10 4 -17 -7Z','#B3261E')
    +chatte+num(1,42,140)+num(2,54,66)+num(3,100,116)+num(4,112,82)+L('M102 84L92 88',ROUGE,1.5)+num(5,322,54)+L('M315 61L290 88',ROUGE,1.5)+T(83,178,'réserves de l’œuf')+T(83,196,'puis éclosion',12,ROUGE)+T(257,178,'nourri par la mère')+T(257,196,'puis naissance',12,ROUGE),'Un œuf ouvert avec sa coquille, son blanc, son jaune et l’embryon ; une chatte avec ses petits dans son ventre');
  const boite=(x,y,w,a,b,c,h=38)=>r(x-w/2,y,w,h,c,S+' rx="8"')+T(x,y+(b?16:h/2+4),a,12)+(b?T(x,y+30,b,10):'');
  const relier=svg(204,r(0,0,340,204,'#F7F8F4')+boite(74,12,132,'Fécondation externe','souvent dans l’eau','#CFE6F4')+boite(250,12,164,'Fécondation interne','dans le corps de la femelle','#F8DDCB')
    +fleche(74,52,74,92)+fleche(222,52,192,92)+fleche(270,52,284,92)+boite(74,96,104,'Ovipare','','#FFF0C2',28)+boite(184,96,88,'Ovipare','','#FFF0C2',28)+boite(288,96,88,'Vivipare','','#DCE6F5',28)
    +emoji(48,160,'🐟',28)+T(48,180,'truite')+emoji(104,160,'🐸',28)+T(106,180,'grenouille')+emoji(168,160,'🐔',28)+T(166,180,'poule')+emoji(208,160,'🦎',28)+T(208,180,'lézard')+emoji(268,160,'🐈',28)+T(266,180,'chat')+emoji(312,160,'🐬',28)+T(312,180,'dauphin'),'Fécondation externe : ovipare. Fécondation interne : ovipare ou vivipare');

  // ── Écosystèmes ──
  const champi=(x,y,k=1)=>r(x-3*k,y-10*k,6*k,10*k,'#F4EBDA',S)+p(`M${x-10*k} ${y-9*k}Q${x} ${y-24*k} ${x+10*k} ${y-9*k}Z`,'#B9673C',S);
  const eco=svg(236,r(0,0,340,118,'#D6ECF8')+soleil(304,30,13)+p('M0 112Q80 98 170 112T340 108V236H0Z','#B7D694')+p('M0 196H340V236H0Z','#9A7248')+p('M176 148Q190 128 250 130T332 150Q326 186 250 188T176 148Z','#8EC5E8','stroke="#5E93B5" stroke-width="1.5"')
    +r(46,76,14,92,'#7A5230',S)+O(52,48,34,'#4F8A45',S)+O(28,66,18,'#5B984F')+O(78,66,18,'#5B984F')+emoji(118,62,'🐦',22)+L('M312 150V112M320 152V120','#4F8A45',3)+E(312,112,3,8,'#7A5230')+E(320,120,3,8,'#7A5230')
    +emoji(232,168,'🐸',24)+emoji(128,182,'🐌',20)+emoji(268,104,'🦋',18)+champi(84,178)+champi(100,182,.7)+feuille(148,160,13,'#4F8A45')+feuille(148,160,-13,'#4F8A45')+L('M148 168V158','#4F8A45',2)+emoji(64,222,'🪱',18)
    +num(1,52,46)+num(2,146,52)+num(3,84,146)+num(4,290,164)+num(5,190,216)+num(6,206,30),'Une mare et un arbre avec des animaux, des plantes, des champignons, de l’eau, un sol et de l’air');
  const thermo=(x,y,h,v,max=30)=>{const k=(h-8)*v/max;return r(x-4,y,8,h,'#fff',S+' rx="4"')+r(x-2,y+h-k,4,k+4,'#D9483B')+O(x,y+h+5,8,'#D9483B',S);};
  const haieCour=svg(222,r(0,0,166,222,'#D9E8D2')+r(174,0,166,222,'#FBEDC8')+T(83,20,'La haie',13)+T(257,20,'La cour goudronnée',13)
    +r(0,142,166,38,'#8B6B4A')+[[28,104],[62,92],[98,98],[134,106],[46,122],[82,120],[118,124]].map(([x,y])=>O(x,y,24,'#4F8A45','stroke="#3A6A33"')).join('')+merle(70,88,.6)+emoji(112,134,'🕷️',17)+emoji(44,168,'🐌',18)+cloporte(88,162)+goutte(130,164,'#3E8FC4',.8)+goutte(148,162,'#3E8FC4',.8)
    +r(174,142,166,38,'#7D7C80')+soleil(214,54,12)+emoji(232,166,'🐜',14)+emoji(272,172,'🐜',14)+thermo(20,28,38,17)+T(48,46,'17 °C',12)+thermo(312,28,38,24)+T(284,46,'24 °C',12)
    +T(83,198,'ombre, sol humide')+T(83,213,'beaucoup d’espèces',11,VERT)+T(257,198,'soleil, sol sec')+T(257,213,'quelques fourmis',11,ROUGE),'La haie, à 17 degrés, abrite plus d’espèces que la cour goudronnée, à 24 degrés');
  const puceron=(x,y)=>L(`M${x-5} ${y+4}l-4 6M${x} ${y+5}v7M${x+5} ${y+4}l4 6M${x-9} ${y-3}l-7 -6M${x-9} ${y-1}l-8 -2`,'#3A5A30',1.4)+E(x,y,11,7,'#9CCB6A',S)+O(x-7,y-1,1.3,N);
  const fleur=(x,y)=>L(`M${x} ${y+12}V${y+46}`,'#4F8A45',3)+feuille(x,y+36,15,'#5FA04E')+[0,1,2,3,4,5].map(i=>O(+(x+11*Math.cos(i*Math.PI/3)).toFixed(1),+(y+11*Math.sin(i*Math.PI/3)).toFixed(1),8,'#E589B0','stroke="#A84F78"')).join('')+O(x,y,8,'#F7CB45',S);
  const relations=svg(222,r(0,0,340,98,'#FBE9E6')+r(0,104,340,118,'#E6F3E4')+T(8,18,'Prédation',13,ROUGE,'start')+T(8,122,'Coopération',13,VERT,'start')
    +puceron(64,46)+puceron(38,60)+puceron(86,62)+T(62,86,'pucerons : les proies')+fleche(112,54,218,54)+T(165,44,'sont mangés par')+emoji(260,64,'🐞',32)+T(260,86,'coccinelle : le prédateur')
    +emoji(64,172,'🐝',34)+T(64,196,'abeille')+fleur(276,152)+T(276,214,'fleur')+fleche(244,146,98,146,'#B07A00')+T(170,136,'donne du nectar')+fleche(98,172,244,172,VERT)+T(170,190,'transporte le pollen'),'Des pucerons mangés par une coccinelle ; une abeille et une fleur qui s’aident');

  // ── Réseaux alimentaires ──
  const chaine=svg(136,r(0,0,340,136,'#EFF6E8')+[['🍃','feuille','de chêne',36],['🐛','chenille','',124],['🐦','mésange','',212],['🦅','épervier','',302]].map(([e,a,b,x])=>emoji(x,68,e,34)+T(x,90,a)+(b?T(x,104,b):'')).join('')+[62,150,240].map(x=>fleche(x,56,x+36,56,ROUGE,0,3)).join('')+[80,168,258].map(x=>T(x,28,'est mangé',10.5,ROUGE)+T(x,41,'par',10.5,ROUGE)).join('')
    +fleche(40,120,296,120,VERT,0,2)+r(106,112,126,16,'#EFF6E8')+T(169,124,'la matière passe',11,VERT),'Chaîne alimentaire : feuille de chêne, chenille, mésange, épervier. Les flèches vont du mangé vers le mangeur');
  const reseau=(ch)=>{const g=ch?'#C6C2CC':ROUGE,n=(x,y,e,a)=>emoji(x,y,e,30)+T(x,y+18,a,12);
    return svg(238,r(0,0,340,80,'#FBE9E0')+r(0,80,340,80,'#FFF6DC')+r(0,160,340,78,'#E3F1D8')
      +n(112,42,'🦊','renard')+n(262,42,'🦉','chouette')+n(70,120,'🐇','lapin')+n(214,120,'🐁','campagnol')+n(70,202,'🌿','herbe')+n(262,202,'🌾','graines')
      +fleche(70,172,70,144)+fleche(74,90,100,66,ROUGE,0,ch?5:2.5)+fleche(92,178,188,142,g)+fleche(256,172,228,144,g)+fleche(198,90,136,62,g)+fleche(222,90,252,66,g)
      +(ch?croix(214,110,18)+fleche(306,24,306,54,BLEU,0,5)+T(306,70,'moins',10.5,BLEU)+fleche(26,100,26,130,BLEU,0,5)+T(28,146,'moins',10.5,BLEU)
        :T(8,14,'prédateurs',10,'#5E5A66','start')+T(332,94,'végétariens',10,'#5E5A66','end')+T(332,174,'végétaux',10,'#5E5A66','end')),ch?'Le campagnol disparaît : moins de chouettes, peut-être moins de lapins':'Réseau : herbe, graines, lapin, campagnol, renard, chouette, reliés par six flèches');};

  // ── Végétaux ──
  const besoins=svg(256,r(0,0,340,160,'#DDEFFA')+r(0,160,340,96,'#A67C50')+soleil(40,36,16)
    +L('M170 162V54','#4F8A45',6)+[[72,40],[100,46],[128,38]].map(([y,f])=>feuille(170,y,f,'#5FA04E')+feuille(170,y,-f,'#5FA04E')).join('')+feuille(170,58,14,'#6DB25A')+feuille(170,58,-14,'#6DB25A')
    +L('M170 160V236M170 172Q140 184 126 214M170 172Q200 184 214 214M170 192Q152 206 148 236M170 192Q188 206 192 236','#F1DFB9',4,'stroke-linecap="round"')
    +fleche(68,48,126,72,J,0,3.5)+T(44,80,'lumière',12)+fleche(292,66,222,86,'#6A7FB5',0,3.5)+T(286,42,'air (dioxyde',12)+T(286,56,'de carbone)',12)
    +goutte(66,210)+goutte(52,222)+fleche(82,212,120,212,'#BFE3F7',0,3.5)+T(54,246,'eau',12,'#fff')+[[288,204],[299,211],[280,215],[293,222]].map(([x,y])=>r(x-3,y-3,6,6,'#fff',S)).join('')+fleche(270,212,220,212,'#fff',0,3.5)+T(288,246,'sels minéraux',12,'#fff')
    +num(1,212,120)+num(2,170,146)+num(3,170,218),'Une plante reçoit la lumière et le dioxyde de carbone par ses feuilles, l’eau et les sels minéraux par ses racines');
  const potExp=(i,nom,tt,eau,lum,ter,res)=>{const x=4+i*84;return r(x,4,80,172,lum?'#FFF8DF':'#5A5F7A','rx="7"')+(lum?soleil(x+18,24,6):nuit(x+18,24))+goutte(x+60,24)+(eau?'':croix(x+60,24))+tt(x+40,140)+(ter?'':r(x+25,131,30,9,'#fff',S)+O(x+31,132,4,'#fff',S)+O(x+40,131,4,'#fff',S)+O(x+49,132,4,'#fff',S))+T(x+40,172,nom,11,lum?N:'#fff')+T(x+40,192,res[0],10.5)+T(x+40,205,res[1],10.5);};
  const pots=svg(212,potExp(0,'A témoin',(x,y)=>plante(x,y,76,'#5FA04E',4,18),1,1,1,['verte, bien','développée'])
    +potExp(1,'B sans eau',(x,y)=>L(`M${x} ${y}V${y-34}Q${x} ${y-54} ${x+14} ${y-46}T${x+20} ${y-26}`,'#9A8A3A',3)+p(`M${x} ${y-26}q-10 2 -13 18q12 -2 13 -18ZM${x+16} ${y-44}q12 4 11 20q-12 -5 -11 -20ZM${x+2} ${y-44}q-12 0 -17 16q14 0 17 -16Z`,'#B59A45','stroke="#6B5A20"')+pot(x,y),0,1,1,['fanée',''])
    +potExp(2,'C dans le noir',(x,y)=>plante(x,y,92,'#E6E3A0',3,9,'#DAD9A0',1.8),1,0,1,['pâle, tige longue','et fragile'])
    +potExp(3,'D sur coton',(x,y)=>plante(x,y,44,'#8DBB6A',2,13),1,1,0,['pousse, puis','moins bien']),'Quatre pots comparés : A témoin, B sans eau, C dans le noir, D sur coton');
  const croiss=svg(212,r(0,0,340,212,'#F4F8EF')+r(20,40,20,136,'#F7E3A1',S)+Array.from({length:17},(_,i)=>L(`M40 ${176-i*8}H${i%5?34:29}`,'#4A4036',1)).join('')+[0,5,10,15].map(i=>T(13,180-i*8,i,10)).join('')+T(30,32,'cm')
    +[[4,92,1],[9,178,2],[15,264,3]].map(([c,x,s],i)=>{const h=c*8;return L(`M40 ${176-h}H${x+20}`,GRIS,1,'stroke-dasharray="3 3"')+L(`M${x} 176V${176-h}`,'#4F8A45',4)+Array.from({length:s+1},(_,k)=>{const q=176-h+6+k*Math.min(26,(h-10)/(s+1)+2);return feuille(x,q,14,'#5FA04E')+feuille(x,q,-14,'#5FA04E');}).join('')+T(x+38,174-h,c+' cm',13,ROUGE)+T(x,194,'semaine '+s);}).join('')+L('M20 177H330','#8B6B4A',3)
    +L('M324 56H330V144H324',VERT,2)+T(310,104,'+ 11',12,VERT),'Le témoin mesure 4, puis 9, puis 15 centimètres');

  // ── Météo ──
  const instruments=svg(256,r(0,0,340,256,'#E4F1FA')+L('M170 6V250M6 128H334','#B8CEDD',1.5,'stroke-dasharray="4 4"')
    +r(70,12,30,78,'#fff',S+' rx="6"')+r(82,18,6,56,'#F4F4F8','stroke="#8B8790"')+r(83,42,4,36,'#D9483B')+O(85,80,6,'#D9483B')+L('M90 24h6M90 34h6M90 44h6M90 54h6M90 64h6','#4A4036',1.2)
    +r(236,58,36,28,EAU)+L('M236 20V88H272V20M232 16L236 20M276 16L272 20','#4A5A6A',2.5)+L('M272 78h-8M272 68h-12M272 58h-8M272 48h-12M272 38h-8','#4A4036',1.2)+goutte(222,22,'#3E8FC4',.7)+goutte(290,30,'#3E8FC4',.7)+goutte(254,18,'#3E8FC4',.7)
    +L('M85 216V164','#4A4036',4)+L('M85 162L53 154M85 162L115 150M85 162L88 184','#4A4036',2.5)+O(50,153,9,'#D9483B',S)+O(118,148,9,'#D9483B',S)+O(89,190,9,'#D9483B',S)+fleche(62,140,104,136,BLEU,-6,2)
    +L('M254 216V150','#4A4036',4)+L('M226 188H282M254 177V199','#4A4036',2)+T(219,192,'O')+T(290,192,'E')+r(226,149,50,4,'#8B5E3C')+p('M214 151L230 142V160Z','#B3261E',S)+p('M272 151L288 138V164Z','#B3261E',S)+L('M182 142Q190 136 196 142T208 142M182 156Q190 150 196 156T208 156',BLEU,2)
    +T(85,106,'thermomètre',12)+T(85,120,'température : °C',10.5)+T(254,106,'pluviomètre',12)+T(254,120,'pluie : mm',10.5)+T(85,234,'anémomètre',12)+T(85,248,'vitesse du vent : km/h',10.5)+T(254,234,'girouette',12)+T(254,248,'ici, vent d’ouest',10.5),'Quatre instruments : thermomètre, pluviomètre, anémomètre, girouette');
  const station=svg(214,r(0,0,166,214,'#E6F3E4')+r(174,0,166,214,'#FBE9E6')+T(83,20,'Oui',14,VERT)+T(257,20,'Non',14,ROUGE)+coche(116,15)+croix(290,15,7)+r(0,160,166,54,'#B7D694')+r(174,160,166,54,'#D2CDB8')
    +L('M28 160V108M76 160V108','#8B6B4A',4)+p('M16 76L52 58L88 76Z','#fff',S)+r(22,76,60,46,'#F7F7F2',S)+thermo(52,80,26,12)+r(118,128,20,34,'#F4FAFD')+r(118,150,20,10,EAU)+L('M118 126V160H138V126','#4A5A6A',2.5)+goutte(112,104,'#3E8FC4',.7)+goutte(128,92,'#3E8FC4',.7)+goutte(144,106,'#3E8FC4',.7)
    +soleil(198,52,11)+r(232,64,14,96,'#C98B6B',S)+thermo(216,84,44,28)+L('M308 160V112','#7A5230',8)+O(304,88,28,'#4F8A45',S)+L('M276 134V160H296V134','#4A5A6A',2.5)
    +T(52,178,'à l’ombre,')+T(52,192,'à l’abri')+T(128,178,'endroit')+T(128,192,'dégagé')+T(218,178,'en plein soleil,',10.5)+T(218,192,'mur chaud',10.5)+T(302,178,'sous un arbre',10.5),'À gauche, un thermomètre à l’ombre et un pluviomètre dégagé. À droite, un thermomètre au soleil et un pluviomètre sous un arbre');
  const jx=[72,130,188,246,304],yt=v=>112-v*6,yp=v=>222-v*5;
  const graphe=svg(254,r(0,0,340,254,'#FCFCFE')+T(8,16,'Température à 10 h (°C)',11.5,ROUGE,'start')+[0,5,10].map(v=>L(`M40 ${yt(v)}H330`,'#DDD9E6',1)+T(28,yt(v)+4,v,10)).join('')+L('M40 24V112H330',N,1.8)
    +L(`M72 ${yt(12)}L130 ${yt(10)}M246 ${yt(9)}L304 ${yt(13)}`,ROUGE,2.5)+L(`M130 ${yt(10)}L246 ${yt(9)}`,ROUGE,1.8,'stroke-dasharray="4 4"')+[[0,12],[1,10],[3,9],[4,13]].map(([i,v])=>O(jx[i],yt(v),4.5,ROUGE)+T(jx[i],yt(v)-9,v,12)).join('')
    +T(8,138,'Pluie (mm)',11.5,BLEU,'start')+[0,5,10].map(v=>L(`M40 ${yp(v)}H330`,'#DDD9E6',1)+T(28,yp(v)+4,v,10)).join('')+[[0,0],[1,6],[3,11],[4,0]].map(([i,v])=>(v?r(jx[i]-14,yp(v),28,v*5,'#6FA9D6',S):'')+T(jx[i],yp(v)-5,v,12)).join('')+L('M40 150V222H330',N,1.8)
    +['lundi','mardi','mercredi','jeudi','vendredi'].map((j,i)=>T(jx[i],240,j,10.5,i===2?'#77727F':N)).join('')+T(188,208,'pas de',10,'#5E5A66')+T(188,219,'mesure',10,'#5E5A66'),'Courbe des températures : 12, 10, 9 et 13 degrés. Barres de pluie : 0, 6, 11 et 0 millimètres');

  // ── Cerveau ──
  const tete='M222 250Q214 214 236 188Q272 156 268 110Q262 26 176 24Q94 26 92 104Q92 114 78 136Q74 144 90 146Q86 154 91 160Q88 166 93 170Q92 190 108 192Q130 190 140 200Q146 220 140 250Z';
  const cerv='M112 108C106 62 146 42 184 44C232 46 256 84 250 122C244 144 220 146 204 142C186 154 154 150 142 134C124 134 114 124 112 108Z';
  const cerveau=svg(250,r(0,0,340,250,'#EDF1F8')+p(tete,'#F0CDAE',S)+p('M206 138Q216 190 190 250H176Q196 190 190 142Z','#F4E3A0',S)+p(cerv,'#F4B9C0','stroke="#9A4A5A" stroke-width="2"')
    +p('M171 45L186 44Q186 74 176 104L163 102Q172 74 171 45Z','#E2574C')+p('M188 44L203 46.5Q204 76 192 106L179 104.5Q189 74 188 44Z','#F2A33A')+p('M247 98Q253 124 244 133Q232 140 222 138Q222 112 247 98Z','#5B8FC9')+E(180,130,20,9,'#63A55C')+E(141,112,15,11,'#8E6BB8')
    +E(207,118,13,9,'none','stroke="#3A2A50" stroke-width="2" stroke-dasharray="3 2"')+p('M188 160q14 -14 20 2q0 14 -14 18','#E8BE98',S)+O(108,126,3,N)
    +L('M238 120L296 128M196 60L236 20M172 70L142 14M172 134L40 176M136 112L46 92M214 114L296 74',N,1.2)
    +num(1,304,130)+num(2,136,14)+num(3,246,16)+num(4,32,178)+num(5,38,90)+num(6,304,70)+num(7,160,222)+L('M170 222H184',N,1.2),'Tête vue de profil, tournée vers la gauche, avec les zones du cerveau numérotées');
  const ballon=svg(226,r(0,0,340,226,'#EEF5E9')+`<g transform="translate(296 92)">${O(0,0,20,'#E2574C',S)+L('M-20 0H20M0 -20Q-12 0 0 20M0 -20Q12 0 0 20','#fff',1.8)}</g>`
    +p('M62 226Q58 156 96 144H124Q156 150 158 226Z','#6A7FB5',S)+L('M138 166L196 176L246 126','#4A4036',23,'stroke-linecap="round" stroke-linejoin="round"')+L('M138 166L196 176L246 126','#F0CDAE',20,'stroke-linecap="round" stroke-linejoin="round"')+O(252,118,12,'#F0CDAE',S)
    +r(100,124,20,24,'#F0CDAE')+p('M62 78Q62 28 112 28Q158 28 160 78L170 96Q172 102 160 102Q160 132 130 134H100Q62 128 62 78Z','#F0CDAE',S)+E(106,68,36,28,'#F4B9C0','stroke="#9A4A5A" stroke-width="2"')+E(150,80,5,4,'#fff',S)+O(152,80,2.2,N)
    +fleche(272,88,164,80,J,0,3)+fleche(146,78,118,68,BLEU,0,3)+fleche(104,84,186,172,ROUGE,16,3)
    +num(1,212,68)+num(2,142,60)+num(3,92,62)+num(4,118,158)+num(5,272,140),'Les yeux captent le ballon, un nerf prévient le cerveau, qui envoie un ordre aux muscles du bras');
  const illusion=svg(188,r(0,0,340,188,'#FBFAF4')+L('M70 44H270',N,4)+L('M86 30L70 44L86 58M254 30L270 44L254 58',N,4,'stroke-linejoin="round"')+L('M70 104H270',N,4)+L('M54 90L70 104L54 118M286 90L270 104L286 118',N,4,'stroke-linejoin="round"')
    +L('M70 22V146M270 22V146',ROUGE,1.5,'stroke-dasharray="4 4"')+r(70,146,200,18,'#F7E3A1',S)+L(Array.from({length:21},(_,i)=>`M${70+i*10} 146v${i%5?5:10}`).join(''),'#4A4036',1)+T(34,48,'A',15)+T(34,109,'B',15)+T(170,182,'à la règle : même longueur !',12,ROUGE),'Illusion : deux traits de même longueur avec des pointes différentes');

  // ── Attention et mémoire ──
  const attention=svg(190,r(0,0,340,190,'#34374F')+p('M70 108L330 42V178Z','#FBE9A2')+p('M70 108L330 42V178Z','#FFF3C4','opacity=".6"')+r(12,97,42,22,'#8C93B8',S)+p('M54 97L72 90V126L54 119Z','#AEB5D6',S)+E(72,108,4,18,'#FFF7D0',S)
    +r(218,82,74,56,'#fff',S)+L('M255 82V138','#8B8790',1.5)+L('M224 94h24M224 104h24M224 114h18M262 94h24M262 104h24','#6A7FB5',2)+T(272,77,'mon exercice',12)
    +`<g opacity=".55">${emoji(130,56,'📺',28)+emoji(198,46,'📱',24)+emoji(140,170,'🎮',26)+emoji(60,62,'💬',24)}</g>`+T(100,20,'le reste est dans l’ombre',11,'#fff'),'Une lampe de poche éclaire un exercice ; la télévision, le téléphone et la console restent dans l’ombre');
  const memoire=svg(196,r(0,0,340,196,'#F3F1FA')+r(8,62,92,66,'#FFE6B8',S+' rx="8"')+T(54,56,'court terme',12)+[28,46,64,82].map((x,i)=>r(x-7,88,14,16,'#fff',S)+T(x,100,[4,7,2,9][i],11)).join('')+T(54,144,'moins d’une minute',10)+T(54,157,'peu d’éléments',10)
    +fleche(106,95,198,95,VERT,0,4)+T(152,58,'comprendre')+T(152,72,'relier')+T(152,86,'revoir',11)+T(152,118,'plusieurs',10.5,VERT)+T(152,131,'fois',10.5,VERT)
    +r(206,30,126,126,'#CFE0F4',S+' rx="8"')+T(269,22,'long terme',12)+[56,90,124,152].map((y,i)=>L(`M210 ${y+2}H328`,'#8B6B4A',2.5)+[0,1,2,3,4].map(k=>r(216+k*22,y-20-((k+i)%3),12,22+((k+i)%3),['#E2574C','#5B8FC9','#63A55C','#F2A33A','#8E6BB8'][(k+i)%5],'stroke="#4A4036"')).join('')).join('')+T(269,172,'parfois toute la vie',10)+T(269,186,'très grande',10),'La mémoire à court terme est une petite boîte, la mémoire à long terme une grande bibliothèque');
  const plan=svg(140,r(0,0,340,140,'#F6F8FC')+[['lundi','📖','je lis, je','comprends','#DCE9F7'],['mardi','✏️','je me','teste','#E3F1DC'],['mercredi','🔁','je revois','l’oublié','#FFF0CC'],['jeudi','✏️','je me','teste','#E3F1DC'],['vendredi','🏁','contrôle','','#F8DDD6']].map(([j,e,a,b,c],i)=>{const x=4+i*67;return r(x,26,64,82,c,'rx="7" stroke="#C9C4D6"')+T(x+32,18,j,11)+emoji(x+32,60,e,22)+T(x+32,82,a,10.5)+T(x+32,96,b,10.5);}).join('')+[0,1,2,3].map(i=>fleche(40+i*67,112,98+i*67,112,'#6A5AA8',-5,2)+emoji(69+i*67,134,'🌙',13)).join(''),'Du lundi au vendredi : lire, se tester, revoir, se tester, contrôle. Une nuit de sommeil entre chaque jour');

  // ── Puberté ──
  const P=(x,y,k,...a)=>`<g transform="translate(${x} ${y}) scale(${k})">${perso(0,0,...a)}</g>`;
  const grandir=svg(184,r(0,0,340,184,'#F1F5F0')+L('M10 140H330','#8B9A86',2.5)+P(30,140,1.25,'#E0A24A','','#E8BE98','#3A2A20')+P(70,140,1.25,'#5E9A8A','','#B97F55','#2A1E18')+P(132,140,1.6,'#E0A24A','','#E8BE98','#3A2A20')+P(180,140,1.6,'#5E9A8A','','#B97F55','#2A1E18')+P(238,140,2,'#E0A24A','','#E8BE98','#3A2A20')+P(302,140,2,'#5E9A8A','','#B97F55','#2A1E18')
    +T(50,158,'enfance',12)+T(156,158,'puberté',12,ROUGE)+T(272,158,'âge adulte',12)+T(156,173,'plusieurs années',10.5,ROUGE)+fleche(84,154,122,154)+fleche(190,154,230,154),'Trois couples de silhouettes habillées : enfance, puberté, âge adulte');
  const ax=a=>20+(a-6)*33;
  const rythme=svg(138,r(0,0,340,138,'#F6F4FA')+Array.from({length:10},(_,i)=>L(`M${ax(6+i)} 24V106`,'#DAD5E6',1)+T(ax(6+i),122,6+i,11)).join('')+r(ax(8),32,ax(13)-ax(8),24,'#8FC3B5',S)+T(ax(10.5),48,'filles : 8 à 13 ans',12)+r(ax(9),70,ax(14)-ax(9),24,'#F2C98A',S)+T(ax(11.5),86,'garçons : 9 à 14 ans',12)+L('M14 106H326',N,1.8)+T(300,134,'âge (ans)',10)+T(170,17,'La puberté commence le plus souvent entre…',11.5),'Âges où commence le plus souvent la puberté : 8 à 13 ans chez les filles, 9 à 14 ans chez les garçons');
  const cx=a=>52+(a-9)*53,cy=c=>200-(c-130)*5,TA=[133,138,145,153,158,161],TB=[133,138,143,148,154,162],tr=l=>'M'+l.map((c,i)=>`${cx(9+i)} ${cy(c)}`).join('L');
  const courbe=svg(238,r(0,0,340,238,'#FCFCFE')+[130,140,150,160].map(c=>L(`M52 ${cy(c)}H328`,'#DDD9E6',1)+T(34,cy(c)+4,c,10.5)).join('')+[9,10,11,12,13,14].map(a=>L(`M${cx(a)} 200V205`,N,1.5)+T(cx(a),218,a)).join('')+L('M52 26V200H328',N,1.8)+T(44,16,'taille (cm)',11)+T(296,233,'âge (ans)',11)
    +L(tr(TA),ROUGE,2.5)+L(tr(TB),BLEU,2.5,'stroke-dasharray="6 3"')+TA.map((c,i)=>O(cx(9+i),cy(c),4,ROUGE)).join('')+TB.map((c,i)=>r(cx(9+i)-3.5,cy(c)-3.5,7,7,BLEU)).join('')
    +T(190,70,'A',15,ROUGE)+T(252,112,'B',15,BLEU)+T(150,102,'+ 8 cm',12,ROUGE)+T(306,76,'+ 8 cm',12,BLEU),'Courbes de taille de 9 à 14 ans de deux enfants A et B');

  // ── Objets techniques ──
  const boire=svg(246,r(0,0,340,246,'#EEF6FB')+L('M170 6V240M6 123H334','#BBD3E2',1.5,'stroke-dasharray="4 4"')
    +p('M50 28H80L78 42Q92 54 90 84H42Q40 54 54 42Z',EAU,S)+p('M82 46Q100 48 90 70','none','stroke="#4A4036" stroke-width="3"')+verre(106,54,20,30,18)+L('M30 86H140','#8B6B4A',4)
    +r(244,24,22,10,'#4A5A78',S)+r(248,34,14,7,'#AEB5BE',S)+r(238,41,34,46,'#63A55C',S+' rx="6"')+L('M242 56H268','#fff',2)
    +perso(58,196,'#E0A24A')+r(64,166,14,22,'#3E8FC4',S+' rx="3"')+`<g transform="translate(62 128)">${p('M36 6H66V44Q51 54 36 44Z','#8EC5E8',S)+r(46,0,10,7,'#4A5A78',S)}</g>`+L('M113 178V188Q112 200 92 192T66 164','#4A5A78',2.5)
    +L('M282 138V208M266 208H298M282 138H266','#7B828C',3)+p('M256 142H276V166L268 172H264L256 166Z','#CDE8F5',S)+L('M266 172V186Q264 198 240 192','#3E8FC4',2)+r(196,188,58,10,'#F4F4F8',S)+r(196,184,16,7,'#fff',S)+O(208,179,6,'#E8BE98',S)+r(214,182,36,8,'#9CC3E6',S)+L('M200 198V210M250 198V210','#7B828C',3)
    +T(85,110,'à table')+T(268,110,'à l’école, en promenade')+T(85,232,'en randonnée')+T(255,232,'à l’hôpital')+num(1,18,18)+num(2,184,18)+num(3,18,138)+num(4,324,138)
    +`<g>${O(170,123,27,'#fff','stroke="#B3261E" stroke-width="2"')+T(170,121,'besoin :',10.5,ROUGE)+T(170,134,'boire',12,ROUGE)}</g>`,'Un besoin, boire, et quatre objets : verre et carafe, gourde, poche à eau, perfusion');
  const rail=y=>L(`M84 ${y+4.5}H336`,'#6B6570',2)+L(Array.from({length:21},(_,i)=>`M${88+i*12} ${y+6}v3`).join(''),'#8B6B4A',3);
  const roues=(l,y,q=4.5)=>l.map(x=>O(x,y,q,'#3C3A45','stroke="#AEB5BE" stroke-width="1.2"')).join('');
  const wagon=(x,y,w,c)=>r(x,y,w,20,c,S+' rx="2"')+Array.from({length:Math.floor((w-6)/12)},(_,i)=>r(x+5+i*12,y+4,7,7,'#DDEFFA','stroke="#4A4036" stroke-width=".8"')).join('');
  const train=svg(302,[0,1,2,3].map(i=>r(0,i*76,340,72,['#F3EEE3','#EEF2F6','#E6F0FA','#E8F4E6'][i])).join('')+rail(58)+rail(134)+rail(210)+rail(286)
    +p('M256 30H304V50H256Z','#4A4F58',S)+r(244,20,18,30,'#B3261E',S)+r(248,25,9,9,'#DDEFFA')+r(290,16,8,14,'#4A4F58',S)+p('M304 42L316 52H304Z','#4A4F58',S)+[[293,11,4],[282,9,5.5],[268,9,5]].map(([x,y,q])=>O(x,y,q,'#9A98A0')).join('')+roues([254,272,290,306],53,5.5)+r(214,36,26,14,'#6B4A2B',S)+p('M216 36Q227 26 238 36Z','#2B2B33')+roues([220,234],54,4)+wagon(150,30,58,'#C9A24A')+roues([160,198],54,4)+L('M208 46H214M240 46H244',N,2)
    +L('M84 84H336','#6B6570',1.5)+L('M280 106L272 95L280 84','#4A4036',1.8)+wagon(226,106,90,'#5B8FC9')+wagon(130,106,90,'#5B8FC9')+roues([238,302,142,206],130,4)+L('M220 118H226',N,2)
    +L('M84 160H336','#6B6570',1.5)+L('M236 182L228 171L236 160','#4A4036',1.8)+p('M220 202V182H282Q316 184 332 202Z','#8A97A8',S)+p('M296 187L308 192H298Z','#2B3A55')+L('M220 196H326','#2C5F93',3)+[228,241,254,267].map(x=>r(x,186,8,6,'#DDEFFA')).join('')+r(90,182,126,20,'#8A97A8',S)+L('M90 196H216','#2C5F93',3)+Array.from({length:9},(_,i)=>r(96+i*13,186,8,6,'#DDEFFA')).join('')+L('M216 194H220',N,2)+roues([104,202,236,304],206,3.5)
    +wagon(226,258,90,'#63A55C')+wagon(130,258,90,'#63A55C')+roues([238,302,142,206],282,4)+L('M220 270H226',N,2)+r(150,250,34,8,'#F2C230',S)+L('M184 253h3v2h-3',N,1.5)+T(167,257,'+ -',9)
    +[['XIX<tspan dy="-4" font-size="9">e</tspan><tspan dy="4"> siècle</tspan>','vapeur'],['XX<tspan dy="-4" font-size="9">e</tspan><tspan dy="4"> siècle</tspan>','électrique'],['depuis 1981','TGV'],['aujourd’hui','batterie']].map(([a,b],i)=>T(6,30+i*76,a,11,ROUGE,'start')+T(6,46+i*76,b,11,N,'start')).join(''),'Quatre trains : vapeur, électrique, TGV, batterie');
  const textiles=etapes([['Préhistoire','🐻','Peaux d’animaux, puis premières fibres tissées','#7A5230'],['Pendant longtemps','🐑','Matières naturelles : laine contre le froid, lin et coton quand il fait chaud, soie venue de Chine','#2F6B34'],['XX<sup>e</sup> siècle','🛢️','Matières synthétiques, fabriquées avec du pétrole : nylon, polyester','#2C5F93'],['Aujourd’hui','♻️','On cherche à recycler les tissus et à garder ses vêtements plus longtemps','#2F6B34']]);

  const stylo=svg(236,r(0,0,340,236,'#F7F7FB')
    +r(20,62,186,24,'#DCEBF7',S+' rx="4"')+L('M22 70H204','#9DBBD3',1.5)+p('M206 62L234 69V79L206 86Z','#C9CDD4',S)+r(44,70,182,8,'#fff',S)+r(64,71.5,162,5,'#2C4FA0')+O(237,74,3.5,'#6B7079',S)
    +p('M270 60H322Q332 60 332 74T322 88H270Z','#2C4FA0',S)+r(262,50,60,6,'#2C4FA0',S+' rx="3"')+r(312,52,10,10,'#2C4FA0',S)
    +num(1,120,40)+L('M120 50V70',ROUGE,1.5)+num(2,238,108)+L('M238 98V80',ROUGE,1.5)+num(3,34,108)+L('M34 98V84',ROUGE,1.5)+num(4,302,108)+L('M302 98V88',ROUGE,1.5)+num(5,284,30)+L('M284 40V50',ROUGE,1.5)
    +O(110,178,50,'#fff','stroke="#8B8790" stroke-width="2"')+p('M92 130H128V160L122 178H98L92 160Z','#C9CDD4',S)+p('M99 129H121V166H99Z','#2C4FA0')+O(110,182,17,'#AEB5BE',S)+p('M95 174A17 17 0 0 1 125 174Q110 166 95 174Z','#2C4FA0')+L('M62 200H158','#8B7A52',3)+L('M64 198H110','#2C4FA0',3.5)+fleche(99,181,121,181,ROUGE,-7,2.2)
    +fleche(136,150,156,150,ROUGE,0,2.5)+T(174,144,'1. Je fais glisser',11,N,'start')+T(186,158,'le stylo.',11,N,'start')+T(174,178,'2. La bille tourne.',11,N,'start')+T(174,198,'3. Elle dépose',11,N,'start')+T(186,212,'l’encre.',11,N,'start')+T(110,120,'la pointe, en gros',10.5),'Un stylo à bille ouvert avec ses pièces numérotées, et la bille vue de près');
  const casque=svg(216,r(0,0,340,216,'#EEF4F8')+L('M104 132Q112 172 160 190M216 132Q204 172 160 190M150 132Q140 160 130 177','#3C3A45',5)+r(148,182,26,14,'#F2A33A',S+' rx="3"')
    +p('M62 132Q60 34 168 32Q276 36 282 120L266 134Q170 118 62 132Z','#D9483B',S)+p('M74 130Q74 48 168 46Q262 50 268 118L258 128Q170 112 74 130Z','#FBF7EA',S)+p('M98 126Q102 74 168 72Q234 76 240 117Q168 110 98 126Z','#EEF4F8',S)
    +[[106,70,-42],[140,50,-14],[196,50,14],[232,70,42]].map(([x,y,a])=>`<g transform="rotate(${a} ${x} ${y})">${r(x-13,y-9,26,13,'#3A5570',S+' rx="6"')}</g>`).join('')+L('M70 104L84 106M72 94L85 97','#FFF27A',5)+r(54,128,16,16,'#6B7079',S+' rx="4"')+L('M58 128V144M62 128V144M66 128V144','#C9CDD4',1)
    +num(1,168,60)+num(2,40,70)+L('M50 72L74 82',ROUGE,1.5)+num(3,204,176)+L('M194 178L182 180',ROUGE,1.5)+num(4,28,152)+L('M38 149L54 142',ROUGE,1.5)+num(5,262,36)+L('M254 43L240 62',ROUGE,1.5)+num(6,24,108)+L('M34 107L70 102',ROUGE,1.5),'Casque de vélo coupé : coque, mousse épaisse, sangle, molette, ouvertures, bandes réfléchissantes');
  const roue=(x,y)=>O(x,y,44,'none','stroke="#3C3A45" stroke-width="5"')+L([0,1,2,3,4,5].map(i=>{const a=i*Math.PI/6+.2,c=(42*Math.cos(a)).toFixed(1),s=(42*Math.sin(a)).toFixed(1);return `M${x-c} ${y-s}L${x+ +c} ${y+ +s}`;}).join(''),'#B9BCC4',1);
  const velo=svg(232,r(0,0,340,232,'#F2F6EE')+L('M0 200H340','#B7AE98',3)+roue(82,154)+roue(262,154)
    +L('M156 160L82 154L134 84ZM156 160L134 84L226 82Z','#5A6B8C',5,'stroke-linejoin="round"')+L('M156 160L229 94','#5A6B8C',5)+L('M134 84L129 64','#5A6B8C',5)+r(112,57,34,7,'#3C3A45',S+' rx="3"')
    +L('M222 62L230 96Q246 128 262 154','#2F8A4A',6)+L('M222 62H244Q252 64 246 74','#2F8A4A',5)
    +O(156,160,14,'none','stroke="#C97A12" stroke-width="4"')+O(82,154,7,'#C97A12')+L('M82 147L156 146M82 161L156 174','#C97A12',2.5,'stroke-dasharray="4 2"')+L('M156 160L166 182M158 182H176','#C97A12',4)
    +L('M240 72L254 80',ROUGE,3.5)+L('M240 72Q270 78 244 112',ROUGE,1.6)+r(240,108,12,7,ROUGE)+L('M150 84Q110 92 106 120',ROUGE,1.6)+r(98,118,13,7,ROUGE)
    +r(230,78,12,9,'#F7CB45',S)+r(108,70,10,8,'#F7CB45',S)+L('M118 74L130 70','#4A4036',2)
    +num(1,120,184)+num(2,278,92)+L('M268 94L252 110',ROUGE,1.2)+num(3,222,42)+num(4,86,62)+L('M96 65L107 71',ROUGE,1.2)+num(2,76,96)+L('M85 101L98 116',ROUGE,1.2)+num(4,196,62)+L('M206 66L229 80',ROUGE,1.2),'Un vélo avec ses quatre sous-ensembles numérotés');

  // ── Programmation ──
  const robot=(x,y,a=0,k=1,o=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})" opacity="${o}">${r(-13,-9,26,22,'#6A7FB5',S+' rx="5"')+p('M0 -19L9 -9H-9Z','#F2A33A',S)+O(-5,-2,3,'#fff')+O(5,-2,3,'#fff')+r(-16,-4,3,12,'#3C3A45')+r(13,-4,3,12,'#3C3A45')}</g>`;
  const bloc=(x,y,w,s,c,h=22)=>p(`M${x} ${y}h10l3 4h8l3 -4H${x+w}v${h}H${x+24}l-3 4h-8l-3 -4H${x}Z`,c,'stroke="#fff" stroke-width="1.2"')+T(x+8,y+16,s,11,'#fff','start');
  const grille=(x,y,c)=>r(x,y,3*c,3*c,'#fff',S)+L(`M${x+c} ${y}v${3*c}M${x+2*c} ${y}v${3*c}M${x} ${y+c}h${3*c}M${x} ${y+2*c}h${3*c}`,'#A9A3B8',1.2)+['A','B','C'].map((l,i)=>T(x+c*(i+.5),y+3*c+15,l,12)).join('')+[3,2,1].map((l,i)=>T(x-10,y+c*(i+.5)+4,l,12)).join('');
  const tourner=svg(144,r(0,0,340,144,'#F4F3FA')+[['Avancer','de 1 case',56],['Tourner','à droite',170],['Tourner','à gauche',284]].map(([a,b,x])=>T(x,112,a,12)+T(x,127,b,12)).join('')+L('M113 12V132M227 12V132','#D0CBDF',1.5,'stroke-dasharray="4 4"')
    +r(40,10,32,42,'#fff','stroke="#A9A3B8"')+r(40,52,32,42,'#fff','stroke="#A9A3B8"')+robot(56,76,0,.9,.35)+robot(56,34,0,.9)+fleche(88,76,88,32)
    +robot(146,58,0,1,.35)+robot(198,58,90)+fleche(150,26,192,26,ROUGE,-8)+robot(310,58,0,1,.35)+robot(258,58,-90)+fleche(304,26,262,26,ROUGE,8),'Effet des blocs : avancer d’une case, tourner à droite, tourner à gauche');
  const suivre=svg(206,r(0,0,340,206,'#F4F3FA')+[['Au départ','#8A6A10'],['Avancer de 2 cases',BLEU],['Tourner à droite','#6A4FA0'],['Avancer de 1 case',BLEU],['Émettre un son','#2F6B34']].map(([s,c],i)=>bloc(8,26+i*24,140,s,c)).join('')
    +grille(186,20,48)+robot(210,140,0,.85,.4)+robot(210,44,90,.85,.4)+robot(258,44,90,.85)+fleche(194,128,194,54,ROUGE,0,2.5)+fleche(214,62,252,62,ROUGE,0,2.5)+emoji(290,50,'🎵',18)+T(210,160,'départ',10)+T(258,80,'arrivée',10)+T(78,172,'A1 → A3 → B3',13,ROUGE),'Le programme fait aller le robot de A1 à A3, puis à B3');
  const sec=(y,l)=>{let x=8;return l.map(([d,s,c])=>{const q=r(x,y,d*44,24,c,'stroke="#fff" stroke-width="2"')+T(x+d*22,y+16,s,11,'#fff');x+=d*44;return q;}).join('');};
  const comparer=svg(290,r(0,0,340,290,'#F4F3FA')+grille(122,10,40)+L('M142 110V30H200','#63A55C',5,'opacity=".55"')+fleche(196,30,212,30,VERT,0,4)+robot(142,110,0,.8)+emoji(182,80,'🧱',26)+emoji(224,40,'🏁',24)+T(64,54,'de A1 à C3',12)+T(64,70,'sans toucher',10.5)+T(64,84,'l’obstacle',10.5)
    +T(8,172,'Programme 1 : 5 secondes',12,VERT,'start')+sec(178,[[2,'avancer de 2',BLEU],[1,'↻','#6A4FA0'],[2,'avancer de 2',BLEU]])
    +T(8,222,'Programme 2 : 7 secondes',12,ROUGE,'start')+sec(228,[[1,'avan. 1',BLEU],[1,'avan. 1',BLEU],[1,'↻','#6A4FA0'],[1,'avan. 1',BLEU],[2,'attendre','#77727F'],[1,'avan. 1',BLEU]])
    +Array.from({length:8},(_,i)=>L(`M${8+i*44} 254v5`,N,1.2)+T(Math.min(8+i*44,i?332:12),271,i,10.5)).join('')+T(170,285,'secondes',10.5),'Les deux programmes mènent à C3 : le premier dure 5 secondes, le second 7 secondes');

  const F=(id,titre,avant,dessin,legende,note)=>({id:'sciences-cm1-'+id,titre,avant,svg:dessin,...(legende?{legende}:{}),...(note?{note}:{})});
  return {
    'demarche-scientifique':[
      F('etapes','Les six étapes de la démarche','Les étapes',demarche,['Observer : une plante jaunit dans un placard','Questionner : a-t-elle besoin de lumière ?','Faire une hypothèse : je pense que oui','Expérimenter : une plante à la lumière, une autre dans le noir','Noter les résultats','Conclure : l’hypothèse est juste']),
      F('experience-juste','Une seule chose change','Une expérience juste',juste,null,'Goutte barrée : la plante n’est pas arrosée. Lune : la plante est dans le noir.'),
      F('schema','Un schéma scientifique','Faire un schéma scientifique',schema,['Le titre','Le trait de légende, tracé à la règle','La légende : le nom de la partie montrée'])],
    masse:[
      F('dispositifs','Quatre façons de comparer des masses','Comparer deux masses sans nombre',dispositifs,['Le plateau qui descend porte la plus grande masse','Le fléau penche du côté de la plus grande masse','L’objet de plus grande masse descend','On déplace le poids jusqu’à l’équilibre'],'La boule de pétanque est plus petite que le ballon de plage, mais sa masse est plus grande.'),
      F('marquees','La masse de la pomme','Mesurer une masse avec des masses marquées',marquees),
      F('tare','Peser du riz dans un bol','Mesurer la masse d\'un liquide ou de grains',tare)],
    'melanges-separation':[
      F('types','Deux sortes de mélanges','Qu\'est-ce qu\'un mélange ?',melanges),
      F('tamisage','Du tamis le plus large au plus fin','Le tamisage, du plus large au plus fin',tamisage,['Tamis 1, grands trous : il retient les cailloux','Tamis 2, trous moyens : il retient le gravier','Le sable passe partout et arrive en bas']),
      F('boue','Nettoyer de l’eau boueuse','Nettoyer de l\'eau boueuse',boue,['L’eau boueuse : la terre est partout','Décantation : après plusieurs heures, l’eau est plus claire','Filtration : le filtre retient les petits grains','Le dépôt de terre, au fond','Le trou, juste au-dessus du dépôt'],'Attention : cette eau claire n’est pas forcément potable. Ne la bois jamais.')],
    'dissolution-saturation':[
      F('sel','Le sel se dissout','Que se passe-t-il quand on met du sel dans l\'eau ?',dissout,['Les grains de sel sont visibles','J’agite avec la cuillère','Je ne vois plus le sel, mais il est toujours là : l’eau est salée']),
      F('filtres','Dissous ou non ? Le filtre répond','Vérifier avec un filtre',deuxFiltres),
      F('saturation','Jusqu’à la saturation','La saturation',saturation,null,'Dans chaque verre : 100 mL d’eau. Une cuillère rase contient 5 g de sel, et 7 × 5 = 35.')],
    'distance-duree':[
      F('distance','Mesurer un chemin droit ou courbe','Mesurer une distance',gabarit,null,'140 cm, c’est 1 m 40 cm.'),
      F('duree','Deux instants, une durée','Mesurer une durée',duree),
      F('voiture','Trois essais avec la petite voiture','Une expérience : la petite voiture',voiture,null,'On mesure toujours jusqu’au même repère : l’avant des roues avant. Les résultats sont proches, mais pas identiques.')],
    'lumiere-ombres':[
      F('materiaux','La lumière passe-t-elle ?','Trois sortes de matériaux',materiaux),
      F('formation','Ombre propre et ombre portée','Comment se forme une ombre ?',ombre,['La source de lumière','La partie éclairée de la balle','L’ombre propre : la partie non éclairée','L’ombre portée, sur la table','La table sert d’écran']),
      F('taille','Petite ou grande ombre ?','Changer la taille de l\'ombre',tailleOmbre)],
    'soleil-lune':[
      F('baton','L’ombre du bâton','L\'ombre d\'un bâton pendant la journée',baton,null,'Tu regardes vers le sud. L’ombre est toujours à l’opposé du Soleil.'),
      F('orbite','Une moitié toujours éclairée','Pourquoi voit-on la Lune ?',orbite,null,'On regarde l’espace d’en haut. La Lune passe de 1 à 8 en tournant autour de la Terre. En 1, c’est la nouvelle lune : sa moitié éclairée nous tourne le dos. En 5, c’est la pleine lune. Dessin sans échelle.'),
      F('phases','Les huit phases de la Lune','Les phases dans l\'ordre',phases,null,'Vue depuis la France hexagonale. En réalité, la partie sombre se voit peu ou pas du tout.')],
    'especes-classification':[
      F('espece','Même espèce ou non ?','Qu\'est-ce qu\'une espèce ?',espece),
      F('boites','Des boîtes emboîtées','Construire des groupes emboîtés',boites,null,'Le chat et la chauve-souris partagent trois boîtes : ils sont les plus proches parents.'),
      F('cle','La clé des petites bêtes','Identifier une espèce avec une clé',cle)],
    'reproduction-animaux':[
      F('developpement','De la fécondation au petit','Les étapes du développement',etapesRep,['Fécondation : le spermatozoïde et l’ovule s’unissent','Développement de l’embryon','Éclosion ou naissance'],'Dessins agrandis : un spermatozoïde et un ovule sont très petits. Le spermatozoïde est bien plus petit que l’ovule.'),
      F('ovipare','Ovipare ou vivipare ?','Ovipare ou vivipare',ovivi,['La coquille','Le blanc','Le jaune','L’embryon de poussin','Les petits, dans le ventre de la mère']),
      F('relier','Fécondation et naissance','Relier les deux idées',relier)],
    ecosystemes:[
      F('scene','Un écosystème : la mare','Qu\'est-ce qu\'un écosystème ?',eco,['Des plantes','Des animaux','Des champignons','L’eau','Le sol','L’air et la lumière']),
      F('relations','Deux sortes de relations','Les relations entre espèces',relations),
      F('haie-cour','Comparer deux lieux','Étudier un écosystème proche',haieCour)],
    'reseaux-alimentaires':[
      F('chaine','Une chaîne alimentaire','La chaîne alimentaire',chaine),
      F('reseau','Un réseau de campagne','Le réseau alimentaire',reseau(0),null,'Chaque flèche veut dire « est mangé par ». Le campagnol est un petit rongeur.'),
      F('campagnol','Et si les campagnols disparaissent ?','Et si un maillon change ?',reseau(1),null,'Les chouettes ont moins à manger. Les renards mangent plus de lapins (flèche épaisse) : il peut y avoir moins de lapins.')],
    'besoins-vegetaux':[
      F('besoins','Ce dont la plante a besoin','Une plante se nourrit, mais ne mange pas',besoins,['Les feuilles captent la lumière et prennent le dioxyde de carbone','La tige porte les feuilles et transporte l’eau','Les racines fixent la plante et absorbent l’eau et les sels minéraux']),
      F('pots','Quatre pots pour comprendre','Chercher avec des expériences',pots,null,'On compare toujours avec le témoin A : une seule condition change.'),
      F('croissance','La croissance du témoin','Mesurer la croissance',croiss,null,'De la semaine 1 à la semaine 3 : 15 - 4 = 11 cm.')],
    meteorologie:[
      F('instruments','Quatre instruments','Les instruments de mesure',instruments,null,'La flèche de la girouette montre d’où vient le vent. Ici, il vient de l’ouest et souffle vers l’est.'),
      F('station','Où placer les instruments ?','Faire de bonnes mesures',station),
      F('graphique','Une courbe et des barres','Présenter les mesures',graphe,null,'Les pointillés passent au-dessus du mercredi : ce jour-là, il n’y a pas de mesure, car il n’y avait pas école.')],
    'cerveau-perception':[
      F('zones','Les zones du cerveau','À quoi sert-il ?',cerveau,['À l’arrière : la vision','En haut : la commande des mouvements','Juste derrière : le toucher','Sur le côté, près de l’oreille : l’audition','Surtout à gauche : le langage','À l’intérieur (pointillés) : mémoire et émotions','La moelle épinière'],'On voit ici le côté gauche de la tête. Dessin simplifié : ces zones travaillent toujours ensemble.'),
      F('ballon','J’attrape un ballon','De l\'organe des sens au cerveau',ballon,['Mes yeux captent l’image du ballon','Un nerf envoie un message au cerveau','Le cerveau reconnaît le ballon et décide','Il envoie un ordre aux muscles','Mes mains se ferment sur le ballon']),
      F('illusion','Quel trait est le plus long ?','Le cerveau peut se tromper',illusion,null,'Le trait B paraît plus long à cause des pointes. Les deux traits mesurent pourtant la même longueur.')],
    'attention-memoire':[
      F('lampe','L’attention, une lampe de poche','Qu\'est-ce que l\'attention ?',attention),
      F('memoires','Deux mémoires','Deux sortes de mémoire',memoire),
      F('plan','Réviser un peu chaque jour','Des stratégies pour mémoriser',plan,null,'Entre deux jours, la nuit : le sommeil renforce les souvenirs.')],
    puberte:[
      F('grandir','De l’enfance à l’âge adulte','Qu\'est-ce que la puberté ?',grandir),
      F('rythme','Chacun son rythme','Chacun son rythme',rythme,null,'Les barres montrent l’âge où la puberté commence. Elle dure ensuite plusieurs années.'),
      F('courbe','Deux enfants, deux rythmes','Lire une courbe de croissance',courbe,null,'A (ronds, trait plein) grandit de 8 cm entre 11 et 12 ans. B (carrés, pointillés) grandit de 8 cm entre 13 et 14 ans. Les deux grandissent normalement.')],
    'evolution-objets':[
      F('boire','Un besoin, plusieurs objets','Un même besoin, plusieurs réponses',boire,['Verre et carafe : on se sert à plusieurs','Gourde : elle se ferme et se réutilise','Poche à eau avec tuyau : on boit sans s’arrêter','Perfusion : pour un malade qui ne peut pas boire']),
      F('train','Le train change','Exemple 1 : le train',train,null,'Les trains électriques prennent leur courant au fil, au-dessus. Le train à batterie roule aussi sans fil.'),
      F('textiles','Les textiles au cours du temps','Exemple 2 : les textiles',textiles)],
    'fonctionnement-objets':[
      F('stylo','Dans un stylo à bille','Exemple 1 : le stylo à bille',stylo,['La cartouche contient l’encre','La bille dépose l’encre','Le corps permet de tenir le stylo','Le capuchon protège la pointe','L’agrafe accroche le stylo à une poche']),
      F('casque','Un casque de vélo coupé','Exemple 2 : le casque de vélo',casque,['La mousse absorbe le choc','La coque lisse résiste aux frottements','La sangle et sa boucle tiennent le casque','La molette règle le casque à la bonne taille','Les ouvertures laissent passer l’air','Les bandes réfléchissantes rendent visible']),
      F('velo','Les sous-ensembles du vélo','Les sous-ensembles',velo,['Transmission : pédales, plateau, chaîne, pignons','Freinage : leviers, câbles, patins','Direction : guidon, fourche, roue avant','Éclairage : feux et réflecteurs'])],
    programmation:[
      F('blocs','Un bloc, un effet','Programmer avec des blocs',tourner,null,'Le robot pâle montre la position de départ. Quand il tourne, le robot reste dans la même case : il est dessiné deux fois pour que tu voies bien.'),
      F('quadrillage','Le trajet du robot','Suivre le robot sur un quadrillage',suivre),
      F('comparer','Le programme le plus rapide','Comparer deux programmes',comparer,null,'« Avan. 1 » veut dire : avancer de 1 case. ↻ veut dire : tourner à droite.')]
  };
})();
