// Illustrations des cours d'histoire CM1 : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['histoire-cm1']=(function(){
  const {svg,r,p,t,num,S,arbre,maison,eglise,creneaux,tour,sillons,fleche,etiq,emoji,perso,cases,etapes,face,monde,zone,france}=ILLU;

  // 1. Frise des cinq périodes
  const per=[['Préhistoire','#D9C2A0',2,68],['Antiquité','#F3CE73',70,68],['Moyen Âge','#8FC08A',138,68],['Époque','#9CC3E6',206,64,'moderne'],['Époque','#D9A7C7',270,68,'contemporaine']];
  const dates=[[70,'vers 3300','av. J.-C.','écriture'],[138,'476','','fin de Rome'],[206,'1492','','Amérique'],[270,'1789','','Révolution']];
  const frise=svg(168,
    per.map(([a,c,x,w,b])=>r(x,52,w,44,c,'stroke="#fff" stroke-width="2"')+(b?t(x+w/2,72,a,'style="font-size:10px"')+t(x+w/2,85,b,`style="font-size:${b.length>9?9:10}px"`):t(x+w/2,78,a,'style="font-size:10.5px"'))).join('')
    +dates.map(([x,a,b,c])=>`<path d="M${x} 46V102" stroke="#B3261E" stroke-width="2.5"/>`+(b?t(x,24,a,'style="font-size:11px;fill:#B3261E"')+t(x,38,b,'style="font-size:11px;fill:#B3261E"'):t(x,38,a,'style="font-size:13px;fill:#B3261E"'))+t(x,116,c,'style="font-size:10px"')).join('')
    +p('M138 124H206L330 138H14Z','#8FC08A','opacity=".25"')
    +r(14,138,316,20,'#DDEEDB','stroke="#5E9A58"')
    +t(44,152,'476','style="font-size:11px"')+r(178,138,94,20,'#5E9A58')+t(225,152,'XIe au XIIIe s.','style="font-size:11px;fill:#fff"')+t(308,152,'1492','style="font-size:11px"'),
    'Frise : Préhistoire, Antiquité, Moyen Âge de 476 à 1492, Époque moderne, Époque contemporaine');

  // 2. La seigneurie
  const seigneurie=svg(250,
    r(0,0,340,250,'#DCEBC8')
    +p('M0 0H112V46Q60 66 0 54Z','#B9D6A0')+[[16,22],[38,32],[60,20],[82,32],[100,18],[22,46],[62,46]].map(a=>arbre(...a)).join('')
    +p('M212 250C196 200 232 170 206 128S228 50 204 0H230C252 52 218 86 232 128S222 198 240 250Z','#8EC5E8')
    +p('M0 122H340V134H0Z','#E2CFA3')
    +r(198,117,42,22,'#B5A78F',S)+p('M206 139a7 7 0 0 1 12 0ZM222 139a7 7 0 0 1 12 0Z','#5A8FB0')
    +sillons(8,150,38,36,'#E9D27A')+sillons(50,150,38,36,'#C9DC8A')+sillons(8,190,38,36,'#D8B56A')+sillons(50,190,38,36,'#E9D27A')
    +sillons(252,150,80,74,'#F0DC8C')
    +maison(112,160)+maison(146,172)+maison(112,202)+maison(150,212)
    +eglise(110,112)
    +p('M246 106Q292 44 340 70V112H246Z','#A9C58B')+tour(266,82,14,34)+tour(312,82,14,34)+r(280,62,32,20,'#C9C4BA',S)+creneaux(280,62,32,'#C9C4BA')+tour(288,62,16,32,'#B9B3A7')
    +maison(172,58,24,18,'#D8CFBC','#7C6A58')+`<circle cx="204" cy="70" r="11" fill="none" stroke="#6B4A2B" stroke-width="3"/><path d="M204 59v22M193 70h22" stroke="#6B4A2B" stroke-width="2"/>`
    +p('M30 108v-14a13 13 0 0 1 26 0v14Z','#C98B6B',S)+p('M37 108v-8a6 6 0 0 1 12 0v8Z','#3A2A20')+`<path d="M50 82q6 -8 0 -14" stroke="#888" stroke-width="2" fill="none"/>`
    +r(82,92,22,16,'#8B5E3C',S)+`<path d="M93 92V76M84 76h18" stroke="#5A3A22" stroke-width="3"/>`
    +num(1,324,26)+num(2,292,188)+num(3,48,188)+num(4,122,82)+num(5,178,38)+num(6,24,82)+num(7,80,72)+num(8,219,110)+num(9,76,14)+num(10,138,196),
    'Plan d’une seigneurie avec dix éléments numérotés');

  // 3. Le château fort
  const chateau=svg(250,
    r(0,0,340,250,'#DDEFFA')+p('M0 190Q170 120 340 190V250H0Z','#A9C58B')
    +p('M14 226H326V242H14Z','#6FAFD6')
    +tour(214,140,48,104,'#B4AD9F')+r(230,58,5,12,'#3A342C')+r(242,84,5,12,'#3A342C')+`<path d="M238 30V12l18 6l-18 6" fill="#B3261E" stroke="#4A4036"/>`
    +r(150,112,40,34,'#DDD4C0',S)+p('M145 112L170 92L195 112Z','#9A5A48',S)+`<path d="M170 92v-12M165 85h10" stroke="#4A4036" stroke-width="2"/>`+p('M165 132v-9a5 5 0 0 1 10 0v9Z','#6A9CC4',S)
    +maison(58,126,26,18)+maison(90,130,22,15)
    +r(30,150,280,72,'#CFC9BE',S)+creneaux(30,150,280,'#CFC9BE')+`<path d="M30 162H310" stroke="#8B8376" stroke-width="3"/>`
    +tour(16,226,36,100)+tour(288,226,36,100)+tour(118,226,26,88)+tour(178,226,26,88)
    +p('M144 222v-34a17 17 0 0 1 34 0v34Z','#4A3A2C',S)+`<path d="M150 180v26M157 174v32M164 174v32M171 180v26M145 188h32M145 198h32" stroke="#BDB6A8" stroke-width="2"/>`
    +p('M146 222H176L184 246H138Z','#9A6B3F',S)+`<path d="M146 222L146 196M176 222L176 196" stroke="#333" stroke-width="1.5"/>`
    +num(1,206,58)+num(2,170,66)+num(3,84,98)+num(4,76,188)+num(5,252,158)+num(6,226,234)+num(7,161,238)+num(8,161,190)+num(9,306,166),
    'Dessin d’un château fort avec neuf éléments numérotés');

  // 4. La ville
  const mh=(x,y,w,h,m,e='')=>r(x,y-h,w,h,m,S)+p(`M${x-3} ${y-h}L${x+w/2} ${y-h-16}L${x+w+3} ${y-h}Z`,'#A65B45',S)+`<path d="M${x} ${y-h*.55}H${x+w}M${x+w/2} ${y-h}V${y-h*.55}" stroke="#7A5230" stroke-width="2"/>`+r(x+w/2-4,y-13,8,13,'#6B4A2B')+e;
  const ville=svg(250,
    r(0,0,340,250,'#DDEFFA')+r(0,112,340,138,'#DCEBC8')
    +p('M58 196V96H282V196Z','#E8DCC2')
    +r(142,38,66,62,'#DAD3C4',S)+r(142,18,16,82,'#CFC7B5',S)+r(192,18,16,82,'#CFC7B5',S)+p('M140 18L150 0L160 18ZM190 18L200 0L210 18Z','#7C8796',S)+`<circle cx="175" cy="56" r="9" fill="#6A9CC4" stroke="#4A4036" stroke-width="2"/>`+p('M168 100v-16a7 7 0 0 1 14 0v16Z','#6B4A2B')
    +mh(64,138,22,46,'#F0E2C0')+mh(88,138,22,54,'#E6CFA0')+mh(112,138,22,44,'#F0E2C0')+mh(216,138,22,52,'#E6CFA0')+mh(240,138,24,44,'#F0E2C0')
    +mh(64,194,24,38,'#E6CFA0')+mh(98,194,24,40,'#F0E2C0')
    +`<path d="M122 166h12" stroke="#333" stroke-width="2"/>`+r(126,167,12,11,'#D9A441',S)
    +r(146,112,24,4,'#B3261E')+r(148,116,20,13,'#D9B27C',S)+r(184,112,24,4,'#3F6FA8')+r(186,116,20,13,'#D9B27C',S)+r(164,136,24,4,'#4F8A45')+r(166,140,20,13,'#D9B27C',S)
    +`<circle cx="232" cy="170" r="9" fill="#BDB6A8" stroke="#4A4036" stroke-width="2"/><circle cx="232" cy="170" r="5" fill="#4F86AA"/>`
    +r(48,186,244,28,'#CFC9BE',S)+creneaux(48,186,244,'#CFC9BE')+tour(36,216,22,56)+tour(282,216,22,56)+tour(150,216,14,48)+tour(188,216,14,48)
    +p('M165 214v-14a11 11 0 0 1 22 0v14Z','#4A3A2C',S)+p('M164 214H188L200 250H152Z','#E2CFA3')
    +maison(66,230,20,13)+maison(96,232,20,13)+maison(240,231,20,13)+sillons(290,228,46,20,'#E9D27A')
    +num(1,270,201)+num(2,176,226)+num(3,175,30)+num(4,177,124)+num(5,92,166)+num(6,142,158)+num(7,232,154)+num(8,128,236),
    'Dessin d’une ville du Moyen Âge avec huit éléments numérotés');

  // 5. La paroisse
  const croix=(x,y)=>`<path d="M${x} ${y}v-14M${x-5} ${y-9}h10" stroke="#6B6459" stroke-width="3"/>`;
  const paroisse=svg(220,
    r(0,0,340,220,'#DDEFFA')+r(0,92,340,128,'#DCEBC8')+p('M0 168H340V182H0Z','#E2CFA3')+p('M150 128H172V170H150Z','#E2CFA3')
    +r(112,74,84,56,'#E4DCCB',S)+p('M106 74L122 46H196V74Z','#9A5A48',S)+r(178,28,34,102,'#D8CFBC',S)+p('M174 28L195 2L216 28Z','#9A5A48',S)+p('M188 56v-10a7 7 0 0 1 14 0v10Z','#4A3A2C')+p('M190 54q0 -10 5 -10t5 10Z','#D9A441')
    +p('M152 130v-18a9 9 0 0 1 18 0v18Z','#6B4A2B',S)+p('M128 102v-10a5 5 0 0 1 10 0v10Z','#6A9CC4',S)
    +r(222,100,54,38,'#CFE0BE','stroke="#8B8376" stroke-width="3"')+croix(234,126)+croix(249,120)+croix(264,128)
    +maison(292,116,34,24,'#EBD9B4','#8A5A44')
    +maison(24,112,56,32,'#F0E2C0','#8A5A44')+r(34,120,9,9,'#6A9CC4',S)+r(62,120,9,9,'#6A9CC4',S)
    +r(30,186,76,26,'#E4DCCB',S)+p('M24 186L40 172H96L112 186Z','#7C8796',S)+`<path d="M68 190v12M62 196h12" stroke="#B3261E" stroke-width="4"/>`+[38,88].map(x=>r(x,194,9,9,'#6A9CC4',S)).join('')
    +maison(150,196,18,13)+maison(186,198,18,13)+maison(222,196,18,13)+sillons(262,190,70,26,'#E9D27A')
    +num(1,140,92)+num(2,218,42)+num(3,250,92)+num(4,308,88)+num(5,52,84)+num(6,118,202)+num(7,204,178),
    'Dessin d’une paroisse avec sept éléments numérotés');

  // 6. Roman et gothique
  const vitrail=(x,y,w,h)=>p(`M${x} ${y}V${y-h}Q${x} ${y-h-w*.8} ${x+w/2} ${y-h-w*1.1}Q${x+w} ${y-h-w*.8} ${x+w} ${y-h}V${y}Z`,'#6A9CC4',S)+r(x+2,y-h*.9,w/2-2,h*.35,'#D95F4B')+r(x+w/2,y-h*.5,w/2-2,h*.35,'#E9C04B');
  const style=(avecTexte)=>svg(252,
    r(0,0,340,252,'#F2F6FA')+r(0,226,340,26,'#DCEBC8')+`<path d="M164 6V246" stroke="#C9CCD6" stroke-width="2" stroke-dasharray="5 5"/>`
    // roman
    +r(24,140,112,86,'#DDCFB2',S)+p('M18 140L80 108L142 140Z','#A65B45',S)+r(56,86,48,54,'#D2C3A3',S)+p('M50 86L80 64L110 86Z','#A65B45',S)
    +p('M66 112v-10a6 6 0 0 1 12 0v10ZM84 112v-10a6 6 0 0 1 12 0v10Z','#4A4036')
    +p('M60 226v-34a20 20 0 0 1 40 0v34Z','#C7B68F',S)+p('M67 226v-32a13 13 0 0 1 26 0v32Z','#6B4A2B',S)
    +p('M36 186v-10a5 5 0 0 1 10 0v10ZM114 186v-10a5 5 0 0 1 10 0v10Z','#4A4036')+r(16,166,12,60,'#C7B68F',S)+r(132,166,12,60,'#C7B68F',S)
    // gothique
    +r(214,74,76,152,'#DAD8D2',S)+r(214,44,22,182,'#CFCDC6',S)+r(268,44,22,182,'#CFCDC6',S)+p('M212 44L225 12L238 44ZM266 44L279 12L292 44Z','#7C8796',S)
    +`<circle cx="252" cy="112" r="14" fill="#6A9CC4" stroke="#4A4036" stroke-width="2"/><path d="M252 98V126M238 112H266M242 102L262 122M262 102L242 122" stroke="#E9C04B" stroke-width="2"/>`
    +p('M238 226v-30Q238 176 252 160Q266 176 266 196v30Z','#B9B6AD',S)+p('M243 226v-28Q243 182 252 172Q261 182 261 198v28Z','#6B4A2B',S)
    +vitrail(219,150,12,46)+vitrail(273,150,12,46)
    +r(182,120,12,106,'#CFCDC6',S)+r(310,120,12,106,'#CFCDC6',S)+p('M180 120L188 104L196 120ZM308 120L316 104L324 120Z','#7C8796',S)
    +`<path d="M194 134Q198 106 214 98M310 134Q306 106 290 98" fill="none" stroke="#4A4036" stroke-width="8"/><path d="M194 134Q198 106 214 98M310 134Q306 106 290 98" fill="none" stroke="#CFCDC6" stroke-width="5"/>`
    +t(80,243,avecTexte?'Église romane':'Église A')+t(252,243,avecTexte?'Église gothique':'Église B')
    +(avecTexte?num(1,80,180)+num(2,126,202)+num(3,41,160)+num(4,118,76)+num(5,252,142)+num(6,202,90)+num(7,300,140)+num(8,252,30):''),
    avecTexte?'Comparaison d’une église romane et d’une église gothique':'Deux églises de styles différents, A et B');

  const mois=[['Janvier','🔨','réparer les outils près du feu','hiver'],['Février','🪓','couper du bois','hiver'],['Mars','🐂','labourer les champs','printemps'],['Avril','🌱','soigner les jardins et les prés','printemps'],['Mai','🐑','mener les troupeaux, soigner les cultures','printemps'],['Juin','🌿','faucher les foins','ete'],['Juillet','🌾','moissonner','ete'],['Août','🧺','battre le blé','ete'],['Septembre','🍇','faire les vendanges','automne'],['Octobre','🌰','semer les céréales d’hiver','automne'],['Novembre','🐖','mener les porcs manger des glands','automne'],['Décembre','🏺','ranger et conserver les réserves','hiver']];
  const calendrier=`<div class="calendrier">${mois.map(([m,e,x,s])=>`<div class="mois ${s}"><span aria-hidden="true">${e}</span><strong>${m}</strong>${x}</div>`).join('')}</div>`;

  // ── François Ier ──
  const fen=(x,y)=>r(x,y,8,12,'#6A9CC4',S);
  const lucarne=(x,y)=>p(`M${x} ${y}V${y-9}L${x+6} ${y-16}L${x+12} ${y-9}V${y}Z`,'#EFE8D6',S)+r(x+4,y-8,4,6,'#6A9CC4');
  const tourR=(x)=>r(x,92,38,90,'#EFE8D6',S)+p(`M${x-3} 92L${x+19} 44L${x+41} 92Z`,'#6E7B8C',S)+[104,128,152].map(y=>fen(x+6,y)+fen(x+24,y)).join('')+`<path d="M${x} 122H${x+38}M${x} 147H${x+38}" stroke="#B9AE94" stroke-width="2"/>`;
  const renaissance=svg(246,r(0,0,340,246,'#DDEFFA')+r(0,182,340,64,'#CFE3B4')
    +p('M76 92L92 58H248L264 92Z','#6E7B8C',S)+[104,132,196,224].map(x=>lucarne(x,88)).join('')+[96,124,212,240].map(x=>r(x,40,9,22,'#EFE8D6',S)).join('')
    +r(76,92,188,90,'#F5EFDF',S)+`<path d="M76 122H264M76 147H264" stroke="#B9AE94" stroke-width="2"/>`+[84,100,116,132,200,216,232,248].map(x=>[104,128,152].map(y=>fen(x,y)).join('')).join('')
    +r(154,58,32,124,'#EFE8D6',S)+p('M150 58H190L180 30H160Z','#6E7B8C',S)+r(163,12,14,18,'#EFE8D6',S)+p('M161 12L170 0L179 12Z','#6E7B8C',S)+`<path d="M158 168L182 150M158 146L182 128M158 124L182 106M158 102L182 84" stroke="#A58F63" stroke-width="4"/>`+p('M162 182v-10a8 8 0 0 1 16 0v10Z','#6B4A2B',S)
    +tourR(40)+tourR(262)
    +[[20,196],[92,196],[190,196],[262,196]].map(([x,y])=>r(x,y,58,18,'#8DBB6A','stroke="#4F8A45" stroke-width="2"')+`<circle cx="${x+29}" cy="${y+9}" r="5" fill="#D95F8B"/>`).join('')+[[20,222],[92,222],[190,222],[262,222]].map(([x,y])=>r(x,y,58,18,'#8DBB6A','stroke="#4F8A45" stroke-width="2"')+`<circle cx="${x+29}" cy="${y+9}" r="5" fill="#F2C230"/>`).join('')+p('M160 182H180L184 246H156Z','#EAD9AE')
    +num(1,124,136)+num(2,170,46)+num(3,218,48)+num(4,126,209)+num(5,24,70)+num(6,202,84),'Château de la Renaissance avec six éléments numérotés');
  const tableau=(x,y)=>r(x,y,26,32,'#C99A3B',S)+r(x+4,y+4,18,24,'#7FA37A')+`<circle cx="${x+13}" cy="${y+12}" r="4" fill="#E8BE98"/>`+p(`M${x+6} ${y+28}Q${x+13} ${y+12} ${x+20} ${y+28}Z`,'#5A3A22');
  const mecene=svg(190,r(0,0,340,190,'#F8F3E6')
    +perso(42,92,'#8C2F39','couronne')+t(42,110,'Le roi')+t(42,124,'mécène')
    +perso(172,92,'#4C6A92','chapeau')+t(172,110,'L’artiste')+t(172,124,'ou le savant')
    +tableau(282,40)+t(295,110,'Les œuvres')+`<circle cx="270" cy="80" r="9" fill="none" stroke="#6B4A2B" stroke-width="2.5"/><path d="M270 71V89M261 80H279" stroke="#6B4A2B"/>`+r(310,76,20,14,'#EFE8D6',S)+p('M307 76L320 64L333 76Z','#6E7B8C',S)
    +fleche(66,66,148,66)+t(107,44,'il paie, loge,','style="font-size:11px"')+t(107,57,'commande','style="font-size:11px"')
    +fleche(194,66,254,66)+t(224,57,'il crée','style="font-size:11px"')
    +fleche(295,118,46,132,'#3F7A4A',-20)+t(170,180,'elles montrent la puissance du roi','style="font-size:11.5px;fill:#2F6239"'),'Schéma : le roi mécène paie l’artiste, qui crée des œuvres, qui montrent la puissance du roi');

  // ── Henri IV ──
  const edit=svg(178,r(0,0,340,178,'#DDEFFA')+r(0,132,340,46,'#DCEBC8')
    +eglise(46,132)+r(252,90,52,42,'#EFE6D2',S)+p('M246 90L278 66L310 90Z','#7C8796',S)+p('M271 132v-15a7 7 0 0 1 14 0v15Z','#6B4A2B',S)+fen(258,104)+fen(290,104)
    +r(140,40,60,72,'#F7E9C4',S)+`<path d="M150 54H190M150 64H190M150 74H190M150 84H180" stroke="#8B7A52" stroke-width="2.5"/><circle cx="170" cy="104" r="9" fill="#B3261E" stroke="#7A1812" stroke-width="2"/>`+t(170,32,'1598')
    +perso(118,164,'#8C6B3F','chapeau')+perso(222,164,'#3F4A66','chapeau')+`<path d="M132 152Q170 162 208 152" stroke="#3F7A4A" stroke-width="3" fill="none" stroke-dasharray="6 4"/>`
    +num(1,48,92)+num(2,318,106)+num(3,212,52)+num(4,170,164),'L’édit de Nantes entre une église catholique et un temple protestant');

  // ── Louis XIV ──
  const rx=a=>10+(a-1500)/220*320;
  const regne=(a,b,c,n,y)=>r(rx(a),52,rx(b)-rx(a),30,c,'rx="4"')+t((rx(a)+rx(b))/2,y,n)+t((rx(a)+rx(b))/2,y+14,`${a} à ${b}`,'style="font-size:10.5px"');
  const rois=svg(120,r(0,0,340,120,'#FBFAFF')+`<path d="M10 67H330" stroke="#B8B4C6" stroke-width="4"/>`+regne(1515,1547,'#8FC08A','François Ier',24)+regne(1589,1610,'#F3CE73','Henri IV',24)+regne(1643,1715,'#D9A03B','Louis XIV',24)
    +[[1500,'XVIe siècle',1600],[1600,'XVIIe siècle',1700]].map(([a,s,b])=>`<path d="M${rx(a)} 96H${rx(b)}" stroke="#6D6A80" stroke-width="1.5"/>`+t((rx(a)+rx(b))/2,112,s,'style="font-size:11px;fill:#555"')).join('')+[1500,1600,1700].map(a=>`<path d="M${rx(a)} 62V100" stroke="#B3261E" stroke-width="2"/>`).join('')+t(rx(1710)+5,112,'XVIIIe','style="font-size:10px;fill:#555"'),'Frise des règnes de François Ier, Henri IV et Louis XIV');
  const rayon=[...Array(16)].map((_,i)=>{const a=i*Math.PI/8;return `<path d="M${170+46*Math.cos(a)} ${92+46*Math.sin(a)}L${170+60*Math.cos(a)} ${92+60*Math.sin(a)}" stroke="#E0A92E" stroke-width="5" stroke-linecap="round"/>`;}).join('');
  const absolu=svg(188,r(0,0,340,188,'#FFF9E8')+rayon+`<circle cx="170" cy="92" r="40" fill="#F7CF55" stroke="#C48F1C" stroke-width="2"/>`+perso(170,122,'#3E4F8A','couronne')
    +[[58,34,'⚖️','rend la justice'],[282,34,'📜','fait les lois'],[58,122,'⚔️','commande l’armée'],[282,122,'👑','gouverne']].map(([x,y,e,s])=>emoji(x,y+4,e,24)+t(x,y+24,s,'style="font-size:12px"')).join('')+t(170,180,'Louis XIV, le Roi-Soleil'),'Le Roi-Soleil a tous les pouvoirs');
  const parterre=(x,y)=>r(x,y,52,30,'#8DBB6A','stroke="#4F8A45" stroke-width="2"')+`<path d="M${x} ${y}L${x+52} ${y+30}M${x+52} ${y}L${x} ${y+30}" stroke="#E7DDB8" stroke-width="3"/><circle cx="${x+26}" cy="${y+15}" r="6" fill="#D95F8B"/>`;
  const versailles=svg(270,r(0,0,340,270,'#CFE3B4')
    +p('M110 0H230V66H110Z','#E9DDBE')+r(20,64,300,26,'#F1E3C2',S)+r(84,8,26,58,'#F1E3C2',S)+r(230,8,26,58,'#F1E3C2',S)+r(138,42,64,24,'#F1E3C2',S)
    +`<path d="M24 77H316M97 12V62M243 12V62" stroke="#6E7B8C" stroke-width="8"/>`+r(158,46,24,18,'#C5352B',S)+r(112,80,116,10,'#F7CF55',S)
    +p('M160 90H180V250H160Z','#EFE3C0')+[[96,104],[192,104],[96,146],[192,146],[30,104],[258,104],[30,146],[258,146]].map(a=>parterre(...a)).join('')
    +`<circle cx="170" cy="142" r="16" fill="#8EC5E8" stroke="#6B8FA8" stroke-width="2"/><circle cx="170" cy="142" r="5" fill="#F7CF55"/>`+r(154,188,32,74,'#8EC5E8','stroke="#6B8FA8" stroke-width="2"')+r(118,206,104,18,'#8EC5E8','stroke="#6B8FA8" stroke-width="2"')+r(155,207,30,16,'#8EC5E8')
    +[[24,196],[50,206],[78,194],[24,232],[54,240],[88,244],[250,206],[278,194],[306,204],[252,244],[284,238],[314,246]].map(a=>arbre(...a)).join('')
    +num(1,170,30)+num(2,214,55)+num(3,240,98)+num(4,122,119)+num(5,194,150)+num(6,170,240),'Plan simplifié du château et des jardins de Versailles');

  // ── Société d'ordres ──
  const cent=svg(150,r(0,0,340,150,'#FBFAFF')+[...Array(100)].map((_,i)=>{const x=20+(i%20)*15.8,y=14+Math.floor(i/20)*22,c=i<1?'#7B4FA0':i<3?'#D08A1E':'#4C7FB0';return `<circle cx="${x}" cy="${y}" r="3.6" fill="${c}"/><path d="M${x-5} ${y+12}Q${x} ${y} ${x+5} ${y+12}Z" fill="${c}"/>`;}).join('')
    +[[16,'#7B4FA0','clergé : 1',34],[106,'#D08A1E','noblesse : 2',110],[212,'#4C7FB0','tiers état : 97',216]].map(([x,c,s])=>`<circle cx="${x}" cy="138" r="5" fill="${c}"/><text x="${x+9}" y="142" font-size="12" font-weight="800" fill="#2B2B3A">${s}</text>`).join(''),'Sur 100 personnes : 1 du clergé, 2 de la noblesse, 97 du tiers état');
  const impots=svg(232,r(0,0,340,232,'#F8F6EE')
    +perso(170,56,'#3E4F8A','couronne')+t(170,72,'Le roi')
    +perso(52,100,'#3B3550','')+`<path d="M52 72v10M48 76h8" stroke="#F2C230" stroke-width="2.5"/>`+t(52,118,'Le clergé')
    +perso(288,100,'#A8761E','chapeau')+`<path d="M301 90L312 66" stroke="#555" stroke-width="3"/>`+t(288,118,'La noblesse')
    +perso(146,204,'#6E8B5A','chapeau')+perso(172,204,'#8C6B3F','coiffe')+perso(198,204,'#5B7285','bonnet')+t(172,224,'Le tiers état')
    +fleche(172,148,172,80)+etiq(172,118,'la taille',58)+fleche(128,176,58,126,'#7B4FA0')+etiq(78,158,'la dîme',54)+fleche(216,176,284,126,'#A8761E')+etiq(262,158,'redevances',76),'Le tiers état paie la taille au roi, la dîme au clergé et des redevances à la noblesse');

  // ── Explorations ──
  const caravelle=svg(226,r(0,0,340,226,'#DDEFFA')+p('M0 176Q20 168 40 176T80 176T120 176T160 176T200 176T240 176T280 176T320 176T360 176V226H0Z','#5E9CC4')
    +r(166,18,6,122,'#7A5230')+r(98,46,5,94,'#7A5230')+r(232,40,5,96,'#7A5230')
    +p('M124 34Q190 44 214 34Q224 72 214 108Q170 118 124 108Q138 72 124 34Z','#F6EFDD',S)+`<path d="M170 50V94M150 70H190" stroke="#B3261E" stroke-width="7"/>`+p('M72 56Q100 62 122 56Q128 82 122 104Q98 110 72 104Q80 82 72 56Z','#F6EFDD',S)+p('M234 44L272 116Q250 112 234 116Z','#F6EFDD',S)
    +`<path d="M169 18V6l16 5l-16 5" fill="#B3261E"/>`
    +p('M56 134L70 176Q84 196 112 196H230Q262 194 274 166L290 112H240V138H104L98 126Z','#8B5E3C',S)+`<path d="M68 152H276M76 170H268" stroke="#6B4A2B" stroke-width="2"/>`+p('M56 134L24 116L28 112L62 128Z','#7A5230',S)+p('M270 160L288 158L290 206H274Z','#5A3A22',S)
    +`<circle cx="224" cy="128" r="7" fill="#fff" stroke="#4A4036" stroke-width="2"/><path d="M224 123L226 128L224 133L222 128Z" fill="#B3261E"/>`
    +num(1,196,58)+num(2,306,188)+num(3,224,108)+num(4,140,160),'Une caravelle avec quatre éléments numérotés');
  const voyages=(txt)=>{const P=ILLU.xy;const l=(pts,c,d='')=>`<polyline points="${pts.map(a=>P(...a).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round" ${d}/>`;
    const C='#B3261E',G='#2F7D3A',M='#5B3FA0';const f=(a,b,c)=>fleche(...P(...a),...P(...b),c,0,2.2);
    return monde({},l([[-7,37],[-16,28],[-40,26]],C)+f([-40,26],[-73,24],C)
    +l([[-9,38],[-20,15],[-22,-8],[-8,-30],[16,-37],[36,-28],[42,-10],[48,2]],G,'stroke-dasharray="5 2"')+f([48,2],[74,12],G)
    +l([[-6,36],[-20,20],[-30,-4],[-42,-26],[-60,-48],[-70,-54],[-80,-44],[-110,-22],[-150,-6],[-180,4]],M)+l([[180,4],[150,12],[125,10],[122,-4],[126,-9],[100,-22],[60,-36],[20,-40],[-2,-20],[-24,8]],M,'stroke-dasharray="2 2.5"')+f([-24,8],[-10,34],M)
    +(txt?num(1,...P(-54,31)).replace(/r="10"/,'r="8"').replace('font-size="13"','font-size="11"'):'')+(txt?num(2,...P(58,-12)).replace(/r="10"/,'r="8"').replace('font-size="13"','font-size="11"'):'')+(txt?num(3,...P(-128,-24)).replace(/r="10"/,'r="8"').replace('font-size="13"','font-size="11"'):''),'Planisphère avec trois voyages : 1, 2 et 3');};
  const n8=(n,q)=>num(n,...q).replace('r="10"','r="9"');
  const lieu=(q,s,l,dx=0,dy=-9,f)=>`<circle cx="${q[0]}" cy="${q[1]}" r="3.5" fill="#2B2B3A" stroke="#fff"/>`+etiq(q[0]+dx,q[1]+dy,s,l,f);

  // ── Empires ──
  const empires=zone([-120,62,22,-42],{'#E0A030':['Spain','Mexico','Guatemala','Belize','Honduras','El Salvador','Nicaragua','Costa Rica','Panama','Cuba','Dominican Rep.','Puerto Rico','Colombia','Venezuela','Ecuador','Peru','Bolivia','Chile','Argentina','Paraguay','Uruguay'],'#4F9A5B':['Portugal','Brazil'],'#C0504D':['United Kingdom','Jamaica'],'#4C7FC0':['Haiti']},
    pos=>{const z=(pts,c)=>p('M'+pts.map(a=>pos(...a).join(' ')).join('L')+'Z',c,'stroke="#fff" stroke-width="1"');
      return z([[-81,31],[-76,35],[-74,40],[-70,42],[-71,45],[-75,43],[-79,38],[-83,33]],'#C0504D')+z([[-79,46],[-71,49],[-64,49],[-66,46],[-71,45],[-75,45]],'#4C7FC0')
      +`<circle cx="${pos(2.5,46.8)[0]}" cy="${pos(2.5,46.8)[1]}" r="9" fill="#4C7FC0" stroke="#fff"/>`+`<circle cx="${pos(-61,15.5)[0]}" cy="${pos(-61,15.5)[1]}" r="4.5" fill="#4C7FC0" stroke="#fff"/>`
      +n8(1,pos(-99,19.4))+n8(2,pos(-72,-13.5))+n8(3,pos(-71,52))+n8(4,pos(-54,16))+n8(5,pos(-50,-10))+n8(6,pos(-66,37));},'Carte des empires coloniaux en Amérique');
  const legendeC=l=>`<div class="illu-cles">${l.map(([c,s])=>`<span><i style="background:${c}"></i>${s}</span>`).join('')}</div>`;

  // ── Traite et esclavage ──
  const triangle=zone([-95,62,42,-36],{'#E7C8A0':['France','Spain','Portugal','United Kingdom','Netherlands'],'#D8B48C':['Senegal','Gambia','Guinea-Bissau','Guinea','Sierra Leone','Liberia',"Côte d'Ivoire",'Ghana','Togo','Benin','Nigeria','Cameroon','Gabon','Congo','Dem. Rep. Congo','Angola'],'#C9B98F':['Brazil','Cuba','Haiti','Dominican Rep.','Jamaica','Puerto Rico']},
    pos=>fleche(...pos(-4,45),...pos(-16,15),'#3F6FA8',12,4)+fleche(...pos(-6,3),...pos(-56,13),'#8C1F1F',-10,4)+fleche(...pos(-58,20),...pos(-8,48),'#3F7A4A',-16,4)
      +n8(1,pos(-21,31))+n8(2,pos(-29,5))+n8(3,pos(-45,42))+etiq(...pos(18,50),'Europe',50)+etiq(...pos(14,14),'Afrique',54)+etiq(...pos(-70,2),'Amérique',62),'Carte du commerce triangulaire entre l’Europe, l’Afrique et l’Amérique');
  const canne=(x,y,w,h)=>{let s=r(x,y,w,h,'#B9CF86','stroke="#7E9A4B"');for(let i=x+6;i<x+w-3;i+=9)for(let j=y+10;j<y+h;j+=13)s+=`<path d="M${i} ${j+2}V${j-7}M${i} ${j-3}l4 -4M${i} ${j-3}l-4 -4" stroke="#5F7F35" stroke-width="1.5"/>`;return s;};
  const plantation=svg(216,r(0,0,340,216,'#E3E8CF')+p('M0 196Q90 184 170 196T340 194V216H0Z','#8EC5E8')
    +canne(10,10,118,76)+canne(10,96,84,60)+canne(138,10,92,56)
    +p('M236 0H252V196H236Z','#DCC9A0')+p('M96 158H340V172H96Z','#DCC9A0')
    +r(266,42,58,34,'#F7F2E4',S)+p('M258 42L274 22H316L332 42Z','#9A5A48',S)+[272,286,300,314].map(x=>r(x,50,5,26,'#D9D2BE')).join('')+r(291,58,8,18,'#6B4A2B')
    +[[266,112],[292,112],[318,112],[266,138],[292,138],[318,138]].map(([x,y])=>r(x,y,15,11,'#C9B08A',S)+p(`M${x-3} ${y}L${x+7} ${y-9}L${x+18} ${y}Z`,'#8C7A4C',S)).join('')
    +r(140,104,34,28,'#D8CFBC',S)+p('M134 104L157 84L180 104Z','#7C6A58',S)+`<circle cx="130" cy="118" r="13" fill="none" stroke="#6B4A2B" stroke-width="3"/><path d="M130 105V131M117 118H143" stroke="#6B4A2B" stroke-width="2"/>`+r(188,112,30,20,'#D8CFBC',S)+r(206,92,8,20,'#B5A78F',S)+p('M184 112L203 100L222 112Z','#7C6A58',S)
    +p('M116 190H152L146 202H122Z','#8B5E3C',S)+`<path d="M134 190V172" stroke="#6B4A2B" stroke-width="3"/>`+p('M135 173L148 186H135Z','#F6EFDD',S)
    +num(1,70,48)+num(2,295,14)+num(3,328,98)+num(4,157,146)+num(5,203,144)+num(6,170,196),'Plan simplifié d’une plantation avec six éléments numérotés');

  // ── Échanges ──
  const echanges=face({titre:'D’Amérique vers l’Europe ➡️',c:'#FFF1C9',items:['🍅 tomate','🥔 pomme de terre','🌽 maïs','🍫 cacao','🌶️ piment','🍍 ananas','🦃 dinde','🪙 or et argent']},{titre:'⬅️ D’Europe vers l’Amérique',c:'#DDEBF8',items:['🌾 blé','🍇 vigne','🌱 canne à sucre','🐎 chevaux','🐄 vaches','🐑 moutons','🐖 cochons','🧵 tissus, objets en métal']});
  const origines=(()=>{const a=(q1,q2,c)=>fleche(...q1,...q2,c,-9,2.6);const P=ILLU.xy;return monde({},a(P(-72,-10),P(0,47),'#B3261E')+a(P(136,-4),P(80,24),'#3F7A4A')+a(P(74,24),P(-52,-8),'#3F7A4A').replace(/$/,'')+a(P(38,8),P(-60,15),'#6B4A2B')
    +emoji(...P(-82,-16),'🍅',16)+emoji(...P(142,-6),'🌱',16)+emoji(...P(44,2),'☕',16),'Carte : la tomate part d’Amérique, la canne à sucre de Nouvelle-Guinée, en passant par l’Asie, et le café d’Afrique');})();

  // ── 1789 ──
  const causes=svg(236,r(0,0,340,236,'#FBFAFF')+[[6,'#F8E1CF','⚖️','Inégalités',['le tiers état','paie presque','tous les impôts']],[118,'#FFF1C9','🍞','Crise',['pain très cher,','caisses de','l’État vides']],[230,'#DDEBF8','📖','Lumières',['idées nouvelles :','liberté,','égalité']]].map(([x,c,e,a,l])=>r(x,6,104,112,c,'rx="9"')+emoji(x+52,34,e,22)+t(x+52,54,a,'style="font-size:13px"')+l.map((s,i)=>t(x+52,74+i*15,s,'style="font-size:11.5px;font-weight:600"')).join('')).join('')
    +fleche(58,122,130,160)+fleche(170,122,170,158)+fleche(282,122,210,160)+r(66,162,208,66,'#B3261E','rx="9"')+t(170,183,'1789 : le roi réunit','style="fill:#fff;font-size:13px"')+t(170,200,'les États généraux','style="fill:#fff;font-size:13px"')+t(170,218,'et les cahiers de doléances','style="fill:#fff;font-size:11.5px"'),'Trois causes mènent à la réunion des États généraux en 1789');
  const siege=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`;const gr=(n,x,y,c,k)=>[...Array(n)].map((_,i)=>siege(x+(i%k)*10,y+Math.floor(i/k)*10,c)).join('');
  const vote=svg(160,r(0,0,340,160,'#FBFAFF')+`<path d="M170 8V152" stroke="#D0CCDC" stroke-width="2"/>`+t(85,18,'Une voix par ordre')+t(255,18,'Une voix par député')
    +[[30,'#7B4FA0','clergé'],[84,'#D08A1E','noblesse'],[138,'#4C7FB0','tiers']].map(([x,c,s])=>r(x-20,36,40,40,c,'rx="7"')+t(x,62,'1','style="fill:#fff;font-size:20px"')+t(x,92,s,'style="font-size:11px"')).join('')+t(85,124,'2 contre 1 :')+t(85,140,'le tiers état perd','style="fill:#B3261E"')
    +gr(10,186,36,'#7B4FA0',5)+gr(10,186,62,'#D08A1E',5)+gr(20,252,36,'#4C7FB0',8)+t(210,92,'clergé et','style="font-size:11px"')+t(210,104,'noblesse','style="font-size:11px"')+t(288,92,'tiers état','style="font-size:11px"')+t(255,124,'environ la moitié :')+t(255,140,'il peut gagner','style="fill:#2F7D3A"'),'Comparaison du vote par ordre et du vote par député');
  const bastille=svg(204,r(0,0,340,204,'#F3E6D2')+r(0,158,340,46,'#D9CBA8')+r(20,160,300,10,'#8FA9B8')
    +r(74,70,192,90,'#B4AD9F',S)+creneaux(74,70,192,'#B4AD9F')+[62,110,158,206,252].map(x=>tour(x,160,28,104,'#A39B8C')).join('')+p('M140 160v-22a9 9 0 0 1 14 0v22Z','#3A2A20',S)+p('M138 158H156L160 172H134Z','#8B5E3C',S)
    +`<path d="M172 46q-10 -14 4 -24q-4 -12 10 -16" stroke="#9A9AA0" stroke-width="7" fill="none" opacity=".6"/>`
    +perso(40,198,'#4C6A92','bonnet')+perso(74,202,'#B3563B','coiffe')+perso(108,198,'#6E8B5A','chapeau')+`<path d="M54 198L62 130M122 198L130 136" stroke="#6B4A2B" stroke-width="3"/><path d="M62 130l-3 -8l6 0ZM130 136l-3 -8l6 0Z" fill="#777"/>`
    +`<path d="M214 192L248 178" stroke="#3A3A40" stroke-width="9" stroke-linecap="round"/><circle cx="222" cy="194" r="9" fill="none" stroke="#6B4A2B" stroke-width="4"/>`+perso(200,200,'#5B7285','bonnet')
    +num(1,272,38)+num(2,96,148)+num(3,162,182)+num(4,262,192),'La prise de la Bastille avec quatre éléments numérotés');

  // ── Femmes en 1789 ──
  const marche=svg(200,r(0,0,340,200,'#E3ECD2')+p('M224 0Q250 40 300 52T340 96V84Q318 50 296 42T240 0Z','#8EC5E8')
    +`<path d="M284 58Q236 60 214 96T140 124T66 142" fill="none" stroke="#DCC9A0" stroke-width="15"/>`+fleche(276,62,84,138,'#B3261E',17,3,'stroke-dasharray="7 4"')
    +[254,276,298].map((x,i)=>r(x,26-i%2*6,17,24+i%2*6,'#EBD9B4',S)+p(`M${x-3} ${26-i%2*6}L${x+8} ${12-i%2*6}L${x+20} ${26-i%2*6}Z`,'#6E7B8C',S)).join('')
    +r(10,124,54,24,'#F1E3C2',S)+r(6,114,14,34,'#F1E3C2',S)+r(54,114,14,34,'#F1E3C2',S)+p('M4 114L10 106H64L70 114Z','#6E7B8C',S)+r(33,134,8,14,'#6B4A2B')
    +perso(152,108,'#B3563B','coiffe')+perso(180,98,'#4C6A92','coiffe')+perso(206,84,'#6E8B5A','coiffe')+`<path d="M165 106L170 52M219 82L223 34" stroke="#6B4A2B" stroke-width="2.5"/>`
    +t(292,72,'Paris')+t(40,166,'Versailles')+etiq(192,142,'environ 20 km',92)
    +num(1,324,36)+num(2,128,84)+num(3,40,96),'Carte simplifiée de la marche de Paris à Versailles');

  return {
    'reperes-moyen-age':[{id:'frise',titre:'Les cinq périodes de l’histoire',svg:frise,note:'Les longueurs ne sont pas à l’échelle : la Préhistoire est de très loin la période la plus longue. La bande du bas agrandit le Moyen Âge.'}],
    'seigneurie-chateau':[
      {id:'seigneurie',titre:'Une seigneurie vue de haut',svg:seigneurie,legende:['Le château du seigneur','La réserve : les terres du seigneur','Les tenures : les terres confiées aux paysans','L’église','Le moulin','Le four','Le pressoir','Le pont, avec un péage','Les bois','Le village']},
      {id:'chateau',titre:'Les parties du château fort',avant:'Les mots du château fort',svg:chateau,legende:['Le donjon','La chapelle','La basse-cour, avec les ateliers et les réserves','Les remparts','Le chemin de ronde','Le fossé','Le pont-levis','La herse : grille que l’on abaisse','Une tour de défense']}],
    'paysans-moyen-age':[{id:'calendrier',titre:'Une année de travail',avant:'Le calendrier des travaux',svg:calendrier,note:'Les mois changent un peu d’une région à l’autre.'}],
    'villes-moyen-age':[{id:'ville',titre:'Une ville du Moyen Âge',svg:ville,legende:['Les remparts','La porte fortifiée','La cathédrale','La place du marché et ses étals','Une rue étroite, entre des maisons serrées','Une échoppe et son enseigne','Le puits','Les faubourgs, hors des remparts']}],
    'eglise-moyen-age':[{id:'paroisse',titre:'Une paroisse et son église',svg:paroisse,legende:['L’église : messes, baptêmes, mariages','Les cloches, qui rythment la journée','Le cimetière','Le presbytère : la maison du prêtre','L’école, tenue par l’Église','L’hôtel-Dieu : on y soigne les malades','Les maisons des habitants']}],
    'art-roman-gothique':[{id:'styles',titre:'Roman ou gothique ?',svg:style(true),quiz:style(false),legende:['Roman : arc arrondi','Roman : murs épais','Roman : petites fenêtres','Roman : clocher massif, peu élevé','Gothique : arc brisé, en pointe','Gothique : arcs-boutants','Gothique : grandes fenêtres et vitraux','Gothique : bâtiment très haut']}],
    'francois-ier':[
      {id:'mecene',titre:'Le roi mécène',avant:'Un roi mécène',svg:mecene},
      {id:'chateau-renaissance',titre:'Un château de la Renaissance',avant:'Les châteaux de la Renaissance',svg:renaissance,legende:['De grandes fenêtres, pour la lumière','Un grand escalier, au centre','Des cheminées nombreuses et visibles','Des jardins bien dessinés','Des tours décoratives, qui ne servent plus à se défendre','Des toits hauts, avec des lucarnes'],note:'Dessin simplifié, inspiré des châteaux de la Loire comme Chambord.'}],
    'henri-iv':[
      {id:'paix-henri-iv',titre:'De la guerre à la paix',avant:'Comment ramène-t-il la paix',svg:etapes([['1562','⚔️','Début des guerres de religion'],['1572','🕯️','Massacre de la Saint-Barthélemy'],['1589','👑','Henri de Navarre, protestant, devient le roi Henri IV','#8A6A12'],['1593','⛪','Il devient catholique','#8A6A12'],['1594','🏰','Il est sacré à Chartres et entre dans Paris','#8A6A12'],['1598','📜','Édit de Nantes : fin des guerres de religion','#2F7D3A']])},
      {id:'edit-nantes',titre:'L’édit de Nantes',avant:'Reconstruire le royaume',svg:edit,legende:['L’église des catholiques','Le temple des protestants','L’édit : la loi signée par le roi','Les deux religions vivent dans le même royaume'],note:'Le culte protestant est autorisé dans certains lieux seulement.'}],
    'louis-xiv':[
      {id:'trois-rois',titre:'Trois règnes sur la frise',avant:'Trois rois sur la frise',svg:rois},
      {id:'monarchie-absolue',titre:'Le roi a tous les pouvoirs',avant:'La monarchie absolue',svg:absolu},
      {id:'versailles',titre:'Versailles vu de haut',avant:'Versailles, le château du pouvoir',svg:versailles,legende:['La cour, où arrivent les visiteurs','La chambre du roi, au centre','La galerie des Glaces, côté jardin','Les jardins de Le Nôtre, bien alignés','Un bassin, avec le dieu Apollon','Le Grand Canal'],note:'Plan simplifié, sans échelle.'}],
    'societe-ordres':[
      {id:'cent-personnes',titre:'Si la France avait 100 habitants',avant:'Une société divisée en trois',svg:cent,note:'Nombres arrondis : le clergé représente en réalité moins de 1 personne sur 100.'},
      {id:'qui-paie',titre:'Qui paie quoi ?',avant:'Les privilèges',svg:impots}],
    'grandes-explorations':[
      {id:'caravelle',titre:'Une caravelle',avant:'Des progrès techniques',svg:caravelle,legende:['Plusieurs voiles, pour avancer vite','Le gouvernail d’étambot, pour se diriger','La boussole, qui indique le nord','Une coque solide, pour affronter l’océan']},
      {id:'voyages',titre:'Trois grands voyages',avant:'Christophe Colomb, 1492',svg:voyages(true),legende:['Christophe Colomb, 1492 (rouge)','Vasco de Gama, 1497 à 1498 (vert)','Magellan puis Elcano, 1519 à 1522 (violet)'],note:'Trajets simplifiés. En pointillé violet : le retour, terminé par Elcano.'}],
    'empires-coloniaux':[{id:'empires',titre:'Les empires en Amérique',avant:'Les grands empires en Amérique',svg:empires+legendeC([['#E0A030','Espagne'],['#4F9A5B','Portugal'],['#4C7FC0','France'],['#C0504D','Angleterre']]),legende:['Mexico : ancienne capitale des Aztèques, Tenochtitlan','Cuzco : ancienne capitale des Incas','Québec, fondée en 1608','Guadeloupe et Martinique, 1635','Brésil','Colonies anglaises de la côte est'],note:'Carte approximative, dessinée avec les frontières des pays d’aujourd’hui. Les Européens ne contrôlaient pas tout l’intérieur des terres.'}],
    'traite-esclavage':[
      {id:'triangle',titre:'Le commerce triangulaire',avant:'Le commerce triangulaire',svg:triangle,legende:['D’Europe en Afrique : tissus, armes, alcool, objets en métal','D’Afrique en Amérique : des femmes, des hommes et des enfants captifs','D’Amérique en Europe : sucre, café, tabac, coton']},
      {id:'plantation',titre:'Le plan d’une plantation',avant:'La vie dans une plantation',svg:plantation,legende:['Les champs de canne à sucre','La maison du maître','Les cases des esclaves','Le moulin, qui écrase la canne','La sucrerie, où l’on cuit le jus','Le navire qui emporte le sucre'],note:'Plan simplifié. Le travail y est forcé, épuisant et sans salaire.'}],
    'echanges-colonies':[
      {id:'echanges',titre:'Ce qui traverse l’océan',avant:'Le tableau des échanges',svg:echanges},
      {id:'origines',titre:'D’où viennent ces plantes ?',avant:'Des produits cultivés dans les colonies',svg:origines+legendeC([['#B3261E','tomate : d’Amérique vers l’Europe'],['#3F7A4A','canne à sucre : née en Nouvelle-Guinée, passée par l’Asie, puis l’Amérique'],['#6B4A2B','café : d’Afrique vers l’Amérique']]),note:'Flèches simplifiées : la canne à sucre et le café sont passés par d’autres régions avant d’arriver en Amérique.'}],
    'france-avant-1789':[
      {id:'causes-1789',titre:'Pourquoi la colère monte',svg:causes},
      {id:'lumieres',titre:'Quatre philosophes, quatre idées',avant:'Un contexte intellectuel',svg:cases([['⚖️','Montesquieu','séparer les pouvoirs','#DDEBF8'],['💬','Voltaire','liberté d’expression et tolérance','#FFF1C9'],['🤝','Rousseau','égalité, pouvoir du peuple','#E4F3DC'],['📚','Diderot','le savoir pour tous, l’Encyclopédie','#F8E1CF']],2)}],
    'annee-1789':[
      {id:'frise-1789',titre:'1789, mois par mois',avant:'La frise de l',svg:etapes([['5 mai','🏛️','Ouverture des États généraux','#3F6FA8'],['17 juin','🗣️','Le tiers état se proclame Assemblée nationale','#3F6FA8'],['20 juin','✋','Serment du Jeu de paume','#3F6FA8'],['14 juillet','🏰','Prise de la Bastille'],['Nuit du 4 août','✂️','Abolition des privilèges','#2F7D3A'],['26 août','📜','Déclaration des droits de l’Homme et du Citoyen','#2F7D3A'],['5 et 6 octobre','🥖','Marche des femmes à Versailles']])},
      {id:'vote-1789',titre:'Comment voter ?',avant:'Mai et juin',svg:vote},
      {id:'bastille',titre:'La prise de la Bastille',avant:'14 juillet : la prise',svg:bastille,legende:['La Bastille : forteresse et prison royale','Des Parisiens armés de piques','Le pont-levis','Un canon'],note:'Scène simplifiée.'}],
    'ddhc-1789':[
      {id:'droits-1789',titre:'Les grands principes',avant:'Les principaux droits',svg:cases([['👥','Égalité','libres et égaux en droits','#DDEBF8'],['🕊️','Liberté','faire ce qui ne nuit pas aux autres','#E4F3DC'],['🗳️','Souveraineté','le pouvoir vient de la nation','#FFF1C9'],['⚖️','Loi','la même pour tous','#F8E1CF'],['💬','Expression','parler et écrire librement','#EADFF3'],['🪙','Impôt','chacun selon ses moyens','#F1F0F8']],2)},
      {id:'sujet-citoyen',titre:'De sujet à citoyen',avant:'De sujet à citoyen',svg:face({titre:'Avant : un sujet',c:'#F8E1CF',haut:svg(70,perso(110,62,'#3E4F8A','couronne')+perso(220,66,'#8C6B3F','chapeau')+fleche(132,36,196,40),'Le roi donne des ordres à un sujet'),items:['obéit au roi','naît dans un ordre','pouvoir venu de Dieu']},{titre:'Après : un citoyen',c:'#E4F3DC',haut:svg(70,perso(90,66,'#4C6A92','bonnet')+perso(150,66,'#6E8B5A','chapeau')+perso(210,66,'#8C6B3F','')+r(236,42,30,24,'#F7E9C4',S)+r(245,40,12,4,'#4A4036'),'Des citoyens votent'),items:['a des droits et des devoirs','égal aux autres devant la loi','pouvoir venu de la nation']}),note:'En 1789, les femmes, les hommes trop pauvres et les esclaves n’ont pas tous ces droits.'}],
    'femmes-1789':[
      {id:'marche-femmes',titre:'La marche du 5 octobre 1789',avant:'Les Parisiennes marchent',svg:marche,legende:['Départ de Paris, le matin','Plusieurs milliers de femmes marchent sous la pluie','Arrivée au château de Versailles'],note:'Carte simplifiée.'},
      {id:'olympe',titre:'La vie d’Olympe de Gouges',avant:'Une femme engagée',svg:etapes([['1748','👶','Naissance à Montauban','#5B3FA0'],['1789','🎭','Sa pièce contre l’esclavage est jouée à Paris','#5B3FA0'],['1791','📜','Déclaration des droits de la femme et de la citoyenne','#5B3FA0'],['1793','🕯️','Condamnée à mort et guillotinée','#5B3FA0']])}],
  };
})();

