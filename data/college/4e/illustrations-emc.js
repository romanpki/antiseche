// Illustrations des cours d'EMC 4e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['emc-4e']=(function(){
  const {svg,r,p,num,S,arbre,maison,fleche,emoji}=ILLU;

  // ── Outils du fichier ──
  const N='#2B2B3A',R='#B3261E',V='#2F6239',B='#1F4F7A',O='#7A5A08',L='#5B3E8C';
  const rose='#FBE9E4',vert='#E6F2E1',bleu='#E3EEF8',jaune='#FFF3D1',lilas='#EEEAF7',gris='#F6F5FB';
  const tx=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const txh=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  const lignes=(x,y,l,f=11,c=N,a='middle')=>l.map((s,i)=>tx(x,y+i*(f+2.5),s,f,c,a)).join('');
  const lig=(d,c=N,e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const pil=(x,y,w,h,f,c)=>r(x,y,w,h,f,`rx="9"${c?` stroke="${c}" stroke-width="1.5"`:''}`);
  const boite=(x,y,w,l,f='#fff',c='#8B8376',ct=N,t=11)=>pil(x,y,w,l.length*(t+2.5)+11,f,c)+lignes(x+w/2,y+t+5,l,t,ct);
  const gens=(x,y,c,k=1)=>rond(x,y-28*k,5.5*k,c)+p(`M${x-8*k} ${y}V${y-13*k}Q${x-8*k} ${y-20*k} ${x} ${y-20*k}Q${x+8*k} ${y-20*k} ${x+8*k} ${y-13*k}V${y}Z`,c);
  const croix=(x,y,a=7,c=R)=>lig(`M${x-a} ${y-a}L${x+a} ${y+a}M${x+a} ${y-a}L${x-a} ${y+a}`,c,3.5);
  const coche=(x,y,c='#2F7D3A')=>lig(`M${x-6} ${y}l4 5l9 -11`,c,3.5);
  const cles=l=>`<div class="illu-cles">${l.map(([c,s])=>`<span><i style="background:${c}"></i>${s}</span>`).join('')}</div>`;
  const usine=(x,y)=>r(x,y-18,46,18,'#C9C4BA',S)+p(`M${x} ${y-18}V${y-27}L${x+15} ${y-18}V${y-27}L${x+30} ${y-18}V${y-27}L${x+46} ${y-18}Z`,'#8B95A3',S)+r(x+36,y-44,7,26,'#9A5A48',S);
  const immeuble=(x,y,w,h,c='#9FB0C8')=>r(x,y-h,w,h,c,S)+[...Array(Math.max(1,Math.floor(h/11)-1))].map((_,i)=>lig(`M${x+4} ${y-h+9+i*11}H${x+w-4}`,'#F7E9B4',3)).join('');
  const bal=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${lig('M0 -24V12M-20 -16H20M-20 -16L-28 2M-20 -16L-12 2M20 -16L12 2M20 -16L28 2',N,2.5)}${p('M-30 2H-10Q-20 12 -30 2Z','#D9A441',S)}${p('M10 2H30Q20 12 10 2Z','#D9A441',S)}${p('M-12 16H12L7 11H-7Z','#8B8376',S)}</g>`;
  const flamme=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M-11 0Q-17 -14 -5 -25Q-4 -17 0 -19Q-2 -30 6 -38Q6 -27 13 -19Q18 -7 10 0Z','#E8702A','stroke="#B3261E" stroke-width="1.5"')}${p('M-5 0Q-8 -8 0 -16Q8 -8 5 0Z','#FFD94D')}</g>`;
  const casque=(x,y,c)=>p(`M${x-7} ${y}Q${x-7} ${y-9} ${x} ${y-9}T${x+7} ${y}H${x+9}V${y+2}H${x-9}V${y}Z`,c,S);
  const agent=(x,y,c,t=c)=>gens(x,y,c,1)+casque(x,y-29,t);
  const camion=(x,y)=>r(x,y-20,34,15,'#C5352B',S)+r(x+34,y-17,13,12,'#C5352B',S)+r(x+37,y-15,7,6,'#CFE6F4')+lig(`M${x+2} ${y-23}H${x+32}M${x+8} ${y-25}V${y-21}M${x+16} ${y-25}V${y-21}M${x+24} ${y-25}V${y-21}`,'#C9C4BA',2)+rond(x+9,y-4,4,'#3A3A40')+rond(x+38,y-4,4,'#3A3A40');
  const voiture=(x,y,c)=>p(`M${x} ${y-4}V${y-11}H${x+7}L${x+12} ${y-18}H${x+25}L${x+30} ${y-11}H${x+38}V${y-4}Z`,'#fff',S)+r(x+2,y-10,34,4,c)+r(x+16,y-22,6,4,B)+rond(x+10,y-4,4,'#3A3A40')+rond(x+28,y-4,4,'#3A3A40');

  // ═══ 1. Libertés ═══
  const indivColl=svg(226,pil(2,2,166,222,bleu)+pil(172,2,166,222,jaune)+tx(85,20,'INDIVIDUELLES',12.5,B)+tx(255,20,'COLLECTIVES',12.5,O)+gens(85,80,B,1.5)+[195,215,235,255,275,295,315].map((x,i)=>gens(x,i%2?76:82,['#8C6B3F','#6E8B5A','#A8477C','#4C6A92'][i%4],1.05)).join('')+tx(85,98,'exercées par chacun',11,B)+tx(255,98,'exercées à plusieurs',11,O)
    +[['aller et venir',118],['sûreté',138],['vie privée',158],['conscience',178],['expression',198]].map(([s,y])=>pil(24,y-12,122,17,'#fff')+tx(85,y,s,11.5)).join('')+[['réunion',118],['association (1901)',138],['manifestation',158],['syndicat (1884), grève',178],['presse (1881)',198]].map(([s,y])=>pil(180,y-12,150,17,'#fff')+tx(255,y,s,11.5)).join('')+tx(85,216,'mariage',11)+tx(255,216,'culte',11),
    'À gauche, une personne seule : libertés individuelles ; à droite, un groupe : libertés collectives');
  const XT=a=>+(20+(a-1785)*1.37).toFixed(1);
  const textes=svg(160,r(0,0,340,160,gris)+r(18,76,306,12,'#D9D4E6','rx="6"')+[1800,1850,1900,1950,2000].map(a=>lig(`M${XT(a)} 88V94`,N,1.5)+tx(XT(a),107,a,11.5)).join('')
    +[[1,1789.6,0,36,'#4C7FBF'],[2,1946.8,-14,36,'#4C7FBF'],[3,1948.9,8,36,'#5B9A57'],[4,1950.8,30,36,'#D99A2B'],[6,1989.9,-2,36,'#5B9A57'],[7,2000.9,8,36,'#D99A2B']].map(([n,a,d,y,c])=>lig(`M${XT(a)} 82L${XT(a)+d} ${y}`,N,1.5)+rond(XT(a),82,5,c,'stroke="#fff"')+num(n,XT(a)+d,y)).join('')+lig(`M${XT(1958.8)} 82L${XT(1958.8)+14} 122`,N,1.5)+rond(XT(1958.8),82,5,'#4C7FBF','stroke="#fff"')+num(5,XT(1958.8)+14,128)
    +tx(XT(1789.6)+14,40,'1789',12,R,'start')+tx(120,148,'157 ans entre les textes 1 et 2',11),
    'Frise à l’échelle de sept textes sur les libertés, de 1789 à 2000')+cles([['#4C7FBF','France : 1, 2, 5'],['#5B9A57','ONU : 3, 6'],['#D99A2B','Europe : 4, 7']]);

  // ═══ 2. Limites ═══
  const autrui=svg(196,r(0,0,340,196,gris)+rond(104,92,76,bleu,`stroke="${B}" stroke-width="2.5"`)+rond(236,92,76,vert,`stroke="${V}" stroke-width="2.5"`)+p('M170 54.300A76 76 0 0 1 170 129.700A76 76 0 0 1 170 54.300Z',rose,`stroke="${R}" stroke-width="2.5"`)+gens(74,108,B,1.5)+gens(266,108,V,1.5)+tx(94,46,'ma liberté',12.5,B)+tx(244,46,'celle d’autrui',12.5,V)+lignes(80,128,['agir, penser,','s’exprimer'],11)+lignes(260,128,['agir, penser,','s’exprimer'],11)
    +lig('M170 8V48M170 136V164',R,3)+txh(170,96,'nuire',11,R)+tx(170,184,'La limite est fixée par la loi.',12,R),
    'Deux cercles de liberté qui se touchent : la limite commence quand on nuit à autrui, et elle est fixée par la loi');
  const ordre=svg(206,p('M14 62L170 8L326 62Z','#D5E4F4',S)+tx(170,44,'ORDRE PUBLIC',14,B)+r(14,62,312,16,'#C2D5EA',S)+tx(170,74,'une vie en société paisible',11)+[['🛡️','sécurité',['protéger les','personnes et','les biens']],['🔇','tranquillité',['éviter bruit','et désordres']],['💧','salubrité',['hygiène et','santé']],['🤝','dignité',['respecter','la personne','humaine']]].map(([e,a,l],i)=>r(16+i*78.5,78,72,104,'#FFFDF5',S)+emoji(52+i*78.5,102,e,20)+tx(52+i*78.5,122,a,11.5,B)+lignes(52+i*78.5,139,l,10.2)).join('')+r(8,182,324,12,'#8B8376',S),
    'Un temple à quatre colonnes : sécurité, tranquillité, salubrité, dignité soutiennent l’ordre public');
  const equilibre=svg(196,r(0,0,340,196,gris)+lig('M60 52H280',N,5)+lig('M170 30V126',N,5)+rond(170,52,7,'#D9A441',S)+[60,280].map((x,i)=>lig(`M${x} 52L${x-46} 88M${x} 52L${x+46} 88`,'#8B8376',1.5)+p(`M${x-52} 88H${x+52}Q${x} 126 ${x-52} 88Z`,i?'#9CCB93':'#9CC3E6',S)).join('')+tx(60,82,'LIBERTÉ',12.5,B)+tx(280,82,'SÉCURITÉ',12.5,V)+pil(106,126,128,40,jaune,O)+lignes(170,142,['la LOI limite,','le JUGE contrôle'],11.5,O)
    +lignes(54,134,['trop de règles :','la démocratie','est menacée'],11,R)+lignes(286,134,['pas assez :','des personnes','sont en danger'],11,R)+tx(170,186,'La limite doit être nécessaire et proportionnée.',11.5),
    'Balance entre liberté et sécurité : la loi limite, le juge contrôle');

  // ═══ 3. État de droit ═══
  const sousdroit=svg(210,pil(2,2,166,206,vert)+pil(172,2,166,206,rose)+tx(85,20,'ÉTAT DE DROIT',12.5,V)+tx(255,20,'DICTATURE',12.5,R)+boite(40,30,90,['LE DROIT'],'#fff',V,V,12.5)+[[38,'État'],[85,'maire'],[132,'citoyen']].map(([x,s],i)=>fleche(85+(i-1)*24,58,x,80,V,0,2.5)+gens(x,118,[B,O,'#8C6B3F'][i],1)+tx(x,132,s,11)).join('')+bal(85,164,.75)+lignes(85,192,['juges indépendants'],11.5,V)
    +gens(255,66,R,1.1)+tx(302,52,'le pouvoir',11,R)+fleche(255,70,255,90,R,0,3)+boite(208,92,94,['LES RÈGLES'],'#fff',R,R,12)+[225,255,285].map(x=>fleche(x,120,x,134,R,0,2.5)+gens(x,166,'#8C6B3F',.9)).join('')+lignes(255,184,['le pouvoir change','les règles à sa guise'],11),
    'Dans un État de droit, le droit est au-dessus de tous ; dans une dictature, le pouvoir est au-dessus des règles');
  const etage=(y1,y2,f)=>{const g=y=>(y-10)*.8;return p(`M${170-g(y1)} ${y1}H${170+g(y1)}L${170+g(y2)} ${y2}H${170-g(y2)}Z`,f,S);};
  const pyramide=svg(228,r(0,0,340,228,gris)+etage(10,70,'#F0B94A')+etage(73,118,'#F5D490')+etage(121,162,'#C9DDF0')+etage(165,206,'#DCE8D2')+num(1,170,34)+tx(170,61,'Constitution',11.5)+num(2,170,86)+tx(170,111,'traités, droit européen',11)+num(3,170,134)+tx(170,156,'lois du Parlement',12)+num(4,170,178)+tx(170,200,'règlements : décrets, arrêtés',12)
    +fleche(22,150,22,42,R,0,3.5)+lignes(66,18,['doit respecter','ce qui est au-dessus'],11,R),
    'Pyramide des normes à quatre étages, chaque étage doit respecter ceux du dessus');
  const controle=svg(222,r(0,0,340,222,gris)+boite(4,10,92,['loi votée par','le Parlement'],'#fff',B,B,11)+boite(124,10,92,['promulgation'],jaune,O,O,11)+boite(244,10,92,['loi en','vigueur'],'#fff',B,B,11)+fleche(98,27,122,27,N,0,3)+fleche(218,27,242,27,N,0,3)
    +fleche(50,50,98,136,'#2F5F95',0,3)+fleche(290,50,242,136,'#8A4A00',0,3)+num(1,62,94)+num(2,278,94)+lignes(40,118,['AVANT'],12,B)+lignes(304,118,['APRÈS'],12,'#8A4A00')
    +pil(80,138,180,46,lilas,L)+lignes(170,157,['CONSEIL CONSTITUTIONNEL','9 membres, 9 ans'],11.5,L)+fleche(140,186,112,200,'#2F7D3A',0,2.5)+fleche(200,186,228,200,R,0,2.5)+tx(80,215,'conforme : gardée',11.5,V)+tx(254,215,'contraire : annulée',11.5,R)+lignes(170,84,['La loi respecte-t-elle','la Constitution ?'],11),
    'Deux moments du contrôle de constitutionnalité : avant la promulgation, ou lors d’un procès avec la QPC');

  // ═══ 4. Justice ═══
  const ordres=svg(250,r(0,0,340,250,gris)+pil(4,4,226,242,bleu,B)+pil(236,4,100,242,jaune,O)+tx(117,21,'ORDRE JUDICIAIRE',12.5,B)+lignes(286,21,['ORDRE','ADMINISTRATIF'],11.5,O)
    +boite(12,30,210,['CIVIL : conflits entre personnes','tribunal judiciaire, prud’hommes,','tribunal de commerce'],'#fff',B)+tx(117,98,'PÉNAL : infractions',12,B)+r(12,206,68,34,'#F7E3A8',S)+r(83,176,68,64,'#F0B98A',S)+r(154,142,68,98,'#DD8A78',S)
    +lignes(46,220,['contra-','vention'],11)+tx(117,212,'délit',12)+tx(188,196,'crime',12)+lignes(46,180,['tribunal de','police'],10.5,B)+lignes(117,150,['tribunal','correctionnel'],10.3,B)+lignes(188,116,['cour d’assises,','avec jury'],10,B)+fleche(60,140,128,112,N,0,2)+tx(50,154,'+ grave',11)
    +gens(264,82,'#8C6B3F',.9)+lig('M276 70L286 62M286 62L282 72L292 66',R,2)+r(292,62,34,20,'#EFE6D2',S)+p('M288 62L309 50L330 62Z','#7C8796',S)+lignes(286,104,['un particulier','et','l’administration'],11)+lignes(286,162,['tribunal','administratif,','cour admin.','d’appel,','Conseil d’État'],11,O),
    'Ordre judiciaire : justice civile et pénale avec contravention, délit, crime ; ordre administratif : litiges avec l’administration');
  const degres=svg(196,r(0,0,340,196,gris)+r(6,128,106,62,'#C9DDF0',S)+r(112,90,108,100,'#AFCBE8',S)+r(220,46,114,144,'#F0CF8A',S)+num(1,59,108)+num(2,166,70)+num(3,277,26)+lignes(59,146,['première','instance'],12,B)+lignes(166,110,['cour','d’appel'],12,B)+lignes(277,66,['Cour de','cassation'],12,O)+lignes(59,176,['juge les faits'],11)+lignes(166,146,['rejuge','l’affaire'],11)+lignes(277,110,['ne rejuge pas','les faits :','contrôle le droit'],11,R)+fleche(76,100,146,80,N,-8,3)+fleche(184,62,258,34,N,-8,3),
    'Escalier à trois marches : première instance, appel, cassation');
  const proces=svg(226,r(0,0,340,226,'#F1E9DA')+r(92,26,156,24,'#8B5E3C',S)+[140,170,200].map(x=>gens(x,26,x==170?'#8C2F39':'#2B2B3A',.75)).join('')+tx(170,42,'LE JUGE décide',11.5,'#fff')
    +r(14,58,70,20,'#8B5E3C',S)+gens(49,58,'#8C2F39',.85)+tx(49,92,'procureur',11.5)+lignes(49,106,['demande','une peine'],10.5)+r(266,58,56,18,'#8B5E3C',S)+gens(294,58,'#5A5560',.85)+tx(294,90,'greffier',11.5)+tx(294,104,'note les débats',10.3)
    +r(22,164,106,16,'#8B5E3C',S)+gens(52,164,'#A8477C',.9)+gens(98,164,N,.9)+tx(54,194,'victime',11.5)+tx(102,194,'avocat',11.5)+lignes(76,210,['(partie civile)'],10.5)
    +r(212,164,106,16,'#8B5E3C',S)+gens(242,164,N,.9)+gens(288,164,'#4C6A92',.9)+tx(238,194,'avocat',11.5)+tx(292,194,'prévenu',11.5)+tx(292,209,'ou accusé',11)+tx(236,209,'défend',10.5)
    +fleche(90,68,134,54,R,0,2)+fleche(106,134,150,56,'#8A2F60',0,2)+fleche(236,134,190,56,B,0,2)+lignes(170,122,['chacun','peut','répondre'],11),
    'Salle d’audience : juge au centre, procureur, greffier, victime et son avocat, prévenu et son avocat');

  // ═══ 5. Sécurité ═══
  const forces=svg(212,r(0,0,340,212,'#E3EEF8')+r(0,92,170,14,'#C9C4BA')+p('M170 92Q250 82 340 94V106H170Z','#B9D08A')+[[10,50],[30,66],[52,42]].map(([x,h])=>immeuble(x,92,18,h)).join('')+immeuble(74,92,20,32,'#D9C7A3')+r(108,62,42,30,'#EFE6D2',S)+p('M104 62L129 48L154 62Z','#7C8796',S)+tx(129,76,'mairie',10.5)+r(125,80,8,12,'#6B4A2B')+maison(208,72,22,15)+maison(262,72,22,15)+arbre(244,80)+arbre(308,82)+arbre(326,84)+tx(56,18,'VILLE',12)+tx(256,34,'CAMPAGNE',12,V)
    +r(0,106,340,106,gris)+voiture(28,136,B)+voiture(203,136,'#6E8FC4')+agent(132,138,'#4C7FBF')+camion(291,138)+num(1,12,116)+num(2,108,118)+num(3,188,116)+num(4,277,116)+lignes(42,154,['police','nationale'],11.5,B)+lignes(132,154,['police','municipale'],11.5,B)+lignes(220,154,['gendarmerie','nationale'],11.5,B)+lignes(306,154,['sécurité','civile'],11.5,R)
    +lignes(42,186,['150 000','agents'],11)+lignes(132,186,['autorité','du maire'],11)+lignes(220,186,['100 000','militaires'],11)+lignes(306,186,['pompiers,','secours'],11),
    'Police nationale en ville, police municipale, gendarmerie à la campagne, sécurité civile');
  const avantApres=svg(188,r(0,0,340,188,gris)+pil(4,6,134,140,vert,V)+pil(202,6,134,140,bleu,B)+lignes(71,24,['POLICE','ADMINISTRATIVE'],12,V)+lignes(269,24,['POLICE','JUDICIAIRE'],12,B)+tx(71,58,'PRÉVENIR',12)+tx(269,58,'RECHERCHER',12)+lignes(71,80,['patrouilles','surveillance','circulation','manifestations'],11.5)+lignes(269,80,['constater','trouver les auteurs','rassembler','les preuves'],11.5)+tx(269,138,'dirigée par un magistrat',10)
    +p('M170 44L180 66L203 62L188 80L203 98L180 94L170 116L160 94L137 98L152 80L137 62L160 66Z','#F2902E',`stroke="${R}" stroke-width="2"`)+lignes(170,79,['infrac-','tion'],10.5)+fleche(12,164,328,164,N,0,4)+txh(71,182,'avant',12,V)+txh(269,182,'après',12,B),
    'Avant l’infraction, la police administrative prévient ; après, la police judiciaire recherche les auteurs');
  const vigi=svg(182,r(0,0,340,182,gris)+[[6,108,'#F6E3A1','1',['VIGILANCE'],52],[116,78,'#F0B26A','2',['SÉCURITÉ','RENFORCÉE','risque attentat'],82],[226,44,'#DD7F6E','3',['URGENCE','ATTENTAT'],116]].map(([x,y,c,n,l,h])=>r(x,y,108,h,c,S)+lignes(x+54,y+(n=='1'?32:26),l,11.5)+num(n,x+54,y-14)).join('')+fleche(18,70,150,24,R,0,3)+tx(66,20,'menace plus forte',11.5,R)+tx(170,176,'Créé en 1978, renforcé après les attentats de 2015',11.5),
    'Les trois niveaux du plan Vigipirate, du moins élevé au plus élevé');

  // ═══ 6. Défense ═══
  const quidecide=svg(206,r(0,0,340,206,gris)+pil(4,6,158,70,bleu,B)+pil(178,6,158,70,jaune,O)+gens(26,58,B,1.1)+lignes(98,24,['PRÉSIDENT','chef des armées','décide de l’emploi','du nucléaire'],11,B)+lignes(257,24,['PARLEMENT','autorise la guerre','vote le budget','de la défense'],11,O)+fleche(82,78,136,98,B,0,3.5)+fleche(258,78,204,98,O,0,3.5)
    +pil(84,100,172,30,'#DCE4D0',V)+tx(170,119,'LES ARMÉES FRANÇAISES',11.5,V)+[['le territoire',50],['la population',170],['les intérêts',290]].map(([s,x])=>fleche(170+(x-170)*.5,132,x,156,V,0,3)+pil(x-48,158,96,24,'#fff',V)+tx(x,174,s,11.5)).join('')+tx(170,198,'protégés contre toutes les menaces',11.5),
    'Le président est chef des armées, le Parlement vote le budget, les armées protègent le territoire, la population et les intérêts');
  const armees=svg(226,r(0,0,340,38,'#232B50')+r(0,38,340,92,'#BFDDF2')+p('M0 130H190Q204 150 214 226H0Z','#B9C78F',S)+p('M190 130H340V226H214Q204 150 190 130Z','#4F8FBF')+[[20,12],[70,24],[120,10],[190,20],[316,10]].map(([x,y])=>rond(x,y,1.3,'#fff')).join('')+r(250,12,14,12,'#C9C4BA',S)+r(232,14,16,8,'#4C7FBF',S)+r(266,14,16,8,'#4C7FBF',S)+p('M40 82L96 74L112 66L106 78L138 82L104 88L92 104L84 104L90 89L40 88Z','#7C8796',S)
    +r(44,160,52,16,'#6E7F4A',S)+r(56,148,26,12,'#6E7F4A',S)+lig('M82 153H116','#4A5632',4)+r(38,174,64,10,'#4A4A40','rx="5"')+[46,58,70,82,94].map(x=>rond(x,179,3.5,'#8B8376')).join('')+gens(140,186,'#5E6E3E',1)+casque(140,157,'#4A5632')
    +p('M218 164H326L314 180H230Z','#7C8796',S)+r(252,150,36,14,'#9AA5B2',S)+lig('M270 150V134M262 140H278',N,2)+lig('M300 162L316 156',N,3)+`<ellipse cx="270" cy="208" rx="36" ry="8" fill="#3A4656" stroke="#2B2B3A" stroke-width="1.5"/>`+r(264,194,12,8,'#3A4656',S)
    +num(1,22,158)+num(2,328,142)+num(3,154,70)+num(4,214,20)+tx(78,212,'armée de Terre',12)+txh(78,118,'armée de l’Air',12,B)+tx(140,24,'et de l’Espace',12,'#fff')+txh(276,128,'Marine nationale',12,B),
    'Les trois armées : Terre, Marine, Air et Espace');
  const infox=svg(200,r(0,0,340,200,gris)+pil(4,58,76,70,rose,R)+lignes(42,78,['un État','étranger','crée une','infox'],11,R)+[[134,44],[134,94],[134,144]].map(([x,y])=>fleche(82,93,x-20,y,R,0,2.5)+r(x-14,y-20,28,40,'#3A3A44','rx="5"')+r(x-11,y-15,22,29,'#fff')+tx(x,y+5,'faux',10,R)).join('')
    +[[190,30],[214,30],[190,80],[214,80],[190,130],[214,130]].map(([x,y])=>gens(x,y+24,'#8C6B3F',.85)).join('')+[44,94,144].map(y=>fleche(152,y,176,y,R,0,2.5)).join('')+lignes(284,50,['population','divisée,','élections','influencées'],11.5,R)+fleche(226,70,246,70,R,0,2.5)
    +pil(238,118,98,62,vert,V)+lignes(287,136,['VIGINUM','(2021) détecte','ces ingérences'],11,V)+lig('M236 173H134V168',V,2.5,'stroke-dasharray="5 4"')+tx(100,192,'vérifier avant de partager',11.5,B),
    'Une infox créée à l’étranger se répand sur les téléphones et influence la population ; VIGINUM la détecte');

  // ═══ 7. Environnement ═══
  const charte=svg(200,r(115,28,110,140,'#FFFDF5',S)+lignes(170,48,['CHARTE DE','L’ENVIRONNEMENT'],10,V)+tx(170,78,'2004',13,R)+lignes(170,98,['dans la','Constitution','depuis 2005'],11)+arbre(170,150)
    +pil(4,10,106,80,vert,V)+tx(57,27,'UN DROIT',12,V)+lignes(57,44,['vivre dans un','environnement','sain'],11)+pil(4,106,106,84,bleu,B)+tx(57,123,'DES DEVOIRS',12,B)+lignes(57,140,['préserver la','nature, réparer','les dommages'],11)+pil(230,44,106,104,jaune,O)+lignes(283,62,['PRINCIPE DE','PRÉCAUTION'],11.5,O)+lignes(283,94,['agir face à un','risque grave','même incertain'],11)
    +lig('M110 50L115 56M110 148L115 142M225 96H230',N,2.5),
    'La Charte de l’environnement : un droit, des devoirs, un principe de précaution');
  const police=svg(206,r(0,0,340,206,'#DDEFFA')+r(0,74,340,132,'#BFD79A')+p('M150 74Q196 110 168 146T214 206H282Q232 170 240 140T186 74Z','#5FA9D6')+p('M206 120Q226 122 240 140Q232 170 246 180L222 176Q212 150 206 120Z','#7A6A3A','opacity=".8"')+usine(258,108)+r(232,98,28,7,'#8B8376',S)
    +[[22,84],[44,78],[66,86],[92,80]].map(([x,y])=>arbre(x,y)).join('')+p('M18 168L26 148L44 142L62 150L70 168Z','#8B8376',S)+r(34,148,14,12,'#4C7FBF',S)+rond(58,162,7,'#3A3A40',S)+rond(58,162,3,'#8B8376')+lig('M24 166L36 156','#C5352B',3)
    +emoji(112,124,'🦉',20)+croix(133,112,5)+agent(112,182,'#3E6B3A')+agent(300,166,'#4C6A92')+num(1,14,136)+num(2,206,112)+num(3,90,118)+num(4,134,170)+num(5,322,150),
    'Une rivière polluée, un dépôt sauvage, une espèce protégée, un inspecteur de la biodiversité et un gendarme');
  const incendies=svg(226,r(0,0,340,226,gris)+[...Array(10)].map((_,i)=>flamme(20+i*33.3,52,.85)+(i<9?gens(20+i*33.3,78,'#6B4A2B',.62):'')).join('')+lig('M6 84V90H300V84',R,2)+tx(153,105,'environ 9 feux sur 10 : origine humaine',12,R)
    +[['1','Prévention',['débroussailler,','surveiller'],vert],['2','Lutte',['pompiers,','Canadair'],bleu],['3','Sanction',['la justice','punit'],rose],['4','Après',['reboiser,','enquêter'],jaune]].map(([n,a,l,f],i)=>pil(3+i*84.5,118,80,104,f)+num(n,43+i*84.5,133)+tx(43+i*84.5,186,a,11.5)+lignes(43+i*84.5,202,l,10.8)).join('')
    +maison(20,158,18,13)+lig('M10 172H50',V,2)+arbre(66,164)+camion(104,170)+bal(212,162,.7)+lig('M284 172V158M298 172V154M312 172V158','#7A5230',2.5)+[[284,156],[298,152],[312,156]].map(([x,y])=>rond(x,y,5,'#4F8A45')).join(''),
    'Neuf feux sur dix ont une origine humaine ; prévention, lutte, sanction, après');

  const f=(id,titre,avant,svg,legende,note)=>({id:'emc-4e-'+id,titre,avant,svg,...(legende&&{legende}),...(note&&{note})});
  return {
    libertes:[f('individuelles','Seul ou à plusieurs : classer les libertés','Libertés individuelles et libertés collectives',indivColl),f('textes','Sept textes pour protéger les libertés','Les grands textes',textes,['1789 : DDHC','1946 : Préambule de la Constitution','1948 : DUDH','1950 : CEDH (Conseil de l’Europe)','1958 : Constitution','1989 : CIDE','2000 : Charte de l’Union européenne'])],
    limites:[f('autrui','Ma liberté et celle des autres','Pourquoi limiter les libertés ?',autrui),f('ordre-public','Les quatre composantes de l’ordre public','L\'ordre public',ordre),f('equilibre','Entre liberté et sécurité','Un équilibre difficile',equilibre)],
    etatdroit:[f('droit','Le droit au-dessus de tous','Qu\'est-ce que l\'État de droit ?',sousdroit),f('pyramide','La pyramide des normes','La hiérarchie des normes',pyramide,['Bloc de constitutionnalité : Constitution de 1958, DDHC, Préambule de 1946, Charte de l’environnement','Traités internationaux et droit européen','Lois votées par le Parlement','Décrets et arrêtés']),
      f('controle','Deux moments pour contrôler une loi','Le contrôle de constitutionnalité',controle,['Avant la promulgation : président, Premier ministre, présidents des assemblées, 60 députés ou 60 sénateurs','Lors d’un procès : tout justiciable, avec la QPC (depuis 2010)'])],
    justice:[f('ordres','Deux ordres de juridiction','Deux ordres de juridiction',ordres,null,'Un crime peut aussi être jugé par une cour criminelle départementale.'),f('degres','Les degrés de juridiction','Les degrés de juridiction',degres,['L’affaire est jugée une première fois','Si une partie n’est pas d’accord','Vérifie seulement que le droit est bien appliqué']),f('proces','Qui fait quoi dans un procès pénal ?','Les acteurs d\'un procès pénal',proces,null,'Plan simplifié.')],
    securite:[f('forces','Quatre forces de sécurité intérieure','Les forces de sécurité intérieure',forces,['Surtout en ville','Sous l’autorité du maire','Surtout dans les zones rurales et périurbaines','Secours et protection face aux catastrophes'],'Effectifs approximatifs.'),f('missions','Prévenir ou rechercher','Leurs missions',avantApres),f('vigipirate','Les trois niveaux de Vigipirate','Le plan Vigipirate',vigi,['Vigilance','Sécurité renforcée, risque attentat','Urgence attentat'])],
    defense:[f('decision','Qui décide ? Qui protège ?','Défendre la souveraineté nationale',quidecide),f('armees','Les trois armées','Les forces armées',armees,['Armée de Terre','Marine nationale','Armée de l’Air et de l’Espace : dans les airs','Armée de l’Air et de l’Espace : dans l’espace']),f('infox','Comment agit la guerre informationnelle','De nouvelles menaces',infox)],
    environnement:[f('charte','Ce que dit la Charte de l’environnement','Le droit à un environnement sain',charte),f('police','Repérer les atteintes à la nature','La police de l\'environnement',police,['Dépôt sauvage de déchets','Pollution d’une rivière','Espèce protégée menacée','Inspecteur de l’OFB','Gendarme']),f('incendies','Les feux de forêt','Étude de cas : les incendies de forêt',incendies,['Avant le feu','Pendant le feu','Provoquer un feu, même sans le vouloir, est puni','Après le feu'])]
  };
})();
