// Illustrations du cours de SVT de 4e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['svt-4e']=(function(){
  const {svg,r,p,num,S,fleche,monde,xy}=ILLU;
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
  const F='#F6F8FC',ROSE='#FBEBD6',BL='#DDEBF7',VI='#E6DFF3',VE='#E3EFE1',SEP='#C5CBDA';
  const bas=(x1,y,y2,c=N)=>fleche(x1,y,x1,y2,c,0,2.4);

  // ── Reproduction ──
  const fraisier=(x,y)=>p(`M${x} ${y}q-16 -4 -18 -18q14 0 18 18ZM${x} ${y}q16 -4 18 -18q-14 0 -18 18ZM${x} ${y}q-9 -12 0 -26q9 14 0 26Z`,'#5FA04E','stroke="#3A5A30" stroke-width="1.2"')+L(`M${x} ${y}v12M${x} ${y}l-6 10M${x} ${y}l6 10`,'#8A6A3A',1.6);
  const deux=svg(262,r(0,0,167,262,'#EEF6EC')+r(173,0,167,262,'#FFF6E6')+T(83,20,'ASEXUÉE',13,VERT)+T(257,20,'SEXUÉE',13,BRUN)+T(83,38,'un seul parent',11.5)+T(257,38,'deux parents',11.5)
    +r(10,112,146,14,'#B9956A')+L('M44 110Q80 78 118 108','#A8553A',2.4)+fraisier(40,112)+fraisier(122,112)+T(86,80,'stolon',11,BRUN)+T(40,144,'parent',11)+T(122,144,'nouveau plant',11)+bas(83,154,178)+bloc(83,184,146,42,'#fff',VERT,['des clones','identiques au parent'])+T(83,248,'pas de gamètes',11,GRIS)
    +bloc(214,50,74,30,BL,BLEU,['parent'])+bloc(300,50,74,30,ROSE,BRUN,['parent'])+bas(214,82,98)+bas(300,82,98)+bloc(214,102,74,40,BL,BLEU,['gamète','mâle'])+bloc(300,102,74,40,ROSE,BRUN,['gamète','femelle'])+fleche(214,144,246,162,N,0,2.2)+fleche(300,144,268,162,N,0,2.2)+bloc(257,166,120,26,VI,VIOLET,['cellule-œuf'])+bas(257,194,208)+bloc(257,212,146,42,'#fff',BRUN,['un individu unique','différent des parents']),'Reproduction asexuée : un seul parent donne des clones, comme le fraisier par stolon. Reproduction sexuée : deux gamètes fusionnent en une cellule-œuf qui donne un individu unique');
  const petale=(x,y,a)=>G(x,y,1,p('M0 0Q-26 -26 0 -66Q26 -26 0 0Z','#F4C0D2',S),a);
  const grPol=(x,y)=>O(x,y,3.2,'#E9B526',`stroke="${BRUN}"`);
  const fleur=svg(236,fond(236)+L('M84 206V166','#4F8A45',7)+petale(84,166,-62)+petale(84,166,62)+[[48,-1],[120,1]].map(([x,s])=>L(`M84 164Q${84+s*26} 140 ${x} 98`,'#B58BA4',3)+E(x,92,7,12,'#F2CF57',S)).join('')
    +p('M84 170Q62 166 66 142Q70 126 80 122V78H88V122Q98 126 102 142Q106 166 84 170Z','#9CC98A',S)+E(84,76,11,6,'#7FB36C',S)+E(84,146,9,11,'#fff',S)+O(84,146,4,VIOLET)
    +grPol(46,88)+grPol(50,96)+grPol(122,90)+grPol(80,69)+grPol(89,70)+fleche(50,76,72,66,ROUGE,-7,2.4)+num(1,140,88)+num(2,54,52)+num(3,118,150)
    +fleche(166,120,206,120,N,0,3)+p('M268 74Q322 70 320 128Q314 180 268 176Q222 180 216 128Q214 70 268 74Z','#E4574B',S)+L('M268 76V58','#6B4A2B',4)+E(268,126,26,30,'#FBE9C8',S)+p('M258 112q-7 12 0 20q7 -8 0 -20ZM278 120q-7 12 0 20q7 -8 0 -20Z','#6B4A2B')+num(4,308,86)+num(5,296,152)+T(84,226,'fleur coupée',12)+T(268,200,'fruit coupé',12),'À gauche une fleur coupée : le pollen des étamines est transporté sur le pistil, qui contient un ovule. À droite le fruit coupé contient des graines');
  const puce=(x,y,f,c)=>f==='c'?O(x,y,7,c,S):f==='t'?p(`M${x} ${y-8}L${x+8} ${y+6}H${x-8}Z`,c,S):f==='k'?r(x-6.5,y-6.5,13,13,c,S):p(`M${x} ${y-9}L${x+8} ${y}L${x} ${y+9}L${x-8} ${y}Z`,c,S);
  const PM=[['c','#5BA3D0'],['t','#5BA3D0']],PF=[['k','#F0A742'],['d','#F0A742']];
  const divers=svg(232,fond(232)+T(12,20,'2 gamètes différents possibles pour chaque parent',11.5,N,'start')+T(206,42,'gamètes de la mère',11.5,BRUN)+[0,1].map(j=>O(160+j*92,64,15,ROSE,`stroke="${BRUN}" stroke-width="2"`)+puce(160+j*92,64,...PF[j])).join('')
    +T(50,106,'gamètes',11.5,BLEU)+T(50,120,'du père',11.5,BLEU)+[0,1].map(i=>O(94,114+i*56,15,BL,`stroke="${BLEU}" stroke-width="2"`)+puce(94,114+i*56,...PM[i])+[0,1].map(j=>boite(120+j*92,92+i*56,80,44,'#fff',VIOLET)+puce(148+j*92,114+i*56,...PM[i])+puce(173+j*92,114+i*56,...PF[j])).join('')).join('')
    +T(170,216,'4 cellules-œufs, toutes différentes',12.5,VIOLET),'Deux gamètes possibles pour chaque parent donnent quatre cellules-œufs toutes différentes');

  // ── Puberté ──
  const fl=(y,l,f,c)=>bloc(170,y,216,l.length>1?42:30,f,c,l);
  const masc=svg(300,fond(300)+fl(10,['2 testicules','produisent les spermatozoïdes'],BL,BLEU)+bas(170,54,72)+fl(76,['2 spermiductes','transportent les spermatozoïdes'],BL,BLEU)+bas(170,120,138)+fl(142,['vésicules séminales et prostate','ajoutent un liquide'],BL,BLEU)+bas(170,186,204)+T(184,201,'sperme',11.5,ROUGE,'start')+fl(208,['urètre, dans le pénis','conduit le sperme vers l’extérieur'],BL,BLEU)
    +L('M62 20H36V278H62',VIOLET,2,TR)+bloc(170,264,216,28,VI,VIOLET,['hormone testostérone : dans le sang'],11),'Trajet des spermatozoïdes : testicules, spermiductes, ajout du liquide des glandes annexes, urètre. Les testicules produisent aussi la testostérone');
  const fem=svg(300,fond(300)+fl(10,['2 ovaires','libèrent environ un ovule par mois'],ROSE,BRUN)+bas(170,54,72)+T(184,69,'ovule',11.5,ROUGE,'start')+fl(76,['2 trompes (oviductes)','lieu de la fécondation'],ROSE,BRUN)+bas(170,120,138)+fl(142,['utérus, paroi : endomètre','accueille l’embryon'],ROSE,BRUN)+L('M170 186V206',N,2.4)+fl(208,['vagin','relie l’utérus à l’extérieur'],ROSE,BRUN)
    +L('M62 20H32V278H46',VIOLET,2,TR)+bloc(176,264,260,28,VI,VIOLET,['hormones œstrogènes et progestérone : sang'],11),'Ovaires, trompes, utérus et vagin, du haut vers le bas. Les ovaires produisent aussi les œstrogènes et la progestérone');
  const horm=svg(268,fond(268)+bloc(170,8,190,30,VI,VIOLET,['cerveau (hypothalamus)'])+bas(170,40,54,VIOLET)+bloc(170,58,190,30,VI,VIOLET,['hypophyse (une glande)'])+fleche(138,90,92,124,VIOLET,0,2.6)+fleche(202,90,248,124,VIOLET,0,2.6)+T(170,108,'hormones',11.5,VIOLET)+T(170,122,'dans le sang',11,VIOLET)
    +bloc(83,128,140,30,BL,BLEU,['testicules'])+bloc(257,128,140,30,ROSE,BRUN,['ovaires'])+bas(83,160,194,VIOLET)+bas(257,160,194,VIOLET)+T(92,180,'testostérone',11,VIOLET,'start')+T(250,174,'œstrogènes,',11,VIOLET,'end')+T(250,187,'progestérone',11,VIOLET,'end')
    +bloc(170,198,314,46,VE,VERT,['transformations du corps','caractères sexuels secondaires'])+T(170,260,'flèche violette : message transporté par le sang',11,GRIS),'Le cerveau stimule l’hypophyse, qui libère des hormones dans le sang ; elles stimulent testicules ou ovaires, dont les hormones transforment le corps');

  // ── Procréation ──
  const jx=j=>24+(j-1)*10.4;
  const cycle=svg(222,fond(222)+T(24,18,'jour 1',11,N,'start')+T(jx(29),18,'nouveau cycle',11,N,'end')+T(jx(14),44,'ovulation',12,VIOLET)+T(jx(14),30,'jour 14',11,VIOLET)+L(`M${jx(14)} 66V166`,VIOLET,1.4,TR)+O(jx(14),56,6,'#F7D9A8',`stroke="${VIOLET}" stroke-width="2"`)
    +p(`M${jx(1)} 88L${jx(6)} 144Q${jx(11)} 108 ${jx(17)} 96Q${jx(23)} 86 ${jx(29)} 88V158H${jx(1)}Z`,'#F0B9AE',S)+r(jx(1),158,jx(6)-jx(1),12,'#C8372D',S)+r(jx(6),158,jx(29)-jx(6),12,'#E8E3DA',S)+T(jx(20),134,'l’endomètre s’épaissit',11.5,BRUN)
    +T(jx(3.5),186,'règles',11.5,'#B3261E')+[1,7,14,21,28].filter(j=>j>6).map(j=>L(`M${jx(j)} 170V176`,N,1.4)+T(jx(j),188,j,11)).join('')+T(170,212,'sans fécondation, l’endomètre se détruit : de nouvelles règles',10.8),'Cycle de 28 jours : règles au début, endomètre qui s’épaissit, ovulation vers le jour 14, puis nouveau cycle');
  const lieu=(y,ou,l,f,c)=>T(52,y+25,ou,12,c)+boite(104,y,226,42,f,c)+l.map((s,i)=>T(217,y+18+i*15,s,i?10.8:12)).join('');
  const naiss=svg(340,fond(340)+T(52,18,'OÙ ?',11,GRIS)+T(217,18,'CE QUI SE PASSE',11,GRIS)+lieu(26,'trompe',['fécondation','1 spermatozoïde + 1 ovule'],VI,VIOLET)+bas(217,70,84)+lieu(88,'trompe',['cellule-œuf, puis embryon','elle se divise en avançant'],VI,VIOLET)+bas(217,132,146)+T(227,143,'environ 1 semaine',10.5,GRIS,'start')+lieu(150,'utérus',['nidation','fixation dans l’endomètre'],ROSE,BRUN)+bas(217,194,208)+T(227,205,'à partir du 3e mois',10.5,GRIS,'start')+lieu(212,'utérus',['fœtus','échanges par le placenta'],ROSE,BRUN)+bas(217,256,270)+T(227,267,'environ 9 mois',10.5,GRIS,'start')+lieu(274,'',['accouchement','fin de la grossesse'],VE,VERT)
    +T(170,333,'Le placenta laisse passer alcool, tabac, drogues.',11.5,ROUGE),'Fécondation dans la trompe, divisions, nidation dans l’utérus au bout d’une semaine environ, fœtus à partir du 3e mois, accouchement après 9 mois environ');
  const oui=(x,y)=>L(`M${x-8} ${y}l6 7l11 -14`,VERT,3.4),non=(x,y)=>L(`M${x-6} ${y-6}l12 12M${x+6} ${y-6}l-12 12`,ROUGE,3.4);
  const contra=svg(196,fond(196)+T(228,18,'évite une',11)+T(228,31,'grossesse',11)+T(300,18,'protège',11)+T(300,31,'des IST',11)+[['préservatif','empêche la rencontre des gamètes',1],['pilule','hormones : bloque l’ovulation',0],['stérilet','dispositif placé dans l’utérus',0],['implant','',0]].map(([a,b,c],i)=>{const y=42+i*38;return r(8,y,324,34,i%2?'#fff':'#EAF0F8','rx="5"')+T(16,y+(b?15:21),a,12,BLEU,'start')+(b?T(16,y+28,b,10.3,N,'start'):'')+oui(228,y+17)+(c?oui(300,y+17):non(300,y+17));}).join(''),'Préservatif, pilule, stérilet et implant évitent une grossesse ; seul le préservatif protège aussi des infections sexuellement transmissibles');

  // ── Système nerveux ──
  const encart=(x,y,w,l,f,c,n)=>boite(x,y,w,48,f,c)+l.map((s,i)=>T(x+w/2,y+20+i*15,s,i?10.8:12)).join('')+(n?num(n,x+4,y+4):'');
  const trajet=svg(262,fond(262)+encart(12,24,104,['œil','récepteur'],ROSE,BRUN,1)+encart(190,24,138,['cerveau','centre nerveux'],VI,VIOLET,2)+encart(190,128,138,['moelle épinière','relaie le message'],VI,VIOLET)+encart(6,128,114,['muscles du bras','effecteurs'],VE,VERT,3)
    +T(76,13,'stimulus : le ballon arrive',10.8)+fleche(118,48,186,48,BLEU,0,3)+T(152,38,'nerf optique',10.8,BLEU)+T(152,66,'sensitif',10.8,BLEU)+fleche(259,74,259,124,ROUGE,0,3)+fleche(186,152,124,152,ROUGE,0,3)+T(155,142,'nerf moteur',10.8,ROUGE)+bas(64,178,198)+T(64,214,'le bras attrape',11.5)+T(64,228,'le ballon',11.5)
    +fleche(150,212,190,212,BLEU,0,3)+T(198,216,'message sensitif',11,BLEU,'start')+fleche(150,234,190,234,ROUGE,0,3)+T(198,238,'message moteur',11,ROUGE,'start')+T(170,256,'Le cerveau analyse et décide.',11.5,VIOLET),'L’œil envoie un message sensitif par le nerf optique au cerveau ; le cerveau envoie un message moteur par la moelle épinière et un nerf moteur aux muscles du bras');
  const reflexe=svg(228,fond(228)+bloc(266,10,130,42,VI,VIOLET,['cerveau','douleur ressentie'])+bloc(266,98,130,54,VI,VIOLET,['moelle épinière','centre du réflexe'])+bloc(68,66,112,42,ROSE,BRUN,['peau de la main','récepteur'])+bloc(68,148,112,42,VE,VERT,['muscle du bras','effecteur'])
    +T(68,40,'plaque brûlante',11.5,ROUGE)+bas(68,46,63,ROUGE)+fleche(126,86,197,112,BLEU,0,3)+T(152,122,'nerf sensitif',11,BLEU)+fleche(199,140,128,168,ROUGE,0,3)+T(178,176,'nerf moteur',11,ROUGE)+fleche(266,96,266,55,GRIS,0,2.2,'stroke-dasharray="4 3"')+T(258,80,'un peu après',10.8,GRIS,'end')+T(68,219,'la main se retire',12)+bas(68,192,206)+T(240,212,'sans passer par le cerveau',11.5,VIOLET),'La peau détecte la brûlure ; un nerf sensitif va à la moelle épinière ; un nerf moteur commande le muscle et la main se retire ; le cerveau est informé un peu après');
  const neurone=svg(276,fond(276)+T(12,18,'Un neurone',12,BLEU,'start')+L('M50 72L22 44M50 72L16 70M50 72L24 100M58 60L56 32M58 84L52 112M22 44L12 46M22 44L24 32','#8E78B8',4)+p('M44 54Q62 46 78 62L96 70V76L78 84Q62 98 44 90Q34 72 44 54Z','#B9A6DC',S)+O(58,72,8,VIOLET)+L('M94 73H296','#8E78B8',6)+[[316,50],[322,73],[316,96]].map(([x,y])=>L(`M294 73L${x} ${y}`,'#8E78B8',3.5)+O(x,y,5,'#8E78B8')).join('')+fleche(140,56,230,56,ROUGE,0,2.6)+T(185,46,'message électrique',11,ROUGE)+num(1,92,46)+num(2,24,118)+num(3,185,94)
    +L('M10 136H330',SEP,1.2)+T(12,156,'Zoom sur une synapse',12,BLEU,'start')+p('M10 192H92Q100 168 134 172Q150 176 150 210Q150 244 134 248Q100 252 92 228H10Z','#B9A6DC',S)+p('M330 192H250Q240 166 206 170Q190 176 190 210Q190 244 206 250Q240 254 250 228H330Z','#CFE0C4',S)+[[118,192],[126,214],[112,232]].map(([x,y])=>O(x,y,8,'#fff',S)+[[-2,-2],[3,1],[-1,3]].map(([a,b])=>O(x+a,y+b,1.8,ROUGE)).join('')).join('')+[[160,190],[171,200],[162,212],[176,218],[166,232]].map(([x,y])=>O(x,y,2.6,ROUGE)).join('')
    +fleche(22,210,80,210,ROUGE,0,2.6)+fleche(262,210,320,210,ROUGE,0,2.6)+T(50,182,'neurone 1',11)+T(290,182,'neurone 2',11)+num(4,170,160)+L('M170 170V184',ROUGE,1.3)+T(170,270,'électrique, puis chimique, puis électrique',11.5),'Un neurone : corps cellulaire avec noyau, dendrites, axone. Une synapse : des molécules de neurotransmetteur traversent l’espace entre deux neurones');

  // ── Hygiène de vie ──
  const syn=(x,n,drogue)=>G(x,40,1,p('M34 0V30Q14 34 14 48Q14 58 30 58H78Q94 58 94 48Q94 34 74 30V0Z','#B9A6DC',S)+p('M34 130V106Q14 104 14 90H94Q94 104 74 106V130Z','#CFE0C4',S)+[28,54,80].map(a=>p(`M${a-7} 80v10h14v-10h-4v5h-6v-5Z`,'#5F8F4E','stroke="#2F6B34"')).join('')
    +n.map(([a,b])=>O(a,b,3.2,ROUGE)).join('')+drogue);
  const carre=(x,y)=>r(x-3.5,y-3.5,7,7,'#F4C431',`stroke="${N}" stroke-width="1.2"`);
  const dessus=[['normal',VERT],['imite',BRUN],['bloque',ROUGE]];
  const drogue=svg(250,[0,1,2].map(i=>r(i*114,0,112,212,['#EEF6EC','#FFF6E6','#FBEFEA'][i])+T(56+i*114,18,dessus[i][0],12.5,dessus[i][1])+T(6+i*114,32,i?'':'neurone 1',10.5,N,'start')).join('')
    +syn(2,[[28,81],[54,81],[80,81],[42,68],[66,67]],'')+syn(116,[[40,40],[56,46],[70,38]],carre(28,80)+carre(54,80)+carre(80,80)+carre(44,67)+carre(66,68))+syn(230,[[40,68],[56,64],[72,69],[30,67]],[28,54,80].map(a=>r(a-8,74,16,6,'#F4C431',`stroke="${N}" stroke-width="1.2"`)).join(''))
    +[['message','transmis'],['message sans','neurotransmetteur'],['message','bloqué']].map((l,i)=>l.map((s,j)=>T(56+i*114,188+j*14,s,10.8,dessus[i][1])).join('')).join('')
    +O(20,232,4,ROUGE)+T(30,236,'neurotransmetteur',11,N,'start')+carre(200,232)+T(210,236,'drogue',11,N,'start'),'Trois synapses : fonctionnement normal, drogue qui imite le neurotransmetteur, drogue qui bloque sa fixation');
  const hx=h=>20+h*12.5;
  const sommeil=svg(154,fond(154)+r(20,46,100,38,'#8FA3D0',S)+r(120,46,25,38,'#C9D4EE',S)+r(145,46,175,38,'#FBEFC8',S)+T(70,70,'8 h',13)+T(232,64,'le reste de la journée :',11.5)+T(232,78,'école, sport, loisirs…',11)+L('M132.5 84V104',BLEU,1.5)+T(132.5,118,'de 8 h à 10 h selon les personnes',11.5,BLEU)
    +[0,8,10,24].map(h=>L(`M${hx(h)} 40V46`,N,1.5)+T(hx(h)+(h===8?-5:h===10?5:0),34,h+' h',11)).join('')+T(20,16,'durée totale : 24 heures',11.5,GRIS,'start')+T(170,142,'sommeil : récupérer, mémoriser, grandir',12,VIOLET),'Sur 24 heures, un adolescent a besoin de 8 à 10 heures de sommeil');
  const dbx=d=>20+d*2.14;
  const bruit=svg(162,fond(162)+r(20,52,dbx(85)-20,30,'#BFE0C2',S)+r(dbx(85),52,dbx(120)-dbx(85),30,'#F2C98B',S)+r(dbx(120),52,320-dbx(120),30,'#E07A6C',S)+T(112,72,'moins de 85 dB',11.5)+T((dbx(85)+dbx(120))/2,72,'danger',11.5)+T(dbx(120)+21,72,'douleur',10.2)
    +[0,85,120].map(d=>L(`M${dbx(d)} 82V90`,N,1.8)+T(dbx(d),104,d+' dB',12,d>100?ROUGE:N)).join('')+T(dbx(85),42,'seuil de danger',11.2,BRUN)+T(300,42,'seuil de',10.5,ROUGE)+T(170,20,'niveau sonore en décibels',12)+T(170,130,'Cellules ciliées détruites :',12)+T(170,148,'surdité, acouphènes, sans guérison',12,ROUGE),'Échelle en décibels : danger au-delà de 85, seuil de douleur à 120');

  // ── Plaques ──
  const secteur=(q,c)=>{const a=24*Math.PI/180,cx=90,cy=226,s=Math.sin(a)*q,k=Math.cos(a)*q;return p(`M${cx} ${cy}L${(cx-s).toFixed(1)} ${(cy-k).toFixed(1)}A${q} ${q} 0 0 1 ${(cx+s).toFixed(1)} ${(cy-k).toFixed(1)}Z`,c,S);};
  const interieur=svg(250,fond(250)+secteur(206,'#8A6A3A')+secteur(203,'#E58A4B')+secteur(112,'#F4D03A')+T(90,76,'manteau',12.5)+T(90,137,'noyau',12.5)+T(90,151,'fer et nickel',10.5)+T(36,16,'croûte',11.5,BRUN)+L('M56 18L74 20',BRUN,1.4)
    +L('M108 22L180 30M108 32L180 214',GRIS,1.2,TR)+r(180,30,64,20,'#B98A56',S)+r(180,50,64,46,'#C96F3B',S)+r(180,96,64,118,'#E9A070',S)+T(212,45,'croûte',11)+T(212,70,'manteau',11,'#fff')+T(212,84,'rigide',11,'#fff')+T(212,140,'asthéno-',11)+T(212,154,'sphère',11)+T(212,176,'solide mais',10.5)+T(212,189,'déformable',10.5)
    +L('M250 30H256V96H250',ROUGE,2)+T(262,58,'lithosphère',11.5,ROUGE,'start')+T(262,73,'environ',11,N,'start')+T(262,87,'100 km',11,N,'start')+L('M250 98H256V214H250',BRUN,2)+T(262,150,'partie du',11,N,'start')+T(262,164,'manteau',11,N,'start')+T(212,232,'zoom sur le haut',11,GRIS),'Coupe de la Terre : croûte, manteau, noyau de fer et de nickel. Zoom : la lithosphère, croûte et sommet du manteau, environ 100 km, repose sur l’asthénosphère');
  const MANT='#E9A070',OC='#8C97A8',CO='#C9AE7C';
  const mouv=svg(420,r(0,0,340,136,F)+r(0,142,340,136,F)+r(0,284,340,136,F)
    +T(170,18,'DIVERGENCE : les plaques s’écartent',12,BLEU)+r(8,44,324,84,MANT)+r(8,44,324,26,'#7DB8DB')+p('M8 68L120 66L160 54L170 62L180 54L220 66L332 68V92L230 90L176 72H164L110 90L8 92Z',OC,S)+p('M158 128Q166 100 167 64H173Q174 100 182 128Z','#D6402B')+fleche(110,80,64,80,ROUGE,0,3)+fleche(230,80,276,80,ROUGE,0,3)+T(170,38,'dorsale',11.5)+T(232,120,'magma',11,ROUGE)+L('M210 116L180 112',ROUGE,1.3)
    +T(170,160,'SUBDUCTION : une plaque plonge',12,BLEU)+r(8,190,324,82,MANT)+r(8,190,194,24,'#7DB8DB')+p('M8 208H138Q160 210 176 228L214 268H176L148 236Q140 230 128 230H8Z',OC,S)+p('M152 204Q166 198 206 192L226 176L246 192L332 190V232H196L172 212Z',CO,S)+p('M222 178L226 172L230 178Z','#D6402B')+L('M226 226V180','#D6402B',3)+O(222,234,6,'#D6402B')+fleche(50,219,98,219,ROUGE,0,3)+fleche(316,212,270,212,ROUGE,0,3)+T(146,186,'fosse',11.5)+L('M146 190V206',N,1.3)+T(276,184,'volcan',11.5)
    +T(170,302,'COLLISION : deux continents se heurtent',12,BLEU)+r(8,352,324,62,MANT)+p('M8 346H112L130 332L142 338L160 316L172 328L186 312L200 334L214 330L230 346H332V374H216Q184 402 152 394Q128 388 120 374H8Z',CO,S)+L('M160 320Q176 352 166 392',N,1.6,TR)+fleche(40,360,90,360,ROUGE,0,3)+fleche(300,360,250,360,ROUGE,0,3)+T(270,328,'chaîne de',11.5)+T(270,342,'montagnes',11.5),'Divergence : deux plaques s’écartent à une dorsale. Subduction : une plaque océanique plonge sous une autre. Collision : deux continents se heurtent et forment une chaîne de montagnes');
  const convec=svg(198,fond(198)+r(10,50,320,118,'#F2B98C',S)+r(10,40,232,16,OC,S)+p('M242 40H256L310 116H288L244 56H242Z',OC,S)+p('M252 40H330V56H264Z',CO,S)+p('M36 168Q46 110 44 42H54Q54 110 66 168Z','#E0603A','opacity=".75"')
    +fleche(50,128,50,72,ROUGE,0,3)+fleche(78,74,212,74,ROUGE,0,3)+fleche(244,88,262,136,BLEU,0,3)+fleche(224,152,84,152,BLEU,0,3)+T(146,92,'le manteau, solide,',11.5)+T(146,107,'se déforme lentement',11.5)+T(146,122,'(convection)',11.5)+fleche(100,28,180,28,N,0,3)+T(140,20,'la plaque avance',11.5)+T(50,32,'dorsale',11)+T(286,32,'subduction',11)+T(74,140,'chaud',11,ROUGE,'start')+T(246,146,'froid',11,BLEU,'end')+T(170,188,'quelques centimètres par an',12),'Le manteau chaud monte, se déplace sous la plaque, puis redescend avec la plaque qui plonge dans la zone de subduction');

  // ── Séismes ──
  const foyer=svg(262,fond(262)+p('M20 86L200 86L320 46L140 46Z','#CFE0B8',S)+p('M20 86H200V226H20Z','#C9AE7C',S)+p('M200 86L320 46V186L200 226Z','#B08F5E',S)+[46,28,13].map((a,i)=>E(150,69,a*1.1,a*.34,'none',`stroke="${['#C98A00','#D06A1E',ROUGE][i]}" stroke-width="2"`)).join('')
    +[18,34,52].map(q=>O(150,166,q,'none',`stroke="${BLEU}" stroke-width="1.6" stroke-dasharray="4 3"`)).join('')+L('M122 226L186 92',N,2.4)+O(150,166,6,ROUGE,S)+L('M150 160V80',ROUGE,1.8,TR)+p('M150 60L154 68L162 66L157 73L150 78L143 73L138 66L146 68Z',ROUGE)
    +num(1,132,172)+num(2,150,38)+num(3,100,140)+num(4,118,206)+num(5,204,69)+T(170,250,'l’épicentre est à la verticale du foyer',11.5),'Bloc de sol coupé : le foyer en profondeur sur une faille, l’épicentre juste au-dessus en surface, ondes sismiques et courbes de même intensité');
  const petits=(x,y)=>Array.from({length:30},(_,i)=>r(x+(i%6)*19,y+Math.floor(i/6)*19,16,16,'#F2B45C','stroke="#7A4300" stroke-width="1"')).join('');
  const magnitude=svg(262,r(0,0,340,152,'#FFF6E6')+r(0,158,340,104,'#EAF2FA')+T(170,18,'MAGNITUDE : énergie au foyer, une valeur',11.8,BRUN)+r(60,76,16,16,'#F2B45C','stroke="#7A4300"')+T(68,116,'magnitude 5',11.5)+T(68,131,'1 carré',11)+petits(196,28)+fleche(96,84,178,84,N,0,2.6)+T(137,74,'+1 : × 30',12,ROUGE)+T(252,140,'magnitude 6 : 30 carrés',11.5)
    +T(170,176,'INTENSITÉ : effets, varie selon le lieu',11.8,BLEU)+[[60,'IX','fort'],[170,'VI','moyen'],[280,'III','faible']].map(([x,a,b],i)=>r(x-18,194,36,24,['#E07A6C','#F2C98B','#FBEFC8'][i],S)+T(x,211,a,13)+T(x,234,b+['s dégâts','',''][i],11)).join('')+L('M60 242H280',N,1.5)+O(60,242,4,ROUGE)+T(66,256,'épicentre',11,ROUGE)+T(262,256,'on s’éloigne',11)+fleche(180,242,290,242,N,0,1.8),'Quand la magnitude augmente de 1, l’énergie est environ 30 fois plus grande. L’intensité diminue quand on s’éloigne de l’épicentre');
  const maison=(x,y)=>r(x,y-14,16,14,'#EBD9B4',S)+p(`M${x-3} ${y-14}L${x+8} ${y-24}L${x+19} ${y-14}Z`,'#9A5A48',S);
  const imm=(x,y,h)=>r(x,y-h,16,h,'#C7D2E2',S)+Array.from({length:Math.floor(h/10)},(_,i)=>r(x+3,y-h+4+i*10,4,4,BLEU)+r(x+9,y-h+4+i*10,4,4,BLEU)).join('');
  const ville=(x,y)=>imm(x,y,44)+imm(x+20,y,32)+maison(x+42,y)+imm(x+64,y,38);
  const zig=(x,y,n)=>L(`M${x} ${y}`+Array.from({length:14},(_,i)=>`l7 ${(i%2?1:-1)*(i===0||i===13?n/2:n)}`).join(''),ROUGE,2);
  const risque=svg(224,fond(224)+[0,1,2].map(i=>{const x=i*114,y=100,s=[['séisme fort','dans un désert'],['séisme fort','dans une ville'],['séisme faible','dans une ville']][i];return r(x,0,112,166,['#FBF2DC','#FBEFEA','#EEF6EC'][i])+T(x+56,18,s[0],11.5)+T(x+56,32,s[1],11.5)+r(x+6,y,100,8,'#B9956A')+(i?ville(x+14,y):p(`M${x+10} ${y}Q${x+34} ${y-20} ${x+58} ${y}ZM${x+48} ${y}Q${x+76} ${y-14} ${x+100} ${y}Z`,'#E8CF94',S))+zig(x+8,126+(i===2?2:5),i===2?4:13)+T(x+56,156,['peu de risque','risque élevé','peu de risque'][i],12,[VERT,ROUGE,VERT][i]);}).join('')
    +T(170,188,'risque = aléa combiné aux enjeux',12.5)+T(170,207,'aléa : le séisme   ·   enjeux : populations, bâtiments',11,GRIS),'Séisme fort dans un désert : peu de risque. Séisme fort dans une ville : risque élevé. Séisme faible dans une ville : peu de risque');

  // ── Volcans ──
  const coupe=svg(262,r(0,0,340,262,'#E7F0F8')+p('M152 62Q120 52 126 34Q132 16 154 22Q166 4 186 18Q208 12 212 32Q216 52 186 62Z','#A9A7AE',S)+r(0,160,340,102,'#B9956A')+p('M30 160L146 62L158 72H180L192 62L310 160Z','#8C7B6C',S)+L('M62 160L158 80M100 160L160 96M278 160L180 80M238 160L178 96','#6B5C4E',1.4)+E(170,222,74,26,'#E0512F',S)+p('M162 200V72H176V200Z','#E0512F',S)+p('M176 70L192 62L246 107L232 104Z','#F08A24',S)
    +[[150,40],[190,44],[172,36]].map(([x,y])=>O(x,y,3,'#4A4650')).join('')+O(126,76,4,'#4A4650')+O(222,72,4,'#4A4650')+[[168,190],[171,170],[167,150],[172,128],[167,108]].map(([x,y],i)=>O(x,y,1.6+i*.35,'#fff')).join('')+num(1,170,224)+num(2,150,140)+num(3,148,84)+num(4,256,96)+num(5,232,34)+T(290,188,'en profondeur :',11)+T(290,202,'magma',12.5,'#6A160B'),'Coupe d’un volcan : réservoir magmatique, cheminée, cratère, coulée de lave, cendres et gaz');
  const erupt=svg(252,r(0,0,340,123,'#EAF2FA')+r(0,129,340,123,'#F6ECE6')+T(12,20,'EFFUSIVE',13,BLEU,'start')+T(12,36,'lave fluide',11.5,N,'start')+p('M10 112L160 76H180L330 112Z','#6D6259',S)+p('M168 76L236 92L300 112H270L220 96L160 77Z','#F08A24',S)+p('M163 76Q160 56 170 42Q180 56 177 76Z','#E0512F',S)+[[154,58],[150,68],[186,58],[190,68],[161,46],[179,46]].map(([x,y])=>O(x,y,2.4,'#E0512F')).join('')+T(256,40,'coulées et fontaines',11.5)+T(256,55,'pentes douces',11.5,BLEU)
    +T(12,149,'EXPLOSIVE',13,ROUGE,'start')+T(12,165,'lave visqueuse,',11.5,N,'start')+T(12,179,'riche en gaz',11.5,N,'start')+p('M166 194Q150 176 160 164Q140 156 154 142Q166 130 180 138Q202 132 204 150Q214 162 194 170Q196 184 184 194Z','#8A8790',S)+p('M100 242L164 190H186L250 242Z','#6D6259',S)+p('M186 190L196 184L210 192Q222 192 224 202Q240 202 244 214Q262 216 262 228Q274 234 266 242H250Z','#A9A7AE',S)+T(276,176,'panache de cendres',10.8)+T(290,212,'nuée ardente',11,ROUGE)+T(50,212,'pentes fortes',11.5,ROUGE),'Éruption effusive : lave fluide, coulées, volcan large aux pentes douces. Éruption explosive : lave visqueuse, panache, nuée ardente, volcan pentu');
  const pt=(lon,lat,f)=>{const [x,y]=xy(lon,lat);return f?O(x,y,4,'#2C5F93','stroke="#fff" stroke-width="1"'):p(`M${x} ${y-5}l4.8 8.5h-9.6Z`,ROUGE,'stroke="#fff" stroke-width="1"');};
  const carte=(()=>{const l=(lon,lat,s,dx,dy,a)=>{const [x,y]=xy(lon,lat);return T(x+dx,y+dy,s,10,N,a);};
    return monde({},L('M'+[[-72,-45],[-76,-25],[-82,-5],[-88,10],[-106,18],[-124,40],[-132,54],[-152,57],[-172,51]].map(a=>xy(...a).join(' ')).join('L')+'M'+[[179.5,51],[160,51],[143,38],[130,28],[127,10],[150,-7],[168,-18],[178.5,-38]].map(a=>xy(...a).join(' ')).join('L'),'#E0712A',4,'opacity=".7" stroke-linejoin="round"')+pt(-122,46)+pt(-61,15)+pt(14,41)+pt(-19,64,1)+pt(-155,19,1)+pt(55.5,-21,1)
      +l(-122,46,'Mont Saint Helens',7,1,'start')+l(-61,15,'Montagne Pelée',7,2,'start')+l(14,41,'Vésuve',7,5,'start')+l(-19,64,'Islande',0,-7,'middle')+l(-155,19,'Hawaï',0,14,'middle')+l(55.5,-21,'La Réunion',0,15,'middle'),'Carte du monde : ceinture de feu autour du Pacifique, volcans explosifs et effusifs cités dans le cours');})();

  return {
    reproduction:[
      {id:'svt-4e-deux-reproductions',titre:'Un parent ou deux parents ?',avant:'Deux façons de se reproduire',svg:deux},
      {id:'svt-4e-pollinisation',titre:'De la fleur au fruit',avant:'La fécondation',svg:fleur,legende:['Étamine : elle porte les grains de pollen.','Pollinisation : le vent ou les insectes transportent le pollen vers le pistil (au centre de la fleur).','Ovule, dans le pistil : c’est là qu’a lieu la fécondation.','Fruit : la fleur s’est transformée.','Graine.'],note:'La flèche rouge montre le trajet du pollen.'},
      {id:'svt-4e-diversite',titre:'Pourquoi les enfants sont-ils tous différents ?',avant:'Reproduction sexuée et diversité',svg:divers,note:'Chaque symbole représente la moitié d’information génétique apportée par un gamète. En réalité, les gamètes possibles sont bien plus nombreux.'}],
    puberte:[
      {id:'svt-4e-appareil-masculin',titre:'Le trajet des spermatozoïdes',avant:'L\'appareil reproducteur masculin',svg:masc},
      {id:'svt-4e-appareil-feminin',titre:'Le rôle de chaque organe',avant:'L\'appareil reproducteur féminin',svg:fem},
      {id:'svt-4e-hormones',titre:'Du cerveau aux transformations du corps',avant:'Le rôle des hormones',svg:horm}],
    procreation:[
      {id:'svt-4e-cycle',titre:'Un cycle de 28 jours',avant:'Le cycle menstruel',svg:cycle,note:'Hauteur rose : épaisseur de l’endomètre. La durée du cycle varie, souvent de 21 à 35 jours.'},
      {id:'svt-4e-naissance',titre:'De la fécondation à la naissance',avant:'De la fécondation à la naissance',svg:naiss},
      {id:'svt-4e-contraception',titre:'Éviter une grossesse, se protéger des IST',avant:'Maîtriser la procréation',svg:contra}],
    nerveux:[
      {id:'svt-4e-trajet-message',titre:'Attraper un ballon : le trajet du message',avant:'Le trajet du message nerveux',svg:trajet},
      {id:'svt-4e-reflexe',titre:'Le réflexe : la main se retire',avant:'Le réflexe',svg:reflexe},
      {id:'svt-4e-neurone-synapse',titre:'Le neurone et la synapse',avant:'Les neurones',svg:neurone,legende:['Corps cellulaire, avec le noyau.','Dendrites : prolongements courts.','Axone : long prolongement.','Neurotransmetteur libéré dans l’espace entre les deux neurones.']}],
    hygiene:[
      {id:'svt-4e-drogue-synapse',titre:'Une drogue agit sur la synapse',avant:'Les substances psychoactives',svg:drogue,note:'Une drogue peut aussi augmenter l’effet du neurotransmetteur.'},
      {id:'svt-4e-sommeil',titre:'Le sommeil d’un adolescent sur 24 heures',avant:'Le sommeil',svg:sommeil},
      {id:'svt-4e-decibels',titre:'À partir de quel niveau le bruit est-il dangereux ?',avant:'Le bruit',svg:bruit}],
    plaques:[
      {id:'svt-4e-interieur-terre',titre:'L’intérieur de la Terre',avant:'L\'intérieur de la Terre',svg:interieur,note:'L’épaisseur de la croûte est exagérée pour rester visible.'},
      {id:'svt-4e-trois-mouvements',titre:'S’écarter, plonger, se heurter',avant:'Trois types de mouvements',svg:mouv,note:'Coupes simplifiées, pas à l’échelle.'},
      {id:'svt-4e-convection',titre:'Ce qui entraîne les plaques',avant:'Le moteur des plaques',svg:convec,note:'Schéma simplifié. Flèche rouge : manteau plus chaud. Flèche bleue : manteau moins chaud.'}],
    seismes:[
      {id:'svt-4e-foyer-epicentre',titre:'Foyer et épicentre',avant:'Qu\'est-ce qu\'un séisme ?',svg:foyer,legende:['Foyer : la rupture commence ici, en profondeur.','Épicentre, en surface.','Ondes sismiques : elles partent dans toutes les directions.','Faille.','Isoséiste : elle relie les lieux de même intensité.']},
      {id:'svt-4e-magnitude-intensite',titre:'Magnitude ou intensité ?',avant:'Mesurer un séisme',svg:magnitude,note:'Les valeurs d’intensité (IX, VI, III) sont un exemple.'},
      {id:'svt-4e-risque',titre:'L’aléa et les enjeux font le risque',avant:'Risque sismique et prévention',svg:risque}],
    volcans:[
      {id:'svt-4e-coupe-volcan',titre:'Un volcan en coupe',avant:'Le fonctionnement d\'un volcan',svg:coupe,legende:['Réservoir magmatique.','Cheminée : le magma remonte et les gaz s’échappent.','Cratère.','Coulée de lave.','Cendres et gaz.']},
      {id:'svt-4e-eruptions',titre:'Deux grands types d’éruptions',avant:'Deux grands types d\'éruptions',svg:erupt},
      {id:'svt-4e-carte-volcans',titre:'Les volcans cités dans le cours',avant:'Où sont les volcans ?',svg:carte,note:'Triangle rouge : éruption explosive. Point bleu : éruption effusive. Trait orange : ceinture de feu du Pacifique (tracé simplifié).'}]
  };
})();
