// Illustrations des cours d'histoire CM2 : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['histoire']=(function(){
  const {svg,r,p,t,num,S,arbre,maison,eglise,sillons,fleche,etiq,emoji,perso,cases,etapes,monde,zone,france}=ILLU;

  // ── Outils locaux ──
  const cles=l=>`<div class="illu-cles">${l.map(([c,s])=>`<span><i style="background:${c}"></i>${s}</span>`).join('')}</div>`;
  const ligne=(d,c='#4A4036',e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" ${o}/>`;
  const rond=(x,y,d,c,o='')=>`<circle cx="${x}" cy="${y}" r="${d}" fill="${c}" ${o}/>`;
  const tx=(x,y,s,f=12,c='#2B2B3A',o='')=>t(x,y,s,`style="font-size:${f}px;fill:${c}${o}"`);
  const drapeau=(x,y,l=24,h=15)=>r(x,y,l/3,h,'#2B4C9B')+r(x+l/3,y,l/3,h,'#fff')+r(x+2*l/3,y,l/3,h,'#C8312B')+r(x,y,l,h,'none','stroke="#4A4036"');
  const mat=(x,y,h,l=24,e=15)=>ligne(`M${x} ${y}V${y-h}`,'#6B4A2B',2)+drapeau(x+1,y-h,l,e);
  const fen=(x,y,w=9,h=12,c='#6A9CC4')=>r(x,y,w,h,c,S);
  const bulletin=(x,y)=>r(x,y,9,7,'#fff','stroke="#2B2B3A" stroke-width="1"')+ligne(`M${x+2} ${y+3.5}l2 2l3.500 -4`,'#2F7D3A',1.5);
  const pion=(x,y,c)=>rond(x,y-11,3.8,c)+p(`M${x-5.500} ${y}Q${x-5} ${y-7} ${x} ${y-7}T${x+5.500} ${y}Z`,c);
  const fumee=(x,y,c='#77757D')=>p(`M${x-3} ${y}Q${x-10} ${y-10} ${x+3} ${y-15}Q${x+4} ${y-27} ${x+20} ${y-23}Q${x+34} ${y-30} ${x+38} ${y-20}Q${x+26} ${y-12} ${x+14} ${y-13}Q${x+4} ${y-9} ${x+4} ${y}Z`,c,'opacity=".75"');
  const loco=(x,y)=>r(x,y-25,20,21,'#8C2F39',S)+r(x+4,y-21,10,8,'#CFE6F4',S)+r(x-3,y-29,26,4,'#3A3A40')+r(x+20,y-19,30,15,'#3F4A55',S)+r(x+38,y-30,7,11,'#3A3A40')+r(x+27,y-23,6,4,'#D9A441')+[[x+9,6],[x+27,5],[x+42,5]].map(([a,d])=>rond(a,y-d,d,'#C9C4BA','stroke="#2B2B3A" stroke-width="2"')).join('')+p(`M${x+50} ${y-8}L${x+57} ${y}H${x+50}Z`,'#3A3A40');
  const rails=(x1,x2,y)=>ligne(`M${x1} ${y+1}H${x2}`,'#555',2)+ligne(`M${x1} ${y+4}H${x2}`,'#8B5E3C',3,'stroke-dasharray="3 6"');
  const mairie=(x,y)=>r(x,y-44,84,44,'#EFE6D2',S)+p(`M${x-4} ${y-44}L${x+42} ${y-66}L${x+88} ${y-44}Z`,'#7C8796',S)+p(`M${x+34} ${y}v-18a8 8 0 0 1 16 0v18Z`,'#6B4A2B',S)+[8,62].map(d=>fen(x+d,y-26,12,16)).join('');
  const point=(pos,lo,la,dx,dy,n,c='#B3261E')=>{const [a,b]=pos(lo,la);return ligne(`M${a} ${b}L${a+dx} ${b+dy}`,'#B3261E',1.5)+rond(a,b,3.8,c,'stroke="#fff"')+num(n,a+dx,b+dy);};
  const poly=(pos,l)=>'M'+l.map(q=>pos(...q).join(' ')).join('L');

  // ── 1. Méthode ──
  const durees=svg(176,r(0,0,340,176,'#FBFAFF')
    +tx(170,16,'1 millénaire = 1 000 ans = 10 siècles',13)+[...Array(10)].map((_,i)=>r(15+i*31,24,31,24,i==9?'#F3CE73':'#DDE6F5',S)).join('')
    +p('M294 50H325V50L325 82H15Z','#F3CE73','opacity=".3"')
    +tx(150,76,'1 siècle = 100 ans = 10 décennies',13)+[...Array(10)].map((_,i)=>r(15+i*31,84,31,24,i==9?'#8FC08A':'#F3CE73',S)).join('')
    +p('M294 110H325V142H15Z','#8FC08A','opacity=".3"')
    +tx(150,136,'1 décennie = 10 ans',13)+[...Array(10)].map((_,i)=>r(15+i*31,144,31,24,'#8FC08A',S)+tx(30.5+i*31,160,'1 an',10)).join(''),
    'Un millénaire contient dix siècles, un siècle contient dix décennies, une décennie contient dix ans');
  const X=a=>20+(a-1800)*1.36;
  const siecles=svg(132,r(0,0,340,132,'#FBFAFF')
    +r(X(1800),50,136,32,'#9CC3E6',S)+r(X(1900),50,136,32,'#F3CE73',S)+r(X(2000),50,28,32,'#8FC08A',S)+p('M320 50L336 66L320 82Z','#8FC08A',S)
    +tx(88,70,'XIXe siècle',13)+tx(224,70,'XXe siècle',13)+tx(307,70,'XXIe',11)
    +[[1892,-4],[1914,4]].map(([a,d])=>ligne(`M${X(a)} 82V94`,'#B3261E',2)+tx(X(a)+d*3,108,a,13,'#B3261E')).join('')
    +[1900,2000].map(a=>ligne(`M${X(a)-1.5} 36V50`,'#3F6FA8',2)+tx(X(a),30,a,13,'#3F6FA8')).join('')
    +tx(156,14,'dernière année',10.5,'#3F6FA8')+tx(290,14,'dernière année',10.5,'#3F6FA8')
    +tx(110,125,'18 + 1 = 19',12)+tx(212,125,'19 + 1 = 20',12),
    'Frise des XIXe et XXe siècles avec les années 1892, 1900, 1914 et 2000');
  const casque=(x,y,c='#5E7A94')=>p(`M${x-10} ${y}Q${x-9} ${y-12} ${x} ${y-12}T${x+10} ${y}Z`,c,S)+r(x-12,y-1,24,3,c,S);
  const sources=svg(186,r(0,0,340,186,'#F4EFE4')
    +r(14,10,140,166,'#F7E3A8',S)+rond(84,68,25,'#E8BE98',S)+rond(76,66,2.2,'#2B2B3A')+rond(92,66,2.2,'#2B2B3A')+ligne('M73 76Q84 87 95 76','#8C2F39',2.5)
    +p('M58 58Q60 30 84 30T110 58Z','#5E7A94',S)+r(52,56,64,6,'#5E7A94',S)+p('M44 120Q50 92 84 92T124 120Z','#7C97B5',S)
    +tx(84,138,'Tout va bien,',13,'#8C2F39')+tx(84,154,'aidez-nous à gagner !',12,'#8C2F39')+tx(84,170,'1916',11)
    +`<g transform="rotate(4 258 90)">${r(190,22,136,138,'#FFFDF5',S)}${tx(258,48,'Ma chère famille,',12)}${[['Il fait froid.',72],['Nous vivons',92],['dans la boue.',108],['J’ai peur.',130]].map(([s,y])=>tx(258,y,s,12,'#33406B',';font-style:italic')).join('')}${ligne('M206 144H290','#33406B',1.5)}</g>`
    +num(1,24,22)+num(2,312,22),'Une affiche avec un soldat souriant, et une lettre de soldat triste');

  // ── 2. Régimes ──
  const regimes3=svg(146,[[6,'#FFF1C9','Monarchie','un roi'],[118,'#EADFF3','Empire','un empereur'],[230,'#DDEBF8','République','des élus']].map(([x,c,a,b])=>r(x,4,104,138,c,'rx="9"')+tx(x+52,22,a,13)+tx(x+52,136,b,12)).join('')
    +perso(42,112,'#3E4F8A','couronne')+perso(82,118,'#6E7FB0','','#E8BE98','#8A6A3A')+fleche(40,48,84,64,'#8A6A12',-10)+tx(60,38,'héritier',11,'#8A6A12')
    +perso(170,116,'#8C2F39','')+p('M152 78Q154 62 170 61T188 78Q170 71 152 78Z','#2B2B3A',S)+rond(170,68,2.5,'#C8312B')
    +[[246,'#4C6A92','chapeau'],[282,'#6E8B5A','bonnet'],[318,'#8C6B3F','']].map(([x,c,h])=>perso(x,118,c,h)+bulletin(x-5,56)).join(''),
    'Trois régimes : un roi et son héritier, un empereur, des citoyens qui votent');
  const A=a=>8+(a-1789)*3.7, cM='#F0CB62',cE='#C9A3DB',cR='#8DB9E3';
  const friseRegimes=svg(126,r(0,0,340,126,'#FBFAFF')
    +[[1789,1792,cM],[1792,1804,cR],[1804,1815,cE],[1815,1848,cM],[1848,1852,cR],[1852,1870,cE]].map(([a,b,c])=>r(A(a),46,A(b)-A(a),34,c,S)).join('')+p(`M${A(1870)} 46H322L336 63L322 80H${A(1870)}Z`,cR,S)
    +[[1789,18,16],[1792,36,26],[1804,18,0],[1815,18,0],[1848,18,-6],[1852,34,10],[1870,18,0]].map(([a,y,d])=>ligne(`M${A(a)} ${y+3}V46`,'#B3261E',1.5)+tx(A(a)+(a==1789?9:a==1852?6:a==1792?4:0),y,a,12,'#B3261E')).join('')
    +[[41,'R'],[84,'E'],[165,'M'],[274,'E'],[319,'R']].map(([x,s])=>tx(x,68,s,15)).join('')
    +[[1,13.5],[2,41],[3,84],[4,165],[5,233.5],[6,274],[7,319]].map(([n,x])=>ligne(`M${x} 80V98`,'#8B8376',1)+num(n,x,104)).join(''),
    'Frise à l’échelle des régimes politiques de 1789 à 1870')+cles([[cM,'M : monarchie'],[cR,'R : république'],[cE,'E : empire']]);

  // ── 3. Centenaire ──
  const B=a=>30+(a-1792)*2.8;
  const cent=svg(118,r(0,0,340,118,'#FBFAFF')+r(B(1792),54,B(1804)-B(1792),18,cR,S)+r(B(1804),54,B(1848)-B(1804),18,'#E4E1DA',S)+r(B(1848),54,B(1852)-B(1848),18,cR,S)+r(B(1852),54,B(1870)-B(1852),18,'#E4E1DA',S)+r(B(1870),54,B(1892)-B(1870),18,cR,S)
    +[[1792,'naissance'],[1870,'retour'],[1892,'fête']].map(([a,s])=>ligne(`M${B(a)} 48V78`,'#B3261E',2.5)+tx(B(a),91,a,13,'#B3261E')+(a==1870?'':tx(B(a)+(a==1792?0:-4),105,s,11))).join('')
    +fleche(B(1792),46,B(1892),46,'#3F6FA8',-14)+etiq(170,20,'100 ans : le centenaire',146,'#DDEBF8')+tx(279,67,'22 ans',12),
    'De 1792 à 1892 : cent ans ; de 1870 à 1892 : vingt-deux ans')+cles([['#8DB9E3','République'],['#E4E1DA','roi ou empereur']]);
  const fete=svg(222,r(0,0,340,222,'#DDEFFA')+r(0,160,340,62,'#E8DCC2')
    +r(70,70,200,92,'#F3EAD6',S)+p('M62 70L170 26L278 70Z','#7C8796',S)+tx(170,62,'MAIRIE',11,'#fff')
    +r(80,76,180,18,'#E4D9BE',S)+tx(170,89,'Liberté · Égalité · Fraternité',11.5)
    +[88,122,206,238].map(x=>fen(x,106,14,24)).join('')
    +p('M150 162v-38a20 20 0 0 1 40 0v38Z','#CFC2A0',S)+r(160,146,20,16,'#B9B3A7',S)+p('M156 146Q158 133 170 133T184 146Z','#fff',S)+rond(170,125,8,'#fff',S)+p('M161 123Q160 110 171 111Q182 108 180 117Q177 115 179 123Q170 117 161 123Z','#C5352B',S)
    +mat(78,62,46)+mat(262,62,46)+ligne('M0 104Q34 124 70 100M270 100Q306 124 340 104','#6B4A2B',1.5)+[[8,107],[26,111],[46,109],[286,109],[304,113],[324,109]].map(([x,y])=>p(`M${x-5} ${y-1}H${x+5}L${x} ${y+10}Z`,x%4?'#C8312B':'#2B4C9B',S)).join('')
    +r(284,136,42,44,'#FFFDF5',S)+tx(305,153,'14',16,'#B3261E')+tx(305,168,'JUILLET',10)
    +perso(34,206,'#4C6A92','chapeau')+perso(62,210,'#B3563B','coiffe')+perso(92,206,'#6E8B5A','chapeau')+emoji(48,154,'🎵',15)+emoji(84,152,'🎶',15)
    +perso(214,212,'#8C6B3F','coiffe')+perso(244,208,'#5B7285','chapeau')
    +num(1,110,30)+num(2,24,140)+num(3,324,128)+num(4,196,122)+num(5,278,88),'Une mairie en fête avec cinq symboles numérotés');

  // ── 4. École ──
  const gol=svg(160,[[6,'#FFF1C9','G','ratuite'],[118,'#E4F3DC','O','bligatoire'],[230,'#DDEBF8','L','aïque']].map(([x,c,a,b])=>r(x,4,104,152,c,'rx="9"')+`<text x="${x+52}" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="#2B2B3A"><tspan fill="#B3261E" font-size="18">${a}</tspan>${b}</text>`).join('')
    +[[40,72],[60,66],[76,78]].map(([x,y])=>rond(x,y,12,'#F2C230',S)+ligne(`M${x-4} ${y}h8`,'#8A6A12',2)).join('')+ligne('M30 94L88 46','#B3261E',5)+tx(58,118,'Les familles',11)+tx(58,132,'ne paient plus.',11)+tx(58,149,'1881',12,'#B3261E')
    +perso(146,98,'#4C6A92','','#E8BE98')+perso(194,98,'#B3563B','','#E8BE98','#8A4A22')+p('M186 62q-5 12 0 18M202 62q5 12 0 18','#8A4A22')+tx(170,118,'de 6 à 13 ans,',11)+tx(170,132,'filles et garçons',11)+tx(170,149,'1882',12,'#B3261E')
    +r(252,46,60,42,'#F7F3E6',S)+ligne('M282 46V88','#4A4036',1.5)+ligne('M258 56h18M258 64h18M258 72h18M288 56h18M288 64h18M288 72h18','#8B8376',2)+tx(282,104,'morale et civisme',11)+tx(282,118,'à la place',11)+tx(282,132,'de la religion',11)+tx(282,149,'1882',12,'#B3261E'),
    'L’école de Jules Ferry : gratuite en 1881, obligatoire et laïque en 1882');
  const pupitre=(x,y)=>p(`M${x} ${y}H${x+66}L${x+72} ${y+14}H${x-6}Z`,'#B98A5A',S)+r(x,y+14,5,20,'#7A5230')+r(x+61,y+14,5,20,'#7A5230')+[16,50].map(d=>rond(x+d,y+4,3,'#33406B',S)).join('')+r(x+24,y+5,18,6,'#fff',S);
  const classe=svg(226,r(0,0,340,160,'#F0E6CF')+r(0,160,340,66,'#CDA878')+ligne('M0 160H340','#8B6A42',3)
    +r(96,26,128,72,'#2F4A3E','stroke="#8B5E3C" stroke-width="5"')+`<text x="160" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">Morale</text><text x="160" y="68" text-anchor="middle" font-size="11" font-weight="600" fill="#fff">Il faut respecter</text><text x="160" y="83" text-anchor="middle" font-size="11" font-weight="600" fill="#fff">les autres.</text>`
    +r(12,22,72,72,'#FFFDF5',S)+`<g transform="translate(15 27) scale(.28)">${p(FRANCE,'#F3CE73','stroke="#4A4036" stroke-width="4"')}<path d="M179 48L192 52L204 56L198 86L190 84L186 66L176 58Z" fill="#7B4FA0"/></g>`
    +r(284,90,32,58,'#3F4148',S)+r(290,104,20,18,'#E8862E',S)+r(296,18,9,72,'#3F4148')+r(296,12,44,9,'#3F4148')+r(280,148,40,6,'#3F4148')
    +perso(250,166,'#2B2B3A','')+r(214,120,0,0,'none')+ligne('M237 156L222 104','#8B5E3C',2.5)
    +pupitre(26,176)+pupitre(134,176)+pupitre(242,176)
    +[[42,'#33406B'],[76,'#33406B'],[150,'#33406B'],[184,'#33406B'],[258,'#33406B'],[292,'#33406B']].map(([x,c],i)=>p(`M${x-10} 224Q${x-8} 202 ${x} 202T${x+10} 224Z`,c,S)+rond(x,194,8,['#6B4A2B','#C99A4B','#3A2A20','#8A5A32','#5A3A22','#D9B26A'][i],S)).join('')
    +num(1,224,30)+num(2,84,90)+num(3,327,80)+num(4,206,184)+num(5,42,163)+num(6,256,108),'Une classe de garçons vers 1900 avec six éléments numérotés');

  // ── 5. Libertés ──
  const C=a=>24+(a-1880)*11.4;
  const loisLib=svg(178,r(0,0,340,178,'#FBFAFF')+r(14,82,312,10,'#D9D4E6','rx="5"')+[1880,1885,1890,1895,1900,1905].map(a=>ligne(`M${C(a)} 82V92`,'#8B8376',1)).join('')
    +[[1881,62,'#3F6FA8',62],[1901,62,'#2F7D3A',C(1901)-16]].map(([a,y,c,bx])=>ligne(`M${C(a)} 87L${bx} ${y}`,c,2)+rond(C(a),87,6,c,S)).join('')
    +[[1884,112,'#8A5A12',C(1884)+14],[1905,112,'#B3261E',C(1905)-26]].map(([a,y,c,bx])=>ligne(`M${C(a)} 87L${bx} ${y}`,c,2)+rond(C(a),87,6,c,S)).join('')
    +r(6,4,140,58,'#DDEBF8','rx="8"')+tx(76,20,'1881',13,'#2F5688')+emoji(36,42,'📰',17)+emoji(110,42,'💬',17)+tx(36,58,'presse',10.5)+tx(110,58,'réunion',10.5)
    +r(186,4,140,58,'#E4F3DC','rx="8"')+tx(256,20,'1901',13,'#2F6239')+emoji(256,44,'⚽ 🎭 🤝',18)+tx(256,58,'association',10.5)
    +r(14,112,130,60,'#FBEBCB','rx="8"')+tx(79,128,'1884',13,'#7A4E0E')+perso(54,170,'#4C6A92','','#E8BE98').replace(/^/,'<g transform="translate(20 52) scale(.7)">')+'</g>'+`<g transform="translate(38 52) scale(.7)">${perso(54,170,'#B3563B','chapeau')}</g>`+tx(112,152,'syndicat',11)
    +r(190,112,140,60,'#F8E1E0','rx="8"')+tx(260,128,'1905',13,'#B3261E')+tx(260,146,'l’État est séparé',11.5)+tx(260,161,'des Églises',11.5),
    'Frise de 1881 à 1905 : presse, réunion, syndicats, associations, séparation des Églises et de l’État');
  const cult=(x,y,s)=>r(x-20,y-24,40,24,'#EFE6D2',S)+p(`M${x-24} ${y-24}L${x} ${y-40}L${x+24} ${y-24}Z`,'#9A7A5A',S)+p(`M${x-5} ${y}v-9a5 5 0 0 1 10 0v9Z`,'#6B4A2B')+tx(x,y+13,s,11);
  const etat=(x,y)=>`<g transform="translate(${x} ${y}) scale(.72)">${mairie(0,66)}${mat(42,2,24)}</g>`;
  const loi1905=svg(250,r(0,0,340,122,'#FBEBCB')+r(0,126,340,124,'#E4F3DC')+tx(52,18,'Avant 1905',13,'#7A4E0E')+tx(52,144,'Après 1905',13,'#2F6239')
    +etat(24,44)+tx(54,108,'l’État paie',11.5)+[[168,'prêtres'],[232,'pasteurs'],[296,'rabbins']].map(([x,s])=>cult(x,90,s)+fleche(96,60,x-4,46,'#8A6A12',-10-(x-168)/12,2)).join('')+[[136,38],[190,26],[250,20]].map(([x,y])=>rond(x,y+2,6.5,'#F2C230',S)+ligne(`M${x-2.500} ${y+2}h5`,'#8A6A12',1.5)).join('')
    +etat(24,170)+tx(54,234,'l’État est neutre',11.5)+ligne('M122 136V238','#2F6239',4,'stroke-dasharray="9 5"')+[[168,'prêtres'],[232,'pasteurs'],[296,'rabbins']].map(([x,s])=>cult(x,204,s)).join('')+tx(232,154,'religions libres',12,'#2F6239')+tx(232,238,'l’État ne les paie plus',11.5),
    'Avant 1905, l’État paie les prêtres, les pasteurs et les rabbins ; après 1905, il est neutre et ne les paie plus');

  // ── 6. Vote ──
  const vote=svg(222,r(0,0,340,222,'#FBFAFF')+tx(122,16,'hommes')+tx(262,16,'femmes')+ligne('M192 8V216','#D0CCDC',2)
    +[[1791,6,0,'vote censitaire : seulement les plus riches'],[1848,10,0,'suffrage universel masculin : tous les hommes'],[1945,10,10,'suffrage universel : femmes et hommes']].map(([a,h,f,s],i)=>{const y=i*66+62;return r(4,y-36,332,60,['#F8E1CF','#FFF1C9','#E4F3DC'][i],'rx="8"')+tx(28,y-6,a,14,'#B3261E')
      +[...Array(10)].map((_,k)=>{const x=62+k*13,v=k<h;return pion(x,y,v?'#3F6FA8':'#BDB9C4')+(v?bulletin(x-4.5,y-26):'');}).join('')+[...Array(10)].map((_,k)=>{const x=203+k*13,v=k<f;return pion(x,y,v?'#A8477C':'#BDB9C4')+(v?bulletin(x-4.5,y-26):'');}).join('')+tx(186,y+17,s,11.5);}).join(''),
    'Qui vote en 1791, en 1848 et en 1945 : d’abord une partie des hommes, puis tous les hommes, puis les femmes et les hommes');

  // ── 7. Colonies ──
  const ANC='#8C5BA8',NOU='#E39A3C';
  const colonies=zone([-68,54,112,-30],{'#2B4C9B':['France'],[NOU]:['Algeria','Tunisia','Morocco','Senegal','Mauritania','Mali','Guinea',"Côte d'Ivoire",'Burkina Faso','Benin','Niger','Chad','Central African Rep.','Congo','Gabon','Madagascar','Vietnam','Laos','Cambodia']},
    pos=>rond(...pos(-53.2,4),5,ANC)
      +((a)=>num(1,a[0],a[1]))(pos(2.5,27.5))+point(pos,9.5,34.5,16,-9,2)+point(pos,-6.5,32.5,-20,2,3)+((a)=>num(4,a[0],a[1]))(pos(-3,16))+((a)=>num(5,a[0],a[1]))(pos(17.5,8))+point(pos,46.5,-19,-20,6,6)+point(pos,106,16,-20,8,7)+point(pos,-61.2,15.4,18,-10,8,ANC)+point(pos,55.5,-21.1,18,-8,9,ANC)+(a=>etiq(a[0],a[1],'France',44))(pos(-14,46)),
    'Carte : les principales colonies françaises au début du XXe siècle')+cles([['#2B4C9B','métropole'],[ANC,'avant la Révolution'],[NOU,'depuis 1830']]);
  const echanges=svg(196,r(0,0,340,196,'#CFE6F4')+p('M0 0H112Q128 40 108 86T118 150T100 196H0Z','#E3E8F3')+p('M340 0H232Q214 50 236 96T224 160T238 196H340Z','#F3E2BF')
    +tx(54,20,'Métropole',13)+tx(286,20,'Colonie',13)
    +r(20,64,64,40,'#C98B6B',S)+p('M20 64V50L41 64V50L62 64V50L84 64Z','#9A5A48',S)+r(70,34,8,20,'#7A4A3A',S)+[28,46,64].map(x=>fen(x,76,10,12)).join('')+tx(52,120,'usines',12)
    +sillons(252,46,68,40,'#B9D08A')+[264,284,304].map(x=>rond(x,58,4,'#fff',S)+rond(x+8,74,4,'#fff',S)).join('')+tx(286,104,'champs',12)+tx(286,119,'et mines',12)
    +fleche(236,52,100,52,'#8A5A12',-8,4)+tx(168,32,'matières',11.5,'#6B430C')+tx(168,74,'caoutchouc,',11)+tx(168,88,'coton, arachide',11)
    +fleche(104,134,240,134,'#2F5688',-8,4)+tx(170,116,'produits',11.5,'#2F5688')+tx(170,156,'fabriqués par',11)+tx(170,170,'les usines',11)
    +tx(52,178,'s’enrichit',12,'#2F7D3A')+tx(286,178,'est dominée',12,'#B3261E'),
    'Les matières premières vont de la colonie vers la métropole ; les produits des usines vont de la métropole vers la colonie');
  const D=a=>16+(a-1830)*2.28;
  const finCol=svg(132,r(0,0,340,132,'#FBFAFF')+r(D(1830),54,D(1962)-D(1830),24,'#F3C98F',S)+r(D(1946),54,D(1954)-D(1946),12,'#8C2F39',S)+r(D(1954),66,D(1962)-D(1954),12,'#8C2F39',S)
    +tx(140,71,'Algérie colonisée : 132 ans',12.5)
    +[[1830,0],[1880,0],[1912,0]].map(([a,d])=>ligne(`M${D(a)} 46V54`,'#B3261E',2)+tx(D(a)+d,40,a,12.5,'#B3261E')).join('')
    +ligne(`M${D(1950)} 54V22`,'#8C2F39',1.5)+ligne(`M${D(1958)} 78L${D(1958)-10} 92`,'#8C2F39',1.5)+num(4,D(1950),14)+num(5,D(1958)-12,100)+ligne(`M${D(1960)+3} 54L328 20`,'#2F7D3A',1.5)
    +num(6,328,14)+[[1,1830],[2,1880],[3,1912]].map(([n,a])=>num(n,D(a),18)).join('')+num(7,328,100)+ligne(`M${D(1962)} 78L326 92`,'#2F7D3A',1.5),
    'Frise de 1830 à 1962 : de la conquête de l’Algérie à son indépendance');

  // ── 8. République depuis 1940 ──
  const plaque=(x,w,l,f,c)=>r(x,34,w,66,f,'stroke="#4A4036" stroke-width="2" rx="4"')+l.map((s,i)=>tx(x+w/2,54+i*18,s,13,c)).join('');
  const devises=svg(132,r(0,0,340,132,'#F2F6FA')+plaque(6,96,['Liberté','Égalité','Fraternité'],'#DDEBF8','#1F3E7A')+plaque(122,96,['Travail','Famille','Patrie'],'#D5D2CC','#3A342C')+plaque(238,96,['Liberté','Égalité','Fraternité'],'#DDEBF8','#1F3E7A')
    +tx(54,24,'IIIe République',12)+tx(170,24,'État français',12)+tx(286,24,'République',12)+tx(54,118,'jusqu’en 1940',11.5)+tx(170,118,'1940 à 1944',11.5,'#B3261E')+tx(286,118,'dès 1944',11.5)+fleche(103,66,121,66)+fleche(219,66,237,66,'#2F7D3A'),
    'La devise Liberté, Égalité, Fraternité est remplacée par Travail, Famille, Patrie entre 1940 et 1944, puis rétablie');
  const veRep=svg(206,r(0,0,340,206,'#F8F6EE')
    +r(8,8,138,70,'#DDEBF8','rx="9"')+perso(34,70,'#2B3350','')+tx(96,32,'Président',13)+tx(96,48,'élu pour 5 ans',11.5)
    +r(194,8,138,70,'#FFF1C9','rx="9"')+tx(263,26,'Parlement',13)+r(204,34,56,24,'#fff',S)+tx(232,50,'Assemblée',10)+r(266,34,56,24,'#fff',S)+tx(294,50,'Sénat',10)+tx(263,72,'vote les lois',11.5)
    +r(84,150,172,50,'#E4F3DC','rx="9"')+[100,116,132].map((x,i)=>pion(x,182,['#3F6FA8','#A8477C','#3F7A4A'][i])+bulletin(x-4.5,156)).join('')+tx(200,172,'Les citoyens',13)+tx(200,187,'votent',11.5)
    +fleche(108,148,78,80,'#2F5688')+fleche(222,148,230,80,'#8A6A12')+etiq(56,118,'élisent (1962)',88)+etiq(288,118,'élisent les députés',100)+fleche(168,148,168,112,'#2F7D3A')+r(126,92,84,19,'#fff','stroke="#2F7D3A" stroke-width="1.5" rx="5"')+tx(168,106,'référendum',11.5,'#2F6239'),
    'Les citoyens élisent le président et les députés, et répondent aux référendums ; le Parlement vote les lois');
  const E=a=>10+(a-1792)*1.36;
  const cinq=svg(210,r(0,0,340,210,'#FBFAFF')+[1800,1850,1900,1950,2000].map(a=>ligne(`M${E(a)} 22V204`,'#DAD6E6',1)+tx(E(a),14,a,11,'#6B6780')).join('')
    +[['Ire',1792,1804,'12 ans'],['IIe',1848,1852,'4 ans'],['IIIe',1870,1940,'70 ans'],['IVe',1946,1958,'12 ans'],['Ve',1958,2022,'']].map(([n,a,b,d],i)=>{const y=26+i*36;return (n=='Ve'?p(`M${E(a)} ${y}H${E(b)}L336 ${y+13}L${E(b)} ${y+26}H${E(a)}Z`,'#8DB9E3',S)+tx((E(a)+328)/2,y+17,'en cours',12):r(E(a),y,E(b)-E(a),26,'#8DB9E3',S))+(i<2?tx(E(b)+34,y+12,n+' Rép.',12)+tx(E(b)+34,y+25,`${a}-${b} : ${d}`,10.5).replace('text-anchor="middle"','text-anchor="middle" dx="23"'):(i==2?tx(E(1905),y+17,d,14)+tx(E(1870)-52,y+12,'IIIe Rép.',12)+tx(E(1870)-52,y+25,'1870-1940',10.5):tx(E(a)-52,y+12,n+' Rép.',12)+tx(E(a)-52,y+25,i==3?'1946-1958 : 12 ans':'depuis 1958',10.5)));}).join(''),
    'Durée des cinq Républiques, à l’échelle');

  // ── 9. Démocratie ──
  const venn=svg(178,r(0,0,340,178,'#FBFAFF')+`<ellipse cx="118" cy="92" rx="110" ry="76" fill="#8DB9E3" fill-opacity=".45" stroke="#2F5688" stroke-width="2"/><ellipse cx="222" cy="92" rx="110" ry="76" fill="#F3CE73" fill-opacity=".5" stroke="#8A6A12" stroke-width="2"/>`
    +tx(88,44,'République',13,'#1F3E7A')+tx(252,44,'Démocratie',13,'#6B4E08')+tx(61,80,'pas de roi',11)+tx(279,80,'le peuple choisit',11)
    +tx(61,104,'certaines',11.5)+tx(61,118,'dictatures',11.5)+drapeau(156,78,28,18)+tx(170,114,'France',13)+emoji(279,106,'👑',18)+tx(279,124,'Royaume-Uni',12),
    'La France est à la fois une république et une démocratie ; le Royaume-Uni est une démocratie avec un roi ; certaines républiques sont des dictatures');
  const marches=[[1789,164,'droits de l’homme'],[1848,144,'vote des hommes'],[1881,124,'presse libre'],[1905,104,'laïcité'],['1940',178,'Vichy'],[1944,76,'vote des femmes'],[1974,54,'vote à 18 ans']];
  const escalier=svg(214,r(0,0,340,214,'#F2F6FA')+marches.map(([a,y],i)=>r(6+i*47,y,47,214-y,i==4?'#8B8790':['#DDEBF8','#CFE3F5','#BCD7F0','#A9CBEA','','#96BFE4','#83B3DE'][i],S)+tx(29.5+i*47,y+16,i==4?'1940-44':a,i==4?10.5:13,i==4?'#fff':'#B3261E')).join('')
    +marches.map(([,y],i)=>num(i+1,29.5+i*47,y-14)).join('')+fleche(200,120,212,148,'#B3261E',0,3)+fleche(229,148,239,100,'#2F7D3A',0,3)+tx(60,20,'plus de droits',11.5,'#2F7D3A')+fleche(12,30,12,6,'#2F7D3A'),
    'Un escalier : les droits montent de 1789 à 1974, avec une chute entre 1940 et 1944');
  const impots=svg(168,r(0,0,340,168,'#F8F6EE')+[26,50,74].map((x,i)=>perso(x,90,['#4C6A92','#B3563B','#6E8B5A'][i],['','coiffe','chapeau'][i])).join('')+tx(50,110,'citoyens',12)
    +fleche(88,68,128,68,'#8A6A12',0,3)+rond(106,54,7,'#F2C230',S)+ligne('M103 54h6','#8A6A12',1.5)+r(132,44,56,54,'#DDEBF8',S)+tx(160,38,'impôts',13)+rond(150,84,8,'#F2C230',S)+rond(168,86,8,'#F2C230',S)+rond(160,72,8,'#F2C230',S)
    +[['🏫','écoles',22],['🏥','hôpitaux',60],['🛣️','routes',98],['🚓','police',136]].map(([e,s,y])=>fleche(190,71,236,y,'#2F7D3A',0,2)+emoji(254,y+8,e,21)+tx(302,y+5,s,12)).join('')+tx(106,146,'Chacun paie, tous en profitent.',11.5),
    'Les impôts des citoyens paient les écoles, les hôpitaux, les routes et la police');

  // ── 10. Énergies ──
  const vapeur=svg(208,r(0,0,340,208,'#F4F1EA')+r(0,190,340,18,'#CDBFA3')
    +r(14,126,116,64,'#9A5A48',S)+r(28,138,88,44,'#3A2A20',S)+[40,58,76,94].map(x=>p(`M${x-9} 176Q${x-12} 158 ${x} 144Q${x+12} 160 ${x+9} 176Z`,'#F08A24')+p(`M${x-4} 176Q${x-5} 166 ${x} 158Q${x+6} 168 ${x+4} 176Z`,'#FFD94D')).join('')+[36,50,64,78,92,106].map(x=>rond(x,177,5.5,'#1E1C22')).join('')
    +r(14,58,116,68,'#C7CDD6',S)+r(18,92,108,31,'#5FA3D0')+[34,62,98].map((x,i)=>rond(x,106+i%2*6,3,'#fff','opacity=".8"')+rond(x+8,100,2,'#fff','opacity=".8"')).join('')+[[30,78],[58,72],[74,84],[104,76]].map(([x,y])=>rond(x,y,6,'#fff','opacity=".8"')).join('')
    +ligne('M100 60V34H166V86','#4A4036',14)+ligne('M100 60V34H166V86','#EFF2F6',10)+fleche(116,34,154,34,'#B3261E',0,2)
    +r(154,82,82,44,'#C7CDD6',S)+r(158,86,38,36,'#EFF2F6')+r(196,84,11,40,'#5A4A3C',S)+r(207,101,46,6,'#5A4A3C',S)+fleche(168,112,192,112,'#B3261E',0,2.5)
    +rond(288,122,42,'none','stroke="#6B4A2B" stroke-width="9"')+ligne('M288 82V162M248 122H328M260 94L316 150M316 94L260 150','#6B4A2B',3)+rond(288,122,8,'#4A4036')+ligne('M252 104L288 104','#3A342C',6)+rond(252,104,4,'#D9A441',S)+rond(288,104,4,'#D9A441',S)+p('M276 190L288 126L300 190Z','#8B8376',S)
    +fleche(262,70,312,70,'#2F7D3A',-7,3)
    +num(1,72,192)+num(2,144,110)+num(3,72,44)+num(4,201,70)+num(5,328,168),'Machine à vapeur avec cinq étapes numérotées');
  const energies=svg(196,[[4,'#E4F3DC','Avant 1800'],[116,'#DEDCE0','XIXe siècle'],[228,'#FFF1C9','XXe siècle']].map(([x,c,a])=>r(x,4,108,188,c,'rx="9"')+tx(x+54,22,a,13,'#B3261E')).join('')
    +p('M36 104L42 60H60L66 104Z','#D9C2A0',S)+p('M39 60L51 46L63 60Z','#8B5E3C',S)+`<g transform="rotate(20 51 64)">${ligne('M51 36V92M23 64H79','#6B4A2B',2.5)}${r(52,37,8,20,'#fff',S)}${r(42,71,8,20,'#fff',S)}${r(24,55,20,8,'#fff',S)}${r(58,65,20,8,'#fff',S)}</g>`
    +emoji(86,104,'🐎',24)+[['💪 muscles',126],['💧 eau',143],['🌬️ vent',160],['🪵 bois',177]].map(([s,y])=>tx(58,y,s,12)).join('')
    +fumee(184,72)+loco(142,104)+rails(122,218,103)+p('M148 156L158 138L172 132L186 140L194 156Z','#2B2930',S)+p('M158 138L168 144L172 132M168 144L176 156','none','stroke="#6B6872" stroke-width="1.5"')+tx(170,175,'charbon',12)
    +r(240,48,84,26,'#3F7A6A',S)+[246,264,300].map(x=>fen(x,53,14,10,'#CFE6F4')).join('')+r(283,52,12,22,'#CFE6F4',S)+rond(256,77,4,'#3A3A40')+rond(308,77,4,'#3A3A40')+ligne('M236 82H328','#555',2)
    +p('M250 106V97H262L268 88H290L298 97H312V106Z','#C5352B',S)+rond(264,107,6,'#3A3A40',S)+rond(300,107,6,'#3A3A40',S)+tx(282,138,'⚡ électricité',12)+tx(282,158,'🛢️ pétrole',12),
    'Avant 1800 : muscles, eau, vent, bois ; au XIXe siècle : charbon ; au XXe siècle : électricité et pétrole');

  // ── 11. Travail ──
  const mineur=(x,y)=>`<g transform="translate(${x} ${y}) scale(.66)">${perso(0,0,'#5B6B85','')}${p('M-9 -40Q-8 -50 0 -50T9 -40Z','#3A342C',S)}${rond(6,-43,3.5,'#FFD94D')}</g>`;
  const mine=svg(244,r(0,0,340,92,'#DDE6EC')+r(0,88,340,156,'#A98660')+p('M0 126Q90 112 150 128T340 116V122Q250 136 150 136T0 134Z','#8F6E4B','opacity=".6"')
    +p('M0 158L340 158V168L0 168Z','#2B2930')+p('M0 212H340V222H0Z','#2B2930')
    +p('M4 88Q30 34 56 30Q88 40 108 88Z','#6B6872',S)
    +r(146,88,28,140,'#E6D9BE',S)+ligne('M160 32V176','#4A4036',1.5)
    +ligne('M144 88L156 30M176 88L164 30M148 68H172M151 50H169M146 88L172 68M174 88L148 68M150 68L168 50M170 68L152 50','#7A3A2A',3)+rond(160,28,9,'#C9C4BA','stroke="#4A4036" stroke-width="2.5"')
    +r(150,172,20,26,'#8B8376',S)+mineur(160,197)
    +r(16,140,130,32,'#E6D9BE',S)+r(174,196,154,32,'#E6D9BE',S)+[30,62,94,126].map(x=>ligne(`M${x} 172V142`,'#7A5230',4)).join('')+ligne('M16 142H146','#7A5230',4)+[190,222,254,286].map(x=>ligne(`M${x} 228V198`,'#7A5230',4)).join('')+ligne('M174 198H328','#7A5230',4)
    +p('M4 140L16 140V172H2Z','#2B2930')+mineur(44,171)+ligne('M36 162L22 148','#6B4A2B',2.5)+ligne('M18 154Q20 146 27 145','#555',3)
    +p('M76 156H112L106 168H82Z','#7C8796',S)+p('M78 156Q94 144 110 156Z','#2B2930')+rond(87,170,3.5,'#3A3A40')+rond(101,170,3.5,'#3A3A40')
    +p('M328 196L340 192V232L328 228Z','#2B2930')+mineur(304,227)+ligne('M312 218L324 206','#6B4A2B',2.5)
    +[204,236,268,300].map(x=>r(x,68,32,20,'#B5654A',S)+p(`M${x} 68L${x+4} 54H${x+28}L${x+32} 68Z`,'#6E5A50',S)+fen(x+5,73,7,8)+r(x+18,74,8,14,'#4A3A2C')+r(x+22,46,5,10,'#8C4A38',S)).join('')
    +num(1,134,40)+num(2,186,142)+num(3,62,128)+num(4,94,140)+num(5,56,62)+num(6,268,38),'Coupe d’une mine de charbon avec six éléments numérotés');
  const chaise=(x,y,n)=>{const c=n>3?'#C5352B':'#C99A5B';return r(x,y-12,3,12,c,S)+r(x+15,y-12,3,12,c,S)+(n>1?r(x-1,y-16,20,4,c,S):'')+(n>2?r(x-1,y-34,4,18,c,S)+r(x-1,y-34,7,4,c,S):'');};
  const chaine=svg(238,r(0,0,340,96,'#FBEBCB')+r(0,100,340,138,'#DDE6EC')+tx(62,18,'À l’atelier',13,'#7A4E0E')+tx(56,118,'À l’usine',13,'#2F5688')
    +perso(56,86,'#8C6B3F','')+fleche(76,62,104,62,'#8A5A12')+[1,2,3,4].map(n=>chaise(114+(n-1)*56,70,n)+tx(123+(n-1)*56,86,['pieds','siège','dossier','peinture'][n-1],11)).join('')+tx(214,18,'une personne fait tout',12)
    +tx(232,118,'chaque ouvrier : un seul geste',12)
    +[1,2,3,4].map(n=>perso(44+(n-1)*76,178,'#4C6A92',n%2?'':'bonnet')+chaise(64+(n-1)*76,194,n)).join('')+r(10,194,308,9,'#6B6872',S)+p('M318 188L334 198.500L318 209Z','#6B6872',S)+[24,90,156,222,288].map(x=>rond(x,208,6,'#3A3A40',S)).join('')
    +[1,2,3,4].map(n=>tx(54+(n-1)*76,231,['pieds','siège','dossier','peinture'][n-1],11)).join(''),
    'À l’atelier, une personne fabrique toute la chaise ; à l’usine, quatre ouvriers font chacun une étape et la chaise avance');
  const heures=svg(190,r(0,0,340,190,'#FBFAFF')+ligne('M176 10V184','#D0CCDC',2)+tx(88,18,'Vers 1850',13,'#B3261E')+tx(256,18,'1936',13,'#2F7D3A')
    +[...Array(72)].map((_,i)=>r(31+Math.floor(i/12)*19,28+(i%12)*10.5,17,8.5,'#D9634F','rx="2"')).join('')+[...Array(40)].map((_,i)=>r(209+Math.floor(i/8)*19,70+(i%8)*10.5,17,8.5,'#4F9A5B','rx="2"')).join('')
    +tx(88,170,'72 heures',14)+tx(88,184,'12 h × 6 jours',11.5)+tx(256,170,'40 heures',14)+tx(256,184,'par semaine',11.5),
    'Une semaine de travail : 72 carrés vers 1850, 40 carrés en 1936');

  // ── 12. Ville industrielle ──
  const usine=(x,y,n)=>r(x,y-34,n*26,34,'#B5654A',S)+[...Array(n)].map((_,i)=>p(`M${x+i*26} ${y-34}V${y-50}L${x+(i+1)*26} ${y-34}Z`,'#8C4A38',S)+fen(x+7+i*26,y-24,12,14,'#F0D58A')).join('');
  const chem=(x,y,h)=>p(`M${x} ${y}L${x+3} ${y-h}H${x+11}L${x+14} ${y}Z`,'#9A5A48',S)+r(x+1,y-h-4,12,5,'#6E3A2C',S);
  const paysage=svg(226,r(0,0,340,226,'#D9DCE0')+r(0,116,340,110,'#CFC6AE')
    +[[46,62],[96,44],[150,56],[252,48]].map(([x,y])=>fumee(x,y)).join('')+chem(39,116,50)+chem(89,116,68)+chem(143,116,56)+chem(245,116,64)
    +usine(14,122,5)+usine(178,122,5)
    +r(0,136,340,16,'#B9AD90')+rails(0,340,148)+loco(192,148)+[134,160].map(x=>r(x,134,23,10,'#6B4A2B',S)+p(`M${x+2} 134Q${x+11} 124 ${x+21} 134Z`,'#2B2930')+rond(x+6,145,3.5,'#3A3A40')+rond(x+17,145,3.5,'#3A3A40')).join('')+fumee(233,118,'#A9A7AE')
    +[...Array(9)].map((_,i)=>r(12+i*24,182,24,20,i%2?'#C47A5E':'#B5654A',S)+p(`M${12+i*24} 182L${16+i*24} 169H${32+i*24}L${36+i*24} 182Z`,'#6E5A50',S)+fen(15+i*24,187,6,7)+r(26+i*24,189,7,13,'#4A3A2C')).join('')
    +num(1,120,34)+num(2,328,98)+num(3,284,144)+num(4,120,214)+num(5,288,192),'Paysage d’une ville industrielle avec cinq éléments numérotés');
  const vieille=(x,w,h,c)=>r(x,150-h,w,h,c,S)+p(`M${x-3} ${150-h}L${x+w/2} ${150-h-16}L${x+w+3} ${150-h}Z`,'#8A5A44',S)+[0,1,2].map(i=>fen(x+w/2-4,158-h+i*24,8,11)).join('');
  const neuf=(x)=>r(x,48,40,102,'#EFE6D2',S)+p(`M${x-2} 48L${x+4} 32H${x+36}L${x+42} 48Z`,'#6E7B8C',S)+[0,1,2,3].map(i=>[5,16,27].map(d=>fen(x+d,55+i*23,8,13)).join('')+ligne(`M${x} ${72+i*23}H${x+40}`,'#A9A08A',2)).join('');
  const haussmann=svg(222,r(0,0,340,222,'#DDEFFA')+r(0,150,340,72,'#B99B74')+tx(74,18,'Avant',13,'#B3261E')+tx(250,18,'Après',13,'#2F7D3A')
    +vieille(8,30,92,'#D9C29A')+vieille(40,28,104,'#C9B08A')+vieille(82,28,98,'#D9C29A')+vieille(112,32,88,'#C9B08A')+r(68,150,14,6,'#7A6A52')
    +r(156,0,4,222,'#fff')+neuf(166)+neuf(292)+r(206,150,86,7,'#CFC9BE',S)+arbre(218,141)+arbre(280,141)+r(160,157,180,0,'none')
    +p('M224 212v-22a25 20 0 0 1 50 0v22Z','#6B6459',S)+p('M228 212v-4h42v4Z','#5A8F6B')+p('M228 208v-18a21 16 0 0 1 42 0v18Z','#3A342C')+r(228,204,42,8,'#6F9E8A')
    +r(164,168,176,9,'#5FA3D0',S)
    +num(1,75,172)+num(2,249,134)+num(3,186,88)+num(4,300,172)+num(5,286,200),'Paris avant et après les travaux d’Haussmann : rue étroite, puis large avenue, avec égouts et conduites d’eau');

  // ── 13. Monde rural ──
  const pop=svg(140,r(0,0,340,140,'#FBFAFF')+ligne('M170 8V134','#D0CCDC',2)+[[85,'Vers 1850',15],[255,'Vers 1931',10]].map(([c,s,n])=>tx(c,18,s,13,'#B3261E')+[...Array(20)].map((_,i)=>{const v=i>=n,x=c-58+(i%10)*13,y=54+Math.floor(i/10)*28;return pion(x,y,v?'#7B4FA0':'#4F8A45')+(v?r(x-3.5,y-21.500,7,4,'#7B4FA0'):'');}).join('')).join('')
    +tx(85,104,'campagne : 15 sur 20',11.5,'#2F6239')+tx(85,122,'ville : 5 sur 20',11.5,'#5B3580')+tx(255,104,'campagne : 10 sur 20',11.5,'#2F6239')+tx(255,122,'ville : 10 sur 20',11.5,'#5B3580'),
    'Sur vingt Français, quinze vivent à la campagne vers 1850, dix vers 1931');
  const roue=(x,y,d)=>rond(x,y,d,'none','stroke="#6B4A2B" stroke-width="2.5"')+ligne(`M${x-d} ${y}H${x+d}M${x} ${y-d}V${y+d}`,'#6B4A2B',1.5);
  const outils=svg(252,[6,90,174].map((y,i)=>r(4,y,124,74,'#FBEBCB','rx="9"')+r(160,y,176,74,'#E4F3DC','rx="9"')+fleche(130,y+37,158,y+37,'#B3261E',0,3)+tx(66,y+68,['la faux','le fléau','le chemin de terre'][i],12)+tx(248,y+68,['la moissonneuse','la batteuse à vapeur','le chemin de fer'][i],12)).join('')
    +ligne('M44 60L88 18','#8B5E3C',4)+ligne('M64 40l-8 -7M76 30l-8 -7','#8B5E3C',3)+p('M86 16Q62 8 34 26Q62 16 86 22Z','#9AA3AD',S)
    +emoji(192,54,'🐎',30)+ligne('M176 48H176M206 44L232 46','#6B4A2B',2)+r(230,36,44,12,'#C5352B',S)+roue(252,48,10)+ligne('M286 20V52M270 36H302M275 25L297 47M297 25L275 47','#8B5E3C',2)+rond(286,36,16,'none','stroke="#8B5E3C" stroke-width="2"')+[310,318,326].map(x=>ligne(`M${x} 56V32`,'#D9A441',2.5)+p(`M${x-3} 34Q${x} 20 ${x+3} 34Z`,'#D9A441')).join('')
    +ligne('M30 140L66 104','#8B5E3C',4)+ligne('M66 104L74 107','#4A4036',2)+ligne('M74 107L100 132','#8B5E3C',6)+[84,94,104].map(x=>ligne(`M${x-4} 143L${x+6} 138`,'#D9A441',3)).join('')
    +r(178,110,34,22,'#3F4A55',S)+r(184,96,7,15,'#3A3A40')+`<g transform="translate(94 49.5) scale(.5)">${fumee(188,97,'#A9A7AE')}</g>`+roue(186,136,7)+roue(206,136,7)+rond(200,112,7,'#8B8376',S)+ligne('M200 105L276 104M200 119L276 122','#4A4036',1.5)+r(248,100,64,34,'#C98B4B',S)+rond(276,113,9,'#8B8376',S)+roue(258,137,6)+roue(302,137,6)+p('M312 128L330 142H312Z','#F2D06B',S)
    +ligne('M14 224Q60 214 118 224','#C4A574',8)+emoji(40,220,'🐂',24)+r(66,204,34,10,'#B98A5A',S)+roue(83,216,8)+ligne('M52 210H66','#6B4A2B',2)
    +fumee(286,196,'#A9A7AE')+loco(244,226)+[180,212].map(x=>r(x,208,29,13,'#3F7A6A',S)+rond(x+7,222,3.5,'#3A3A40')+rond(x+22,222,3.5,'#3A3A40')).join('')+rails(168,328,225),
    'De la faux à la moissonneuse, du fléau à la batteuse, du chemin de terre au chemin de fer');
  const boite=(x,y,e,a,b,c)=>r(x,y,96,70,c,'rx="9" stroke="#B9B3A7"')+emoji(x+48,y+26,e,22)+tx(x+48,y+45,a,11.5)+tx(x+48,y+60,b,11.5);
  const exode=svg(182,r(0,0,340,182,'#FBFAFF')+boite(4,8,'⚙️','machines','à battre','#FBEBCB')+boite(122,8,'🌾','moins de bras','nécessaires','#FBEBCB')+boite(240,8,'🧳','départ','vers la ville','#FFF1C9')+boite(240,106,'🏭','les usines','embauchent','#DEDCE8')+boite(122,106,'🏙️','les villes','grandissent','#DEDCE8')
    +fleche(101,43,121,43)+fleche(219,43,239,43)+fleche(288,79,288,105)+fleche(239,141,219,141)+tx(56,138,'C’est',12)+tx(56,154,'l’exode rural.',12,'#B3261E'),
    'Chaîne de causes : machines, moins de bras nécessaires, départ vers la ville, usines qui embauchent, villes qui grandissent');

  // ── 14. Première Guerre mondiale ──
  const ENT='#5B8FC7',ALL='#D98A4B';
  const alliances=zone([-12,60,45,35],{[ENT]:['France','United Kingdom','Ireland','Russia','Ukraine','Belarus','Lithuania','Latvia','Estonia','Finland','Moldova'],[ALL]:['Germany','Austria','Hungary','Czechia','Slovakia','Slovenia','Croatia','Bosnia and Herz.'],'#EFC79B':['Italy']},
    pos=>[['France',2.3,46.7,46],['Royaume-Uni',-2.5,53.6,74],['Russie',37,55,44],['Allemagne',10.3,51.3,62],['Italie',12.3,42.8,36]].map(([s,a,b,l])=>{const q=pos(a,b);return etiq(q[0],q[1],s,l);}).join('')+(q=>etiq(q[0]+6,q[1],'Autriche-Hongrie',96))(pos(17.5,47.6))
      +(q=>rond(q[0],q[1],4.5,'#B3261E','stroke="#fff" stroke-width="1.5"')+etiq(q[0]+38,q[1]+12,'Sarajevo',54,'#fff','#B3261E'))(pos(18.4,43.9)),
    'Carte des deux alliances en Europe en 1914')+cles([[ENT,'Triple-Entente'],[ALL,'Triple-Alliance'],['#EFC79B','Italie : change de camp en 1915']]);
  const frontL=[[2.75,51.13],[2.87,50.85],[2.8,50.4],[2.7,50],[2.85,49.6],[3.35,49.42],[4.05,49.3],[4.8,49.22],[5.4,49.25],[5.5,48.92],[6.1,48.85],[6.75,48.5],[7,48.05],[7.1,47.5]];
  const loupe=(a,b)=>[+(((a+5.6)*14.455+58-122)*2).toFixed(1),+(((51.4-b)*21+6)*2-6).toFixed(1)];
  const front=svg(200,(pos=>r(0,0,340,200,'#CFE6F4')+`<g transform="translate(-144 -6) scale(2)">${p(FRANCE,'#E6DFC8','stroke="#8B8376" stroke-width=".7"')}</g>`+ligne(poly(pos,frontL),'#fff',8)+ligne(poly(pos,frontL),'#B3261E',5)+rond(...pos(2.35,48.86),5,'#2B2B3A')+(q=>etiq(q[0]-26,q[1]+5,'Paris',36))(pos(2.35,48.86))
    +point(pos,3.5,48.9,12,34,1)+point(pos,5.38,49.16,34,-34,2)+point(pos,2.75,49.97,-44,-14,3)+point(pos,2.95,49.43,-62,-4,4))(loupe),
    'Carte du nord de la France : la ligne de front de 1915 à 1917 et quatre lieux numérotés')+cles([['#B3261E','le front pendant la guerre de tranchées']]);
  const poilu=(x,y)=>perso(x,y,'#7C97B5','')+casque(x,y-38);
  const sac=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="5.500" fill="#CDB58A" stroke="#4A4036" stroke-width="1.5"/>`;
  const tranchee=svg(208,r(0,0,340,208,'#D5DADF')+p('M0 86Q40 78 92 86H126V190H244V86H340V208H0Z','#9A7650')+p('M0 86Q40 78 92 86H126V94H92Q40 88 0 96ZM244 86H340V94H244Z','#7A5A3A')
    +r(244,118,76,58,'#4A3A2C',S)+ligne('M248 118V176M316 118V176M244 119H320','#8B5E3C',5)+r(262,162,46,5,'#B98A5A',S)+r(266,167,4,9,'#7A5230')+r(300,167,4,9,'#7A5230')
    +p('M126 164H150V190H126Z','#8A6846',S)+p('M126 182Q150 176 184 183T244 181V196H126Z','#5E452C')
    +ligne('M126 90V164M134 96V164','#8B5E3C',3)+[104,122,140,158].map(y=>ligne(`M126 ${y}H136`,'#8B5E3C',3)).join('')
    +[[108,82],[128,82],[118,74]].map(a=>sac(...a)).join('')+[[256,82],[276,82]].map(a=>sac(...a)).join('')
    +[20,46,72].map(x=>ligne(`M${x} 84V54`,'#6B4A2B',3)).join('')+ligne('M8 62Q20 74 33 62T59 62T84 64M8 74Q20 62 33 74T59 74T84 72','#4A4A52',1.5)
    +poilu(174,186)+poilu(212,186)
    +num(1,46,40)+num(2,118,58)+num(3,193,130)+ligne('M140 100H242M146 95L140 100L146 105M236 95L242 100L236 105','#B3261E',2)+num(4,192,100)+num(5,282,142)+num(6,160,198),'Coupe d’une tranchée avec six éléments numérotés');

  // ── 15. Seconde Guerre mondiale ──
  const F=a=>10+(a-1939)*46;
  const frise2=svg(110,r(0,0,340,110,'#FBFAFF')+[0,1,2,3,4,5,6].map(i=>r(10+i*46,62,46,18,i%2?'#E4E1EC':'#F1F0F8','stroke="#B9B3C7"')+tx(33+i*46,75,1939+i,11.5)).join('')
    +r(F(1939.67),82,F(1945.67)-F(1939.67),10,'#8C5B5B')+r(F(1940.48),94,F(1944.65)-F(1940.48),10,'#8B8790')
    +[[1,1939.67,0,30],[2,1940.47,0,30],[3,1941.93,0,30],[4,1943.09,0,30],[5,1944.43,-6,30],[6,1944.65,10,14],[7,1945.35,2,34],[8,1945.67,10,14]].map(([n,a,d,y])=>ligne(`M${F(a)} 62L${F(a)+d} ${y}`,'#B3261E',1.5)+num(n,F(a)+d,y)).join(''),
    'Frise de la Seconde Guerre mondiale, de 1939 à 1945, avec huit événements numérotés')+cles([['#8C5B5B','la guerre'],['#8B8790','la France occupée']]);
  const carteGM=monde({'#D98A4B':['Germany','Austria','Italy','Japan'],'#5B8FC7':['United Kingdom','United States of America','France','Russia','Ukraine','Belarus','Kazakhstan','Uzbekistan','Turkmenistan','Kyrgyzstan','Tajikistan','Armenia','Georgia','Azerbaijan','Moldova','Estonia','Latvia','Lithuania']},
    ((pos)=>point(pos,20,52,2,-18,1)+point(pos,-158,21.4,6,18,2)+point(pos,44.5,48.7,10,18,3)+point(pos,-.5,49.3,-22,8,4)+point(pos,132.5,34.4,20,14,5))(ILLU.xy),
    'Carte du monde des deux camps de la Seconde Guerre mondiale')+cles([['#D98A4B','l’Axe'],['#5B8FC7','les Alliés']]);
  const debarq=france(pos=>{const n=pos(-.7,49.38),v=pos(6.6,43.25),P=pos(2.35,48.86);return fleche(n[0]-4,n[1]-36,n[0],n[1]+1,'#2F5688',0,5)+fleche(v[0]+8,v[1]+36,v[0]-1,v[1]+1,'#2F5688',0,5)+rond(...P,4.5,'#2B2B3A')+num(1,n[0]-22,n[1]-16)+num(2,v[0]+24,v[1]+20)+(q=>num(3,q[0]+16,q[1]+2)+etiq(q[0]+2,q[1]-12,'Paris',34))(P)+etiq(n[0]+4,n[1]+18,'Normandie',66)+etiq(v[0]-14,v[1]-12,'Provence',58);},
    'Carte de France : débarquement en Normandie, débarquement en Provence, libération de Paris');

  // ── 16. Occupation ──
  const demar=[[-1.25,43.05],[-.85,43.5],[-.5,43.95],[-.25,44.55],[.15,45.1],[.4,45.65],[.45,46.1],[.75,46.5],[.75,47.1],[1.4,47.3],[2.07,47.22],[2.9,46.85],[3.33,46.57],[4.1,46.45],[4.7,46.75],[5.4,47.05],[5.75,46.85],[6.15,46.35]];
  const zones=france(pos=>p(poly(pos,[...demar,[9,46.3],[10.500,41],[-3,41]])+'Z','#F7E6A6')+p(poly(pos,[[5.8,49.7],[6,49.1],[6.1,48.95],[6.75,48.72],[7.15,48.5],[7.1,48.25],[6.9,47.95],[6.9,47.78],[7.1,47.5],[7.4,47.3],[9,47.3],[9,49.7]])+'Z','#6E5A8C')
    +`<path transform="translate(50 0)" fill-rule="evenodd" fill="#CFE6F4" d="M-60 -10H300V240H-60Z${FRANCE}"/><path transform="translate(50 0)" d="${FRANCE}" fill="none" stroke="#8B8376"/>`
    +ligne(poly(pos,demar),'#B3261E',3.5,'stroke-dasharray="7 4"')
    +(q=>etiq(q[0],q[1],'zone occupée',80))(pos(.9,48.15))+(q=>etiq(q[0],q[1],'zone « libre »',80))(pos(3.35,44.7))+rond(...pos(2.35,48.86),4,'#2B2B3A')+(q=>tx(q[0]+20,q[1]+3,'Paris',11))(pos(2.35,48.86))+rond(...pos(3.42,46.13),4,'#2B2B3A')+(q=>tx(q[0]+2,q[1]+15,'Vichy',11))(pos(3.42,46.13))+(q=>etiq(q[0]+44,q[1],'zone annexée',78))(pos(7.3,48.6)),
    'Carte de la France en 1940 : zone occupée, zone libre, Alsace et Moselle annexées, ligne de démarcation','#C98B7A')+cles([['#C98B7A','zone occupée'],['#F7E6A6','zone « libre »'],['#6E5A8C','zone annexée'],['#B3261E','ligne de démarcation']]);
  const combat=svg(212,r(0,0,340,212,'#F2F6FA')+r(6,6,150,88,'#DDEBF8','rx="9"')+r(184,6,150,88,'#E4F3DC','rx="9"')+tx(81,24,'Hors de France',12.5)+tx(259,24,'En France, en secret',12.5)
    +r(20,42,34,26,'#8B5E3C',S)+rond(32,55,8,'#E6D9BE',S)+rond(47,50,2.5,'#E6D9BE')+rond(47,60,2.5,'#E6D9BE')+ligne('M50 42L58 28','#4A4036',2)+ligne('M62 46q6 8 0 16M69 42q9 12 0 24','#2F5688',2)+tx(112,50,'18 juin 1940 :',11.5)+tx(112,65,'de Gaulle',11.5)+tx(112,80,'à Londres',11.5)
    +[204,230].map((x,i)=>arbre(x,72+i*4)).join('')+r(246,44,26,32,'#FFFDF5',S)+ligne('M250 50h18M250 56h18M250 62h18M250 68h12','#8B8376',2)+tx(304,56,'les',11.5)+tx(304,71,'résistants',11.5)
    +fleche(84,96,130,136,'#2F5688',0,3)+fleche(256,96,210,136,'#2F7D3A',0,3)+r(76,138,188,66,'#1F3E7A','rx="9"')+tx(170,160,'La France combattante',14,'#fff')+tx(170,178,'juillet 1942',12,'#fff')+tx(170,195,'un même combat',12,'#fff')+tx(170,116,'ensemble',12,'#B3261E'),
    'La France libre et les résistants de l’intérieur forment la France combattante en 1942');

  // ── 17. Génocide ──
  const crime=svg(222,[['dès 1933','Les droits et le travail','sont retirés aux Juifs','(en Allemagne).','#D9DCE3','#2B2B3A',0],['la guerre','Des Juifs sont enfermés','dans des ghettos','(Europe de l’Est).','#B4B9C6','#2B2B3A',1],['dès 1941','Des familles entières','sont fusillées','(Pologne, URSS).','#7D8496','#fff',2],['fin 1941','Des centres de mise','à mort fonctionnent','(Pologne occupée).','#3F4557','#fff',3]].map(([d,a,b,c,f,k,i])=>r(0,i*55.5,340,55.5,f)+tx(56,i*55.5+33,d,14,k)+ligne(`M112 ${i*55.5+9}V${i*55.5+47}`,k,1.5)+[a,b,c].map((s,j)=>tx(224,i*55.5+18+j*14.5,s,12,k)).join('')+(i?p(`M46 ${i*55.5-1}H66L56 ${i*55.5+9}Z`,['#D9DCE3','#B4B9C6','#7D8496'][i-1]):'')).join(''),
    'Quatre étapes du crime, de 1933 à la fin de 1941');
  const camps=zone([-5,56,27,42],{'#EDE8DA':['France']},pos=>{const c=(lo,la,s,dx,dy,l)=>{const q=pos(lo,la);return r(q[0]-5,q[1]-5,10,10,'#2B2B3A','stroke="#fff" stroke-width="1.5"')+etiq(q[0]+dx,q[1]+dy,s,l);},k=(lo,la,s,dx,dy,l)=>{const q=pos(lo,la);return rond(...q,5,'#fff','stroke="#2B2B3A" stroke-width="3"')+etiq(q[0]+dx,q[1]+dy,s,l);};
    const P=pos(2.35,48.86);return c(19.2,50.03,'Auschwitz-Birkenau',-6,20,112)+c(22.05,52.63,'Treblinka',0,-12,60)+k(11.25,51.02,'Buchenwald',-4,20,70)+k(13.17,53.19,'Ravensbrück',0,-12,74)+rond(...P,3.5,'#B3261E')+etiq(P[0],P[1]+17,'Paris',36)+(q=>tx(q[0],q[1],'Allemagne',11,'#6B6459'))(pos(9.2,52.5))+(q=>tx(q[0],q[1],'Pologne',11,'#6B6459'))(pos(18,52.2));},
    'Carte : deux centres de mise à mort en Pologne occupée et deux camps de concentration en Allemagne')+cles([['#2B2B3A','carré : centre de mise à mort'],['#9A98A3','rond : camp de concentration']]);
  const bougie=(x,y,on)=>r(x-7,y-34,14,34,on?'#F7F3E6':'#8B8790',S)+(on?p(`M${x} ${y-56}Q${x+9} ${y-44} ${x} ${y-37}Q${x-9} ${y-44} ${x} ${y-56}Z`,'#F2B230','stroke="#D9861E"'):ligne(`M${x} ${y-34}v-6`,'#3A342C',2));
  const survie=svg(130,r(0,0,340,130,'#33384A')+[62,126,190].map(x=>bougie(x,84,true)).join('')+bougie(278,84,false)+ligne('M234 20V112','#8B90A3',1.5)+tx(126,106,'3 sur 4 ont survécu',12.5,'#fff')+tx(284,106,'1 sur 4',12.5,'#fff')+tx(284,120,'n’a pas survécu',11.5,'#fff'),
    'Quatre bougies, trois allumées et une éteinte : en France, environ trois Juifs sur quatre ont survécu');

  // ── 18. Mémoire ──
  const traces=svg(230,r(0,0,340,230,'#DDEFFA')+r(0,118,340,112,'#DCEBC8')+p('M0 148H340V176H0Z','#E2D6BC')
    +mairie(18,128)+tx(60,82,'ÉCOLE',10,'#2B2B3A')+r(24,86,32,11,'#2B2B3A',S)+ligne('M28 90h24M28 93.500h18','#F2C230',1.3)
    +r(150,120,52,12,'#C9C4BA',S)+r(157,110,38,11,'#D8D3C8',S)+p('M159 110L161 50H191L193 110Z','#E4DFD3',S)+p('M161 50L176 36L191 50Z','#E4DFD3',S)+tx(176,68,'1914',10)+tx(176,79,'1918',10)+ligne('M169 87h14M168 93h16M168 99h16','#8B8376',1.5)+drapeau(140,100,13,9)+rond(206,128,5,'#C5352B',S)+rond(214,130,4,'#F7F3E6',S)+rond(200,131,4,'#2B4C9B',S)
    +maison(262,92,52,40,'#F0E2C0','#8A5A44')+r(246,62,86,16,'#1F3E7A','stroke="#2F7D3A" stroke-width="2"')+tx(289,74,'rue Jean-Moulin',10.5,'#fff')
    +r(14,186,130,38,'#CFE0BE','stroke="#8B8376" stroke-width="2"')+[0,1].map(j=>[0,1,2,3,4,5,6].map(i=>r(24+i*16,193+j*15,8,10,'#fff','stroke="#4A4036" rx="3"')).join('')).join('')
    +p('M196 198H256V224H196Z','#A9A79F',S)+p('M190 198L202 186H262L256 198Z','#C2C0B8',S)+r(204,206,38,6,'#2B2930')+p('M276 214Q296 232 326 214Q300 206 276 214Z','#9A8A5E',S)
    +num(1,206,56)+num(2,70,92)+num(3,254,92)+num(4,154,206)+num(5,266,188)+num(6,328,202),'Une commune avec six traces des guerres, numérotées');
  const lieux=france(pos=>point(pos,5.44,49.21,40,-14,1)+point(pos,2.35,48.86,10,28,2)+point(pos,-.7,49.36,-30,-18,3)+point(pos,1.03,45.93,-34,-4,4)+point(pos,5.65,45.66,40,8,5)+(q=>tx(q[0]+20,q[1]-3,'Paris',11))(pos(2.35,48.86)),
    'Carte de France avec cinq lieux de mémoire numérotés');
  const calend=svg(252,[['Janvier','27','génocide','des Juifs','#DEDCE8'],['Février'],['Mars'],['Avril','dernier','dimanche :','déportation','#DEDCE8'],['Mai','8 et 27','victoire ;','Résistance','#FFE3A6'],['Juin','18','appel de','de Gaulle','#DDEBF8'],['Juillet','16','rafle du','Vél’ d’Hiv','#DEDCE8'],['Août'],['Septembre'],['Octobre'],['Novembre','11','armistice','de 1918','#FFE3A6'],['Décembre']].map(([m,d,a,b,c],i)=>{const x=4+(i%4)*84,y=4+Math.floor(i/4)*82;return r(x,y,80,78,c||'#F4F3F7','rx="7" stroke="#CFCBDA"')+tx(x+40,y+15,m,11,'#6B6780')+(d?tx(x+40,y+35,d,d.length>7?12:d.length>6?14:17,'#B3261E')+tx(x+40,y+53,a,11.5)+tx(x+40,y+68,b,11.5):'');}).join(''),
    'Calendrier des sept journées de commémoration');

  // ── 19. Europe ──
  const ceca=svg(190,r(0,0,340,190,'#F2F6FA')+r(0,0,340,92,'#EFE4DF')+tx(64,16,'Avant : rivaux',12.5,'#B3261E')+tx(72,110,'1951 : ensemble',12.5,'#2F7D3A')
    +[[22,'France'],[196,'Allemagne']].map(([x,s])=>p(`M${x} 70L${x+8} 54L${x+20} 48L${x+32} 56L${x+38} 70Z`,'#2B2930',S)+p(`M${x+46} 70L${x+52} 58H${x+80}L${x+74} 70Z`,'#9AA3AD',S)+tx(x+56,38,s,12)).join('')+tx(60,84,'charbon et acier',10.5)+tx(236,84,'charbon et acier',10.5)+ligne('M162 28V86','#B3261E',4)+ligne('M168 28V86','#B3261E',4)+[[110,140],[284,318]].map(([a,b])=>fleche(a-4,62,a+8,62)+tx(b,58,'des',10.5)+tx(b,70,'armes',10.5)).join('')
    +`<ellipse cx="122" cy="146" rx="112" ry="32" fill="#DDEBF8" stroke="#2F5688" stroke-width="2.5"/>`+p('M62 156L70 138L84 132L98 141L106 156Z','#2B2930',S)+p('M118 156L126 142H170L162 156Z','#9AA3AD',S)+tx(118,171,'mis en commun',11)+fleche(238,146,268,146,'#2F7D3A',0,3)+emoji(302,146,'🕊️',26)+tx(302,166,'paix',13,'#2F7D3A'),
    'Avant, la France et l’Allemagne ont chacune leur charbon et leur acier ; en 1951, ils sont mis en commun pour garder la paix');
  const FO='#2B5BA8',ME='#9CC3E6';
  const ue=zone([-12,67,36,34.3],{[FO]:['France','Germany','Italy','Belgium','Netherlands','Luxembourg'],[ME]:['Austria','Bulgaria','Croatia','Cyprus','Czechia','Denmark','Estonia','Finland','Greece','Hungary','Ireland','Latvia','Lithuania','Poland','Portugal','Romania','Slovakia','Slovenia','Spain','Sweden']},
    pos=>[['France',1.6,46.8,1],['Allemagne',10.4,51.6,2],['Italie',12.6,43,3],['Belgique',4.6,50.6,4,-44,-6],['Pays-Bas',5.5,52.4,5,-10,-36],['Luxembourg',6.1,49.8,6,62,16]].map(([,a,b,n,dx,dy])=>dx?point(pos,a,b,dx,dy,n):(q=>num(n,...q))(pos(a,b))).join('')
      +(q=>etiq(q[0],q[1],'Royaume-Uni',74))(pos(-3.3,55.3))+(q=>etiq(q[0],q[1],'Norvège',50))(pos(8.5,61.3))+(q=>etiq(q[0]-4,q[1]+1,'Suisse',40))(pos(8,46.9)),
    'Carte de l’Union européenne : six pays fondateurs et vingt et un autres membres')+cles([[FO,'les 6 pays fondateurs'],[ME,'les autres membres'],['#DCD6C6','hors de l’UE']]);
  const membres=svg(176,r(0,0,340,176,'#FBFAFF')+ligne('M14 148H326','#4A4036',2)+[['1957',6],['1995',15],['2004',25],['2020',27]].map(([a,n],i)=>{const x=30+i*78;return [...Array(n)].map((_,k)=>r(x+(k%3)*15,137-Math.floor(k/3)*12.5,13,10.5,k<6?FO:ME,'stroke="#fff"')).join('')+tx(x+22,137-Math.ceil(n/3)*12.5+5,n,15,'#B3261E')+tx(x+22,165,a,13);}).join(''),
    'Nombre de pays membres : 6 en 1957, 15 en 1995, 25 en 2004, 27 en 2020');

  const f=(id,titre,avant,dessin,plus={})=>({id:'histoire-cm2-'+id,titre,avant,svg:dessin,...plus});
  return {
    'methode-historien':[
      f('durees','Millénaire, siècle, décennie','Se repérer',durees),
      f('siecles','Dans quel siècle ?','Trouver le siècle',siecles,{note:'1900 et 2000 terminent leur siècle : ce sont des exceptions à la règle « + 1 ».'}),
      f('sources','Deux sources, deux points de vue','Histoire ou fiction',sources,{legende:['L’affiche de propagande : elle veut convaincre de donner de l’argent','La lettre d’un soldat : elle peut raconter autre chose'],note:'Documents inventés pour l’exemple. L’historien compare les deux.'})],
    'regimes':[
      f('trois-regimes','Qui est à la tête du pays ?','Les mots à savoir',regimes3),
      f('frise-regimes','Sept régimes sur une frise','Les régimes qui se',friseRegimes,{legende:['Fin de la monarchie absolue, puis monarchie constitutionnelle','Ire République','Premier Empire : Napoléon Ier','Retour des rois','IIe République','Second Empire : Napoléon III','IIIe République'],note:'Frise à l’échelle : plus la bande est longue, plus le régime a duré.'})],
    'centenaire':[
      f('cent-ans','Cent ans entre deux dates','Comment fait-on',cent),
      f('symboles-fete','Cinq symboles de la République','Les symboles',fete,{legende:['Le drapeau tricolore','La Marseillaise, que l’on chante','Le 14 juillet, fête nationale depuis 1880','Marianne, avec son bonnet phrygien','La devise'],note:'Scène imaginée.'})],
    'ecole-ferry':[
      f('gol','G.O.L. : trois mots à retenir','Pourquoi ces lois',gol),
      f('classe-1900','Une classe vers 1900','Des progrès et des limites',classe,{legende:['Le tableau noir, avec la leçon de morale','La carte de France : l’Alsace et la Lorraine perdues en violet','Le poêle, pour se chauffer','Les pupitres en bois','Les encriers, où l’on trempe sa plume','L’instituteur'],note:'Ici, une classe de garçons : filles et garçons sont séparés.'})],
    'libertes':[
      f('lois-liberte','Des libertés gagnées en 25 ans','Les grandes lois',loisLib),
      f('loi-1905','Ce que change la loi de 1905','Un exemple de combat',loi1905,{note:'Exception : l’Alsace et la Moselle, allemandes en 1905, ont gardé des règles particulières.'}),
      f('dreyfus','L’affaire Dreyfus en trois dates','Des libertés avec des limites',etapes([['1894','⚖️','Dreyfus, innocent, est condamné pour espionnage'],['1898','📰','Zola le défend dans un journal : « J’accuse… ! »','#8A6A12'],['1906','✅','Dreyfus est reconnu innocent','#2F7D3A']]))],
    'vote-femmes':[
      f('qui-vote','Qui peut voter ?','Les femmes luttent',vote,{note:'Petit bulletin : cette personne peut voter. En gris : elle ne peut pas. Dessin simplifié : en 1791, le nombre d’hommes qui votent n’est pas exact.'}),
      f('droits-femmes','L’égalité avance par étapes','Des droits, mais aussi',etapes([['1944','🗳️','Droit de voter et d’être élue','#A8477C'],['1946','📜','L’égalité est écrite dans la Constitution','#A8477C'],['1965','🏦','Travailler et ouvrir un compte sans l’accord du mari','#A8477C'],['1972','💶','Une loi prévoit un salaire égal pour un même travail','#A8477C'],['1975','🏫','Filles et garçons ensemble à l’école publique','#A8477C'],['2000','⚖️','La parité parmi les candidats','#A8477C']]))],
    'colonisation':[
      f('carte-colonies','Les colonies françaises vers 1914','Pourquoi la France',colonies,{legende:['Algérie (conquise à partir de 1830)','Tunisie','Maroc (en partie, 1912)','Afrique de l’Ouest','Afrique centrale','Madagascar','Indochine','Guadeloupe et Martinique','La Réunion'],note:'Carte simplifiée, avec les frontières d’aujourd’hui. Toutes les colonies ne sont pas montrées.'}),
      f('echanges-colonies','Un échange inégal','La vie dans les colonies',echanges,{note:'L’échange profite d’abord à la métropole.'}),
      f('fin-colonies','De la conquête à l’indépendance','Ce que tu dois savoir',finCol,{legende:['1830 : début de la conquête de l’Algérie','À partir de 1880 : grandes conquêtes de la IIIe République','1912 : une partie du Maroc','1946 à 1954 : guerre d’Indochine','1954 à 1962 : guerre d’Algérie','1960 : indépendance de la plupart des colonies d’Afrique','1962 : indépendance de l’Algérie']})],
    've-republique':[
      f('devises','La devise effacée, puis rétablie','La République interrompue',devises),
      f('ve-pouvoirs','Le vote sous la Ve République','Des droits toujours en discussion',veRep),
      f('cinq-republiques','Cinq Républiques, à l’échelle','Les cinq Républiques',cinq)],
    'democratie-droits-devoirs':[
      f('republique-democratie','République ou démocratie ?','Une démocratie construite',venn,{note:'Au milieu : la France est les deux à la fois.'}),
      f('escalier-droits','Des droits gagnés marche par marche','Des droits</h4>',escalier,{legende:['1789 : Déclaration des droits de l’homme et du citoyen','1848 : tous les citoyens hommes peuvent voter','1881 : la presse est libre','1905 : l’État est séparé des Églises','1940 à 1944 : recul, Vichy supprime les libertés','1944 : droit de vote des femmes','1974 : vote dès 18 ans']}),
      f('impots','À quoi servent les impôts ?','Des droits toujours questionnés',impots)],
    'energies-machines':[
      f('machine-vapeur','Comment marche une machine à vapeur ?','Le chemin de fer',vapeur,{legende:['On brûle du charbon','L’eau chauffe','L’eau se transforme en vapeur','La vapeur pousse le piston','Le mouvement fait tourner la roue'],note:'Schéma simplifié.'}),
      f('trois-ages','L’énergie change avec le temps','Les conséquences',energies,{note:'Une énergie n’en remplace pas une autre en un jour : elles existent longtemps ensemble.'})],
    'travail':[
      f('mine','Une mine vue en coupe',"L'usine et l'atelier",mine,{legende:['La tour, au-dessus du puits : elle fait monter et descendre la cabine','Le puits','Une galerie, creusée le long du charbon','Un wagonnet plein de charbon','Le terril : la colline de déchets','Les corons, maisons des familles'],note:'Dessin sans échelle : une vraie mine est bien plus profonde.'}),
      f('division-travail','Tout faire, ou un seul geste','Le grand magasin',chaine),
      f('heures','Combien d’heures par semaine ?','Ce que tu dois savoir',heures,{note:'Un rectangle = une heure de travail. 72 − 40 = 32 heures de moins.'})],
    'ville-industrielle':[
      f('haussmann','Paris avant et après Haussmann','Lire un paysage',haussmann,{legende:['Une rue étroite et sombre','Une large avenue avec des arbres','Un immeuble en pierre','Une conduite d’eau','Un égout'],note:'Dessin simplifié.'}),
      f('paysage','Une ville industrielle','Que reste-t-il',paysage,{legende:['Les hautes cheminées et leur fumée','Une usine','La voie ferrée, avec un train de charbon','Les maisons ouvrières serrées','Ce qui manque : aucun arbre']})],
    'monde-rural':[
      f('vingt-francais','Campagne ou ville : sur 20 Français','La vie au village',pop,{note:'15 sur 20, c’est trois sur quatre. 10 sur 20, c’est la moitié. Les habitants des villes portent un chapeau. Nombres arrondis.'}),
      f('outils','Les outils et les transports changent','Des difficultés',outils),
      f('exode-rural','Pourquoi part-on vers la ville ?','Un changement lent',exode)],
    'premiere-guerre':[
      f('alliances','Deux groupes d’alliés en 1914','Les grandes étapes',alliances,{note:'Carte approximative, dessinée avec les frontières d’aujourd’hui.'}),
      f('front','Le front en France','Une guerre mondiale',front,{legende:['La Marne : l’avancée allemande est arrêtée en septembre 1914','Verdun, 1916','La Somme, 1916','Rethondes : armistice du 11 novembre 1918'],note:'Seule la France est dessinée. Tracé simplifié : il bouge très peu entre 1915 et 1917.'}),
      f('tranchee','Une tranchée vue en coupe',"À l'arrière",tranchee,{legende:['Des fils barbelés','Des sacs de terre, pour se protéger','Des poilus','Le fossé creusé dans la terre','Un abri','La boue au fond']})],
    'seconde-guerre':[
      f('deux-camps','Les deux camps dans le monde','Les grandes étapes',carteGM,{legende:['Septembre 1939 : invasion de la Pologne','Décembre 1941 : attaque de Pearl Harbor','Début 1943 : défaite allemande à Stalingrad','Juin 1944 : débarquement en Normandie','Août 1945 : bombes atomiques sur Hiroshima et Nagasaki'],note:'Carte simplifiée, frontières d’aujourd’hui. La France est battue en 1940, mais la France libre combat avec les Alliés. L’URSS et les États-Unis entrent dans ce camp en 1941.'}),
      f('frise-1939-1945','Six ans de guerre','Pourquoi est-elle mondiale',frise2,{legende:['1er septembre 1939 : invasion de la Pologne','22 juin 1940 : armistice entre la France et l’Allemagne','Décembre 1941 : Pearl Harbor, les États-Unis entrent en guerre','Début 1943 : Stalingrad','6 juin 1944 : débarquement en Normandie','25 août 1944 : libération de Paris','8 mai 1945 : victoire en Europe','2 septembre 1945 : fin de la guerre dans le monde']}),
      f('debarquements','Été 1944 : la France se libère','Une guerre contre les civils',debarq,{legende:['6 juin 1944 : débarquement en Normandie','15 août 1944 : débarquement en Provence','25 août 1944 : libération de Paris']})],
    'occupation-resistance':[
      f('zones','La France coupée en deux',"La vie sous l'Occupation",zones,{note:'Tracés simplifiés. En novembre 1942, les Allemands occupent aussi la zone sud.'}),
      f('france-combattante','Deux façons de combattre','La Résistance intérieure',combat),
      f('actions-resistance','Résister, c’est…','Ce que tu dois savoir',cases([['📰','Informer','écrire des tracts et des journaux interdits','#DDEBF8'],['📡','Renseigner','transmettre des messages aux Alliés','#E4F3DC'],['🏠','Cacher','protéger des Juifs et des aviateurs','#FFF1C9'],['📄','Fabriquer','de faux papiers','#F8E1CF'],['🛤️','Saboter','des voies ferrées ou des usines','#EADFF3'],['🌲','Combattre','dans un maquis, en forêt ou en montagne','#F1F0F8']],2),{note:'Résister, c’est risquer la prison, la torture, la déportation ou la mort.'})],
    'genocide':[
      f('etapes-crime','Un crime organisé par étapes','En France',crime),
      f('carte-camps','Situer les lieux','Des personnes qui ont aidé',camps,{note:'Seuls les lieux cités dans la leçon sont placés. Il y en a eu beaucoup d’autres. Frontières d’aujourd’hui.'}),
      f('survie-france','En France : trois sur quatre','Se souvenir',survie,{note:'Environ 76 000 Juifs ont été déportés de France. Très peu sont revenus.'})],
    'memoire':[
      f('traces','Chercher les traces près de chez soi','Des lieux de mémoire',traces,{legende:['Le monument aux morts','Une plaque commémorative, ici sur une école','Un nom de rue','Un cimetière militaire','Un blockhaus, en béton','Un trou d’obus, recouvert d’herbe'],note:'Commune imaginée : on ne trouve pas toutes ces traces au même endroit.'}),
      f('lieux','Cinq endroits à situer','Les jours de commémoration',lieux,{legende:['L’ossuaire de Douaumont, près de Verdun','Paris et ses environs : tombe du Soldat inconnu, Mémorial de la Shoah, Mont-Valérien','Les plages du Débarquement, en Normandie','Oradour-sur-Glane','La Maison d’Izieu']}),
      f('calendrier','Les commémorations dans l’année','Ce que tu dois savoir',calend,{note:'Fond jaune : le mois contient un jour férié de commémoration, le 8 mai ou le 11 novembre.'})],
    'construction-europe':[
      f('ceca','Partager pour garder la paix','Les grandes étapes',ceca),
      f('carte-ue','Les 27 pays de l’Union européenne',"Ce que fait l'Union",ue,{legende:['France','Allemagne (de l’Ouest en 1951)','Italie','Belgique','Pays-Bas','Luxembourg'],note:'Malte, très petite île au sud de l’Italie, est aussi membre. Elle n’est pas dessinée.'}),
      f('nombre-membres','De 6 à 27 pays',"Ce que fait l'Union",membres,{note:'Un rectangle = un pays. Entre 2004 et 2020, trois pays entrent et un pays, le Royaume-Uni, sort : 25 + 3 − 1 = 27.'})],
  };
})();
