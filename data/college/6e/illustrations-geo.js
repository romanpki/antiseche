// Illustrations des cours de géographie 6e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['geo-6e']=(function(){
  const {svg,r,p,num,S,arbre,maison,fleche,etiq,emoji,xy,terre}=ILLU;
  const zone=(...a)=>ILLU.zone(...a).replace(/stroke-width="\.3"/g,'stroke-width=".06"');

  // ── Outils du fichier ──
  const N='#2B2B3A',R='#B3261E',V='#2F6239',B='#1F4F7A',O='#7A5A08';
  const tx=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const txh=(x,y,s,f=10.5,c=N)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${f}" font-weight="800" fill="${c}" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`;   // texte à halo blanc, pour les cartes
  const lignes=(x,y,l,f=11,c=N,a)=>l.map((s,i)=>tx(x,y+i*(f+2.5),s,f,c,a)).join('');
  const et=(x,y,s,f='#fff',c)=>etiq(x,y,s,Math.round(s.length*6.3+10),f,c);
  const n7=(n,x,y)=>`<circle cx="${x}" cy="${y}" r="7.5" fill="#fff" stroke="${R}" stroke-width="1.6"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${R}">${n}</text>`;
  const lig=(d,c,e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const ell=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const pil=(x,y,w,h,f,c)=>r(x,y,w,h,f,`rx="9"${c?` stroke="${c}" stroke-width="1.5"`:''}`);
  const gens=(x,y,c,k=1)=>rond(x,y-28*k,5.5*k,c)+p(`M${x-8*k} ${y}V${y-13*k}Q${x-8*k} ${y-20*k} ${x} ${y-20*k}Q${x+8*k} ${y-20*k} ${x+8*k} ${y-13*k}V${y}Z`,c);
  const gratte=(x,y,w,h,c='#9FB0C8')=>r(x,y-h,w,h,c,S)+[...Array(Math.max(1,Math.floor(h/11)-1))].map((_,i)=>lig(`M${x+4} ${y-h+9+i*11}H${x+w-4}`,'#F7E9B4',3)).join('');
  const etoile=(x,y,a,c)=>p('M'+[...Array(10)].map((_,i)=>{const g=i*Math.PI/5-Math.PI/2,q=i%2?a*.42:a;return `${(x+q*Math.cos(g)).toFixed(1)} ${(y+q*Math.sin(g)).toFixed(1)}`;}).join('L')+'Z',c,'stroke="#fff" stroke-width="1"');
  const palmier=(x,y,h)=>lig(`M${x} ${y}Q${x+3} ${y-h/2} ${x} ${y-h}`,'#8A5F36',4)+[[-20,8],[-17,-5],[-7,-12],[7,-12],[17,-5],[20,8]].map(([a,b])=>lig(`M${x} ${y-h}Q${x+a*.6} ${y-h+b-7} ${x+a} ${y-h+b}`,'#3F8A45',4)).join('')+rond(x-3,y-h+4,2.5,'#B5651D')+rond(x+3,y-h+5,2.5,'#B5651D');
  const bateau=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M0 0H70L82 9L70 18H0Z','#8C3B33',S)}${[0,1,2,3,4].map(i=>[0,1].map(j=>r(14+i*10,2+j*7.5,9,6,['#3F6FA8','#D99A2B','#2F7D3A','#C5352B','#8A5BA0'][(i+j*2)%5],'stroke="#fff" stroke-width=".6"')).join('')).join('')}${r(3,3,8,12,'#fff',S)}</g>`;
  const usine=(x,y)=>r(x,y-18,46,18,'#C9C4BA',S)+p(`M${x} ${y-18}V${y-27}L${x+15} ${y-18}V${y-27}L${x+30} ${y-18}V${y-27}L${x+46} ${y-18}Z`,'#8B95A3',S)+r(x+36,y-40,6,20,'#9A5A48',S);

  // ── Cartes ──
  const P=xy, ENTIER=194;
  const bouts=MONDE.France.split('M').slice(1),HEXA='M'+bouts.slice(1).join('M'),GUYANE='M'+bouts[0];
  const pays=(d,c)=>p(d,c,'stroke="#fff" stroke-width=".3"');
  const ANT='M'+[[-180,-78],[-150,-76],[-120,-74],[-100,-73],[-75,-73],[-64,-66],[-58,-63.5],[-60,-71],[-45,-78],[-25,-76],[-10,-71],[10,-70],[40,-69],[55,-66.5],[75,-69],[90,-67],[110,-66.5],[135,-66.5],[150,-69],[168,-72],[165,-78],[180,-78],[180,-90],[-180,-90]].map(a=>P(...a).join(' ')).join('L')+'Z';
  const AFR=['Tanzania','W. Sahara','Dem. Rep. Congo','Somalia','Kenya','Sudan','Chad','South Africa','Lesotho','Zimbabwe','Botswana','Namibia','Senegal','Mali','Mauritania','Benin','Niger','Nigeria','Cameroon','Togo','Ghana',"Côte d'Ivoire",'Guinea','Guinea-Bissau','Liberia','Sierra Leone','Burkina Faso','Central African Rep.','Congo','Gabon','Eq. Guinea','Zambia','Malawi','Mozambique','eSwatini','Angola','Burundi','Madagascar','Gambia','Tunisia','Algeria','Eritrea','Morocco','Egypt','Libya','Ethiopia','Djibouti','Somaliland','Uganda','Rwanda','S. Sudan'];
  const AME=['Canada','United States of America','Argentina','Chile','Haiti','Dominican Rep.','Bahamas','Falkland Is.','Greenland','Mexico','Uruguay','Brazil','Bolivia','Peru','Colombia','Panama','Costa Rica','Nicaragua','Honduras','El Salvador','Guatemala','Belize','Venezuela','Guyana','Suriname','Ecuador','Puerto Rico','Jamaica','Cuba','Paraguay','Trinidad and Tobago'];
  const OCE=['Fiji','Papua New Guinea','Vanuatu','New Caledonia','Solomon Is.','New Zealand','Australia'];
  const EUR=['Norway','Sweden','Belarus','Ukraine','Poland','Austria','Hungary','Moldova','Romania','Lithuania','Latvia','Estonia','Germany','Bulgaria','Greece','Albania','Croatia','Switzerland','Luxembourg','Belgium','Netherlands','Portugal','Spain','Ireland','Italy','Denmark','United Kingdom','Iceland','Slovenia','Finland','Slovakia','Czechia','Bosnia and Herz.','Macedonia','Serbia','Montenegro','Kosovo'];
  const connus=new Set([...AFR,...AME,...OCE,...EUR,'France','Russia','Fr. S. Antarctic Lands']);
  const ASI=Object.keys(MONDE).filter(k=>!connus.has(k));
  const planis=(zones,dessus,alt,fond)=>svg(ENTIER,r(0,0,340,ENTIER,'#CFE6F4')+terre(zones,fond)+dessus,alt);
  const dansZone=([lonO,latN,lonE],c)=>{const [a,b]=P(lonO,latN),k=340/(P(lonE,latN)[0]-a);return `<g transform="scale(${k.toFixed(3)}) translate(${-a} ${-b})">${c}</g>`;};
  const trace=(l,pos)=>'M'+l.map(q=>pos(...q).join(' ')).join('L');

  // ═══ 1. Se repérer ═══
  // La Russie est coupée à 60° Est : ouest en Europe, est en Asie.
  const xOural=P(60,0)[0];
  const continents=planis({'#E8B45A':AFR,'#8DBB6C':AME,'#C79BC9':OCE,'#7E9FD0':EUR,'#E0907F':ASI},
    p(MONDE.Russia,'#E0907F')+`<svg x="185" y="0" width="${xOural-185}" height="60" viewBox="185 0 ${xOural-185} 60" style="width:${xOural-185}px;height:60px;max-width:none;margin:0;border-radius:0">${p(MONDE.Russia,'#7E9FD0')}</svg>`+pays(HEXA,'#7E9FD0')+pays(GUYANE,'#8DBB6C')+p(ANT,'#F4F6F8','stroke="#8A9AA8" stroke-width=".8"')
    +[['Amérique',75,45],['Amérique',112,107],['Afrique',189,82],['Europe',192,37],['Asie',258,42],['Océanie',300,122],['Antarctique',190,188]].map(([s,x,y])=>txh(x,y,s,11)).join('')
    +[['océan','Pacifique',32,88],['océan','Atlantique',137,62],['océan','Indien',242,112]].map(([a,b,x,y])=>tx(x,y,a,10.5,B)+tx(x,y+12,b,10.5,B)).join('')+txh(276,10,'océan Arctique',10.5,B)+tx(60,160,'océan Austral',10.5,B),
    'Planisphère des six continents et des cinq océans');

  const yL=l=>P(0,l)[1];
  const reperes=planis({},p(ANT,'#DCD6C6')
    +r(0,yL(23.4),340,yL(-23.4)-yL(23.4),'#E8743B','opacity=".28"')+[[90,66.6],[-66.6,-90]].map(([a,b])=>r(0,Math.max(0,yL(a)),340,yL(b)-Math.max(0,yL(a)),'#2F6FB0','opacity=".25"')).join('')
    +lig(`M0 ${yL(0)}H340`,R,2.2)+[23.4,-23.4].map(l=>lig(`M0 ${yL(l)}H340`,'#9A4A12',1.5,'stroke-dasharray="6 4"')).join('')+[66.6,-66.6].map(l=>lig(`M0 ${yL(l)}H340`,B,1.5,'stroke-dasharray="2 4"')).join('')+lig(`M170 0V${ENTIER}`,V,2)
    +n7(1,12,yL(0))+n7(2,12,yL(23.4))+n7(3,12,yL(-23.4))+n7(4,12,yL(66.6))+n7(4,12,yL(-66.6))+n7(5,170,182)
    +[['zone froide',10],['zone tempérée',46],['zone chaude',86],['zone tempérée',146],['zone froide',182]].map(([s,y])=>txh(296,y+4,s)).join('')
    +rond(...P(2.35,48.86),3,R,'stroke="#fff"')+lig(`M${P(2.35,48.86).join(' ')}L140 50`,N,1)+et(116,50,'Paris')+et(108,66,'49° N, 2° E'),
    'Planisphère avec équateur, tropiques, cercles polaires, méridien de Greenwich et zones climatiques');

  const [vx,vy]=[176,46];
  const echelle=svg(178,pil(2,2,164,174,'#FFF6DF')+pil(174,2,164,174,'#E8F0FA')+tx(84,20,'GRANDE échelle',13,O)+tx(256,20,'PETITE échelle',13,B)+tx(84,35,'un quartier',11)+tx(256,35,'le monde',11)
    +r(10,vy,148,82,'#E4E8D4',S)+lig('M12 84H156M58 48V126M112 48V126','#fff',8)+[[14,52],[32,52],[66,52],[86,52],[120,52],[138,52],[14,94],[36,94],[120,94],[120,110],[138,94]].map(([a,b])=>r(a,b,13,12,'#B98A6B','stroke="#6B4A2B"')).join('')+r(66,92,38,30,'#8DB26F')+arbre(76,110)+arbre(94,110)+r(28,112,22,10,'#6A9CC4',S)
    +`<svg x="182" y="${vy}" width="148" height="82" viewBox="0 -14 340 188" style="width:148px;height:82px;max-width:none;margin:0;border-radius:0">${r(0,-20,340,200,'#CFE6F4')}${terre({})}${p(HEXA,R)}</svg>`+r(182,vy,148,82,'none',S)
    +lignes(84,146,['petit espace,','beaucoup de détails'],11.5,O)+lignes(256,146,['grand espace,','peu de détails'],11.5,B),
    'Un plan de quartier à grande échelle et un planisphère à petite échelle');

  // ═══ 2. Métropoles ═══
  const ZM=[-125,62,155,-34];
  const villes=zone(ZM,{},pos=>[['New York',-74,40.7,32,3,1],['Londres',-.1,51.5,-27,-2,1],['Paris',2.35,48.86,23,4,1],['Tokyo',139.7,35.7,-4,-11,2],['Jakarta',106.8,-6.2,6,16],['Delhi',77.2,28.6,-6,-8],['Shanghai',121.5,31.2,14,13],['Dacca',90.4,23.8,8,15],['Mumbai',72.9,19,-20,14],['São Paulo',-46.6,-23.5,37,3],['Mexico',-99.1,19.4,2,16],['Le Caire',31.2,30,8,14],['Lagos',3.4,6.5,-2,16]].map(([s,a,b,dx,dy,k])=>{const q=pos(a,b);
      return (k!==1?rond(...q,k?7.5:4.5,k?'#F2C230':N,'stroke="#fff" stroke-width="1.2"'):'')+(k?etoile(...q,k===2?6:7,R):'')+txh(q[0]+dx,q[1]+dy+3,s);}).join(''),'Carte des métropoles mondiales et de villes de plus de dix millions d’habitants')
    +`<div class="illu-cles"><span><svg viewBox="0 0 16 16" style="display:inline-block;width:16px;height:16px;margin:0 4px 0 0;vertical-align:-3px">${etoile(8,8,7,R)}</svg>métropole mondiale</span><span><svg viewBox="0 0 16 16" style="display:inline-block;width:16px;height:16px;margin:0 4px 0 0;vertical-align:-3px">${rond(8,8,5,N)}</svg>ville très peuplée (mégapole)</span></div>`;

  const croquis=svg(312,r(0,0,340,104,'#E6F1FA')+r(0,96,340,10,'#CFE0BE')
    +maison(12,82,16,14)+arbre(42,88)+maison(54,82,16,14)+maison(262,82,16,14)+arbre(292,88)+maison(306,82,16,14)
    +r(96,66,16,30,'#D9C7A8',S)+r(116,58,16,38,'#D9C7A8',S)+[[100,72],[106,72],[100,82],[106,82],[120,64],[126,64],[120,76],[126,76]].map(([x,y])=>r(x-1,y,4,5,'#6A9CC4')).join('')+r(231,70,16,26,'#D9C7A8',S)+[[234,76],[241,76],[234,85],[241,85]].map(([x,y])=>r(x,y,4,5,'#6A9CC4')).join('')
    +[[142,26],[158,30],[174,24],[189,27]].map(([x,h],i)=>r(x,96-h,i===2?13:14,h,'#E0B89A',S)+p(`M${x-1} ${96-h}L${x+7} ${88-h}L${x+15} ${96-h}Z`,'#9A5A48',S)).join('')+gratte(206,96,10,76)+gratte(217,96,10,62)
    +r(0,112,340,200,'#DCEBC8')+rond(170,210,80,'#F3D9A4',S)+rond(170,210,31,'#D98B62',S)+r(206,194,20,26,'#5A6F94',S)
    +lig('M0 210H139M201 210H340M170 112V179M170 241V312','#fff',6)+lig('M0 210H340M170 112V312','#8B8C94',2)
    +r(206,194,20,26,'#5A6F94',S)+[[24,150],[60,182],[40,262],[86,290],[290,150],[262,128],[306,256],[262,288]].map(([x,y])=>[[0,0],[9,3],[3,9]].map(([a,b])=>r(x+a,y+b,6,6,'#9A5A48')).join('')).join('')
    +[[-.8,-.6],[.8,-.6],[.8,.6],[-.8,.6]].map(([a,b])=>fleche(170+a*84,210+b*84,170+a*110,210+b*110,'#8A4A00',0,3)).join('')
    +lig('M90 104V206M250 104V206','#8A8496',1.2,'stroke-dasharray="4 4"')
    +fleche(46,203,136,203,'#5B2C83',0,2.5)+fleche(136,217,46,217,'#5B2C83',0,2.5)
    +num(1,170,210)+num(2,238,182)+num(3,170,270)+num(4,312,178)+num(5,64,132)+num(6,24,210),
    'Coupe et plan d’une métropole : centre, quartier d’affaires, banlieue, espace périurbain');

  const taudis=(x,y,w,h,c)=>r(x,y-h,w,h,c,S)+p(`M${x-2} ${y-h}L${x+w+2} ${y-h-4}V${y-h-1}L${x-2} ${y-h+3}Z`,'#8B95A3',S)+r(x+w*.35,y-h*.6,5,h*.6,'#4A3A2C');
  const TC=['#C9A27C','#A8B3B8','#D2B48C','#B98A6B','#9DB0A0'];
  const contraste=svg(206,r(0,0,340,150,'#E6EEF4')+gratte(196,126,26,92)+gratte(226,126,24,110,'#8FA6C4')+gratte(254,126,30,80)+gratte(288,126,24,102,'#8FA6C4')+gratte(315,126,22,72)
    +[0,1,2].map(j=>[...Array(7)].map((_,i)=>taudis(4+i*24+(j%2)*5,94+j*17,20,14+(i*3+j)%4,TC[(i*2+j)%5])).join('')).join('')
    +r(0,128,340,22,'#8B8C94')+lig('M6 139H336','#fff',2,'stroke-dasharray="10 8"')+lig('M188 20V126',R,2.5,'stroke-dasharray="6 5"')
    +r(0,150,340,56,'#FBFAFF')+tx(92,167,'Bidonville',13,R)+lignes(92,182,['logements précaires, souvent','sans eau courante ni égouts'],10.5)+tx(264,167,'Quartier d’affaires',13,B)+lignes(264,182,['bureaux modernes,','gratte-ciel'],10.5),
    'Un bidonville aux logements serrés tout près de gratte-ciel de bureaux');

  // ═══ 3. Ville de demain ═══
  const piliers=svg(236,r(0,0,340,236,'#F3F6FB')+p('M10 62L170 8L330 62Z','#E9DDBF',S)+tx(170,40,'Développement',13)+tx(170,55,'durable',13)
    +[['environnemental','🌳',['protéger la','nature, réduire','la pollution'],10,'#DCEBC8',V],['social','🏠',['un logement','et des services','pour tous'],118,'#E3EEF8',B],['économique','💼',['créer des','emplois et','des richesses'],226,'#FFF0CC',O]].map(([a,e,l,x,f,c])=>r(x,64,104,10,'#D8CFBC',S)+r(x+3,74,98,134,f,S)+r(x,208,104,10,'#D8CFBC',S)+emoji(x+52,106,e,26)+tx(x+52,130,a,11.5,c)+lignes(x+52,152,l,11)).join('')+r(2,218,336,12,'#CFC7B5',S),
    'Un temple porté par trois piliers : environnemental, social, économique');

  const arbr=(x,y)=>r(x-1.5,y-10,3,10,'#7A5230')+rond(x,y-15,8,'#4F8A45');
  const chaleur=svg(208,r(0,0,340,208,'#FDF6EA')+lig('M0 88H340','#D9CDB4',1,'stroke-dasharray="3 4"')
    +p('M14 82C50 80 64 72 88 54S136 26 158 26S194 40 206 54S228 62 240 54S266 62 284 76S320 82 336 82V104H14Z','#E8743B','opacity=".25"')+lig('M14 82C50 80 64 72 88 54S136 26 158 26S194 40 206 54S228 62 240 54S266 62 284 76S320 82 336 82',R,3)
    +fleche(14,100,14,14,N,0,2)+tx(22,18,'plus chaud',11,N,'start')+tx(22,100,'moins chaud',11,N,'start')+tx(156,18,'îlot de chaleur',12.5,R)+fleche(222,36,220,54,V,0,2)+tx(246,31,'il fait plus frais',11,V)
    +r(0,166,340,42,'#FBFAFF')+r(0,162,74,6,'#8DB26F')+r(74,162,126,6,'#8B8C94')+r(200,162,46,6,'#6FA85B')+r(246,162,40,6,'#8B8C94')+r(286,162,54,6,'#8DB26F')
    +arbr(14,162)+arbr(60,162)+maison(28,148,18,14)+r(84,138,20,24,'#D9C7A8',S)+gratte(110,162,20,42)+gratte(134,162,20,50)+gratte(158,162,20,46)+gratte(181,162,16,36)+[210,223,236].map(x=>arbr(x,162)).join('')+r(251,142,14,20,'#D9C7A8',S)+r(268,146,14,16,'#D9C7A8',S)+arbr(296,162)+arbr(328,162)+maison(304,150,14,12)
    +[['campagne',36],['ville bétonnée',138],['parc',223],['campagne',313]].map(([s,x])=>tx(x,184,s,10.3)).join('')+lig('M200 172V200M246 172V200M74 172V200M286 172V200','#C9C4D4',1)+tx(138,199,'sols et murs chauds',10.5,R)+tx(223,199,'arbres',10.5,V),
    'Courbe de température : basse à la campagne, haute en ville, plus basse au-dessus du parc');

  const im=(x,y,neuf)=>r(x,y,17,15,neuf?'#fff':'#B98A6B',neuf?`stroke="${R}" stroke-width="2.5"`:'stroke="#6B4A2B"')+(neuf?lig(`M${x+5} ${y+7.5}H${x+12}M${x+8.5} ${y+4}V${y+11}`,R,2):'');
  const champ=(x,y)=>r(x,y,48,27,'#E9D27A','stroke="#8C7A3C"')+[1,2,3,4,5,6,7].map(i=>lig(`M${x+i*6} ${y+2}V${y+25}`,'#B79A3E',1)).join('');
  const scene=(x,friche)=>r(x,44,158,118,'#E4E8D4',S)+[0,1,2,3].map(j=>[0,1,2,3].map(i=>(i>0&&i<3&&j>0&&j<3)?'':im(x+6+i*23,50+j*28)).join('')).join('')
    +(friche?[0,1].map(j=>[0,1].map(i=>im(x+29+i*23,78+j*28,1)).join('')).join(''):r(x+27,75,44,49,'#A99B86','stroke="#6B5A45" stroke-dasharray="4 3"')+[[34,84],[52,94],[40,108],[60,114],[58,82]].map(([a,b])=>lig(`M${x+a} ${b}l4 5M${x+a+5} ${b}l-4 5`,'#6B5A45',1.5)).join(''))
    +[0,1,2,3].map(j=>!friche&&(j===1||j===2)?[0,1].map(i=>im(x+110+i*22,54+j*29,1)).join(''):champ(x+105,48+j*29)).join('');
  const friche=svg(208,r(0,0,340,208,'#FBFAFF')+tx(83,18,'La ville s’étale',13,R)+tx(83,34,'sur les champs',11)+tx(257,18,'La ville se densifie',13,V)+tx(257,34,'sur une friche',11)+scene(4,0)+scene(178,1)
    +lignes(83,178,['2 champs perdus,','la friche reste vide'],11,R)+lignes(257,178,['4 champs gardés,','la friche est réutilisée'],11,V),
    'Deux plans : quatre bâtiments neufs sur les champs, ou quatre bâtiments neufs sur une friche');

  // ═══ 4. Contraintes ═══
  const alea=n=>((Math.sin(n*127.1)*43758.5453)%1+1)%1;
  const densite=svg(238,r(0,0,340,238,'#FBFAFF')+tx(83,16,'France métropolitaine',12)+tx(257,16,'Espace peu peuplé',12)
    +r(8,24,150,150,'#FFF0CC',S)+[...Array(120)].map((_,i)=>rond((8+12.5*(i%12)+6.2+(alea(i+1)-.5)*5).toFixed(1),(24+15*Math.floor(i/12)+7.5+(alea(i+300)-.5)*7).toFixed(1),2.6,R)).join('')
    +r(182,24,150,150,'#FFF0CC',S)+[[200,46],[236,76],[300,40],[318,92],[268,104],[206,112],[246,142],[300,150],[196,160],[274,58]].map(([x,y])=>rond(x,y,2.6,R)).join('')
    +tx(83,191,'120 hab./km²',13,R)+tx(257,191,'10 hab./km²',13,R)+r(8,202,324,30,'#EEEAF7','rx="8"')+tx(170,221,'66 000 000 hab. ÷ 550 000 km² = 120 hab./km²',11.5),
    'Deux carrés d’un kilomètre carré : cent vingt points à gauche, dix points à droite');

  const tache=(a,b,rx,ry,c,o='')=>ell(...P(a,b),rx,ry,c,`opacity=".72" ${o}`);
  const contraintes=svg(160,r(0,0,340,160,'#CFE6F4')+terre({})
    +tache(10,23,27,8,'#E8A23B')+tache(47,23,9,7,'#E8A23B')+tache(-100,66,30,8,'#7FA8DC')+tache(-42,73,13,10,'#7FA8DC')+tache(105,65,42,9,'#7FA8DC')
    +tache(85,31,12,4,'#8A6A4C')+tache(9,46,5,3,'#8A6A4C')+`<ellipse cx="103" cy="112" rx="4" ry="26" fill="#8A6A4C" opacity=".72"/>`+tache(-61,-4,11,9,'#3F8A45')+tache(22,0,9,7,'#3F8A45')
    +[[1,10,23],[1,47,23],[2,-100,66],[2,-42,73],[2,105,65],[3,85,31],[3,9,46],[3,-71,-22],[4,-61,-4],[4,22,0]].map(([n,a,b])=>n7(n,...P(a,b))).join('')
    +[['Sahara',176,82],['Arabie',222,82],['Grand Nord canadien',62,38],['Groenland',146,26],['Sibérie',270,37],['Himalaya',258,73],['Alpes',160,42],['Andes',80,122],['Amazonie',140,110],['bassin du Congo',206,108]].map(([s,x,y])=>txh(x,y,s,10)).join(''),
    'Planisphère des déserts chauds, déserts froids, hautes montagnes et forêts équatoriales');

  const oasis=svg(226,r(0,0,340,118,'#FBEBC8')+rond(304,28,14,'#F7CF55','stroke="#C48F1C" stroke-width="1.5"')+p('M0 118V84Q34 62 70 92T112 118Z','#E3B566',S)+p('M268 118Q300 84 340 92V118Z','#E3B566',S)
    +r(0,118,340,108,'#D9A866')+p('M0 118H340V126H0Z','#C28F4E')+p('M0 186Q90 170 180 178T340 176V208Q200 214 0 208Z','#5FA3D3')+[[30,150],[80,160],[220,150],[300,158],[140,222],[260,222]].map(([x,y])=>ell(x,y,7,3,'#BE8D50')).join('')
    +r(190,102,20,92,'#5A4A3A')+r(193,150,14,42,'#8CC3E8')+r(186,104,28,14,'#C9B28C',S)+lig('M188 104V84H212V104M200 84V150','#6B4A2B',2.5)
    +palmier(122,118,64)+palmier(160,118,56)+[106,116,128,138,148,170].map(x=>lig(`M${x-4} 118q0 -8 -3 -10M${x} 118V106M${x+4} 118q0 -8 3 -10`,'#3F7A35',2.5)).join('')
    +[[226,94,24],[252,98,20]].map(([x,y,w])=>r(x,y,w,118-y,'#D8A878',S)+r(x+w/2-3,106,6,12,'#6B4A2B')).join('')+r(230,99,5,5,'#6B4A2B')
    +num(1,60,192)+num(2,222,142)+num(3,140,42)+num(4,92,104)+num(5,252,82),
    'Coupe d’une oasis : nappe souterraine, puits, palmiers, cultures à l’ombre et maisons');

  // ═══ 5. Agricole ═══
  const CC=['#C9B458','#8DB26F','#E0C97A','#A9C27A','#B79A5E','#7FA862'];
  const pivot=(x,y,a)=>r(x-a-3,y-a-3,2*a+6,2*a+6,'#D2B98A')+rond(x,y,a,'#3F8A45',S)+lig(`M${x} ${y}L${x+a*.7} ${y-a*.7}`,'#fff',2)+rond(x,y,2.5,'#fff');
  const damier=svg(200,[0,1,2].map(j=>[0,1,2,3,4].map(i=>r(i*68,j*66.7,68,66.7,CC[(i*2+j*3)%6])).join('')).join('')
    +[[34,33.3],[102,33.3],[238,100],[306,100],[102,166.7]].map(([x,y])=>pivot(x,y,28)).join('')+[[2,0],[4,0],[0,1],[1,1],[3,2],[4,2]].map(([i,j])=>[1,2,3,4,5,6].map(k=>lig(j%2?`M${i*68+6} ${(j*66.7+k*9.5).toFixed(1)}h56`:`M${i*68+k*9.7} ${j*66.7+6}v54`,'#7A6A30',1,'opacity=".5"')).join('')).join('')
    +lig('M0 66.7H340M0 133.4H340M68 0V200M136 0V200M204 0V200M272 0V200','#F3EBD6',3)
    +r(150,146,40,40,'#CDBB8C')+r(154,150,18,11,'#9A5A48',S)+r(176,150,9,20,'#8B95A3',S)+rond(160,175,6,'#D5D9DE',S)+rond(174,178,5,'#D5D9DE',S)+arbre(184,184)
    +num(1,170,33)+num(2,255,82)+num(3,198,166),
    'Vue du ciel : champs en damier, cercles verts irrigués et une ferme isolée');

  const jauge=(x,y,n,c)=>[...Array(8)].map((_,i)=>r(x+i*17.5,y,15,12,i<n?c:'#fff','stroke="#8A8496" stroke-width="1"')).join('');
  const intensif=svg(222,[[2,'#F3F6E6','Intensive',R,7,7],[174,'#F3F6E6','Extensive',B,2,2]].map(([x,f,s,c,a,b],k)=>pil(x,2,164,218,f)+tx(x+82,20,'Agriculture',11)+tx(x+82,35,s.toLowerCase(),14,c)
      +r(x+12,44,140,78,k?'#C9D89A':'#DDBF58',S)+(k?[[30,60],[70,92],[112,64],[132,104],[38,106],[92,58]].map(([a,b])=>lig(`M${x+a-4} ${b}l-2 -7M${x+a} ${b}v-9M${x+a+4} ${b}l2 -7`,'#4F8A45',1.6)).join('')+emoji(x+94,108,'🐄',26)
        :[...Array(13)].map((_,i)=>lig(`M${x+18+i*10.7} 48V118`,'#8C7A1E',3,'stroke-dasharray="2 3"')).join('')+r(x+44,64,76,34,'#DDBF58')+emoji(x+82,92,'🚜',30))
      +tx(x+82,140,'moyens par hectare',11)+jauge(x+12,146,a,'#7B6BA8')+tx(x+82,178,'production par hectare',11)+jauge(x+12,184,b,'#4F8A45')+tx(x+82,212,k?'peu, sur de grands espaces':'beaucoup sur chaque hectare',10.5,c)).join(''),
    'Deux champs de même taille : agriculture intensive avec beaucoup de moyens, extensive avec peu de moyens');

  const nords=svg(206,pil(2,2,164,202,'#EEF3FB')+pil(174,2,164,202,'#FDF3E4')+tx(84,20,'« Nords »',13.5,B)+tx(256,20,'« Suds »',13.5,O)
    +r(10,30,148,104,'#DDBF58',S)+[...Array(13)].map((_,i)=>lig(`M${16+i*11.3} 34V130`,'#B79A3E',1.5)).join('')+r(56,64,54,34,'#DDBF58')+emoji(84,92,'🚜',32)
    +[0,1,2].map(j=>[0,1,2,3].map(i=>r(182+i*37,30+j*34.7,37,34.7,['#8DB26F','#C9B458','#A9C27A','#D9C27A','#6FA85B'][(i*2+j)%5],S)+gens(200+i*37,61+j*34.7,['#7A3B2E','#2F4A7A','#4A3A6A'][(i+j)%3],.72)).join('')).join('')
    +lignes(84,152,['grandes parcelles','très mécanisées,','peu de travailleurs,','campagnes peu peuplées'],11)+lignes(256,152,['petites parcelles,','travail souvent à la main,','beaucoup de travailleurs,','campagnes plus denses'],11),
    'Une grande parcelle avec un seul tracteur et la même surface découpée en douze petites parcelles cultivées à la main');

  // ═══ 6. Littoral portuaire ═══
  const bloc=(x,y,c,o=S)=>r(x,y,30,16,c,o)+[7,13,19,25].map(a=>lig(`M${x+a-2} ${y+3}v10`,'#fff',1,'opacity=".6"')).join('');
  const maritime=svg(186,r(0,0,340,186,'#E6F1FA')+tx(170,18,'Sur 10 parts de marchandises échangées dans le monde',11.5)
    +r(0,112,246,40,'#7DB4D8')+p('M10 94H212L230 94L214 128H24Z','#8C3B33',S)+r(16,48,22,46,'#fff',S)+[54,62,70].map(y=>r(20,y,14,4,'#6A9CC4')).join('')
    +[0,1,2,3].map(i=>bloc(50+i*35,78,['#3F6FA8','#B0741A','#2F7D3A','#8A5BA0'][i])+bloc(50+i*35,60,['#2F7D3A','#8A5BA0','#3F6FA8','#B0741A'][i])).join('')+r(102,42,30,16,'#fff',`stroke="${N}" stroke-width="1.5" stroke-dasharray="4 3"`)+tx(117,54,'?',12)
    +lig('M0 130q10 -6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0','#fff',2)
    +r(246,112,94,40,'#CFE0BE')+lig('M246 114H340','#8B8C94',5)+bloc(272,91,'#C5352B')+r(304,95,13,12,'#D99A2B',S)+r(268,107,50,3,'#4A4036')+[276,290,311].map(x=>rond(x,111,4,N)).join('')
    +tx(124,168,'8 à 9 parts par la mer',13,B)+tx(290,168,'le reste',12)+tx(290,181,'autrement',11),
    'Un navire porte huit parts et une part en pointillés, un camion porte la dixième');

  const cuve=(x,y)=>rond(x,y,9,'#D5D9DE',S)+rond(x,y,4,'none','stroke="#8B95A3"');
  const grue=(x,y)=>r(x,y-18,5,36,'#D9A02B',S)+r(x-3,y-3,11,6,'#8A5A00');
  const zip=svg(262,r(0,0,340,262,'#E4E8D4')+p('M0 0H340V62H214V112H176V62H0Z','#7DB4D8')+lig('M0 62H176V112H214V62H340','#4A4036',3)
    +bateau(16,30,1)+`<g transform="translate(204 58) rotate(90) scale(.55)">${p('M0 0H70L82 9L70 18H0Z','#3A4A5C',S)}${[14,30,46].map(x=>rond(x,9,5,'#D5D9DE')).join('')}</g>`
    +grue(30,60)+grue(62,60)+grue(94,60)
    +[0,1,2,3,4,5].map(i=>[0,1].map(j=>r(14+i*18,84+j*11,16,9,['#3F6FA8','#D99A2B','#2F7D3A','#C5352B','#8A5BA0'][(i*2+j)%5],S)).join('')).join('')
    +cuve(232,80)+cuve(254,80)+cuve(232,102)+cuve(254,102)+usine(278,108)+usine(280,156)+usine(224,156)
    +[0,1,2].map(i=>r(16+i*36,122,30,16,'#B8B2C8',S)+lig(`M${16+i*36} 130h30`,'#8A8496',1)).join('')
    +p('M150 62H168V112Q166 150 176 190T168 262H150Q158 220 154 190T150 112Z','#7DB4D8')
    +lig('M130 110V262','#fff',7)+lig('M130 110V262','#C0504D',3)+lig('M188 124V262','#4A4036',5)+lig('M188 124V262','#fff',3,'stroke-dasharray="4 4"')
    +r(10,166,102,72,'#F3D9A4',S)+[0,1,2,3,4].map(i=>[0,1,2].map(j=>r(16+i*19,172+j*22,13,15,'#B98A6B','stroke="#6B4A2B"')).join('')).join('')
    +fleche(212,190,212,240,V,0,4)+lignes(224,206,['vers','l’arrière-pays'],12,V,'start')+tx(88,18,'mer',13,B)+tx(270,36,'mer',13,B)
    +num(1,130,84)+num(2,274,92)+num(3,268,178)+num(4,72,152)+num(5,146,226)+num(6,61,202),
    'Plan d’un port : terminal à conteneurs, terminal pétrolier, usines, entrepôts, axes de transport et ville');

  const ZP=[-12,60,142,-8],ZE=[-9,55.5,17,42.2];
  const point=(q,a=5,c=R)=>rond(...q,a,c,'stroke="#fff" stroke-width="1.5"');
  const ports=zone(ZP,{'#F0C987':['China','South Korea','Singapore'].filter(k=>MONDE[k])},pos=>{const a=pos(ZE[0],ZE[1]),b=pos(ZE[2],ZE[3]);return r(a[0],a[1],+(b[0]-a[0]).toFixed(1),+(b[1]-a[1]).toFixed(1),'none',`stroke="${R}" stroke-width="2"`)+txh(50,58,'carte ci-dessous',10.5,R)
      +[['Shanghai',121.5,31.2,-32,4,6],['Corée du Sud',129,35.2,-26,-20,4],['Singapour',103.8,1.3,0,18,4]].map(([s,x,y,dx,dy,k])=>{const q=pos(x,y);return point(q,k)+txh(q[0]+dx,q[1]+dy,s,11);}).join('')+txh(pos(98,35)[0],pos(98,35)[1],'Chine',11,O)+tx(...pos(70,2),'océan Indien',11,B);},'Carte de l’Asie et de l’Europe avec Shanghai, la Corée du Sud et Singapour')
    +'<div style="height:8px"></div>'+zone(ZE,{},pos=>dansZone(ZE,p(HEXA,'#F0E3B8','stroke="#8B8376" stroke-width=".08"'))+lig(trace([[-.3,50],[1.2,50.6],[2.2,51.35],[3.4,51.9],[4,52.6],[5,53.7],[7,54.05],[8.3,54.1]],pos),'#5B2C83',7,'opacity=".55"')+txh(pos(1.2,53.4)[0],pos(1.2,53.4)[1],'Northern Range',11.5,'#5B2C83')
      +[['Rotterdam',4.3,51.9,38,8,6.5],['Le Havre',.1,49.5,-32,4,5],['Dunkerque',2.4,51.03,28,14,4.5],['Marseille-Fos',5,43.4,-44,-6,5],['Hambourg',9.99,53.55,34,4,4.5]].map(([s,x,y,dx,dy,k])=>{const q=pos(x,y);return point(q,k)+txh(q[0]+dx,q[1]+dy,s,11);}).join('')+txh(pos(5.3,42.55)[0],pos(5.3,42.55)[1],'mer Méditerranée',10.5,B)+txh(pos(2.6,46.8)[0],pos(2.6,46.8)[1],'France',13),'Carte de l’Europe : ports de Rotterdam, Hambourg, Dunkerque, Le Havre et Marseille-Fos');

  // ═══ 7. Littoral touristique ═══
  const station=svg(250,r(0,0,340,250,'#DCE6C6')+r(0,176,340,74,'#7DB4D8')+p('M0 158H232V184Q180 196 116 186T0 190Z','#F5E0A6')
    +lig('M0 153H340','#EFE8DC',9)+lig('M0 153H340','#A89F90',1)
    +[0,1,2,3,4,5,6].map(i=>r(6+i*32,104,24,40,i%2?'#E9EDF2':'#F6E3CF',S)+[0,1,2].map(j=>[0,1,2].map(k=>r(9.5+i*32+k*7,109+j*11,4,6,'#6A9CC4')).join('')).join('')).join('')
    +[18,46,74,102,130,158,186,212].map((x,i)=>p(`M${x-8} 174Q${x} 160 ${x+8} 174Z`,['#C5352B','#3F6FA8','#2F7D3A','#D9762B'][i%4],S)+lig(`M${x} 172V181`,'#4A4036',1.2)).join('')
    +p('M240 158H332V206H318V172H254V206H240Z','#C9C4BA',S)+[[262,180],[278,180],[294,180],[308,180],[262,198],[278,198],[294,198],[308,198]].map(([x,y])=>p(`M${x-4} ${y+6}V${y-3}L${x} ${y-9}L${x+4} ${y-3}V${y+6}Z`,'#fff',S)).join('')
    +p('M238 96Q240 60 286 62T334 92Q334 142 290 138T238 96Z','#8CC46A',S)+ell(266,90,10,6,'#F5E0A6')+ell(308,112,10,6,'#7DB4D8')+lig('M292 92V74','#4A4036',1.5)+p('M292 74l10 4l-10 4Z',R)
    +[[20,76],[46,72],[72,78],[98,72],[124,78],[150,72],[176,78],[200,72]].map(([x,y])=>r(x-8,y-5,15,11,'#B98A6B','stroke="#6B4A2B"')).join('')
    +lig('M0 50H340','#fff',9)+lig('M0 50H340','#C0504D',4)+r(96,10,148,20,'#8B8C94',S)+lig('M104 20H236','#fff',2,'stroke-dasharray="10 8"')+emoji(264,30,'✈️',20)
    +num(1,116,184)+num(2,16,153)+num(3,232,122)+num(4,286,222)+num(5,328,74)+num(6,78,20)+tx(40,222,'mer',13,B),
    'Plan d’une station balnéaire : plage, promenade, hôtels, port de plaisance, golf, aéroport et autoroute');

  const saison=svg(188,r(0,0,340,86,'#E6ECF2')+r(0,92,340,96,'#FFF0CC')+tx(12,20,'En hiver',13,B,'start')+gens(34,74,'#3F5F8A',1.3)+lignes(64,50,['la population habituelle :','hôtels et commerces presque vides'],11.5,N,'start')
    +tx(12,112,'En été',13,R,'start')+[...Array(10)].map((_,i)=>i<5?gens(34+i*30,168,'#B3261E',1.3):`<g fill="none" stroke="${R}" stroke-width="1.6" stroke-dasharray="3 2.5"><circle cx="${34+i*30}" cy="131.6" r="7"/><path d="M${24+i*30} 168V151Q${24+i*30} 142 ${34+i*30} 142Q${44+i*30} 142 ${44+i*30} 151V168Z"/></g>`).join('')+tx(94,183,'5 fois plus',11.5,R)+tx(244,183,'et parfois jusqu’à 10 fois plus',11.5,R),
    'Un personnage pour l’hiver, cinq à dix personnages pour l’été');

  const coupeMer=(y0,temp)=>r(0,y0,340,104,temp?'#C9D0D8':'#DDEFFA')+(temp?'':p(`M0 ${y0+72}H150V${y0+104}H0Z`,'#7DB4D8'))
    +p(`M70 ${y0+104}L128 ${y0+70}Q150 ${y0+50} 172 ${y0+72}Q190 ${y0+84} 220 ${y0+84}H300L340 ${y0+74}V${y0+104}Z`,'#D9BE86',S)
    +maison(216,y0+64,30,20,'#F3DFC0','#9A5A48')+maison(266,y0+64,30,20,'#F3DFC0','#9A5A48');
  const submersion=svg(216,coupeMer(0,0)+coupeMer(110,1)+p('M0 154q12 -9 24 0t24 0t24 0t24 0t24 0t24 0L340 156V184L300 194H220Q190 194 172 182Q150 160 128 180L70 214H0Z','#3F7FB0','opacity=".72"')+tx(10,18,'Temps normal',13,N,'start')+tx(10,128,'Tempête',13,R,'start')
    +lig('M6 72H140',B,1.5,'stroke-dasharray="4 4"')+tx(42,88,'mer',12,B)+tx(148,42,'dune',11.5)+tx(256,36,'maisons en zone basse',11.5)
    +fleche(46,180,46,158,'#fff',0,3)+tx(54,178,'mer plus haute',11,'#fff','start')+fleche(120,146,186,146,R,0,3)+tx(256,134,'l’eau passe la dune',11.5,R),
    'Deux coupes du littoral : par temps normal la dune arrête la mer, pendant la tempête l’eau inonde les maisons');

  // ═══ 8. Répartition ═══
  const gx=a=>+(40+(a-1800)*.96).toFixed(1),gy=m=>+(178-m*14.5).toFixed(1);
  const courbe=svg(212,r(0,0,340,212,'#FBFAFF')+[0,2,4,6,8,10].map(m=>lig(`M40 ${gy(m)}H330`,'#DDD9E8',1)+tx(33,gy(m)+4,m,11,'#555','end')).join('')+tx(8,14,'milliards d’habitants',11,'#555','start')
    +p(`M${gx(1800)} ${gy(0)}V${gy(1)}L${gx(1950)} ${gy(2.5)}L${gx(2022)} ${gy(8)}V${gy(0)}Z`,'#7E9FD0','opacity=".35"')+lig(`M${gx(1800)} ${gy(1)}L${gx(1950)} ${gy(2.5)}L${gx(2022)} ${gy(8)}`,B,3.5)+lig(`M${gx(2022)} ${gy(8)}L${gx(2085)} ${gy(10)}`,R,3.5,'stroke-dasharray="6 6"')
    +[[1800,1,'1 milliard',34,-19],[1950,2.5,'2,5 milliards',-38,-10],[2022,8,'8 milliards',-40,2],[2085,10,'environ 10',-40,-2]].map(([a,m,s,dx,dy],i)=>rond(gx(a),gy(m),5,i===3?R:B,'stroke="#fff" stroke-width="1.5"')+txh(gx(a)+dx,gy(m)+dy,s,11.5,i===3?R:B)).join('')
    +[[1800,'1800'],[1850,'1850'],[1900,'1900'],[1950,'1950'],[2022,'2022'],[2085,'vers 2080']].map(([a,s])=>lig(`M${gx(a)} 178V183`,N,1.5)+tx(gx(a)-(a===2085?6:0),196,s,10.5)).join(''),
    'Courbe de la population mondiale : 1 milliard en 1800, 2,5 en 1950, 8 en 2022, environ 10 prévus vers 2080');

  const plein=(a,b,rx,ry)=>ell(...P(a,b),rx,ry,R,'opacity=".62"'),sec=(a,b,d=5)=>rond(...P(a,b),d,'#E8902B','stroke="#7A4A00" stroke-width="1"');
  const vide=(a,b,rx,ry)=>ell(...P(a,b),rx,ry,'#fff',`opacity=".75" stroke="${B}" stroke-width="1.3" stroke-dasharray="3 2.5"`);
  const foyers=planis({},p(ANT,'#DCD6C6')+vide(12,23,26,8)+vide(105,64,42,9)+vide(-100,65,30,9)+vide(-62,-4,12,9)+ell(190,186,110,7,'#fff',`opacity=".75" stroke="${B}" stroke-width="1.3" stroke-dasharray="3 2.5"`)
    +ell(...P(117,33),14,13,R,'opacity=".62"')+ell(...P(138,36),4,5,R,'opacity=".62"')+plein(80,22,12,12)+plein(12,50,15,8)
    +[[-76,41],[-99,19.5],[-45,-22],[5,7.5],[31,28.5],[31,-1],[110,-7]].map(a=>sec(...a)).join('')+n7(1,...P(116,33))+n7(2,...P(80,22))+n7(3,...P(12,50))
    +[['Sahara',180,71],['Sibérie',270,26],['Grand Nord canadien',76,26],['Amazonie',112,101],['Antarctique',190,190]].map(([s,x,y])=>txh(x,y,s,10,B)).join('')
    +[['Nord-Est des É.-U.',116,64],['Mexique',74,82],['Brésil',146,122],['Nigeria',158,96],['Nil',213,62],['Grands Lacs',234,98],['Java',290,105]].map(([s,x,y])=>txh(x,y,s,10,'#7A4A00')).join(''),
    'Planisphère : trois grands foyers numérotés, foyers secondaires en orange, vides entourés de pointillés');

  const acc=(x,f,ti,a,b,plus)=>pil(x,2,164,206,f)+lignes(x+82,20,ti,12.5)+lig(`M${x+10} 150H${x+154}`,N,2)+r(x+18,150-a,40,a,'#2F7D3A',S)+r(x+70,150-b,40,b,'#6A6475',S)+tx(x+38,164,'naissances',10.5,V)+tx(x+92,164,'décès',10.5)
    +(plus?fleche(x+136,140,x+136,62,V,0,5):fleche(x+136,62,x+136,140,R,0,5))+tx(x+82,186,plus?'naissances > décès':'naissances < décès',11.5)+tx(x+82,201,plus?'la population augmente':'la population diminue',11.5,plus?V:R);
  const accroissement=svg(210,acc(2,'#F3F6E6',['Afrique','subsaharienne'],96,26,1)+acc(174,'#F4EEF0',['Japon',''],20,42,0).replace(/<text[^>]*><\/text>/,''),'Barres de naissances et de décès : plus de naissances en Afrique subsaharienne, plus de décès au Japon');

  // ═══ 9. Formes d’occupation ═══
  const ZU=[-82,43.4,-66,37.9],ZJ=[130.5,37.4,144.5,32.6];
  const chaine=(Z,l,noms,pos)=>lig(trace(l,pos),R,20,'opacity=".3"')+lig(trace(l,pos),R,2.5,'stroke-dasharray="5 4"')+noms.map(([s,a,b,dx,dy])=>{const q=pos(a,b);return point(q,6)+txh(q[0]+dx,q[1]+dy,s,12);}).join('');
  const megalo=zone(ZU,{},pos=>chaine(ZU,[[-71.06,42.36],[-74,40.71],[-77.04,38.9]],[['Boston',-71.06,42.36,34,0],['New York',-74,40.71,44,10],['Washington',-77.04,38.9,-52,4]],pos)+txh(62,20,'États-Unis',12.5,O)+tx(270,118,'océan Atlantique',11.5,B),'Carte de la Mégalopolis, de Boston à Washington')
    +'<div style="height:8px"></div>'+zone(ZJ,{},pos=>chaine(ZJ,[[139.7,35.7],[138.3,35],[136.9,35.15],[135.5,34.7]],[['Tokyo',139.7,35.7,34,4],['Osaka',135.5,34.7,-8,26]],pos)+txh(pos(138,36.5)[0],pos(138,36.5)[1],'Japon',12.5,O)+tx(286,118,'océan Pacifique',11.5,B),'Carte de la mégalopole japonaise, de Tokyo à Osaka');

  const ZN=[20,33,42,21.3];
  const nil=zone(ZN,{'#F0DDA8':['Egypt']},pos=>{const l=[[31.2,30.1],[31.2,29.2],[30.7,28.1],[31.2,27.2],[31.8,26.4],[32.7,26.1],[32.6,25.3],[32.9,24.1],[32.8,23.2],[31.9,22.3],[31.4,22]];
      return lig(trace(l,pos),'#4F8A45',9)+p(trace([[31.2,29.95],[29.9,31.1],[30.6,31.45],[31.2,31.55],[31.9,31.5],[32.3,31.2]],pos)+'Z','#4F8A45')+lig(trace(l,pos),'#2F7FC0',2.5)+lig(trace([[31.2,30.1],[30.4,31.4]],pos),'#2F7FC0',2)+lig(trace([[31.2,30.1],[31.8,31.45]],pos),'#2F7FC0',2)
        +rond(...pos(31.24,30.05),4.5,R,'stroke="#fff" stroke-width="1.5"')+txh(pos(31.24,30.05)[0]+36,pos(31.24,30.05)[1]+8,'Le Caire',11.5)+txh(pos(27.6,27)[0],pos(27.6,27)[1],'désert',12,O)+txh(pos(27.6,26.2)[0],pos(27.6,26.2)[1],'presque vide',11,O)+tx(pos(28,32.3)[0],pos(28,32.3)[1],'mer Méditerranée',11,B)+lignes(pos(37,25.2)[0]-4,pos(37,26)[1],['mer','Rouge'],11,B)
        +lig(`M${pos(32.9,24.3).join(' ')}L${pos(36.8,23.3).join(' ')}`,N,1)+et(pos(37.4,23.2)[0]+16,pos(37.4,23.2)[1],'vallée du Nil',undefined,V);},'Carte de l’Égypte : une étroite bande verte le long du Nil au milieu du désert');

  const fer=(x,y)=>r(x,y,11,10,'#9A5A48',S);
  const champs=x=>r(x,28,158,130,'#C9D89A',S)+[[4,32,44,38,0],[108,32,46,40,1],[4,112,46,42,2],[106,112,48,42,3]].map(([a,b,w,h,i])=>r(x+a,b,w,h,['#DDBF58','#A9C27A','#B7CC7C','#DDBF58'][i],'opacity=".8"')).join('')+lig(`M${x} 93H${x+158}M${x+79} 28V158`,'#F3EBD6',6);
  const habitat=svg(196,r(0,0,340,196,'#FBFAFF')+tx(83,18,'Habitat groupé',13,B)+tx(257,18,'Habitat dispersé',13,R)+champs(4)+champs(178)
    +[[59,70],[72,68],[90,70],[103,76],[58,102],[71,104],[90,103],[103,100],[46,84]].map(([x,y])=>fer(x,y)).join('')+[[26,44],[92,40],[138,48],[22,76],[134,98],[24,112],[62,140],[100,128],[134,138]].map(([x,y])=>fer(x+174,y)).join('')
    +lignes(83,174,['les maisons forment','un village'],11.5)+lignes(257,174,['des fermes isolées,','loin les unes des autres'],11.5),
    'Neuf maisons serrées en village à gauche, neuf fermes isolées à droite');

  return {
    'reperes-monde':[
      {id:'geo-6e-continents',titre:'Six continents, cinq océans',avant:'Les continents et les océans',svg:continents,note:'Chaque continent a sa couleur ; les terres et les océans couvrent environ 29 % et 71 % de la Terre. Le contour de l’Antarctique est simplifié.'},
      {id:'geo-6e-lignes',titre:'Les lignes imaginaires et les zones climatiques',avant:'Les lignes imaginaires',svg:reperes,legende:['L’équateur, latitude 0°','Le tropique du Cancer','Le tropique du Capricorne','Les cercles polaires','Le méridien de Greenwich, longitude 0°'],note:'Paris est au nord de l’équateur et juste à l’est du méridien de Greenwich.'},
      {id:'geo-6e-echelles',titre:'Grande ou petite échelle ?',avant:'Lire une carte',svg:echelle,note:'La France est en rouge sur le planisphère. Le plan de quartier est inventé.'}],
    'metropoles':[
      {id:'geo-6e-villes-monde',titre:'Le pouvoir ou la taille ?',avant:'Qu\'est-ce qu\'une métropole',svg:villes,note:'Étoile : le pouvoir et le rayonnement. Rond : le nombre d’habitants. Une ville peut être les deux à la fois : c’est le cas de Tokyo, qui porte les deux signes.'},
      {id:'geo-6e-croquis-metropole',titre:'Une métropole de profil et vue du dessus',avant:'L\'organisation d\'une métropole',svg:croquis,legende:['Le centre-ville','Le quartier d’affaires','Les banlieues','L’espace périurbain','L’étalement urbain : la ville avance sur la campagne','Les migrations pendulaires : aller et retour entre domicile et travail'],note:'Croquis simplifié. Traits gris : les axes de transport.'},
      {id:'geo-6e-contrastes',titre:'Deux quartiers d’une même métropole',avant:'Comparer deux métropoles',svg:contraste,note:'Ce contraste existe par exemple à Lagos et à Mumbai. Dessin simplifié.'}],
    'ville-demain':[
      {id:'geo-6e-piliers',titre:'Trois piliers qui tiennent ensemble',avant:'Le développement durable',svg:piliers},
      {id:'geo-6e-ilot-chaleur',titre:'L’îlot de chaleur et l’effet d’un parc',avant:'Les solutions de la ville durable',svg:chaleur,note:'La courbe montre la température en été. Schéma sans valeurs mesurées.'},
      {id:'geo-6e-friche',titre:'Où construire quatre nouveaux bâtiments ?',avant:'Les solutions de la ville durable',svg:friche,note:'Cadre rouge et signe + : les bâtiments neufs. Plans inventés.'}],
    'faible-densite-contraintes':[
      {id:'geo-6e-densite',titre:'Comparer deux densités',avant:'La densité de population',svg:densite,note:'Chaque carré représente 1 km², chaque point un habitant. La densité est une moyenne : en réalité, les habitants ne sont pas répartis aussi régulièrement.'},
      {id:'geo-6e-contraintes',titre:'Quatre types de milieux difficiles',avant:'Des espaces à fortes contraintes',svg:contraintes,legende:['Désert chaud : manque d’eau, forte chaleur le jour','Désert froid et région polaire : froid intense, sol gelé','Haute montagne : pentes, altitude, isolement','Forêt équatoriale : chaleur humide, végétation dense'],note:'Contours simplifiés.'},
      {id:'geo-6e-oasis',titre:'Une oasis vue en coupe',avant:'Comment les sociétés s\'adaptent',svg:oasis,legende:['La nappe d’eau souterraine','Le puits','Les palmiers-dattiers, qui font de l’ombre','Les cultures protégées par cette ombre','Le village']}],
    'faible-densite-agricole':[
      {id:'geo-6e-damier',titre:'Les grandes plaines vues du ciel',avant:'Exemple 1',svg:damier,legende:['Une grande parcelle géométrique','Un champ irrigué par un pivot : le bras tourne et dessine un cercle','Une ferme isolée'],note:'Dessin simplifié.'},
      {id:'geo-6e-intensif',titre:'Intensive ou extensive ?',avant:'Exemple 3',svg:intensif,note:'Les deux carrés ont la même surface. Les moyens sont les machines, les engrais, les pesticides et le travail. Les jauges comparent, elles ne donnent pas de mesure.'},
      {id:'geo-6e-nords-suds',titre:'La même surface, deux façons de cultiver',avant:'Comparer les « Nords »',svg:nords,note:'En France, moins de 3 actifs sur 100 travaillent dans l’agriculture.'}],
    'littoral-portuaire':[
      {id:'geo-6e-maritime',titre:'Le poids du transport maritime',avant:'Pourquoi des ports géants',svg:maritime,note:'Environ 80 à 90 % des marchandises voyagent par la mer : la part en pointillés montre cet écart.'},
      {id:'geo-6e-croquis-port',titre:'Croquis d’un littoral industrialo-portuaire',avant:'Organisation d\'un littoral',svg:zip,legende:['Le terminal à conteneurs et ses grues','Le terminal pétrolier et ses cuves','Les usines de la ZIP','Les entrepôts','Les axes de transport : autoroute, fleuve, voie ferrée','La ville portuaire'],note:'Port inventé, vu du dessus.'},
      {id:'geo-6e-ports',titre:'Des grands ports à savoir placer',avant:'Exemples',svg:ports,note:'Shanghai est le premier port à conteneurs du monde, Rotterdam le premier port d’Europe. Bande violette : la façade maritime du Havre à Hambourg.'}],
    'littoral-touristique':[
      {id:'geo-6e-station',titre:'Croquis d’une station balnéaire',avant:'L\'organisation d\'un littoral',svg:station,legende:['La plage','La promenade en front de mer','Les hôtels et, derrière, les résidences','Le port de plaisance','Le golf','L’aéroport et l’autoroute, pour l’accessibilité'],note:'Station inventée, dessin simplifié.'},
      {id:'geo-6e-saison',titre:'Une population qui change avec la saison',avant:'L\'organisation d\'un littoral',svg:saison,note:'Chaque personnage représente la population de l’hiver.'},
      {id:'geo-6e-submersion',titre:'La submersion marine',avant:'Des littoraux fragiles',svg:submersion,note:'La montée du niveau de la mer augmente ce risque. Coupe simplifiée, sans échelle.'}],
    'repartition-population':[
      {id:'geo-6e-courbe',titre:'De 1 à 8 milliards d’habitants',avant:'Combien sommes-nous',svg:courbe,note:'En pointillés rouges : une prévision de l’ONU. Entre les points, la ligne est simplifiée.'},
      {id:'geo-6e-foyers',titre:'Les foyers de peuplement et les vides humains',avant:'Une répartition très inégale',svg:foyers,legende:['L’Asie de l’Est','L’Asie du Sud','L’Europe'],note:'Ronds orange : des foyers secondaires. Pointillés bleus : des espaces presque vides. Contours simplifiés.'},
      {id:'geo-6e-accroissement',titre:'L’accroissement naturel',avant:'Des dynamiques différentes',svg:accroissement,note:'Accroissement naturel = naissances moins décès. La hauteur des barres compare, elle ne donne pas de valeur. Les migrations changent aussi la population.'}],
    'formes-occupation':[
      {id:'geo-6e-megalopoles',titre:'Deux mégalopoles',avant:'Les espaces urbains',svg:megalo,note:'Une mégapole est une seule très grande ville. Une mégalopole est une chaîne de grandes villes reliées, sur des centaines de kilomètres. Les deux cartes n’ont pas exactement la même échelle.'},
      {id:'geo-6e-nil',titre:'Le plein et le vide en Égypte',avant:'Les espaces ruraux',svg:nil,note:'Presque toute la population vit sur la bande verte et dans le delta. Cette bande est un peu élargie pour être visible.'},
      {id:'geo-6e-habitat',titre:'Groupé ou dispersé ?',avant:'Les espaces ruraux',svg:habitat,note:'Il y a neuf bâtiments sur chaque plan.'}],
  };
})();
