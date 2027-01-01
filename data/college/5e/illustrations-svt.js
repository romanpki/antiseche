// Illustrations du cours de SVT de 5e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['svt-5e']=(function(){
  const {arbre,emoji}=ILLU;
  const {svg,r,p,num,S,fleche}=ILLU;
  const N='#2B2B3A',ROUGE='#B3261E',VERT='#2F6B34',BLEU='#2C5F93',BRUN='#7A4300',VIOLET='#553C88',EAU='#BFE0F2',GRIS='#5F5C69';
  const T=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const L=(d,c='#4A4036',e=1.5,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" ${o}/>`;
  const O=(x,y,q,f,o='')=>`<circle cx="${+(+x).toFixed(1)}" cy="${+(+y).toFixed(1)}" r="${q}" fill="${f}" ${o}/>`;
  const G=(x,y,k,c,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${c}</g>`;
  const fond=(h,c='#F6F8FC')=>r(0,0,340,h,c);
  const boite=(x,y,w,h,f,c,o='')=>r(x,y,w,h,f,`stroke="${c}" stroke-width="2" rx="7" ${o}`);
  const TR='stroke-dasharray="5 4"';
  const SR='#C8372D',SB='#3F6FB5',TUBE='#CDE7F5';
  const E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const o2=(x,y)=>O(x,y,9,'#fff',`stroke="${ROUGE}" stroke-width="1.6"`)+T(x,y+4,'O₂',10,ROUGE);
  const co2=(x,y)=>r(x-13,y-8,26,16,'#fff',`stroke="${N}" stroke-width="1.6" rx="3"`)+T(x,y+4,'CO₂',10);
  // Poumons vus de face, centrés en (0,0).
  const lobe='M-7 -24Q-26 -44 -40 -6Q-52 32 -42 42Q-22 40 -7 28Z';
  const poumons=()=>p(lobe,'#F0B2A8',S)+`<g transform="scale(-1 1)">${p(lobe,'#F0B2A8',S)}</g>`+L('M0 -62V-28L-16 -12L-26 4M-16 -12L-30 -10M-26 4L-32 20M-26 4L-20 18M0 -28L16 -12L26 4M16 -12L30 -10M26 4L32 20M26 4L20 18','#2C5F93',5,'stroke-linecap="round" stroke-linejoin="round"')+L('M0 -62V-28L-16 -12L-26 4M-16 -12L-30 -10M-26 4L-32 20M-26 4L-20 18M0 -28L16 -12L26 4M16 -12L30 -10M26 4L32 20M26 4L20 18',TUBE,2.6,'stroke-linecap="round" stroke-linejoin="round"');

  // ── Respirer selon son milieu ──
  const cel=(i,ti,mi)=>{const x=i%2?172:2,y=i>1?136:2;return r(x,y,166,130,mi==='aérien'?'#F3F6EA':mi==='aquatique'?'#DDF0F8':'#F3E9DC','rx="8" stroke="#C5CBDA"')+T(x+83,y+18,ti,12.5,BLEU)+T(x+83,y+122,'milieu '+mi,11,GRIS);};
  const organes=svg(268,cel(0,'poumons','aérien')+G(85,76,.72,poumons())+fleche(70,28,70,48,ROUGE,0,2)+fleche(100,48,100,28,N,0,2)
    +cel(1,'branchies','aquatique')+p('M196 70Q236 34 286 64L312 46V94L286 76Q236 106 196 70Z','#8FB3C8',S)+O(214,64,3,N)+p('M232 52Q246 70 232 88Q224 70 232 52Z','#D9434A',S)+[58,65,72,79].map(y=>L(`M230 ${y}h7`,'#fff',1.2)).join('')+fleche(178,70,198,70,BLEU,0,2.5)+fleche(240,86,262,104,BLEU,0,2.5)+T(300,112,'ouïes',10.5,BLEU)+T(192,90,'bouche',10.5,BLEU)
    +cel(2,'trachées','aérien')+E(85,202,52,17,'#B7C77A',S)+O(28,198,11,'#9AAE5E',S)+O(24,195,2.4,N)+L('M22 188L10 176M28 187L24 172',N,1.5)+[50,66,82,98,114].map(x=>L(`M${x} 215V203M${x} 207l-5 -7M${x} 207l5 -8`,'#2C5F93',1.8)+O(x,215,2.8,N)).join('')+L('M44 196H124','#2C5F93',1.8)+L('M56 218L44 234M84 219L78 236M108 216L110 236',N,2)+fleche(97,240,97,221,ROUGE,0,2)+T(141,234,'stigmates',10.5)
    +cel(3,'peau','humide')+L('M192 212Q214 176 240 204T300 196','#7A4A3A',19,'stroke-linecap="round"')+L('M192 212Q214 176 240 204T300 196','#D9908A',16,'stroke-linecap="round"')+fleche(214,166,214,182,ROUGE,0,2)+fleche(268,232,268,216,ROUGE,0,2)+fleche(284,186,292,168,N,0,2)+fleche(206,210,212,230,N,0,2)+T(310,226,'ver de',10.5)+T(310,238,'terre',10.5),'Poumons d’un mammifère, branchies d’un poisson, trachées d’un insecte, peau d’un ver de terre');
  const dioxy=svg(190,r(0,0,166,150,'#F3F6EA')+r(170,0,170,150,'#CFE7F4')+T(83,20,'dans l’air',13,VERT)+T(255,20,'dans l’eau',13,BLEU)+Array.from({length:30},(_,i)=>O(23+(i%6)*24,42+Math.floor(i/6)*23,6,ROUGE)).join('')+O(255,88,6,ROUGE)+T(83,170,'30 points',12)+T(255,170,'1 point',12)+T(170,186,'même volume d’air et d’eau',11,GRIS),'À volume égal, 30 points de dioxygène dans l’air pour 1 point dans l’eau');
  const bocal=(x,v)=>r(x-56,40,112,104,'#fff','stroke="#4A5A6A" stroke-width="2.4" rx="8"')+r(x-50,32,100,11,'#7A5230',S)+L(`M${x-56} 104H${x+56}`,GRIS,1.5,'stroke-dasharray="3 3"')
    +r(x-26,112,52,26,v?'#E3E3DC':'#D8EEF6','stroke="#4A5A6A" stroke-width="1.8"')+(v?[[-18,120],[-8,128],[2,119],[12,130],[20,121],[-14,133],[5,134]].map(([a,b])=>O(x+a,b,2,'#A7A79B')).join(''):'');
  const chaux=svg(222,fond(222)+T(84,20,'AVEC des êtres vivants',12,VERT)+T(256,20,'TÉMOIN (sans)',12,GRIS)+bocal(84,1)+bocal(256,0)+[[52,92],[74,96],[98,92],[116,97]].map(([x,y])=>p(`M${x-9} ${y+6}Q${x-10} ${y-8} ${x+2} ${y-8}Q${x+10} ${y-6} ${x+8} ${y+6}Z`,'#C89A5A',S)+L(`M${x-10} ${y+7}H${x+15}l3 -7`,'#7A5230',3,'stroke-linecap="round"')).join('')+co2(62,62)+co2(108,66)
    +T(84,164,'eau de chaux',11)+T(84,180,'TROUBLE',13,ROUGE)+T(256,164,'eau de chaux',11)+T(256,180,'LIMPIDE',13,BLEU)+T(170,208,'Les êtres vivants ont rejeté du CO₂.',12,VERT),'Dans le bocal avec des escargots, l’eau de chaux se trouble. Dans le bocal témoin sans être vivant, elle reste limpide');

  // ── Respiration humaine ──
  const v1='M128 58Q156 48 168 58Q174 64 174 80V160',v2='M133 76Q156 74 172 84';
  const appareil=svg(296,fond(296)+p('M198 112V92Q218 74 212 44Q204 12 168 12Q134 14 132 40L120 58L131 63L129 72L133 79Q131 92 148 94L152 112Q92 122 70 152V284H278V152Q256 122 198 112Z','#F7DCC8',S)
    +G(174,206,1.15,poumons())+L(v1+v2,'#2C5F93',12)+L(v1+v2,TUBE,9)+r(167,102,14,14,'#F2CF8A',S)+[126,134,142].map(y=>L(`M170 ${y}h8`,'#2C5F93',1.4)).join('')+p('M92 276Q174 236 258 276L258 282Q174 246 92 282Z','#B5483F',S)
    +L('M212 222L268 206',N,1.2)+O(300,200,28,'#fff',`stroke="${N}" stroke-width="2"`)+L('M300 174V190',BLEU,5)+[[290,196],[310,196],[284,209],[300,208],[316,209]].map(([a,b])=>O(a,b,8,'#F0B2A8','stroke="#B5483F" stroke-width="1.3"')).join('')
    +L('M178 78L238 62M180 109L238 98M178 132L238 134M158 192L84 178M142 220L84 220',N,1.2)
    +num(1,104,62)+num(2,248,62)+num(3,248,98)+num(4,248,134)+num(5,76,178)+num(6,76,220)+num(7,324,166)+num(8,246,262),'Appareil respiratoire : nez, pharynx, larynx, trachée, bronches, bronchioles, alvéoles et diaphragme');
  const thorax=(x,k,d)=>p(`M${x-52*k} 74Q${x-58*k} 120 ${x-54*k} 158H${x+54*k}Q${x+58*k} 120 ${x+52*k} 74Q${x} 50 ${x-52*k} 74Z`,'#FBEADD',S)+(d?`<g transform="translate(${x} 108) scale(1.14 1.08)">${poumons()}</g>`:`<g transform="translate(${x} 104) scale(.86 .76)">${poumons()}</g>`)
    +[86,102,118,134].map(y=>L(`M${x-54*k} ${y}q7 -6 13 -2M${x+54*k} ${y}q-7 -6 -13 -2`,'#A38B5F',4,'stroke-linecap="round"')).join('');
  const mouv=svg(236,r(0,0,166,236,'#EEF5EE')+r(170,0,170,236,'#FBF1EA')+T(83,18,'INSPIRATION',13,VERT)+T(255,18,'EXPIRATION',13,ROUGE)
    +thorax(83,1.05,1)+L('M28 162Q83 156 138 162','#B5483F',6)+fleche(83,168,83,186,ROUGE,0,3)+fleche(104,26,104,48,BLEU,0,3)+T(114,40,'air',11,BLEU,'start')+fleche(24,92,10,78,ROUGE,0,2.5)+fleche(142,92,156,78,ROUGE,0,2.5)
    +thorax(255,.9,0)+L('M207 160Q255 122 303 160','#B5483F',6)+fleche(255,182,255,164,ROUGE,0,3)+fleche(276,50,276,28,BLEU,0,3)+T(286,42,'air',11,BLEU,'start')+fleche(194,78,204,94,ROUGE,0,2.5)+fleche(316,78,306,94,ROUGE,0,2.5)
    +T(83,202,'le diaphragme s’abaisse,',11)+T(83,216,'les côtes se soulèvent :',11)+T(83,230,'l’air entre',11.5,VERT)+T(255,202,'le diaphragme remonte,',11)+T(255,216,'les côtes s’abaissent :',11)+T(255,230,'l’air sort',11.5,ROUGE),'À l’inspiration le diaphragme s’abaisse, les côtes se soulèvent et l’air entre ; à l’expiration c’est l’inverse');
  const C1='M14 120Q40 206 170 206Q300 206 326 120';
  const alveole=svg(250,fond(250)+r(150,0,40,40,TUBE)+O(170,92,76,TUBE,`stroke="#B5483F" stroke-width="3"`)+r(151.5,8,37,20,TUBE)+L('M150 0V19M190 0V19','#B5483F',3)+L(C1,'#4A4036',36)+`<path d="M14 120Q40 206 170 206" fill="none" stroke="${SB}" stroke-width="32"/><path d="M170 206Q300 206 326 120" fill="none" stroke="${SR}" stroke-width="32"/>`
    +T(170,66,'air de l’alvéole',12.5,BLEU)+T(170,211,'capillaire sanguin',11.5,'#fff')+co2(112,112)+fleche(104,182,110,124,N,0,3)+o2(222,112)+fleche(226,124,234,180,ROUGE,0,3)
    +fleche(38,160,62,188,'#fff',-3,3)+fleche(278,188,302,160,'#fff',-3,3)+T(8,100,'sang pauvre',11,SB,'start')+T(8,113,'en O₂',11,SB,'start')+T(332,100,'sang riche',11,SR,'end')+T(332,113,'en O₂',11,SR,'end')+T(170,242,'paroi très fine : environ 0,001 mm',11.5,VERT),'Dans l’alvéole, le dioxyde de carbone passe du sang vers l’air et le dioxygène passe de l’air vers le sang');

  // ── Circulation ──
  const gr=(x,y,a=0)=>G(x,y,1,E(0,0,11,8,SR,'stroke="#8C1F18" stroke-width="1.2"')+E(0,0,5,3,'#E0685F'),a);
  const sang=svg(150,fond(150)+r(0,24,340,102,'#B5483F')+r(0,32,340,86,'#F7E3A6')+[[30,54,10],[62,92,-20],[92,50,30],[118,100,0],[150,66,15],[186,98,-25],[266,52,10],[300,92,-10],[238,104,20]].map(a=>gr(...a)).join('')+O(216,64,17,'#F2F2FA','stroke="#553C88" stroke-width="1.6"')+p('M206 60Q212 50 220 58Q230 58 226 68Q220 78 212 72Q204 70 206 60Z','#8D78C4')+[[86,78],[140,40],[172,46],[252,80],[318,62],[38,106]].map(([x,y])=>p(`M${x-4} ${y}l3 -4l5 2l1 4l-5 2Z`,'#E0A21B','stroke="#7A4300" stroke-width="1"')).join('')
    +L('M118 100V134M216 48V16M172 46V16M284 74V134',N,1.2)+num(1,118,138)+num(2,216,12)+num(3,172,12)+num(4,284,138),'Dans un vaisseau : globules rouges, globule blanc, plaquettes, plasma');
  const coeur=svg(262,fond(262)
    +r(104,30,18,60,SB,S)+r(141,26,16,120,SB,S)+r(182,20,18,126,SR,S)
    +p('M160 84Q120 62 92 92Q68 132 106 184Q146 232 196 240Q250 214 264 150Q270 84 222 72Q186 68 160 84Z','#D98C7E',S)+r(141,70,16,90,SB)+r(182,70,18,90,SR)+r(104,70,18,30,SB)+p('M242 88H312V104H242Z',SR,S)
    +E(114,112,23,20,SB,S)+p('M98 146H157V196Q108 184 98 146Z',SB,S)+E(226,104,23,20,SR,S)+p('M182 146H244Q242 196 198 214Q184 196 182 146Z',SR,S)+r(141,140,16,20,SB)+r(182,140,18,20,SR)
    +r(108,128,12,22,SB)+r(218,122,12,28,SR)+L('M106 132l7 8M122 132l-7 8M216 130l7 8M232 130l-7 8','#fff',2)
    +fleche(113,34,113,66,'#fff',0,2.5)+fleche(149,66,149,32,'#fff',0,2.5)+fleche(191,60,191,26,'#fff',0,2.5)+fleche(308,96,274,96,'#fff',0,2.5)
    +T(60,50,'veines caves',11,SB)+T(150,15,'artère pulm.',11,SB)+T(224,36,'aorte',11.5,SR)+T(292,78,'veines pulm.',11,SR)
    +num(1,114,112)+num(2,128,172)+num(3,226,104)+num(4,214,176)+L('M168 100V224','#8C4A3E',3)
    +T(52,228,'cœur DROIT',12.5,SB)+T(290,228,'cœur GAUCHE',12.5,SR)+T(52,244,'sang pauvre en O₂',10.5,SB)+T(284,244,'sang riche en O₂',10.5,SR),'Le cœur vu de face : à gauche du dessin le cœur droit avec son oreillette et son ventricule, à droite le cœur gauche');
  const V=(d,c)=>L(d,c,9,'stroke-linejoin="round"');
  const double=svg(312,r(0,0,340,104,'#EEF5FB')+r(0,104,340,104,'#F6F8FC')+r(0,208,340,104,'#FBF3EA')
    +V('M110 282H72V134H112',SB)+L('M112 182H92V34H110','#F6F8FC',15)+V('M112 182H92V34H110',SB)+V('M230 34H248V134H228',SR)+V('M228 182H268V282H230',SR)
    +boite(110,16,120,40,'#F7D5CD',N)+T(170,41,'poumons',13.5)+boite(110,262,120,40,'#F4E3C2',N)+T(170,287,'organes',13.5)
    +r(112,114,56,36,'#A9C2E6',S)+r(112,156,56,48,'#A9C2E6',S)+r(172,114,56,36,'#F0A9A2',S)+r(172,156,56,48,'#F0A9A2',S)+[140,200].map(x=>fleche(x,144,x,166,N,0,2.5)).join('')
    +T(140,130,'oreillette',10.5)+T(200,130,'oreillette',10.5)+T(140,184,'ventricule',10.5)+T(200,184,'ventricule',10.5)+T(140,198,'droit',10.5)+T(200,198,'gauche',10.5)
    +fleche(92,100,92,62,'#fff',0,3)+fleche(248,62,248,100,'#fff',0,3)+fleche(268,214,268,252,'#fff',0,3)+fleche(72,252,72,214,'#fff',0,3)
    +T(82,72,'artère',11,SB,'end')+T(82,85,'pulmonaire',11,SB,'end')+T(258,72,'veines',11,SR,'start')+T(258,85,'pulmonaires',11,SR,'start')+T(62,228,'veines',11,SB,'end')+T(62,241,'caves',11,SB,'end')+T(278,234,'aorte',12,SR,'start')
    +T(170,80,'petite circulation',12,BLEU)+T(170,238,'grande circulation',12,BRUN),'Petite circulation : cœur droit, artère pulmonaire, poumons, veines pulmonaires, cœur gauche. Grande circulation : cœur gauche, aorte, organes, veines caves, cœur droit');

  // ── Effort ──
  const ex=m=>44+m*14,ey=f=>196-f;
  const axes=(h,ly,lx)=>L(`M44 24V${h}H334`,N,2)+T(44,16,ly,11,N,'start')+T(334,h+30,lx,11,N,'end');
  const fc=svg(226,fond(226)+r(ex(5),26,ex(15)-ex(5),150,'#FBE3DC')+[50,70,100,150].map(v=>L(`M44 ${ey(v)}H328`,'#D5D9E3',1)+T(38,ey(v)+4,v,11,N,'end')).join('')+axes(176,'fréquence cardiaque (battements/min)','temps (min)')+[0,5,10,15,20].map(m=>L(`M${ex(m)} 173v6`,N,1.5)+T(ex(m),191,m,11)).join('')
    +L(`M${ex(0)} ${ey(70)}H${ex(5)}C${ex(6)} ${ey(125)} ${ex(7)} ${ey(150)} ${ex(9)} ${ey(150)}H${ex(15)}C${ex(16)} ${ey(95)} ${ex(18)} ${ey(72)} ${ex(20)} ${ey(70)}`,ROUGE,3.5)
    +T(ex(2.5),116,'repos : 70',11,VERT)+T(ex(10),88,'effort : 150',12,ROUGE)+T(ex(17.8)+10,62,'récupération',11,BLEU)+T(ex(17.8)+10,75,'5 min',11,BLEU),'Fréquence cardiaque : 70 battements par minute au repos, 150 pendant l’effort, puis retour à 70 en 5 minutes');
  const pourquoi=svg(226,fond(226)+boite(8,20,104,52,'#F7D5CD',N)+T(60,42,'poumons',12.5)+T(60,59,'on respire plus',10.5,GRIS)+boite(228,20,104,52,'#F0A9A2',N)+T(280,42,'cœur',12.5)+T(280,59,'il bat plus vite',10.5,GRIS)+boite(90,142,160,58,'#F4D2B8',N)+T(170,163,'cellules du muscle',12.5)+T(170,179,'dioxygène + glucose',11)+T(170,193,'→ énergie',12,VERT)
    +fleche(116,40,224,40,ROUGE,0,3.5)+T(170,31,'dioxygène',11.5,ROUGE)+fleche(290,76,256,162,ROUGE,14,3.5)+T(252,104,'dioxygène',11.5,ROUGE,'end')+T(252,118,'et glucose',11.5,ROUGE,'end')+fleche(86,172,50,76,SB,14,3.5)+T(84,104,'dioxyde',11.5,SB,'start')+T(84,118,'de carbone',11.5,SB,'start')
    +T(170,218,'tout est transporté par le sang',11.5,GRIS),'Pendant l’effort, le sang apporte plus de dioxygène et de glucose aux cellules du muscle et rapporte plus de dioxyde de carbone aux poumons');
  const vo2=svg(200,fond(200)+L('M44 24V160H334',N,2)+T(44,16,'dioxygène consommé',11,N,'start')+T(334,178,'intensité de l’effort',11,N,'end')+T(44,178,'repos',11)
    +L('M44 146L176 88Q186 84 200 84H326',BLEU,3.5)+L('M44 146L232 46Q242 41 256 41H326',VERT,3.5,'stroke-dasharray="9 4"')+T(284,34,'VO₂ max',12,VERT)+T(222,62,'personne entraînée',11,VERT,'start')+T(278,78,'VO₂ max',12,BLEU)+T(210,102,'personne non entraînée',11,BLEU,'start')+T(190,194,'après le maximum, la consommation n’augmente plus',10.5,GRIS),'La consommation de dioxygène augmente avec l’effort puis atteint un maximum, plus élevé chez la personne entraînée');

  // ── Puberté ──
  const horm=svg(268,fond(268)+boite(100,8,140,40,'#E6DFF3',VIOLET)+T(170,25,'cerveau',12.5,VIOLET)+T(170,40,'(hypophyse)',11,VIOLET)+fleche(140,52,92,92,VIOLET,0,3)+fleche(200,52,248,92,VIOLET,0,3)+T(170,70,'hormones,',11)+T(170,84,'par le sang',11)
    +boite(12,96,150,34,'#FBEBD6',BRUN)+T(87,118,'ovaires',13)+boite(178,96,150,34,'#DDEBF7',BLEU)+T(253,118,'testicules',13)
    +fleche(87,134,87,156,N,0,2.5)+fleche(253,134,253,156,N,0,2.5)+T(87,172,'un ovule environ',11)+T(87,186,'tous les 28 jours',11)+T(253,172,'spermatozoïdes,',11)+T(253,186,'en continu',11)+T(87,206,'œstrogènes et',11,VIOLET)+T(87,220,'progestérone (hormones)',11,VIOLET)+T(253,206,'testostérone',11,VIOLET)+T(253,220,'(hormone)',11,VIOLET)+L('M170 142V226','#C5CBDA',1)
    +r(12,234,316,26,'#E3EFE1','rx="6"')+T(170,251,'le corps se transforme et devient capable de se reproduire',10.5,VERT),'Le cerveau envoie des hormones par le sang aux ovaires et aux testicules, qui produisent cellules reproductrices et hormones');
  const jx=j=>20+(j-1)*10.7;
  const regles=svg(196,fond(196)+[1,29].map(j=>L(`M${jx(j)} 26V150`,GRIS,1.2,TR)).join('')+p(`M${jx(1)} 70L${jx(6)} 128Q${jx(12)} 84 ${jx(20)} 72T${jx(29)} 70V140H${jx(1)}Z`,'#F0B9AE',S)+r(jx(1),140,jx(6)-jx(1),12,SR)+r(jx(6),140,jx(29)-jx(6),12,'#E8E3DA')+r(jx(1),140,jx(29)-jx(1),12,'none',S)
    +T(jx(3.5),166,'règles',11.5,SR)+T(jx(18),120,'la paroi de l’utérus s’épaissit',11.5,BRUN)+T(jx(1),18,'jour 1',11,N,'start')+T(jx(29),18,'nouveau cycle',11,N,'end')+fleche(jx(15),40,jx(1),40,N,0,2)+fleche(jx(15),40,jx(29),40,N,0,2)+T(jx(15),34,'28 jours en moyenne',11.5)+T(170,188,'pas de fécondation : la paroi se détruit, un cycle recommence',10.5,GRIS),'La paroi de l’utérus se détruit pendant les règles puis s’épaissit jusqu’à la fin du cycle de 28 jours en moyenne');
  const bo=(x,y,w,a,f,c,b='')=>boite(x-w/2,y,w,b?40:28,f,c)+T(x,y+(b?17:19),a,12)+(b?T(x,y+32,b,10.5,GRIS):'');
  const appareils=svg(262,r(0,0,166,262,'#FBF4EA')+r(170,0,170,262,'#EEF4FA')+T(83,18,'chez la femme',12.5,BRUN)+T(255,18,'chez l’homme',12.5,BLEU)
    +L('M83 60V204',N,2)+bo(83,34,146,'2 ovaires','#fff',BRUN,'libèrent les ovules')+bo(83,94,146,'2 trompes','#fff',BRUN)+bo(83,142,146,'utérus','#fff',BRUN,'accueille l’embryon')+bo(83,204,146,'vagin','#fff',BRUN)
    +fleche(255,76,255,92,N,0,2.2)+fleche(255,122,255,138,N,0,2.2)+fleche(255,180,255,196,N,0,2.2)+bo(255,34,152,'2 testicules','#fff',BLEU,'font les spermatozoïdes')+bo(255,94,152,'2 spermiductes','#fff',BLEU)+bo(255,140,152,'prostate, vésicules','#fff',BLEU,'liquide du sperme')+bo(255,198,152,'urètre et pénis','#fff',BLEU)
    +T(83,252,'organes reliés entre eux',10.5,GRIS)+T(255,252,'trajet des spermatozoïdes',10.5,GRIS),'Organes reproducteurs de la femme : ovaires, trompes, utérus, vagin. De l’homme : testicules, spermiductes, prostate et vésicules séminales, urètre, pénis');

  // ── Érosion ──
  const caillou=(x,y,q,f='#8F8677')=>p(`M${x-q} ${y}L${x-q*.5} ${y-q}L${x+q*.6} ${y-q*.9}L${x+q} ${y}L${x+q*.4} ${y+q*.8}L${x-q*.6} ${y+q*.8}Z`,f,S);
  const profil=svg(228,r(0,0,340,228,'#EAF3FA')+p('M0 62L30 24L58 52L92 96Q130 124 220 134L250 152H340V200H0Z','#B8A98C',S)+p('M30 24L16 41L28 38L36 46L46 40Z','#fff')+p('M232 140H340V172Q290 176 250 156Z','#7DB8DB')+p('M250 156Q290 176 340 172V182Q290 184 246 160Z','#D9BE82',S)
    +L('M56 52L92 94Q130 121 222 133L240 143','#3E8FC4',5)+caillou(64,54,7)+caillou(78,74,6)+caillou(50,40,5)+O(118,112,5,'#8F8677',S)+O(140,119,4.5,'#8F8677',S)+O(166,125,3.5,'#8F8677',S)+[186,196,206].map(x=>O(x,128.5,2,'#8A6A3A')).join('')
    +fleche(104,88,168,110,BLEU,0,3)+num(1,92,46)+num(2,146,86)+num(3,286,130)
    +T(170,216,'du plus gros au plus fin',12)+fleche(250,212,310,212,N,0,2.5),'De la montagne à la mer : érosion des roches, transport par la rivière, dépôt des sédiments dans la mer');
  const taille=svg(118,fond(118)+caillou(38,46,24)+O(108,54,15,'#9A9082',S)+[[160,48],[172,56],[162,62],[178,46]].map(([x,y])=>O(x,y,5.5,'#A8977A',S)).join('')+Array.from({length:18},(_,i)=>O(222+(i%6)*6+(i>5&&i<12?3:0),50+Math.floor(i/6)*6,2,'#C49A4A')).join('')+r(284,54,42,10,'#A9713F','rx="3"')+[[38,'blocs'],[108,'galets'],[170,'graviers'],[238,'sables'],[305,'argiles']].map(([x,s])=>T(x,86,s,11.5)).join('')+fleche(40,102,300,102,N,0,2)+T(24,106,'gros',10.5)+T(318,106,'fin',10.5),'Sédiments du plus gros au plus fin : blocs, galets, graviers, sables, argiles');
  const roc=(x,k)=>p(`M${x-46} 42H${x-(k===2?14:7)}L${x} 92L${x+(k===2?14:7)} 42H${x+46}V128H${x-46}Z`,'#B0A796',S)+p(`M${x-(k===2?13:6)} 46L${x} 92L${x+(k===2?13:6)} 46Z`,k===2?'#EAF6FD':'#5BA3D0',k===2?'stroke="#2C5F93" stroke-width="1.3"':'');
  const gel=svg(190,fond(190)+roc(56,1)+T(56,26,'eau',12,BLEU)+roc(170,2)+T(170,26,'glace',12,BLEU)+fleche(160,60,146,60,ROUGE,0,2.5)+fleche(180,60,194,60,ROUGE,0,2.5)
    +p('M238 42H274L278 92L270 128H238Z','#B0A796',S)+p('M298 46L334 54L326 128L288 124L290 92Z','#B0A796',S)+caillou(282,136,5,'#B0A796')
    +num(1,18,26)+num(2,132,26)+num(3,246,26)+fleche(106,86,120,86,N,0,2)+fleche(220,86,234,86,N,0,2)+T(56,152,'l’eau entre dans',11)+T(56,166,'la fissure',11)+T(170,152,'elle gèle et prend',11)+T(170,166,'plus de place',11)+T(284,158,'la roche',11)+T(284,172,'éclate',11),'L’eau entre dans une fissure, gèle et augmente de volume, la roche éclate');
  const ammo=(x,y,k=1,c='#D8B67A')=>G(x,y,k,O(0,0,12,c,S)+L('M12 0Q10 9 0 9Q-8 8 -8 0Q-7 -6 0 -6Q5 -5 5 0Q4 4 0 3M-9 -8l3 3M0 -12v5M9 -8l-4 4M-12 2l4 0M-7 10l3 -4M5 11l-2 -4','#7A4300',1.3));
  const coquille=(x,y)=>p(`M${x-8} ${y+4}Q${x-7} ${y-7} ${x} ${y-7}Q${x+7} ${y-7} ${x+8} ${y+4}Z`,'#F6EFE0',S)+L(`M${x} ${y+4}V${y-6}M${x-4} ${y+4}L${x-3} ${y-4}M${x+4} ${y+4}L${x+3} ${y-4}`,'#7A5230',1);
  const strates=svg(206,fond(206)+r(20,24,190,38,'#D2A877',S)+r(20,62,190,38,'#F2D88A',S)+r(20,100,190,38,'#DCE0DA',S)+r(20,138,190,38,'#A9713F',S)+Array.from({length:22},(_,i)=>O(30+(i%11)*17+(i>10?8:0),74+Math.floor(i/11)*14,1.6,'#8A6A2A')).join('')+[50,110,172].map((x,i)=>coquille(x,120+(i%2)*6)).join('')+[148,156,164].map(y=>L(`M26 ${y}H204`,'#7A4A22',1)).join('')+[[46,40],[84,48],[126,38],[166,46],[194,40]].map(([x,y])=>O(x,y,5,'#8F8677',S)).join('')
    +T(222,47,'galets cimentés',11,N,'start')+T(222,85,'sable → grès',11,N,'start')+T(222,116,'coquilles',11,N,'start')+T(222,129,'→ calcaire',11,N,'start')+T(222,161,'argile → argilite',11,N,'start')+fleche(10,176,10,24,ROUGE,0,3)+T(115,17,'la plus récente',11.5,VERT)+T(115,194,'la plus ancienne',11.5,ROUGE),'Quatre strates horizontales : la plus ancienne en bas, la plus récente en haut');

  // ── Fossiles ──
  const mou=(x,y)=>L(`M${x+11} ${y+2}q10 -3 16 2M${x+11} ${y+6}q9 1 15 7M${x+9} ${y+9}q7 5 10 11`,'#C0607A',3,'stroke-linecap="round"');
  const pan=(i,fd,c,a,b)=>{const x=i%2?172:2,y=i>1?128:2;return r(x,y,166,122,'#fff','stroke="#C5CBDA" rx="8"')+r(x+4,y+4,158,80,fd)+c(x+4,y+4)+num(i+1,x+17,y+17)+T(x+83,y+100,a,11)+T(x+83,y+114,b,11);};
  const fossil=svg(252,pan(0,'#BFE0F2',(x,y)=>r(x,y+62,158,18,'#CDB68A')+ammo(x+76,y+50)+mou(x+76,y+50),'l’animal meurt et','tombe au fond de l’eau')
    +pan(1,'#BFE0F2',(x,y)=>r(x,y+30,158,50,'#CDB68A')+ammo(x+76,y+56)+mou(x+76,y+56)+[50,66,112,138].map(a=>O(x+a,y+20,2,'#8A6A3A')+O(x+a+8,y+12,2,'#8A6A3A')).join(''),'les sédiments le','recouvrent vite')
    +pan(2,'#BFE0F2',(x,y)=>r(x,y+16,158,22,'#DCC99E',S)+r(x,y+38,158,42,'#CDB68A',S)+ammo(x+76,y+58),'les parties molles','disparaissent')
    +pan(3,'#C9B694',(x,y)=>r(x,y,158,24,'#B8A07A',S)+r(x,y+24,158,18,'#A89878',S)+r(x,y+42,158,38,'#9A8D74',S)+ammo(x+76,y+60,1,'#8E9499'),'dans la roche, des minéraux','remplacent la coquille'),'Quatre étapes de la fossilisation d’une ammonite');
  const milieu=svg(160,r(0,0,166,124,'#BFE0F2')+r(0,100,166,24,'#CDB68A')+ammo(50,46,1.1)+mou(51,46)+ammo(118,70,.9)+mou(117,70)+p('M20 100v-14l-8 -8M20 92l8 -8M20 86v-12M140 100v-16M140 92l8 -10M140 90l-8 -8','none','stroke="#D9667A" stroke-width="5" stroke-linecap="round"')
    +r(170,0,170,124,'#E4F0F8')+p('M170 62Q220 30 262 52T340 48V124H170Z','#C9B694',S)+L('M170 86H340M170 104H340','#8F7F60',1.2)+p('M170 62Q220 30 262 52T340 48V54Q300 62 262 58T170 68Z','#7FA860')+arbre(206,40)+arbre(308,44)+ammo(230,96,.8,'#8E9499')+ammo(286,78,.8,'#8E9499')
    +T(83,142,'autrefois : la mer',12,BLEU)+T(255,142,'aujourd’hui : une colline',12,VERT)+T(255,156,'des ammonites dans la roche',10.5,GRIS),'Autrefois des ammonites vivaient dans la mer ; aujourd’hui on trouve leurs fossiles dans les roches d’une colline');
  const mx=m=>20+(4600-m)*300/4600,zx=m=>20+(541-m)*300/541;
  const temps=svg(244,fond(244)+T(170,18,'toute l’histoire de la Terre, à l’échelle',12)+r(20,46,300,22,'#E4DFD2',S)+r(mx(3800),46,mx(3500)-mx(3800),22,'#8CB87A',S)+r(mx(541),46,320-mx(541),22,'#E0A21B',S)+T(20,38,'Terre : 4,6 milliards',10.5,N,'start')+T(mx(3650),84,'premières traces de vie',10.5,VERT,'start')+T(mx(3650),97,'3,8 à 3,5 milliards',10.5,VERT,'start')+T(320,38,'541 millions',10.5,BRUN,'end')
    +p(`M${mx(541).toFixed(1)} 68H320V136H20Z`,'#F5E3B8','opacity=".6"')+r(20,136,zx(252)-20,34,'#8FB3DA',S)+r(zx(252),136,zx(66)-zx(252),34,'#9CC78A',S)+r(zx(66),136,320-zx(66),34,'#F0A742',S)+T((20+zx(252))/2,157,'ère primaire',12)+T((zx(252)+zx(66))/2,157,'secondaire',12)
    +T((20+zx(252))/2,203,'trilobites, premiers poissons',10.5)+T((zx(252)+zx(66))/2-22,222,'dinosaures, ammonites',10)+T(326,200,'tertiaire et',10.5,BRUN,'end')+T(20,185,'541',10.5,N)+T(zx(252),185,'252',10.5)+T(zx(66),185,'66',10.5)+T(318,185,'0',10.5)+T(326,213,'quaternaire',10.5,BRUN,'end')+T(170,240,'dates en millions d’années avant aujourd’hui',10.5,GRIS),'Frise à l’échelle : Terre il y a 4,6 milliards d’années, vie vers 3,8 à 3,5 milliards, puis les ères primaire de 541 à 252, secondaire de 252 à 66 et tertiaire et quaternaire depuis 66 millions d’années');

  // ── Écosystèmes ──
  const heron=(x,y)=>E(x,y,13,7,'#8FA3B8',S)+L(`M${x+10} ${y-3}q10 -6 3 -13q-4 -6 3 -9`,'#8FA3B8',4)+p(`M${x+14} ${y-29}l14 4l-13 3Z`,'#E0A21B',S)+O(x+15,y-25,3.6,'#8FA3B8',S)+L(`M${x-2} ${y+7}v15M${x+4} ${y+7}v15`,N,1.6);
  const et=(x,y,a,b,c)=>boite(x-33,y,66,62,'#fff',c)+T(x,y+76,a,11.5)+T(x,y+89,b,10.5,GRIS);
  const reseau=svg(246,fond(246,'#F1F6EC')+et(42,20,'herbe','producteur',VERT)+et(128,20,'criquet','consommateur',BRUN)+et(214,20,'grenouille','consommateur',BRUN)+et(299,20,'héron','consommateur',BRUN)+L('M24 72q4 -20 -2 -32M34 72V34M44 72q2 -20 10 -34M56 72q0 -14 6 -22',VERT,3)+emoji(128,62,'🦗',30)+emoji(214,62,'🐸',30)+heron(294,56)
    +[[81,91],[167,177],[252,262]].map(([a,b])=>fleche(a-4,51,b+2,51,ROUGE,0,3.5)).join('')
    +[42,128,214,299].map(x=>L(`M${x} 114V132`,GRIS,1.5,TR)).join('')+L('M42 132H299',GRIS,1.5,TR)+fleche(200,132,200,158,GRIS,0,2.5)+T(210,149,'matière morte',11,GRIS,'start')
    +boite(112,160,176,44,'#E6D8C4',BRUN)+T(200,178,'décomposeurs',12.5)+T(200,194,'champignons, vers de terre…',10.5,GRIS)+L('M108 182H12V100',BLEU,2.5)+fleche(12,110,12,84,BLEU,0,2.5)+T(62,200,'sels minéraux',11,BLEU)+T(170,232,'flèche rouge : « est mangé par »',12,ROUGE),'Herbe, criquet, grenouille, héron reliés par des flèches « est mangé par ». Les décomposeurs transforment la matière morte en sels minéraux utilisés par l’herbe');
  const niv=(x,h,c)=>r(x-15,132-h,30,h,c,S);
  const sans=svg(196,r(0,0,166,196,'#F1F6EC')+r(170,0,170,196,'#FBF1EA')+T(83,18,'AVANT',13,VERT)+T(255,18,'SANS GRENOUILLES',12.5,ROUGE)+L('M8 132H160M178 132H334',N,1.5)
    +[[28,70,'#8CB87A'],[65,50,'#B99B54'],[102,34,'#5E9A6A'],[139,16,'#8FA3B8']].map(a=>niv(...a)).join('')+[[198,42,'#8CB87A'],[236,84,'#B99B54'],[312,6,'#8FA3B8']].map(a=>niv(...a)).join('')+L('M264 118l16 14M280 118l-16 14',ROUGE,3)
    +fleche(198,62,198,84,ROUGE,0,3)+T(198,56,'moins',11,ROUGE)+T(236,40,'plus',11,ROUGE)+T(312,118,'moins',11,ROUGE)
    +[28,198].map(x=>T(x,148,'herbe',10.5)).join('')+[65,236].map(x=>T(x,162,'criquets',10.5)).join('')+[102,273].map(x=>T(x,148,'grenouilles',10.5)).join('')+[139,312].map(x=>T(x,162,'hérons',10.5)).join('')+T(170,186,'hauteur : quantité, choisie pour l’exemple',10.5,GRIS),'Sans grenouilles, les criquets deviennent plus nombreux, l’herbe diminue et les hérons deviennent moins nombreux');
  const bois=(x,y)=>[[0,0],[22,-8],[44,2],[10,20],[34,22],[56,18]].map(([a,b])=>O(x+a,y+b,11,'#4F8A45','stroke="#2F6B34"')).join('');
  const corridor=svg(268,T(170,14,'milieu coupé par une route',12,ROUGE)+r(0,20,340,98,'#D9E8C4')+r(150,20,40,98,'#7C7F88')+L('M170 24V116','#fff',2.5,'stroke-dasharray="9 7"')+bois(38,58)+bois(246,58)+fleche(112,92,144,92,ROUGE,0,3)+L('M138 80l10 24',ROUGE,3)+T(76,110,'animaux bloqués',11)
    +T(170,140,'corridor : passage à faune et haies',12,VERT)+r(0,146,340,98,'#D9E8C4')+r(150,146,40,98,'#7C7F88')+L('M170 150V242','#fff',2.5,'stroke-dasharray="9 7"')+p('M132 176Q170 186 208 176V216Q170 206 132 216Z','#A9CC86',S)+bois(38,184)+bois(246,184)+[112,122,132].map((x,i)=>O(x,i%2?178:180,5,'#4F8A45','stroke="#2F6B34"')).join('')+[210,220,230].map((x,i)=>O(x,i%2?178:180,5,'#4F8A45','stroke="#2F6B34"')).join('')+fleche(170,196,118,196,BLEU,0,3.5)+fleche(170,196,226,196,BLEU,0,3.5)+T(170,262,'les animaux circulent d’un bois à l’autre',11.5,BLEU),'En haut, une route sépare deux bois et bloque les animaux. En bas, un passage à faune et des haies relient les deux bois');

  return {
    'respiration-milieux':[
      {id:'svt-5e-dioxygene',titre:'Beaucoup moins de dioxygène dans l’eau',avant:'Respirer, c\'est quoi ?',svg:dioxy,note:'Chaque point rouge représente la même quantité de dioxygène.'},
      {id:'svt-5e-organes',titre:'Quatre organes pour respirer',avant:'Les organes respiratoires',svg:organes,note:'Flèches : pour la peau et les poumons, le dioxygène entre (rouge) et le dioxyde de carbone sort (noir). Chez le poisson, l’eau entre par la bouche, passe sur les branchies et ressort par les ouïes (bleu). Chez l’insecte, l’air entre par les stigmates.'},
      {id:'svt-5e-eau-chaux',titre:'L’expérience de l’eau de chaux et son témoin',avant:'Mettre en évidence la respiration',svg:chaux}],
    'respiration-humaine':[
      {id:'svt-5e-appareil-respiratoire',titre:'L’appareil respiratoire',avant:'Le trajet de l\'air',svg:appareil,legende:['Nez (l’air peut aussi entrer par la bouche)','Pharynx','Larynx','Trachée','Bronche','Bronchioles','Alvéoles pulmonaires (très agrandies)','Diaphragme']},
      {id:'svt-5e-inspiration',titre:'Inspirer et expirer',avant:'Les mouvements respiratoires',svg:mouv},
      {id:'svt-5e-alveole',titre:'Les échanges gazeux dans une alvéole',avant:'Les échanges au niveau des alvéoles',svg:alveole,note:'Le bleu et le rouge sont des couleurs de schéma : le sang pauvre en dioxygène est en réalité rouge sombre.'}],
    circulation:[
      {id:'svt-5e-sang',titre:'Ce que contient le sang',avant:'Le sang',svg:sang,legende:['Globule rouge : il transporte le dioxygène.','Globule blanc : il défend contre les microbes.','Plaquette : elle sert à la coagulation.','Plasma : le liquide, qui transporte nutriments, dioxyde de carbone et déchets.']},
      {id:'svt-5e-coeur',titre:'Le cœur vu de face',avant:'Le cœur, une double pompe',svg:coeur,legende:['Oreillette droite','Ventricule droit','Oreillette gauche','Ventricule gauche'],note:'Les traits blancs entre oreillette et ventricule sont les valvules : le sang passe dans un seul sens. Pulm. : pulmonaire.'},
      {id:'svt-5e-double-circulation',titre:'La double circulation',avant:'Une double circulation',svg:double,note:'Bleu : sang pauvre en dioxygène. Rouge : sang riche en dioxygène. Suis les flèches : le circuit est fermé.'}],
    effort:[
      {id:'svt-5e-pourquoi-effort',titre:'Apporter plus vite aux muscles ce qu’il leur faut',avant:'Pourquoi ?',svg:pourquoi,note:'Schéma simplifié : le glucose vient de la digestion, et le sang repasse par le cœur avant d’aller aux poumons.'},
      {id:'svt-5e-vo2max',titre:'La limite : le VO₂ max',avant:'Les limites de l\'effort',svg:vo2},
      {id:'svt-5e-frequence-cardiaque',titre:'Lire la courbe de fréquence cardiaque',avant:'Lire un graphique',svg:fc}],
    puberte:[
      {id:'svt-5e-hormones',titre:'Le cerveau déclenche la puberté',avant:'Le rôle des hormones',svg:horm},
      {id:'svt-5e-appareils-reproducteurs',titre:'Les organes des appareils reproducteurs',avant:'Les appareils reproducteurs',svg:appareils},
      {id:'svt-5e-cycle',titre:'La paroi de l’utérus au cours d’un cycle',avant:'Les règles',svg:regles,note:'La durée varie d’une personne à l’autre. Les règles durent de 3 à 7 jours (5 jours sur ce dessin).'}],
    'erosion-sedimentation':[
      {id:'svt-5e-montagne-mer',titre:'De la montagne à la mer',avant:'Les paysages se modifient',svg:profil,legende:['Érosion : la roche est cassée en morceaux.','Transport : la rivière emporte les débris, qui s’arrondissent.','Sédimentation : le courant ralentit, les sédiments se déposent.']},
      {id:'svt-5e-gel',titre:'Le gel fait éclater la roche',avant:'1. L\'érosion',svg:gel},
      {id:'svt-5e-sediments',titre:'Les sédiments, du plus gros au plus fin',avant:'2. Le transport',svg:taille,note:'Quand le courant ralentit, les plus gros se déposent en premier, les plus fins en dernier.'},
      {id:'svt-5e-strates',titre:'Lire des strates',avant:'Lire des strates',svg:strates,note:'La flèche rouge va de la couche la plus ancienne à la plus récente. Les galets cimentés forment un conglomérat.'}],
    fossiles:[
      {id:'svt-5e-fossilisation',titre:'Comment une ammonite devient un fossile',avant:'Comment se forme un fossile ?',svg:fossil},
      {id:'svt-5e-ancien-milieu',titre:'Un fossile raconte un ancien milieu',avant:'Ce que nous apprennent les fossiles',svg:milieu},
      {id:'svt-5e-temps-geologiques',titre:'L’histoire de la Terre à l’échelle',avant:'Les grandes étapes de l\'histoire de la Terre',svg:temps}],
    ecosystemes:[
      {id:'svt-5e-chaine-alimentaire',titre:'Une chaîne alimentaire et les décomposeurs',avant:'Les relations entre êtres vivants',svg:reseau},
      {id:'svt-5e-corridor',titre:'Relier les milieux : le corridor écologique',avant:'Protéger la biodiversité',svg:corridor},
      {id:'svt-5e-sans-grenouilles',titre:'Et si les grenouilles disparaissaient ?',avant:'Exercice type',svg:sans}]
  };
})();
