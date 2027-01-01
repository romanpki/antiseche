// Illustrations des cours de géographie 5e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['geo-5e']=(function(){
  const {svg,r,p,num,S,arbre,maison,sillons,fleche,emoji,xy,terre}=ILLU;

  // ── Outils du fichier ──
  const N='#2B2B3A',R='#B3261E',V='#2F6239',B='#1F4F7A',O='#7A5A08',L='#5B3E8C';
  const rose='#FBE9E4',vert='#E6F2E1',bleu='#E3EEF8',jaune='#FFF3D1',lilas='#EEEAF7',gris='#F6F5FB';
  const tx=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const txh=(x,y,s,f=10.5,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  const lignes=(x,y,l,f=11,c=N,a)=>l.map((s,i)=>tx(x,y+i*(f+2.5),s,f,c,a)).join('');
  const lig=(d,c,e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const pil=(x,y,w,h,f,c)=>r(x,y,w,h,f,`rx="9"${c?` stroke="${c}" stroke-width="1.5"`:''}`);
  const boite=(x,y,w,l,f='#fff',c='#8B8376',ct=N,t=11)=>pil(x,y,w,l.length*(t+2.5)+11,f,c)+lignes(x+w/2,y+t+5,l,t,ct);
  const n7=(n,x,y)=>`<circle cx="${x}" cy="${y}" r="7.5" fill="#fff" stroke="${R}" stroke-width="1.6"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${R}">${n}</text>`;
  const gens=(x,y,c,k=1)=>rond(x,y-28*k,5.5*k,c)+p(`M${x-8*k} ${y}V${y-13*k}Q${x-8*k} ${y-20*k} ${x} ${y-20*k}Q${x+8*k} ${y-20*k} ${x+8*k} ${y-13*k}V${y}Z`,c);
  const cles=l=>`<div class="illu-cles">${l.map(([c,s])=>`<span><i style="background:${c}"></i>${s}</span>`).join('')}</div>`;
  const zone=(...a)=>ILLU.zone(...a).replace(/stroke-width="\.3"/g,'stroke-width=".08"');
  const pt=([x,y],c=N)=>rond(x,y,3.2,c,'stroke="#fff"');
  const nl=(n,q,dx,dy)=>lig(`M${q.join(' ')}l${dx} ${dy}`,N,1)+pt(q)+n7(n,q[0]+dx,q[1]+dy);
  const usine=(x,y)=>r(x,y-18,46,18,'#C9C4BA',S)+p(`M${x} ${y-18}V${y-27}L${x+15} ${y-18}V${y-27}L${x+30} ${y-18}V${y-27}L${x+46} ${y-18}Z`,'#8B95A3',S)+r(x+36,y-44,7,26,'#9A5A48',S);
  const fumee=(x,y,c='#9A98A3')=>rond(x,y,5,c)+rond(x+7,y-6,7,c)+rond(x+17,y-10,9,c);
  const immeuble=(x,y,w,h,c='#9FB0C8')=>r(x,y-h,w,h,c,S)+[...Array(Math.floor(h/11)-1)].map((_,i)=>lig(`M${x+4} ${y-h+9+i*11}H${x+w-4}`,'#F7E9B4',3)).join('');
  const eclat=(x,y,a)=>p('M'+[...Array(20)].map((_,i)=>{const g=i*Math.PI/10,q=i%2?a*.55:a;return `${(x+q*Math.cos(g)).toFixed(1)} ${(y+q*Math.sin(g)).toFixed(1)}`;}).join('L')+'Z','#F2902E','stroke="#B3261E" stroke-width="2"')+rond(x,y,a*.32,'#F7E27A');
  const goutte=(x,y,c='#3F86BD',k=1)=>p(`M${x} ${y-9*k}Q${x+8*k} ${y+1*k} ${x+6*k} ${y+5*k}A6.5 6.5 0 0 1 ${x-6*k} ${y+5*k}Q${x-8*k} ${y+1*k} ${x} ${y-9*k}Z`,c);
  const eolienne=(x,y,h=44)=>lig(`M${x} ${y}V${y-h}`,'#6B6F7C',3)+[90,210,330].map(a=>{const g=a*Math.PI/180;return lig(`M${x} ${y-h}l${(18*Math.cos(g)).toFixed(1)} ${(-18*Math.sin(g)).toFixed(1)}`,'#6B6F7C',3);}).join('')+rond(x,y-h,2.5,'#4A4036');

  // ═══ 1. Démographie ═══
  const XP=a=>+(34+(a-1800)/300*296).toFixed(1),YP=v=>+(158-v*12.6).toFixed(1);
  const population=svg(190,r(0,0,340,190,gris)+[0,2,4,6,8,10].map(v=>lig(`M34 ${YP(v)}H330`,v?'#D5D2E0':N,v?1:2)+tx(28,YP(v)+4,v,11,N,'end')).join('')+[1800,1850,1900,1950,2000,2050,2100].map(a=>lig(`M${XP(a)} 158V162`,N,1.5)+tx(Math.min(XP(a),324),174,a,10.5)).join('')
    +`<path d="M${XP(1800)} ${YP(1)}C${XP(1870)} ${YP(1.25)} ${XP(1920)} ${YP(1.8)} ${XP(1950)} ${YP(2.5)}C${XP(1975)} ${YP(3.9)} ${XP(2000)} ${YP(6.4)} ${XP(2022)} ${YP(8)}L${XP(2022)} 158H${XP(1800)}Z" fill="#9CC3E6" opacity=".6"/>`
    +lig(`M${XP(1800)} ${YP(1)}C${XP(1870)} ${YP(1.25)} ${XP(1920)} ${YP(1.8)} ${XP(1950)} ${YP(2.5)}C${XP(1975)} ${YP(3.9)} ${XP(2000)} ${YP(6.4)} ${XP(2022)} ${YP(8)}`,B,3)+lig(`M${XP(2022)} ${YP(8)}C${XP(2040)} ${YP(9.2)} ${XP(2060)} ${YP(10)} ${XP(2080)} ${YP(10)}S${XP(2095)} ${YP(10)} ${XP(2100)} ${YP(9.95)}`,R,3,'stroke-dasharray="5 5"')
    +[[1800,1],[1950,2.5],[2022,8]].map(([a,v])=>rond(XP(a),YP(v),4,B,'stroke="#fff"')).join('')+txh(44,136,'1 milliard',11,B,'start')+txh(XP(1950)-8,YP(2.5)-4,'2,5 milliards',11,B,'end')+txh(XP(2022)-8,YP(8)+2,'8 milliards (2022)',11,B,'end')+txh(XP(2070)-4,YP(10)+34,'environ 10 ?',11,R)+tx(8,14,'milliards d’habitants',11,N,'start')+tx(170,187,'années',10),
    'Courbe de la population mondiale de 1800 à 2100');

  const cN='M34 40C100 40 130 40 160 44C220 52 236 130 326 138',cM='M34 46C70 46 84 50 104 76C130 120 180 140 326 144';
  const transition=svg(226,r(0,0,340,226,gris)+r(34,24,56,132,'#E4E1EC')+r(90,24,98,132,rose)+r(188,24,92,132,jaune)+r(280,24,46,132,vert)
    +p('M34 40C100 40 130 40 160 44C220 52 236 130 326 138V144C180 140 130 120 104 76C84 50 70 46 34 46Z','#F0C46A','opacity=".65"')
    +lig(cN,B,3.5)+lig(cM,R,3.5,'stroke-dasharray="7 4"')+lig('M34 20V156H330',N,2)
    +txh(206,48,'natalité',11.5,B,'start')+txh(112,138,'mortalité',11.5,R,'end')+tx(164,86,'la population',11)+tx(164,99,'augmente vite',11)
    +tx(26,44,'fort',10.5,N,'end')+tx(30,148,'faible',10,N,'end')+tx(330,168,'temps',10.5,N,'end')
    +num(1,62,184)+num(2,139,184)+num(3,234,184)+num(4,294,184)+lignes(62,208,['avant'],10.5)+lignes(139,208,['la mortalité','baisse'],10.5)+lignes(230,208,['la natalité baisse','à son tour'],10.5)+lignes(302,208,['après'],10.5),
    'Courbes de la natalité et de la mortalité pendant la transition démographique');

  const pyr=(x,l)=>l.map((w,i)=>{const y=150-i*12;return r(x-w,y,w-1,11,'#7FA8D8','stroke="#fff" stroke-width=".6"')+r(x+1,y,w-1,11,'#E3A56B','stroke="#fff" stroke-width=".6"');}).join('')+lig(`M${x} 50V162`,N,1.5);
  const pyramides=svg(216,pil(2,2,166,212,jaune)+pil(172,2,166,212,bleu)+tx(85,20,'population jeune',12.5,O)+tx(255,20,'population vieillissante',12.5,B)
    +pyr(85,[56,50,43,36,29,22,15,9,4])+pyr(255,[28,31,35,39,43,45,41,34,20])+[85,255].map(x=>tx(x-50,44,'hommes',11,'#35639A')+tx(x+50,44,'femmes',11,'#9A5A22')).join('')
    +[[5,0],[5,1]].map(([,i])=>tx(6+i*170,160,'0 an',10,N,'start')).join('')+lignes(85,182,['base large :','forte natalité'],11.5,O)+lignes(255,182,['base étroite, sommet large :','faible natalité, plus d’aînés'],11,B),
    'Deux pyramides des âges : base large à gauche, base étroite et sommet large à droite');

  // ═══ 2. Richesse ═══
  const XI=v=>10+v*320;
  const idh=svg(210,r(0,0,340,210,gris)+[[rose,'SANTÉ',['espérance','de vie'],R],[bleu,'ÉDUCATION',['durée de','scolarisation'],B],[jaune,'NIVEAU DE VIE',['revenu par','habitant'],O]].map(([f,a,l,c],i)=>pil(4+i*113,6,106,78,f,c)+tx(57+i*113,48,a,11,c)+lignes(57+i*113,64,l,11)).join('')
    +lig('M57 36c-10 -7 -12 -16 -5 -18q4 0 5 5q1 -5 5 -5c7 2 5 11 -5 18Z',R,2.5)+p('M154 16L170 21L186 16V32L170 37L154 32Z','#fff','stroke="#1F4F7A" stroke-width="2"')+lig('M170 21V37',B,2)+[0,1,2].map(i=>`<ellipse cx="283" cy="${34-i*6}" rx="13" ry="4" fill="#F2C94C" stroke="#7A5A08"/>`).join('')
    +[57,170,283].map(x=>fleche(x,86,170+(x-170)*.45,108,N,0,2)).join('')+tx(170,126,'IDH, de 0 à 1',13)
    +[...Array(10)].map((_,i)=>r(XI(i/10),150,32,16,['#F6DCC8','#F1CBB0','#ECBB98','#E6CC9A','#DFD79C','#CBD99A','#B0CF8E','#93C37F','#74B36C','#55A15A'][i])).join('')+r(10,150,320,16,'none',S)+[0,.2,.4,.6,.8,1].map(v=>tx(XI(v),180,String(v).replace('.',','),11)).join('')
    +lig(`M${XI(.92)} 150V144`,N,2)+tx(XI(.92)-6,142,'France : environ 0,92',11,V,'end')+lig(`M${XI(0)+2} 190H${XI(.4)}M${XI(.95)} 184V190`,N,2)+tx(74,204,'Soudan du Sud',11,R)+tx(334,204,'plus de 0,95 : Suisse, Norvège, Islande',10.5,V,'end'),
    'L’IDH combine santé, éducation et niveau de vie sur une échelle de 0 à 1');

  const RI='#5B9BD5',EM='#F0B94A',PM='#C0504D';
  const mondeR=zone([-170,76,180,-50],{[RI]:['United States of America','Canada','France','Germany','United Kingdom','Ireland','Belgium','Netherlands','Luxembourg','Switzerland','Austria','Italy','Spain','Portugal','Norway','Sweden','Finland','Denmark','Iceland','Japan','Australia'],[EM]:['China','India','Brazil','South Africa'],[PM]:['Haiti','Niger','Chad','S. Sudan','Somalia','Afghanistan','Yemen']},
    pos=>nl(1,pos(-98,40),0,0)+nl(1,pos(10,48),-18,4)+nl(1,pos(138,36),14,-4)+nl(1,pos(134,-25),0,0)+nl(2,pos(104,35),0,0)+nl(2,pos(79,22),0,0)+nl(2,pos(-52,-10),0,0)+nl(2,pos(24,-30),0,0)+nl(3,pos(13,17),-2,-14)+nl(3,pos(-72.5,19),14,-8)+nl(3,pos(66,34),-7,-14)+nl(3,pos(47,15.5),16,2),
    'Planisphère : exemples de pays riches, émergents et moins avancés')+cles([[RI,'1 : pays riches'],[EM,'2 : pays émergents'],[PM,'3 : pays moins avancés']]);

  const echelles=svg(188,[['dans le monde','entre pays',bleu,B],['dans un pays','entre régions',vert,V],['dans une ville','entre quartiers',jaune,O]].map(([a,b,f,c],i)=>pil(3+i*113,2,108,184,f)+tx(57+i*113,20,a,12,c)+tx(57+i*113,178,b,11.5,c)).join('')
    +`<svg x="7" y="36" width="100" height="56" viewBox="0 0 340 170" style="width:100px;height:56px;max-width:none;margin:0;border-radius:0">${r(0,0,340,170,'#CFE6F4')}${terre({'#3F7FBD':['United States of America'],'#C0504D':['Mexico']})}</svg>`+lig('M25 58V104M31 66L78 104',N,1.2)+lignes(30,118,['États-','Unis'],11,B)+lignes(82,118,['Mexique'],11,R)+tx(57,152,'plus ou moins riches',10)
    +immeuble(126,92,14,48)+immeuble(142,92,16,38,'#B8C4D6')+maison(178,76,20,14)+sillons(168,92,46,10,'#E9D27A')+lig('M166 34V102','#8A8496',1.5,'stroke-dasharray="4 4"')+lignes(141,118,['dyna-','mique'],11,B)+lignes(194,118,['en','retard'],11,R)+tx(170,152,'villes et campagnes',10.5)
    +r(236,66,24,26,'#fff',S)+p('M233 66L248 54L263 66Z','#7C8796',S)+r(264,82,14,8,'#6AB6DE',S)+r(232,92,48,4,'#6B6F7C')+[[286,92],[300,92],[314,92],[292,80],[307,80],[300,68]].map(([x,y],i)=>r(x,y-11,13,11,['#C98B6B','#B9A27A','#A8B0B8'][i%3],S)+lig(`M${x-1} ${y-11}l15 -3`,'#6B6459',2)).join('')+lig('M282 50V98',R,2.5)+lignes(256,118,['quartier','aisé'],11,B)+lignes(308,118,['bidon-','ville'],11,R)+tx(283,152,'Rio, Mumbai, Le Cap',10.5),
    'Les inégalités à trois échelles : monde, pays, ville');

  // ═══ 3. Énergie et eau ═══
  const ressources=svg(222,pil(2,2,166,150,'#EAE4DC')+pil(172,2,166,150,vert)+tx(85,20,'NON RENOUVELABLES',12,R)+tx(255,20,'RENOUVELABLES',12,V)
    +r(28,34,26,34,'#3E424D','rx="3"')+lig('M28 46H54M28 56H54','#8A8F9C',2)+p('M74 66L78 46L94 38L108 50L106 66Z','#2B2B33',S)+lig('M82 52l8 5l8 -7','#6A6D78',2)+p('M138 68Q122 60 132 44Q134 52 138 50Q138 40 142 34Q156 50 150 62Q146 68 138 68Z','#4C8FD0',S)+lignes(85,86,['pétrole, charbon, gaz,','uranium'],11.5)+lignes(85,120,['quantité limitée : elles','finissent par s’épuiser'],10.5,R)
    +rond(196,50,11,'#F7CF55','stroke="#C48F1C"')+[...Array(8)].map((_,i)=>{const g=i*Math.PI/4;return lig(`M${196+15*Math.cos(g)} ${50+15*Math.sin(g)}L${196+19*Math.cos(g)} ${50+19*Math.sin(g)}`,'#E0A92E',2.5);}).join('')+eolienne(236,72,30)+goutte(278,54,'#3F86BD',1.5)+p('M308 72Q300 50 318 36Q330 56 312 72Z','#5E9A4B',S)+lignes(255,86,['soleil, vent, eau,','biomasse'],11.5)+lignes(255,120,['se reconstituent vite, si','on ne les surexploite pas'],10.5,V)
    +tx(170,170,'Énergie consommée dans le monde',12)+r(10,178,256,24,'#5A5560',S)+r(266,178,64,24,'#9CCB93',S)+tx(138,194,'énergies fossiles : environ 80 %',12,'#fff')+tx(298,194,'20 %',12)+tx(330,217,'nucléaire et renouvelables',10.5,N,'end'),
    'Ressources renouvelables et non renouvelables, et part des énergies fossiles');

  const eau=svg(224,pil(2,2,166,220,bleu)+pil(172,2,166,220,jaune)+lignes(85,18,['100 gouttes','d’eau de la planète'],11.5,B)+lignes(255,18,['100 gouttes','d’eau prélevée'],11.5,O)
    +[...Array(100)].map((_,i)=>{const x=i%10,y=Math.floor(i/10);return (i<97?r(15+x*14,40+y*14,12,12,'#4C86B0','rx="3"'):r(15+x*14,40+y*14,12,12,'#fff','rx="3" stroke="#B3261E" stroke-width="2.5"'))+r(185+x*14,40+y*14,12,12,i<70?'#8DBB6A':i<90?'#8A8496':'#F2A65A','rx="3"');}).join('')
    +tx(85,196,'97 salées',12,'#2F628A')+tx(85,211,'3 douces (case rouge)',11.5,R)+tx(255,194,'70 agriculture (vert)',11,'#3D6E2A')+tx(255,206.5,'20 industrie (gris)',11,'#5A5560')+tx(255,219,'10 usages domestiques',11,'#9A4E10'),
    'Sur 100 gouttes d’eau de la planète, 97 sont salées ; sur 100 gouttes prélevées, 70 vont à l’agriculture');

  const nil=(()=>{const carte=zone([20,33,48,7],{'#F3DC9A':['Egypt'],'#EBC7A0':['Sudan'],'#B9D6A0':['Ethiopia']},pos=>{const l=(a,w)=>lig('M'+a.map(q=>pos(...q).join(' ')).join('L'),'#2F7DB8',w);
      return l([[31.2,7],[30.5,9.5],[32.5,13.2],[32.5,15.6]],3)+l([[37.3,11.8],[37.8,10.6],[36.5,10],[35.1,11.2],[34,12.6],[32.5,15.6]],3)+l([[32.5,15.6],[33.8,17.8],[32.2,18.8],[30.6,19.2],[31.3,21.5],[32.9,24],[32.7,25.9],[31.2,27.6],[31.2,30],[30.5,31.4]],4.5)+l([[31.2,30],[31.8,31.5]],3)
      +lig(`M${pos(35.1,11.2)[0]-9} ${pos(35.1,11.2)[1]-5}l17 11`,R,5)+nl(1,pos(35.1,11.2),14,-14)+nl(2,pos(32.5,15.6),-17,0)+nl(3,pos(31.2,30),18,2)
      +txh(...pos(26.5,25.5),'Égypte',12.5)+txh(...pos(27.5,15),'Soudan',12.5)+txh(...pos(40.5,8.7),'Éthiopie',12.5)+fleche(...pos(36.3,18.5),...pos(36.3,23.5),B,0,3)+txh(pos(37,21)[0],pos(37,21)[1]-3,'l’eau coule',11,B,'start')+txh(pos(37,21)[0],pos(37,21)[1]+11,'vers l’aval',11,B,'start');},'Carte du Nil : barrage en Éthiopie, en amont du Soudan et de l’Égypte');return carte;})();

  // ═══ 4. Alimentation ═══
  const epi=(x,y)=>lig(`M${x} ${y}V${y-22}`,'#B98A2B',1.8)+[0,1,2].map(i=>`<ellipse cx="${x-3.5}" cy="${y-13-i*5}" rx="2" ry="3.6" fill="#E0AE3C" transform="rotate(-25 ${x-3.5} ${y-13-i*5})"/><ellipse cx="${x+3.5}" cy="${y-13-i*5}" rx="2" ry="3.6" fill="#E0AE3C" transform="rotate(25 ${x+3.5} ${y-13-i*5})"/>`).join('')+`<ellipse cx="${x}" cy="${y-27}" rx="2.2" ry="4" fill="#E0AE3C"/>`;
  const faim=svg(222,pil(4,4,332,104,bleu)+[...Array(12)].map((_,i)=>i<11?gens(24+i*26.5,52,'#4C7FB0',1):gens(24+i*26.5,52,R,1)+rond(24+i*26.5,35,20,'none','stroke="#B3261E" stroke-width="2" stroke-dasharray="4 3"')).join('')+tx(170,76,'Environ 1 personne sur 12 souffre de la faim',12,R)+tx(170,94,'(environ 700 millions sur plus de 8 milliards)',11)
    +pil(4,114,332,104,jaune)+[0,1,2].map(i=>{const x=14+i*106;return r(x,122,100,52,i<2?'#FFFDF5':'#E5E1DA',`rx="8" stroke="${i<2?'#B98A2B':'#8A8496'}" stroke-width="1.5"`)+[0,1,2,3].map(j=>epi(x+20+j*20,166)).join('');}).join('')+lig('M232 128L322 168M322 128L232 168',R,3.5)+tx(170,192,'Environ 1/3 de la nourriture est perdu ou gaspillé',12,R)+tx(170,208,'2/3 sont mangés ou utilisés',11),
    'Environ une personne sur douze a faim alors qu’un tiers de la nourriture est perdu ou gaspillé');

  const tracteur=(x,y)=>r(x+14,y-24,26,14,'#C5352B',S)+r(x,y-36,18,26,'#C5352B',S)+r(x+3,y-33,12,11,'#CFE6F4',S)+rond(x+8,y-9,9,'#33333D',S)+rond(x+8,y-9,3.5,'#E0B040')+rond(x+35,y-6,6,'#33333D',S)+lig(`M${x+32} ${y-24}v-9`,'#33333D',3);
  const agri=svg(230,pil(2,2,166,226,jaune)+pil(172,2,166,226,vert)+tx(85,20,'VIVRIÈRE',13,O)+tx(255,20,'PRODUCTIVISTE',13,V)
    +sillons(14,66,42,34,'#D8B56A')+sillons(60,72,34,28,'#C9DC8A')+maison(106,46,26,18)+gens(106,104,'#8C5A2B',.95)+lig('M118 104V78M113 78h10','#5A3A22',2.5)+gens(132,104,'#A8761E',.95)
    +[0,1,2,3].map(i=>r(180,42+i*17,150,13,['#E9D27A','#DFC563'][i%2],'stroke="#B59A3C" stroke-width=".8"')).join('')+tracteur(192,100)+lig('M262 54H326M262 54V72M294 54V72M326 54V72','#6B6F7C',2.5)+[262,278,294,310,326].map(x=>goutte(x,84,'#3F86BD',.55)).join('')
    +[['peu de moyens','machines, engrais,|pesticides, irrigation'],['petites parcelles','hauts rendements'],['pour nourrir|d’abord la famille','pour vendre sur les|marchés mondiaux'],['','pollue sols et eau']].map(([a,b],i)=>{const y=126+[0,30,48,80][i];return lignes(85,y,a.split('|'),11.5)+lignes(255,y,b.split('|'),11.5,i===3?R:N);}).join(''),
    'Comparaison de l’agriculture vivrière et de l’agriculture productiviste');

  const solutions=svg(246,[['Augmenter','la production',jaune,'mais : dégâts','environnementaux',R],['Étendre les','surfaces cultivées',rose,'mais : déforestation','(Amazonie, Indonésie)',R],['Produire','autrement',vert,'agroécologie, bio,','circuits courts',V],['Mieux répartir,','moins gaspiller',bleu,'aide alimentaire,','moins de viande',B]].map(([a,b,f,c,d,k],i)=>{const x=3+(i%2)*168,y=3+Math.floor(i/2)*121;return pil(x,y,166,118,f)+num(i+1,x+14,y+15)+lignes(x+92,y+17,[a,b],12)+lignes(x+83,y+96,[c,d],11,k);}).join('')
    +[40,60,80].map((x,i)=>epi(x,88)).join('')+fleche(104,82,104,44,O,0,4)+[120,134].map(x=>epi(x,88)).join('')
    +[192,210].map(x=>arbre(x,78)).join('')+[228,246].map(x=>r(x,80,9,8,'#9A6B3F',S)+`<ellipse cx="${x+4.5}" cy="80" rx="4.5" ry="2" fill="#E3C79A" stroke="#4A4036"/>`).join('')+sillons(264,62,60,26,'#E9D27A')+fleche(262,54,206,54,R,0,2.5)
    +sillons(24,172,50,34,'#C9DC8A')+arbre(84,198)+arbre(102,198)+arbre(93,184)+rond(138,190,15,'#E9A23C',S)+p('M138 176q2 -9 10 -9q0 8 -10 9Z','#4F8A45',S)
    +rond(206,188,17,'#fff',S)+rond(206,188,12,'#F4F1E6','stroke="#B8B4C6"')+p('M206 188L206 176A12 12 0 0 1 218 188Z','#8DBB6A')+fleche(230,188,256,188,B,0,3)+[272,290,308].map((x,i)=>gens(x,206,['#4C7FB0','#3F8A8A','#8A5BA0'][i],1)).join(''),
    'Quatre solutions pour nourrir dix milliards d’humains');

  // ═══ 5. Changement global ═══
  const serre=svg(216,r(0,0,340,216,'#24305A')+p('M0 62Q170 26 340 62V216H0Z','#9CC9E8')+p('M0 78Q170 44 340 78V62Q170 26 0 62Z','#F0B08A','opacity=".9"')+p('M0 168Q170 146 340 168V216H0Z','#8DBB6A')
    +rond(28,24,15,'#F7CF55','stroke="#E0A92E" stroke-width="3"')+tx(50,20,'Soleil',11.5,'#fff','start')
    +fleche(48,38,106,154,'#F7CF55',0,5)+fleche(150,154,172,18,'#B3261E',0,3.5)+fleche(178,154,214,62,'#B3261E',0,5)+fleche(216,62,246,152,'#B3261E',0,5)
    +usine(262,176)+fumee(302,130,'#6A6475')+arbre(40,168)+arbre(60,166)
    +n7(1,82,92)+n7(2,164,104)+n7(3,164,34)+n7(4,238,98)+n7(5,280,118)+lig('M286 78V62',N,1.5)+tx(286,88,'gaz à effet',11)+tx(286,101,'de serre',11)+tx(170,204,'surface de la Terre',12),
    'Schéma de l’effet de serre : le rayonnement solaire, la chaleur renvoyée et la chaleur retenue');

  const effets=zone([-170,82,180,-50],{},pos=>nl(1,pos(-150,74),14,2)+nl(1,pos(8,46.5),-15,-9)+nl(2,pos(90,22.5),-4,-16)+nl(2,pos(106,10),14,8)+nl(2,pos(5,52.5),0,-16)+nl(3,pos(178,-8),-16,-5)+nl(4,pos(5,16),0,0)+nl(4,pos(0,36.5),-17,0)+nl(5,pos(147,-18),16,8)+nl(6,pos(-1.2,44.5),-18,-4),
    'Planisphère des effets du réchauffement climatique, numérotés');

  const reponses=svg(236,pil(2,2,166,232,vert)+pil(172,2,166,232,bleu)+tx(85,20,'ATTÉNUATION',13,V)+tx(255,20,'ADAPTATION',13,B)+lignes(85,38,['réduire les émissions','de gaz à effet de serre'],11.5)+lignes(255,38,['vivre avec les changements','inévitables'],11.5)
    +eolienne(36,132,46)+p('M58 130L66 104H100L92 130Z','#2F5F9A',S)+lig('M70 104L62 130M82 104L75 130M63 117H97','#9CC3E6',1.5)+r(112,106,44,20,'#D9633F',S)+[116,129,142].map(x=>r(x,110,10,8,'#CFE6F4',S)).join('')+rond(121,128,4,'#33333D')+rond(147,128,4,'#33333D')+lig('M108 133H160','#6B6F7C',2)+arbre(28,166)+arbre(50,166)+arbre(72,166)
    +lignes(122,156,['reboisement'],11)+lignes(85,196,['énergies renouvelables,','transports moins polluants,','sobriété'],11)
    +r(178,112,46,30,'#4C86B0')+lig('M178 112q6 -5 12 0t12 0t12 0t10 0','#fff',2)+p('M224 142L232 96H242L250 142Z','#9A958B',S)+r(248,132,84,10,'#C9B27A')+maison(264,118,20,14)+maison(300,118,20,14)+tx(237,90,'digue',11,N)
    +immeuble(190,178,16,30)+arbre(218,172)+arbre(238,172)+immeuble(252,178,16,24,'#B8C4D6')+[276,290,304,318].map(x=>lig(`M${x} 178V160M${x} 168l-5 -6M${x} 168l5 -6`,'#5E8A3A',2.5)).join('')+lig('M178 179H332','#8B8376',2)
    +lignes(255,196,['digues, villes végétalisées,','cultures qui résistent','à la sécheresse'],11),
    'Atténuer en réduisant les gaz à effet de serre ; s’adapter avec des digues, des arbres en ville, des cultures résistantes');

  // ═══ 6. Risques ═══
  const risque=svg(196,pil(2,2,166,192,jaune)+pil(172,2,166,192,rose)+tx(85,20,'aléa seul',12.5,O)+tx(255,20,'aléa + enjeux vulnérables',11.5,R)
    +r(8,120,154,20,'#E9D3A0')+p('M8 120Q40 104 76 120Q116 106 162 120Z','#DCC084')+usine(58,122)+eclat(90,92,24)+lig('M28 120v-16M28 110h-6v-6M28 113h6v-5','#5E8A3A',3)
    +r(178,120,154,20,'#CFCBC2')+immeuble(180,122,16,52)+immeuble(198,122,15,38,'#B8C4D6')+usine(224,122)+eclat(256,92,24)+maison(282,106,18,16)+maison(308,106,18,16)+[190,210,288,302,320].map(x=>gens(x,139,N,.5)).join('')
    +lignes(85,158,['un désert vide : personne','n’est exposé'],11)+lignes(255,158,['des habitants, des biens'],11)+tx(85,188,'pas de risque majeur',12,V)+tx(255,188,'RISQUE MAJEUR',13,R),
    'La même explosion dans un désert vide puis près d’une ville');

  const catastrophes=zone([-12,66,152,4],{'#F0C46A':['France','Italy','Ukraine','India','Japan']},pos=>nl(1,pos(9.1,45.6),8,18)+nl(2,pos(77.4,23.3),16,-10)+nl(3,pos(30.1,51.4),12,-12)+nl(4,pos(1.44,43.6),-9,16)+nl(5,pos(141,37.4),-16,-10)+nl(6,pos(1.1,49.4),-13,-12)
      +[['Inde',78,17,11.5],['Japon',134,30,11.5],['Ukraine',39,45.2,11]].map(([s,a,b,f])=>txh(...pos(a,b),s,f)).join(''),'Carte de six catastrophes industrielles et technologiques, numérotées');

  const prevention=svg(252,pil(2,2,336,122,vert)+tx(12,20,'AVANT : la prévention (PPRT)',12.5,V,'start')
    +`<ellipse cx="86" cy="86" rx="76" ry="32" fill="#F6DDB8" stroke="${O}" stroke-width="1.5" stroke-dasharray="5 4"/><ellipse cx="86" cy="88" rx="42" ry="20" fill="#F0B0A0" stroke="${R}" stroke-width="2"/>`+usine(62,98)+maison(182,92,20,15)+maison(210,92,20,15)+maison(238,92,20,15)+maison(196,68,20,15)+maison(224,68,20,15)+lig('M284 110V58',N,3)+p('M276 58H292L304 46H264Z','#C5352B',S)+lig('M262 40q-6 6 -6 12M306 40q6 6 6 12',R,2)+tx(286,122,'sirène',10.5)+tx(204,122,'habitations à distance',10.5)
    +pil(2,128,336,122,rose)+tx(12,146,'PENDANT : les bons réflexes',12.5,R,'start')+[0,1,2,3].map(i=>n7(i+1,22+i*84,162)).join('')
    +r(28,180,44,32,'#F3DFC0',S)+p('M24 180L50 160L76 180Z','#9A5A48',S)+r(44,194,12,18,'#6B4A2B',S)+fleche(12,204,40,204,R,0,3)
    +r(112,170,40,42,'#CFE6F4',S)+lig('M132 170V212M112 191H152','#4A4036',2.5)+rond(136,194,2.5,R)
    +r(190,184,56,28,'#F3DFC0',S)+r(187,179,62,6,'#9A5A48',S)+tx(218,203,'ÉCOLE',11)+fleche(166,204,188,204,N,0,3)+lig('M168 196L184 212M184 196L168 212',R,3)
    +r(276,182,50,30,'#8A5BA0','rx="5" stroke="#4A4036" stroke-width="1.5"')+rond(290,197,8,'#E4DCEB',S)+lig('M304 191H320M304 197H320M304 203H320','#E4DCEB',2)+lig('M316 182L324 162',N,2)
    +[['s’abriter','à l’intérieur',50],['fermer portes','et fenêtres',132],['ne pas aller','à l’école',218],['écouter','la radio',301]].map(([a,b,x])=>lignes(x,229,[a,b],11)).join(''),
    'Avant : limiter les constructions autour du site. Pendant : s’abriter, fermer, ne pas aller à l’école, écouter la radio');

  const d=(id,titre,avant,svg,legende,note)=>({id:'geo-5e-'+id,titre,avant,svg,...(legende?{legende}:{}),...(note?{note}:{})});
  return {
    'demographie':[
      d('population','La population mondiale de 1800 à 2100','Une population mondiale',population,null,'Trait plein : passé. Pointillés : projection de l’ONU.'),
      d('transition','La transition démographique','La transition',transition,null,'Courbes simplifiées. La population augmente vite quand la natalité reste forte et que la mortalité baisse.'),
      d('pyramides','Lire une pyramide des âges','Méthode',pyramides,null,'Les plus jeunes sont en bas, les plus âgés en haut. Pyramides simplifiées.')],
    'richesse-pauvrete':[
      d('idh','Trois critères pour un indice : l’IDH','Mesurer la richesse',idh),
      d('carte','Des pays riches, émergents et moins avancés','Un monde très inégal',mondeR,null,'Seuls des exemples sont coloriés.'),
      d('echelles','Des inégalités à toutes les échelles','Des inégalités',echelles)],
    'energie-eau':[
      d('ressources','Deux sortes de ressources','Qu\'est-ce qu\'une ressource',ressources),
      d('eau','L’eau de la planète et ses usages','L\'eau : une ressource',eau,null,'Une case = 1 % environ.'),
      d('nil','Le Nil : un fleuve à partager','Mieux gérer',nil,['Grand barrage de la Renaissance, en Éthiopie (amont)','Rencontre des deux bras du Nil, au Soudan','Vers l’Égypte, en aval : elle craint de manquer d’eau'],'Tracé du fleuve simplifié.')],
    'alimentation':[
      d('faim','Assez de nourriture, mais mal répartie','Une production suffisante',faim),
      d('agricultures','Deux grands types d’agriculture','Deux grands types',agri),
      d('solutions','Nourrir 10 milliards d’humains','Les solutions',solutions)],
    'changement-global':[
      d('effet-serre','L’effet de serre et son renforcement','Le réchauffement',serre,['Le Soleil chauffe la Terre','La Terre renvoie de la chaleur','Une partie repart vers l’espace','Les gaz à effet de serre en retiennent une partie','Les activités humaines ajoutent des gaz : il fait plus chaud'],'Schéma simplifié.'),
      d('effets','Des effets différents selon les régions','Des effets différents',effets,['Fonte des glaces (Arctique, Alpes)','Littoraux bas menacés (Pays-Bas, Bangladesh, delta du Mékong)','Petites îles du Pacifique menacées (Tuvalu, Kiribati)','Sécheresses (Sahel, pourtour méditerranéen)','Récifs de corail qui blanchissent','Érosion de la côte aquitaine']),
      d('reponses','Deux réponses complémentaires','Deux réponses',reponses)],
    'risques':[
      d('alea-enjeux','Même explosion, même risque ?','Le vocabulaire',risque,null,'Risque = aléa × vulnérabilité.'),
      d('catastrophes','Six catastrophes célèbres','Des catastrophes',catastrophes,['Seveso, 1976 : nuage de dioxine','Bhopal, 1984 : gaz toxique','Tchernobyl, 1986 : réacteur nucléaire','Toulouse (AZF), 2001 : explosion','Fukushima, 2011 : séisme, tsunami et accident nucléaire','Rouen (Lubrizol), 2019 : incendie']),
      d('prevention','Prévenir, puis se protéger','Prévenir et se protéger',prevention)]
  };
})();
