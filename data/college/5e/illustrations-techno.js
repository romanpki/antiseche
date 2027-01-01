// Illustrations du cours de technologie de 5e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['techno-5e']=(function(){
  const {svg,r,p,num,S,fleche}=ILLU;
  const N='#2B2B3A',ROUGE='#B3261E',VERT='#2F6B34',BLEU='#2C5F93',BRUN='#7A4300',VIOLET='#553C88',EAU='#BFE0F2',GRIS='#5F5C69';
  const T=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const L=(d,c='#4A4036',e=1.5,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" ${o}/>`;
  const O=(x,y,q,f,o='')=>`<circle cx="${+(+x).toFixed(1)}" cy="${+(+y).toFixed(1)}" r="${q}" fill="${f}" ${o}/>`;
  const G=(x,y,k,c,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${c}</g>`;
  const fond=(h,c='#F6F8FC')=>r(0,0,340,h,c);
  const boite=(x,y,w,h,f,c,o='')=>r(x,y,w,h,f,`stroke="${c}" stroke-width="2" rx="7" ${o}`);
  const TR='stroke-dasharray="5 4"';
  const E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  // Cadre avec une ou plusieurs lignes de texte centrées.
  const bloc=(x,y,w,h,f,c,l,t=11.5)=>boite(x-w/2,y,w,h,f,c)+l.map((s,i)=>T(x,y+h/2+4+(i-(l.length-1)/2)*14,s,i&&l.length>1?t-.8:t)).join('');
  const cote=(x1,x2,y,s,c=ROUGE)=>fleche((x1+x2)/2,y,x1,y,c,0,1.6)+fleche((x1+x2)/2,y,x2,y,c,0,1.6)+T((x1+x2)/2,y-6,s,11.5,c);

  // ── Besoin ──
  const ov=(x,y,a,l,f,c)=>E(x,y,a,24,f,`stroke="${c}" stroke-width="2"`)+l.map((s,i)=>T(x,y+4+(i-(l.length-1)/2)*14,s,12)).join('');
  const cornes=svg(262,fond(262)+T(82,16,'À qui rend-il service ?',11.5,BLEU)+T(258,16,'Sur quoi agit-il ?',11.5,BLEU)+ov(82,50,72,['la personne'],'#DDEBF7',BLEU)+ov(258,50,72,['les cheveux','mouillés'],'#DDEBF7',BLEU)
    +L('M82 76Q86 112 126 118M258 76Q254 112 214 118',N,2.5)+ov(170,124,58,['sèche-cheveux'],'#FFF3C9',N)+L('M113 130C40 158 170 150 170 192',N,2.5)+fleche(170,188,170,204,N,0,2.5)
    +T(252,176,'Dans quel but ?',11.5,BLEU)+bloc(170,206,190,34,'#E3EFE1',VERT,['sécher les cheveux'],13)+T(170,256,'fonction d’usage : un verbe à l’infinitif',11,VERT),'Bête à cornes du sèche-cheveux : il rend service à la personne, il agit sur les cheveux mouillés, dans le but de sécher les cheveux');
  const ligne=(y,a,b)=>L(`M78 120V${y}H92`,N,2)+bloc(150,y-19,112,38,'#DDEBF7',BLEU,a)+fleche(208,y,228,y,N,0,2)+bloc(283,y-19,106,38,'#FFF3C9',BRUN,b);
  const fonctions=svg(222,fond(222)+T(36,20,'fonction',11,VERT)+T(36,33,'d’usage',11,VERT)+T(150,26,'fonctions techniques',11.5,BLEU)+T(283,26,'solutions',11.5,BRUN)+L('M66 120H78',N,2)+bloc(36,101,60,38,'#E3EFE1',VERT,['éclairer'],12.5)
    +ligne(58,['produire','de la lumière'],['DEL'])+ligne(104,['orienter','la lumière'],['bras articulé'])+ligne(150,['être stable'],['pied lourd'])+ligne(196,['être alimentée'],['câble et prise','ou batterie']),'Lampe de bureau : la fonction éclairer se divise en quatre fonctions techniques, chacune avec sa solution technique');

  // ── Évolution ──
  const roue=(x,y,q,e=2.2)=>O(x,y-q,q,'none',`stroke="${N}" stroke-width="${e}"`)+[0,45,90,135].map(a=>{const c=q*Math.cos(a*Math.PI/180),d=q*Math.sin(a*Math.PI/180);return L(`M${(x-c).toFixed(1)} ${(y-q-d).toFixed(1)}L${(x+c).toFixed(1)} ${(y-q+d).toFixed(1)}`,'#9AA0AA',.8);}).join('')+O(x,y-q,2,N);
  const pedale=(x,y)=>O(x,y,4,'#fff',S)+L(`M${x-6} ${y-5}L${x+6} ${y+5}M${x-9} ${y-5}h6M${x+3} ${y+5}h6`,ROUGE,2.4);
  const bicy=(x,y,e)=>roue(x-27,y,16,e)+roue(x+27,y,16,e)+L(`M${x-27} ${y-16}L${x-10} ${y-42}H${x+18}L${x-3} ${y-16}ZM${x-3} ${y-16}L${x-12} ${y-48}M${x+27} ${y-16}L${x+16} ${y-50}h-8`,BLEU,2.6)+L(`M${x-19} ${y-49}h14`,N,4)+L(`M${x-27} ${y-19}H${x-3}M${x-27} ${y-13}H${x-3}`,N,1.2)+pedale(x-3,y-16);
  const VE=[['1817','draisienne','sans pédales',(x,y)=>roue(x-26,y,15)+roue(x+26,y,15)+L(`M${x-26} ${y-15}L${x-18} ${y-32}H${x+18}L${x+26} ${y-15}M${x+18} ${y-32}L${x+14} ${y-46}h-6`,'#7A5230',3.5)+L(`M${x-10} ${y-35}h16`,N,4)],
    ['1861','vélocipède','pédales à l’avant',(x,y)=>roue(x-26,y,15)+roue(x+22,y,20)+L(`M${x-26} ${y-15}Q${x-14} ${y-44} ${x+16} ${y-44}L${x+22} ${y-20}M${x+16} ${y-44}l-2 -8h-7`,'#55555F',3)+L(`M${x-16} ${y-45}h16`,N,4)+pedale(x+22,y-20)],
    ['1870','grand-bi','énorme roue avant',(x,y)=>roue(x+10,y,29)+roue(x-34,y,8)+L(`M${x-34} ${y-8}Q${x-26} ${y-56} ${x+10} ${y-63}V${y-29}M${x+10} ${y-63}v-4h-8`,'#55555F',2.6)+L(`M${x-8} ${y-64}h12`,N,4)+pedale(x+10,y-29)],
    ['1885','bicyclette','chaîne à l’arrière',(x,y)=>bicy(x,y,2.2)],['1888','bicyclette','pneus gonflables',(x,y)=>bicy(x,y,5)],
    ['aujourd’hui','vélo électrique','batterie, aluminium',(x,y)=>bicy(x,y,4)+G(x-8,y-30,1,r(-4,-10,9,19,'#2F6B34',S),-14)+p(`M${x-7} ${y-37}l-4 7h4l-2 6l7 -8h-4l2 -5Z`,'#FFE27A')]];
  const velos=svg(282,fond(282)+VE.map(([d,n,c,f],i)=>{const x=3+(i%3)*112,y=4+Math.floor(i/3)*139;return r(x,y,110,135,'#fff','stroke="#C5CBDA" rx="8"')+T(x+55,y+18,d,13,ROUGE)+L(`M${x+6} ${y+96}H${x+104}`,GRIS,1.2)+f(x+55,y+96)+T(x+55,y+112,n,11.5)+T(x+55,y+126,c,10.5,GRIS);}).join(''),'Draisienne 1817, vélocipède 1861, grand-bi 1870, bicyclette à chaîne 1885, pneus gonflables 1888, vélo à assistance électrique aujourd’hui');
  const roueF=(x)=>O(x,82,52,'none',`stroke="${N}" stroke-width="7"`)+O(x,82,46,'none','stroke="#A9AEB8" stroke-width="5"')+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return L(`M${x} 82L${(x+44*Math.cos(a)).toFixed(1)} ${(82+44*Math.sin(a)).toFixed(1)}`,'#B8BCC4',1);}).join('')+O(x,82,5,N);
  const freins=svg(212,r(0,0,166,212,'#F3F6FB')+r(170,0,170,212,'#F6F3EA')+T(83,16,'patins sur la jante',12.5,BLEU)+T(255,16,'frein à disque',12.5,BRUN)+roueF(83)+r(114,40,9,20,ROUGE,'transform="rotate(-45 118 50)" stroke="#4A4036"')+r(43,40,9,20,ROUGE,'transform="rotate(45 48 50)" stroke="#4A4036"')
    +roueF(255)+O(255,82,20,'#D5D9E0','stroke="#4A4036" stroke-width="2"')+[0,60,120,180,240,300].map(a=>O(255+13*Math.cos(a*Math.PI/180),82+13*Math.sin(a*Math.PI/180),2.2,'#fff','stroke="#4A4036"')).join('')+O(255,82,4,N)+r(268,68,13,16,ROUGE,S)
    +T(83,156,'frottement sur la jante',11)+T(83,173,'+ simple, peu cher',11,VERT)+T(83,189,'− freine moins bien',11,ROUGE)+T(83,203,'sous la pluie',11,ROUGE)+T(255,156,'frottement sur le disque',11)+T(255,173,'+ efficace sous la pluie',11,VERT)+T(255,189,'− plus cher, entretien',11,ROUGE)+T(255,203,'plus délicat',11,ROUGE),'À gauche deux patins rouges serrent la jante au bord de la roue ; à droite une pièce rouge serre un disque au centre de la roue');
  const vie=svg(262,fond(262)+bloc(170,8,150,42,'#EBD9C0',BRUN,['extraction','matières premières'],12.5)+bloc(271,80,120,36,'#DDEBF7',BLEU,['fabrication'],12.5)+bloc(262,162,110,36,'#DDEBF7',BLEU,['transport'],12.5)+bloc(78,162,110,36,'#DDEBF7',BLEU,['utilisation'],12.5)+bloc(69,80,120,36,'#F7D9D3',ROUGE,['fin de vie'],12.5)
    +fleche(248,34,276,76,N,-8,2.5)+fleche(268,120,264,158,N,0,2.5)+fleche(203,180,137,180,N,0,2.5)+fleche(74,158,70,120,N,0,2.5)+fleche(133,98,207,98,VERT,0,3)+T(170,90,'recyclage',11.5,VERT)
    +L('M14 118V226H92',VERT,2.5)+fleche(92,226,92,202,VERT,0,2.5)+T(102,222,'réemploi',11.5,VERT,'start')+fleche(44,78,44,52,ROUGE,0,2.5)+T(44,46,'déchet',11.5,ROUGE)+T(170,254,'chaque étape a un impact sur l’environnement',11,GRIS),'Cycle de vie : extraction, fabrication, transport, utilisation, fin de vie, puis recyclage vers la fabrication, réemploi vers l’utilisation ou déchet');

  // ── Interactions ──
  const inter=svg(280,fond(280)+E(170,138,46,64,'#FFF3C9',`stroke="${N}" stroke-width="2"`)+r(167,100,5,84,'#6B6F7A',S)+p('M150 96L188 84L190 90L152 102Z','#3F5F9A',S)+p('M172 110H192L196 117H172Z','#F2CF57',S)+T(170,218,'lampadaire',11.5)+T(170,231,'solaire',11.5)
    +bloc(56,12,96,32,'#fff',BLEU,['Soleil'],12.5)+bloc(282,12,104,32,'#fff',BLEU,['vent et pluie'],12)+bloc(54,136,92,32,'#fff',BLEU,['passants'],12.5)+bloc(287,136,94,42,'#fff',BLEU,['agents','d’entretien'],12)+bloc(284,228,84,32,'#fff',BLEU,['sol'],12.5)
    +fleche(84,48,132,98,ROUGE,0,2.5)+T(54,70,'fournit',11,ROUGE)+T(54,84,'l’énergie',11,ROUGE)+fleche(254,48,208,98,ROUGE,0,2.5)+T(278,70,'il doit leur',11,ROUGE)+T(278,84,'résister',11,ROUGE)+fleche(122,152,104,152,ROUGE,0,2.5)+T(56,188,'ont besoin',11,ROUGE)+T(56,202,'de lumière',11,ROUGE)+fleche(238,156,218,152,ROUGE,0,2.5)+T(292,196,'le réparent',11,ROUGE)+fleche(204,184,240,234,ROUGE,0,2.5)+T(198,262,'y est fixé',11,ROUGE),'Le lampadaire solaire au centre, entouré de cinq interacteurs : Soleil, vent et pluie, passants, agents d’entretien, sol');
  const trot=svg(200,fond(200)+L('M30 182H310',GRIS,1.5)+O(90,166,16,'#3A3A48',S)+O(90,166,8,'#C9CDD6',S)+O(250,166,16,'#3A3A48',S)+O(250,166,8,'#C9CDD6',S)+L('M250 166L232 62L228 40',BLEU,7)+L('M232 62L229 46','#C9CDD6',3.5)+L('M210 40H248',N,8,'stroke-linecap="round"')+p('M100 148H226L240 136L246 148L234 160H104Z',BLEU,S)+L('M108 146H220',N,4,'stroke-dasharray="4 3"')
    +fleche(206,62,206,40,ROUGE,0,2.5)+fleche(206,58,206,82,ROUGE,0,2.5)+num(1,186,60)+num(2,164,126)+num(3,58,148),'Trottinette : guidon réglable, plateau antidérapant, roues que l’on peut changer');

  // ── Choisir ──
  const etiquette=svg(190,fond(190)+T(78,16,'étiquette énergie',12,BLEU)+['#1E7D3C','#4E9E38','#9CBF2E','#F2D22E','#F0A42A','#DE6A28','#C5302B'].map((c,i)=>p(`M14 ${24+i*19}H${50+i*12}L${58+i*12} ${32+i*19}L${50+i*12} ${40+i*19}H14Z`,c,S)+T(26,36.5+i*19,'ABCDEFG'[i],12,i>1&&i<5?N:'#fff')).join('')+T(104,36,'économe',11,VERT)+T(78,178,'G : gourmand',11,ROUGE)
    +L('M170 10V182','#C5CBDA',1)+T(256,16,'indice de réparabilité',12,BLEU)+T(256,64,'8/10',24,VERT)+Array.from({length:10},(_,i)=>r(186+i*14,80,12,18,i<8?'#4E9E38':'#fff',S)).join('')+T(186,116,'0',11,N,'start')+T(326,116,'10',11,N,'end')+T(256,142,'note haute :',11.5)+T(256,157,'réparation plus facile',11.5),'Étiquette énergie de A, économe, à G, gourmand, et indice de réparabilité de 8 sur 10');
  const lb=(x,y,v,k,ok,s)=>r(x,y,v*k,20,ok?'#8CB87A':'#E39A90',S)+T(x+8,y+14.5,s,11.5,N,'start');
  const choix=svg(206,fond(206)+T(12,18,'masse : moins de 2 kg',12,BLEU,'start')+T(14,42,'A',13,N,'start')+lb(34,28,1.6,110,1,'1,6 kg ✓')+T(14,66,'B',13,N,'start')+lb(34,52,1.8,110,1,'1,8 kg ✓')+L('M254 24V78',ROUGE,2.2,TR)+T(262,55,'limite : 2 kg',11,ROUGE,'start')
    +T(12,102,'autonomie : au moins 8 h',12,BLEU,'start')+T(14,126,'A',13,N,'start')+lb(34,112,7,24,0,'7 h ✗')+T(14,150,'B',13,N,'start')+lb(34,136,9,24,1,'9 h ✓')+L('M226 108V162',ROUGE,2.2,TR)+T(258,127,'minimum : 8 h',11,ROUGE,'start')+r(12,174,316,24,'#E3EFE1','rx="6"')+T(170,190,'On choisit B : il respecte les deux exigences.',12,VERT),'Modèle A : 1,6 kilogramme et 7 heures. Modèle B : 1,8 kilogramme et 9 heures. Seul B respecte les deux exigences');
  const robot=(x,y)=>boite(x-16,y-26,32,18,'#8FB3DA',N)+O(x-9,y-5,5,N)+O(x+9,y-5,5,N)+O(x+8,y-18,2.5,'#fff');
  const perf=svg(186,fond(186)+L('M20 66H320',N,2)+L('M40 32V72M300 32V72',ROUGE,2.5)+robot(58,66)+fleche(82,48,140,48,BLEU,0,3)+T(40,26,'départ',11,ROUGE)+T(300,26,'arrivée',11,ROUGE)+cote(40,300,92,'10 m')
    +[['essai 1','19 s'],['essai 2','21 s'],['essai 3','20 s']].map(([a,b],i)=>r(8+i*58,108,54,40,'#fff','stroke="#C5CBDA" rx="6"')+T(35+i*58,123,a,10.5,GRIS)+T(35+i*58,140,b,13)).join('')+fleche(184,128,206,128,N,0,2.5)+T(270,123,'moyenne :',11.5)+T(270,140,'60 ÷ 3 = 20 s',12.5,BLEU)+T(170,174,'vitesse = 10 m ÷ 20 s = 0,5 m/s',13,ROUGE),'Un robot parcourt 10 mètres en 19, 21 puis 20 secondes : moyenne 20 secondes, vitesse 0,5 mètre par seconde');

  // ── Matériaux ──
  const efforts=svg(176,r(0,0,166,176,'#F3F6FB')+r(170,0,170,176,'#F6F3EA')+T(83,18,'FLEXION',13,BLEU)+T(255,18,'TORSION',13,BRUN)+r(20,92,14,40,'#8A8F99',S)+r(132,92,14,40,'#8A8F99',S)+L('M14 88H152',GRIS,1.3,TR)+L('M14 88Q83 122 152 88','#7A4300',10)+L('M14 88Q83 122 152 88','#D2A06A',7)+fleche(83,46,83,98,ROUGE,0,4)+T(83,40,'charge',11,ROUGE)
    +r(206,68,98,22,'#C9CDD6',S)+[0,1,2,3,4].map(i=>L(`M${214+i*18} 90Q${222+i*18} 79 ${230+i*18} 68`,BRUN,1.8)).join('')+E(206,79,7,11,'#A9AEB8',S)+E(304,79,7,11,'#A9AEB8',S)+fleche(196,104,196,54,ROUGE,-12,3)+fleche(314,54,314,104,ROUGE,-12,3)
    +T(83,152,'on plie la pièce',11.5)+T(83,167,'étagère chargée',10.5,GRIS)+T(255,152,'on tord la pièce',11.5)+T(255,167,'tournevis',10.5,GRIS),'Flexion : une étagère posée sur deux supports plie sous une charge. Torsion : les deux bouts d’une tige tournent en sens contraire');
  const cass=svg(208,r(0,0,166,208,'#FBF3EA')+r(170,0,170,208,'#F3F6FB')+T(83,18,'casserole',12.5,BRUN)+T(255,18,'câble électrique',12.5,BLEU)+p('M14 62H94V100Q94 110 84 110H24Q14 110 14 100Z','#C9CDD6',S)+r(94,66,58,11,'#7A5230','stroke="#4A4036" stroke-width="1.5" rx="4"')+[34,54,74].map(x=>fleche(x,134,x,114,ROUGE,0,2.5)).join('')+T(54,92,'inox',12)+T(124,60,'bois',12,BRUN)+T(124,96,'isolant',11,VERT)+T(54,148,'chaleur',11,ROUGE)+T(83,170,'l’inox conduit la chaleur,',11)+T(83,184,'le manche l’arrête :',11)+T(83,198,'pas de brûlure',11,VERT)
    +r(182,60,96,44,'#D9604F',S)+E(182,82,10,22,'#D9604F',S)+E(278,82,10,22,'#B84A3C',S)+r(278,71,38,22,'#E08A3C',S)+E(278,82,5,11,'#E08A3C')+E(316,82,5,11,'#F2B27A',S)+fleche(284,82,310,82,'#fff',0,2.5)+T(228,87,'plastique',12,'#fff')+T(300,58,'cuivre',12,BRUN)+T(255,128,'cuivre : conducteur,',11)+T(255,142,'le courant passe',11,BRUN)+T(255,170,'plastique : isolant,',11)+T(255,184,'il protège des chocs',11,VERT)+T(255,198,'électriques',11,VERT),'Casserole en inox avec manche en bois isolant ; câble en cuivre conducteur entouré de plastique isolant');
  const proc=svg(178,fond(178)+L('M113 8V170M227 8V170','#C5CBDA',1)+T(56,18,'enlever',13,ROUGE)+T(170,18,'ajouter',13,VERT)+T(284,18,'déformer',13,BLEU)
    +p('M12 78H50V96H60V78H100V122H12Z','#D2A06A',S)+p('M46 32H64V72L55 92L46 72Z','#A9AEB8',S)+L('M47 44l16 6M47 54l16 6M47 64l16 6',N,1.3)+fleche(78,44,78,66,ROUGE,0,2.5)+[[38,70],[30,64],[70,72]].map(([a,b])=>O(a,b,2,'#D2A06A',S)).join('')
    +r(128,118,84,5,'#6B6F7A')+[0,1,2,3,4,5].map(i=>r(142+i*2,110-i*8,56-i*4,8,i%2?'#8CB87A':'#A9CC98',S)).join('')+p('M160 34H180V52L173 62H167L160 52Z','#A9AEB8',S)+O(170,66,2.5,VERT)
    +r(240,108,36,8,'#8FB3DA',S)+p('M276 108L302 70L309 75L284 116H276Z','#8FB3DA',S)+L('M284 112H326',BLEU,1.5,TR)+fleche(322,104,314,72,ROUGE,-8,2.5)+[268,278].map(x=>fleche(x,136,x,120,'#D2691E',0,2)).join('')
    +T(56,144,'percer, scier,',11)+T(56,158,'découper au laser',11)+T(170,144,'imprimer en 3D,',11)+T(170,158,'couche par couche',11)+T(284,152,'plier à chaud,',11)+T(284,166,'thermoformer',11),'Percer enlève de la matière, l’impression 3D en ajoute couche par couche, le pliage à chaud déforme');

  // ── Chaînes ──
  const fo=(x,y,w,a,l,f,c)=>boite(x,y,w,62,f,c)+T(x+w/2,y+17,a,w<90?10:11,c)+l.map((s,i)=>T(x+w/2,y+(l.length>1?37:44)+i*14,s,10.5)).join('');
  const portail=svg(252,r(0,0,340,104,'#EAF2FA')+r(0,120,340,132,'#FBF1EA')+T(8,16,'CHAÎNE D’INFORMATION',12,BLEU,'start')+fo(6,28,96,'ACQUÉRIR',['télécommande,','détecteurs'],'#fff',BLEU)+fo(122,28,96,'TRAITER',['carte','électronique'],'#fff',BLEU)+fo(238,28,96,'COMMUNIQUER',['feu','clignotant'],'#fff',BLEU)+fleche(104,59,120,59,BLEU,0,2.5)+fleche(220,59,236,59,BLEU,0,2.5)
    +T(332,136,'CHAÎNE D’ÉNERGIE',12,BRUN,'end')+fo(3,146,76,'ALIMENTER',['secteur','230 V'],'#fff',BRUN)+fo(89,146,76,'DISTRIBUER',['carte de','puissance'],'#fff',BRUN)+fo(175,146,76,'CONVERTIR',['moteur'],'#fff',BRUN)+fo(259,146,79,'TRANSMETTRE',['bras','articulé'],'#fff',BRUN)+[[80,88],[166,174],[252,258]].map(([a,b])=>L(`M${a} 177H${b-3}`,ROUGE,3)+p(`M${b} 177l-6 -5v10Z`,ROUGE)).join('')
    +fleche(150,92,130,143,VIOLET,0,3)+T(134,115,'ordres',11.5,VIOLET,'end')+fleche(298,210,298,228,ROUGE,0,2.5)+T(288,244,'le portail s’ouvre',12,ROUGE)+T(8,230,'flèches rouges : énergie',11,ROUGE,'start')+T(8,244,'flèches bleues : information',11,BLEU,'start'),'Portail automatique. Chaîne d’information : acquérir, traiter, communiquer. Chaîne d’énergie : alimenter, distribuer, convertir, transmettre. La carte envoie des ordres à la fonction distribuer');
  const engr=(x,y,n,q,f,a0=0)=>{let d='';const s=2*Math.PI/n;for(let i=0;i<n;i++)[[-.3,q-4],[-.16,q+4],[.16,q+4],[.3,q-4]].forEach(([k,R])=>{const a=a0+(i+k)*s;d+=`${d?'L':'M'}${(x+R*Math.cos(a)).toFixed(1)} ${(y+R*Math.sin(a)).toFixed(1)}`;});return p(d+'Z',f,S)+O(x,y,4,N);};
  const tr=svg(214,r(0,0,166,214,'#F3F6FB')+r(170,0,170,214,'#F6F3EA')+T(83,18,'engrenage',13,BLEU)+T(255,18,'poulies et courroie',13,BRUN)+engr(36,92,10,21,'#F0A742',0)+engr(99,92,20,42,'#8FB3DA',Math.PI/20)+fleche(20,60,52,60,ROUGE,-6,3)+fleche(130,48,76,42,ROUGE,10,3)+T(36,128,'10 dents',11)+T(99,76,'20 dents',11)
    +O(204,92,17,'#F0A742',S)+O(290,92,34,'#8FB3DA',S)+O(204,92,4,N)+O(290,92,4,N)+L('M200.6 75.3L283.3 58.7M200.6 108.7L283.3 125.3',N,4)+L('M200.6 75.3A17 17 0 0 0 200.6 108.7M283.3 58.7A34 34 0 1 1 283.3 125.3',N,4)+fleche(184,62,214,56,ROUGE,-6,3)+fleche(278,80,304,82,ROUGE,-9,3)
    +T(83,156,'sens inverse',13,ROUGE)+T(255,156,'même sens',13,ROUGE)+T(170,180,'la petite roue entraîne la grande :',11.5)+T(170,196,'la grande tourne moins vite, avec plus de force',11.5),'Deux roues dentées en contact tournent en sens inverse ; deux poulies reliées par une courroie tournent dans le même sens');

  // ── Données ──
  const bits=[0,1,0,0,0,0,0,1];
  const octet=svg(224,fond(224)+bits.map((b,i)=>r(34+i*34,28,32,32,b?'#2C5F93':'#fff',S)+T(50+i*34,50,b,17,b?'#fff':N)).join('')+fleche(68,16,50,26,ROUGE,0,2)+T(74,17,'1 bit : 0 ou 1',11.5,ROUGE,'start')+L('M34 66V72H304V66',N,1.8)+T(169,88,'8 bits = 1 octet (o) : une lettre',12)
    +[['ko','page de texte'],['Mo','photo'],['Go','film'],['To','disque dur']].map(([u,x],i)=>{const X=3+i*85;return boite(X+2,110,74,66,['#EAF2FA','#CFE0F2','#A9C6E6','#7FA8D6'][i],BLEU)+T(X+39,140,'1 '+u,16)+T(X+39,162,x,10.5)+(i<3?fleche(X+76,194,X+94,194,ROUGE,0,2.2)+T(X+81,212,'× 1 000',11,ROUGE):'');}).join(''),'Huit cases valant 0 ou 1 forment un octet. Kilooctet, mégaoctet, gigaoctet, téraoctet : chaque unité vaut 1 000 fois la précédente');
  const dos=(x,y,s)=>p(`M${x} ${y-10}H${x+9}L${x+12} ${y-7}H${x+24}V${y+8}H${x}Z`,'#F2CF57',S)+T(x+32,y+4,s,12,N,'start');
  const fich=(x,y,s,c='#fff')=>p(`M${x} ${y-11}H${x+12}L${x+18} ${y-5}V${y+10}H${x}Z`,c,S)+T(x+26,y+4,s,11.5,N,'start');
  const arbo=svg(206,fond(206)+L('M28 30V58H46M66 68V94H84M104 104V130H122M104 130V160H122M28 58V186H46','#6B6F7A',1.8)+dos(16,22,'Technologie')+dos(50,58,'5e')+dos(88,94,'Projet lampe')+fich(126,130,'lampe_plan_v2.odt','#CFE0F2')+fich(126,160,'lampe_photo_v1.jpg')+dos(50,186,'4e')+T(330,22,'général',11.5,ROUGE,'end')+fleche(310,30,310,100,ROUGE,0,2.5)+T(330,114,'précis',11.5,ROUGE,'end'),'Arborescence : dossier Technologie, sous-dossier 5e, sous-dossier Projet lampe, puis les fichiers');
  const tabD=svg(170,fond(170)+[['Nom','Masse (kg)','Électrique'],['Vélo de ville','15','faux'],['Vélo à assistance','24','vrai']].map((l,i)=>l.map((s,j)=>r([20,150,238][j],[36,64,92][i],[130,88,88][j],28,i?(i===1?'#FFF3C9':'#fff'):'#CFE0F2',S)+T([85,194,282][j],[54,82,110][i],s,11.5)).join('')).join('')
    +num(1,194,18)+num(2,10,78)+T(85,140,'mot',12,VIOLET)+T(194,140,'nombre',12,VIOLET)+T(282,140,'booléen',12,VIOLET)+num(3,170,158)+[85,194,282].map(x=>L(`M${x} 122v7`,VIOLET,1.5)).join(''),'Tableau de données : les colonnes sont les descripteurs nom, masse, électrique ; chaque ligne décrit un vélo');

  // ── Réseau ──
  const ordi=(x,y,f='#8FB3DA')=>r(x-11,y-9,22,15,f,S)+L(`M${x} ${y+6}v4M${x-7} ${y+10}h14`,N,2);
  const sw=(x,y)=>r(x-16,y-8,32,16,'#F0A742',S)+[-9,-3,3,9].map(a=>r(x+a-1.8,y-2,3.6,5,N)).join('');
  const six=Array.from({length:6},(_,i)=>{const a=-Math.PI/2+i*Math.PI/3;return [+(39*Math.cos(a)).toFixed(1),+(40*Math.sin(a)).toFixed(1)];});
  const topo=svg(186,fond(186)+L('M113 8V178M227 8V178','#C5CBDA',1)+T(56,18,'étoile',13,BLEU)+T(170,18,'anneau',13,BLEU)+T(284,18,'bus',13,BLEU)
    +six.map(([a,b])=>L(`M56 82L${56+a} ${82+b}`,N,2)).join('')+sw(56,82)+six.map(([a,b])=>ordi(56+a,82+b)).join('')+p('M'+six.map(([a,b])=>`${170+a} ${82+b}`).join('L')+'Z','none',`stroke="${N}" stroke-width="2"`)+six.map(([a,b])=>ordi(170+a,82+b)).join('')
    +L('M236 82H332',N,4)+[252,284,316].map(x=>L(`M${x} 52V112`,N,2)+ordi(x,46)+ordi(x,116)).join('')+T(56,154,'tous reliés au',11)+T(56,168,'commutateur',11,BRUN)+T(170,154,'chacun relié à',11)+T(170,168,'deux voisins',11)+T(284,154,'tous reliés au',11)+T(284,168,'même câble',11),'Trois topologies avec six ordinateurs : étoile autour d’un commutateur, anneau en boucle, bus sur un même câble');
  const local=svg(246,r(4,4,234,238,'#EEF5EE','stroke="#2F6B34" stroke-width="2" stroke-dasharray="6 4" rx="10"')+T(14,230,'réseau local',12.5,VERT,'start')+L('M52 62L120 118M120 62V118M188 62L120 118M120 130V192M130 124H196',N,2.5)+ordi(52,54)+ordi(188,54)+r(104,44,32,18,'#E4E6EA',S)+r(109,36,22,8,'#fff',S)+r(110,58,20,9,'#fff',S)+T(52,38,'ordinateur',10.5)+T(188,38,'ordinateur',10.5)+sw(120,124)+T(96,128,'commutateur',10.5,BRUN,'end')
    +r(107,180,26,38,'#8A8F99',S)+[188,197,206].map(y=>L(`M111 ${y}h13`,'#fff',2)+O(129,y,1.5,'#8CF09A')).join('')+T(120,234,'serveur',11)+r(196,112,38,24,'#B7A3DD',S)+L('M204 112V98M226 112V98',N,2.5)+O(206,124,2,'#8CF09A')+O(214,124,2,'#8CF09A')+T(215,150,'routeur',11,VIOLET)+T(120,26,'imprimante',10.5)
    +[10,17,24].map(q=>L(`M${215-q*.75} ${158+q*.6}A${q} ${q} 0 0 0 ${215+q*.75} ${158+q*.6}`,BLEU,2)).join('')+r(204,188,22,30,'#8FB3DA','stroke="#4A4036" stroke-width="2" rx="3"')+T(215,233,'tablette',11)+T(172,182,'Wi-Fi',11,BLEU)
    +L('M236 124H262',N,2.5)+p('M262 138Q246 130 260 116Q262 98 282 102Q300 88 314 106Q334 108 330 126Q332 142 314 140H268Q262 140 262 138Z','#DDEBF7',S)+T(295,126,'Internet',12,BLEU)+T(292,162,'le réseau',10.5,GRIS)+T(292,175,'mondial',10.5,GRIS),'Réseau local : deux ordinateurs, une imprimante et un serveur reliés par câble au commutateur, lui-même relié au routeur ; une tablette en Wi-Fi ; le routeur relie le réseau local à Internet');

  // ── Programmation ──
  const organi=svg(300,fond(300)+r(110,8,120,28,'#E3EFE1',`stroke="${VERT}" stroke-width="2" rx="14"`)+T(170,27,'début',12.5)+fleche(170,38,170,52,N,0,2.2)+bloc(170,54,150,30,'#DDEBF7',BLEU,['mettre « seuil » à 50'],12)+fleche(170,86,170,116,N,0,2.2)+p('M170 118L252 160L170 202L88 160Z','#FFF3C9',`stroke="${BRUN}" stroke-width="2"`)+T(170,156,'lumière',12.5)+T(170,172,'&lt; seuil ?',12.5)
    +L('M88 160H58',N,2.2)+fleche(58,159,58,222,N,0,2.2)+L('M252 160H282',N,2.2)+fleche(282,159,282,222,N,0,2.2)+T(72,152,'oui',12.5,VERT)+T(268,152,'non',12.5,ROUGE)+bloc(64,224,110,32,'#DDEBF7',BLEU,['allumer la DEL'],12)+bloc(266,224,110,32,'#DDEBF7',BLEU,['éteindre la DEL'],12)
    +L('M64 258V276H330V102H190M266 258V276',N,2.2)+fleche(200,102,172,102,N,0,2.2)+T(170,292,'on recommence indéfiniment',11.5,GRIS),'Organigramme de la veilleuse : début, mettre seuil à 50, test lumière inférieure au seuil, oui allumer la DEL, non éteindre la DEL, puis retour au test');
  const B=(x,y,w,c,s)=>r(x,y,w,26,c,'rx="4" stroke="#33333B" stroke-width="1"')+T(x+10,y+17.5,s,11.5,'#fff','start');
  const blocs=svg(212,fond(212)+p('M14 20Q40 2 74 12H212V36H14Z','#9A6A00','stroke="#33333B" stroke-width="1"')+T(24,30,'quand la carte démarre',11.5,'#fff','start')+B(14,37,198,'#A34A1E','mettre « seuil » à 50')+r(14,64,198,130,'#1F6F7A','rx="4" stroke="#33333B" stroke-width="1"')+T(24,81,'répéter indéfiniment',11.5,'#fff','start')+r(28,90,184,92,'#3E5A9E','stroke="#33333B" stroke-width="1"')+T(38,107,'si lumière &lt; seuil alors',11.5,'#fff','start')+B(42,114,170,'#6B3F8F','allumer la DEL')+T(38,153,'sinon',11.5,'#fff','start')+B(42,156,170,'#6B3F8F','éteindre la DEL')
    +[[24,'événement'],[50,'variable'],[78,'boucle'],[104,'condition'],[127,'action'],[169,'action']].map(([y,s],i)=>fleche(248,y,216,y,ROUGE,0,2)+T(253,y+4,s,12,ROUGE,'start')).join(''),'Programme par blocs de la veilleuse avec ses éléments : événement, variable, boucle, condition, actions');
  const ax=v=>30+v*2.8;
  const seuilL=(y,s,ok)=>r(ax(0),y,ax(s)-ax(0),18,'#F2CF57',S)+(s<100?r(ax(s),y,ax(100)-ax(s),18,'#E4E6EA',S):'')+L(`M${ax(s)} ${y-8}V${y+26}`,ROUGE,3)+T(ax(s)-(s===100?6:0),y-12,'seuil '+s,12,ROUGE,s===100?'end':'middle')+L(`M${ax(70)} ${y-4}V${y+24}`,BLEU,3)+T(ax(70)-4,y+37,'pièce : 70',11.5,BLEU)+T(ax(0),y+37,'0',11)+T(ax(100),y+37,'100',11)+T(ax(0),y+56,ok?'70 &lt; 100 : vrai, la DEL est allumée':'70 &lt; 50 : faux, la DEL est éteinte',12.5,ok?VERT:N,'start')+O(312,y+52,8,ok?'#FFE27A':'#fff',S);
  const seuil=svg(204,fond(204)+seuilL(30,50,0)+L('M10 98H330','#C5CBDA',1)+seuilL(128,100,1),'Avec un seuil de 50, la pièce à 70 laisse la DEL éteinte. Avec un seuil de 100, la DEL s’allume');

  // ── Panne ──
  const patin=(x,h)=>r(x-34,58,68,14,'#8A8F99',S)+r(x-5,40,10,18,'#6B6F7A',S)+r(x-30,72,60,h,'#33333B',S);
  const pannes=svg(206,fond(206)+L('M113 8V198M227 8V198','#C5CBDA',1)+T(56,18,'patin neuf',11.5,VERT)+patin(56,26)+G(0,76,1,patin(56,5))+T(56,112,'patin usé',11.5,ROUGE)+T(56,180,'le vélo ne',11)+T(56,194,'freine plus',11)
    +T(170,18,'contact sale',11.5,ROUGE)+r(146,62,48,76,'#8FB3DA',S)+r(160,54,20,8,'#C9CDD6',S)+T(170,86,'+',18)+T(170,130,'−',18)+p('M152 50Q156 38 168 42Q178 34 186 44Q194 50 184 55Q168 60 154 55Z','#8CC7A6','stroke="#2F6B34" stroke-width="1.5"')+L('M140 44V32H200V44',N,2.5)+T(170,180,'la lampe est',11)+T(170,194,'éteinte',11)
    +T(284,18,'fil sorti',11.5,ROUGE)+r(246,62,46,34,'#C9CDD6',S)+T(269,84,'M',16)+L('M292 79H302',N,4)+O(308,79,18,'#33333B',S)+O(308,79,7,'#C9CDD6',S)+L('M258 96V136',ROUGE,2.5)+L('M280 96V106',BLEU,2.5)+L('M288 118Q296 124 280 136',BLEU,2.5)+O(280,106,2.5,BLEU)+O(288,118,2.5,BLEU)+r(244,136,60,18,'#4E8A5C',S)+T(274,149,'carte',11,'#fff')+T(284,180,'le robot',11)+T(284,194,'tourne en rond',11),'Trois pannes : patin de frein usé comparé à un patin neuf, contact de pile couvert de dépôt, fil du moteur débranché');
  const pl2=(x,y)=>r(x-50,y,76,14,'#D2A06A',S)+r(x-26,y+14,76,14,'#A9C6E6',S);
  const assem=svg(218,r(0,0,166,218,'#EEF5EE')+r(170,0,170,218,'#FBF1EA')+T(83,18,'DÉMONTABLE',13,VERT)+T(255,18,'FIXE',13,ROUGE)
    +pl2(83,78)+r(79,60,8,64,'#8A8F99',S)+[66,112,118].map(y=>L(`M79 ${y}l8 3`,N,1)).join('')+p('M70 78V70Q72 64 76 64H90Q94 64 96 70V78Z','#B8BCC4',S)+r(70,106,26,11,'#B8BCC4',S)+L('M79 106v11M88 106v11',N,1)+T(126,70,'vis',11.5,N,'start')+T(108,122,'écrou',11.5,N,'start')+fleche(50,58,66,42,VERT,-6,2.5)+T(83,152,'on peut dévisser',12)+T(83,168,'et remplacer',12)+T(83,184,'une pièce',12)
    +pl2(222,58)+r(196,70,52,4,'#F2CF57','stroke="#7A4300"')+T(292,56,'colle',11.5,BRUN)+L('M290 60L244 71',BRUN,1.3)+pl2(256,108)+r(251,104,10,36,'#8A8F99')+p('M244 108Q256 94 268 108ZM244 136Q256 150 268 136Z','#8A8F99',S)+T(296,104,'rivet',11.5)+T(255,168,'impossible à séparer',12)+T(255,184,'sans abîmer',12)+T(170,210,'vissé : plus facile à réparer que collé',12),'Assemblage démontable par vis et écrou ; assemblage fixe par colle ou rivet');

  // ── Représentation ──
  const piece3=(x,y)=>{const P=(...l)=>'M'+l.map(([a,b])=>`${x+a} ${y+b}`).join('L')+'Z',v=([a,b])=>[a-20,b-20],A=[0,0],BB=[84,0],C=[84,-56],D=[56,-56],F=[56,-28],H=[0,-28];return p(P(A,H,v(H),v(A)),'#8CB87A',S)+p(P(H,F,v(F),v(H)),'#F7DD8A',S)+p(P(F,D,v(D),v(F)),'#8CB87A',S)+p(P(D,C,v(C),v(D)),'#F7DD8A',S)+p(P(A,BB,C,D,F,H),'#8FB3DA',S);};
  const vues=svg(290,fond(290)+piece3(34,104)+T(66,126,'perspective',12)+L('M170 10V134H10','#C5CBDA',1)
    +p('M186 104H270V48H242V76H186Z','#8FB3DA',S)+T(228,38,'vue de face',11.5,BLEU)+p('M280 104H336V48H280Z','#8CB87A',S)+L('M280 76H336',N,1.5)+T(305,22,'vue de',11.5,VERT)+T(305,36,'gauche',11.5,VERT)
    +r(186,160,84,56,'#F7DD8A',S)+L('M242 160V216',N,1.5)+T(228,234,'vue de dessus',11.5,BRUN)+L('M186 108V156M242 108V156M270 108V156M274 48H278M274 76H278M274 104H278',GRIS,1,'stroke-dasharray="3 3"')
    +r(14,160,14,14,'#8FB3DA',S)+T(34,171,'face',11.5,N,'start')+r(14,184,14,14,'#F7DD8A',S)+T(34,195,'dessus',11.5,N,'start')+r(14,208,14,14,'#8CB87A',S)+T(34,219,'côté gauche',11.5,N,'start')+T(170,260,'La vue de dessus se place sous la vue de face,',11.5)+T(170,276,'la vue de gauche à sa droite.',11.5),'Pièce en escalier en perspective, puis ses trois vues alignées : face, gauche placée à droite, dessus placée en dessous');
  const ext=svg(164,fond(164)+T(54,18,'esquisse 2D',12,BLEU)+r(22,62,64,44,'#DDEBF7',`stroke="${BLEU}" stroke-width="2"`)+fleche(96,84,118,84,N,0,2.5)+T(172,18,'extrusion',12,ROUGE)
    +p('M130 62L150 42H214L194 62Z','#CFE0F2',S)+p('M194 62L214 42V86L194 106Z','#7FA8D6',S)+r(130,62,64,44,'#A9C6E6',S)+fleche(198,38,216,20,ROUGE,0,3)+fleche(218,84,236,84,N,0,2.5)+T(286,18,'perçage',12,VERT)
    +p('M244 62L264 42H328L308 62Z','#CFE0F2',S)+p('M308 62L328 42V86L308 106Z','#7FA8D6',S)+r(244,62,64,44,'#A9C6E6',S)+O(276,84,12,'#33485F',S)
    +T(54,130,'on dessine',11)+T(54,144,'la forme',11)+T(170,130,'on tire la forme :',11)+T(170,144,'elle a un volume',11)+T(284,130,'on enlève',11)+T(284,144,'de la matière',11),'D’une esquisse rectangulaire en 2D à un volume par extrusion, puis un trou par perçage');
  const ech=svg(208,fond(208)+T(70,18,'sur le dessin',12,BLEU)+T(246,18,'en réalité',12,BRUN)+r(40,58,60,20,'#DDEBF7',S)+cote(40,100,50,'30 mm')+r(186,48,120,40,'#EBD9C0',S)+cote(186,306,42,'60 mm')+fleche(112,68,174,68,N,0,2.5)+T(143,61,'× 2',13,VERT)+T(170,108,'échelle 1:2, dessin 2 fois plus petit',12)+L('M10 118H330','#C5CBDA',1)
    +r(20,146,120,40,'#DDEBF7',S)+cote(20,140,140,'60 mm')+r(216,156,60,20,'#EBD9C0',S)+cote(216,276,148,'30 mm')+fleche(148,166,206,166,N,0,2.5)+T(176,159,'÷ 2',13,VERT)+T(170,203,'échelle 2:1, dessin 2 fois plus grand',12),'À l’échelle 1:2, 30 millimètres sur le dessin font 60 millimètres en réalité ; à l’échelle 2:1, 60 millimètres sur le dessin font 30 millimètres en réalité');

  // ── Projet ──
  const PE=[['Identifier le besoin','et les exigences'],['Chercher des idées','croquis, remue-méninges'],['Choisir une solution'],['Fabriquer un prototype']];
  const dem=svg(300,fond(300)+PE.map((l,i)=>bloc(160,8+i*52,176,36,'#DDEBF7',BLEU,l,12)+num(i+1,58,26+i*52)+fleche(160,46+i*52,160,58+i*52,N,0,2.2)).join('')+p('M160 217L262 247L160 277L58 247Z','#FFF3C9',`stroke="${BRUN}" stroke-width="2"`)+T(160,244,'Tester : exigence',11.5)+T(160,258,'respectée ?',11.5)+num(5,44,226)
    +L('M262 247H318V182H262',ROUGE,2.5)+fleche(268,182,250,182,ROUGE,0,2.5)+T(280,240,'non',12.5,ROUGE)+T(284,170,'améliorer',11.5,ROUGE)+fleche(160,277,160,290,VERT,0,2.2)+T(174,292,'oui : solution validée',12,VERT,'start'),'Démarche de projet : besoin, idées, choix, prototype, test ; si l’exigence n’est pas respectée, on améliore le prototype et on teste à nouveau');
  const gantt=svg(168,fond(168)+[1,2,3,4].map(i=>T(126+(i-1)*52+26,24,'séance '+i,11,BLEU)).join('')+['Croquis et choix','Fabrication','Test'].map((s,i)=>T(10,52+i*34,s,11.5,N,'start')).join('')+[0,1,2,3,4].map(i=>L(`M${126+i*52} 32V134`,'#C5CBDA',1)).join('')+[32,66,100,134].map(y=>L(`M8 ${y}H334`,'#C5CBDA',1)).join('')+r(126,38,52,22,'#8FB3DA',S)+r(178,72,104,22,'#F0A742',S)+r(282,106,52,22,'#8CB87A',S)
    +L('M178 49H184V72M282 83H288V106',ROUGE,2)+T(170,156,'on ne teste pas avant d’avoir fabriqué',12,ROUGE),'Planning : croquis et choix en séance 1, fabrication en séances 2 et 3, test en séance 4');
  const pl=(x,e,f,ok)=>r(x-66,66,12,76,'#8A8F99',S)+r(x+54,66,12,76,'#8A8F99',S)+L(`M${x-66} ${60-e/2}H${x+66}`,GRIS,1.3,TR)+L(`M${x-66} 60Q${x} ${60+f*6} ${x+66} 60`,'#7A4300',e+3)+L(`M${x-66} 60Q${x} ${60+f*6} ${x+66} 60`,'#D2A06A',e)+L(`M${x-52} 75H${x+52}`,ROUGE,1.8,TR)+r(x-15,60+f*3-e/2-24,30,23,'#5F6470',S)+T(x,60+f*3-e/2-8,'2 kg',11,'#fff');
  const fleches=svg(222,r(0,0,166,222,'#FBF1EA')+r(170,0,170,222,'#EEF5EE')+T(83,18,'planche de 6 mm',12.5)+T(255,18,'planche de 10 mm',12.5)+pl(83,6,8,0)+pl(255,10,2,1)+T(83,126,'flèche : 8 mm',12.5,ROUGE)+T(255,126,'flèche : 2 mm',12.5,VERT)+T(83,160,'8 mm &gt; 5 mm',12)+T(83,178,'refusée ✗',13,ROUGE)+T(255,160,'2 mm &lt; 5 mm',12)+T(255,178,'validée ✓',13,VERT)+T(170,208,'trait rouge : limite de 5 mm',11.5,ROUGE),'Sous 2 kilogrammes, la planche de 6 millimètres plie de 8 millimètres, au-delà de la limite de 5 ; celle de 10 millimètres plie de 2 millimètres seulement');

  return {
    'besoin-fonctions':[
      {id:'techno-5e-bete-a-cornes',titre:'La « bête à cornes » du sèche-cheveux',avant:'Un objet répond à un besoin',svg:cornes},
      {id:'techno-5e-fonctions-lampe',titre:'La lampe de bureau : des fonctions aux solutions',avant:'Exemple complet : la lampe de bureau',svg:fonctions}],
    'evolution-objets':[
      {id:'techno-5e-freins',titre:'Deux principes pour freiner un vélo',avant:'Comparer deux principes techniques',svg:freins,note:'En rouge, la pièce qui frotte.'},
      {id:'techno-5e-velos',titre:'Deux siècles de vélo',avant:'Une frise chronologique : exemple du vélo',svg:velos,note:'En rouge, les pédales.'},
      {id:'techno-5e-cycle-vie',titre:'Le cycle de vie d’un objet',avant:'Le cycle de vie d\'un objet',svg:vie}],
    interactions:[
      {id:'techno-5e-interacteurs',titre:'Les interacteurs d’un lampadaire solaire',avant:'Faire la liste des interacteurs',svg:inter},
      {id:'techno-5e-trottinette',titre:'Trois choix de conception sur une trottinette',avant:'Des choix de conception à expliquer',svg:trot,legende:['Guidon réglable. Ergonomie : il s’adapte à la taille de chacun.','Plateau antidérapant. Sécurité : le pied ne glisse pas sous la pluie.','Roues que l’on peut changer. Développement durable : on répare au lieu de jeter.']}],
    choisir:[
      {id:'techno-5e-etiquettes',titre:'Lire l’étiquette énergie et l’indice de réparabilité',avant:'Où trouver les informations ?',svg:etiquette},
      {id:'techno-5e-choix-ordinateur',titre:'Comparer deux ordinateurs à des exigences',avant:'Les critères de choix',svg:choix,note:'Données fictives.'},
      {id:'techno-5e-performance',titre:'Mesurer la vitesse d’un robot',avant:'Mesurer une performance',svg:perf}],
    materiaux:[
      {id:'techno-5e-flexion-torsion',titre:'Flexion ou torsion ?',avant:'Les propriétés des matériaux',svg:efforts},
      {id:'techno-5e-procedes',titre:'Trois façons de mettre en forme',avant:'Mettre en forme un matériau',svg:proc},
      {id:'techno-5e-conducteur-isolant',titre:'Un conducteur et un isolant dans le même objet',avant:'Exercice type',svg:cass}],
    chaines:[
      {id:'techno-5e-chaines-portail',titre:'Les deux chaînes du portail automatique',avant:'Exemple : le portail automatique',svg:portail},
      {id:'techno-5e-transmissions',titre:'Sens de rotation : engrenage et courroie',avant:'Les transmissions de mouvement',svg:tr}],
    'donnees-reseaux':[
      {id:'techno-5e-octet',titre:'Du bit au téraoctet',avant:'Les unités',svg:octet},
      {id:'techno-5e-arborescence',titre:'Une arborescence bien rangée',avant:'Retrouver un fichier',svg:arbo},
      {id:'techno-5e-descripteurs',titre:'Lire un tableau de données',avant:'Décrire des objets avec des données',svg:tabD,legende:['Un descripteur : le titre d’une colonne.','Un objet : une ligne du tableau.','Le type de chaque descripteur.']}],
    'reseau-local':[
      {id:'techno-5e-reseau-local',titre:'Un réseau local relié à Internet',avant:'Les composants d\'un réseau local',svg:local,note:'Trait plein : câble. Arcs bleus : ondes Wi-Fi.'},
      {id:'techno-5e-topologies',titre:'Trois topologies de réseau',avant:'La topologie',svg:topo}],
    programmation:[
      {id:'techno-5e-organigramme',titre:'L’organigramme de la veilleuse',avant:'Les structures de base',svg:organi,note:'Ovale : début. Rectangle : action. Losange : test avec deux sorties, oui et non.'},
      {id:'techno-5e-blocs',titre:'Le programme de la veilleuse, bloc par bloc',avant:'Lire un programme existant',svg:blocs},
      {id:'techno-5e-seuil',titre:'Changer le seuil et observer',avant:'Modifier un paramètre et observer',svg:seuil,note:'Zone jaune : luminosités pour lesquelles la DEL s’allume.'}],
    panne:[
      {id:'techno-5e-pannes',titre:'Trois pannes à repérer',avant:'Repérer la pièce défectueuse',svg:pannes},
      {id:'techno-5e-assemblages',titre:'Assemblage démontable ou fixe',avant:'Les outils et les procédés',svg:assem}],
    representation:[
      {id:'techno-5e-vues',titre:'Une pièce et ses vues',avant:'Le dessin technique et les vues',svg:vues},
      {id:'techno-5e-extrusion',titre:'De l’esquisse 2D au volume',avant:'La modélisation 3D (CAO)',svg:ext},
      {id:'techno-5e-echelle',titre:'Comprendre l’échelle',avant:'Exercice type',svg:ech}],
    projet:[
      {id:'techno-5e-demarche',titre:'Les étapes du projet',avant:'Les étapes',svg:dem},
      {id:'techno-5e-planning',titre:'Le planning en barres',avant:'Suivre un planning',svg:gantt},
      {id:'techno-5e-simulation',titre:'La flèche respecte-t-elle l’exigence ?',avant:'Valider avec un test ou une simulation',svg:fleches,note:'La flèche est la distance dont la planche descend. Elle est agrandie 3 fois sur le dessin. Données fictives.'}]
  };
})();
