// Illustrations des cours d'histoire CE2 : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['histoire-ce2']=(function(){
  const {svg,r,p,num,S,arbre,maison,eglise,creneaux,tour,sillons,fleche,etiq,emoji,perso,cases,monde,france,xy}=ILLU;
  // Texte : taille, couleur, ancrage
  const T=(x,y,s,z=12,c='#2B2B3A',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="800" fill="${c}">${s}</text>`;
  const L=(d,c='#4A4036',w=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${o}/>`;
  const C=(x,y,q,f,o='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`;
  const zoom=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})">${c}</g>`;
  const ROUGE='#B3261E',VERT='#2F7D3A',BLEU='#3F6FA8';
  // Point à l'angle a (degrés, depuis le haut, sens des aiguilles) et à la distance q du centre.
  const pol=(cx,cy,q,a)=>[+(cx+q*Math.sin(a*Math.PI/180)).toFixed(1),+(cy-q*Math.cos(a*Math.PI/180)).toFixed(1)];
  const part=(cx,cy,q1,q2,a,b,f,o='stroke="#fff" stroke-width="2"')=>{const g=b-a>180?1:0,P=(q,z)=>pol(cx,cy,q,z).join(' ');
    return p(q1?`M${P(q2,a)}A${q2} ${q2} 0 ${g} 1 ${P(q2,b)}L${P(q1,b)}A${q1} ${q1} 0 ${g} 0 ${P(q1,a)}Z`:`M${cx} ${cy}L${P(q2,a)}A${q2} ${q2} 0 ${g} 1 ${P(q2,b)}Z`,f,o);};
  const scene=(h,y,ciel='#DDEFFA',sol='#CFE3B4')=>r(0,0,340,h,ciel)+r(0,y,340,h-y,sol);
  const livre=(x,y,c)=>r(x,y,22,7,c,S)+L(`M${x+4} ${y+3.5}H${x+18}`,'#fff',1.2);
  const feu=(x,y)=>p(`M${x-9} ${y}Q${x-12} ${y-11} ${x-3} ${y-20}Q${x-1} ${y-13} ${x+3} ${y-15}Q${x+12} ${y-8} ${x+9} ${y}Z`,'#E8792B')+p(`M${x-4} ${y}Q${x-5} ${y-7} ${x} ${y-11}Q${x+6} ${y-6} ${x+4} ${y}Z`,'#F7CF55')+L(`M${x-12} ${y+3}L${x+12} ${y-2}M${x-12} ${y-2}L${x+12} ${y+3}`,'#6B4A2B',4);
  const tente=(x,y,w,h)=>p(`M${x} ${y}L${x+w/2} ${y-h}L${x+w} ${y}Z`,'#C79A68',S)+p(`M${x+w*.38} ${y}L${x+w/2} ${y-h*.6}L${x+w*.62} ${y}Z`,'#4A3020')+L(`M${x+w/2-5} ${y-h-8}L${x+w/2} ${y-h}L${x+w/2+5} ${y-h-8}`,'#6B4A2B',2.5);
  const fen=(x,y,w=9,h=10)=>r(x,y,w,h,'#8EC5E8',S);

  // ── Calendrier ──
  const jours=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'],cj=['#F8D5C2','#FFE9A8','#D6EBC6','#CBE4F5','#DCD3F0','#F6CFE0','#E3DFD2'];
  const roue=svg(262,r(0,0,340,262,'#FBFAFF')+jours.map((j,i)=>{const a=i*360/7,m=a+180/7,q=pol(170,133,70,m);return part(170,133,26,104,a,a+360/7,cj[i])+T(q[0],q[1]-2,i+1,15,ROUGE)+T(q[0],q[1]+13,j,11.5);}).join('')
    +[0,120,240].map(d=>{const a=pol(170,133,115,d+10),b=pol(170,133,115,d+105);return fleche(...a,...b,BLEU,-38,3);}).join('')+T(170,131,'7',16)+T(170,145,'jours',11),'Roue des sept jours, de lundi à dimanche, puis de nouveau lundi');
  const ang=d=>(d-1)/365*360;
  const mois=[['janv.',31],['févr.',28],['mars',31],['avril',30],['mai',31],['juin',30],['juil.',31],['août',31],['sept.',30],['oct.',31],['nov.',30],['déc.',31]];
  const annee=(()=>{let d=1;const sais=[['Hiver','❄️',355-365,79,'#BBD9F2'],['Printemps','🌱',79,172,'#BFE3AC'],['Été','☀️',172,265,'#FFE08A'],['Automne','🍂',265,355,'#F3B98E']];
    return svg(320,r(0,0,340,320,'#FBFAFF')+mois.map(([m,n],i)=>{const a=ang(d),b=ang(d+n);d+=n;const q=pol(170,160,124,(a+b)/2);return part(170,160,98,152,a,b,i%2?'#EFEDF7':'#E2DEEF')+T(q[0],q[1],m,12)+T(q[0],q[1]+13,n===28?'28 ou 29':n,n===28?10:11,ROUGE);}).join('')
      +sais.map(([s,e,a,b,c])=>{const q=pol(170,160,62,(ang(a)+ang(b))/2);return part(170,160,0,96,ang(a),ang(b),c)+emoji(q[0],q[1],e,20)+T(q[0],q[1]+15,s,12);}).join('')
      +fleche(...pol(170,160,157,2),...pol(170,160,157,28),BLEU,-5,2.5),'Roue de l’année : douze mois autour, quatre saisons au centre');})();

  // ── Durées ──
  const horloge=(cx,cy,R,h,m,o={})=>{const a=(h%12+m/60)*30,b=m*6;
    return C(cx,cy,R,'#fff','stroke="#4A4036" stroke-width="3"')+(o.part===360?C(cx,cy,R-2,'#FFD36B'):o.part?part(cx,cy,0,R-2,0,o.part,'#FFD36B',''):'')
      +[...Array(60)].map((_,i)=>i%5&&R<60?'':L(`M${pol(cx,cy,R-3,i*6).join(' ')}L${pol(cx,cy,R-(i%5?6:9),i*6).join(' ')}`,'#4A4036',i%5?1:2)).join('')
      +(o.nb?[...Array(12)].map((_,i)=>{const q=pol(cx,cy,R-19,(i+1)*30);return T(q[0],q[1]+5,i+1,14);}).join(''):'')
      +(o.sans?'':L(`M${cx} ${cy}L${pol(cx,cy,R*.48,a).join(' ')}`,ROUGE,R>60?7:4,'stroke-linecap="round"')+L(`M${cx} ${cy}L${pol(cx,cy,R*.66,b).join(' ')}`,BLEU,R>60?4:3,'stroke-linecap="round"'))+C(cx,cy,R>60?5:3,'#2B2B3A');};
  const lire=svg(204,r(0,0,340,204,'#FBFAFF')+horloge(112,102,92,3,30,{nb:1})+num(1,142,97)+num(2,124,138)
    +r(222,44,104,42,'#2B2B3A','rx="8"')+T(274,73,'03:30',23,'#9BE8A4')+T(274,36,'le matin',12)+r(222,128,104,42,'#2B2B3A','rx="8"')+T(274,157,'15:30',23,'#9BE8A4')+T(274,120,'l’après-midi',12),'Horloge à aiguilles qui montre 3 h 30, et deux écrans : 03:30 et 15:30');
  const X=m=>20+m/90*300;
  const bonds=svg(152,r(0,0,340,152,'#FBFAFF')+L('M20 92H320','#4A4036',3)
    +[...Array(10)].map((_,i)=>L(`M${X(i*10)} 87V97`,'#4A4036',1.5)).join('')
    +[[0,20,'20 min',VERT,-16],[20,80,'1 h',BLEU,-24],[80,90,'10 min',ROUGE,-12]].map(([a,b,s,c,k])=>fleche(X(a),84,X(b),84,c,k,2.5)+T(Math.min((X(a)+X(b))/2,300),b-a>30?28:b-a>15?44:50,s,13,c)).join('')
    +[[0,'14 h 40',32],[20,'15 h',X(20)],[80,'16 h',X(80)-6],[90,'16 h 10',314]].map(([m,s,x],i)=>C(X(m),92,4.5,'#2B2B3A')+T(x,i===2?126:114,s,12)).join('')
    +T(160,144,'20 min + 1 h + 10 min = 1 h 30 min',13,ROUGE),'Ligne du temps de 14 h 40 à 16 h 10 avec trois bonds');
  const parts=svg(152,r(0,0,340,152,'#FBFAFF')+[[60,90,'15 min','un quart d’heure'],[170,180,'30 min','une demi-heure'],[280,360,'60 min','une heure']].map(([x,a,s,n])=>horloge(x,58,46,0,0,{part:a,sans:1})+T(x,124,s,15,ROUGE)+T(x,141,n,12)).join(''),'Trois cadrans coloriés : un quart, la moitié, tout le tour');

  // ── Siècles ──
  const unites=svg(262,r(0,0,340,262,'#FBFAFF')+[['Une décennie = 10 ans','1 an','#F3CE73','#F9E4AE'],['Un siècle = 10 décennies = 100 ans','10 ans','#8FC08A','#F3CE73'],['Un millénaire = 10 siècles = 1 000 ans','100 ans','#9CC3E6','#8FC08A']].map(([s,u,c,c1],i)=>{const y=26+i*88;
    return (i?p(`M20 ${y-56}H320L50 ${y}H20Z`,c1,'opacity=".28"'):'')+T(170,y-7,s,13)+[...Array(10)].map((_,k)=>r(20+k*30,y,30,32,i===0?c1:k?c:c1,'stroke="#4A4036" stroke-width="1.5"')+(i===2?T(35+k*30,y+20,'100',11):T(35+k*30,y+20,i?'10':'1',12))).join('');}).join('')+T(170,252,'Nombres dans les cases : des années',11,'#555'),'Dix ans font une décennie, dix décennies font un siècle, dix siècles font un millénaire');
  const siecle=svg(178,r(0,0,340,178,'#FBFAFF')+[[88,'17','89','17 + 1 = 18','XVIIIe siècle'],[252,'14','92','14 + 1 = 15','XVe siècle']].map(([x,a,b,c,d])=>r(x-62,14,60,46,'#FFF1C9',S)+T(x-32,47,a,28)+r(x+2,14,60,46,'#6D6A80',S)+T(x+32,47,b,28,'#A9A6BA')+L(`M${x+8} 18L${x+56} 56M${x+56} 18L${x+8} 56`,'#fff',2)+T(x+32,76,'je cache',11,'#555')+fleche(x-32,64,x-32,92)+T(x-4,110,c,17)+fleche(x-4,118,x-4,140)+T(x-4,160,d,16,ROUGE)).join('')+L('M170 10V168','#D0CCDC',2,'stroke-dasharray="4 4"'),'1789 : je cache 89, 17 plus 1 égale 18. 1492 : je cache 92, 14 plus 1 égale 15');
  const A=a=>170+a*.4;
  const avjc=svg(150,r(0,0,340,150,'#FBFAFF')+r(8,62,162,26,'#F3CE73')+r(170,62,156,26,'#9CC3E6')+p('M326 54L338 75L326 96Z','#9CC3E6')+T(75,79,'avant J.-C.',12)+T(254,79,'après J.-C.',12)
    +[-300,-200,-100,100,200,300].map(a=>L(`M${A(a)} 88V94`,'#4A4036',2)+T(A(a),107,Math.abs(a),11)).join('')+L('M170 44V98',ROUGE,3)+T(170,22,'point de départ : naissance',11,ROUGE)+T(170,36,'de Jésus-Christ',11,ROUGE)
    +C(A(-300),62,5,ROUGE)+T(A(-300)+2,50,'300 av. J.-C.',11)+C(A(-52),62,5,ROUGE)+L(`M${A(-52)} 62V116`,'#4A4036',1.5,'stroke-dasharray="3 2"')+T(A(-52),128,'52 av. J.-C.',11)
    +fleche(96,143,14,143,'#8A5A12')+T(50,136,'plus ancien',11,'#8A5A12')+fleche(244,143,326,143,BLEU)+T(286,136,'plus récent',11,BLEU),'Ligne du temps avant et après Jésus-Christ');

  // ── Générations ──
  const vie=svg(128,r(0,0,340,128,'#FFF9E8')+r(0,92,340,36,'#EFE3C0')+zoom(40,92,.55,perso(0,0,'#F2C230','','#E8BE98','#8A5A32'))+zoom(118,92,.95,perso(0,0,'#4F9A5B','','#E8BE98','#8A5A32'))+zoom(204,92,1.45,perso(0,0,'#3F6FA8','','#E8BE98','#8A5A32'))+zoom(292,92,1.35,perso(0,0,'#8C4F7A','','#E8BE98','#D8D8DC'))+L('M313 64V92','#6B4A2B',3)
    +fleche(16,102,328,102)+[[40,'bébé'],[118,'enfant'],[204,'adulte'],[292,'personne âgée']].map(([x,s])=>T(x-(x>290?4:0),121,s,11.5)).join(''),'Une personne grandit : bébé, enfant, adulte, personne âgée ; la flèche va dans un seul sens');
  const arbreG=svg(282,['#FFF1C9','#DDEBF8','#E4F3DC'].map((c,i)=>r(0,i*94,340,94,c)).join('')+num(1,170,16)+num(2,170,112)+num(3,108,206)
    +L('M70 56H114M92 56V104M46 120V104H138V120M226 56H270M248 56V104M202 120V104H294V120M148 158H192M170 158V212M46 188V212M294 188V212','#6B4A2B',2.5)
    +[[58,76,'grand-père','#6E7B8C','','#D8D8DC'],[126,76,'grand-mère','#A8658C','','#D8D8DC'],[214,76,'grand-père','#7A6A50','','#D8D8DC'],[282,76,'grand-mère','#5B8F8A','','#D8D8DC']].map(([x,y,s,c,h,k])=>perso(x,y,c,h,'#E8BE98',k)+T(x,y+13,s,10.5)).join('')
    +[[46,'mon oncle','#4F9A5B'],[138,'mon père','#3F6FA8'],[202,'ma mère','#C0504D'],[294,'ma tante','#D08A1E']].map(([x,s,c])=>perso(x,170,c)+T(x,183,s,11)).join('')
    +[[46,'ma cousine','#8FC08A'],[170,'MOI','#F2C230'],[294,'mon cousin','#9CC3E6']].map(([x,s,c])=>zoom(x,262,.85,perso(0,0,c))+T(x,276,s,s==='MOI'?13:11,s==='MOI'?ROUGE:undefined)).join(''),'Arbre généalogique sur trois générations');
  const F=a=>18+(a-1950)/70*304;
  const famille=svg(192,r(0,0,340,192,'#FBFAFF')+L('M10 96H330','#4A4036',4)+[0,10,20,30,40,50,60,70].map(d=>L(`M${F(1950+d)} 90V102`,'#4A4036',2)+T(F(1950+d),115,1950+d,10,'#555')).join('')
    +[[1955,'👵','naissance de','la grand-mère',44],[1985,'👨','naissance','du père',F(1985)],[2018,'👶','naissance','de l’enfant',304]].map(([a,e,s,u,x])=>C(F(a),96,6,ROUGE)+T(x,82,a,13,ROUGE)+emoji(x,40-10,e,20)+T(x,48,s,11)+T(x,61,u,11)).join('')
    +[[1969,'🌙','des humains','sur la Lune'],[2002,'💶','pièces et','billets en euros']].map(([a,e,s,u])=>C(F(a),96,6,BLEU)+L(`M${F(a)} 118V125`,BLEU,2)+T(F(a),136,a,13,BLEU)+T(F(a),150,s,11)+T(F(a),163,u,11)+emoji(F(a),186,e,19)).join(''),'Frise de 1950 à 2020 : en haut la famille, en bas le monde');

  // ── Frise et traces ──
  const chat=svg(158,r(0,0,340,158,'#FBFAFF')+[['#FFE9A8',0],['#DDEBF8',108],['#DCD3F0',232]].map(([c,x],i)=>r(x,0,[108,124,108][i],126,c)).join('')+T(54,17,'le matin',12)+T(286,17,'le soir',12)+T(170,17,'pendant la journée',12)
    +r(12,42,84,62,'#fff',S)+emoji(54,72,'🐈',24)+T(54,94,'il s’enfuit',12)+r(114,28,112,42,'#fff',S)+emoji(133,57,'👧',20)+T(184,54,'elle cherche',12)+r(114,78,112,42,'#fff',S)+emoji(133,107,'😺',20)+T(184,104,'il dort',12)
    +r(244,42,84,62,'#fff',S)+emoji(286,72,'🤗',22)+T(286,94,'retrouvés !',12)+fleche(10,138,330,138)+T(54,153,'d’abord',12)+T(170,153,'en même temps',12)+T(286,153,'enfin',12),'Le chat s’enfuit ; la fillette cherche pendant que le chat dort ; elle le retrouve');
  const periodes=[['Préhistoire','#D9C2A0','🦴'],['Antiquité','#F3CE73','🏛️'],['Moyen Âge','#8FC08A','🏰'],['Temps','#9CC3E6','⛵','modernes'],['Époque','#D9A7C7','🚄','contemporaine']];
  const friseP=svg(166,r(0,0,340,166,'#FBFAFF')+periodes.map(([a,c,e,b],i)=>{const x=[2,68,134,200,262][i],w=[66,66,66,62,76][i];return r(x,48,w,62,c,'stroke="#fff" stroke-width="2"')+emoji(x+w/2,71,e,18)+(b?T(x+w/2,89,a,10.5)+T(x+w/2,102,b,b.length>9?10:10.5):T(x+w/2,95,a,10.5));}).join('')
    +[[68,'3300','av. J.-C.','écriture'],[134,'476','','fin de Rome'],[200,'1492','','Colomb'],[262,'1789','','Révolution']].map(([x,a,b,s])=>L(`M${x} 42V116`,ROUGE,2.5)+(b?T(x,18,'vers '+a,11,ROUGE)+T(x,33,b,11,ROUGE):T(x,33,a,13,ROUGE))+T(x,129,s,11)).join('')+fleche(20,146,320,146,'#4A4036')+T(60,159,'plus ancien',10.5,'#555')+T(282,159,'plus récent',10.5,'#555'),'Frise des cinq périodes avec leurs dates de début');
  const traces=svg(206,r(0,0,340,206,'#DDEFFA')+r(0,90,170,116,'#B98F62')+r(0,84,170,8,'#8DBB6A')+p('M36 84H134V176H36Z','#E2CBA2',S)+r(170,0,170,206,'#F4ECDC')+L('M170 0V206','#fff',5)
    +eglise(54,84)+r(186,58,140,6,'#8B5E3C',S)+[...Array(13)].map((_,i)=>r(190+i*10,58-[28,24,30,26][i%4],9,[28,24,30,26][i%4],['#8C2F39','#3F6FA8','#2F7D3A','#A8761E','#6D6A80'][i%5],S)).join('')+perso(56,172,'#D08A1E','chapeau')+L('M69 161L88 168','#6B4A2B',3)+p('M86 163L97 170L88 173Z','#9A9AA0',S)
    +p('M104 174L110 156L118 174Z','#7C8796',S)+`<g transform="rotate(-15 128 120)">${r(140,118,20,5,'#F7F2E4',S)}${C(139,118,4,'#F7F2E4')}${C(139,123,4,'#F7F2E4')}${C(161,118,4,'#F7F2E4')}${C(161,123,4,'#F7F2E4')}</g>`
    +C(18,140,8,'#D9A03B',S)+T(18,144,'I',10)
    +r(186,148,140,9,'#8B5E3C',S)+L('M196 157V196M316 157V196','#6B4A2B',6)+perso(256,146,'#5B6FA8','','#E8BE98','#3A2A20')
    +r(196,118,26,30,'#F7E9C4',S)+L('M201 126H217M201 133H217M201 140H212','#8B7A52',2)+r(290,120,30,28,'#fff',S)+r(294,124,22,16,'#8A8A90')+p('M296 140L303 130L309 136L312 132L316 140Z','#55555C')
    +C(232,134,8,'#CFE6F4','stroke="#4A4036" stroke-width="2.5"')+L('M237 140L243 147','#4A4036',3)
    +num(8,128,40)+num(1,56,108)+num(2,110,144)+num(3,128,130)+num(4,18,120)+num(5,256,84)+num(6,209,106)+num(7,305,106),'À gauche, une archéologue fouille le sol ; à droite, un historien étudie des documents');

  // ── Préhistoire ──
  const longue=svg(118,r(0,0,340,118,'#FBFAFF')+r(10,40,319.4,34,'#D9C2A0')+r(329.4,40,.6,34,ROUGE)+T(165,62,'Préhistoire',16)+T(10,30,'il y a environ 3 millions d’années',11,'#2B2B3A','start')+T(330,18,'invention',11,ROUGE,'end')+T(330,31,'de l’écriture',11,ROUGE,'end')
    +fleche(300,100,328.5,78)+T(292,98,'Ce trait très fin au bout :',11.5,ROUGE,'end')+T(292,112,'toutes les autres périodes !',11.5,ROUGE,'end'),'Barre à l’échelle : la Préhistoire occupe presque toute la longueur');
  const cheval=p('M196 60q10 -10 30 -6l10 -10l8 6l-4 8l-6 1l-4 12l2 12h-4l-4 -10h-18l-4 10h-4l2 -14l-6 -2Z','#9A4B2A');
  const paleo=svg(226,scene(226,118)+p('M166 118Q176 22 262 16Q330 14 340 30V118Z','#A79C8C',S)+p('M186 118Q192 42 256 38Q316 40 322 118Z','#5E5549')+r(186,117,136,3,'#5E5549')
    +p('M192 90Q200 44 252 42Q280 44 288 90Q240 74 192 90Z','#CDBB9C')+cheval
    +tente(14,126,70,62)+tente(92,122,56,46)+feu(112,178)
    +perso(62,196,'#9A6B3F','','#D9A57C','#3A2A20')+L('M76 196V136','#6B4A2B',3)+p('M76 126L72 138H80Z','#7C8796',S)
    +perso(154,198,'#B98A5A','','#D9A57C','#3A2A20')+p('M167 190l9 -12l7 14Z','#7C8796',S)
    +C(286,176,21,'#4F8A45')+C(304,184,16,'#4F8A45')+[[276,168],[290,164],[296,178],[282,184],[306,186],[310,176]].map(a=>C(...a,3,'#C5352B')).join('')+perso(246,204,'#8C6B4F','','#D9A57C','#5A3A22')
    +num(1,48,46)+num(2,38,166)+num(3,112,148)+num(4,188,172)+num(5,322,162)+num(6,306,104),'Campement de chasseurs nomades avec six éléments numérotés');
  const hutteN=(x,y,w=54)=>r(x,y-26,w,26,'#D8B98A',S)+p(`M${x-7} ${y-24}L${x+w/2} ${y-56}L${x+w+7} ${y-24}Z`,'#B98A3E',S)+r(x+w/2-6,y-18,12,18,'#5A3A22',S);
  const mouton=(x,y)=>L(`M${x-6} ${y}v9M${x+6} ${y}v9`,'#4A4036',2.5)+`<ellipse cx="${x}" cy="${y-2}" rx="12" ry="8" fill="#F7F2E4" ${S}/>`+C(x+12,y-6,4.5,'#5A5048');
  const neo=svg(226,scene(226,92)+hutteN(20,110)+hutteN(92,104)+hutteN(56,148)
    +sillons(210,120,118,56,'#E9D27A')+perso(232,172,'#7A8F5A','','#D9A57C','#3A2A20')+L('M245 162L262 176M258 180L268 172','#6B4A2B',3)
    +r(18,172,98,42,'#B9D6A0')+mouton(44,190)+mouton(82,200)+L('M16 172H118M16 182H118M16 172V214M50 172V182M84 172V182M118 172V214M16 214H118','#8B5E3C',3)
    +p('M146 190Q138 204 148 214H168Q178 204 170 190L173 184H143Z','#C98B6B',S)+L('M143 200l5 -4l5 4l5 -4l5 4l5 -4l5 4','#7A3A22',2)
    +p('M196 210L214 200L220 206L204 217Z','#5F8A7C',S)
    +[[222,0],[248,-6],[274,2],[300,-4]].map(([x,d])=>p(`M${x} 92Q${x-1} ${58+d} ${x+8} ${48+d}Q${x+18} ${60+d} ${x+18} 92Z`,'#A7A39A',S)).join('')
    +num(1,82,42)+num(2,300,148)+num(3,64,206)+num(4,158,172)+num(5,224,194)+num(6,328,76),'Village d’agriculteurs sédentaires avec six éléments numérotés');

  // ── Antiquité ──
  const maisonG=(x,y,w=70)=>r(x,y-28,w,28,'#CFA875',S)+L(`M${x+14} ${y-28}V${y}M${x+w-14} ${y-28}V${y}`,'#7A5230',3)+p(`M${x-8} ${y-24}L${x+10} ${y-58}H${x+w-10}L${x+w+8} ${y-24}Z`,'#D9B458',S)+L(`M${x+14} ${y-52}L${x+6} ${y-28}M${x+w/2} ${y-54}V${y-28}M${x+w-14} ${y-52}L${x+w-6} ${y-28}`,'#A8832F',1.5)+r(x+w/2-7,y-20,14,20,'#5A3A22',S);
  const gaulois=svg(214,scene(214,104)+p('M196 104Q256 40 330 104Z','#A9C58B')+[212,226,240,254,268,282,296,310].map(x=>`<rect x="${x}" y="${(90-128*(x-192)/134*(1-(x-192)/134)).toFixed(1)}" width="9" height="18" fill="#9A6B3F" ${S}/>`).join('')+maison(250,48,20,12,'#CFA875','#D9B458')
    +maisonG(24,128)+perso(138,186,'#C0504D','','#E8BE98','#B5752E')+p('M152 176H178L172 184H168V192H174V196H156V192H162V184H156Z','#55555C',S)+L('M151 175L164 160','#6B4A2B',3)+r(160,154,13,8,'#7C8796',S)+r(160,172,14,4,'#E8792B')
    +`<g>${C(36,180,20,'none','stroke="#7A5230" stroke-width="6"')}${L('M36 160V200M16 180H56M22 166L50 194M50 166L22 194','#7A5230',3)}${C(36,180,5,'#55555C')}</g>`
    +sillons(206,142,126,60,'#E9D27A')+perso(232,196,'#4F8A45','','#E8BE98','#8A5A32')+num(1,108,80)+num(2,166,142)+num(3,68,180)+num(4,296,172)+num(5,300,58),'Village gaulois avec cinq éléments numérotés');
  const gaule=france(pos=>{const a=pos(4.5,47.54),g=pos(4.53,43.95);return C(...a,6,ROUGE,'stroke="#fff" stroke-width="2"')+emoji(a[0]+2,a[1]-26,'⚔️',18)+etiq(a[0]+2,a[1]-10,'Alésia, 52 av. J.-C.',118)+perso(40,120,'#4F8A45','','#E8BE98','#B5752E')+T(44,136,'Vercingétorix',11.5)+T(44,150,'chef gaulois',11,'#555')+perso(300,100,'#F7F2E4')+T(298,116,'Jules César',11.5)+T(298,130,'général romain',11,'#555')+fleche(282,186,332,212,ROUGE,0,3)+T(304,180,'vers Rome',11.5,ROUGE)+C(...g,5,BLEU,'stroke="#fff" stroke-width="2"')+etiq(g[0]-47,g[1]+2,'pont du Gard',78);},'Carte de la France actuelle : Alésia en Bourgogne et le pont du Gard dans le sud','#EAD9A8');
  const arcs=(x,y,n,w,h)=>[...Array(n)].map((_,i)=>p(`M${x+i*w+3} ${y}v${-h+w/2-3}a${w/2-3} ${w/2-3} 0 0 1 ${w-6} 0v${h-w/2+3}Z`,'#DDEFFA','stroke="#8B7A52" stroke-width="1.2"')).join('');
  const colonnes=(x,y,n,e,h)=>[...Array(n)].map((_,i)=>r(x+i*e,y-h,5,h,'#F7F2E4',S)).join('');
  const ville=svg(252,scene(252,86,'#DDEFFA','#E6DDBE')
    +r(0,22,206,52,'#DCC48E',S)+arcs(1,48,10,20.4,18)+arcs(1,74,5,41,22)+r(0,18,206,7,'#8EC5E8',S)
    +p('M222 84H336V60Q280 40 222 60Z','#DCC48E',S)+arcs(224,84,6,18.5,17)+`<ellipse cx="279" cy="57" rx="54" ry="11" fill="#EFE2BC" ${S}/><ellipse cx="279" cy="58" rx="28" ry="5" fill="#D8B56A" ${S}/>`
    +r(112,112,116,64,'#F1EAD6',S)+colonnes(140,148,6,12,24)+p('M132 124L170 104L208 124Z','#C97B5A',S)+r(132,148,76,5,'#E4D9BC',S)
    +r(14,104,80,42,'#EFE2BC',S)+p('M8 104L54 84L100 104Z','#C97B5A',S)+[24,46,68].map(x=>p(`M${x} 146v-18a8 8 0 0 1 16 0v18Z`,'#8EC5E8',S)).join('')
    +p('M246 164A42 42 0 0 1 330 164Z','#DCC48E',S)+p('M258 164A30 30 0 0 1 318 164ZM270 164A18 18 0 0 1 306 164Z','#EFE2BC',S)+r(250,164,76,9,'#C97B5A',S)
    +r(0,196,340,34,'#B9B3A7')+[...Array(34)].map((_,i)=>r(3+(i%17)*20-(i>16?8:0),199+Math.floor(i/17)*15,16,12,'#D3CEC3','rx="3"')).join('')
    +p('M196 198H236L232 214H200Z','#8B5E3C',S)+C(206,218,8,'#6B4A2B',S)+C(228,218,8,'#6B4A2B',S)+emoji(178,222,'🐎',26)+perso(112,224,'#C0504D')+perso(84,222,'#F7F2E4')
    +num(1,120,34)+num(2,320,38)+num(3,220,168)+num(4,54,112)+num(5,288,182)+num(6,300,214),'Ville gallo-romaine avec six éléments numérotés');

  // ── Moyen Âge ──
  const M=a=>20+(a-476)/(1492-476)*300;
  const persosMA=svg(168,r(0,0,340,168,'#FBFAFF')+r(20,102,300,24,'#8FC08A')+[500,600,700,800,900,1000,1100,1200,1300,1400].map(a=>L(`M${M(a)} 122V126`,'#4A4036',1.5)).join('')+T(170,117,'Moyen Âge : environ 1 000 ans',12)+L('M20 98V130M320 98V130',ROUGE,3)+T(22,144,'476',13,ROUGE)+T(320,144,'1492',13,ROUGE)
    +[[500,44,'Clovis','vers 500','#4F6FA8','couronne'],[800,M(800),'Charlemagne','800','#8C2F39','couronne'],[1429,290,'Jeanne d’Arc','1429','#9AA3AD','']].map(([a,x,n,d,c,h])=>L(`M${x} 90L${M(a)} 102`,ROUGE,2)+perso(x,58,c,h,'#E8BE98',n[0]==='J'?'#3A2A20':'#8A5A32')+T(x,72,n,11.5)+T(x,86,d,12,ROUGE)).join('')
    +L(`M${M(1450)} 126L262 142`,BLEU,2)+T(232,150,'vers 1450',12,BLEU)+T(232,164,'imprimerie',11.5),'Frise du Moyen Âge avec Clovis, Charlemagne, Jeanne d’Arc et l’imprimerie');
  const chateau=svg(252,r(0,0,340,252,'#DDEFFA')+p('M0 120Q110 70 240 116T340 150V252H0Z','#A9C58B')
    +tour(108,104,42,86,'#B4AD9F')+L('M129 18V2','#4A4036',2)+p('M130 2L146 7L130 12Z',ROUGE,S)
    +r(26,92,196,52,'#CFC9BE',S)+creneaux(26,92,196,'#CFC9BE')+tour(12,148,32,74)+tour(204,148,32,74)
    +p('M110 144v-20a15 15 0 0 1 30 0v20Z','#4A3A2C',S)+p('M8 146H240V160H8Z','#6FAFD6')+p('M110 142H140L146 166H104Z','#9A6B3F',S)+L('M111 142V122M139 142V122','#333',1.5)
    +p('M110 166H142Q160 200 210 214L196 232Q128 212 110 166Z','#E2CFA3')
    +perso(66,212,'#8C2F39','','#E8BE98','#5A3A22')+L('M80 206V170','#7C8796',3)+L('M76 198H84','#4A4036',3)+perso(36,212,'#5B3FA0','coiffe')
    +maison(262,142,34,22)+maison(304,160,28,18)+sillons(222,192,110,54,'#E9D27A')+perso(246,240,'#8C6B3F','bonnet')+perso(282,240,'#6E8B5A','coiffe')+p('M297 234h18l-3 10h-12Z','#B98A3E',S)
    +num(1,129,56)+num(2,80,120)+num(3,28,104)+num(4,126,157)+num(5,52,154)+num(6,322,132)+num(7,264,184),'Château fort et village avec sept éléments numérotés');
  const imprim=svg(196,r(0,0,340,196,'#F8F3E6')+L('M170 8V188','#D0C7AE',2,'stroke-dasharray="5 4"')+T(85,18,'Avant : à la main',12.5)+T(255,18,'Après : imprimerie',12.5)
    +perso(56,104,'#6B4A2B','','#E8BE98','#6B5A4A')+p('M74 92L122 78V86L78 104Z','#8B5E3C',S)+L('M104 88V120M84 102V120','#6B4A2B',4)+p('M82 88L112 79L112 74L82 83Z','#F7F2E4',S)+L('M70 84L92 80L101 62','#4A4036',2)
    +r(204,34,8,88,'#8B5E3C',S)+r(262,34,8,88,'#8B5E3C',S)+r(198,34,78,10,'#8B5E3C',S)+r(233,44,8,26,'#7C8796',S)+L('M237 54H286','#4A4036',4)+r(216,70,42,8,'#6B4A2B',S)+r(212,92,50,5,'#F7F2E4',S)+r(204,97,66,10,'#8B5E3C',S)+r(196,118,82,6,'#6B4A2B',S)+perso(308,122,'#3F6FA8','chapeau')
    +livre(74,160,'#8C2F39')+T(85,186,'1 livre, très lentement',11.5)+[0,1,2,3].map(c=>[0,1,2,3,4].map(l=>livre(204+c*26,160-l*7,['#8C2F39','#3F6FA8','#2F7D3A','#A8761E'][(c+l)%4])).join('')).join('')+T(255,186,'bien plus de livres',11.5),'Un moine copie un livre à la main ; une presse fabrique beaucoup de livres');

  // ── Temps modernes ──
  const colomb=monde({},fleche(...xy(-7,37),...xy(-72,23),ROUGE,7,2.8)+fleche(...xy(-98,18),2,...[xy(0,14)[1]],BLEU,5,2.2,'stroke-dasharray="5 3"')+num(1,178,42)+num(2,92,50)+num(3,288,40)+emoji(...xy(-42,17),'⛵',17),'Planisphère : Colomb part d’Espagne, traverse l’Atlantique et arrive en Amérique');
  const AM=['United States of America','Canada','Mexico','Guatemala','Belize','Honduras','El Salvador','Nicaragua','Costa Rica','Panama','Cuba','Dominican Rep.','Haiti','Jamaica','Puerto Rico','Colombia','Venezuela','Guyana','Suriname','Ecuador','Peru','Brazil','Bolivia','Chile','Argentina','Paraguay','Uruguay','Bahamas','Trinidad and Tobago'];
  const quatre=monde({'#E08A3C':AM.filter(n=>MONDE[n])},etiq(...xy(18,51),'Europe',48)+etiq(...xy(88,46),'Asie',36)+etiq(...xy(18,6),'Afrique',50)+etiq(46,92,'Amérique',60,'#fff',ROUGE)+T(46,110,'ajoutée',11,ROUGE)+T(46,123,'après 1492',11,ROUGE),'Planisphère : l’Amérique est coloriée, car elle manque sur les cartes européennes d’avant 1492');
  const versailles=svg(222,r(0,0,170,222,'#FFF4D2')+r(170,0,170,222,'#DDEFFA')+r(0,150,170,72,'#E7D3A0')+r(170,150,170,72,'#B9D6A0')
    +r(10,70,150,80,'#F1E3C2',S)+r(6,62,158,10,'#F7CF55',S)+p('M14 62L24 42H146L156 62Z','#6E7B8C',S)+p('M62 62L85 36L108 62Z','#F1E3C2',S)+C(85,53,6,'#F7CF55',S)+[18,40,112,134].map(x=>[80,112].map(y=>p(`M${x} ${y+24}v-15a8 8 0 0 1 16 0v15Z`,'#8EC5E8',S)).join('')).join('')+p('M74 150v-34a11 11 0 0 1 22 0v34Z','#6B4A2B',S)+[65,104].map(x=>r(x,76,5,74,'#F7F2E4',S)).join('')
    +perso(34,206,'#A8761E','chapeau')+perso(85,210,'#3E4F8A','couronne')+perso(136,206,'#B0487E','')
    +r(214,100,66,50,'#D8B98A',S)+p('M204 104L220 64H274L290 104Z','#B98A3E',S)+r(240,120,15,30,'#5A3A22',S)+fen(222,112)+fen(262,112)
    +sillons(244,166,90,50,'#E9D27A')+perso(198,208,'#8C6B3F','bonnet')+perso(230,212,'#6E8B5A','coiffe')+L('M212 198L222 162','#6B4A2B',3)
    +T(85,20,'À Versailles',14)+T(255,20,'À la campagne',14)+num(1,150,50)+num(2,112,172)+num(3,300,116)+num(4,300,190),'À gauche le roi et les nobles devant Versailles ; à droite des paysans devant leur chaumière');

  // ── Images du monde ──
  const images=svg(318,r(0,0,340,318,'#F8F3E6')+L('M170 6V312M6 158H334','#D8CDB0',2)
    +C(85,64,50,'#5E9CC4',S)+C(85,64,35,'#D8B98A',S)+r(79,50,12,12,ROUGE,S)+T(85,78,'Babylone',10.5)+T(85,130,'Antiquité, Babylone',12)+T(85,146,'un disque entouré d’eau',11.5,'#555')
    +C(255,64,54,'none','stroke="#B8AE94" stroke-width="2" stroke-dasharray="4 4"')+C(255,64,24,'#7FB5D6',S)+p('M241 56q8 -10 18 -6t10 10q-8 8 -16 4t-12 -8Z','#8DBB6A')+C(306,46,9,'#F7CF55',S)+C(209,92,6,'#E4E4EA',S)+T(255,130,'Antiquité, Grèce',12)+T(255,146,'une boule, au centre de tout',11.5,'#555')
    +C(85,222,50,'#F0DFAF',S)+L('M36 222H134M85 222V271','#5E9CC4',6)+C(85,222,5,ROUGE)+T(85,204,'Asie',12)+T(63,246,'Europe',10.5)+T(108,246,'Afrique',10.5)+T(132,173,'l’est en haut',10.5,ROUGE)+T(85,290,'Moyen Âge, Europe',12)+T(85,306,'trois continents',11.5,'#555')
    +r(182,168,146,106,'#1E2440','rx="6"')+C(255,222,44,'#4A90C4')+p('M232 190q14 -9 34 -4q8 8 -2 14q10 2 14 12q-4 18 -18 34q-10 -6 -10 -20q-18 -2 -22 -14q-2 -14 4 -22Z','#8DBB6A')+L('M222 232q18 -8 32 2M264 202q14 -4 24 4M240 252q14 4 24 -2','#fff',5,'stroke-linecap="round" opacity=".9"')+r(304,178,8,8,'#C9CCD6')+r(292,179,10,6,'#8EC5E8')+r(314,179,10,6,'#8EC5E8')+T(255,290,'Aujourd’hui',12)+T(255,306,'photos des satellites',11.5,'#555'),'Quatre images du monde : Babylone, Grèce, Moyen Âge, aujourd’hui');
  const soleil=(x,y,q)=>[...Array(12)].map((_,i)=>L(`M${pol(x,y,q+3,i*30).join(' ')}L${pol(x,y,q+8,i*30).join(' ')}`,'#E0A92E',3)).join('')+C(x,y,q,'#F7CF55','stroke="#C48F1C" stroke-width="2"');
  const terreR=(x,y,q)=>C(x,y,q,'#4A90C4',S)+p(`M${x-q*.6} ${y-q*.2}q${q*.5} ${-q*.6} ${q} 0q${-q*.2} ${q*.8} ${-q*.5} ${q*.6}Z`,'#8DBB6A');
  const copernic=svg(212,r(0,0,340,212,'#EEF1FB')+L('M170 8V204','#C9CCE0',2)+T(85,20,'Longtemps, on croit',12.5)+T(255,20,'Copernic, 1543',12.5)
    +C(85,106,56,'none','stroke="#8A8FB0" stroke-width="2" stroke-dasharray="5 4"')+terreR(85,106,17)+T(85,137,'Terre',11.5)+soleil(85,50,11)+T(118,38,'Soleil',11.5)+fleche(...pol(85,106,56,35),...pol(85,106,56,95),ROUGE,-7.5,3)
    +C(255,106,56,'none','stroke="#8A8FB0" stroke-width="2" stroke-dasharray="5 4"')+soleil(255,106,18)+T(255,146,'Soleil',11.5)+terreR(255,50,10)+T(286,40,'Terre',11.5)+fleche(...pol(255,106,56,-25),...pol(255,106,56,-85),VERT,7.5,3)
    +T(85,184,'Le Soleil tourne',11.5)+T(85,199,'autour de la Terre : faux',11.5,ROUGE)+T(255,184,'La Terre tourne',11.5)+T(255,199,'autour du Soleil : vrai',11.5,VERT),'À gauche le Soleil tourne autour de la Terre, à droite la Terre tourne autour du Soleil');

  // ── XIXe siècle ──
  const loco=svg(190,scene(190,150)+r(0,156,340,5,'#6B4A2B')+[...Array(17)].map((_,i)=>r(4+i*20,161,10,6,'#8B5E3C')).join('')
    +[[262,26,16],[236,18,13],[214,26,10]].map(([x,y,q])=>C(x-20,y,q,'#fff','stroke="#B9BEC8" stroke-width="2"')).join('')
    +r(10,98,64,40,'#55555C',S)+p('M10 98Q20 82 32 92Q42 78 54 90Q66 84 74 98Z','#26262C',S)+L('M74 134H92','#333',5)
    +r(92,60,54,78,'#B3261E',S)+r(86,52,66,9,'#3A3A40',S)+fen(104,70,26,22)+r(146,84,150,48,'#2F6B4A',S)+C(296,108,24,'#2F6B4A',S)+r(146,84,150,48,'#2F6B4A')+L('M146 84H296M146 132H296M180 84V132M262 84V132','#F2C230',3)
    +p('M264 84V48H258L254 40H286L282 48H276V84Z','#3A3A40',S)+r(208,70,24,14,'#D9A03B',S)+r(150,98,24,26,'#3A2A20',S)+`<g>${feu(162,121)}</g>`
    +[[28,10],[56,10],[116,22],[172,22],[228,22]].map(([x,q])=>C(x,156-q,q,'#C9CCD6','stroke="#3A3A40" stroke-width="4"')+L(`M${x-q} ${156-q}H${x+q}M${x} ${156-2*q}V156`,'#3A3A40',2)+C(x,156-q,4,'#3A3A40')).join('')
    +C(282,146,10,'#C9CCD6','stroke="#3A3A40" stroke-width="4"')+L('M116 142H286','#9AA3AD',5)+r(268,134,30,14,'#7C8796',S)
    +fleche(252,178,326,178)+num(1,42,104)+num(2,186,96)+num(3,206,36)+num(4,200,146),'Locomotive à vapeur avec quatre éléments numérotés');
  const journee=svg(134,r(0,0,340,134,'#FBFAFF')+T(170,18,'Les 24 heures d’une journée',13)+[...Array(24)].map((_,i)=>{const x=20+(i%12)*25,y=i<12?30:72;return r(x,y,23,30,i<12?'#D9603B':'#CFE0F5','rx="4" stroke="#4A4036" stroke-width="1"')+(i<12?T(x+11.5,y+20,'T',13,'#fff'):'');}).join('')
    +r(20,113,14,14,'#D9603B','rx="3"')+T(39,125,'T = au travail',11.5,undefined,'start')+r(140,113,14,14,'#CFE0F5','rx="3"')+T(159,125,'manger, se laver, dormir',11.5,undefined,'start'),'Vingt-quatre cases : douze heures de travail, et douze heures pour tout le reste');
  const N=a=>12+(a-1780)/130*316;
  const frise19=svg(150,r(0,0,340,150,'#FBFAFF')+r(N(1780),62,N(1801)-N(1780),30,'#9CC3E6')+r(N(1801),62,N(1901)-N(1801),30,'#D9A7C7')+r(N(1901),62,N(1910)-N(1901),30,'#C9DC8A')+T((N(1801)+N(1901))/2,82,'XIXe siècle',14)
    +L(`M${N(1801)} 56V100M${N(1901)} 56V100`,ROUGE,3)+T(N(1801),114,'1801',13,ROUGE)+T(N(1901)-4,114,'1900',13,ROUGE)
    +[[1789,1,24,N(1789)-6],[1792,2,24,N(1792)+12],[1804,3,24,N(1804)+14],[1882,4,24,N(1882)-8],[1889,5,24,N(1889)+8]].map(([a,n,y,x])=>L(`M${x} ${y+8}L${N(a)} 62`,'#4A4036',1.8)+C(N(a),62,3.5,'#4A4036')+num(n,x,y)).join('')+L(`M${N(1801)} 124V130H${N(1901)}V124`,'#4A4036',2)+T((N(1801)+N(1901))/2,145,'100 ans',12),'Frise : le XIXe siècle va de 1801 à 1900, avec cinq dates numérotées');

  // ── XXe siècle ──
  const V=a=>14+(a-1900)/110*312;
  const frise20=svg(190,r(0,0,340,190,'#FBFAFF')+r(14,84,312,24,'#E3DFEC')+r(V(1914),84,V(1918.86)-V(1914),24,'#8C1F1F')+r(V(1939.7),84,V(1945.4)-V(1939.7),24,'#8C1F1F')+[0,20,40,60,80,100].map(d=>L(`M${V(1900+d)} 104V112`,'#4A4036',2)+(d===40?'':T(V(1900+d),124,1900+d,10.5,'#555'))).join('')
    +[[1916.4,56,'Première Guerre','mondiale','1914-1918'],[1942.5,152,'Seconde Guerre','mondiale','1939-1945']].map(([a,x,s,u,d])=>L(`M${x} 62L${V(a)} 84`,'#8C1F1F',2)+T(x,26,s,11.5)+T(x,39,u,11.5)+T(x,55,d,13,'#8C1F1F')).join('')
    +[[1969,222,'1969','la Lune','🌙'],[1990,268,'vers 1990','Internet','💻'],[2002,314,'2002','l’euro','💶']].map(([a,x,d,s,e])=>L(`M${x} 64L${V(a)} 84`,BLEU,2)+emoji(x,24,e,18)+T(x,42,d,11,BLEU)+T(x,56,s,11.5)).join('')
    +[[1936,76,'1936','congés payés'],[1944,178,'1944','droit de vote','des Françaises']].map(([a,x,d,s,u])=>L(`M${V(a)} 108L${V(a)+(x<100?-3:3)} 128L${x} 140`,VERT,2)+T(x,152,d,13,VERT)+T(x,166,s,11.5)+(u?T(x,180,u,11.5):'')).join(''),'Frise de 1900 à 2010 avec les deux guerres et cinq autres dates');
  const soldat=(x,y)=>perso(x,y,'#6F8FB0','','#E8BE98','#5A3A22')+p(`M${x-12} ${y-38}Q${x-9} ${y-50} ${x} ${y-50}Q${x+9} ${y-50} ${x+12} ${y-38}Z`,'#54708F',S);
  const tranchee=svg(196,r(0,0,340,196,'#C6CDD6')+p('M0 92L62 86L112 90V180H238V90L290 86L340 92V196H0Z','#8C6B4A')+p('M112 90V180H238V90L232 90V172H118V90Z','#6B4A2B')+r(118,172,114,8,'#5A4030')
    +[...Array(8)].map((_,i)=>L(`M${126+i*14} 168V174`,'#B98F62',8)).join('')+[[94,80],[76,80],[85,71],[256,80],[274,80],[265,71]].map(([x,y])=>`<ellipse cx="${x}" cy="${y+6}" rx="11" ry="6" fill="#D2BE94" ${S}/>`).join('')
    +soldat(146,170)+soldat(206,170)+r(160,142,16,11,'#fff',S)+L('M160 142L168 148L176 142','#4A4036',1.5)+L('M222 168V94M234 168V94M222 108H234M222 122H234M222 136H234M222 150H234','#B98F62',3)
    +[20,60,104,150,196,246,300,324].map((x,i)=>L(`M${x} ${14+i%3*12}l-4 12`,'#7F93A8',2)).join('')+fleche(56,98,56,178,'#fff',0,2.5)+fleche(56,178,56,98,'#fff',0,2.5)
    +num(1,90,140)+num(2,146,106)+num(3,172,128)+num(4,300,64),'Coupe d’une tranchée avec quatre éléments numérotés');
  const maison50=svg(236,scene(236,206)+r(20,62,214,146,'#FBF3E0',S)+p('M8 64L127 10L246 64Z','#A65B45',S)+L('M20 134H234M127 62V134M138 134V208','#8B7A62',4)
    +r(34,150,26,56,'#fff',S)+L('M34 170H60M55 158V166M55 176V190','#4A4036',2)+r(82,168,34,38,'#fff',S)+C(99,190,11,'#8EC5E8','stroke="#4A4036" stroke-width="2"')+C(88,174,2,'#4A4036')+L('M94 174H110','#4A4036',2)
    +r(160,158,48,32,'#3A3A40',S)+r(165,163,30,22,'#BFE0F5')+C(202,168,2,'#fff')+C(202,176,2,'#fff')+L('M174 158L166 146M180 158L190 146','#4A4036',2)+r(168,190,32,16,'#8B5E3C',S)
    +p('M32 108H92Q92 126 82 128H42Q32 126 32 108Z','#fff',S)+L('M84 108V90H74','#7C8796',4)+p('M74 94q-4 7 0 8q4 -1 0 -8Z','#4A90C4')+r(102,100,16,8,'#fff',S)+L('M110 108V130','#7C8796',4)
    +r(150,106,62,26,'#9CC3E6',S)+r(150,98,16,12,'#fff',S)+L('M150 92V133M212 104V133','#6B4A2B',4)
    +p('M252 196V182L264 180L274 164H304L316 180L330 184V196Z','#4F86C4',S)+p('M268 179L277 168H288V179ZM292 179V168H302L310 179Z','#DDEFFA',S)+C(270,197,9,'#3A3A40')+C(314,197,9,'#3A3A40')+C(270,197,4,'#C9CCD6')+C(314,197,4,'#C9CCD6')
    +num(1,70,148)+num(2,122,158)+num(3,216,148)+num(4,292,148)+num(5,56,86),'Maison en coupe avec cinq éléments numérotés');

  // ── Modes de vie ──
  const immeuble=(x,y)=>r(x,y-76,42,76,'#E4DCCB',S)+[0,1,2,3].map(i=>[5,17,29].map(d=>i===3&&d===17?r(x+d-1,y-16,11,16,'#3F6FA8',S):fen(x+d,y-70+i*17,8,9)).join('')).join('');
  const loger=svg(236,[['#F3EADB',0,0],['#FFF3CF',113,0],['#E4F3DC',226,0],['#DDEBF8',0,118],['#F3E0EC',113,118],['#F1F0F8',226,118]].map(([c,x,y])=>r(x+2,y+2,109,114,c,'rx="8"')).join('')
    +[[57,'Préhistoire','tente, hutte'],[170,'Antiquité','bois ou pierre'],[283,'Moyen Âge','chaumière, château']].map(([x,a,b])=>T(x,96,a,12)+T(x,110,b,11,'#555')).join('')+[[57,'Temps modernes','maison de ville'],[170,'XIXe siècle','logement ouvrier'],[283,'Aujourd’hui','eau et électricité']].map(([x,a,b])=>T(x,214,a,12)+T(x,228,b,11,'#555')).join('')
    +[1,2,3,4,5,6].map(n=>num(n,[16,129,242][(n-1)%3],n>3?134:16)).join('')
    +tente(30,82,54,54)
    +r(136,50,68,32,'#F1EAD6',S)+p('M130 50L170 28L210 50Z','#C97B5A',S)+colonnes(142,82,2,10,30)+colonnes(183,82,2,10,30)+r(163,60,14,22,'#6B4A2B',S)
    +r(236,62,28,20,'#E0C79A',S)+p('M231 64L240 42H260L269 64Z','#B98A3E',S)+r(246,70,9,12,'#5A3A22')+tour(278,82,13,38)+tour(314,82,13,38)+r(291,56,23,26,'#C9C4BA',S)+creneaux(291,56,23,'#C9C4BA')+p('M298 82v-10a5 5 0 0 1 10 0v10Z','#4A3A2C')
    +[32,58].map((x,i)=>r(x,156-i*8,24,44+i*8,['#F0E2C0','#E6CFA0'][i],S)+p(`M${x-2} ${156-i*8}L${x+12} ${138-i*6}L${x+26} ${156-i*8}Z`,'#A65B45',S)+L(`M${x} ${178-i*3}H${x+24}M${x+12} ${156-i*8}V${178-i*3}`,'#7A5230',2)+r(x+8,188,8,12,'#6B4A2B')).join('')
    +r(128,160,84,40,'#C98B6B',S)+p('M124 160L134 146H206L216 160Z','#6E7B8C',S)+[134,162,190].map(x=>r(x,182,9,18,'#5A3A22',S)+fen(x+11,168,8,9)).join('')+L('M156 160V200M184 160V200','#7A4A36',2)
    +immeuble(262,200),'Six maisons : tente, maison antique, chaumière et château, maisons de ville, logements ouvriers, immeuble');
  const deplacer=cases([['🚶','Préhistoire','à pied','#F3EADB'],['🐂','Antiquité','à pied, en chariot, en bateau','#FFF3CF'],['🐎','Moyen Âge','à pied, à cheval','#E4F3DC'],['⛵','Temps modernes','carrosse, cheval, bateau à voiles','#DDEBF8'],['🚂','XIXe siècle','train à vapeur, voiture à cheval','#F3E0EC'],['✈️','Aujourd’hui','voiture, métro, TGV, avion','#F1F0F8']]);
  const ecole=svg(206,r(0,0,170,206,'#EFE3C8')+r(170,0,170,206,'#E8F1FA')+r(0,168,170,38,'#B98F62')+r(170,168,170,38,'#D5DCE4')+T(85,18,'Vers 1900',13)+T(255,18,'Aujourd’hui',13)
    +r(56,30,70,40,'#2F3A36','stroke="#6B4A2B" stroke-width="4"')+T(91,54,'a b c',15,'#fff')
    +r(12,112,30,50,'#3A3A40',S)+r(18,128,18,14,'#E8792B',S)+r(23,44,8,68,'#3A3A40',S)+L('M15 162V170M39 162V170','#3A3A40',4)
    +perso(108,178,'#4A4A55','','#E8BE98','#5A3A22')+r(72,148,78,8,'#8B5E3C',S)+L('M80 156V190M142 156V190','#6B4A2B',5)+r(80,139,10,10,'#26306B',S)+L('M122 148L130 134','#4A4036',2)+p('M130 134q6 -15 11 -13q1 8 -8 15Z','#fff',S)
    +r(206,30,86,46,'#fff','stroke="#7C8796" stroke-width="4"')+T(249,58,'a b c',15,BLEU)
    +perso(226,178,'#4F9A5B','','#C98F63','#2B1D14')+perso(286,178,'#C0504D','','#E8BE98','#B5752E')+r(194,148,128,8,'#E3C48E',S)+L('M204 156V190M312 156V190','#7C8796',4)+r(244,128,26,18,'#3A3A40',S)+r(247,131,20,12,'#8EC5E8')+L('M204 146L218 140','#3F6FA8',4)
    +num(1,44,90)+num(2,153,114)+num(3,203,128)+num(4,257,114)+num(5,256,182),'Une classe vers 1900 et une classe aujourd’hui, avec cinq éléments numérotés');

  // ── Personnages ──
  const pf=(x,y,n,d,c,h,k,pe)=>perso(x,y,c,h,pe,k)+T(x,y+14,n,11.5)+(d?T(x,y+27,d,10.5,'#555'):'');
  const celebres=svg(300,[['#F8E4AE','Antiquité',0,74],['#CBE3C6','Moyen Âge',74,74],['#C9DFF2','Temps modernes',148,74],['#EBCFE0','Époque contemporaine',222,78]].map(([c,s,y,h])=>r(0,y,340,h,c)+T(22,y+20,s,12.5,undefined,'start')).join('')
    +fleche(9,8,9,292,ROUGE)+[[210,57,'Cléopâtre','','#F2C230','couronne','#1E1A1A','#D9A57C'],[210,131,'Aliénor d’Aquitaine','','#8C2F39','couronne','#8A5A32']].map(a=>pf(...a)).join('')
    +pf(176,198,'Molière','','#6B4A8C','','#5A3A22')+pf(274,198,'Mozart','','#C0504D','','#E8E8EC')+pf(176,276,'Marie Curie','','#3A3A48','','#8A7A6A')+pf(274,276,'Joséphine Baker','','#E0A030','','#1E1A1A','#9A6840')
    +T(22,42,'dernière reine','11','#555','start')+T(22,56,'d’Égypte','11','#555','start')+T(22,116,'XIIe siècle','11','#555','start')+T(22,190,'XVIIe et','11','#555','start')+T(22,204,'XVIIIe siècles','11','#555','start')+T(22,268,'XIXe et','11','#555','start')+T(22,282,'XXe siècles','11','#555','start'),'Six personnages célèbres rangés par période, du plus ancien au plus récent');
  const poule=(x,y)=>p(`M${x-9} ${y-8}Q${x} ${y+6} ${x+8} ${y-6}L${x+9} ${y-14}L${x+4} ${y-15}L${x+2} ${y-8}Z`,'#F7F2E4',S)+p(`M${x+9} ${y-13}l5 2l-5 2Z`,'#E8792B')+L(`M${x+4} ${y-16}h4`,ROUGE,3)+L(`M${x-1} ${y}v5M${x+3} ${y}v5`,'#E8792B',1.5);
  const vies=svg(266,[['#E4F3DC',0,0],['#FFF1C9',170,0],['#F3E0EC',0,133],['#E3E6EA',170,133]].map(([c,x,y])=>r(x+2,y+2,166,129,c,'rx="9"')).join('')
    +perso(60,92,'#8C6B3F','coiffe')+poule(98,84)+poule(122,88)+p('M18 92q-4 -16 10 -18q14 2 10 18Z','#55555C',S)+L('M20 72q8 -8 16 0','#55555C',2)+T(85,109,'Une paysanne',12)+T(85,123,'du Moyen Âge',12)
    +perso(214,92,'#7A5A3A','chapeau')+r(236,70,54,6,'#C99A5B',S)+L('M242 76V94M284 76V94','#8B5E3C',4)+r(248,62,18,8,'#8B5E3C',S)+zoom(310,92,.78,perso(0,0,'#6E8B5A'))+T(255,109,'Un artisan du XVIIe s.',12)+T(255,123,'et son apprenti',12)
    +perso(44,225,'#5B7285','')+r(70,172,86,50,'#8A8A90',S)+[...Array(8)].map((_,i)=>L(`M${78+i*10} 180V210`,'#F7F2E4',2.5)).join('')+r(74,206,78,10,'#D9A7C7',S)+C(150,178,9,'#55555C','stroke="#2B2B3A" stroke-width="2"')+T(85,242,'Une ouvrière',12)+T(85,256,'vers 1880',12)
    +p('M176 194H212V226H300V194H334V228H176Z','#8C6B4A')+soldat(240,225)+r(262,202,18,12,'#fff',S)+L('M262 202L271 209L280 202','#4A4036',1.5)+T(255,242,'Un soldat de 1916',12)+T(255,256,'dans une tranchée',12)
    +num(1,16,17)+num(2,186,17)+num(3,16,150)+num(4,186,150),'Quatre personnes ordinaires : paysanne, artisan, ouvrière, soldat');
  const fiole=(x,y,c)=>p(`M${x-3} ${y-20}V${y-10}L${x-9} ${y}H${x+9}L${x+3} ${y-10}V${y-20}Z`,c,S);
  const identite=svg(190,r(0,0,340,190,'#EEF1FB')+r(8,8,324,174,'#fff','rx="10" stroke="#3F6FA8" stroke-width="2"')+r(18,20,84,100,'#DDEBF8',S)+zoom(60,118,1.75,perso(0,0,'#3A3A48','','#E8BE98','#8A7A6A'))+fiole(40,156,'#9BE8A4')+fiole(66,156,'#8EC5E8')+fiole(90,156,'#F3CE73')+L('M24 158H102','#6B4A2B',4)
    +[['1','Marie Curie','savante'],['2','Époque contemporaine','France, XIXe et XXe s.'],['3','Logement à Paris ou près','expériences dans un hangar'],['4','Étudie la radioactivité','deux prix Nobel']].map(([n,a,b],i)=>num(n,124,32+i*42)+T(140,30+i*42,a,13,undefined,'start')+T(140,45+i*42,b,11.5,'#555','start')).join(''),'Carte d’identité de Marie Curie en quatre parties');

  const I=(id,titre,avant,dessin,legende,note)=>({id:'histoire-ce2-'+id,titre,avant,svg:dessin,...(legende?{legende}:{}),...(note?{note}:{})});
  return {
    'calendrier-ce2':[
      I('roue-jours','La roue des jours','La journée et la semaine',roue,null,'Après dimanche, lundi revient. La roue tourne sans fin.'),
      I('roue-annee','La roue de l’année','Les 4 saisons',annee,null,'Le nombre rouge est le nombre de jours du mois. Une saison commence vers le 20, 21 ou 22 d’un mois, pas le 1er.')],
    'durees-ce2':[
      I('horloge','Il est 3 h 30 ou 15 h 30','Lire l',lire,['La petite aiguille : les heures. Elle est entre 3 et 4','La grande aiguille : les minutes. Sur le 6, elle montre 30 minutes']),
      I('bonds','Le film dure combien de temps ?','Calculer une durée',bonds,null,'J’avance par petits bonds, puis j’ajoute les durées.'),
      I('quart-heure','Une heure, c’est 60 minutes','Le piège',parts,null,'La partie coloriée montre le chemin de la grande aiguille.')],
    'reperes-ce2':[
      I('unites','Dix par dix','De grandes unités',unites,null,'Une ligne entière tient dans la première case de la ligne du dessous.'),
      I('trouver-siecle','Je cache, puis j’ajoute 1','Trouver le siècle',siecle),
      I('avant-apres','Avant et après Jésus-Christ','Avant et après',avjc,null,'Avant Jésus-Christ, on compte à l’envers : 300 av. J.-C. est plus ancien que 52 av. J.-C.')],
    'generations-ce2':[
      I('sens-unique','Le temps avance toujours','Le temps ne revient',vie,null,'La flèche va dans un seul sens : on ne redevient jamais un bébé.'),
      I('arbre','Un arbre généalogique','L\'arbre',arbreG,['Mes grands-parents','Mes parents, mon oncle et ma tante','Moi, ma cousine et mon cousin'],'Chaque bande de couleur est une génération. C’est un exemple : toutes les familles sont différentes.'),
      I('frise-famille','La frise d’une famille','La frise de ma vie',famille,null,'En haut : la famille. En bas : le pays et le monde. Entre deux marques, il y a toujours 10 ans.')],
    'frise-ce2':[
      I('recit-chat','L’histoire du chat, dans l’ordre','L\'ordre du temps',chat,null,'Deux cases l’une sous l’autre se passent en même temps.'),
      I('periodes','Les cinq grandes périodes','Les grandes périodes',friseP,null,'Ici, les longueurs ne sont pas justes : la Préhistoire est de loin la plus longue.'),
      I('traces','Chercher les traces du passé','Les traces du passé',traces,['L’archéologue fouille le sol avec soin','Un outil en pierre','Un os','Une pièce de monnaie','L’historien étudie et compare les documents','Une lettre','Une photo','Une vieille église'])],
    'prehistoire-ce2':[
      I('tres-longue','La plus longue des périodes','Une très longue',longue,null,'Ici, les longueurs sont justes : une même longueur représente toujours une même durée.'),
      I('nomades','Un campement de nomades','Le Paléolithique',paleo,['Les tentes en peaux, faciles à déplacer','Un chasseur et sa lance','Le feu : il chauffe, éclaire et cuit','On taille un outil en silex','On cueille des fruits','Une peinture dans une grotte'],'Dessin simplifié. Ils peignaient souvent dans des salles profondes, sans y habiter.'),
      I('sedentaires','Un village d’agriculteurs','Le Néolithique',neo,['Des maisons : on reste au même endroit','On cultive des plantes','On élève des animaux','Une poterie','Une hache en pierre polie','Des menhirs'])],
    'antiquite-ce2':[
      I('gaulois','Un village gaulois','Les Gaulois',gaulois,['Une maison en bois et en terre, au toit de chaume','Un artisan travaille le fer','Une roue en bois','Un champ cultivé','Une ville fortifiée, sur la colline']),
      I('alesia','Alésia, en Gaule','La conquête romaine',gaule,null,'Carte de la France d’aujourd’hui. La Gaule couvrait à peu près ce territoire. Alésia : victoire de César.'),
      I('ville-romaine','Une ville gallo-romaine','La vie gallo-romaine',ville,['L’aqueduc apporte l’eau','L’amphithéâtre','Le forum : la grande place','Les thermes : les bains publics','Le théâtre','Une route pavée'],'Dessin simplifié.')],
    'moyen-age-ce2':[
      I('trois-personnages','Mille ans et trois personnages','Trois personnages',persosMA),
      I('chateau','Le château fort et le village','Les seigneurs',chateau,['Le donjon','Les remparts','Une tour','Le pont-levis','La dame et le seigneur','Les maisons des paysans','Les paysans donnent une partie des récoltes'],'Dessin simplifié.'),
      I('imprimerie','L’imprimerie va plus vite','Une nouveauté',imprim)],
    'temps-modernes-ce2':[
      I('colomb','Le voyage de Colomb en 1492','Les grands voyages',colomb,['Départ d’Espagne','Arrivée en Amérique, où vivent déjà des peuples','L’Asie : c’est elle que Colomb cherchait'],'Trajet simplifié. En pointillé bleu : la route vers l’Asie qu’il imaginait.'),
      I('quatre-continents','Un continent de plus sur les cartes','L\'image du monde',quatre,null,'Carte d’aujourd’hui. Avant 1492, les cartes faites en Europe montraient seulement l’Europe, l’Asie et l’Afrique.'),
      I('versailles-paysans','Deux vies très différentes','La vie de tous les jours',versailles,['Le château de Versailles','Le roi et les nobles : fêtes, bals, spectacles','Une petite maison de paysans','Les paysans cultivent et paient des impôts'])],
    'representations-monde-ce2':[
      I('quatre-images','Quatre images du monde','Des images du monde',images,null,'Dessins simplifiés.'),
      I('copernic','Qui tourne autour de qui ?','La Terre tourne',copernic,null,'Les tailles et les distances ne sont pas justes : le Soleil est bien plus gros que la Terre.')],
    'xixe-siecle-ce2':[
      I('locomotive','Un train à vapeur','Le temps des usines',loco,['Le charbon','Il brûle dans la machine','La vapeur','Elle fait tourner les roues']),
      I('journee-ouvriere','La longue journée d’une ouvrière','Le temps des usines',journee,null,'Chaque case est une heure. Ici, 12 heures de travail : c’était souvent encore plus.'),
      I('frise-xixe','Le XIXe siècle, de 1801 à 1900','Le piège',frise19,['1789 : prise de la Bastille','1792 : la France devient une république','1804 : Napoléon devient empereur','1881 et 1882 : les lois de Jules Ferry sur l’école','1889 : la tour Eiffel'])],
    'xxe-siecle-ce2':[
      I('frise-xxe','Le XXe siècle sur une frise','Deux guerres',frise20),
      I('tranchee','Une tranchée en 1914-1918','Deux guerres',tranchee,['Un long fossé creusé dans la terre','Un soldat avec son casque','Une lettre de la famille','La pluie et le froid'],'Dessin simplifié, vu en coupe.'),
      I('maison-1950','La maison après 1950','La vie quotidienne',maison50,['Le réfrigérateur','La machine à laver','La télévision','La voiture','La salle de bains, avec l’eau courante'])],
    'modes-vie-ce2':[
      I('se-loger','Se loger, époque par époque','Comparer les époques',loger),
      I('se-deplacer','Se déplacer, époque par époque','Comparer les époques',deplacer),
      I('ecole','L’école, avant et maintenant','L\'école',ecole,['Le poêle chauffe la classe','La plume et l’encre','Le stylo','L’écran','Filles et garçons apprennent ensemble'])],
    'personnages-ce2':[
      I('celebres','Six personnages sur la frise','Des personnages célèbres',celebres,null,'La flèche va du plus ancien au plus récent.'),
      I('vies-ordinaires','Quatre vies ordinaires','Quatre vies',vies,['Elle travaille aux champs, s’occupe des poules et cuit la soupe','Il fabrique des meubles à la main','Elle travaille debout, dans le bruit des machines','Il porte un casque et attend les lettres de sa famille']),
      I('carte-identite','Un exemple : Marie Curie','Faire la carte',identite,['Son nom et son métier','Son époque et son pays','Sa vie','Ce qu’elle a fait d’important'])],
  };
})();
