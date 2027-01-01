// Illustrations des cours d'EMC 3e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['emc-3e']=(function(){
  const {svg,r,p,num,S,fleche,emoji,cases,zone}=ILLU;

  // ── Outils du fichier ──
  const N='#2B2B3A',R='#B3261E',V='#2F6239',B='#1F4F7A',O='#7A5A08',L='#5B3E8C',G='#4A4658';
  const rose='#FBE9E4',vert='#E6F2E1',bleu='#E3EEF8',jaune='#FFF3D1',lilas='#EEEAF7',gris='#F6F5FB';
  const T=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const TT=(x,y,l,f=11,c=N,a)=>l.map((s,i)=>T(x,y+i*(f+2.5),s,f,c,a)).join('');
  const lig=(d,c='#4A4036',e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const pil=(x,y,w,h,f,c)=>r(x,y,w,h,f,`rx="8"${c?` stroke="${c}" stroke-width="1.5"`:''}`);
  // Boîte : titre coloré puis lignes, centrés.
  const bte=(x,y,w,h,ti,l,f,c,ft=12)=>pil(x,y,w,h,f,c)+T(x+w/2,y+17,ti,ft,c)+TT(x+w/2,y+33,l,11);
  const gens=(x,y,c,k=1)=>rond(x,y-28*k,5.5*k,c)+p(`M${x-8*k} ${y}V${y-13*k}Q${x-8*k} ${y-20*k} ${x} ${y-20*k}Q${x+8*k} ${y-20*k} ${x+8*k} ${y-13*k}V${y}Z`,c);
  const oui=(x,y)=>rond(x,y,9,V)+lig(`M${x-4} ${y}l3 4l5 -8`,'#fff',2.5);
  const non=(x,y)=>rond(x,y,9,R)+lig(`M${x-4} ${y-4}l8 8M${x+4} ${y-4}l-8 8`,'#fff',2.5);
  const urne=(x,y)=>r(x,y-30,38,30,'#DDEFFA','stroke="#4A4036" stroke-width="2"')+[[6,8],[16,12],[22,6]].map(([a,b])=>r(x+a,y-b-3,12,7,'#C9B27A','stroke="#7A6A3A"')).join('')+r(x-2,y-35,42,6,'#8B95A3',S)+r(x+12,y-34,14,3,'#222');
  const temple=(x,y,w,f)=>p(`M${x-4} ${y-32}L${x+w/2} ${y-46}L${x+w+4} ${y-32}Z`,f,S)+r(x,y-32,w,32,'#F5EFDF',S)+[.14,.38,.62,.86].map(q=>r(x+w*q-2.5,y-30,5,26,'#D8CFBC','stroke="#8B8376"')).join('')+r(x-4,y-4,w+8,5,'#CFC7B5',S);
  const loi=(x,y,w=40,h=48)=>r(x,y,w,h,'#F7E9C4',S)+T(x+w/2,y+16,'LOI',12,R)+[24,31,38].map(d=>lig(`M${x+7} ${y+d}H${x+w-7}`,'#8B7A52',2)).join('');
  const tel=(x,y,w=26,h=44,ecran='#CFE6F4')=>r(x,y,w,h,'#2B2B3A','rx="5"')+r(x+3,y+5,w-6,h-12,ecran)+rond(x+w/2,y+h-3.5,1.5,'#fff');

  // ═══ 1. Constitution ═══
  const pyramide=(()=>{const et=[[10,62,'#F9CFC8',R,['Constitution'],11.5],[65,50,'#FFE7A3',O,['Traités et','droit européen'],12],[118,50,'#CFE0F7',B,['Lois','votées par le Parlement'],12],[171,54,'#CDEBC9',V,['Règlements','décrets et arrêtés'],12]];
    const d=y=>(y-10)*.62;   // demi-largeur de la pyramide à la hauteur y
    return svg(236,r(0,0,340,236,gris)+et.map(([y,h,f,c,l,fs],i)=>{const y1=i?y+10:y,y2=i===3?231:et[i+1][0]+7,cx=146;
      return p(`M${cx-d(y1)} ${y1}L${cx+d(y1)} ${y1}L${cx+d(y2)} ${y2}H${cx-d(y2)}Z`,f,`stroke="${c}" stroke-width="2" stroke-linejoin="round"`)+(i?TT(cx,(y1+y2)/2-(i===1?2:3),l,i===1?10.5:fs,c):'');}).join('')
      +fleche(222,40,160,52,R,0,2)+T(266,34,'Constitution',13,R)+T(266,50,'norme suprême',10.5,G)+fleche(310,222,310,84,G,0,3)+TT(266,112,['chaque norme','respecte','celles','du dessus'],11,G),'Pyramide des normes : règlements à la base, puis lois, traités et droit européen, Constitution au sommet');})();
  const bloc=svg(232,r(0,0,340,232,gris)+pil(6,24,328,202,'#FFF8E3',O)+pil(70,8,200,30,O)+T(170,28,'Même valeur juridique',13,'#fff')
      +[[16,48,'1958','Constitution',['les pouvoirs publics,','les droits et libertés'],bleu,B],[174,48,'1789','Déclaration',['des droits de l’homme','et du citoyen : libertés'],rose,R],[16,136,'1946','Préambule',['droits sociaux : grève,','syndicat, santé'],lilas,L],[174,136,'2004','Charte',['de l’environnement :','principe de précaution'],vert,V]].map(([x,y,a,b,l,f,c])=>pil(x,y,150,80,f,c)+T(x+75,y+24,a,19,c)+T(x+75,y+42,b,12)+TT(x+75,y+57,l,11,G)).join(''),'Quatre textes de même valeur : 1958, 1789, 1946 et 2004');
  const conseil=svg(228,r(0,0,340,228,gris)+[['le président','de la République',B],['le président','de l’Assemblée',V],['le président','du Sénat',O]].map(([a,b,c],i)=>{const x=58+i*112;return TT(x,16,[a,b],11,c)+T(x,46,'nomme 3',11,c)+fleche(x,50,x,64,c,0,2.2)+[-26,0,26].map(d=>gens(x+d,106,c,1)).join('');}).join('')
      +pil(6,68,328,62,'none','#4A4036')+T(170,123,'9 membres, nommés pour 9 ans',12)
      +loi(20,148)+T(40,212,'une loi',11)+fleche(66,172,104,172,G,0,2.5)+pil(108,150,104,44,'#fff','#4A4036')+TT(160,169,['conforme à la','Constitution ?'],12)+fleche(214,164,238,158,V,0,2.2)+fleche(214,180,238,192,R,0,2.2)+oui(250,156)+T(264,160,'validée',12,V,'start')+non(250,194)+T(264,198,'censurée',12,R,'start')+T(160,214,'il juge les lois, pas les personnes',10.5,G),'Neuf membres nommés trois par trois contrôlent la conformité des lois à la Constitution');

  // ═══ 2. Pouvoirs ═══
  const troisP=svg(214,r(0,0,340,214,gris)+[['Législatif','voter les lois',bleu,B,['Assemblée : 577','Sénat : 348'],'le Parlement'],['Exécutif','appliquer les lois',jaune,O,['le président et','le gouvernement'],''],['Judiciaire','juger',vert,V,['les juges,','indépendants'],'']].map(([a,b,f,c,l],i)=>{const x=4+i*113;return pil(x,4,106,170,f,c)+T(x+53,24,a,14,c)+T(x+53,42,b,11)+temple(x+25,102,56,c)+(i===0?T(x+53,126,'le Parlement',11.5,c)+TT(x+53,144,l,11):TT(x+53,i?130:126,l,11.5));}).join('')
      +[112,225].map(x=>lig(`M${x+1.5} 8V170`,R,2.5,'stroke-dasharray="5 4"')).join('')+T(170,192,'Trois institutions différentes :',12)+T(170,207,'personne n’a tous les pouvoirs.',12,R),'Trois pouvoirs séparés : législatif, exécutif, judiciaire');
  const equilibre=svg(206,r(0,0,340,206,gris)+pil(4,30,104,140,jaune,O)+pil(232,30,104,140,bleu,B)+T(56,20,'Pouvoir exécutif',12,O)+T(272,20,'Pouvoir législatif',12,B)
      +gens(56,76,O,1.1)+T(56,92,'président',11.5)+[36,56,76].map(x=>gens(x,138,O,.9)).join('')+T(56,154,'gouvernement',11.5)+temple(252,104,64,B)+TT(284,126,['Assemblée','nationale'],12)
      +fleche(112,62,228,62,O,0,3)+T(170,42,'peut dissoudre',11.5,O)+T(170,55,'(article 12)',10.5,G)+fleche(228,108,112,108,B,0,3)+T(170,100,'questions, enquêtes',11,B)+fleche(228,142,112,142,R,0,3)+T(170,134,'motion de censure',11.5,R)+T(170,159,'(article 49)',10.5,G)+T(170,194,'Majorité absolue des députés = gouvernement renversé',11,R),'Le président peut dissoudre l’Assemblée, l’Assemblée contrôle et peut renverser le gouvernement');
  const parcours=svg(304,r(0,0,340,304,gris)+num(1,16,18)+bte(34,4,142,42,'Projet de loi',['vient du gouvernement'],jaune,O)+bte(190,4,146,42,'Proposition de loi',['vient d’un parlementaire'],bleu,B)+fleche(105,48,105,70,G,0,2.5)+fleche(262,48,262,70,G,0,2.5)
      +num(2,16,86)+pil(34,72,302,26,'#fff','#4A4036')+T(185,89,'commission, puis séance : amendements',11.5)+fleche(185,99,185,116,G,0,2.5)
      +num(3,16,150)+temple(54,156,62,B)+T(85,174,'Assemblée',11.5,B)+temple(254,156,62,O)+T(285,174,'Sénat',11.5,O)+fleche(126,132,244,132,R,0,2.8)+fleche(244,150,126,150,R,0,2.8)+T(185,125,'navette',12,R)+T(185,170,'même texte voté',11)+fleche(185,176,185,194,G,0,2.5)
      +num(4,16,210)+pil(34,196,302,28,lilas,L)+T(185,214,'contrôle éventuel du Conseil constitutionnel',11.5,L)+fleche(185,225,185,242,G,0,2.5)
      +num(5,16,268)+pil(34,244,302,54,vert,V)+gens(62,290,V,1.1)+T(196,265,'Promulgation par le président,',11.5)+T(196,281,'publication au Journal officiel',11.5),'Cinq étapes, de l’initiative à la promulgation, avec la navette entre Assemblée et Sénat');

  // ═══ 3. Laïcité ═══
  const revision=svg(238,r(0,0,340,238,gris)+pil(60,4,220,26,'#fff','#4A4036')+T(170,22,'projet ou proposition de révision',12)+fleche(170,31,170,46,G,0,2.5)
      +pil(20,48,300,44,bleu,B)+T(95,67,'Assemblée',12.5,B)+T(170,69,'=',18,R)+T(245,67,'Sénat',12.5,B)+T(170,85,'votent le même texte',11)
      +fleche(110,93,86,116,G,0,2.5)+fleche(230,93,254,116,G,0,2.5)+T(170,112,'puis, soit',11.5,R)+T(170,160,'ou',13,R)+pil(4,118,150,90,jaune,O)+pil(186,118,150,90,lilas,L)+T(79,137,'Référendum',13,O)+urne(60,184)+T(79,201,'les citoyens votent',11)
      +T(261,137,'Congrès à Versailles',12,L)+[0,1,2,3,4].map(i=>r(198+i*26,148,22,28,i<3?L:'#fff',`stroke="${L}" stroke-width="1.5"`)+(i<3?lig(`M${204+i*26} 162l4 5l6 -10`,'#fff',2.2):'')).join('')+T(261,198,'au moins 3/5 des votes',11)+T(170,228,'La Constitution est révisée.',12.5,V),'Révision : vote des deux assemblées puis référendum ou Congrès aux trois cinquièmes');
  const laicite=svg(234,r(0,0,340,234,gris)+pil(4,4,146,112,bleu,B)+pil(190,4,146,112,jaune,O)+T(77,22,'L’État',13,B)+T(263,22,'Les religions',13,O)+temple(45,78,64,B)+TT(77,97,['neutre : il ne paie','aucun culte'],11)+[238,263,288].map(x=>p(`M${x-10} 78V54L${x} 42L${x+10} 54V78Z`,'#F5EFDF',S)+r(x-3,66,6,12,'#6B4A2B')).join('')+TT(263,97,['libres, dans le respect','de l’ordre public'],11)
      +lig('M170 6V114',R,4)+T(170,133,'1905 : séparation',12,R)
      +pil(4,142,332,88,'#fff','#8B8376')+gens(52,186,B,1)+gens(288,186,O,1)+T(52,202,'croire',12,V)+T(288,202,'ne pas croire',12,V)+T(170,178,'=',24,R)+T(170,198,'mêmes droits',11.5,G)+T(170,221,'Citoyens : égaux et libres de leur conscience',11.5),'L’État et les religions sont séparés, les citoyens sont libres de croire ou non');

  // ═══ 4. Europe ═══
  const carteUE=zone([-3,54,15,45],{},pos=>{const v=(lo,la,n,s,c,dx,dy,a)=>{const [x,y]=pos(lo,la);return rond(x,y,5,c,'stroke="#fff" stroke-width="1.5"')+num(n,x+dx,y+dy);};const nom=(lo,la,s)=>{const [x,y]=pos(lo,la);return T(x,y,s,11,G);};
      return v(4.35,50.85,1,'',B,-13,-9)+v(7.75,48.58,2,'',R,-14,6)+v(6.13,49.61,3,'',V,-14,2)+v(8.68,50.11,4,'',O,14,-6)+nom(1.6,47,'France')+nom(11.3,51.8,'Allemagne');},'Carte de quatre villes : Bruxelles, Strasbourg, Luxembourg, Francfort');
  const loiUE=svg(216,r(0,0,340,216,gris)+bte(14,4,312,44,'Conseil européen',['chefs d’État ou de gouvernement : les orientations'],lilas,L,12.5)+fleche(170,49,170,66,G,0,2.5)
      +bte(60,68,220,44,'Commission européenne',['27 commissaires : elle propose la loi'],jaune,O,12.5)+fleche(120,113,90,132,G,0,2.5)+fleche(220,113,250,132,G,0,2.5)
      +bte(4,134,158,58,'Parlement européen',['720 députés élus','par les citoyens : vote'],bleu,B,12)+bte(178,134,158,58,'Conseil de l’UE',['les ministres','des États : vote'],vert,V,12)+T(170,208,'Le Parlement et le Conseil votent ensemble la loi.',11.5,R),'Le Conseil européen oriente, la Commission propose, le Parlement et le Conseil votent');
  const deuxOrg=(()=>{const pts=(x,y,n,c,k)=>Array.from({length:n},(_,i)=>rond(x+(i%k)*13,y+Math.floor(i/k)*13,4.6,c)).join('');
    return svg(222,pil(0,0,166,222,rose)+pil(174,0,166,222,bleu)+T(83,20,'Conseil de l’Europe',13,R)+T(257,20,'Union européenne',13,B)+T(83,38,'1949',12)+T(257,38,'1957 (CEE), 1992 (UE)',12)
      +pts(24.5,54,46,R,10)+pts(198.5,54,27,B,10)+T(83,126,'46 États',14,R)+T(257,126,'27 États',14,B)+TT(83,144,['droits de l’homme','et démocratie'],11.5)+TT(257,144,['union économique','et politique, lois communes'],11.5)
      +pil(8,172,150,42,'#fff',R)+pil(182,172,150,42,'#fff',B)+TT(83,189,['Cour européenne des droits','de l’homme : Strasbourg'],11)+TT(257,189,['Cour de justice de l’UE :','Luxembourg'],11),'Conseil de l’Europe, 46 États, et Union européenne, 27 États');})();

  // ═══ 5. Opinion ═══
  const echant=(()=>{const c=['#1F4F7A','#C08A1E','#2F7D3A','#B3261E'],m=[0,0,0,0,1,1,1,2,2,3];
    return svg(178,r(0,0,340,178,gris)+pil(4,26,170,118,'#fff','#8B8376')+T(89,18,'toute la population',12)+Array.from({length:40},(_,i)=>gens(17+(i%10)*16,54+Math.floor(i/10)*28,c[m[i%10]],.62)).join('')
      +fleche(180,86,216,86,G,0,3)+pil(222,58,114,54,'#fff','#8B8376')+T(279,34,'l’échantillon',12)+T(279,50,'environ 1 000 personnes',10.5,G)+m.map((k,i)=>gens(230+i*10.8,98,c[k],.58)).join('')
      +T(170,164,'Mêmes proportions : 4 sur 10, 3 sur 10, 2 sur 10, 1 sur 10.',11.5),'Un échantillon qui garde les mêmes proportions que la population');})();
  const marge=(()=>{const X=v=>40+(v-44)*22.5;const b=(y,v,c,n)=>r(X(v-3),y,X(v+3)-X(v-3),22,c,'rx="5" opacity=".28"')+lig(`M${X(v-3)} ${y}V${y+22}M${X(v+3)} ${y}V${y+22}`,c,2)+rond(X(v),y+11,6,c)+T(X(v),y-6,`${n} : ${v} %`,12,c);
    return svg(180,r(0,0,340,180,gris)+r(X(48),22,X(52)-X(48),106,'#FFE7A3')+b(38,51,B,'candidat A')+b(92,49,R,'candidat B')+lig('M30 130H320',G,2)+[46,48,50,52,54].map(v=>lig(`M${X(v)} 130v5`,G,2)+T(X(v),148,v+' %',11)).join('')+T(170,15,'zone commune : les deux résultats sont possibles',11,O)+T(170,170,'3 points de marge : 2 points d’avance ne suffisent pas.',11.5),'Deux candidats à 51 et 49 pour cent, avec des marges d’erreur de trois points qui se recouvrent');})();
  const savoir=svg(150,[['Croyance','conviction',['conviction','personnelle'],lilas,L],['Opinion','avis',['avis qui peut','se discuter'],jaune,O],['Savoir','preuves',['faits vérifiés','et preuves'],vert,V]].map(([a,,l,f,c],i)=>{const x=2+i*113;return pil(x,2,110,146,f,c)+T(x+55,24,a,14,c)+TT(x+55,118,l,12);}).join('')
      +gens(57,98,L,1.5)+p('M57 84l-5 -5a3.6 3.6 0 0 1 5 -5a3.6 3.6 0 0 1 5 5Z','#fff')+gens(146,98,O,1.1)+gens(194,98,B,1.1)+pil(132,36,36,22,'#fff',O)+p('M143 57l3 7l5 -7Z','#fff')+pil(174,42,36,22,'#fff',B)+p('M190 63l4 7l4 -7Z','#fff')+T(150,51,'oui',11,O)+T(192,57,'non',11,B)
      +r(262,40,42,56,'#fff',S)+[52,65,78].map(y=>lig(`M268 ${y}l3 4l5 -7`,V,2.2)+lig(`M281 ${y+1}H298`,'#8A8496',2.2)).join('')+rond(304,86,10,'#DDEFFA','stroke="#4A4036" stroke-width="2.5"')+lig('M311 94l8 8','#4A4036',4),'Croyance personnelle, opinion discutée, savoir vérifié');

  // ═══ 6. Désinformation ═══
  const intention=svg(208,r(0,0,340,208,gris)+pil(4,4,160,160,rose,R)+pil(176,4,160,160,jaune,O)+T(84,23,'Désinformation',13,R)+T(256,23,'Mésinformation',13,O)+[[40,R],[212,O]].map(([x,c],i)=>gens(x,92,c,1.4)+tel(x+62,48)+r(x+67,58,16,12,'#F9CFC8',`stroke="${R}"`)+T(x+75,68,'!',11,R)+fleche(x+18,70,x+56,70,c,0,2.5)).join('')
      +TT(84,114,['L’auteur sait que','c’est faux.'],12)+T(84,152,'But : manipuler',12,R)+TT(256,114,['La personne croit','que c’est vrai.'],12)+T(256,152,'Elle partage par erreur',12,O)+T(170,183,'Même fausse information,',12)+T(170,198,'mais pas la même intention.',12),'Désinformation volontaire, mésinformation involontaire');
  const bulle=svg(226,r(0,0,340,226,gris)+rond(170,102,70,'#DDEFFA','stroke="#1F4F7A" stroke-width="3"')+gens(170,128,B,1.3)+tel(184,90,18,30)
      +[[126,82],[146,58],[194,58],[216,86],[124,120],[210,136],[146,148]].map(([x,y])=>rond(x,y,9,B)+lig(`M${x-4} ${y}h8M${x} ${y-4}v8`,'#fff',2)).join('')
      +[[30,50,'carre'],[36,130,'tri'],[306,46,'tri'],[308,136,'carre'],[66,24,'tri'],[272,18,'carre']].map(([x,y,k])=>k==='tri'?p(`M${x} ${y-11}L${x+11} ${y+8}H${x-11}Z`,'#C08A1E',S):r(x-9,y-9,18,18,'#B3261E',S)).join('')
      +fleche(48,54,94,74,R,0,2.2)+lig('M92 62l12 22M104 64l-12 18',R,3)+fleche(290,56,246,76,R,0,2.2)+lig('M236 66l12 20M248 64l-12 22',R,3)
      +rond(22,190,7,B)+lig('M18.5 190h7M22 186.5v7','#fff',2)+T(36,194,'contenus proches de mes opinions : montrés',11,N,'start')+p('M15 203l6 11h-12Z','#C08A1E')+r(22,203,10,10,R)+T(36,213,'autres opinions : peu visibles',11,N,'start'),'Un internaute entouré seulement de contenus qui confirment ses opinions');
  const reflexes=cases([['🔎','La source','Qui parle ? Un média reconnu ? Un compte anonyme ?',bleu],['📅','La date','L’image est-elle récente ? Dans quel contexte ?',jaune],['📰','D’autres sources','Sont-elles d’accord ? Que dit le fact-checking ?',vert],['⏸️','L’émotion','Un titre choquant ? Je vérifie avant de partager.',rose]],2);

  // ═══ 7. Lanceurs d'alerte ═══
  const alerte=svg(226,r(0,0,340,226,gris)+pil(4,6,98,92,rose,R)+T(53,23,'un danger',12,R)+r(38,42,30,38,'#fff',S)+r(35,34,36,10,R,S)+p('M53 50l9 16h-18Z','#F2C230',S)+T(53,65,'!',10.5)+T(53,92,'caché au public',11)
      +fleche(104,54,122,54,G,0,2.5)+pil(124,6,92,92,jaune,O)+TT(170,22,['le lanceur','d’alerte'],12,O)+gens(160,88,O,1.3)+p('M172 62L192 50V78L172 70Z','#C08A1E',S)+lig('M198 56q5 8 0 16',O,2.2)
      +fleche(218,34,236,28,V,0,2.5)+fleche(218,74,236,80,B,0,2.5)+pil(238,6,98,42,vert,V)+TT(287,24,['les autorités,','la justice'],11.5)+pil(238,56,98,42,bleu,B)+TT(287,74,['les médias,','l’opinion'],11.5)
      +fleche(287,100,262,124,G,0,2.5)+pil(150,126,186,40,'#fff','#4A4036')+TT(243,143,['les citoyens sont informés,','la situation peut changer'],11.5)
      +fleche(150,100,104,122,R,0,2.5)+pil(4,126,134,40,rose,R)+TT(71,143,['risques : licenciement,','procès, menaces'],11)+pil(4,180,332,40,lilas,L)+T(170,197,'La loi le protège : Sapin II (2016), loi de 2022,',11.5,L)+T(170,212,'soutien du Défenseur des droits',11.5,L),'Du danger caché à l’information des citoyens, avec les risques pris et la protection de la loi');
  const delateur=svg(182,pil(0,0,166,182,vert)+pil(174,0,166,182,rose)+T(83,20,'Lanceur d’alerte',13,V)+T(257,20,'Délateur',13,R)+gens(36,86,V,1.4)+fleche(54,64,80,64,V,0,2.5)+[96,113,130,147].map((x,i)=>gens(x,i%2?88:82,B,.85)).join('')+T(122,46,'tous',11,B)
      +gens(216,86,R,1.4)+lig('M232 60C252 34 272 64 246 82',R,2.5)+p('M234 84L249 75L247 89Z',R)+T(290,64,'lui-même',11.5,R)
      +TT(83,110,['pour l’intérêt général'],12,V)+TT(83,130,['de bonne foi,','sans contrepartie','financière'],11.5)+TT(257,110,['pour son intérêt'],12,R)+TT(257,130,['par vengeance','ou intérêt','personnel'],11.5),'Le lanceur d’alerte agit pour tous, le délateur pour lui-même');

  // ═══ 8. Élections ═══
  const suffrage=svg(232,r(0,0,340,232,gris)+pil(4,4,162,224,bleu,B)+pil(174,4,162,224,jaune,O)+T(85,22,'Suffrage direct',13,B)+T(255,22,'Suffrage indirect',13,O)+[85,255].map(x=>[-44,-22,0,22,44].map(d=>gens(x+d,64,'#6A6480',.8)).join('')+T(x,79,'les citoyens',11.5)).join('')
      +fleche(85,86,85,160,B,0,3)+T(96,126,'élisent',11.5,B,'start')+gens(85,198,B,1.1)+TT(85,212,['président, députés'],11.5)
      +fleche(255,86,255,102,O,0,3)+T(266,98,'élisent',11,O,'start')+[-24,0,24].map(d=>gens(255+d,136,O,.95)).join('')+T(255,151,'des élus locaux',11.5)+fleche(255,157,255,172,O,0,3)+T(266,168,'élisent',11,O,'start')+gens(255,204,O,.95)+T(255,220,'les sénateurs',11.5),'Suffrage direct pour le président et les députés, indirect pour les sénateurs');
  const rip=svg(214,r(0,0,340,214,gris)+pil(4,4,152,96,bleu,B)+pil(184,4,152,96,jaune,O)+T(80,22,'1/5 des parlementaires',11.5,B)+T(260,22,'1/10 des électeurs inscrits',11,O)+T(170,58,'+',22,R)
      +[0,1,2,3,4].map(i=>gens(32+i*24,74,i?'#C4CBD6':B,1.15)).join('')+T(80,92,'1 sur 5',11.5)+Array.from({length:10},(_,i)=>gens(212+(i%5)*24,i<5?56:80,i?'#D6CDB4':O,.72)).join('')+T(260,95,'1 sur 10',11.5)
      +fleche(80,102,136,124,G,0,2.5)+fleche(260,102,204,124,G,0,2.5)+pil(70,126,200,28,lilas,L)+T(170,144,'un référendum peut être lancé',12,L)+fleche(170,155,170,172,G,0,2.5)+pil(104,174,58,30,V)+pil(178,174,58,30,R)+T(133,194,'OUI',14,'#fff')+T(207,194,'NON',14,'#fff'),'Un cinquième des parlementaires et un dixième des électeurs inscrits pour lancer un référendum d’initiative partagée');

  // ═══ 9. Engagement ═══
  const formes=(()=>{const q=[['politique','parti, mandat',B,bleu],['syndical','droits des salariés',R,rose],['associatif','loi de 1901',V,vert],['humanitaire','ONG',O,jaune],['scolaire','délégué, CVC',L,lilas]],P=[[170,34],[272,88],[242,190],[98,190],[68,88]];
    return svg(226,r(0,0,340,226,gris)+P.map(([x,y],i)=>lig(`M170 122L${x} ${y}`,q[i][2],3)).join('')+rond(170,122,37,'#fff','stroke="#4A4036" stroke-width="2"')+gens(170,128,N,.95)+T(170,144,'citoyen',11.5)+P.map(([x,y],i)=>pil(x-60,y-22,120,44,q[i][3],q[i][2])+T(x,y-3,q[i][0],13,q[i][2])+T(x,y+13,q[i][1],11)).join(''),'Cinq formes d’engagement autour du citoyen');})();
  const ages=(()=>{const X=a=>20+(a-14)*25;const b=(y,a,z,s,c)=>r(X(a),y,X(z)-X(a),22,c,'rx="5"');
    return svg(194,r(0,0,340,194,gris)+[14,16,18,20,22,24,26].map(a=>lig(`M${X(a)} 30V166`,'#DAD6E6',1)+T(X(a),182,a+' ans',10.5,G)).join('')+lig('M12 166H328',G,2)
      +rond(X(16),44,7,R)+T(X(16)+12,48,'recensement obligatoire',11.5,R,'start')+b(70,16,26,'',V)+T(X(21),85,'service civique (volontaire)',11.5,'#fff')+rond(X(18),118,7,B)+T(X(18)+12,122,'droit de vote',11.5,B,'start')+fleche(X(18),142,328,142,B,0,4)+T(X(21.5),158,'à partir de 18 ans',11,B)+T(170,16,'L’âge des engagements',12.5),'Repères d’âge : recensement à 16 ans, service civique de 16 à 25 ans, vote à 18 ans');})();

  // ═══ 10. Synthèse ═══
  const veil=svg(312,r(0,0,340,312,gris)+lig('M28 24V290','#C9C5D6',5)+[['1971-1972','Mobilisation',['Manifeste des 343,','procès de Bobigny'],R,rose],['nov. 1974','Débat au Parlement',['Simone Veil défend','le projet de loi, il est voté'],B,bleu],['','Contrôle',['Le Conseil constitutionnel','valide la loi'],L,lilas],['17 janv. 1975','Promulgation',['L’IVG devient légale,','d’abord pour 5 ans'],V,vert],['8 mars 2024','Dans la Constitution',['Après le vote du Congrès','à Versailles'],O,jaune]].map(([d,a,l,c,f],i)=>{const y=4+i*61;return pil(54,y,282,56,f,c)+num(i+1,28,y+28)+T(d?104:104,y+33,d||'puis',12,c)+T(240,y+18,a,12.5,c)+TT(240,y+34,l,11);}).join(''),'Cinq étapes de la loi Veil, de la mobilisation à la Constitution');
  const methode=svg(186,r(0,0,340,186,gris)+[[4,bleu,B,'1. Comprendre',['la situation :','qui ? quoi ?','quel problème ?']],[117,jaune,O,'2. Mobiliser',['une notion,','un texte,','une institution']],[230,vert,V,'3. Argumenter',['un avis nuancé,','des arguments,','des exemples']]].map(([x,f,c,a,l])=>pil(x,4,106,146,f,c)+T(x+53,22,a,12,c)+TT(x+53,102,l,11.5)).join('')
      +r(40,34,34,46,'#fff',S)+[42,50,58].map(y=>lig(`M46 ${y}H68`,'#8A8496',2)).join('')+rond(74,70,9,'#DDEFFA','stroke="#4A4036" stroke-width="2.5"')+lig('M81 77l7 7','#4A4036',3.5)+loi(150,34)+gens(262,82,V,1.2)+pil(276,36,48,28,'#fff',V)+p('M282 62l-4 8l12 -7Z','#fff')+lig('M284 45H316M284 54H308',V,2.2)
      +fleche(108,58,121,58,G,0,2.5)+fleche(221,58,234,58,G,0,2.5)+T(170,172,'« Selon l’article 1er de la Constitution… »',12,O),'Trois étapes : comprendre la situation, mobiliser ses connaissances, argumenter');

  const f=(id,titre,avant,svg,x={})=>({id:'emc-3e-'+id,titre,avant,svg,...x});
  return {
    'constitution':[f('bloc','Quatre textes au sommet du droit','Le bloc de constitutionnalité',bloc),f('pyramide','La pyramide des normes','La hiérarchie des normes',pyramide),f('conseil','Qui contrôle les lois ?','Le Conseil constitutionnel',conseil)],
    'pouvoirs':[f('trois','Trois pouvoirs, trois institutions','Le principe de séparation',troisP),f('equilibre','Des pouvoirs qui se surveillent','Le Parlement contrôle',equilibre),f('loi','Le parcours d’une loi','Le parcours d\'une loi',parcours,{legende:['L’initiative','L’examen et les amendements','La navette parlementaire ; en cas de désaccord, une commission mixte paritaire cherche un compromis','Le contrôle éventuel','La promulgation : la loi entre en vigueur']})],
    'laicite':[f('revision','Deux chemins pour réviser la Constitution','Comment réviser',revision,{note:'Procédure de l’article 89.'}),f('separation','Ce que la laïcité sépare et protège','La laïcité de l\'État',laicite)],
    'europe':[f('deux','Conseil de l’Europe ou Union européenne ?','Deux organisations',deuxOrg,{note:'Un point représente un État.'}),f('carte','Où siègent les institutions ?','Les institutions de l\'Union',carteUE,{legende:['Bruxelles : Commission européenne et Conseil de l’UE','Strasbourg : Parlement européen','Luxembourg : Cour de justice de l’UE','Francfort : Banque centrale européenne']}),f('loi-ue','Qui fait la loi européenne ?','Souveraineté nationale',loiUE)],
    'opinion':[f('echantillon','Un échantillon représentatif','Les sondages d\'opinion',echant,{note:'Chaque couleur représente une catégorie de la population (âge, profession, région…). Exemple simplifié.'}),f('marge','Deux points d’avance, est-ce sûr ?','Les sondages d\'opinion',marge,{note:'Exemple inventé, avec environ 1 000 personnes interrogées.'}),f('savoir','Croire, penser, savoir','Croyance, opinion, savoir',savoir)],
    'desinformation':[f('intention','Tromper ou se tromper','Les mots à connaître',intention),f('bulle','La bulle de filtres','Le complotisme',bulle),f('reflexes','Quatre vérifications avant de partager','Les bons réflexes',reflexes)],
    'alerte':[f('chemin','Le chemin d’une alerte','Des exemples',alerte),f('delateur','Lanceur d’alerte ou délateur ?','Les limites',delateur)],
    'elections':[f('suffrage','Élire directement ou non','Les différentes élections',suffrage,{note:'Le maire n’est pas élu directement non plus : c’est le conseil municipal qui l’élit.'}),f('rip','Le référendum d’initiative partagée','Le référendum',rip)],
    'engagement':[f('formes','Cinq façons de s’engager','Les formes traditionnelles',formes),f('ages','À quel âge ?','S\'engager dans les institutions',ages)],
    'synthese':[f('veil','La loi Veil, de la mobilisation à la Constitution','Suivre une loi',veil,{legende:['L’opinion se mobilise','Le Parlement débat et vote','Le Conseil constitutionnel contrôle','Le président promulgue','Le Congrès révise la Constitution (vote le 4 mars, promulgation le 8 mars 2024)']}),f('methode','Trois étapes pour réussir l’exercice','L\'exercice d\'EMC',methode)]
  };
})();
