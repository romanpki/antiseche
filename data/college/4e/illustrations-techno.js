// Illustrations du cours de technologie de 4e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['techno-4e']=(function(){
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
  const F='#F6F8FC',JA='#FFF1D6',BL='#DDEBF7',VI='#E6DFF3',VE='#E3EFE1',RO='#FBE6E2',SEP='#C5CBDA';
  const bas=(x,y,y2,c=N)=>fleche(x,y,x,y2,c,0,2.4);
  const ligne=(x,y,s,f=11,c=N)=>T(x,y,s,f,c,'start');
  const cote=(x1,x2,y,s,c=ROUGE)=>fleche((x1+x2)/2,y,x1,y,c,0,1.6)+fleche((x1+x2)/2,y,x2,y,c,0,1.6)+T((x1+x2)/2,y-6,s,11.5,c);
  const roue=(x,y,q)=>O(x,y,q,'#4A4650')+O(x,y,q*.45,'#C9CED8');
  // Trottinette, roues posées en y.
  const trot=(x,y)=>L(`M${x} ${y-12}H${x+78}L${x+64} ${y-84}`,'#5F6B80',6,'stroke-linejoin="round"')+r(x+12,y-17,46,8,'#7FB36C',S)+L(`M${x+52} ${y-86}H${x+76}`,N,5,'stroke-linecap="round"')+roue(x,y-11,11)+roue(x+79,y-11,11);
  const losange=(x,y,a,b,l)=>p(`M${x} ${y-b}L${x+a} ${y}L${x} ${y+b}L${x-a} ${y}Z`,JA,`stroke="${BRUN}" stroke-width="2"`)+l.map((s,i)=>T(x,y+4+(i-(l.length-1)/2)*13,s,11)).join('');
  const ovale=(x,y,s,w=90)=>E(x,y,w/2,14,VI,`stroke="${VIOLET}" stroke-width="2"`)+T(x,y+4,s,11.5);
  const act=(x,y,w,l)=>r(x-w/2,y,w,l.length>1?36:26,BL,`stroke="${BLEU}" stroke-width="2"`)+l.map((s,i)=>T(x,y+(l.length>1?15:17)+i*14,s,11)).join('');

  // ── Besoins ──
  const cornes=svg(222,fond(222)+T(84,16,'À qui rend-il service ?',11.5,BLEU)+T(256,16,'Sur quoi agit-il ?',11.5,BRUN)+E(84,48,74,23,BL,`stroke="${BLEU}" stroke-width="2"`)+T(84,52,'à l’utilisateur',12)+E(256,48,74,23,JA,`stroke="${BRUN}" stroke-width="2"`)+T(256,46,'sur l’utilisateur',12)+T(256,60,'(son déplacement)',10.8)
    +E(170,112,76,22,'#fff',`stroke="${N}" stroke-width="2"`)+T(170,110,'trottinette',12.5)+T(170,124,'électrique',12.5)+L('M84 71Q96 90 112 97M256 71Q244 90 228 97',N,2)+fleche(170,134,170,164,VERT,0,3)+T(238,154,'Dans quel but ?',11.5,VERT)+bloc(170,168,300,44,VE,VERT,['se déplacer en ville','rapidement et sans effort']),'Bête à cornes : la trottinette électrique rend service à l’utilisateur, agit sur son déplacement, pour se déplacer en ville rapidement et sans effort');
  const bougie=(x,y)=>r(x-7,y-26,14,26,'#F4ECD8',S)+L(`M${x} ${y-26}v-5`,N,1.5)+p(`M${x} ${y-30}q-7 -5 0 -17q7 12 0 17Z`,'#F2A33A',S);
  const ampoule=(x,y,t)=>O(x,y-27,13,t?'#F4F7FB':'#FFF2B8',S)+r(x-6,y-15,12,12,'#9AA3AE',S)+(t?r(x-12,y-26,24,12,'#DDE3EC',S)+[-6,0,6].map(a=>O(x+a,y-32,1.8,'#E0A21B')).join(''):L(`M${x-4} ${y-15}L${x-6} ${y-28}l3 4l3 -4l3 4l3 -4L${x+4} ${y-15}`,ROUGE,1.6));
  const tube=(x,y)=>L(`M${x-7} ${y-14}V${y-38}Q${x-4} ${y-44} ${x-1} ${y-38}V${y-14}M${x+2} ${y-14}V${y-38}Q${x+5} ${y-44} ${x+8} ${y-38}V${y-14}`,'#9DB7DD',4)+r(x-10,y-15,20,13,'#E4E6EA',S);
  const huile=(x,y)=>p(`M${x-15} ${y-12}H${x+10}L${x+19} ${y-18}L${x+11} ${y-2}H${x-9}Z`,'#B9774A',S)+p(`M${x+18} ${y-18}q-6 -5 0 -15q6 10 0 15Z`,'#F2A33A',S);
  const famille=svg(228,fond(228)+boite(8,26,324,194,'#fff',BLEU)+T(170,18,'FAMILLE : tous servent à s’éclairer',12.5,BLEU)+bougie(56,86)+T(56,104,'bougie',11)+huile(132,86)+T(132,104,'lampe à huile',11)+tube(208,86)+T(208,104,'fluocompacte',11)+ampoule(286,86,'led')+T(286,104,'lampe LED',11)
    +boite(40,118,260,92,JA,BRUN,TR)+T(170,136,'LIGNÉE : lampes à incandescence',12,BRUN)+[92,170,248].map(x=>ampoule(x,184)).join('')+T(170,202,'même fonction ET même principe',11.5),'La famille réunit tous les objets qui éclairent ; à l’intérieur, la lignée des lampes à incandescence partage le même principe');
  // ── Cahier des charges ──
  const inter=svg(290,fond(290)+L('M106 62L142 108M234 62L198 108M106 228L142 182M234 228L198 182',N,2.2)+r(104,92,132,106,'#fff','stroke="#2B2B3A" stroke-width="2" rx="10"')+G(138,190,.9,trot(0,0))
    +[[83,8,'L’usager','ergonomie',BL,BLEU],[257,8,'Les autres usagers','sécurité',RO,ROUGE],[83,230,'La pluie','fiabilité',VI,VIOLET],[257,230,'La planète','développement durable',VE,VERT]].map(([x,y,a,b,f,c])=>boite(x-76,y,152,52,f,c)+T(x,y+21,a,12)+T(x,y+39,b,11.5,c)).join('')
    +T(52,98,'guidon réglable',10.5,BLEU)+T(290,98,'feux, sonnette',10.5,ROUGE)+T(50,182,'batterie',10.5,VIOLET)+T(50,195,'étanche',10.5,VIOLET)+T(290,182,'batterie',10.5,VERT)+T(290,195,'remplaçable',10.5,VERT),'Quatre interacteurs autour de la trottinette : usager, autres usagers, pluie, planète ; chacun fait naître une exigence');
  const velo=svg(250,fond(250)+ovale(170,22,'début')+bas(170,36,50)+act(170,52,150,['lire le code du vélo'])+bas(170,78,92)+losange(170,124,66,30,['le vélo','est-il libre ?'])+L('M104 124H74V164M236 124H266V164',N,2.4)+fleche(74,150,74,170,N,0,2.4)+fleche(266,150,266,170,N,0,2.4)+T(88,116,'oui',12,VERT)+T(252,116,'non',12,ROUGE)+act(74,172,120,['ouvrir le verrou'])+act(266,172,128,['afficher « vélo','indisponible »'])+L('M74 198V228H124M266 208V228H216',N,2.2)+ovale(170,228,'fin'),'Logigramme : lire le code, test vélo libre ; oui, ouvrir le verrou ; non, afficher vélo indisponible');

  // ── Choisir ──
  const lampes=svg(176,fond(176)+ligne(14,22,'Halogène : 50 W × 1 000 h',12,BRUN)+r(14,30,300,30,'#F0B469',S)+T(164,50,'50 kWh',13)+ligne(14,86,'DEL : 7 W × 1 000 h',12,VERT)+r(14,94,42,30,'#8CC08A',S)+T(35,113,'7 kWh',10.5)+r(56,94,258,30,'#fff',`stroke="${VERT}" stroke-width="1.6" ${TR}`)+T(185,114,'économie : 50 - 7 = 43 kWh',12,VERT)+T(170,146,'même éclairage, moins d’énergie',12)+T(170,165,'50 000 Wh = 50 kWh   ·   7 000 Wh = 7 kWh',11,GRIS),'Pour 1 000 heures : 50 kilowattheures pour l’halogène, 7 pour la DEL, soit 43 économisés');
  const carbone=svg(184,fond(184)+r(20,50,180,40,'#E8837A',S)+[0,1,2,3].map(i=>r(200+i*30,50,30,40,'#9DB7DD',S)+T(215+i*30,75,'5',12.5)+T(215+i*30,106,'an '+(i+1),10.8)).join('')+T(110,70,'fabrication',12)+T(110,84,'30',12.5)+cote(20,200,40,'60 %')+cote(200,320,40,'40 %',BLEU)+T(260,122,'utilisation',11.5,BLEU)+T(170,148,'30 + 4 × 5 = 50 kg CO₂e',13)+T(170,169,'30 ÷ 50 = 60 % pour la fabrication',11.5,ROUGE),'Bilan carbone sur 4 ans : 30 kilogrammes pour la fabrication, 4 fois 5 pour l’utilisation, total 50');
  const cycle=svg(212,fond(212)+[['extraction',0],['traitement',1],['fabrication',2],['assemblage',3],['utilisation',4],['fin de vie',5]].map(([s,i])=>{const x=60+(i<3?i:5-i)*110,y=i<3?20:112;return bloc(x,y,92,34,[JA,JA,BL,BL,VE,VI][i],[BRUN,BRUN,BLEU,BLEU,VERT,VIOLET][i],[s]);}).join('')+fleche(107,37,123,37,N,0,2.2)+fleche(217,37,233,37,N,0,2.2)+bas(280,56,109)+fleche(233,129,217,129,N,0,2.2)+fleche(123,129,107,129,N,0,2.2)+T(240,86,'transport',11,GRIS)
    +L('M280 148V172M170 148V172M60 148V172',ROUGE,2)+L('M60 172H280',ROUGE,2)+T(170,191,'pièces vissées au lieu de collées :',11.5,ROUGE)+T(170,206,'ces trois étapes changent',11.5,ROUGE),'Six étapes : extraction, traitement, fabrication, assemblage, utilisation, fin de vie. Des pièces vissées changent l’assemblage, l’utilisation et la fin de vie');

  // ── Cybersécurité ──
  const cadenas=(x,y,ouv,c)=>L(ouv?`M${x-7} ${y}V${y-9}a7 7 0 0 1 14 0`:`M${x-7} ${y}V${y-9}a7 7 0 0 1 14 0V${y}`,N,3)+r(x-11,y,22,17,c,S);
  const porte=(y,t,res,col,f,rep2)=>r(0,y,340,92,f)+ligne(10,y+18,t,12,col)+bloc(52,y+32,86,40,'#fff',N,['mot de','passe'],11.5)+cadenas(122,y+50,1,'#8CC08A')+fleche(140,y+54,164,y+54,N,0,2.4)+bloc(208,y+32,78,40,'#fff',N,['code','reçu'],11.5)+cadenas(268,y+50,rep2,rep2?'#8CC08A':'#E8837A')+T(310,y+50,res[0],11.5,col)+T(310,y+65,res[1],11.5,col);
  const double=svg(214,porte(0,'Le titulaire du compte : deux preuves',['accès','accordé'],VERT,'#EEF6EC',1)+porte(98,'Un voleur : il connaît le mot de passe',['accès','bloqué'],ROUGE,'#FBEFEA',0)+T(170,208,'deux preuves différentes = double authentification',11.5),'Double authentification : le titulaire du compte donne le mot de passe puis le code ; le voleur n’a pas le code et reste bloqué');
  const hame=svg(208,fond(208)+r(50,10,206,188,'#4A4650','rx="14"')+r(57,18,192,172,'#fff','rx="8"')+T(153,40,'Message',12,GRIS)+r(66,50,174,116,'#EAF0F8','rx="8"')+ligne(76,72,'Votre colis est bloqué.',11.5)+ligne(76,96,'Dernier jour !',12,ROUGE)+ligne(76,120,'Payez 1,99 euro ici :',11.5)+ligne(76,146,'colis-livre-vite.exemple',11,BLEU)+L('M76 149H212',BLEU,1)+L('M172 92H280M214 116H280M226 142H280',ROUGE,1.3,TR)+num(1,292,92)+num(2,292,117)+num(3,292,142)+T(153,183,'on ne clique pas',11.5,ROUGE),'Faux message sur un téléphone, avec trois indices : urgence, demande d’argent, adresse étrange');
  const droits=svg(190,fond(190)+bloc(170,8,230,28,VI,VIOLET,['Je veux utiliser une image'])+fleche(120,38,84,58,N,0,2.4)+fleche(220,38,256,58,N,0,2.4)+bloc(84,62,148,28,RO,ROUGE,['œuvre protégée'])+bloc(256,62,148,28,VE,VERT,['licence libre'])+bas(84,92,106)+bas(256,92,106)+bloc(84,110,148,40,'#fff',ROUGE,['demander','l’autorisation'],11.5)+bloc(256,110,148,40,'#fff',VERT,['respecter les','conditions indiquées'],11.5)+T(170,176,'dans tous les cas : citer la source',12.5,BLEU),'Œuvre protégée : demander l’autorisation. Licence libre : respecter les conditions. Dans tous les cas, citer la source');

  // ── Énergie ──
  const chaine=svg(304,fond(304)+[['ALIMENTER','secteur','fournir l’énergie',BL,BLEU],['DISTRIBUER','carte et relais','laisser passer ou non',VI,VIOLET],['CONVERTIR','moteur','transformer l’énergie',JA,BRUN],['TRANSMETTRE','vis-écrou','transmettre le mouvement',VE,VERT]].map(([a,b,c,f,k],i)=>{const y=8+i*68;return boite(10,y,212,44,f,k)+ligne(20,y+18,a,12,k)+ligne(20,y+34,c,11)+T(284,y+20,b,12)+fleche(116,y+46,116,y+66,ROUGE,0,3)+ligne(128,y+60,['énergie électrique','énergie électrique','énergie mécanique','énergie mécanique'][i],11,ROUGE);}).join('')
    +T(284,45,'(prise 230 V)',10.5,GRIS)+T(116,296,'le portail s’ouvre',12),'Chaîne d’énergie du portail : le secteur alimente, la carte et le relais distribuent, le moteur convertit l’énergie électrique en énergie mécanique, le système vis-écrou transmet');
  const dents=(x,y,q,n,f,a0=0)=>{let d='';const h=3.4;for(let i=0;i<n;i++){[[-.5,0],[-.25,0],[-.14,1],[.14,1],[.25,0]].forEach(([u,k],j)=>{const a=a0+(i+u)*2*Math.PI/n,R=q+(k?h:-h);d+=`${i+j?'L':'M'}${(x+R*Math.cos(a)).toFixed(1)} ${(y+R*Math.sin(a)).toFixed(1)}`;});}return p(d+'Z',f,'stroke="#4A4036" stroke-width="1" stroke-linejoin="round"');};
  // Même pas de denture : rayons 17 et 68 (rapport 4). Dent du pignon face à un creux de la roue.
  const engre=svg(226,fond(226)+dents(60,88,17,10,'#F2C98B',0)+dents(145,88,68,40,'#9DB7DD',Math.PI+Math.PI/40)+O(60,88,4,N)+O(145,88,6,N)+O(145,42,4,ROUGE)+T(150,112,'40 dents',12.5)+T(44,122,'10 dents',11.5)+fleche(42,64,78,64,ROUGE,-9,2.4)+fleche(178,60,112,60,BLEU,10,2.4)
    +T(276,44,'pignon',12,ROUGE)+T(276,60,'4 tours',12)+T(276,76,'200 tours/min',11.2)+bas(276,84,98)+T(276,116,'roue',12,BLEU)+T(276,132,'1 tour',12)+T(276,148,'50 tours/min',11.2)+T(170,186,'4 × 10 = 40 dents   ·   200 ÷ 4 = 50',12)+T(170,206,'la roue tourne moins vite, avec plus de force',11.5,VERT),'Un pignon de 10 dents entraîne une roue de 40 dents dans le sens inverse : 4 tours du pignon pour 1 tour de la roue');
  const conv=(y,nom,e,s)=>T(54,y+8,e,11,BLEU)+fleche(8,y+18,108,y+18,BLEU,0,3)+bloc(170,y,118,36,JA,BRUN,nom)+fleche(232,y+18,332,y+18,VERT,0,3)+T(282,y+8,s,11,VERT);
  const conversions=svg(218,fond(218)+conv(28,['moteur'],'électrique','mécanique')+bas(170,67,84,ROUGE)+T(170,98,'un peu de chaleur, perdue',11,ROUGE)+conv(114,['panneau','photovoltaïque'],'lumineuse','électrique')+conv(164,['éolienne'],'mécanique','électrique')+T(54,16,'énergie reçue',11,GRIS)+T(282,16,'énergie utile',11,GRIS),'Un moteur convertit l’énergie électrique en énergie mécanique et perd un peu de chaleur ; un panneau photovoltaïque convertit la lumineuse en électrique ; une éolienne la mécanique en électrique');

  // ── Matériaux ──
  const eff=(i,nom,c,bas='')=>{const x=3+(i%2)*169,y=3+Math.floor(i/2)*98;return r(x,y,165,94,'#fff',`stroke="${SEP}" rx="8"`)+T(x+82,y+17,nom,12,BLEU)+T(x+82,y+84,bas)+G(x,y,1,c);};
  const B='#C9AE7C';
  const efforts=svg(198,fond(198)+eff(0,'traction',r(48,42,68,16,B,S)+fleche(44,50,14,50,ROUGE,0,3)+fleche(120,50,150,50,ROUGE,0,3),'on étire')+eff(1,'compression',r(52,42,60,16,B,S)+fleche(14,50,48,50,ROUGE,0,3)+fleche(150,50,116,50,ROUGE,0,3),'on écrase')
    +eff(2,'flexion',p('M22 42Q82 62 142 42V52Q82 72 22 52Z',B,S)+fleche(82,24,82,48,ROUGE,0,3)+p('M28 54l-7 12h14ZM136 54l-7 12h14Z','#8A8F99',S),'étagère chargée')+eff(3,'torsion',r(36,42,92,14,B,S)+L('M52 42L64 56M76 42L88 56M100 42L112 56','#8A6A3A',1.4)+fleche(22,62,22,36,ROUGE,-7,2.6)+fleche(142,36,142,62,ROUGE,-7,2.6),'axe de moteur'),'Quatre efforts : traction, compression, flexion, torsion');
  const procs=svg(214,fond(214)+eff(0,'enlever',r(44,44,72,22,'#B7BEC9',S)+p('M74 43H88V58L81 64L74 58Z',F,S)+r(77,24,8,32,'#8A8F99',S)+L('M77 30l8 5M77 38l8 5M77 46l8 5',N,1),'perçage, découpe')+eff(1,'déformer',L('M34 62H84',B,7)+L('M84 65V32','#8A6A3A',7)+L('M87 62H130','#B7BEC9',5,TR)+fleche(122,52,96,32,ROUGE,-7,2.4),'pliage')
    +eff(2,'mouler',p('M34 28H130V68H34Z','#8A8F99',S)+p('M78 28H86V40H112V58H52V40H78Z','#E8837A',S),'injection de plastique')+eff(3,'ajouter',[0,1,2,3].map(i=>r(50,62-i*6,64,6,'#8CC08A',S)).join('')+p('M92 26H106V34L99 41L92 34Z','#8A8F99',S)+r(50,42,49,2,'#2F6B34'),'impression 3D')+T(170,210,'quatre façons de mettre en forme',11.2,GRIS),'Enlever de la matière par perçage, déformer par pliage, mouler par injection, ajouter par impression 3D');
  const masse=svg(188,fond(188)+T(170,20,'même plaque : 2 dm³',12.5)+ligne(14,46,'acier : 2 × 7,8',12,BRUN)+r(14,54,312,30,'#A9B0BC',S)+T(170,74,'15,6 kg',13)+ligne(14,110,'aluminium : 2 × 2,7',12,BLEU)+r(14,118,108,30,'#D5E3F0',S)+T(68,138,'5,4 kg',13)+T(170,176,'L’aluminium est plus léger à volume égal.',12,VERT),'Une plaque de 2 décimètres cubes pèse 15,6 kilogrammes en acier et 5,4 en aluminium');

  // ── Chaîne d’information ──
  const info=svg(284,r(0,0,340,136,'#EAF2FA')+r(0,142,340,142,'#FFF6E6')+ligne(10,18,'CHAÎNE D’INFORMATION',12,BLEU)+[['ACQUÉRIR','détecteur','de présence'],['TRAITER','micro-','contrôleur'],['COMMUNIQUER','ordre','au relais']].map(([a,b,c],i)=>{const x=58+i*112;return boite(x-50,34,100,64,'#fff',BLEU)+T(x,52,a,11.2,BLEU)+T(x,71,b,11.5)+T(x,86,c,11.5)+(i<2?fleche(x+52,66,x+61,66,N,0,1.8):'');}).join('')+T(138,118,'« si présence, allumer pendant 2 minutes »',10.8)
    +ligne(10,162,'CHAÎNE D’ÉNERGIE',12,BRUN)+[['ALIMENTER','secteur'],['DISTRIBUER','relais'],['CONVERTIR','lampe']].map(([a,b],i)=>{const x=58+i*112;return boite(x-50,178,100,48,'#fff',BRUN)+T(x,197,a,11.2,BRUN)+T(x,215,b,11.5)+(i<2?fleche(x+52,202,x+61,202,N,0,1.8):'');}).join('')+L('M282 100V128H170V150',ROUGE,2.6)+fleche(170,140,170,175,ROUGE,0,2.6)+T(228,146,'ordre',12,ROUGE)+bas(282,228,246)+T(282,264,'le couloir est éclairé',11.5),'Couloir : le détecteur acquiert, le microcontrôleur traite, l’ordre est communiqué au relais, qui distribue l’énergie à la lampe');
  const axe=(y)=>L(`M40 ${y-74}V${y}H322`,N,2)+T(316,y+14,'temps',10.5,GRIS);
  const signaux=svg(236,fond(236)+ligne(10,18,'LOGIQUE : bouton-poussoir',12,BLEU)+axe(104)+L('M40 104H100V46H170V104H240V46H290V104H316',BLEU,3)+T(28,108,'0',12)+T(28,50,'1',12)+T(135,40,'appuyé',11)+T(265,40,'appuyé',11)+ligne(10,140,'ANALOGIQUE : température',12,ROUGE)+axe(218)+L('M40 196C80 190 90 160 130 162S190 200 230 186S280 156 316 166',ROUGE,3)+T(222,154,'une infinité de valeurs',11),'Signal logique : deux états seulement, 0 ou 1. Signal analogique : une infinité de valeurs');
  const thermo=svg(232,fond(232)+T(58,18,'ACQUÉRIR',12,BLEU)+T(170,18,'TRAITER',12,VIOLET)+T(282,18,'COMMUNIQUER',12,VERT)+bloc(58,40,104,44,BL,BLEU,['capteur','pièce : 18 °C'],11.5)+bloc(58,120,104,44,BL,BLEU,['boutons + et −','consigne : 20 °C'],11.5)+bloc(170,74,92,56,VI,VIOLET,['micro-','contrôleur','18 &lt; 20'],11.5)+bloc(282,40,104,44,VE,VERT,['écran','pour l’utilisateur'],11.5)+bloc(282,120,104,44,VE,VERT,['liaison radio','vers le chauffage'],11.5)
    +fleche(112,64,122,86,N,0,2)+fleche(112,140,122,118,N,0,2)+fleche(218,86,228,64,N,0,2)+fleche(218,118,228,140,N,0,2)+T(170,194,'18 est inférieur à 20 : ordre de chauffer',12,ROUGE)+T(170,214,'un capteur ne décide rien',11.5,GRIS),'Thermostat : le capteur et les boutons acquièrent, le microcontrôleur compare, l’écran et la liaison radio communiquent');

  // ── Données ──
  const bits=(x,y,l,v,w=30)=>l.map((b,i)=>r(x+i*w,y,w,30,b?'#FBE38A':'#fff',S)+T(x+i*w+w/2,y+20,b,15)+T(x+i*w+w/2,y-6,v[i],11,GRIS)).join('');
  const binaire=svg(216,fond(216)+ligne(14,20,'Le nombre 1101 en base 2',12,BLEU)+bits(14,48,[1,1,0,1],[8,4,2,1],38)+T(250,60,'8 + 4 + 0 + 1',13)+T(250,80,'= 13',14,ROUGE)+L('M10 96H330',SEP,1.2)+ligne(14,116,'La lettre A : nombre 65 dans le code ASCII',12,BLEU)+bits(14,144,[0,1,0,0,0,0,0,1],[128,64,32,16,8,4,2,1],39)+T(170,192,'64 + 1 = 65',13,ROUGE)+T(170,210,'8 bits = 1 octet',12),'1101 en base 2 vaut 8 plus 4 plus 1, soit 13. La lettre A, code 65, s’écrit 01000001 sur un octet');
  const hX=h=>50+(h-6)*42,tY=t=>170-(t-14)*18;
  const courbe=svg(212,fond(212)+r(50,tY(22),252,tY(20)-tY(22),'#EAF2FA')+r(50,tY(18),252,tY(14)-tY(18),'#FBE6E2')+r(50,tY(20),252,tY(18)-tY(20),'#FFF1C9')+[14,16,18,20,22].map(t=>L(`M50 ${tY(t)}H302`,'#CBD1DE',1)+T(36,tY(t)+4,t,11)).join('')+[6,8,10,12].map(h=>T(hX(h),186,h+' h',11)).join('')+L('M50 18V170H316',N,2)+ligne(56,16,'température (°C)',11)+L('M'+[[6,16],[8,18],[10,20],[12,21]].map(([h,t])=>hX(h)+' '+tY(t)).join('L'),ROUGE,2.8)+[[6,16],[8,18],[10,20],[12,21]].map(([h,t])=>O(hX(h),tY(t),4,ROUGE)).join('')
    +T(238,156,'chauffage allumé',11.5,ROUGE)+T(108,48,'chauffage coupé',11.5,BLEU)+T(244,84,'seuil entre 18 et 20',11.5,BRUN)+T(170,206,'mesures à 6 h, 8 h, 10 h et 12 h',11,GRIS),'Température de 16 degrés à 6 heures à 21 degrés à 12 heures ; le chauffage est allumé à 16 et 18 degrés, coupé à 20 et 21');
  const chemin=svg(130,fond(130)+[['capteur','512',BL,BLEU],['programme','50 %',VI,VIOLET],['serveur','50 %',JA,BRUN],['tableur','table',VE,VERT]].map(([a,b,f,c],i)=>{const x=44+i*84;return bloc(x,24,72,32,f,c,[a],11)+bas(x,58,72,c)+T(x,88,b,12.5,c)+(i<3?fleche(x+37,40,x+47,40,N,0,1.8):'');}).join('')+T(170,116,'512 ÷ 1023 × 100 ≈ 50 % d’humidité',12),'Le capteur donne la valeur brute 512, le programme la convertit en 50 %, la carte l’envoie au serveur, le tableur la présente');

  // ── Réseaux ──
  const ecran=(x,y)=>r(x-17,y-12,34,23,'#fff',S)+r(x-13,y-8,26,15,'#BFDDF2')+r(x-4,y+11,8,5,'#8A8F99')+r(x-10,y+16,20,3,'#8A8F99');
  const robot=(x,y)=>r(x-13,y-8,26,18,'#F2C98B',S)+O(x-5,y,2.4,N)+O(x+5,y,2.4,N)+L(`M${x} ${y-8}v-6`,N,2)+O(x,y-15,2.4,ROUGE)+roue(x-9,y+14,5)+roue(x+9,y+14,5);
  const reseau=svg(264,fond(264)+p('M36 44a13 13 0 0 1 4 -25a19 18 0 0 1 35 -3a14 13 0 0 1 15 15a8 7 0 0 1 -4 13Z','#DDE7F2',S)+T(62,36,'Internet',11.5)+L('M92 34H140M196 34H246',N,2)+bloc(168,18,62,32,VI,VIOLET,['routeur'])+bloc(286,18,92,32,BL,BLEU,['commutateur'],11.5)+r(6,74,328,122,'#fff',`stroke="${BLEU}" stroke-width="1.6" rx="8" ${TR}`)+L('M286 50V88H60V98M170 88V98M280 88V98',N,2)+ecran(60,112)+ecran(170,112)+robot(280,116)+T(60,150,'ordinateur 1',11)+T(170,150,'ordinateur 2',11)+T(280,150,'robot',11)
    +T(60,172,'192.168.1.10',11.5,BLEU)+T(170,172,'192.168.1.11',11.5,BLEU)+T(280,172,'192.168.1.20',11.5,VERT)+T(170,189,'même début 192.168.1, dernier nombre différent',10.8,GRIS)+ligne(14,216,'192.168.1.10 : déjà prise',11.2,ROUGE)+ligne(14,234,'192.168.2.20 : autre réseau',11.2,ROUGE)+ligne(14,252,'192.168.1.300 : plus de 255, impossible',11.2,ROUGE),'Réseau local : deux ordinateurs et un robot reliés au commutateur, puis au routeur et à Internet. Le robot reçoit l’adresse 192.168.1.20');
  const transfert=svg(170,fond(170)+bloc(66,12,108,44,JA,BRUN,['25 Mo','le fichier'],13)+fleche(124,34,210,34,N,0,2.6)+T(166,26,'× 8',13,ROUGE)+bloc(272,12,116,44,BL,BLEU,['200 Mbit','le même fichier'],13)+[0,1,2,3].map(i=>r(20+i*75,82,75,32,i%2?'#C4D4EC':'#9DB7DD',S)+T(57.5+i*75,102,'50 Mbit',12)+T(57.5+i*75,130,(i+1)+(i?'e s':'re s'),11)).join('')+T(170,158,'200 ÷ 50 = 4 s',14,ROUGE),'25 mégaoctets font 200 mégabits ; à 50 mégabits par seconde, le transfert dure 4 secondes');

  // ── Programmation ──
  const barriere=svg(398,fond(398)+ovale(190,20,'début')+bas(190,34,46)+act(190,48,190,['nombre de voitures = 0'])+bas(190,74,100)+losange(190,140,102,38,['voiture détectée','ET','parking pas plein ?'])+bas(190,180,202)+T(208,194,'oui',12,VERT)+act(190,204,170,['lever la barrière'])+bas(190,230,244)+act(190,246,170,['attendre 5 secondes'])+bas(190,272,286)+act(190,288,170,['baisser la barrière'])+bas(190,314,328)+act(190,330,214,['ajouter 1 au nombre de voitures'])
    +L('M88 140H62',N,2.4)+T(76,132,'non',12,ROUGE)+L('M190 356V374H30V88H170',N,2.4)+L('M62 140H30',N,2.4)+fleche(150,88,186,88,N,0,2.4)+T(150,390,'répéter indéfiniment : retour au test',11.5,GRIS),'Logigramme de la barrière : si une voiture est détectée et que le parking n’est pas plein, lever, attendre, baisser, ajouter 1 ; puis recommencer');
  const panneau=(x,s,c)=>r(x-36,62,72,28,'#2B2B3A','rx="4"')+T(x,81,s,13,c);
  const limite=svg(172,fond(172)+T(170,18,'si nombre de voitures = 50, alors « Complet », sinon « Libre »',10.4)+[[44,'0','Libre'],[128,'49','Libre'],[212,'50','Complet'],[296,'49','Libre']].map(([x,n,s])=>T(x,50,n,18)+panneau(x,s,s==='Libre'?'#9BE08F':'#FFB0A4')).join('')+L('M170 36V96',ROUGE,2,TR)+T(170,112,'valeur limite',11.5,ROUGE)+T(44,112,'vide',11,GRIS)+T(296,112,'après une sortie',10.5,GRIS)+T(170,142,'On teste toujours autour de la valeur limite.',12)+T(170,160,'À chaque sortie, on retire 1.',11.5,GRIS),'Tests du panneau : 0 et 49 voitures affichent Libre, 50 affiche Complet, 49 après une sortie affiche Libre');
  const liste=svg(150,fond(150)+ligne(14,20,'Une variable : une seule valeur',12,BLEU)+T(50,48,'seuil',12.5)+fleche(74,44,98,44,N,0,2.2)+r(104,30,54,28,'#FBE38A',S)+T(131,49,'300',13)+ligne(14,86,'Une liste : plusieurs valeurs, dans l’ordre',12,VERT)+T(50,116,'mesures',12.5)+fleche(82,112,98,112,N,0,2.2)+[18,21,19,20].map((v,i)=>r(104+i*54,98,54,28,i<3?'#CFE6CF':'#fff',i<3?S:`stroke="${ROUGE}" stroke-width="2" ${TR}`)+T(131+i*54,117,v,13)).join('')+T(293,142,'ajouter 20',11.5,ROUGE),'La variable seuil contient 300. La liste mesures contient 18, 21, 19 ; on ajoute 20 à la fin');

  // ── Panne : symboles normalisés ──
  const SY=`stroke="${N}" stroke-width="2"`;
  const pile=(x,y,f=F)=>r(x-4,y-3,8,6,f)+L(`M${x-4} ${y-14}v28`,N,2)+L(`M${x+4} ${y-8}v16`,N,4)+T(x-12,y-7,'+',14,ROUGE)+T(x+14,y-7,'-',15,BLEU);
  const mesures=svg(250,fond(250)+T(64,18,'on avance',11.5,GRIS)+[['batterie',VE,VERT],['interrupteur fermé',RO,ROUGE],['moteur',BL,BLEU]].map(([s,f,c],i)=>bloc(106,26+i*78,150,34,f,c,[s],12)+(i<2?fleche(106,62+i*78,106,102+i*78,N,0,3):'')).join('')+O(106,80,4,VERT)+O(106,158,4,ROUGE)+L('M110 80H196M110 158H196',GRIS,1.3,TR)+r(198,64,64,30,'#CFE3C0',S)+T(230,85,'6 V',15)+r(198,142,64,30,'#F6CFC8',S)+T(230,163,'0 V',15)+num(1,284,79)+num(2,284,157)+T(266,58,'valeur attendue',10.8,VERT)+T(262,188,'plus de tension',10.8,ROUGE)+T(170,240,'l’interrupteur est en panne : on le remplace',12,ROUGE),'On mesure la tension le long de la chaîne : 6 volts après la batterie, 0 volt après l’interrupteur fermé ; l’interrupteur est en panne');
  const del=svg(196,fond(196)+L('M40 46H300V132H40Z',N,2)+pile(210,46)+r(28,72,24,40,'#fff',SY)+p('M158 120V144L182 132Z','#fff',SY)+L('M182 119V145',N,2)+fleche(166,116,174,102,N,0,1.6)+fleche(176,114,184,100,N,0,1.6)+fleche(90,132,122,132,ROUGE,0,3)+fleche(134,46,100,46,ROUGE,0,3)+ligne(62,86,'résistance',11.5,BLEU)+ligne(62,101,'en série',11.5,BLEU)+T(170,164,'DEL : la flèche du symbole suit le courant',11.5)+T(170,184,'branchée à l’envers, elle ne s’allume pas',11.5,ROUGE),'Circuit : pile, résistance et DEL en série ; le courant sort de la borne plus et traverse la DEL dans le sens de la flèche de son symbole');

  // ── Projet ──
  const gx=s=>70+s*50;
  const gantt=svg(200,fond(200)+[0,1,2,3,4,5].map(s=>L(`M${gx(s)} 30V156`,SEP,1)+(s<5?T(gx(s)+25,22,s+1,12):'')).join('')+T(34,22,'séance',11,GRIS)+[['A','capteur',0,1,'#F2C98B'],['B','support',1,2,'#9DB7DD'],['C','programme',1,3,'#E8A39A'],['D','test',4,1,'#8CC08A']].map(([a,b,d,l,c],i)=>T(20,51+i*31,a,13)+r(gx(d)+1,34+i*31,l*50-2,25,c,S)+T(gx(d)+l*25,51+i*31,b,l===1?10.8:11.5)).join('')
    +L(`M${gx(3)} 78H${gx(4)}`,BLEU,1.6,TR)+T(gx(3)+25,73,'attend',10.5,BLEU)+T(170,176,'B et C en même temps : 1 + 3 + 1 = 5 séances',12)+T(170,193,'et non 7',11.5,ROUGE),'Diagramme de Gantt : A séance 1, B séances 2 et 3, C séances 2 à 4, D séance 5');
  const pot=(x,h,on)=>p(`M${x-32} 66H${x+32}L${x+24} 118H${x-24}Z`,'#C9774A',S)+r(x-36,58,72,10,'#B5643A',S)+T(x,98,h+' %',14,'#fff')+O(x,34,10,on?'#F0503C':'#fff',S)+(on?L(`M${x-16} 34h-7M${x+16} 34h7M${x} 18v-7`,ROUGE,2.4):'')+T(x,138,on?'allumé':'éteint',12.5,on?ROUGE:GRIS);
  const essai=svg(206,fond(206)+pot(60,20,1)+pot(160,29,1)+pot(280,40,0)+L('M220 20V146',BLEU,2,TR)+T(220,162,'seuil : 30 %',12,BLEU)+T(110,162,'moins de 30 %',11)+T(170,182,'Exigence : voyant allumé si l’humidité',11.5)+T(170,197,'est inférieure à 30 %',11.5),'Trois pots : à 20 % et 29 % d’humidité le voyant est allumé, à 40 % il est éteint');
  const jeu=svg(150,fond(150)+p('M40 50H110V104H230V50H300V126H40Z','#9DB7DD',S)+r(114,36,112,64,'#8CC08A',S)+T(170,74,'capteur',12.5)+T(75,92,'support',11.5)+cote(114,226,28,'20 mm',VERT)+T(170,120,'logement : 20,5 mm',12,BLEU)+fleche(262,26,228,52,ROUGE,0,2)+T(282,20,'le jeu',12,ROUGE)+T(170,143,'20,5 - 20 = 0,5 mm de jeu au total',11.5,ROUGE),'Un capteur de 20 millimètres dans un logement de 20,5 millimètres : le jeu total est de 0,5 millimètre');

  return {
    besoins:[
      {id:'techno-4e-bete-a-cornes',titre:'La « bête à cornes » de la trottinette électrique',avant:'Un objet répond à un besoin',svg:cornes},
      {id:'techno-4e-famille-lignee',titre:'Famille ou lignée ?',avant:'Invention, innovation, évolution',svg:famille}],
    cahier:[
      {id:'techno-4e-interacteurs',titre:'Quatre interacteurs, quatre exigences',avant:'L\'objet et ses interacteurs',svg:inter},
      {id:'techno-4e-velo-logigramme',titre:'Louer un vélo : du texte au logigramme',avant:'L\'expérience utilisateur',svg:velo}],
    choisir:[
      {id:'techno-4e-halogene-del',titre:'Halogène ou DEL : 1 000 heures d’éclairage',avant:'Comparaison qualitative ou quantitative',svg:lampes},
      {id:'techno-4e-cycle-vie',titre:'Un choix de conception, plusieurs étapes touchées',avant:'Les étapes du cycle de vie',svg:cycle},
      {id:'techno-4e-bilan-carbone',titre:'Le bilan carbone sur quatre ans',avant:'Les impacts environnementaux',svg:carbone,note:'Données fictives, en kg CO₂e.'}],
    cybersecurite:[
      {id:'techno-4e-double-authentification',titre:'La double authentification',avant:'Identification et authentification',svg:double},
      {id:'techno-4e-hameconnage',titre:'Trois indices d’hameçonnage',avant:'Les règles de base',svg:hame,legende:['L’urgence.','La demande d’argent.','L’adresse du site est étrange.'],note:'Exemple inventé. On passe par le site officiel.'},
      {id:'techno-4e-droits-image',titre:'Ai-je le droit d’utiliser cette image ?',avant:'La propriété intellectuelle',svg:droits}],
    energie:[
      {id:'techno-4e-chaine-energie',titre:'La chaîne d’énergie du portail automatique',avant:'La chaîne d\'énergie',svg:chaine},
      {id:'techno-4e-engrenage',titre:'Un pignon de 10 dents, une roue de 40 dents',avant:'Transmettre et transformer un mouvement',svg:engre},
      {id:'techno-4e-conversions',titre:'Trois convertisseurs',avant:'Conversions et rendement',svg:conversions,note:'Le panneau et l’éolienne ont aussi des pertes, non dessinées ici.'}],
    materiaux:[
      {id:'techno-4e-efforts',titre:'Quatre efforts sur une pièce',avant:'Les propriétés des matériaux',svg:efforts},
      {id:'techno-4e-procedes',titre:'Enlever, déformer, mouler, ajouter',avant:'Les procédés de mise en forme',svg:procs},
      {id:'techno-4e-acier-aluminium',titre:'Acier ou aluminium : comparer les masses',avant:'Comparer pour choisir',svg:masse}],
    information:[
      {id:'techno-4e-couloir',titre:'L’éclairage automatique d’un couloir',avant:'Les trois fonctions de la chaîne d\'information',svg:info,note:'La flèche rouge relie les deux chaînes : l’information commande l’énergie.'},
      {id:'techno-4e-signaux',titre:'Signal logique, signal analogique',avant:'Signal logique ou analogique',svg:signaux},
      {id:'techno-4e-thermostat',titre:'Les composants d’un thermostat',avant:'Décrire un objet réel',svg:thermo,note:'Températures d’exemple.'}],
    donnees:[
      {id:'techno-4e-binaire',titre:'Lire un nombre en binaire',avant:'Ce que l\'on code',svg:binaire,note:'On additionne les rangs où se trouve un 1 (cases jaunes).'},
      {id:'techno-4e-courbe-chauffage',titre:'Retrouver le seuil du chauffage',avant:'Traiter avec un tableur',svg:courbe},
      {id:'techno-4e-chemin-donnee',titre:'Le chemin d’une mesure',avant:'De la mesure à la donnée',svg:chemin}],
    reseaux:[
      {id:'techno-4e-adresses-ip',titre:'Choisir l’adresse IP du robot',avant:'Paramétrer une adresse IP fixe',svg:reseau},
      {id:'techno-4e-transfert',titre:'Combien de temps pour 25 Mo ?',avant:'Calculer une durée de transfert',svg:transfert}],
    programmation:[
      {id:'techno-4e-variable-liste',titre:'Une variable et une liste',avant:'Variables, affectation et listes',svg:liste},
      {id:'techno-4e-barriere',titre:'Le logigramme de la barrière',avant:'Exemple : barrière de parking',svg:barriere,note:'Ovale : début. Rectangle : action. Losange : condition.'},
      {id:'techno-4e-valeur-limite',titre:'Tester le panneau « Complet »',avant:'Compléter un programme',svg:limite}],
    panne:[
      {id:'techno-4e-ventilateur',titre:'Où s’arrête la tension ?',avant:'Suivre la chaîne',svg:mesures,legende:['Après la batterie (entrée de l’interrupteur) : 6 V. Elle est bonne.','Après l’interrupteur (sortie) : 0 V. Le courant ne passe plus.']},
      {id:'techno-4e-del-resistance',titre:'Brancher une DEL avec sa résistance',avant:'Le prototypage électronique',svg:del}],
    projet:[
      {id:'techno-4e-gantt',titre:'Le diagramme de Gantt du bac à plantes',avant:'Organiser le projet',svg:gantt},
      {id:'techno-4e-jeu',titre:'Prévoir du jeu autour du capteur',avant:'Modifier une forme',svg:jeu,note:'Le jeu est agrandi pour être visible.'},
      {id:'techno-4e-essai-voyant',titre:'Tester l’alerte avec trois pots',avant:'Valider par un essai ou une simulation',svg:essai}]
  };
})();
