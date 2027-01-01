// Illustrations du cours de physique-chimie de 4e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['physique-4e']=(function(){
  const {svg,r,p,num,S,fleche}=ILLU;
  const N='#2B2B3A',ROUGE='#B3261E',VERT='#2F6B34',BLEU='#2C5F93',BRUN='#7A4300',VIOLET='#553C88',EAU='#BFE0F2',GRIS='#5F5C69';
  const T=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const L=(d,c='#4A4036',e=1.5,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" ${o}/>`;
  const O=(x,y,q,f,o='')=>`<circle cx="${+(+x).toFixed(1)}" cy="${+(+y).toFixed(1)}" r="${q}" fill="${f}" ${o}/>`;
  const E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const G=(x,y,k,c,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${c}</g>`;
  const fond=(h,c='#F6F8FC')=>r(0,0,340,h,c);
  const boite=(x,y,w,h,f,c,o='')=>r(x,y,w,h,f,`stroke="${c}" stroke-width="2" rx="7" ${o}`);
  const TR='stroke-dasharray="5 4"';
  // Cadre centré en x avec une ou plusieurs lignes de texte.
  const bloc=(x,y,w,h,f,c,l,t=11.5)=>boite(x-w/2,y,w,h,f,c)+l.map((s,i)=>T(x,y+h/2+4+(i-(l.length-1)/2)*14,s,i?t-.8:t)).join('');
  const trait=`stroke="${N}" stroke-width="1.4"`;
  // Modèles moléculaires, couleurs conventionnelles : H blanc, C noir, O rouge, N bleu.
  const at={H:[6,'#fff'],C:[9,'#2B2B3A'],O:[9,'#D9382E'],N:[9,'#3F78C4']};
  const atome=(e,x,y)=>O(x,y,at[e][0],at[e][1],trait);
  const MOL={
    H2:[['H',-5,0],['H',5,0]],O2:[['O',-7,0],['O',7,0]],N2:[['N',-7,0],['N',7,0]],
    H2O:[['H',-9,7],['H',9,7],['O',0,0]],CO2:[['O',-14,0],['O',14,0],['C',0,0]],
    CH4:[['H',-9,-9],['H',9,-9],['H',-9,9],['H',9,9],['C',0,0]],C:[['C',0,0]]};
  const mol=(m,x,y,k=1,rot=0)=>G(x,y,k,MOL[m].map(a=>atome(...a)).join(''),rot);

  // ── Air ──
  const compo=svg(212,fond(212)+boite(14,12,312,112,'#fff',BLEU)
    +[[48,38,20],[104,34,-30],[160,42,70],[222,34,10],[44,92,-50],[152,98,25],[212,92,-20],[290,96,60]].map(([x,y,a])=>mol('N2',x,y,1,a)).join('')+[[280,42,-25],[98,84,40]].map(([x,y,a])=>mol('O2',x,y,1,a)).join('')
    +T(170,144,'10 molécules prises dans l’air',12)+mol('N2',40,168)+T(62,172,'8 sur 10 : diazote N₂, environ 4/5',11.5,BLEU,'start')+mol('O2',40,194)+T(62,198,'2 sur 10 : dioxygène O₂, environ 1/5',11.5,ROUGE,'start'),'Dix molécules d’air : huit molécules de diazote et deux molécules de dioxygène');
  const gazPts=[[.08,.2],[.3,.62],[.2,.9],[.52,.18],[.48,.85],[.66,.52],[.9,.2],[.88,.85],[.1,.55],[.72,.05]];
  const seringue=(y,w)=>r(40,y,w,52,'#E3F0F9')+gazPts.map(([a,b])=>O(46+a*(w-12),y+8+b*36,4.2,'#3F78C4',trait)).join('')+L(`M250 ${y}H40V${y+52}H250`,'#4A5A6A',2.6)+r(40+w,y+1.5,11,49,'#4A4650')+r(51+w,y+22,150,8,'#9AA3AE',S)+r(201+w,y+8,7,36,'#9AA3AE',S);
  const comprime=svg(218,fond(218)+T(40,20,'Avant : l’air occupe tout le volume',12,BLEU,'start')+seringue(30,120)+T(40,118,'Après : on pousse le piston',12,ROUGE,'start')+seringue(128,60)+fleche(318,154,278,154,ROUGE,0,3.5)
    +T(170,200,'10 particules avant, 10 après : même masse',11.5)+T(170,214,'volume plus petit, pression plus grande',11.5,ROUGE),'Une seringue bouchée contient 10 particules de gaz ; quand on pousse le piston, les 10 particules occupent un volume plus petit et la pression augmente');
  const balance=(x,y,a)=>r(x-40,y,80,5,'#B8BCC4',S)+r(x-35,y+5,70,26,'#E4E6EA',S)+r(x-30,y+9,60,18,'#CFE3C0','stroke="#5A6B50"')+T(x,y+22,a,12);
  const ballon=(x,y)=>O(x,y,24,'#E9A85A',S)+L(`M${x-24} ${y}H${x+24}M${x} ${y-24}V${y+24}M${x-16} ${y-18}Q${x-4} ${y} ${x-16} ${y+18}M${x+16} ${y-18}Q${x+4} ${y} ${x+16} ${y+18}`,'#4A4036',1.3);
  const masseAir=svg(190,fond(190)+ballon(62,56)+balance(62,80,'602,4 g')+T(62,20,'ballon très gonflé',11.5)+ballon(278,56)+balance(278,80,'600,0 g')+T(278,20,'le même, après',11.5)
    +T(170,46,'on laisse sortir',11,BLEU)+T(170,60,'2 L d’air',12.5,BLEU)+fleche(122,74,218,74,BLEU,0,3)
    +r(14,126,312,54,'#fff','rx="7" stroke="#C5CBDA"')+T(170,146,'602,4 - 600,0 = 2,4 g pour 2 L d’air',12)+T(170,168,'2,4 ÷ 2 = 1,2 g pour 1 L d’air',12.5,ROUGE),'Un ballon très gonflé pèse 602,4 grammes ; après avoir laissé sortir 2 litres d’air, il pèse 600 grammes : 1 litre d’air pèse 1,2 gramme');

  // ── Molécules ──
  const ligneMol=(m,f,n,c,i)=>{const y=54+i*42;return (i%2?'':r(8,y-20,324,40,'#EAF0F8','rx="5"'))+mol(m,46,y-(m==='H2O'?3:0))+T(108,y+4,f,14)+T(146,y-3,n,11.5,BLEU,'start')+T(146,y+12,c,11,N,'start');};
  const formules=svg(292,fond(292)+T(46,22,'modèle',11.5,GRIS)+T(108,22,'formule',11.5,GRIS)+T(146,22,'nom et composition',11.5,GRIS,'start')
    +ligneMol('H2O','H₂O','eau','2 atomes H, 1 atome O',0)+ligneMol('O2','O₂','dioxygène','2 atomes O',1)+ligneMol('N2','N₂','diazote','2 atomes N',2)+ligneMol('CO2','CO₂','dioxyde de carbone','1 atome C, 2 atomes O',3)+ligneMol('CH4','CH₄','méthane','1 atome C, 4 atomes H',4)
    +[['H',30,'H blanc'],['C',104,'C noir'],['O',176,'O rouge'],['N',254,'N bleu']].map(([e,x,s])=>atome(e,x,268)+T(x+14,272,s,11,N,'start')).join(''),'Modèles moléculaires de l’eau, du dioxygène, du diazote, du dioxyde de carbone et du méthane');
  const ptl=(x,y)=>O(x,y,6.5,'#5BA3D0','stroke="#2C5F93" stroke-width="1.2"');
  const etatsPts=[[...Array(16)].map((_,i)=>[14+(i%4)*14,80-Math.floor(i/4)*14]),[[8,80],[22,78],[36,81],[51,79],[66,80],[81,78],[15,66],[30,67],[45,68],[60,65],[75,64],[8,54],[24,53],[39,55],[54,52],[80,50]],[[14,16],[68,28],[36,48],[78,74],[16,78]]];
  const etats=svg(186,fond(186)+[0,1,2].map(i=>{const x=12+i*110;return T(x+48,20,['solide','liquide','gaz'][i],13,BLEU)+G(x,32,1,etatsPts[i].map(a=>ptl(a[0]+(i?3:8),a[1])).join('')+L('M0 0V90H96V0',N,2.2)+(i===2?L('M0 0H96',N,2.2)+[[26,18,42,26],[62,36,54,50],[70,72,54,68]].map(a=>fleche(...a,ROUGE,0,1.6)).join(''):''));}).join('')
    +[['rapprochées','et liées','forme propre'],['rapprochées mais','désordonnées','pas de forme propre'],['très éloignées,','mouvement rapide','compressible']].map((l,i)=>l.map((s,j)=>T(60+i*110,140+j*16,s,j===2?10.2:11,j===2?ROUGE:N)).join('')).join(''),'Solide : molécules rapprochées et liées. Liquide : rapprochées mais désordonnées. Gaz : très éloignées, en mouvement rapide');
  const lire2=svg(170,fond(170)+T(66,62,'2 H₂O',28)+T(66,20,'2 molécules',11.5,BLEU)+fleche(44,26,34,38,BLEU,0,2)+T(74,104,'le petit 2 : 2 H',11,ROUGE)+T(74,118,'dans chaque molécule',11,ROUGE)+fleche(84,92,83,72,ROUGE,0,2)
    +boite(156,20,172,68,'#fff',BLEU)+mol('H2O',200,50,1.5)+mol('H2O',284,50,1.5)+T(242,106,'H : 2 × 2 = 4 atomes',12)+T(242,124,'O : 2 × 1 = 2 atomes',12)+T(170,156,'O : un atome · O₂ : une molécule de 2 atomes',11.5,GRIS),'2 H2O signifie deux molécules d’eau, donc 4 atomes d’hydrogène et 2 atomes d’oxygène');

  // ── Combustions ──
  const flamme=(x,y,k,c='#F2A33A',c2='#FBE38A')=>p(`M${x} ${y}q${-12*k} ${-3*k} ${-9*k} ${-15*k}q${1*k} ${-9*k} ${9*k} ${-20*k}q${8*k} ${11*k} ${9*k} ${20*k}q${3*k} ${12*k} ${-9*k} ${15*k}Z`,c,'stroke="#4A4036" stroke-width="1.2"')+p(`M${x} ${y-1}q${-6*k} ${-2*k} ${-4*k} ${-9*k}q${1*k} ${-4*k} ${4*k} ${-9*k}q${3*k} ${5*k} ${4*k} ${9*k}q${2*k} ${7*k} ${-4*k} ${9*k}Z`,c2);
  const triangle=svg(238,fond(238)+p('M170 22L64 158H276Z','#FFF1DC',`stroke="${ROUGE}" stroke-width="4" stroke-linejoin="round"`)+flamme(170,142,1.9)
    +T(92,62,'COMBUSTIBLE',11.5,BRUN)+T(92,77,'bois, gaz…',11)+T(272,62,'COMBURANT',11.5,BLEU)+T(276,77,'dioxygène de l’air',11)+T(170,176,'SOURCE DE CHALEUR (étincelle, flamme…)',11.5,ROUGE)
    +r(14,188,312,42,'#E3EFE1','rx="6"')+T(170,205,'Un côté manque : le feu s’éteint.',12,VERT)+T(170,222,'Exemple : couvrir la flamme la prive de dioxygène.',11),'Triangle du feu : combustible, comburant et source de chaleur ; si un côté manque, le feu s’éteint');
  const plus=(x,y,s='+')=>T(x,y+6,s,17);
  const methane=svg(206,fond(206)+r(6,8,146,128,'#FFF6E6','rx="7"')+r(190,8,144,128,'#E8F2FA','rx="7"')+T(79,26,'RÉACTIFS',11.5,BRUN)+T(262,26,'PRODUITS',11.5,BLEU)
    +mol('CH4',38,70)+plus(66,70)+mol('O2',112,54)+mol('O2',112,86)+fleche(157,70,186,70,N,0,3)+mol('CO2',220,70)+plus(250,70)+mol('H2O',292,50)+mol('H2O',292,84)
    +T(38,126,'CH₄',13)+T(66,126,'+',13)+T(112,126,'2 O₂',13)+T(171,126,'→',15)+T(220,126,'CO₂',13)+T(250,126,'+',13)+T(292,126,'2 H₂O',13)
    +T(170,160,'De chaque côté : 1 C, 4 H et 4 O',12.5,ROUGE)+T(170,180,'méthane + dioxygène → dioxyde de carbone + eau',11.5)+T(170,197,'mêmes atomes, autres molécules',11,GRIS),'Une molécule de méthane et deux molécules de dioxygène donnent une molécule de dioxyde de carbone et deux molécules d’eau');
  const bruleur=(x,y)=>r(x-7,y,14,42,'#9AA3AE',S)+r(x-26,y+42,52,8,'#6D7480',S);
  const complete=svg(214,r(0,0,167,214,'#EAF2FA')+r(173,0,167,214,'#FBF2E0')+T(83,20,'COMPLÈTE',12.5,BLEU)+T(257,20,'INCOMPLÈTE',12.5,BRUN)+T(83,36,'assez de dioxygène',11)+T(257,36,'manque de dioxygène',11)
    +bruleur(83,104)+flamme(83,104,1.5,'#3F8FD6','#BFE2F8')+bruleur(257,104)+flamme(257,104,1.5,'#F2B632','#FBE99A')+[[244,50],[252,44],[263,49],[271,43],[258,52]].map(([x,y])=>O(x,y,2.4,N)).join('')
    +T(83,174,'flamme bleue',11.5,BLEU)+T(257,174,'flamme jaune, suie',11.5,BRUN)+T(83,192,'CO₂ et H₂O',12)+T(257,192,'carbone C et CO',12,ROUGE)+T(257,207,'CO : gaz très toxique',11,ROUGE)+T(83,207,'dioxyde de carbone, eau',11),'Combustion complète : flamme bleue, dioxyde de carbone et eau. Combustion incomplète : flamme jaune, suie et monoxyde de carbone toxique');

  // ── Transformations ──
  const cadre=(x,y,c,f='#fff')=>boite(x,y,118,76,f,c);
  const physChim=svg(260,fond(260)+T(170,18,'PHYSIQUE : l’eau liquide devient vapeur',12,BLEU)+cadre(14,28,BLEU)+[[34,90,0],[58,88,30],[82,91,-10],[108,89,20],[46,70,15],[92,70,-20]].map(([x,y,a])=>mol('H2O',x,y-2,.85,a)).join('')+fleche(140,66,200,66,N,0,3)+cadre(208,28,BLEU)+[[226,44,20],[272,42,-30],[306,54,60],[240,84,80],[270,68,10],[306,90,-40]].map(([x,y,a])=>mol('H2O',x,y-2,.85,a)).join('')
    +T(170,122,'les mêmes molécules H₂O, plus éloignées',11.5)+L('M10 134H330','#C5CBDA',1.2)
    +T(170,152,'CHIMIQUE : le carbone brûle',12,ROUGE)+cadre(14,162,ROUGE)+[[30,184],[30,202],[30,220]].map(([x,y])=>mol('C',x,y)).join('')+[[90,180],[74,202],[104,222]].map(([x,y])=>mol('O2',x,y)).join('')+fleche(140,200,200,200,N,0,3)+cadre(208,162,ROUGE)+[[246,180],[284,202],[246,224]].map(([x,y])=>mol('CO2',x,y)).join('')
    +T(170,254,'de nouvelles molécules : CO₂',11.5),'Transformation physique : les six molécules d’eau restent les mêmes. Transformation chimique : trois atomes de carbone et trois molécules de dioxygène donnent trois molécules de dioxyde de carbone');
  const conserv=svg(150,fond(150)+T(20,20,'masse des réactifs',11.5,BRUN,'start')+r(20,28,80,34,'#6A6672',S)+T(60,50,'12 g',13,'#fff')+r(100,28,213.3,34,'#E8837A',S)+T(206,50,'32 g',13)+T(60,76,'carbone',11)+T(206,76,'dioxygène',11)
    +T(28,98,'masse du produit',11.5,BLEU,'start')+r(20,106,293.3,26,'#9DB7DD',S)+T(167,124,'44 g de dioxyde de carbone',12.5)+L('M20 62V106M313.3 62V106',N,1.2,TR)+T(167,146,'12 + 32 = 44',11.5,ROUGE),'12 grammes de carbone et 32 grammes de dioxygène forment 44 grammes de dioxyde de carbone : les deux barres ont la même longueur');
  const ajuste=svg(262,r(0,0,340,126,'#FDF1EF')+r(0,130,340,132,'#EDF6EC')+T(170,18,'NON AJUSTÉE : H₂ + O₂ → H₂O',12.5,ROUGE)+mol('H2',60,52)+plus(90,52)+mol('O2',124,52)+fleche(156,52,190,52,N,0,3)+mol('H2O',240,50)
    +T(92,92,'2 H et 2 O',12)+T(240,92,'2 H et 1 O',12)+T(170,114,'Il manque un atome O à droite.',11.5,ROUGE)
    +T(170,148,'AJUSTÉE : 2 H₂ + O₂ → 2 H₂O',12.5,VERT)+mol('H2',60,172)+mol('H2',60,194)+plus(90,183)+mol('O2',124,183)+fleche(156,183,190,183,N,0,3)+mol('H2O',222,180)+mol('H2O',266,180)+T(92,222,'4 H et 2 O',12)+T(244,222,'4 H et 2 O',12)+T(170,246,'On change les nombres devant, jamais les indices.',11.5,VERT),'L’équation H2 + O2 donne H2O n’est pas ajustée ; 2 H2 + O2 donne 2 H2O est ajustée, avec 4 H et 2 O de chaque côté');

  // ── Circuits : symboles normalisés ──
  const F='#F6F8FC';
  const lampe=(x,y,et=0)=>O(x,y,12,et?'#FFE27A':'#fff',`stroke="${N}" stroke-width="2"`)+L(`M${x-8.5} ${y-8.5}l17 17M${x+8.5} ${y-8.5}l-17 17`,N,2);
  const pile=(x,y,f=F)=>r(x-4,y-3,8,6,f)+L(`M${x-4} ${y-14}v28`,N,2)+L(`M${x+4} ${y-8}v16`,N,4)+T(x-12,y-7,'+',14,ROUGE)+T(x+14,y-7,'-',15,BLEU);
  const inter=(x,y,ferme,f=F)=>r(x-14,y-3,28,6,f)+O(x-14,y,2.8,N)+O(x+14,y,2.8,N)+(ferme?L(`M${x-14} ${y}H${x+14}`,N,2):L(`M${x-14} ${y}L${x+10} ${y-15}`,N,2));
  const resist=(x,y)=>r(x-19,y-8,38,16,'#fff',`stroke="${N}" stroke-width="2"`);
  const app=(x,y,s,c)=>O(x,y,13,'#fff',`stroke="${c}" stroke-width="2.4"`)+T(x,y+5,s,14,c);
  const mesure=svg(262,fond(262)+L('M60 46H280V136H60Z',N,2)+pile(170,46)+app(60,92,'A',BLEU)+lampe(170,136,1)
    +T(42,82,'A',11,BLEU)+T(36,112,'COM',10.5,BLEU)+fleche(92,46,76,46,ROUGE,0,3)+T(84,34,'I',13,ROUGE)
    +L('M120 136V188H220V136',VERT,2,TR)+app(170,188,'V',VERT)+O(120,136,3.5,VERT)+O(220,136,3.5,VERT)+T(150,178,'V',11,VERT)+T(198,178,'COM',10.5,VERT)
    +T(200,18,'un même circuit, deux appareils',12)+T(92,226,'ampèremètre : EN SÉRIE',11.5,BLEU)+T(250,226,'voltmètre : EN DÉRIVATION',11.2,VERT)+T(92,242,'le courant le traverse',11)+T(250,242,'aux bornes de la lampe',11),'Ampèremètre branché en série dans la boucle, voltmètre branché en dérivation aux bornes de la lampe');
  const tInt=(x,f,ferme)=>G(x,40,1,L('M14 24H146V98H14Z',N,2)+pile(44,24,f)+inter(106,24,ferme,f)+lampe(80,98,ferme));
  const interrupteur=svg(206,r(0,0,167,206,'#EDF6EC')+r(173,0,167,206,'#FBEFEA')+T(83,20,'FERMÉ',12.5,VERT)+T(257,20,'OUVERT',12.5,ROUGE)+tInt(3,'#EDF6EC',1)+tInt(177,'#FBEFEA',0)
    +T(112,92,'0 V',12.5,VERT)+T(286,92,'9 V',12.5,ROUGE)+T(47,92,'9 V',12)+T(221,92,'9 V',12)+T(83,172,'la lampe brille',11.5)+T(257,172,'la lampe est éteinte',11.5)+T(83,192,'aux bornes : 0 V',11.5,VERT)+T(257,192,'aux bornes : 9 V',11.5,ROUGE),'Interrupteur fermé : tension nulle à ses bornes. Interrupteur ouvert : tension égale à celle de la pile, 9 volts');
  const lois=svg(372,r(0,0,340,178,'#EAF2FA')+r(0,184,340,188,'#FFF6E6')+T(170,18,'EN SÉRIE',13,BLEU)+G(50,24,1,L('M14 24H226V90H14Z',N,2)+pile(120,24,'#EAF2FA')+lampe(74,90,1)+lampe(166,90,1)+fleche(14,42,14,66,ROUGE,0,3))+T(206,38,'UG = 9 V',12,VIOLET,'start')
    +T(124,142,'U1 = 5,5 V',12,VIOLET)+T(216,142,'U2 = 3,5 V',12,VIOLET)+T(170,164,'U : 9 = 5,5 + 3,5   ·   I : la même partout',12)+T(50,82,'I',13,ROUGE)
    +T(170,202,'EN DÉRIVATION',13,BRUN)+G(50,206,1,L('M14 24H226V122H14ZM14 74H226',N,2)+pile(120,24,'#FFF6E6')+lampe(120,74,1)+lampe(120,122,1)+O(14,74,4,ROUGE)+O(226,74,4,ROUGE)+fleche(14,36,14,60,ROUGE,0,3)+fleche(40,74,62,74,ROUGE,0,3)+fleche(40,122,62,122,ROUGE,0,3))
    +T(34,258,'0,5 A',12,ROUGE)+T(101,271,'0,2 A',12,ROUGE)+T(101,319,'0,3 A',12,ROUGE)+T(170,360,'I : 0,5 = 0,2 + 0,3   ·   U : la même partout',12),'En série : 9 volts égale 5,5 plus 3,5 et l’intensité est la même partout. En dérivation : 0,5 ampère égale 0,2 plus 0,3 et la tension est la même partout');

  // ── Loi d’Ohm ──
  const ohmCalc=svg(186,fond(186)+G(0,8,1,L('M24 30H150V104H24Z',N,2)+pile(87,30)+resist(60,104)+app(120,104,'A',BLEU))+T(87,18,'4,5 V',12,VIOLET)+T(60,92,'R = ?',12,ROUGE)+T(120,146,'15 mA',12,BLEU)
    +num(1,182,34)+T(198,38,'Convertir les mA en A',11.5,N,'start')+T(198,55,'15 ÷ 1 000 = 0,015 A',11.5,BLEU,'start')+num(2,182,82)+T(198,86,'Choisir la formule',11.5,N,'start')+T(198,103,'R = U ÷ I',12.5,VIOLET,'start')+num(3,182,130)+T(198,134,'Calculer, avec l’unité',11.5,N,'start')+T(198,151,'4,5 ÷ 0,015 = 300 Ω',12,ROUGE,'start')+T(170,176,'U en volts, I en ampères, R en ohms',11,GRIS),'Une pile de 4,5 volts, un ampèremètre qui indique 15 milliampères : la résistance vaut 4,5 divisé par 0,015, soit 300 ohms');
  const gx=i=>46+i*6,gy=u=>196-u*26;
  const graphe=svg(236,fond(236)+[10,20,30,40].map(i=>L(`M${gx(i)} ${gy(6.5)}V196`,'#D5DAE6',1)+T(gx(i),212,i,11)).join('')+[1,2,3,4,5,6].map(u=>L(`M46 ${gy(u)}H296`,'#D5DAE6',1)+T(36,gy(u)+4,u,11)).join('')+T(36,212,'0',11)+L('M46 14V196H312',N,2)+T(52,16,'U (V)',11.5,N,'start')+T(300,186,'I (mA)',11.5)
    +L(`M46 196L${gx(32)} ${gy(6.4)}`,ROUGE,2.8)+L(`M46 196L${gx(40)} ${gy(4)}`,BLEU,2.8)+L(`M46 ${gy(6)}H${gx(30)}V196`,ROUGE,1.3,TR)+L(`M46 ${gy(3)}H${gx(30)}`,BLEU,1.3,TR)+O(gx(30),gy(6),4,ROUGE)+O(gx(30),gy(3),4,BLEU)
    +T(118,62,'R1 = 6 ÷ 0,03',11.5,ROUGE)+T(118,77,'= 200 Ω',11.5,ROUGE)+T(280,140,'R2 = 3 ÷ 0,03',11.5,BLEU)+T(280,155,'= 100 Ω',11.5,BLEU)+T(170,230,'la droite la plus pentue a la plus grande résistance',11.2),'Deux droites passant par l’origine : pour 30 milliampères, 6 volts donnent 200 ohms et 3 volts donnent 100 ohms');
  const fus=(x,y,ok)=>r(x-18,y-7,36,14,'#fff',`stroke="${N}" stroke-width="2"`)+(ok?L(`M${x-18} ${y}h36`,N,1.6):L(`M${x-18} ${y}h12M${x+18} ${y}h-12`,N,1.6)+L(`M${x-5} ${y-5}l10 10M${x+5} ${y-5}l-10 10`,ROUGE,2));
  const fusible=svg(196,['#EDF6EC','#FBEFEA','#EEF0F6'].map((c,i)=>r(i*114,0,112,196,c)).join('')+[['normal',VERT],['court-circuit',ROUGE],['le fusible fond',BLEU]].map(([s,c],i)=>T(56+i*114,20,s,11.5,c)).join('')
    +[0,1,2].map(i=>G(i*114,28,1,L('M12 30H100V108H12Z',N,2)+pile(32,30,['#EDF6EC','#FBEFEA','#EEF0F6'][i])+lampe(56,108,i===0)+(i?L('M12 76H100',i===1?ROUGE:N,i===1?4:2):'')+(i===1?L('M12 76V30H100V76',ROUGE,4)+pile(32,30,'#FBEFEA')+fleche(44,76,70,76,ROUGE,0,4):'')+fus(74,30,i<2))).join('')
    +T(56,166,'la lampe brille',11)+T(170,166,'courant très',11)+T(170,180,'intense : danger',11,ROUGE)+T(284,166,'circuit ouvert :',11)+T(284,180,'plus de courant',11,BLEU),'Circuit normal avec fusible ; court-circuit avec un courant très intense ; le fusible fond et ouvre le circuit');

  // ── Lumière ──
  const spectre=['#D62F2F','#F08A24','#F4D03A','#4FAF4B','#3478C9','#7A3FA8'];
  const prisme=svg(158,r(0,0,340,158,'#262B40')+L('M10 112L128 76','#fff',5)+p('M150 34L104 120H196Z','#9FB6D6','stroke="#fff" stroke-width="2" opacity=".75"')+p('M127 74L169 70L177 84L126 78Z','#fff','opacity=".7"')
    +spectre.map((c,i)=>{const b=78+i*10;return p(`M${(168.5+i*1.4).toFixed(1)} ${(70+i*2.5).toFixed(1)}L300 ${b}V${b+10}L${(169.9+i*1.4).toFixed(1)} ${(72.5+i*2.5).toFixed(1)}Z`,c);}).join('')+r(300,64,8,84,'#fff')
    +T(56,78,'lumière blanche',11.5,'#fff')+T(150,140,'prisme',11.5,'#fff')+T(276,70,'rouge',11.5,'#fff')+T(276,150,'violet',11.5,'#fff')+T(304,56,'écran',10.5,'#fff'),'Un prisme décompose la lumière blanche en un spectre continu, du rouge au violet');
  // Trois disques de rayon 54 ; les zones communes sont des lentilles calculées.
  const additive=(()=>{const q=54,A=[128,76],B=[184,76],C=[156,124];
    const inter2=(P,Q)=>{const dx=Q[0]-P[0],dy=Q[1]-P[1],d=Math.hypot(dx,dy),h=Math.sqrt(q*q-d*d/4),mx=(P[0]+Q[0])/2,my=(P[1]+Q[1])/2;return [[mx-dy/d*h,my+dx/d*h],[mx+dy/d*h,my-dx/d*h]];};
    const f=a=>a.map(v=>v.toFixed(1)).join(' ');
    const lent=(P,Q,c)=>{const [a,b]=inter2(P,Q);return p(`M${f(a)}A${q} ${q} 0 0 0 ${f(b)}A${q} ${q} 0 0 0 ${f(a)}Z`,c);};
    const dans=(l,Z)=>l.find(k=>Math.hypot(k[0]-Z[0],k[1]-Z[1])<q);
    const ab=dans(inter2(A,B),C),bc=dans(inter2(B,C),A),ca=dans(inter2(C,A),B);
    return svg(200,r(0,0,340,200,'#1E1E2A')+O(...A,q,'#E23A32')+O(...B,q,'#3FB04A')+O(...C,q,'#3A62D8')+lent(A,B,'#F8E23C')+lent(B,C,'#45D3E0')+lent(C,A,'#E24BC4')+p(`M${f(ab)}A${q} ${q} 0 0 1 ${f(bc)}A${q} ${q} 0 0 1 ${f(ca)}A${q} ${q} 0 0 1 ${f(ab)}Z`,'#fff')
      +T(98,66,'rouge',12,'#fff')+T(214,66,'vert',12)+T(156,166,'bleu',12,'#fff')+T(156,52,'jaune',11.5)+T(156,96,'blanc',11.5)
      +T(50,140,'magenta',11.5,'#fff')+L('M76 136L126 112','#fff',1.4)+T(266,140,'cyan',11.5,'#fff')+L('M248 136L188 112','#fff',1.4)+T(156,193,'lumières projetées sur un écran blanc',11,'#fff'),'Synthèse additive : rouge et vert donnent jaune, rouge et bleu donnent magenta, vert et bleu donnent cyan, les trois donnent blanc');})();
  const fl2=(x1,y1,x2,y2,c='#C98A00')=>L(`M${x1} ${y1}L${x2} ${y2}`,c,2)+fleche(x1,y1,(x1+x2)/2+3,(y1+y2)/2+(y2-y1)/Math.abs(x2-x1)*3,c,0,2);
  const lentilles=svg(270,fond(270)+T(12,20,'Convergente : bords minces',12,BLEU,'start')+L('M10 76H330',GRIS,1.2,'stroke-dasharray="8 3 2 3"')+p('M120 32Q138 76 120 120Q102 76 120 32Z','#CFE6F4',`stroke="${BLEU}" stroke-width="2"`)
    +[48,76,104].map(y=>fl2(20,y,120,y)+fl2(120,y,220,76)+L(`M220 76L290 ${76+(76-y)*.7}`,'#C98A00',2)).join('')+O(220,76,4.5,ROUGE)+T(220,64,'F',13,ROUGE)+fleche(170,126,120,126,N,0,1.6)+fleche(170,126,220,126,N,0,1.6)+L('M220 82V130',N,1,TR)+T(170,142,'distance focale f',11.5)
    +L('M10 152H330','#C5CBDA',1.2)+T(12,170,'Divergente : bords épais',12,BRUN,'start')+L('M10 218H330',GRIS,1.2,'stroke-dasharray="8 3 2 3"')+p('M108 180H132Q116 218 132 256H108Q124 218 108 180Z','#F4E3CF',`stroke="${BRUN}" stroke-width="2"`)+fl2(20,218,120,218)+fl2(120,218,290,218)+fl2(20,200,120,200)+fl2(120,200,250,176.6)+fl2(20,236,120,236)+fl2(120,236,250,259.4),'Lentille convergente : les rayons parallèles à l’axe se croisent au foyer F. Lentille divergente : les rayons s’écartent');

  // ── Vitesse et signaux ──
  const km=k=>24+k*9.6;
  const vitesse=svg(176,fond(176)+[0,1,2].map(i=>r(km(i*10),62,96,22,['#9DB7DD','#C4D4EC','#F2C98B'][i],S)+T(km(i*10+5),77,'30 min',11.5)).join('')+[0,10,20,30].map(k=>L(`M${km(k)} 84V92`,N,2)+T(k===30?km(k)-2:k?km(k):km(k)+2,106,k+' km',11.5)).join('')
    +fleche(km(10),38,km(0),38,BLEU,0,1.8)+fleche(km(10),38,km(20),38,BLEU,0,1.8)+T(km(10),30,'en 1 h : 20 km',12.5,BLEU)+L(`M${km(0)} 42V60M${km(20)} 42V60`,BLEU,1,TR)
    +T(170,132,'1 h 30 min = 1,5 h (et non 1,3 h)',12)+T(170,152,'v = d ÷ t = 30 ÷ 1,5 = 20 km/h',13,ROUGE)+T(170,169,'20 ÷ 3,6 ≈ 5,6 m/s',11.5,GRIS),'30 kilomètres parcourus en trois demi-heures : 20 kilomètres en une heure');
  const fx=h=>20+Math.log10(h)*56;
  const freq=svg(150,fond(150)+r(20,48,fx(20)-20,34,'#D9CFEA',S)+r(fx(20),48,fx(20000)-fx(20),34,'#BFE0C2',S)+r(fx(20000),48,328-fx(20000),34,'#F2C98B',S)+T(56,69,'infrasons',11)+T(177,64,'sons audibles',12)+T(177,77,'par l’oreille humaine',10.5)+T(294,69,'ultrasons',11)
    +[[1,'1'],[20,'20'],[200,'200'],[2000,'2 000'],[20000,'20 000']].map(([h,s])=>L(`M${fx(h).toFixed(1)} 82V90`,N,1.8)+T(fx(h).toFixed(1),104,s,11)).join('')+T(170,122,'fréquence en hertz (vibrations par seconde)',11,GRIS)+T(122,38,'grave',12,VIOLET)+fleche(142,34,236,34,N,0,2)+T(256,38,'aigu',12,BRUN)+T(170,142,'dans cette échelle, un pas égal = fréquence × 10',11,GRIS),'Échelle des fréquences : infrasons sous 20 hertz, sons audibles de 20 à 20 000 hertz, ultrasons au-dessus');
  const orage=svg(196,r(0,0,340,130,'#DDE3EE')+r(0,118,340,78,'#F6F8FC')+L('M0 118H340','#4A4036',2)+p('M262 46a15 15 0 0 1 4 -29a21 20 0 0 1 38 -4a16 16 0 0 1 22 15a12 11 0 0 1 -4 18Z','#7C879B',S)+p('M296 46L282 80H293L284 116L310 70H298L308 46Z','#F4C431',S)
    +O(36,76,8,'#E8BE98',S)+p('M26 118L30 90Q36 84 42 90L46 118Z','#6A7FB5',S)+fleche(276,62,54,70,'#A87400',0,2.5)+T(160,56,'lumière : presque instantanée',11.5,BRUN)+[0,1,2].map(i=>L(`M${262-i*12} ${92-i*2}q-8 10 0 20`,VIOLET,2)).join('')+fleche(228,102,54,102,VIOLET,0,2.5)+T(146,96,'son : 3 s de trajet',11.5,VIOLET)
    +fleche(165,132,36,132,N,0,1.8)+fleche(165,132,294,132,N,0,1.8)+[0,1,2].map(i=>T(79+i*86,150,'340 m',11.5)+(i?L(`M${36+i*86} 128V136`,N,2):'')).join('')+T(165,166,'1 s + 1 s + 1 s',11,GRIS)+T(165,186,'d = 340 × 3 = 1 020 m, environ 1 km',12.5,ROUGE),'La lumière de l’éclair arrive presque aussitôt ; le son met 3 secondes, soit 3 fois 340 mètres, 1 020 mètres');

  return {
    air:[
      {id:'physique-4e-composition-air',titre:'Dix molécules d’air',avant:'La composition de l\'air',svg:compo,note:'Modèle simplifié : les autres gaz (1 %) ne sont pas dessinés.'},
      {id:'physique-4e-gaz-comprime',titre:'Comprimer un gaz',avant:'Propriétés des gaz',svg:comprime},
      {id:'physique-4e-masse-air',titre:'Trouver la masse d’un litre d’air',avant:'L\'air a une masse',svg:masseAir,note:'Valeurs d’exemple. Les 2 L sont mesurés hors du ballon, dans les conditions habituelles.'}],
    molecules:[
      {id:'physique-4e-formules',titre:'Du modèle à la formule',avant:'Les formules chimiques',svg:formules},
      {id:'physique-4e-etats',titre:'Solide, liquide, gaz : la disposition change',avant:'Les états de la matière',svg:etats,note:'Chaque disque représente une molécule.'},
      {id:'physique-4e-deux-h2o',titre:'Lire 2 H₂O',avant:'Pièges fréquents',svg:lire2}],
    combustions:[
      {id:'physique-4e-triangle-feu',titre:'Le triangle du feu',avant:'Qu\'est-ce qu\'une combustion ?',svg:triangle},
      {id:'physique-4e-methane',titre:'Combustion du méthane : compter les atomes',avant:'Combustion du méthane',svg:methane},
      {id:'physique-4e-complete',titre:'Combustion complète ou incomplète ?',avant:'Combustion complète ou incomplète',svg:complete}],
    reactions:[
      {id:'physique-4e-physique-chimique',titre:'Les molécules changent-elles ?',avant:'Transformation physique ou chimique ?',svg:physChim},
      {id:'physique-4e-conservation',titre:'La masse se conserve',avant:'La conservation de la masse',svg:conserv,note:'Les longueurs des barres sont proportionnelles aux masses.'},
      {id:'physique-4e-ajuster',titre:'Ajuster une équation',avant:'Écrire une équation de réaction',svg:ajuste}],
    circuits:[
      {id:'physique-4e-mesures',titre:'Où brancher l’ampèremètre et le voltmètre ?',avant:'L\'intensité du courant',svg:mesure},
      {id:'physique-4e-interrupteur',titre:'La tension aux bornes d’un interrupteur',avant:'La tension électrique',svg:interrupteur,note:'Exemple avec une pile de 9 V.'},
      {id:'physique-4e-lois',titre:'Les lois sur l’exemple',avant:'Exemple',svg:lois}],
    ohm:[
      {id:'physique-4e-ohm-calcul',titre:'Calculer une résistance en trois étapes',avant:'Exemples de calcul',svg:ohmCalc},
      {id:'physique-4e-ohm-graphique',titre:'Trouver R sur un graphique',avant:'Exploiter un graphique',svg:graphe,note:'30 mA = 0,03 A.'},
      {id:'physique-4e-fusible',titre:'Le rôle du fusible',avant:'Effet Joule et sécurité',svg:fusible,note:'Le fusible est le rectangle traversé par un trait. Ne réalise jamais un court-circuit.'}],
    lumiere:[
      {id:'physique-4e-prisme',titre:'Le prisme décompose la lumière blanche',avant:'Lumière blanche et couleurs',svg:prisme,note:'Le spectre est continu : les couleurs passent de l’une à l’autre sans limite nette. On en a dessiné six.'},
      {id:'physique-4e-additive',titre:'La synthèse additive',avant:'Lumière blanche et couleurs',svg:additive},
      {id:'physique-4e-lentilles',titre:'Lentille convergente, lentille divergente',avant:'Les lentilles',svg:lentilles}],
    vitesse:[
      {id:'physique-4e-vitesse-moyenne',titre:'La vitesse moyenne du cycliste',avant:'La vitesse moyenne',svg:vitesse},
      {id:'physique-4e-frequences',titre:'Infrasons, sons audibles, ultrasons',avant:'Le son, un signal qui se propage',svg:freq},
      {id:'physique-4e-orage',titre:'À quelle distance est l’orage ?',avant:'Application : l\'orage',svg:orage,note:'Les distances ne sont pas à l’échelle.'}]
  };
})();
