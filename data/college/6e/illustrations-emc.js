// Illustrations des cours d'EMC 6e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['emc-6e']=(function(){
  const {svg,r,p,num,S,arbre,maison,fleche,emoji,cases,etapes}=ILLU;

  // ── Outils du fichier ──
  const N='#2B2B3A',R='#B3261E',V='#2F6239',B='#1F4F7A',O='#7A5A08',L='#5B3E8C';
  const rose='#FBE9E4',vert='#E6F2E1',bleu='#E3EEF8',jaune='#FFF3D1',lilas='#EEEAF7',gris='#F6F5FB';
  const tx=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const lignes=(x,y,l,f=11,c=N,a)=>l.map((s,i)=>tx(x,y+i*(f+2.5),s,f,c,a)).join('');
  const lig=(d,c,e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const pil=(x,y,w,h,f,c)=>r(x,y,w,h,f,`rx="9"${c?` stroke="${c}" stroke-width="1.5"`:''}`);
  const boite=(x,y,w,l,f='#fff',c='#8B8376',ct=N,t=11)=>pil(x,y,w,l.length*(t+2.5)+11,f,c)+lignes(x+w/2,y+t+5,l,t,ct);
  const gens=(x,y,c,k=1)=>rond(x,y-28*k,5.5*k,c)+p(`M${x-8*k} ${y}V${y-13*k}Q${x-8*k} ${y-20*k} ${x} ${y-20*k}Q${x+8*k} ${y-20*k} ${x+8*k} ${y-13*k}V${y}Z`,c);
  const oui=(x,y)=>rond(x,y,9,V)+lig(`M${x-4} ${y}l3 4l5 -8`,'#fff',2.5);
  const non=(x,y)=>rond(x,y,9,R)+lig(`M${x-4} ${y-4}l8 8M${x+4} ${y-4}l-8 8`,'#fff',2.5);
  const urne=(x,y)=>r(x,y-30,38,30,'#DDEFFA','stroke="#4A4036" stroke-width="2"')+[[6,8],[16,12],[22,6]].map(([a,b])=>r(x+a,y-b-3,12,7,'#C9B27A','stroke="#7A6A3A"')).join('')+r(x-2,y-35,42,6,'#8B95A3',S)+r(x+12,y-34,14,3,'#222');
  const drapeau=(x,y,w,h)=>r(x,y,w/3,h,'#2A4B9B')+r(x+w/3,y,w/3,h,'#fff')+r(x+2*w/3,y,w/3,h,'#D2322D')+r(x,y,w,h,'none',S);
  const mairie=(x,y,w=64)=>r(x,y-34,w,34,'#F5EFDF',S)+p(`M${x-4} ${y-34}L${x+w/2} ${y-52}L${x+w+4} ${y-34}Z`,'#9A5A48',S)+r(x+w/2-6,y-16,12,16,'#6B4A2B',S)+[8,w-18].map(d=>r(x+d,y-25,10,12,'#9CCBEA',S)).join('')+lig(`M${x+w/2} ${y-51}V${y-66}`,'#4A4036',1.5)+drapeau(x+w/2,y-67,14,9);
  const college=(x,y,w=70,s='COLLÈGE')=>r(x,y-40,w,40,'#F3DFC0',S)+r(x-3,y-45,w+6,6,'#9A5A48',S)+[8,w-20].map(d=>[0,1].map(j=>r(x+d,y-22+j*11,12,7,'#9CCBEA',S)).join('')).join('')+r(x+w/2-7,y-18,14,18,'#6B4A2B',S)+r(x+3,y-37,w-6,13,'#fff',S)+tx(x+w/2,y-27,s,10);
  const texteLoi=(x,y,w=40,h=48)=>r(x,y,w,h,'#F7E9C4',S)+tx(x+w/2,y+16,'LOI',12,R)+[24,31,38].map(d=>lig(`M${x+7} ${y+d}H${x+w-7}`,'#8B7A52',2)).join('');
  const tel=(x,y,w=26,h=44,ecran='#CFE6F4')=>r(x,y,w,h,'#2B2B3A','rx="5"')+r(x+3,y+5,w-6,h-12,ecran)+rond(x+w/2,y+h-3.5,1.5,'#fff');
  const C7=['#4C7FB0','#A8761E','#2F7D3A','#8A5BA0','#C0504D','#3F8A8A','#6A6475'];

  // ═══ 1. Représenter ═══
  const foule=(x,y)=>[0,1,2].map(i=>gens(x+i*26,y-20,C7[i],.8)).join('')+[0,1,2,3].map(i=>gens(x-13+i*26,y,C7[i+3],.8)).join('');
  const demos=svg(246,pil(2,2,140,242,bleu)+pil(150,2,188,242,vert)+tx(72,20,'Démocratie directe',12,B)+tx(244,20,'Démocratie représentative',12,V)
    +foule(46,84)+tx(72,100,'les citoyens',11)+fleche(72,108,72,166,B,0,3.5)+lignes(84,132,['votent','la décision'],11,B,'start')+texteLoi(52,172)+tx(72,236,'la décision',11)
    +foule(184,84)+tx(210,100,'les citoyens',11)+fleche(210,108,210,140,V,0,3.5)+tx(222,128,'élisent',11,V,'start')+gens(198,176,N,.95)+gens(222,176,N,.95)+lignes(244,156,['des','représentants'],11,N,'start')
    +fleche(210,182,210,206,V,0,3.5)+tx(222,198,'décident',11,V,'start')+r(160,210,100,24,'#F7E9C4',S)+tx(210,226,'la décision',11)
    +lig('M314 166Q338 100 304 72','#B3261E',0)+fleche(312,142,262,74,R,-10,2.2)+lignes(300,62,['à la fin','du mandat'],10.5,R),
    'À gauche les citoyens votent la décision, à droite ils élisent des représentants qui décident');

  const bureau=svg(178,r(0,0,340,178,gris)+[0,1,2,3].map(i=>pil(3+i*84.5,6,80.5,166,[jaune,lilas,bleu,vert][i])+num(i+1,15+i*84.5,20)).join('')
    +r(14,86,60,6,'#9A6B3F',S)+lig('M20 92V112M68 92V112','#4A4036',3)+r(18,70,22,14,'#E8F0FA',S)+rond(24,76,3,B)+lig('M30 75h7M30 79h7',B,1.5)+[0,1].map(i=>r(46+i*6,74-i*3,14,10,'#fff',S)).join('')+gens(44,62,C7[0],.95)
    +r(104,40,46,72,'#8A5BA0',S)+[112,120,128,136,144].map(x=>lig(`M${x} 42V98`,'#6B4280',1.5)).join('')+r(120,98,5,14,'#4A4036')+r(130,98,5,14,'#4A4036')+r(100,36,54,6,'#4A4036')
    +urne(194,112)+r(206,56,16,11,'#C9B27A','stroke="#7A6A3A" transform="rotate(-8 214 62)"')+fleche(214,68,214,77,R,0,2)
    +r(270,56,56,56,'#fff',S)+[66,76,86,96].map((y,i)=>lig(`M275 ${y}H296`,'#8A8496',2)+lig(`M300 ${y+3}H321`,'#C9C4D4',1)+(i<2?lig(`M302 ${y+1}q4 -7 6 0t6 -1t6 0`,B,1.5):'')).join('')+lig('M306 92L322 74','#D99A2B',3.5)
    +[['Je prouve','mon identité',43],['Je choisis','seul : secret',128],['Une personne','= une voix',212],['Je signe','la liste',297]].map(([a,b,x])=>lignes(x,136,[a,b],11)).join(''),
    'Quatre étapes du vote : identité, isoloir, urne, signature');

  const delegue=svg(206,r(0,0,340,206,gris)+pil(4,26,104,128,bleu,B)+pil(232,26,104,128,jaune,O)+tx(56,18,'La classe',12.5,B)+tx(170,18,'Les 2 délégués',12.5,R)+tx(284,18,'Le conseil',12.5,O)
    +[0,1,2].map(j=>[0,1,2,3].map(i=>gens(20+i*24,66+j*36,C7[(i+j*3)%7],.72)).join('')).join('')+gens(158,104,R,1.15)+gens(182,104,R,1.15)
    +`<ellipse cx="284" cy="94" rx="27" ry="14" fill="#9A6B3F" stroke="#4A4036" stroke-width="1.5"/>`+[[262,76],[284,70],[306,76],[262,138],[284,144],[306,138]].map(([x,y])=>gens(x,y,'#4A4650',.75)).join('')
    +fleche(110,62,140,62,B,0,3)+fleche(200,62,230,62,B,0,3)+fleche(230,126,200,126,O,0,3)+fleche(140,126,110,126,O,0,3)+tx(170,54,'avis de la classe',10.5,B)+tx(170,143,'informations',10.5,O)
    +lignes(56,172,['élit ses délégués','au scrutin secret'],11)+lignes(284,172,['professeurs','et direction'],11)+lignes(170,172,['parlent au nom','du groupe'],11,R),
    'Les délégués portent l’avis de la classe au conseil de classe et rapportent les informations');

  // ═══ 2. Intérêt général ═══
  const eol=(x,y,k=1)=>p(`M${x-3*k} ${y}L${x-1.5*k} ${y-70*k}H${x+1.5*k}L${x+3*k} ${y}Z`,'#fff',S)+[-90,30,150].map(a=>{const g=a*Math.PI/180;return lig(`M${x} ${y-70*k}L${(x+32*k*Math.cos(g)).toFixed(1)} ${(y-70*k+32*k*Math.sin(g)).toFixed(1)}`,'#4A4036',5*k)+lig(`M${x} ${y-70*k}L${(x+31*k*Math.cos(g)).toFixed(1)} ${(y-70*k+31*k*Math.sin(g)).toFixed(1)}`,'#fff',2.6*k);}).join('')+rond(x,y-70*k,3*k,'#4A4036');
  const eolienne=svg(216,r(0,0,340,216,'#DDEFFA')+p('M0 132Q80 96 160 118T340 122V216H0Z','#BFD98F')+maison(32,104,28,20)+eol(112,112,1)
    +[[196,128],[222,134],[248,126],[274,134],[300,126],[234,112],[262,108],[290,108]].map(([x,y])=>maison(x,y-12,18,13,'#F3DFC0','#9A5A48')).join('')+lig('M116 112Q160 128 196 124','#E0A92E',3,'stroke-dasharray="6 4"')+[[206,90],[250,86],[294,88]].map(([x,y])=>emoji(x,y,'💡',15)).join('')
    +pil(6,146,150,64,rose,R)+tx(81,163,'Intérêt particulier',12.5,R)+lignes(81,180,['Un habitant ne veut pas','d’éolienne près de chez lui.'],10.5)
    +pil(170,146,164,64,vert,V)+tx(252,163,'Intérêt général',12.5,V)+lignes(252,180,['Elle produit de l’énergie','propre pour tous.'],10.5),
    'Une éolienne près d’une maison isolée alimente toute une ville');

  const impots=svg(244,r(0,0,340,244,gris)+pil(108,6,124,58,bleu,B)+[0,1,2,3,4].map(i=>gens(130+i*20,42,C7[i],.85)).join('')+tx(170,58,'les habitants',11.5,B)
    +pil(6,98,110,82,jaune,O)+mairie(30,164,62)+tx(61,177,'les élus décident',11,O)
    +pil(166,98,168,106,vert,V)+tx(250,116,'les services publics',12,V)+[['🏫','écoles',194],['🏥','hôpitaux',250],['🚌','transports',305]].map(([e,s,x])=>emoji(x,146,e,24)+tx(x,162,s,10)).join('')+tx(250,184,'routes, sécurité,',10.5)+tx(250,197,'environnement',10.5)
    +fleche(104,44,58,92,O,10,3.5)+tx(46,58,'impôts',12,O)+fleche(120,140,162,140,V,0,3.5)+fleche(272,94,238,44,B,10,3.5)+lignes(298,54,['utiles','à tous'],12,B)
    +tx(170,228,'besoins collectifs = intérêt général',12.5,V),
    'Les impôts des habitants financent les services publics, utiles à tous');

  const OD={12:'#8A5A00',13:'#2F6239',14:'#1F4F7A'};
  const recycle=(x,y)=>[0,1,2].map(i=>{const a=g=>[x+15*Math.cos(g),y+15*Math.sin(g)].map(v=>+v.toFixed(1)),g=i*2*Math.PI/3-Math.PI/2;const q=a(g+.15),z=a(g+1.75);return fleche(q[0],q[1],z[0],z[1],OD[12],-4,3);}).join('');
  const thermo=(x,y)=>r(x-5,y-20,10,30,'#fff','rx="5" stroke="#4A4036" stroke-width="1.5"')+rond(x,y+12,8,R,S)+lig(`M${x} ${y+10}V${y-10}`,R,4)+fleche(x+16,y+12,x+16,y-16,R,0,3);
  const poisson=(x,y)=>p(`M${x-18} ${y}Q${x-4} ${y-14} ${x+12} ${y}Q${x-4} ${y+14} ${x-18} ${y}ZM${x+9} ${y}L${x+21} ${y-9}V${y+9}Z`,'#4C8FC0',S)+rond(x-10,y-2,1.8,N)+lig(`M${x-22} ${y+17}q6 -5 11 0t11 0t11 0t11 0`,'#4C8FC0',2);
  const odd=svg(226,r(0,0,340,226,'#FBFAFF')+tx(8,18,'2015',13,R,'start')+tx(332,18,'2030',13,R,'end')+fleche(44,14,292,14,R,0,2.5)+r(102,5,136,18,'#FBFAFF')+tx(170,18,'17 objectifs à atteindre',11)+[...Array(17)].map((_,i)=>{const n=i+1,x=10+(i%9)*36+(i>8?18:0),y=30+(i>8?36:0);return r(x,y,31,31,OD[n]||'#E3E0EC','rx="5"')+tx(x+15.5,y+20.5,n,14,OD[n]?'#fff':'#4A4650');}).join('')
    +[[12,4,jaune,['consommer','et produire','autrement'],recycle],[13,117,vert,['lutter contre','le changement','climatique'],thermo],[14,230,bleu,['protéger','les océans et','leurs espèces'],poisson]].map(([n,x,f,l,d])=>pil(x,108,106,114,f,OD[n])+tx(x+30,140,n,20,OD[n])+d(x+70,134)+lignes(x+53,178,l,11)).join(''),
    'Dix-sept carrés numérotés ; les objectifs 12, 13 et 14 sont mis en valeur');

  // ═══ 3. Laïcité, principe ═══
  const neutre=svg(226,r(0,0,340,226,gris)+mairie(138,72,64)+tx(170,88,'l’État et les services publics',11.5,B)
    +[[60,'croyant',['a une religion,','quelle qu’elle soit'],C7[0]],[170,'athée',['ne croit en','aucun dieu'],C7[2]],[280,'agnostique',['pense qu’on ne','peut pas savoir'],C7[3]]].map(([x,a,l,c])=>pil(x-52,138,104,84,'#fff','#8B8376')+gens(x,172,c)+tx(x,187,a,12)+lignes(x,202,l,10.5)).join('')
    +fleche(130,96,74,132,V,0,3.5)+fleche(170,96,170,132,V,0,3.5)+fleche(210,96,266,132,V,0,3.5)+lignes(62,104,['mêmes','droits'],11.5,V)+lignes(278,104,['même','respect'],11.5,V),
    'L’État traite de la même façon le croyant, l’athée et l’agnostique');

  const fa=a=>+(24+(a-1789)*1.52).toFixed(1);
  const textes=svg(214,r(0,0,340,214,gris)+r(14,98,312,10,'#D9D5E6','rx="5"')+[1800,1850,1900,1950].map(a=>lig(`M${fa(a)} 98V108`,'#8A8496',1.5)+(a<1900?tx(fa(a),122,a,10.5,'#555'):'')).join('')
    +[[1789,R],[1905,V],[1958,B]].map(([a,c])=>rond(fa(a),103,8,c,'stroke="#fff" stroke-width="2"')).join('')
    +lig(`M${fa(1789)} 94V74`,R,2)+lig(`M${fa(1905)} 112V128`,V,2)+lig(`M${fa(1958)} 94V74`,B,2)
    +pil(6,8,162,66,rose,R)+tx(87,25,'1789 : DDHC, article 10',12,R)+lignes(87,42,['Nul n’est inquiété pour ses','opinions, même religieuses.'],11)
    +pil(176,8,158,66,bleu,B)+tx(255,25,'1958 : Constitution',12,B)+lignes(255,42,['La France est','une République laïque.'],11)
    +pil(56,128,278,80,vert,V)+tx(195,146,'1905 : séparation des Églises et de l’État',12,V)+lignes(195,164,['Article 1er : liberté de conscience','et libre exercice des cultes.','Article 2 : aucun culte payé par l’État.'],11),
    'Frise à l’échelle : 1789, 1905 et 1958');

  const sig=(x,y)=>rond(x,y,3.2,'#F2C230','stroke="#4A4036" stroke-width="1.2"');
  const quotidien=svg(208,pil(2,2,126,204,vert)+pil(134,2,204,204,bleu)+tx(65,20,'Dans la rue',13,V)+tx(236,20,'À la mairie',13,B)
    +maison(12,70,26,24,'#EBD9B4')+maison(92,70,26,24,'#F3DFC0','#9A5A48')+r(2,126,126,8,'#8B8C94')+gens(46,126,C7[0],1.5)+sig(46,102)+gens(82,126,C7[4],1.5)
    +r(148,34,176,36,'#fff',S)+tx(236,57,'ACCUEIL',13,B)+gens(184,126,'#2F3E5C',1.5)+r(160,108,50,26,'#9A6B3F',S)+gens(286,134,C7[3],1.5)+sig(286,110)+fleche(262,102,216,102,N,0,2)
    +tx(65,152,'chacun est libre',12,V)+lignes(65,168,['d’exprimer','sa religion, dans','le respect de la loi'],10.5)+tx(184,152,'agent : neutre',12,R)+lignes(184,168,['il ne montre pas','sa religion'],10.5)+tx(286,152,'usager : libre',12,V)+lignes(286,168,['sauf règle','particulière'],10.5),
    'Dans la rue on peut porter un signe religieux ; à la mairie l’agent est neutre et l’usager reste libre');

  // ═══ 4. Laïcité à l’École ═══
  const dates=etapes([['1881-1882','🏫','Lois Ferry : l’école publique devient gratuite, obligatoire et laïque.'],['9 décembre 1905','⚖️','Loi de séparation des Églises et de l’État.',V],['20 novembre 1989','🧒','L’ONU adopte la Convention internationale des droits de l’enfant.',B],['15 mars 2004','📘','Loi sur les signes religieux dans les établissements publics.',O],['2013','📜','La Charte de la laïcité, 15 articles, est affichée dans les établissements publics.',L]]);

  const loi2004=svg(234,[[2,rose],[116,gris],[230,vert]].map(([x,f],i)=>pil(x,2,108,230,f)).join('')+college(21,86,70)+lig('M56 41V24','#4A4036',1.5)+drapeau(56,23,14,9)+tx(56,104,'collège public',12)
    +college(135,86,70)+tx(170,104,'collège privé',12)+r(230,74,108,12,'#8B8C94')+lig('M236 80H332','#fff',1.8,'stroke-dasharray="8 6"')+maison(244,54,26,20)+maison(296,54,26,20,'#F3DFC0','#9A5A48')+tx(284,104,'rue',12)
    +non(56,121)+lignes(56,144,['signe ostensible','interdit aux élèves'],10.8,R)+oui(56,184)+lignes(56,207,['signe discret','permis'],10.8,V)
    +[170,284].map(x=>lignes(x,136,['La loi de 2004','ne s’applique pas.'],11.5)).join(''),
    'La loi de 2004 s’applique au collège public, pas au collège privé ni dans la rue');

  const cide=cases([['🤝','Article 2','non-discrimination : les mêmes droits pour tous les enfants',bleu],['🙋','Article 12','donner son opinion sur ce qui le concerne',jaune],['💬','Article 13','liberté d’expression',vert],['💭','Article 14','liberté de pensée, de conscience et de religion',lilas],['📚','Article 28','droit à l’éducation',rose]],2);

  // ═══ 5. Vie privée ═══
  const cercles=svg(262,r(0,0,340,262,'#FBFAFF')+r(4,4,332,254,bleu,`rx="26" stroke="${B}" stroke-width="2"`)+r(34,58,272,172,jaune,`rx="24" stroke="${O}" stroke-width="2.5"`)+r(84,138,172,78,rose,`rx="20" stroke="${R}" stroke-width="3"`)
    +tx(170,24,'Vie publique',14,B)+tx(170,42,'ce que l’on fait devant tout le monde',11)+tx(170,78,'Vie privée',14,O)+lignes(170,96,['santé, famille, amitiés, domicile,','messages, croyances, goûts'],11.5)
    +tx(170,158,'Intimité',14,R)+lignes(170,177,['son corps, ses émotions,','ses secrets'],11.5)+tx(170,248,'de plus en plus personnel vers le centre',10.5,'#555'),
    'Trois zones emboîtées : vie publique, vie privée, intimité');

  const F=(x1,y1,x2,y2,s,c,tx0,ty0)=>fleche(x1,y1,x2,y2,c,0,3)+tx(tx0,ty0,s,11.5,c);
  const image=svg(318,r(0,0,340,318,gris)+r(22,12,42,34,'#fff',S)+r(26,16,34,26,'#CFE6F4')+gens(43,42,C7[0],.72)+boite(74,8,258,['Je veux publier une photo ou une vidéo','où l’on reconnaît quelqu’un.'],'#fff',N,N,11.5)
    +fleche(110,50,110,68,N,0,3)+boite(20,72,180,['Cette personne','est-elle d’accord ?'],jaune,O,N,12)
    +F(202,92,232,92,'NON',R,216,84)+pil(236,72,98,40,rose,R)+lignes(285,88,['Je ne','publie pas.'],12,R)
    +F(110,114,110,140,'OUI',V,130,131)+boite(20,144,180,['Est-elle mineure','(moins de 18 ans) ?'],jaune,O,N,12)
    +F(202,164,232,164,'NON',N,216,156)+pil(236,144,98,40,vert,V)+lignes(285,160,['Je peux','publier.'],12,V)
    +F(110,186,110,212,'OUI',V,130,203)+boite(20,216,180,['Ses parents','sont-ils d’accord ?'],jaune,O,N,12)
    +F(202,236,232,236,'NON',R,216,228)+pil(236,216,98,40,rose,R)+lignes(285,232,['Je ne','publie pas.'],12,R)
    +F(110,258,110,280,'OUI',V,130,273)+pil(20,284,180,28,vert,V)+tx(110,303,'Je peux publier.',12.5,V),
    'Arbre de décision : accord de la personne, puis accord des parents si elle est mineure');

  // ═══ 6. Numérique ═══
  const ph=(x,y,k=1)=>tel(x-11*k,y-18*k,22*k,36*k,'#fff')+r(x-6*k,y-9*k,12*k,10*k,'#F2A65A');
  const copies=svg(228,r(0,0,340,228,gris)+ph(170,34,1.25)+lig('M150 12L190 56M190 12L150 56',R,4)+lignes(104,28,['ma publication,','supprimée'],11,R)
    +[56,170,284].map(x=>fleche(170+(x-170)*.18,62,170+(x-170)*.86,86,N,0,2)+ph(x,108)).join('')+[56,170,284].map(x=>[-38,0,38].map(d=>fleche(x+d*.35,129,x+d*.9,152,N,0,1.8)+ph(x+d,172,.9)).join('')).join('')
    +tx(300,62,'partages',11)+tx(170,212,'3 + 9 = 12 copies toujours en ligne',13,R),
    'Une publication supprimée, mais trois copies puis neuf autres restent en ligne');

  const identite=svg(222,pil(2,2,104,162,bleu)+pil(234,2,104,162,jaune)+tx(54,20,'Par moi',12.5,B)+tx(286,20,'Par les autres',12.5,O)
    +[['mon pseudo',40],['mon profil',72],['mes photos',104],['mes « j’aime »',136]].map(([s,y])=>boite(10,y-9,88,[s],'#fff',B)).join('')+[[['leurs photos','de moi'],38],[['leurs','commentaires'],84]].map(([l,y])=>boite(242,y-9,88,l,'#fff',O)).join('')+lignes(286,142,['ce qu’ils','publient sur moi'],10.5)
    +r(118,18,104,120,'#fff','rx="10" stroke="#4A4036" stroke-width="2"')+r(118,18,104,20,L,'rx="8"')+tx(170,32,'mon profil',11,'#fff')+rond(170,74,26,lilas,`stroke="${L}" stroke-width="2"`)+gens(170,92,L,1.1)+lignes(170,116,['identité','numérique'],12,L)
    +fleche(100,84,116,84,B,0,3.5)+fleche(240,84,224,84,O,0,3.5)+fleche(170,142,170,172,R,0,4)+pil(60,176,220,42,rose,R)+tx(170,193,'réputation en ligne',13,R)+tx(170,209,'ce que les autres pensent de moi',11),
    'Ce que je publie et ce que les autres publient forment l’identité numérique, puis la réputation en ligne');

  const cyber=svg(246,pil(2,2,336,104,rose)+tx(170,20,'Ce qui entretient le harcèlement',12.5,R)+tel(24,32,34,52,'#fff')+lig('M31 44h20M31 52h20M31 60h13',R,2.5)+tx(41,99,'message',10.5)
    +[['👍','« liker »',118],['🔁','partager',198],['🙈','se taire',284]].map(([e,s,x])=>rond(x,58,21,'#fff',`stroke="${R}" stroke-width="2"`)+emoji(x,66,e,22)+tx(x,97,s,11.5)).join('')+fleche(62,58,94,58,R,0,3)+tx(158,63,'ou',12,R)+tx(241,63,'ou',12,R)
    +pil(2,114,336,130,vert)+tx(170,132,'Ce qui l’arrête',12.5,V)+[['📸',['garder','des preuves'],44],['🚩',['bloquer,','signaler'],128],['💬',['parler à','un adulte'],212],['📞',['appeler','le 3018'],296]].map(([e,l,x],i)=>rond(x,172,21,'#fff',`stroke="${V}" stroke-width="2"`)+emoji(x,180,e,22)+num(i+1,x-22,152)+lignes(x,210,l,11.5)+(i<3?fleche(x+25,172,x+58,172,V,0,3):'')).join(''),
    'Liker, partager ou se taire entretient le harcèlement ; garder des preuves, signaler, parler et appeler le 3018 l’arrête');

  return {
    'representer':[
      {id:'emc-6e-directe-representative',titre:'Décider soi-même ou élire des représentants',avant:'Qu\'est-ce que représenter',svg:demos,note:'Un référendum est un exemple de démocratie directe. Si les électeurs ne sont pas satisfaits, ils choisissent d’autres représentants à l’élection suivante.'},
      {id:'emc-6e-vote',titre:'Le parcours de l’électeur',avant:'Le vote en France',svg:bureau,legende:['Je présente ma carte d’électeur ou une pièce d’identité, je prends une enveloppe et des bulletins','Dans l’isoloir, je mets mon bulletin dans l’enveloppe','Je glisse l’enveloppe dans l’urne','Je signe la liste d’émargement']},
      {id:'emc-6e-delegue',titre:'Le délégué, porte-parole de la classe',avant:'Au collège : le délégué',svg:delegue,note:'Schéma simplifié : tous les membres du conseil de classe ne sont pas dessinés.'}],
    'interet-general':[
      {id:'emc-6e-eolienne',titre:'Deux intérêts qui s’opposent',avant:'Intérêt particulier et intérêt général',svg:eolienne},
      {id:'emc-6e-impots',titre:'Des impôts aux services publics',avant:'Les représentants au service',svg:impots},
      {id:'emc-6e-odd',titre:'Trois objectifs parmi les dix-sept',avant:'Les objectifs de développement durable',svg:odd,note:'Ces objectifs ont été adoptés par les pays membres de l’ONU.'}],
    'laicite-principe':[
      {id:'emc-6e-neutralite',titre:'Un État neutre, des citoyens égaux',avant:'La liberté de conscience',svg:neutre,note:'L’État ne favorise et ne défavorise personne selon ses convictions. Chacun peut aussi changer de religion.'},
      {id:'emc-6e-textes',titre:'Trois grands textes',avant:'Les grands textes',svg:textes,note:'L’espace entre les dates respecte le temps écoulé. Les phrases sont résumées.'},
      {id:'emc-6e-quotidien',titre:'Qui doit être neutre ?',avant:'La laïcité au quotidien',svg:quotidien,note:'Le point jaune représente un signe religieux, quelle que soit la religion.'}],
    'laicite-ecole':[
      {id:'emc-6e-dates',titre:'Cinq dates à connaître',avant:'Une École laïque',svg:dates},
      {id:'emc-6e-loi-2004',titre:'Où s’applique la loi de 2004 ?',avant:'La loi du 15 mars 2004',svg:loi2004,note:'Ostensible : visible et voulu. La loi concerne aussi les écoles et les lycées publics. Elle protège les élèves des pressions.'},
      {id:'emc-6e-cide',titre:'Cinq droits de l’enfant liés à ce thème',avant:'Les droits de l\'enfant',svg:cide}],
    'vie-privee':[
      {id:'emc-6e-vie-privee',titre:'Du plus public au plus personnel',avant:'Qu\'est-ce que la vie privée',svg:cercles},
      {id:'emc-6e-droit-image',titre:'Puis-je publier cette photo ?',avant:'Le droit à l\'image',svg:image,note:'Publier pour se moquer peut aussi être du harcèlement.'}],
    'numerique':[
      {id:'emc-6e-copies',titre:'Supprimer ne suffit pas toujours',avant:'Données personnelles et traces',svg:copies,note:'Exemple : trois personnes copient la publication, puis chacune la transmet à trois autres.'},
      {id:'emc-6e-identite',titre:'Qui construit mon identité numérique ?',avant:'L\'identité numérique',svg:identite},
      {id:'emc-6e-cyber',titre:'Entretenir ou arrêter le cyberharcèlement',avant:'Les dangers et comment se protéger',svg:cyber,legende:['Je fais des captures d’écran et je ne réponds pas','Je bloque l’auteur et je signale sur la plateforme','J’en parle à un adulte de confiance','Le 3018 est un numéro national gratuit, aussi en application']}],
  };
})();
