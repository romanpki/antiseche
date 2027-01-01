// Illustrations des cours de géographie CM1 : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['geo-cm1']=(function(){
  const {svg,r,p,t,num,S,arbre,maison,creneaux,fleche,etiq,emoji,perso,monde,zone,france,xy,terre}=ILLU;

  // ── Outils du fichier ──
  const tx=(x,y,s,f=11,c='#2B2B3A',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const et=(x,y,s,f='#fff',c)=>etiq(x,y,s,Math.round(s.length*6.4+10),f,c);
  const n7=(n,x,y)=>`<circle cx="${x}" cy="${y}" r="7.5" fill="#fff" stroke="#B3261E" stroke-width="1.6"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#B3261E">${n}</text>`;
  const lig=(d,c,e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const cles=l=>`<div class="illu-cles">${l.map(([c,s])=>`<span><i style="background:${c}"></i>${s}</span>`).join('')}</div>`;
  // Petite personne (pieds en y, 34 de haut). Entourée : celle que l'on veut montrer.
  const gens=(x,y,c,cercle)=>(cercle?`<rect x="${x-12}" y="${y-39}" width="24" height="43" rx="8" fill="#FBE3E0" stroke="#B3261E" stroke-width="2"/>`:'')+rond(x,y-28,5.5,c)+p(`M${x-8} ${y}V${y-13}Q${x-8} ${y-20} ${x} ${y-20}Q${x+8} ${y-20} ${x+8} ${y-13}V${y}Z`,c);
  const horloge=(x,y,a,min)=>{const g=min/60*2*Math.PI,X=x+a*Math.sin(g),Y=y-a*Math.cos(g);return rond(x,y,a,'#fff')+p(`M${x} ${y}V${y-a}A${a} ${a} 0 0 1 ${X.toFixed(1)} ${Y.toFixed(1)}Z`,'#F2B84B')+rond(x,y,a,'none','stroke="#4A4036" stroke-width="2"')+[0,1,2,3].map(i=>{const b=i*Math.PI/2;return lig(`M${x+(a-4)*Math.sin(b)} ${y-(a-4)*Math.cos(b)}L${x+a*Math.sin(b)} ${y-a*Math.cos(b)}`,'#4A4036',1.5);}).join('');};
  const heure=(x,y,a,h)=>{const g=h/12*2*Math.PI;return rond(x,y,a,'#fff','stroke="#4A4036" stroke-width="2"')+[...Array(12)].map((_,i)=>{const b=i*Math.PI/6;return lig(`M${(x+(a-3)*Math.sin(b)).toFixed(1)} ${(y-(a-3)*Math.cos(b)).toFixed(1)}L${(x+(a-1)*Math.sin(b)).toFixed(1)} ${(y-(a-1)*Math.cos(b)).toFixed(1)}`,'#4A4036',1);}).join('')+lig(`M${x} ${y}V${y-a*.75}`,'#4A4036',1.5)+lig(`M${x} ${y}L${(x+a*.5*Math.sin(g)).toFixed(1)} ${(y-a*.5*Math.cos(g)).toFixed(1)}`,'#B3261E',3);};
  // Camion tourné vers la droite, roues posées en y (44 de large).
  const camion=(x,y,c='#fff',txt='')=>r(x,y-24,29,20,c,S)+p(`M${x+30} ${y-18}H${x+39}L${x+44} ${y-11}V${y-4}H${x+30}Z`,'#4C7FB0',S)+p(`M${x+34} ${y-15}H${x+38}L${x+41} ${y-11}H${x+34}Z`,'#DDEFFA')+rond(x+9,y-3,4,'#333')+rond(x+35,y-3,4,'#333')+txt;
  const antenne=(x,y,h=34,c='#B3261E')=>lig(`M${x-h*.16} ${y}L${x} ${y-h}L${x+h*.16} ${y}M${x-h*.1} ${y-h*.35}H${x+h*.1}`,'#4A4036',1.6)+lig(`M${x-5} ${y-h-5}a7 7 0 0 0 0 9M${x+5} ${y-h-5}a7 7 0 0 1 0 9M${x-9} ${y-h-8}a12 12 0 0 0 0 15M${x+9} ${y-h-8}a12 12 0 0 1 0 15`,c,1.6);

  // ── Groupes de pays ──
  const MAGHREB=['Morocco','Algeria','Tunisia'];
  const EST_SUD=['Kenya','Tanzania','Uganda','Malawi','Zambia','Zimbabwe','Mozambique','South Africa','Lesotho','eSwatini','Botswana','Ethiopia','Rwanda','Burundi'];
  const SUBSAH=EST_SUD.concat(['Dem. Rep. Congo','Somalia','Chad','Namibia','Senegal','Mali','Mauritania','Benin','Niger','Nigeria','Cameroon','Togo','Ghana',"Côte d'Ivoire",'Guinea','Guinea-Bissau','Liberia','Sierra Leone','Burkina Faso','Central African Rep.','Congo','Gabon','Eq. Guinea','Angola','Madagascar','Gambia','Eritrea','Djibouti','Somaliland','S. Sudan']);
  const AFRIQUE=SUBSAH.concat(MAGHREB,['W. Sahara','Libya','Egypt','Sudan']);
  const AM_SUD=['Argentina','Chile','Uruguay','Brazil','Bolivia','Peru','Colombia','Venezuela','Guyana','Suriname','Ecuador','Paraguay','Falkland Is.'];
  const AM_NORD=['Canada','United States of America','Mexico'];
  const AMERIQUE=AM_SUD.concat(AM_NORD,['Greenland','Haiti','Dominican Rep.','Bahamas','Panama','Costa Rica','Nicaragua','Honduras','El Salvador','Guatemala','Belize','Puerto Rico','Jamaica','Cuba','Trinidad and Tobago']);
  const ASIE_EST=['China','Japan','South Korea','North Korea','Mongolia','Taiwan'];
  const ASIE_SE=['Vietnam','Thailand','Indonesia','Cambodia','Laos','Myanmar','Malaysia','Brunei','Philippines','Timor-Leste'];
  const EUROPE=['Norway','Sweden','Belarus','Ukraine','Poland','Austria','Hungary','Moldova','Romania','Lithuania','Latvia','Estonia','Germany','Bulgaria','Greece','Albania','Croatia','Switzerland','Luxembourg','Belgium','Netherlands','Portugal','Spain','Ireland','Italy','Denmark','United Kingdom','Iceland','Slovenia','Finland','Slovakia','Czechia','Bosnia and Herz.','Macedonia','Serbia','Montenegro','Kosovo'];
  const OCEANIE=['Australia','New Zealand','Papua New Guinea','Fiji','Solomon Is.','Vanuatu','New Caledonia'];
  const ASIE=Object.keys(MONDE).filter(n=>n!=='France'&&n!=='Fr. S. Antarctic Lands'&&![AFRIQUE,AMERIQUE,EUROPE,OCEANIE].some(l=>l.includes(n)));
  // Le tracé « France » contient la Guyane (premier morceau), puis l'hexagone et la Corse.
  const bouts=MONDE.France.split('M').slice(1),HEXA='M'+bouts.slice(1).join('M'),GUYANE='M'+bouts[0];
  const trait='stroke="#fff" stroke-width=".3"';
  const pays=(d,c)=>p(d,c,trait);
  const P=(a,b)=>xy(a,b);

  // ── 1. Planisphère ──
  const AMC='#F0C987',EUC='#9CC3E6',AFC='#F3A98A',ASC='#BFD98F',OCC='#D3B2E0';
  const clip=(x,w,h,c)=>`<svg x="${x}" y="0" width="${w}" height="${h}" viewBox="${x} 0 ${w} ${h}" style="width:${w}px;height:${h}px;max-width:none;margin:0;border-radius:0">${c}</svg>`;
  const continents=noms=>{
    const N=[['Amérique',78,58],['Europe',187,50],['Afrique',188,90],['Asie',262,58],['Océanie',297,132],['Antarctique',170,193]],
      O=[['Pacifique',36,136],['Atlantique',129,76],['Indien',243,128],['Arctique',218,11],['Austral',222,169]];
    return svg(200,r(0,0,340,200,'#CFE6F4')+`<g transform="translate(0 10)">${terre({[AMC]:AMERIQUE,[AFC]:AFRIQUE,[ASC]:ASIE,[OCC]:OCEANIE,[EUC]:EUROPE})+pays(GUYANE,AMC)+pays(HEXA,EUC)+clip(150,76.7,160,pays(MONDE.Russia,EUC))}</g>`
      +p('M0 187Q40 178 92 184L112 175L120 177L124 185Q170 181 200 179T300 179Q325 180 340 184V200H0Z','#fff','stroke="#9FB4C4" stroke-width="1"')
      +lig('M0 103.6H340','#B3261E',1.5,'stroke-dasharray="5 4"')+(noms?tx(27,100,'équateur',10,'#B3261E'):'')
      +(noms?N.map(([s,x,y])=>tx(x,y,s,s==='Europe'?10:12)).join('')+O.map(([s,x,y])=>tx(x,y,s,11,'#1F5C85')).join('')
        :N.map(([,x,y],i)=>n7(i+1,x,y-4)).join('')),
      noms?'Planisphère avec le nom des six continents et des cinq océans':'Planisphère : les continents sont numérotés de 1 à 6');};
  const AIRES=[['#E8743B','Maghreb',[0,31]],['#F2C14E','Afrique subsaharienne',[20,4]],['#5B8DC9','Amérique du Nord',[-102,46]],['#4F9A5B','Amérique du Sud',[-57,-12]],['#C9544F','Asie de l’Est',[105,36]],['#8A63B5','Asie du Sud-Est',[114,2]],['#3FA7A0','Europe',[17,50]],['#D97FB0','Océanie',[134,-25]]];
  const aires=monde({[AIRES[0][0]]:MAGHREB,[AIRES[1][0]]:SUBSAH,[AIRES[2][0]]:AM_NORD,[AIRES[3][0]]:AM_SUD,[AIRES[4][0]]:ASIE_EST,[AIRES[5][0]]:ASIE_SE,[AIRES[6][0]]:EUROPE,[AIRES[7][0]]:OCEANIE},
    pays(HEXA,AIRES[6][0])+pays(GUYANE,AIRES[3][0])+AIRES.map(([,,q],i)=>n7(i+1,...P(...q))).join(''),'Planisphère avec huit aires régionales numérotées');
  const pt=(a,b)=>rond(...P(a,b),2.6,'#B3261E','stroke="#fff" stroke-width=".8"');
  const vers=(a,b,x,y)=>lig(`M${P(a,b).join(' ')}L${x} ${y}`,'#B3261E',1);
  const ultramarins=monde({},pays(HEXA+GUYANE,'#B3261E')+vers(-61.6,16.2,128,61)+vers(-61,14.6,137,78)+vers(-53,4,141,97)+vers(55.5,-21.1,232,128)+vers(45.1,-12.8,231,104)+vers(-149.5,-17.6,45,104)+vers(165.5,-21.3,321,133)+vers(2,46.5,153,36)
    +pt(-61.6,16.2)+pt(-61,14.6)+pt(55.5,-21.1)+pt(45.1,-12.8)+pt(-149.5,-17.6)+pt(165.5,-21.3)
    +n7(1,151,35)+n7(2,130,59)+n7(3,140,77)+n7(4,145,97)+n7(5,236,130)+n7(6,236,103)+n7(7,49,101)+n7(8,319,137),'Planisphère avec huit territoires français numérotés');

  // ── 2. Se nourrir ──
  const B=['#8FC7B0','#F0C04F','#F08A4B','#B98BC9','#B58A5E'];
  const em=(q,e,s=13)=>rond(q[0],q[1],8.5,'#fff','opacity=".85"')+emoji(q[0],q[1]+s*.36,e,s);
  const base=monde({[B[3]]:SUBSAH,[B[0]]:ASIE_EST.concat(ASIE_SE,['India','Madagascar']),[B[1]]:EUROPE.concat(MAGHREB,['Canada','United States of America']),[B[2]]:EST_SUD.concat('Mexico'),[B[4]]:['Peru','Bolivia','Ecuador']},
    pays(HEXA,B[1])+em(P(105,34),'🍚')+em(P(114,2),'🍚')+em(P(79,22),'🍚')+em(P(51,-19),'🍚')+em(P(-100,47),'🌾')+em(P(10,50),'🌾')+em(P(1,31),'🌾')+em(P(-102,23),'🌽')+em(P(35,-4),'🌽')+em(P(22,-29),'🌽')+em(P(4,12),'🍠')+em(P(19,-3),'🍠')+em(P(-70,-13),'🥔')+em(P(31,51),'🥔'),
    'Planisphère des aliments de base : riz, blé, maïs, manioc et pomme de terre');
  const soleil=(x,y,a)=>[...Array(10)].map((_,i)=>{const b=i*Math.PI/5;return lig(`M${(x+(a+3)*Math.cos(b)).toFixed(1)} ${(y+(a+3)*Math.sin(b)).toFixed(1)}L${(x+(a+8)*Math.cos(b)).toFixed(1)} ${(y+(a+8)*Math.sin(b)).toFixed(1)}`,'#E0A92E',2.5);}).join('')+rond(x,y,a,'#F7CF55','stroke="#C48F1C" stroke-width="1.5"');
  const nuage=(x,y,c='#9FB0C0')=>p(`M${x-20} ${y+8}a9 9 0 0 1 2 -17a13 13 0 0 1 24 -3a10 10 0 0 1 12 20Z`,c);
  const rizpl=(x,y)=>lig(`M${x} ${y}V${y-20}M${x} ${y}Q${x-3} ${y-12} ${x-8} ${y-17}M${x} ${y}Q${x+3} ${y-12} ${x+8} ${y-17}`,'#4F8A45',2);
  const mil=(x,y)=>lig(`M${x} ${y}V${y-44}M${x} ${y-12}Q${x+9} ${y-20} ${x+12} ${y-14}M${x} ${y-20}Q${x-9} ${y-28} ${x-12} ${y-22}`,'#8C8A3C',2.2)+`<ellipse cx="${x}" cy="${y-50}" rx="4.5" ry="12" fill="#B9853C" stroke="#7A5230"/>`;
  const climat=svg(188,r(0,0,168,158,'#DDEFFA')+r(172,0,168,158,'#FDF1D3')
    +soleil(34,32,13)+nuage(108,32)+lig('M94 48l-4 10M106 48l-4 10M118 48l-4 10M100 62l-4 10M112 62l-4 10','#3F7FB5',2)
    +r(0,112,168,46,'#7FB9DC')+r(0,108,168,6,'#9A7A4C')+[18,46,74,102,130,154].map(x=>rizpl(x,132)).join('')+[32,60,88,116,142].map(x=>rizpl(x,152)).join('')+lig('M8 140h12M58 138h10M84 138h10M110 140h10M8 153h12','#DDEFFA',1.6)
    +soleil(256,32,18)+r(172,122,168,36,'#D9B27C')+lig('M178 132l14 8l8 -6M214 128l6 12l16 4M262 130l10 10l-4 12M300 128l12 8l16 -4M232 152l10 -6','#A97C48',1.5)+[192,222,252,282,312].map(x=>mil(x,124)).join('')
    +tx(84,172,'Le riz',13)+tx(84,185,'chaleur et beaucoup d’eau',10.5)+tx(256,172,'Le mil',13)+tx(256,185,'supporte la sécheresse',10.5),'Une rizière pleine d’eau et un champ de mil sur un sol sec');
  const assiette=(x,y,a,e,s)=>rond(x,y,a,'#fff','stroke="#9AA3B5" stroke-width="2"')+rond(x,y,a-5,'#F7F7FB')+emoji(x,y+s*.36,e,s);
  const repas=svg(196,r(4,22,162,142,'#F3DFC0','rx="12" stroke="#B98A3E" stroke-width="2"')+r(174,22,162,142,'#DDEBF8','rx="12" stroke="#4C7FB0" stroke-width="2"')
    +tx(85,15,'Repas A',13)+tx(255,15,'Repas B',13)
    +assiette(44,58,24,'🍚',28)+tx(44,95,'riz')+assiette(100,58,24,'🥦',24)+tx(100,95,'légumes')+assiette(44,124,22,'🐟',24)+tx(44,159,'poisson')+emoji(96,133,'🍵',30)+tx(93,159,'thé')
    +lig('M140 44L146 138M150 44L152 138','#8B3A2B',3.5)+tx(135,159,'baguettes',10)
    +assiette(210,58,24,'🥖',26)+tx(210,95,'pain')+assiette(266,58,24,'🧀',24)+tx(266,95,'fromage')+assiette(210,124,22,'🥗',26)+tx(210,159,'salade')
    +p('M255 105H277L274 142H258Z','#EAF5FC',S)+p('M256.5 116H275.500L273.500 141H258.500Z','#8EC5E8')+tx(262,159,'eau')
    +lig('M308 44V60M313 44V60M318 44V60M308 60Q308 68 313 68Q318 68 318 60M313 68V138','#6D7688',3)+tx(305,159,'fourchette',10)
    +tx(170,184,'Point commun : une céréale, le riz ou le blé du pain',11.5,'#2F6239'),'Deux repas : riz, légumes, poisson, thé et baguettes ; pain, fromage, salade, eau et fourchette');

  // ── 3. Trop, assez, pas assez ──
  const malnut=svg(196,r(3,3,334,190,'#FFF1C9','rx="14" stroke="#C48F1C" stroke-width="2"')+tx(170,24,'MALNUTRITION : mal se nourrir',13)
    +r(10,36,104,150,'#F8D9D3','rx="10" stroke="#B3261E" stroke-width="2"')+tx(62,54,'SOUS-NUTRITION',11,'#8C1F1F')
    +assiette(62,96,32,'🍚',17)+tx(62,150,'on ne mange')+tx(62,164,'pas assez')
    +rond(170,96,32,'#fff','stroke="#9AA3B5" stroke-width="2"')+emoji(156,94,'🍔',23)+emoji(183,92,'🍟',23)+emoji(170,118,'🍩',21)+tx(170,150,'trop gras,')+tx(170,164,'trop sucré')
    +assiette(280,96,32,'🍝',28)+lig('M244 128a10 10 0 1 0 .1 0','#8A8496',1.6,'stroke-dasharray="3 3"')+lig('M316 128a10 10 0 1 0 .1 0','#8A8496',1.6,'stroke-dasharray="3 3"')+tx(244,142,'?',12,'#8A8496')+tx(316,142,'?',12,'#8A8496')+tx(280,164,'il manque des')+tx(280,178,'fruits, des légumes'),'La sous-nutrition est une partie de la malnutrition');
  const faim=svg(146,r(0,0,340,146,'#FBFAFF')+tx(170,17,'Dans le monde : environ 1 personne sur 13',12.5)+[...Array(13)].map((_,i)=>gens(20+i*25,66,i?'#4C7FB0':'#B3261E',!i)).join('')
    +lig('M10 77H330','#D9D5E6',1.5)+tx(170,94,'En Afrique : environ 1 habitant sur 5',12.5)+[...Array(5)].map((_,i)=>gens(120+i*25,140,i?'#4C7FB0':'#B3261E',!i)).join(''),'Treize personnes dont une souffre de la faim ; cinq habitants d’Afrique dont un souffre de la faim');
  const quatre=monde({'#2F7D3A':['United States of America'],'#C0504D':['Madagascar','Haiti']},pays(HEXA,'#2F7D3A')
    +rond(...P(-72.5,19),5,'none','stroke="#B3261E" stroke-width="2"')+lig(`M${P(2,48).join(' ')}L150 32`,'#2B2B3A',1)
    +et(50,83,'▲ États-Unis')+et(146,30,'▲ France')+et(137,77,'▼ Haïti')+et(272,118,'▼ Madagascar'),'Planisphère : États-Unis et France, ration très riche ; Haïti et Madagascar, ration insuffisante');

  // ── 4. Production ──
  const cab=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="14" fill="#C9722B" stroke="#7A3F14" stroke-width="1.5" transform="rotate(25 ${x} ${y})"/>`+lig(`M${x+5} ${y-11}Q${x-3} ${y} ${x-5} ${y+11}`,'#7A3F14',1.2);
  const pot=(x,y,c='#fff')=>p(`M${x-9} ${y-18}H${x+9}L${x+7} ${y}H${x-7}Z`,c,S)+r(x-10,y-21,20,4,'#4C7FB0',S)+r(x-7.5,y-13,15,7,'#9CC3E6');
  const lignes=[['Blé','🌾',[['farine','sac'],['pain','🍞'],['pâtes','🍝']]],['Lait','🥛',[['yaourt','pot'],['beurre','🧈'],['fromage','🧀']]],['Tomate','🍅',[['sauce','🥫'],['ketchup','bouteille']]],['Cacao','cab',[['chocolat','🍫']]]];
  const ic=(e,x,y)=>e==='cab'?cab(x,y-9):e==='pot'?pot(x,y+1):e==='sac'?p(`M${x-10} ${y+1}Q${x-13} ${y-12} ${x-6} ${y-18}L${x-8} ${y-22}H${x+8}L${x+6} ${y-18}Q${x+13} ${y-12} ${x+10} ${y+1}Z`,'#F3E8D0',S)+lig(`M${x-6} ${y-18}H${x+6}`,'#B98A3E',2):e==='bouteille'?p(`M${x-7} ${y+1}V${y-12}Q${x-7} ${y-16} ${x-3} ${y-18}V${y-22}H${x+3}V${y-18}Q${x+7} ${y-16} ${x+7} ${y-12}V${y+1}Z`,'#C5352B',S)+r(x-3,y-25,6,4,'#fff',S):emoji(x,y,e,24);
  const transfo=svg(246,r(4,4,92,238,'#E4F3DC','rx="10"')+r(148,4,188,238,'#FFF1C9','rx="10"')+tx(50,20,'agricole',12,'#2F6239')+tx(242,20,'transformé',12,'#7A5A08')
    +lignes.map(([n,e,l],i)=>{const y=56+i*54;return ic(e,50,y)+tx(50,y+16,n)+fleche(100,y-6,144,y-6)+l.map(([s,f],j)=>ic(f,182+j*60,y)+tx(182+j*60,y+16,s)).join('');}).join(''),'Quatre produits agricoles et les produits transformés que l’on en tire');
  const bat=(x,y)=>r(x,y-28,46,28,'#E4DCCB',S)+p(`M${x} ${y-28}V${y-38}L${x+15} ${y-28}V${y-38}L${x+30} ${y-28}V${y-38}L${x+46} ${y-28}Z`,'#9A5A48',S)+r(x+36,y-50,6,18,'#B5A78F',S);
  const magasin=(x,y)=>r(x,y-30,48,30,'#F7F2E4',S)+[0,1,2,3,4,5].map(i=>r(x-2+i*8.7,y-38,8.7,9,i%2?'#fff':'#B3261E',S)).join('')+r(x+30,y-18,11,18,'#6B4A2B',S)+r(x+6,y-20,18,11,'#CFE6F4',S);
  const caseY=(x,y)=>r(x,y,96,86,'#F1F0F8','rx="10"');
  const yaourt=svg(202,caseY(4,10)+caseY(122,10)+caseY(240,10)+caseY(4,112)+caseY(122,112)+caseY(240,112)
    +maison(56,52,34,24,'#C98B6B','#8A5A44')+emoji(33,76,'🐄',28)+tx(52,90,'la ferme')
    +camion(148,72,'#EAF5FC',emoji(162,64,'❄️',12))+tx(170,90,'le transport')
    +bat(265,72)+tx(288,90,'la laiterie')
    +pot(270,172)+pot(290,172)+pot(310,172)+tx(290,192,'la mise en pot',10.5)
    +camion(124,174,'#EAF5FC',emoji(138,166,'❄️',12))+magasin(169,174)+tx(170,192,'la livraison')
    +gens(40,174,'#4C6A92')+pot(68,172)+tx(52,192,'chez toi')
    +fleche(101,48,121,48)+fleche(219,48,239,48)+fleche(290,97,290,111)+fleche(239,148,219,148)+fleche(121,148,101,148)
    +num(1,14,18)+num(2,132,18)+num(3,250,18)+num(4,250,120)+num(5,132,120)+num(6,14,120),'Six étapes de la fabrication du yaourt, de la ferme à la maison');
  const provenance=zone([-95,62,125,-35],{'#F3B27A':['Spain','Morocco'],'#B98BC9':["Côte d'Ivoire",'Ghana'],'#C9A27E':['Brazil','Vietnam'],'#F2DC6B':['Ecuador']},pos=>{
    const F=pos(2.5,46.5),f=(a,b,c,k)=>fleche(...pos(a,b),...c,'#B3261E',k,2),k=340/(P(125,0)[0]-P(-95,0)[0]),o=P(-95,62);
    return `<g transform="scale(${k}) translate(${-o[0]} ${-o[1]})">${pays(HEXA,'#2F7D3A')}</g>`
      +f(-57,18,pos(-4,48),-10)+f(-73,4,pos(-5,47),-16)+f(-43,-5,pos(-2,44),6)+f(-4,12,pos(1,42.5),3)+f(-6,35,pos(0,43),3)+f(102,18,pos(7,45),12)+f(78,32,pos(8,48),8)
      +rond(...pos(-61,15),3,'#F2DC6B','stroke="#4A4036"')+[[-63,11,'🍌'],[-78,-2,'🍌'],[-48,-11,'☕'],[107,13,'☕'],[-4,5,'🍫'],[-10,33,'🍊'],[84,30,'🍚']].map(([a,b,e])=>em(pos(a,b),e,15)).join('')
      +et(pos(-22,54)[0],pos(0,54)[1],'France');},'Carte : bananes, café, cacao, oranges et riz arrivent en France');

  // ── 5. Inégalités ──
  const visage=(x,y,o,h)=>rond(x,y,21,'#E8BE98',S)+p(`M${x-21} ${y-2}Q${x-22} ${y-25} ${x} ${y-24}Q${x+22} ${y-25} ${x+21} ${y-2}Q${x+12} ${y-14} ${x} ${y-13}Q${x-12} ${y-14} ${x-21} ${y-2}Z`,h)+[-8,8].map(d=>`<ellipse cx="${x+d}" cy="${y}" rx="5.500" ry="4.500" fill="#fff" stroke="#4A4036"/>`+rond(x+d,y,3.2,o)).join('')+lig(`M${x-6} ${y+10}Q${x} ${y+15} ${x+6} ${y+10}`,'#4A4036',1.6);
  const hopital=(x,y)=>r(x,y-34,40,34,'#fff',S)+r(x+15,y-12,10,12,'#6A9CC4',S)+lig(`M${x+20} ${y-30}v12M${x+14} ${y-24}h12`,'#B3261E',3.5);
  const diffIneg=svg(166,r(3,3,150,160,'#E4F3DC','rx="12"')+r(159,3,178,160,'#F8E1CF','rx="12"')+tx(78,22,'Une différence',13)+tx(248,22,'Une inégalité',13)
    +visage(44,78,'#3F7FB5','#8A5A2E')+visage(112,78,'#6B3F1D','#3A2A20')+tx(44,120,'yeux bleus')+tx(112,120,'yeux marron')+tx(78,150,'pas d’avantage',11.5,'#2F6239')
    +perso(184,86,'#4C6A92')+fleche(202,62,226,62,'#2F7D3A')+hopital(232,84)+tx(302,58,'peut se')+tx(302,71,'soigner')
    +perso(184,148,'#A8761E')+lig('M202 124H242','#8A8496',2.5,'stroke-dasharray="4 5"')+lig('M248 116l16 16M264 116l-16 16','#B3261E',4)+tx(302,120,'ne peut pas')+tx(302,133,'se soigner'),'Une différence : la couleur des yeux. Une inégalité : pouvoir se soigner ou non');
  const NV=['#2F7D3A','#F2C14E','#C0704D'];
  const niveaux=monde({[NV[0]]:EUROPE.concat('Canada','United States of America','Japan','Australia'),[NV[1]]:ASIE_EST.filter(x=>x!=='Japan').concat(ASIE_SE,AM_SUD,MAGHREB),[NV[2]]:SUBSAH},pays(HEXA,NV[0])+pays(GUYANE,NV[1])
    +[[-100,47],[14,50],[138,37],[134,-25]].map(q=>n7(1,...P(...q))).join('')+[[104,35],[114,2],[-57,-12],[1,30]].map(q=>n7(2,...P(...q))).join('')+n7(3,...P(20,4)),'Planisphère du niveau de vie moyen : 1 élevé, 2 situations variées, 3 souvent faible');
  const baraque=(x,y,c,d)=>r(x,y,22,15,c,S)+p(`M${x-2} ${y}L${x+24} ${y-4}V${y+1}H${x-2}Z`,'#8B8C94',S)+r(x+(d?3:13),y+4,6,11,'#5A4330')+r(x+(d?13:3),y+4,6,5,'#F7E9B4',S);
  const tourI=(x,y,w,h,c)=>r(x,y-h,w,h,c,S)+[...Array(Math.floor((h-14)/13))].map((_,i)=>r(x+4,y-h+7+i*13,w-8,6,'#6A9CC4')+lig(`M${x-2} ${y-h+15+i*13}H${x+w+2}`,'#4A4036',1.6)).join('')+r(x+w/2-4,y-10,8,10,'#4A4036');
  const BC=['#D98F6B','#E3B873','#B9C48A','#C97F6B','#9FB8C9'];
  const rio=svg(216,r(0,0,340,216,'#DDEFFA')+p('M0 54Q60 20 120 60T190 190H0Z','#8DB26F')+r(0,180,340,36,'#D5CDBB')
    +[[6,66],[32,58],[60,66],[88,80],[4,92],[30,86],[58,94],[86,106],[114,112],[6,118],[34,114],[62,122],[92,132],[122,138],[4,144],[32,142],[60,148],[90,158],[120,164],[6,166],[34,166],[62,170]].map(([x,y],i)=>baraque(x,y,BC[i*3%5],i%2)).join('')
    +tourI(198,182,34,136,'#F7F2E4')+tourI(244,182,38,154,'#fff')+tourI(294,182,34,120,'#F7F2E4')
    +`<ellipse cx="216" cy="196" rx="15" ry="5" fill="#4FA8D0" stroke="#fff" stroke-width="2"/>`+arbre(240,188)+arbre(288,188)+arbre(330,188)
    +lig('M168 26V208','#B3261E',2,'stroke-dasharray="6 5"')+num(1,132,62)+num(2,186,62)+num(3,188,197),'À Rio de Janeiro, des maisons fragiles serrées sur une colline, tout près d’immeubles de luxe');

  // ── 6. L'eau ──
  const gout=(x,y,s,c,o='')=>p(`M${x} ${y-s}Q${x+s*.85} ${y} ${x+s*.6} ${y+s*.45}A${s*.72} ${s*.72} 0 0 1 ${x-s*.6} ${y+s*.45}Q${x-s*.85} ${y} ${x} ${y-s}Z`,c,o);
  const cent=svg(164,r(0,0,340,164,'#FBFAFF')+tx(170,16,'Toute l’eau de la Terre, en 100 gouttes',12.5)+[...Array(100)].map((_,i)=>gout(18+(i%20)*16,36+Math.floor(i/20)*20,8,i>96?'#fff':'#3F7FB5',i>96?'stroke="#B3261E" stroke-width="2.200"':'')).join('')
    +gout(40,146,8,'#3F7FB5')+tx(54,149,'eau salée',12,'#2B2B3A','start')+gout(156,146,8,'#fff','stroke="#B3261E" stroke-width="2.200"')+tx(170,149,'eau douce : moins de 3',12,'#2B2B3A','start'),'Sur cent gouttes, moins de trois sont de l’eau douce');
  const unQuatre=svg(112,r(0,0,340,112,'#FBFAFF')+tx(170,18,'Environ 1 personne sur 4 n’en a pas',13)
    +[60,124,188].map(x=>gens(x,76,'#4C7FB0')+gout(x+18,58,7,'#3F9BD0')).join('')+gens(262,76,'#B3261E',true)+gout(286,58,7,'#fff','stroke="#8A8496" stroke-width="1.500"')+lig('M279 66L293 48','#B3261E',2.5)
    +tx(130,97,'eau potable sûre à la maison',11)+tx(277,97,'non',12,'#B3261E'),'Trois personnes sur quatre ont une eau potable sûre chez elles, une ne l’a pas');
  const seau=(x,y)=>p(`M${x-6} ${y-10}H${x+6}L${x+4} ${y}H${x-4}Z`,'#4C7FB0',S)+lig(`M${x-6} ${y-10}Q${x} ${y-20} ${x+6} ${y-10}`,'#4A4036',1.5);
  const puits=(x,y)=>r(x,y-16,34,16,'#BDB6A8',S)+lig(`M${x+3} ${y-16}V${y-40}M${x+31} ${y-16}V${y-40}`,'#6B4A2B',3)+p(`M${x-3} ${y-38}L${x+17} ${y-50}L${x+37} ${y-38}Z`,'#9A5A48',S)+lig(`M${x+17} ${y-38}V${y-20}`,'#4A4036',1.5)+lig(`M${x+3} ${y-8}H${x+31}`,'#8B8376',1.2);
  const deuxJ=svg(222,r(0,0,340,104,'#DDEBF8')+r(0,92,340,12,'#C9CCD6')+r(0,110,340,112,'#FBEBC8')+r(0,198,340,24,'#E0C38C')
    +tx(10,18,'En ville, en France',12.5,'#2B2B3A','start')+r(70,44,64,48,'#F7F2E4',S)+p('M62 44L102 24L142 44Z','#9A5A48',S)
    +lig('M78 66H92V72','#6D7688',5)+lig('M84 66V60','#6D7688',3)+gout(92,80,4,'#3F9BD0')+r(80,85,22,5,'#fff',S)+perso(119,92,'#4C6A92')+emoji(208,70,'⏱️',32)+tx(270,58,'quelques')+tx(270,72,'secondes')
    +tx(10,128,'Dans un village sans eau courante',12.5,'#2B2B3A','start')+maison(20,178,36,22,'#D9A066','#A98A4A')+puits(290,200)+lig('M66 208H282','#A97C48',3,'stroke-dasharray="7 6"')+perso(128,202,'#A8761E','','#A97B55','#2B2019')+seau(148,202)+perso(90,202,'#8C4F6B','','#A97B55','#2B2019')+seau(70,202)
    +fleche(186,178,232,178)+horloge(264,150,15,30)+tx(192,146,'parfois plus de')+tx(192,160,'30 min par trajet',10.5),'En ville, l’eau est au robinet ; dans un village sans eau courante, il faut marcher jusqu’au puits');

  // ── 7. Santé, école ──
  const bx=a=>16+a*3.4;
  const vie=svg(158,r(0,0,340,158,'#FBFAFF')+[0,20,40,60,80].map(a=>lig(`M${bx(a)} 14V136`,'#D9D5E6',1)+tx(bx(a),150,a,10.5,'#555')).join('')+tx(bx(91),150,'ans',10.5,'#555')
    +tx(16,24,'France',12,'#2B2B3A','start')+r(16,30,83*3.4,26,'#4C7FB0','rx="4"')+tx(154,48,'environ 83 ans',13,'#fff')
    +tx(16,82,'Certains pays d’Afrique subsaharienne',11.5,'#2B2B3A','start')+r(16,88,60*3.4,26,'#F8D9D3','rx="4" stroke="#B3261E" stroke-width="2" stroke-dasharray="5 4"')+tx(118,106,'moins de 60 ans',13,'#8C1F1F')
    +lig(`M${bx(60)+4} 101H${bx(83)}M${bx(83)} 62V108M${bx(60)+4} 95V107`,'#2F7D3A',2)+tx(262,121,'plus de 20 ans',10.5,'#2F6239')+tx(262,133,'d’écart',10.5,'#2F6239'),'Espérance de vie : environ 83 ans en France, moins de 60 ans dans certains pays');
  const ecole=(x,y)=>r(x,y-34,74,34,'#F3DFC0',S)+p(`M${x-4} ${y-34}L${x+37} ${y-56}L${x+78} ${y-34}Z`,'#9A5A48',S)+r(x+30,y-18,14,18,'#6B4A2B',S)+[8,54].map(d=>r(x+d,y-24,12,12,'#6A9CC4',S)).join('')+lig(`M${x+37} ${y-55}V${y-70}`,'#4A4036',2)+p(`M${x+37} ${y-70}l12 4l-12 4Z`,'#4C7FB0');
  const unSix=svg(150,r(0,0,340,150,'#EEF5E6')+r(0,126,340,24,'#CFE0BE')+tx(170,17,'Environ 1 enfant ou jeune sur 6 n’y va pas',13)
    +ecole(14,128)+fleche(122,112,100,112,'#2F7D3A')+[140,166,192,218,244].map(x=>gens(x,130,'#4C7FB0')).join('')+gens(306,130,'#B3261E',true)+lig('M272 60V140','#8A8496',2,'stroke-dasharray="5 5"')+tx(192,68,'vont à l’école')+tx(306,68,'n’y va')+tx(306,81,'pas'),'Cinq enfants vont à l’école, un n’y va pas');
  const noeud=(x,y,e,s,c)=>rond(x,y,31,c,'stroke="#4A4036" stroke-width="1.500"')+emoji(x,y+2,e,24)+tx(x,y+19,s,12);
  const lie=svg(214,r(0,0,340,214,'#FBFAFF')+fleche(142,62,76,140)+fleche(198,62,264,140)+fleche(90,168,248,168)
    +noeud(170,38,'💧','l’eau','#DDEBF8')+noeud(56,168,'🏥','la santé','#F8E1CF')+noeud(284,168,'🏫','l’école','#FFF1C9')
    +et(70,92,'eau non potable')+et(70,110,'on tombe malade')+et(272,92,'eau à chercher')+et(272,110,'retard en classe')+et(170,161,'malade :')+et(170,182,'classe manquée'),'L’accès à l’eau, à la santé et à l’école sont liés par des flèches');

  // ── 8. Déplacements ──
  const cercles=svg(196,r(0,0,340,196,'#DDEBF8')+rond(8,120,212,'#FFF1C9','stroke="#C48F1C" stroke-width="1.500" stroke-dasharray="6 4"')+rond(8,120,112,'#CDE8C0','stroke="#4F8A45" stroke-width="1.500" stroke-dasharray="6 4"')
    +maison(8,122,26,18)
    +tx(6,40,'Chaque jour',11,'#2F6239','start')+tx(6,60,'école,',10.5,'#2B2B3A','start')+tx(6,73,'boulangerie',10.5,'#2B2B3A','start')+emoji(56,106,'🚶',22)+emoji(88,106,'🚲',22)+emoji(74,140,'🚌',22)+emoji(64,174,'🚗',22)
    +tx(163,70,'Chaque',11,'#7A5A08')+tx(163,84,'semaine',11,'#7A5A08')+tx(168,100,'sport, courses',10)+emoji(146,130,'🚗',22)+emoji(184,130,'🚌',22)+emoji(146,162,'🚇',22)+emoji(180,162,'🚲',22)
    +tx(278,34,'Quelques fois',11,'#1F4F7A')+tx(278,48,'par an',11,'#1F4F7A')+tx(282,66,'vacances',10.5)+emoji(258,102,'🚆',24)+emoji(302,102,'🚗',24)+emoji(260,148,'✈️',24)+emoji(302,148,'🚢',24),'Trois zones autour de la maison : chaque jour tout près, chaque semaine plus loin, quelques fois par an très loin');
  const modes=[['à pied','🚶',11,'#4F8A45'],['en voiture','🚗',8,'#C0504D'],['en bus','🚌',4,'#D99A2B'],['à vélo','🚲',2,'#4C7FB0']];
  const barres=svg(226,r(0,0,340,226,'#FBFAFF')+[0,2,4,6,8,10,12].map(v=>lig(`M36 ${176-v*13}H332`,'#E3E0EC',1)+tx(22,180-v*13,v,10.5,'#555')).join('')
    +modes.map(([s,e,n,c],i)=>{const x=72+i*74;return [...Array(n)].map((_,k)=>r(x-20,176-(k+1)*13,40,13,c,'stroke="#fff" stroke-width="1.500"')).join('')+tx(x,170-n*13,n,14)+emoji(x,200,e,20)+tx(x,218,s,11);}).join('')+lig('M36 176H332','#4A4036',2)+tx(226,18,'1 carreau = 1 élève',11,'#555'),'Graphique en barres : 11 élèves à pied, 8 en voiture, 4 en bus, 2 à vélo');
  const ailleurs=monde({'#F0C987':SUBSAH,'#F08A4B':['Netherlands','Japan','Vietnam']},pays(GUYANE,'#F08A4B')
    +lig(`M${P(5.5,52.3).join(' ')}L156 30`,'#4A4036',1)+lig(`M${P(108,14).join(' ')}L292 84`,'#4A4036',1)+lig(`M${P(139.7,35.7).join(' ')}L318 46`,'#4A4036',1)+lig(`M${P(-53,4).join(' ')}L146 88`,'#4A4036',1)
    +[[152,28,'🚲',1],[320,44,'🚆',2],[296,86,'🛵',3],[190,96,'🚶',4],[146,92,'🛶',5]].map(([x,y,e,n])=>rond(x,y,11,'#fff','stroke="#4A4036"')+emoji(x,y+5,e,14)+n7(n,x-(n===5?15:n===2?17:n===3?0:17),n===3?y+18:y)).join(''),'Planisphère : vélo, train, scooter, marche et pirogue dans cinq endroits du monde');

  // ── 9. Transports ──
  const infra=svg(262,r(0,0,340,262,'#DCEBC8')+p('M212 0H340V120H304V210H258V120H212Z','#8EC5E8')
    +r(8,56,186,16,'#8B8C94',S)+lig('M16 64H186','#fff',2,'stroke-dasharray="10 8"')+r(14,22,12,34,'#E4DCCB',S)+p('M8 22L12 10H28L32 22Z','#6A9CC4',S)+r(34,36,50,20,'#E4DCCB',S)+emoji(140,48,'✈️',28)
    +r(200,56,24,62,'#B5A78F',S)+lig('M212 78V34H240M240 34V50M212 46L224 34','#B3261E',3)+r(203,60,14,10,'#D99A2B',S)+r(203,72,14,10,'#4C7FB0',S)+emoji(284,66,'🚢',40)
    +maison(18,90,42,24,'#F3DFC0','#8A5A44')+rond(39,97,5,'#fff',S)+lig('M39 97V94M39 97H41','#4A4036',1)+lig('M8 120H196M8 126H196','#5A4330',2)+[...Array(17)].map((_,i)=>lig(`M${14+i*11} 117V129`,'#8C6B4A',2.5)).join('')+emoji(120,124,'🚆',30)
    +r(0,140,340,30,'#8B8C94')+lig('M0 155H340','#fff',2,'stroke-dasharray="12 9"')+emoji(160,163,'🚗',22)+emoji(282,161,'🚗',20)
    +[...Array(5)].map((_,i)=>r(62,142+i*6,26,3.5,'#fff')).join('')
    +r(0,172,340,14,'#7FB98A')+lig('M0 179H340','#fff',1.2,'stroke-dasharray="5 5"')+emoji(210,186,'🚲',20)
    +r(0,188,340,12,'#DAD6CC')+r(258,186,46,2,'#8B8C94')+r(252,135,58,6,'#C9C4BA',S)+r(252,199,58,6,'#C9C4BA',S)+emoji(128,200,'🚶',20)
    +r(0,210,340,52,'#A98A68')+r(0,224,340,28,'#4A4650',S)+lig('M0 249H340','#C9C4BA',2)+emoji(96,248,'🚇',24)+emoji(122,248,'🚇',24)+p('M20 200H46L62 224H36Z','#E4DCCB',S)+lig('M26 206H50M31 212H54M35 218H58','#4A4036',1.3)
    +num(1,104,30)+num(2,246,92)+num(3,80,106)+num(4,322,134)+num(5,236,178)+num(6,170,238)+num(7,46,160)+num(8,108,193),'Paysage avec huit infrastructures de transport numérotées');
  const rte=(y,e,min,txt,c)=>r(44,y,210,9,'#C9C4BA','rx="4"')+r(44,y,210,9,c,'rx="4" opacity=".55"')+maison(10,y-8,24,16)+r(260,y-12,28,20,'#F3DFC0',S)+p(`M256 ${y-12}L274 ${y-24}L292 ${y-12}Z`,'#9A5A48',S)+r(270,y-2,8,10,'#6B4A2B')+lig(`M274 ${y-23}V${y-34}`,'#4A4036',1.5)+p(`M274 ${y-35}l10 3.5l-10 3.5Z`,'#4C7FB0')+tx(274,y+20,'école',10.5)+tx(22,y+20,'maison',10.5)+emoji(150,y-3,e,26)+horloge(318,y-8,14,min)+tx(316,y+22,txt,11.5);
  const unKm=svg(150,r(0,0,340,150,'#FBFAFF')+fleche(150,16,46,16,'#3F6FA8')+fleche(150,16,254,16,'#3F6FA8')+et(150,20,'1 km')+rte(64,'🚶',15,'15 min','#4F8A45')+rte(124,'🚲',5,'5 min','#4C7FB0'),'Pour faire 1 kilomètre : 15 minutes à pied, 5 minutes à vélo');
  const PM=france(pos=>{const A=pos(2.35,48.86),L=pos(4.6,45.76),M=pos(5.37,43.3),v=(q,s,x,y)=>rond(...q,4.5,'#2B2B3A','stroke="#fff" stroke-width="1.500"')+et(x,y,s);
      return lig(`M${A[0]-2} ${A[1]}Q${L[0]-22} ${(A[1]+L[1])/2+8} ${L[0]-3} ${L[1]}T${M[0]-2} ${M[1]}`,'#B3261E',3)+lig(`M${A[0]+2} ${A[1]}Q${L[0]+8} ${(A[1]+L[1])/2} ${L[0]+5} ${L[1]}T${M[0]+2} ${M[1]}`,'#2F7D3A',3,'stroke-dasharray="6 4"')+v(A,'Paris',A[0]-30,A[1]-2)+v(M,'Marseille',M[0]-42,M[1]+10)+emoji(L[0]-28,L[1]-16,'🚗',20)+emoji(L[0]+24,L[1]-20,'🚄',20);},'Carte de France : Paris et Marseille reliées par la route et par le train')
    +`<div style="height:8px"></div>`+svg(82,r(0,0,340,82,'#FBFAFF')+[[8,'🚗',7.5,'#B3261E','environ 7 h 30'],[40,'🚄',3.1,'#2F7D3A','un peu plus de 3 h']].map(([y,e,h,c,s])=>emoji(18,y+19,e,20)+r(36,y+2,h*32,22,c,'rx="4"')+(h>5?tx(36+h*16,y+18,s,12.5,'#fff'):tx(42+h*32,y+18,s,12.5,'#2F6239','start'))).join('')+lig('M36 4V68','#4A4036',1.5)+[1,2,3,4,5,6,7].map(h=>lig(`M${36+h*32} 66V70`,'#4A4036',1.2)+tx(36+h*32,80,h+' h',10,'#555')).join('')+lig('M36 68H290','#4A4036',1.2),'Durée du trajet : environ 7 h 30 en voiture, un peu plus de 3 h en TGV');

  // ── 10. Usages d'Internet ──
  const maille=(pts,l,c='#4C7FB0')=>l.map(([a,b])=>lig(`M${pts[a].join(' ')}L${pts[b].join(' ')}`,c,2)).join('')+pts.map(q=>rond(...q,5,'#fff',`stroke="${c}" stroke-width="2.500"`)).join('');
  const reseau=svg(206,r(0,0,340,206,'#EEF4FB')
    +[[120,70,50,42],[170,52,170,34],[220,70,290,42],[120,136,50,160],[170,154,170,172],[220,136,290,160]].map(([a,b,c,d])=>lig(`M${a} ${b}L${c} ${d}`,'#4C7FB0',2)).join('')
    +maille([[120,70],[170,52],[220,70],[120,136],[170,154],[220,136]],[[0,1],[1,2],[2,5],[5,4],[4,3],[3,0],[0,5],[2,3],[1,4]])
    +r(132,90,76,22,'#fff','rx="6" stroke="#4C7FB0" stroke-width="2"')+tx(170,106,'INTERNET',13,'#1F4F7A')
    +[[40,36,'💻','ordinateur'],[170,26,'🖨️','imprimante'],[300,36,'📱','téléphone'],[40,160,'📺','télévision'],[170,182,'⌚','montre'],[300,160,'🎮','console']].map(([x,y,e,s])=>rond(x,y,20,'#fff','stroke="#9AA3B5"')+emoji(x,y+8,e,23)+(x===170?tx(200,y+5,s,10.5,'#2B2B3A','start'):tx(x<100?x+4:x-4,y+34,s,10.5))).join(''),'Des appareils reliés entre eux par un réseau, Internet');
  const reunion=zone([-58,58,128,-34],{},pos=>{const L=pos(4.8,45.8),R=pos(55.5,-21.1),k=340/(P(128,0)[0]-P(-58,0)[0]),o=P(-58,58);
    return `<g transform="scale(${k}) translate(${-o[0]} ${-o[1]})">${pays(HEXA,'#C0504D')}</g>`+lig(`M${L.join(' ')}Q${R[0]-8} ${L[1]+30} ${R.join(' ')}`,'#B3261E',3,'stroke-dasharray="7 5"')+rond(...L,4.5,'#2B2B3A','stroke="#fff" stroke-width="1.500"')+rond(...R,5,'#B3261E','stroke="#fff" stroke-width="1.500"')
      +et(L[0]-32,L[1]+2,'Lyon')+et(R[0]+46,R[1]+6,'La Réunion')+et(208,104,'environ 9 000 km')+heure(46,46,24,12)+et(46,88,'midi')+heure(296,118,24,3)+et(296,154,'15 heures');},'Carte : Lyon à midi et La Réunion à 15 heures, à environ 9 000 kilomètres');
  const page=(x,y,c)=>r(x,y,32,24,'#fff',S)+r(x,y,32,6,c,S)+lig(`M${x+5} ${y+12}H${x+27}M${x+5} ${y+18}H${x+20}`,'#9AA3B5',2);
  const wifi=svg(168,r(0,0,340,168,'#FBFAFF')+r(138,10,106,108,'#DDEBF8','rx="10"')+r(252,10,84,108,'#FFF1C9','rx="10"')
    +emoji(24,72,'📱',32)+lig('M42 52a14 14 0 0 1 0 20M48 46a22 22 0 0 1 0 32M54 40a30 30 0 0 1 0 44','#B3261E',2.5)
    +r(74,60,32,14,'#4A4650',S+' rx="3"')+lig('M80 60V46M100 60V46','#4A4650',2.5)+[80,86,92].map(x=>rond(x,67,1.8,'#7FE08A')).join('')+lig('M106 67H152','#4A4036',3)
    +maille([[154,67],[176,38],[178,96],[204,60],[226,34],[228,92]],[[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[1,4],[2,5]])+lig('M232 34H262M234 92H262','#4C7FB0',2)+page(262,20,'#C0504D')+page(296,50,'#4F8A45')+page(262,82,'#D99A2B')+lig('M209 60H296','#4C7FB0',2)
    +tx(24,98,'appareil')+tx(90,98,'box')+num(1,54,26)+num(2,191,16)+num(3,320,24)+tx(54,140,'le wifi',12.5)+tx(54,155,'sans fil',10.5)+tx(191,140,'Internet',12.5)+tx(191,155,'le réseau',10.5)+tx(294,140,'le Web',12.5)+tx(294,155,'les sites',10.5),'Le wifi relie l’appareil à la box, Internet est le réseau, le Web est l’ensemble des sites');

  // ── 11. Câbles et satellites ──
  const gratte=(x,y,w,h,c='#9FB0C8')=>r(x,y-h,w,h,c,S)+[...Array(Math.floor(h/11)-1)].map((_,i)=>lig(`M${x+4} ${y-h+9+i*11}H${x+w-4}`,'#F7E9B4',3)).join('');
  const message=svg(216,r(0,0,340,216,'#DDEFFA')+r(0,96,340,120,'#C9A77C')+p('M98 96H242Q236 176 212 184H128Q104 176 98 96Z','#5E9CC4')
    +gratte(6,96,18,54)+gratte(28,96,16,70)+gratte(70,96,16,44)+r(302,66,34,30,'#F3DFC0',S)+p('M298 66L319 48L340 66Z','#9A5A48',S)+lig('M262 96L270 50L278 96M266 72H274M264 84H276','#6B5A48',2.5)
    +emoji(322,91,'📷',18)+emoji(57,92,'📱',22)+emoji(170,92,'🚢',22)
    +lig('M312 96V124H252Q232 126 228 154T206 184H134Q114 184 110 154T88 124H57V98','#3A2A20',7)+lig('M312 96V124H252Q232 126 228 154T206 184H134Q114 184 110 154T88 124H57V98','#F2C230',3)
    +fleche(296,136,262,136)+fleche(192,172,150,172,'#fff')+fleche(82,136,62,136)
    +et(312,25,'Paris')+et(38,14,'New York')+et(170,122,'océan Atlantique')+tx(170,208,'fond de la mer',11)
    +num(1,290,76)+num(2,286,154)+num(3,170,154)+num(4,84,152)+num(5,57,58),'Coupe : une photo va de Paris à New York par des câbles sous terre et sous la mer');
  const cables=(()=>{const c=(l,k)=>lig('M'+l.map(q=>P(...q).join(' ')).join('L'),k||'#B3261E',1.8),A='#B3261E';
    return monde({},c([[-74,40],[-50,44],[-25,48],[-5,50]])+c([[-73,41],[-45,49],[-20,52.5],[-6,52]])+c([[-75,38],[-45,38],[-20,42],[-9,43.5]])
      +c([[-124,43],[-150,49],[-180,50]])+c([[180,50],[160,46],[142,40]])+c([[-122,36],[-150,37],[-180,36]])+c([[180,36],[160,34],[140,34]])+c([[-118,33],[-150,26],[-180,24]])+c([[180,24],[150,24],[123,26]])
      +c([[5.4,43.2],[10,38.5],[20,35.5],[32,31.5],[35,26],[39,19],[43.3,12.5],[52,12.5],[66,14],[78,6],[92,6],[98,5],[103.8,1.2]])+c([[39,19],[43.3,12.5],[58,8],[78,4],[94,4],[98,5]])
      +c([[103.8,1.2],[108,5],[112,12],[116,19],[122,27]])+c([[103.8,1.2],[107,-3],[113,-6]])+c([[103.8,1.2],[110,5],[118,15],[122,21]])
      +rond(...P(5.4,43.3),3,'#2B2B3A','stroke="#fff"')+rond(...P(103.8,1.3),3,'#2B2B3A','stroke="#fff"')
      +et(150,71,'Marseille')+lig(`M${P(5.4,43.3).join(' ')}L168 60`,'#2B2B3A',1)+et(252,104,'Singapour')
      +n7(1,...P(-38,46))+n7(2,...P(-152,37))+n7(2,...P(165,36))+n7(3,...P(62,11))+n7(4,...P(119,12)),'Planisphère des principales concentrations de câbles sous-marins, numérotées de 1 à 4');})();
  const parabole=(x,y,s=1)=>lig(`M${x} ${y}V${y-12}`,'#4A4036',3)+`<path d="M${x-9*s} ${y-26}Q${x-9*s} ${y-9} ${x+9*s} ${y-9}Z" fill="#fff" ${S}/>`+lig(`M${x-1*s} ${y-16}L${x+5*s} ${y-25}`,'#4A4036',1.5);
  const sat=(x,y)=>r(x-38,y-8,26,16,'#4C7FB0',S)+r(x+12,y-8,26,16,'#4C7FB0',S)+lig(`M${x-29} ${y-8}V${y+8}M${x-20} ${y-8}V${y+8}M${x+21} ${y-8}V${y+8}M${x+30} ${y-8}V${y+8}M${x-12} ${y}H${x+12}`,'#DDEBF8',1.2)+r(x-10,y-11,20,22,'#D9D5E6',S)+p(`M${x-7} ${y+11}Q${x} ${y+22} ${x+7} ${y+11}Z`,'#F2C230',S);
  const satellite=svg(226,r(0,0,340,92,'#22264A')+[[20,20],[62,54],[96,16],[212,12],[300,56],[322,18],[230,64],[40,74]].map(q=>rond(...q,1.3,'#fff')).join('')+p('M0 92Q170 66 340 92V226H0Z','#DDEFFA')+r(0,164,340,62,'#5E9CC4')
    +p('M0 226V156H92L112 226Z','#A9C58B')+p('M230 166Q268 140 306 166Z','#E2CFA3',S)+lig('M282 152Q284 138 280 128','#7A5230',3)+p('M280 130Q266 120 262 132Q272 128 280 130Q288 116 300 128Q288 126 280 130Z','#4F8A45')
    +sat(170,36)+maison(22,140,26,18)+parabole(78,158,1)+parabole(252,154,-1)+emoji(172,178,'🚢',28)
    +fleche(84,130,148,58,'#B3261E')+fleche(190,58,244,124,'#B3261E')+fleche(170,62,171,148,'#B3261E')
    +lig('M50 166H92Q110 170 116 208H220Q236 206 242 190','#3A2A20',5,'stroke-dasharray="none"')+p('M240 183l10 10M250 183l-10 10','none','stroke="#B3261E" stroke-width="4"')
    +tx(222,30,'satellite',11.5,'#fff','start')+num(1,100,150)+num(2,140,172)+num(3,318,152)+num(4,206,193),'Un satellite relie une antenne, un bateau et une petite île dont le câble est coupé');

  // ── 12. Inégal accès à Internet ──
  const troisQ=svg(116,r(0,0,340,116,'#FBFAFF')+tx(170,18,'Environ 3 personnes sur 4 dans le monde',12.5)+[56,122,188].map(x=>gens(x,78,'#4C7FB0')+emoji(x+19,68,'📱',18)).join('')+gens(276,78,'#B3261E',true)+tx(130,100,'utilisent Internet',12)+tx(276,100,'ne l’utilise pas',12,'#B3261E'),'Trois personnes sur quatre utilisent Internet, une ne l’utilise pas');
  const taux=svg(196,r(0,0,340,196,'#FBFAFF')+[['Europe, Amérique',90,'environ 90'],['Asie et Pacifique',80,'80'],['États arabes',74,'74'],['Afrique',42,'42']].map(([s,v,l],i)=>{const y=12+i*44;return tx(12,y+8,s,12,'#2B2B3A','start')+r(12,y+13,300,18,'#E9E6F1','rx="3"')+r(12,y+13,v*3,18,['#1F4F7A','#3F6FA8','#5B8DC9','#8FB4DC'][i],'rx="3"')+tx(12+v*3-8,y+27,l,13,i===3?'#1B2A3A':'#fff','end');}).join('')+[0,50,100].map(v=>tx(12+v*3,190,v,10.5,'#555')).join(''),'Habitants sur 100 qui utilisent Internet : environ 90 en Europe et en Amérique, 80 en Asie et Pacifique, 74 dans les États arabes, 42 en Afrique');
  const reseau5g=svg(206,r(0,0,340,206,'#DDEFFA')+p('M214 156L258 60L282 104L306 48L352 156Z','#9AA3B5',S)+p('M258 60L246 86L258 80L268 88L272 86ZM306 48L292 79L305 74L316 82L320 79Z','#fff')+r(0,150,340,56,'#CFE3B4')
    +gratte(4,154,22,62)+gratte(28,154,18,84)+gratte(50,154,22,54)+gratte(76,154,18,74,'#B8C4D6')+gratte(98,154,16,48)
    +antenne(15,92,16)+antenne(37,70,16)+antenne(61,100,16)+antenne(85,80,16)+antenne(105,106,13)
    +maison(138,140,22,14)+maison(184,144,20,13)+antenne(172,140,38)+ILLU.sillons(126,160,86,14,'#E9D27A')
    +antenne(262,142,36)+maison(290,140,20,13,'#D9A066','#6B4A2B')+[232,324].map(x=>arbre(x,146)).join('')
    +lig('M120 30V196M218 30V196','#8A8496',1.5,'stroke-dasharray="5 5"')
    +tx(58,190,'grande ville',12)+tx(169,190,'campagne',12)+tx(279,190,'montagne',12)+tx(58,20,'beaucoup',11,'#8C1F1F')+tx(169,20,'moins',11,'#8C1F1F')+tx(279,20,'moins',11,'#8C1F1F'),'Beaucoup d’antennes dans une grande ville, moins dans la campagne et la montagne');

  return {
    'planisphere-aires':[
      {id:'geo-cm1-continents',titre:'Six continents et cinq océans',avant:'Les continents et les océans',svg:continents(true),quiz:continents(false),note:'Au-dessus de l’équateur : l’hémisphère Nord. Au-dessous : l’hémisphère Sud. Le Pacifique est coupé en deux par les bords de la carte. La Russie s’étend sur l’Europe et l’Asie.'},
      {id:'geo-cm1-aires',titre:'Les aires régionales',avant:'Les aires régionales',svg:aires,legende:AIRES.map(a=>a[1]),note:'Carte simplifiée. En gris : les pays qui ne sont pas classés dans ce tableau.'},
      {id:'geo-cm1-territoires',titre:'La France dans le monde',avant:'Et la France',svg:ultramarins,legende:['La France hexagonale, en Europe','La Guadeloupe','La Martinique','La Guyane','La Réunion','Mayotte','La Polynésie française','La Nouvelle-Calédonie'],note:'Un point montre une île ou un groupe d’îles trop petit pour la carte.'}],
    'pratiques-alimentaires':[
      {id:'geo-cm1-aliments-base',titre:'Qui mange quoi, où ?',avant:'Des aliments de base différents',svg:base+cles([[B[0],'🍚 riz'],[B[1],'🌾 blé'],[B[2],'🌽 maïs'],[B[3],'🍠 manioc, mil, igname'],[B[4],'🥔 pomme de terre']]),note:'Carte simplifiée : une seule couleur par pays, mais on y mange plusieurs aliments. En Europe, on mange du blé et des pommes de terre. Dans l’est et le sud de l’Afrique, on mange aussi du manioc et du mil.'},
      {id:'geo-cm1-riz-mil',titre:'Le climat compte',avant:'Pourquoi ces différences',svg:climat},
      {id:'geo-cm1-deux-repas',titre:'Comparer deux repas',avant:'Des habitudes qui voyagent',svg:repas}],
    'nourriture-riches-pauvres':[
      {id:'geo-cm1-malnutrition',titre:'Trois façons de mal se nourrir',avant:'La ration alimentaire',svg:malnut,note:'La case rouge est dans la case jaune : la sous-nutrition est une forme de malnutrition.'},
      {id:'geo-cm1-faim',titre:'Combien de personnes ont faim ?',avant:'La faim dans le monde',svg:faim,note:'En rouge et entourées : les personnes qui souffrent de la faim (2025).'},
      {id:'geo-cm1-quatre-pays',titre:'Quatre pays à placer',avant:'Comparer des pays',svg:quatre+cles([['#2F7D3A','▲ ration très riche'],['#C0504D','▼ ration insuffisante']]),note:'Seuls les quatre pays du tableau sont coloriés.'}],
    'production-aliments':[
      {id:'geo-cm1-transformes',titre:'Du produit agricole au produit transformé',avant:"Du champ à l'assiette",svg:transfo},
      {id:'geo-cm1-yaourt',titre:'Le voyage du yaourt',avant:'La chaîne de production',svg:yaourt,legende:['Les vaches sont élevées et traites','Un camion réfrigéré transporte le lait','Le lait est chauffé, on ajoute des ferments','Le yaourt est mis en pot','Un camion livre le magasin','Tu l’achètes et tu le manges']},
      {id:'geo-cm1-provenance',titre:'Ils viennent de loin',avant:"D'où viennent les aliments que tu manges",svg:provenance,note:'🍌 Antilles françaises, Amérique du Sud · ☕ Brésil, Vietnam · 🍫 cacao de Côte d’Ivoire et du Ghana · 🍊 Espagne, Maroc · 🍚 Asie. Carte simplifiée : ces aliments viennent aussi d’autres endroits, et les flèches ne suivent pas les vraies routes.'}],
    'inegalites-monde':[
      {id:'geo-cm1-difference-inegalite',titre:'Différence ou inégalité ?',avant:"Qu'est-ce qu'une inégalité",svg:diffIneg},
      {id:'geo-cm1-niveau-vie',titre:'Le niveau de vie moyen',avant:'Des inégalités entre les régions',svg:niveaux,legende:['Niveau de vie moyen élevé','Situations variées selon les pays','Beaucoup de pays ont un niveau de vie moyen faible'],note:'Carte simplifiée, par grandes régions. En gris : les régions dont le cours ne parle pas. Chaque pays a aussi des riches et des pauvres.'},
      {id:'geo-cm1-rio',titre:'Dans la même ville : Rio de Janeiro',avant:'Des inégalités dans un même pays',svg:rio,legende:['Une favela : des maisons fragiles et serrées','Des immeubles de luxe, tout près','Une piscine'],note:'Dessin simplifié.'}],
    'acces-eau':[
      {id:'geo-cm1-eau-douce',titre:'Très peu d’eau douce',avant:"L'eau, indispensable",svg:cent,note:'Une grande partie de l’eau douce est gelée.'},
      {id:'geo-cm1-eau-un-sur-quatre',titre:'Qui a l’eau potable chez soi ?',avant:'Un accès très inégal',svg:unQuatre,note:'En 2024, plus de 2 milliards de personnes n’ont pas chez elles une eau potable sûre et disponible quand il le faut.'},
      {id:'geo-cm1-eau-journees',titre:'Le chemin jusqu’à l’eau',avant:'Deux journées différentes',svg:deuxJ}],
    'sante-education':[
      {id:'geo-cm1-esperance-vie',titre:'Comparer l’espérance de vie',avant:'Se soigner',svg:vie,note:'C’est une moyenne : certaines personnes vivent bien plus longtemps, d’autres moins.'},
      {id:'geo-cm1-ecole-un-sur-six',titre:'Qui va à l’école ?',avant:"Aller à l'école",svg:unSix,note:'Cela fait environ 273 millions d’enfants et de jeunes dans le monde.'},
      {id:'geo-cm1-tout-lie',titre:'L’eau, la santé et l’école',avant:'Tout est lié',svg:lie}],
    'deplacements-quotidiens':[
      {id:'geo-cm1-cercles-trajets',titre:'Plus c’est loin, moins on y va souvent',avant:'Le moment change',svg:cercles,note:'Les distances ne sont pas à l’échelle.'},
      {id:'geo-cm1-ailleurs',titre:'Se déplacer ailleurs dans le monde',avant:'Ailleurs dans le monde',svg:ailleurs,legende:['Pays-Bas : le vélo pour aller à l’école','Tokyo, au Japon : le train et le métro','Vietnam : la moto et le scooter','Campagnes d’Afrique subsaharienne : la marche','Guyane : la pirogue sur le fleuve'],note:'Ce sont des exemples : dans chaque pays, on utilise plusieurs modes.'},
      {id:'geo-cm1-enquete-classe',titre:'Comment viennent les 25 élèves ?',avant:'Faire une enquête',svg:barres,note:'11 + 8 + 4 + 2 = 25 élèves.'}],
    'transports-distances':[
      {id:'geo-cm1-infrastructures',titre:'Trouve les infrastructures',avant:'Transport et infrastructure',svg:infra,legende:['L’aéroport et sa piste','Le port','La gare et la voie ferrée','La route et le pont','La voie cyclable','Le métro : station et rails sous terre','Le passage piéton','Le trottoir'],note:'Les véhicules sont les transports. Les constructions sont les infrastructures.'},
      {id:'geo-cm1-un-kilometre',titre:'Même distance, pas le même temps',avant:'Deux façons de mesurer',svg:unKm,note:'À pied, à 4 km par heure. À vélo, à 12 km par heure.'},
      {id:'geo-cm1-paris-marseille',titre:'De Paris à Marseille',avant:'Deux façons de mesurer',svg:PM,note:'En rouge : la route, environ 775 km. En vert pointillé : le TGV. Trajets simplifiés.'}],
    'usages-internet':[
      {id:'geo-cm1-reseau',titre:'Internet, un réseau',avant:"Qu'est-ce qu'Internet",svg:reseau},
      {id:'geo-cm1-decalage',titre:'Loin, mais en direct',avant:'Communiquer avec le monde',svg:reunion,note:'Quand il est midi à Lyon en hiver, il est 15 heures à La Réunion : 3 heures de décalage.'},
      {id:'geo-cm1-wifi-web',titre:'Wifi, Internet et Web',avant:'Pièges fréquents',svg:wifi,legende:['Le wifi : une liaison sans fil entre ton appareil et la box','Internet : le réseau','Le Web : l’ensemble des sites que l’on visite grâce au réseau']}],
    'reseau-internet':[
      {id:'geo-cm1-trajet-message',titre:'Le voyage d’une photo',avant:"Le trajet d'un message",svg:message,legende:['La photo part par wifi ou par une antenne de téléphone','Elle suit des câbles sous terre jusqu’à la côte','Elle traverse l’océan dans un câble sous-marin','Elle suit d’autres câbles en Amérique','Elle s’affiche à New York'],note:'Dessin en coupe, sans échelle. Comme sur une carte, l’Amérique est à gauche.'},
      {id:'geo-cm1-satellite',titre:'Quand le câble ne suffit pas',avant:'Les satellites',svg:satellite,legende:['Une antenne envoie le signal vers le satellite','Un bateau en mer reçoit le signal','Une petite île isolée le reçoit aussi','Le câble de l’île est cassé'],note:'Dessin sans échelle : le satellite est en réalité bien plus loin.'},
      {id:'geo-cm1-carte-cables',titre:'Où y a-t-il le plus de câbles ?',avant:'Où sont concentrés',svg:cables,legende:['L’Atlantique Nord, entre l’Europe et l’Amérique du Nord','Le Pacifique, entre l’Amérique du Nord et l’Asie de l’Est','Entre l’Europe et l’Asie, par la Méditerranée, la mer Rouge et l’océan Indien','Autour de l’Asie du Sud-Est, près de Singapour'],note:'Tracés simplifiés. Il existe des centaines de câbles, ailleurs aussi. Les lignes du Pacifique sortent à gauche et reviennent à droite.'}],
    'inegalites-internet':[
      {id:'geo-cm1-trois-sur-quatre',titre:'Qui utilise Internet ?',avant:"Tout le monde n'est pas connecté",svg:troisQ},
      {id:'geo-cm1-taux-acces',titre:'Habitants sur 100 qui utilisent Internet',avant:"À l'échelle du monde",svg:taux,note:'Chiffres de 2026, environ. La barre entière représente 100 habitants.'},
      {id:'geo-cm1-antennes',titre:'Les antennes 5G en France',avant:"À l'échelle de la France",svg:reseau5g,note:'Dessin simplifié : le nombre d’antennes n’est pas réel. En outre-mer, l’équipement change d’un territoire à l’autre.'}],
  };
})();
