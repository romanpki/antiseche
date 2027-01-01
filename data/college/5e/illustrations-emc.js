// Illustrations des cours d'EMC 5e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['emc-5e']=(function(){
  const {svg,r,p,num,S,maison,fleche,cases}=ILLU;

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
  const texteLoi=(x,y,w=40,h=48)=>r(x,y,w,h,'#F7E9C4',S)+tx(x+w/2,y+16,'LOI',12,R)+[24,31,38].map(d=>lig(`M${x+7} ${y+d}H${x+w-7}`,'#8B7A52',2)).join('');
  const tel=(x,y,w=26,h=44,ecran='#CFE6F4')=>r(x,y,w,h,'#2B2B3A','rx="5"')+r(x+3,y+5,w-6,h-12,ecran)+rond(x+w/2,y+h-3.5,1.5,'#fff');
  const mairie=(x,y,w=54)=>r(x,y-28,w,28,'#F5EFDF',S)+p(`M${x-4} ${y-28}L${x+w/2} ${y-44}L${x+w+4} ${y-28}Z`,'#9A5A48',S)+r(x+w/2-5,y-15,10,15,'#6B4A2B',S)+[7,w-16].map(d=>r(x+d,y-20,9,10,'#9CCBEA',S)).join('');
  const C7=['#4C7FB0','#A8761E','#2F7D3A','#8A5BA0','#C0504D','#3F8A8A','#6A6475'];

  // ═══ 1. Égalité femmes-hommes ═══
  const XF=a=>+(20+(a-1940)/90*304).toFixed(1);
  const frise=svg(132,r(0,0,340,132,gris)+r(XF(1944),54,XF(2024)-XF(1944),14,'#C9B3E0')+[[1,1944],[2,1965],[3,1972],[4,1975],[5,1983],[6,2000],[7,2011],[8,2024]].map(([n,a],i)=>{const h=n===4?[92,70]:[30,52],x=XF(a);return lig(`M${x} ${h[1]}V${n===4?84:38}`,R,2)+lig(`M${x} 54V68`,R,2)+n7(n,x,h[0]);}).join('')
    +lig(`M16 104H326`,N,2)+[1940,1960,1980,2000,2020].map(a=>lig(`M${XF(a)} 101V107`,N,2)+tx(XF(a),121,a,11)).join('')+tx(170,14,'80 ans pour avancer vers l’égalité',12,L),
    'Frise de 1944 à 2024 avec huit avancées des droits des femmes');

  const ecarts=svg(226,r(0,0,340,226,gris)+tx(170,18,'EN DROIT : les mêmes droits',12.5,V)+gens(54,64,'#4C7FB0',1.1)+gens(78,64,'#8A5BA0',1.1)+texteLoi(146,26,48,42)+lignes(266,44,['la loi garantit','l’égalité'],11.5,V)+fleche(140,48,96,48,V,0,3)
    +lig('M10 78H330','#B8B4C6',1.5,'stroke-dasharray="5 4"')+tx(170,96,'DANS LES FAITS : des écarts',12.5,R)
    +tx(170,113,'Gain moyen sur une année',11.5)+tx(62,132,'hommes',11.5,'#35639A','end')+r(68,120,256,17,'#4C7FB0')+tx(196,133,'100',12,'#fff')+tx(62,154,'femmes',11.5,L,'end')+r(68,142,192,17,'#8A5BA0')+tx(164,155,'environ 75',12,'#fff')+r(261,142.7,62,15.6,'none','stroke="#B3261E" stroke-width="1.5" stroke-dasharray="4 3"')+tx(292,155,'un quart',11,R)
    +tx(170,178,'Direction des grandes entreprises : la loi de 2011 impose',10.5)+tx(170,191,'au moins 40 % de femmes dans les conseils',10.5)+[...Array(10)].map((_,i)=>gens(71+i*22,221,i<4?'#8A5BA0':'#9AA3B0',.72)).join(''),
    'Égalité dans la loi, mais les femmes gagnent en moyenne environ un quart de moins sur l’année');

  // ═══ 2. Discriminations ═══
  const acte=svg(204,pil(2,2,216,200,lilas)+pil(224,2,114,200,rose)+tx(110,20,'DES IDÉES',13,L)+tx(281,20,'UN ACTE',13,R)
    +[['PRÉJUGÉ',['opinion toute faite,','avant de connaître'],4],['STÉRÉOTYPE',['image figée','d’un groupe'],110]].map(([a,l,x])=>gens(x+52,92,'#6A6475',1.15)+p(`M${x+18} 30H${x+86}Q${x+94} 30 ${x+94} 38V46Q${x+94} 54 ${x+86} 54H${x+60}L${x+54} 60L${x+50} 54H${x+18}Q${x+10} 54 ${x+10} 46V38Q${x+10} 30 ${x+18} 30Z`,'#fff',S)+tx(x+52,46,x<50?'« ils sont… »':'« tous pareils »',10.5)+tx(x+52,112,a,11.5,L)+lignes(x+52,128,l,10.5)).join('')
    +fleche(206,84,240,84,R,0,4)+r(262,42,34,50,'#9A6B3F',S)+rond(290,69,2.5,'#F2C94C')+rond(279,60,13,'#fff','stroke="#B3261E" stroke-width="4"')+lig('M270 51L288 69',R,4)+tx(281,112,'DISCRIMINATION',11,R)+lignes(281,128,['logement, emploi,','entrée refusés'],10.5)
    +pil(10,154,200,40,'#fff',L)+lignes(110,171,['elles peuvent mener à l’acte :','il faut les combattre'],11)+pil(230,154,102,40,'#fff',R)+lignes(281,171,['un délit,','puni par la loi'],11.5,R),
    'Le préjugé et le stéréotype sont des idées ; la discrimination est un acte puni par la loi');

  const aides=svg(226,r(0,0,340,226,gris)+gens(170,60,R,1.5)+tx(170,78,'la victime',12,R)+[57,170,283].map(x=>fleche(170+(x-170)*.25,84,x,104,N,0,3)).join('')
    +[['Défenseur','des droits',['il reçoit les','réclamations :','gratuit, 39 28'],bleu,B],['Police,','gendarmerie',['on y porte','plainte, puis','la justice agit'],rose,R],['Associations','',['elles aident','et informent'],vert,V]].map(([a,b,l,f,c],i)=>pil(3+i*113,106,108,116,f,c)+lignes(57+i*113,b?126:133,b?[a,b]:[a],12,c)+lignes(57+i*113,164,l,11)).join('')
    +lignes(282,34,['une discrimination','est un délit'],11.5)+lignes(60,34,['ne pas','rester seul'],11.5),
    'La victime peut s’adresser au Défenseur des droits, à la police ou à la gendarmerie, et aux associations');

  // ═══ 3. Harcèlement ═══
  const bulle=(x,y)=>p(`M${x} ${y}h18q4 0 4 4v7q0 4 -4 4h-8l-5 5v-5h-5q-4 0 -4 -4v-7q0 -4 4 -4Z`,'#fff','stroke="#B3261E" stroke-width="1.8"')+lig(`M${x+2} ${y+5}h13M${x+2} ${y+10}h9`,R,1.6);
  const criteres=svg(232,[['RÉPÉTITION',['encore','et encore'],jaune],['VOLONTÉ DE NUIRE',['ou effet','de nuire'],lilas],['DÉSÉQUILIBRE',['la victime ne peut','pas se défendre'],bleu]].map(([a,l,f],i)=>pil(3+i*113,4,108,134,f)+num(i+1,16+i*113,18)+tx(57+i*113,106,a,10.5,R)+lignes(57+i*113,121,l,10.5)).join('')
    +[0,1,2].map(i=>r(12+i*31,40,28,42,'#fff',S)+r(12+i*31,40,28,9,'#C5352B',S)+bulle(17+i*31,58)).join('')
    +gens(146,90,'#4A4650',1.3)+bulle(160,44)+gens(200,90,'#4C7FB0',1.3)+fleche(160,76,186,76,R,0,3)
    +[250,266,282].map(x=>gens(x,90,'#4A4650',1.3)).join('')+gens(320,90,'#4C7FB0',1.05)+fleche(294,70,310,70,R,0,2.5)
    +pil(3,146,334,82,vert)+gens(40,206,'#A8761E',1.3)+gens(74,206,'#3F8A8A',1.3)+lignes(206,168,['Une dispute, une seule fois,','entre deux élèves de force égale :'],11.5)+tx(206,198,'ce n’est pas du harcèlement.',12,V)+tx(57,221,'à égalité',10.5),
    'Les trois critères du harcèlement, et la différence avec une dispute ponctuelle');

  const diffusion=(()=>{const P1=[58,170,282],P2=[...Array(9)].map((_,i)=>22+i*37);
    return svg(204,r(0,0,340,204,gris)+P1.map(x=>fleche(170,48,x,70,R,0,2)).join('')+P2.map((x,i)=>fleche(P1[Math.floor(i/3)],106,x,126,R,0,2)).join('')+tel(157,4,26,42,'#F2B5AC')+P1.map(x=>tel(x-12,66,24,38,'#F2B5AC')).join('')+P2.map(x=>tel(x-9,126,18,30,'#F2B5AC')).join('')
      +tx(212,26,'1 message humiliant',11.5,N,'start')+tx(114,92,'3 partages',11.5)+tx(226,92,'puis 9',11.5)+tx(170,176,'Chacun peut être poursuivi, même pour un seul partage.',11.5,R)+tx(170,193,'Ne pas partager, c’est couper une branche.',11.5,V),
      'Un message partagé par trois personnes, puis par neuf : la diffusion est très rapide');})();

  const reflexes=svg(236,[['EN PARLER',['à un adulte','de confiance'],jaune],['GARDER',['des preuves :','captures d’écran'],bleu],['BLOQUER',['et signaler','le harceleur'],rose],['APPELER',['le 3018, gratuit','(danger : le 17)'],vert]].map(([a,l,f],i)=>{const x=3+(i%2)*168,y=3+Math.floor(i/2)*116;return pil(x,y,166,113,f)+num(i+1,x+14,y+15)+tx(x+83,y+77,a,12)+lignes(x+83,y+92,l,11.5);}).join('')
    +gens(70,68,C7[0],1.15)+gens(100,68,C7[1],1.55)+p('M28 24h26v14h-5l3 6l-10 -6h-14Z','#fff',S)+lig('M33 31h16',N,2)
    +tel(238,13,34,46,'#fff')+bulle(246,25)+lig('M228 20V8H242M282 20V8H268M228 52V64H242M282 52V64H268',B,3)
    +tel(66,128,34,52,'#fff')+gens(83,166,'#6A6475',.95)+rond(106,138,11,R)+lig('M100 138h12','#fff',3.5)
    +tel(238,128,34,52,'#fff')+tx(255,158,'3018',11.5,V)+lig('M282 142q6 8 0 20M290 136q10 14 0 32',V,2.5),
    'Quatre réflexes : en parler, garder des preuves, bloquer et signaler, appeler le 3018');

  // ═══ 4. Fraternité, solidarité ═══
  const arbreF=svg(224,r(0,0,340,224,gris)+pil(90,4,160,42,'#F3CE73',O)+tx(170,22,'FRATERNITÉ',13)+tx(170,37,'une valeur de la République',11)+fleche(170,46,170,66,N,0,3)+pil(90,68,160,42,'#9CC3E6',B)+tx(170,86,'SOLIDARITÉ',13)+tx(170,101,'la mise en pratique',11)
    +fleche(130,110,86,130,N,0,3)+fleche(210,110,254,130,N,0,3)+pil(4,132,162,88,vert,V)+pil(174,132,162,88,lilas,L)+tx(85,150,'VOLONTAIRE',12.5,V)+lignes(85,167,['aider un voisin, donner,','faire du bénévolat,','donner son sang'],11)+tx(255,150,'OBLIGATOIRE',12.5,L)+lignes(255,167,['impôts et cotisations :','État, Sécurité sociale'],11)+tx(85,212,'chacun choisit',11,V)+tx(255,212,'la loi l’organise',11,L),
    'La fraternité est la valeur, la solidarité sa mise en pratique, volontaire ou obligatoire');

  const cercles=svg(250,r(0,0,340,250,gris)+[[120,'#E1D9F0'],[98,'#CFE0F2'],[76,'#D6EACB'],[54,'#FBE7AE'],[32,'#F7CDBE']].map(([a,f])=>rond(122,126,a,f,'stroke="#8A8496" stroke-width="1.2"')).join('')+gens(122,142,N,1)
    +[['internationale','ONU, ONG',L,22],['européenne','fonds de l’UE',B,66],['nationale','Sécurité sociale',V,110],['locale','commune, CCAS',O,154],['proche','famille, voisins','#9A3B22',198]].map(([a,b,c,y],i)=>{const rr=[109,87,65,43,26][i],g=[-58,-38,-12,30,62][i]*Math.PI/180,x=122+rr*Math.cos(g),yy=126+rr*Math.sin(g);return rond(x,yy,3.5,c)+lig(`M${x.toFixed(1)} ${yy.toFixed(1)}L236 ${y+4}`,c,1.5)+pil(226,y-10,112,34,'#fff',c)+tx(282,y+4,a,11.5,c)+tx(282,y+18,b,10);}).join(''),
    'Cinq échelles de solidarité en cercles, du plus proche au plus lointain');

  // ═══ 5. Protection sociale ═══
  const piece=(x,y)=>rond(x,y,6,'#F2C94C','stroke="#8C6A10" stroke-width="1.5"');
  const caisse=svg(238,r(0,0,340,238,gris)+[['salariés',bleu,B],['employeurs',bleu,B],['impôts : CSG',jaune,O]].map(([s,f,c],i)=>pil(5+i*112,6,106,30,f,c)+tx(58+i*112,25,s,11.5,c)+fleche(58+i*112,38,170+(i-1)*40,82,c,0,3)).join('')+tx(84,64,'cotisations',11,B,'end')+[[106,60],[170,58],[234,60]].map(a=>piece(...a)).join('')
    +pil(70,84,200,44,'#9CC3E6',B)+tx(170,103,'SÉCURITÉ SOCIALE',13)+tx(170,119,'créée en 1945',11)
    +[['maladie',36,164],['famille',103,164],['vieillesse',170,164],['accidents',237,164],['autonomie',304,164]].map(([s,x,y],i)=>fleche(170+(x-170)*.55,130,x,148,V,0,2.5)+pil(x-32,150,64,82,vert,V)+tx(x,i===3?214:220,s,10.5)).join('')+tx(237,226,'du travail',10.5)
    +[36].map(x=>r(x-5,162,10,34,'#C5352B')+r(x-17,174,34,10,'#C5352B')).join('')+gens(90,202,C7[0],1.05)+gens(116,202,C7[1],1.05)+gens(103,203,C7[4],.65)
    +gens(166,202,'#6A6475',1.1)+lig('M184 202V180q0 -5 -6 -4','#6B4A2B',3)+p('M220 190a17 17 0 0 1 34 0Z','#F2C94C',S)+lig('M215 190H259','#8C6A10',3.5)+rond(300,172,5.5,'#6A6475')+lig('M300 180v11h12l4 9','#6A6475',5)+rond(301,193,11,'none','stroke="#2B2B3A" stroke-width="2.5"'),
    'Les cotisations et les impôts financent la Sécurité sociale, qui a cinq branches');

  const principe=svg(220,pil(2,2,166,216,jaune)+pil(172,2,166,216,vert)+lignes(85,20,['CHACUN COTISE','SELON SES MOYENS'],11.5,O)+lignes(255,20,['CHACUN REÇOIT','SELON SES BESOINS'],11.5,V)
    +[0,1,2].map(i=>{const x=30+i*54,n=[1,3,5][i];return gens(x,150,C7[i],1.25)+[...Array(n)].map((_,j)=>piece(x,102-j*13)).join('')+gens(x+170,150,C7[i],1.25)+[...Array([4,1,4][i])].map((_,j)=>piece(x+170,102-j*13)).join('');}).join('')
    +[['revenu','modeste'],['revenu','moyen'],['revenu','élevé']].map((l,i)=>lignes(30+i*54,166,l,10.5)).join('')+[['malade',''],['en bonne','santé'],['retraité','']].map((l,i)=>lignes(200+i*54,166,l.filter(Boolean),10.5)).join('')
    +tx(85,206,'au total : 9 pièces',11.5,O)+tx(255,206,'au total : 9 pièces',11.5,V),
    'Trois personnes cotisent 1, 3 et 5 pièces ; elles reçoivent 4, 1 et 4 pièces selon leurs besoins');

  // ═══ 6. Sécurité civile ═══
  const acteurs=svg(226,r(0,0,340,226,gris)+[['CITOYEN',['respecte les','consignes, aide'],vert,V,116],['MAIRE',['la commune'],jaune,O,94],['PRÉFET',['département,','plan ORSEC'],lilas,L,62],['ÉTAT',['moyens','nationaux'],bleu,B,30]].map(([a,l,f,c,y],i)=>{const x=4+i*84;return r(x,y,80,206-y,f,`stroke="${c}" stroke-width="1.5"`)+tx(x+40,y+(206-y)-48,a,12.5,c)+lignes(x+40,206-32,l,10.5);}).join('')
    +gens(44,145,V,.75)+mairie(105,144,46)+r(184,98,56,38,'#E4DCCB',S)+p('M180 98L212 78L244 98Z','#7C8796',S)+[190,202,214,226].map(x=>r(x,102,5,34,'#fff','stroke="#8B8376"')).join('')
    +p('M262 84L322 76L326 82L300 92L268 94Z','#F2C230',S)+p('M288 86L278 70H288L304 82Z','#C5352B',S)+[282,290,298,306].map(x=>lig(`M${x} 98l-4 16`,'#3F86BD',3)).join('')
    +lig('M20 104L240 20','#8A8496',2.5)+p('M250 16L236 15L241 27Z','#8A8496')+tx(88,40,'la crise est',11,'#5A5560')+tx(88,54,'de plus en plus grave',11,'#5A5560')+tx(170,220,'au départ : chaque citoyen est le premier acteur',11),
    'Du citoyen au maire, au préfet puis à l’État : les acteurs selon la gravité de la crise');
  const casque=(x,y,c)=>gens(x,y,c,1.25)+p(`M${x-9} ${y-36}a9 9 0 0 1 18 0h3v3h-24v-3Z`,'#D9DEE6',S);
  const volontaires=svg(134,r(0,0,340,134,gris)+tx(170,20,'Sur 10 sapeurs-pompiers en France',12.5)+[...Array(10)].map((_,i)=>casque(28+i*31.5,82,i<8?'#C5352B':'#33445F')).join('')+lig('M14 90V96H262V90',R,2.5)+lig('M268 90V96H326V90','#33445F',2.5)+tx(138,113,'environ 8 volontaires',12.5,R)+tx(138,127,'(ils ont un autre métier)',11)+tx(297,113,'2 autres',12,'#33445F'),
    'Dix sapeurs-pompiers : huit volontaires et deux autres');
  const numeros=cases([['🚑','15','SAMU : urgence médicale',bleu],['🚓','17','police, gendarmerie',lilas],['🚒','18','sapeurs-pompiers',rose],['🇪🇺','112','toutes les urgences, dans l’Union européenne',jaune],['💬','114','par SMS, si on ne peut pas entendre ou parler',vert],['📣','Je dis','qui, où, quoi, combien de victimes',gris]],3);

  // ═══ 7. Solidarité internationale ═══
  const org=svg(228,pil(2,2,166,224,bleu)+pil(172,2,166,224,vert)+tx(85,21,'L’ONU',13.5,B)+tx(255,21,'UNE ONG',13.5,V)+tx(85,37,'réunit des États',11.5)+tx(255,37,'réunit des personnes',11.5)
    +rond(85,90,40,'#fff',`stroke="${B}" stroke-width="2"`)+tx(85,94,'ONU',15,B)+[...Array(8)].map((_,i)=>{const g=i*Math.PI/4+.39,x=85+40*Math.cos(g),y=90+40*Math.sin(g);return r(x-9,y-6,18,12,['#F2C94C','#C5352B','#3F7FBD','#2F7D3A'][i%4],S)+r(x-9,y-6,6,12,['#2F7D3A','#fff','#fff','#F2C94C'][i%4],S);}).join('')
    +rond(255,90,40,'#fff',`stroke="${V}" stroke-width="2"`)+[[232,88],[255,88],[278,88],[243,116],[267,116]].map(([x,y],i)=>gens(x,y,C7[i],.9)).join('')
    +lignes(85,156,['ses agences :','OMS (santé), UNICEF (enfance),','HCR (réfugiés), PAM, FAO','(alimentation)'],10.5)+lignes(255,156,['indépendante des États :','Croix-Rouge, Médecins sans','frontières, Action contre la faim'],10.5)+tx(85,216,'financée par les États',11,B)+tx(255,216,'dons et bénévoles',11,V),
    'L’ONU réunit des États ; une ONG est une association indépendante des États');

  const aide=svg(212,r(0,0,340,212,gris)+pil(4,4,112,160,rose,R)+pil(122,4,214,160,vert,V)+tx(60,23,'URGENCE',13,R)+tx(229,23,'DÉVELOPPEMENT',13,V)
    +p('M20 92L48 48L76 92Z','#F7F2E4',S)+p('M42 92L48 70L54 92Z','#6B6459')+r(70,76,34,18,'#C9A26B',S)+lig('M87 76V94',N,1.5)+r(83,58,7,18,'#C5352B')+r(77.5,63.5,18,7,'#C5352B')
    +lignes(60,114,['nourriture, eau,','soins, abris'],11.5)+tx(60,152,'tout de suite',11.5,R)
    +r(134,58,50,36,'#F3DFC0',S)+r(131,53,56,6,'#9A5A48',S)+tx(159,75,'ÉCOLE',10.5)+r(154,80,10,14,'#6B4A2B',S)
    +r(204,82,24,12,'#B9B3A7',S)+r(212,60,8,22,'#6B7C99',S)+lig('M220 64h10v8',N,3)+lig('M212 62L198 50',N,3)+lig('M230 77v4','#3F86BD',3)+[0,1,2,3].map(i=>lig(`M${252+i*19} 94V68M${252+i*19} 80l-7 -7M${252+i*19} 80l7 -7M${252+i*19} 90l-7 -7M${252+i*19} 90l7 -7`,'#4F8A45',2.5)).join('')
    +lignes(229,114,['écoles, formation, eau,','agriculture, santé'],11.5)+tx(229,152,'pour ne plus dépendre de l’aide',11.5,V)
    +lig('M10 184H322',N,3)+p('M334 184L320 177V191Z',N)+lig('M12 177V191',R,3)+tx(20,204,'la catastrophe',11,R,'start')+tx(60,176,'court terme',11,R)+tx(229,176,'long terme',11,V),
    'L’aide d’urgence agit tout de suite, l’aide au développement agit sur le long terme');

  const part=svg(192,r(0,0,340,192,gris)+[...Array(1000)].map((_,i)=>{const x=Math.floor(i/20),y=i%20;return i<7?'':`M${(12+x*6.3).toFixed(1)} ${(10+y*6.3).toFixed(1)}h5.3v5.3h-5.3z`;}).join('').replace(/^(.*)$/s,d=>p(d,'#A9C4DE'))
    +p([0,1,2,3,4,5,6].map(y=>`M12 ${(10+y*6.3).toFixed(1)}h5.3v5.3h-5.3z`).join(''),R)+lig('M8 8H21V54H8Z',R,2)+tx(170,154,'1 000 carrés : la richesse nationale d’un pays riche',11.5)+tx(170,171,'7 carrés rouges : 0,7 %, l’aide recommandée par l’ONU',11.5,R)+tx(170,186,'Peu de pays atteignent cet objectif.',11),
    'Sept carrés sur mille : 0,7 % de la richesse nationale');

  const d=(id,titre,avant,svg,legende,note)=>({id:'emc-5e-'+id,titre,avant,svg,...(legende?{legende}:{}),...(note?{note}:{})});
  return {
    'egalite-fh':[
      d('frise','Une conquête progressive','Une conquête progressive',frise,['1944 : droit de vote et d’éligibilité des femmes','1965 : travailler et ouvrir un compte sans l’accord du mari','1972 : « à travail égal, salaire égal »','1975 : loi Veil sur l’IVG, mixité obligatoire à l’école','1983 : loi Roudy sur l’égalité professionnelle','2000 : loi sur la parité','2011 : au moins 40 % de femmes dans les conseils des grandes entreprises','2024 : liberté de recourir à l’IVG dans la Constitution']),
      d('droit-fait','Égalité en droit, égalité de fait','Des inégalités qui persistent',ecarts,null,'L’écart vient en partie du temps partiel, plus fréquent chez les femmes. À poste égal, il est de quelques pour cent.')],
    'discriminations':[
      d('idee-acte','De l’idée toute faite à l’acte puni','Préjugé, stéréotype',acte),
      d('qui-agit','Victime : à qui s’adresser ?','Qui agit contre',aides)],
    'harcelement':[
      d('criteres','Reconnaître le harcèlement','Qu\'est-ce que le harcèlement',criteres),
      d('diffusion','Pourquoi un message se répand si vite','Ce que dit la loi',diffusion,null,'Exemple : chaque personne partage à trois autres.'),
      d('reflexes','Victime : les quatre réflexes','Que faire',reflexes,null,'Témoin : ne pas rire, ne pas partager, soutenir la victime et prévenir un adulte.')],
    'fraternite-solidarite':[
      d('valeur','Fraternité ou solidarité ?','La solidarité',arbreF),
      d('echelles','Les échelles de la solidarité','Les échelles',cercles)],
    'protection-sociale':[
      d('principe','Le principe de la Sécurité sociale','La Sécurité sociale',principe,null,'Exemple imaginaire : tout ce qui est reçu a été payé par tous.'),
      d('financement','D’où vient l’argent, où va-t-il ?','Comment est-elle financée',caisse)],
    'securite-civile':[
      d('acteurs','Qui agit, selon la gravité ?','Qui fait quoi',acteurs),
      d('volontaires','Des pompiers surtout volontaires','Les numéros d\'urgence',volontaires),
      d('numeros','Les numéros d’urgence','Les numéros d\'urgence',numeros)],
    'solidarite-internationale':[
      d('onu-ong','ONU ou ONG ?','Les acteurs',org),
      d('part','0,7 %, cela fait combien ?','Les Objectifs',part),
      d('deux-aides','Urgence et développement','Deux formes',aide)]
  };
})();
