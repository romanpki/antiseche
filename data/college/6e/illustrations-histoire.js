// Illustrations du cours d'histoire 6e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['histoire-6e']=(function(){
  const {svg,r,p,t,num,S,sillons,fleche,etiq,monde,xy,zone}=ILLU;

  // ── Outils locaux ──
  const cles=l=>`<div class="illu-cles">${l.map(([c,s])=>`<span><i style="background:${c}"></i>${s}</span>`).join('')}</div>`;
  const ligne=(d,c='#4A4036',e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" ${o}/>`;
  const rond=(x,y,d,c,o='')=>`<circle cx="${x}" cy="${y}" r="${d}" fill="${c}" ${o}/>`;
  const tx=(x,y,s,f=12,c='#2B2B3A',o='')=>t(x,y,s,`style="font-size:${f}px;fill:${c}${o}"`);
  const pion=(x,y,c)=>rond(x,y-11,3.8,c)+p(`M${x-5.5} ${y}Q${x-5} ${y-7} ${x} ${y-7}T${x+5.5} ${y}Z`,c);
  const R='#B3261E',B='#2F5688',V='#2F6239',F='#FBFAFF';
  // Lieu sur une carte : point, trait et numéro décalé, ou nom.
  const lieu=(pos,lo,la,dx,dy,n,c=R)=>{const [a,b]=pos(lo,la);return ligne(`M${a} ${b}L${a+dx} ${b+dy}`,'#4A4036',1.5)+rond(a,b,4,c,'stroke="#fff" stroke-width="1.5"')+num(n,a+dx,b+dy);};
  const nom=(pos,lo,la,s,l,f,c)=>{const [a,b]=pos(lo,la);return etiq(a,b,s,l,f,c);};
  const mer=(pos,lo,la,s,f=11)=>{const [a,b]=pos(lo,la);return tx(a,b,s,f,'#1F5A86',';font-style:italic');};
  const fl=(pos,a,b,c=R,k=0,e=2.5,o='')=>fleche(...pos(...a),...pos(...b),c,k,e,o);
  const trace=(pos,l)=>'M'+l.map(q=>pos(...q).join(' ')).join('L');
  const axe=(x1,x2,y)=>ligne(`M${x1} ${y}H${x2-6}`,'#4A4036',2.5)+p(`M${x2} ${y}l-9 -5v10Z`,'#4A4036');
  const fleuve=(pos,l)=>ligne(trace(pos,l),'#1F6FB0',3,'stroke-linejoin="round" stroke-linecap="round"');
  const NIL=[[32.9,23],[32.9,24.2],[32.6,25.6],[32.8,26.1],[31.7,26.6],[30.8,28],[31.2,29.8],[31.1,30.3]];
  const EUPH=[[39,39],[38.4,37.4],[38,36.5],[39.1,35.9],[40.4,35],[41.8,34.3],[43.3,33.3],[44.4,32.4],[45.5,31.4],[46.5,31],[47.5,30.9],[48.5,30]];
  const TIG=[[40.2,38],[41.5,37.3],[43.1,36.4],[43.6,35],[44.4,33.3],[45.8,32.6],[46.9,31.8],[47.5,30.9]];

  // ── 1. Repères ──
  const X=a=>20+(a+800)*.222;
  const an1=svg(178,r(0,0,340,178,F)+r(8,72,X(0)-8,26,'#CFE0F3')+r(X(0),72,318-X(0),26,'#FBE3B3')+axe(8,336,98)
    +tx(92,89,'av. J.-C.',13,B)+tx(262,89,'ap. J.-C.',13,'#7A4E0E')
    +ligne(`M${X(0)} 60V106`,R,3)+tx(X(0),52,'an 1',13,R)
    +[[-753,'753'],[-509,'509'],[-52,'52'],[476,'476']].map(([a,s])=>ligne(`M${X(a)} 92V104`,'#4A4036',2)+tx(X(a)+(a==-52?-3:0),118,s,12)).join('')
    +ligne(`M${X(-753)} 66V60H${X(-509)}V66`,B,2)+tx(X(-631)+12,38,'même côté :',11,B)+tx(X(-631)+12,52,'753 - 509 = 244 ans',11,B)
    +ligne(`M${X(-52)} 126V132H${X(476)}V126`,'#8A5A12',2)+tx(X(212),148,'de chaque côté de l’an 1 :',11,'#7A4E0E')+tx(X(212),163,'on additionne 52 + 476',11,'#7A4E0E')
    +fleche(150,140,20,140,B,0,2)+tx(84,156,'plus le nombre est grand,',10.5,B)+tx(84,169,'plus c’est ancien',10.5,B),
    'Frise avec l’an 1 : on soustrait les dates du même côté, on additionne de chaque côté');
  const Y=a=>20+(a+500)*.3, rom=['V','IV','III','II','I'];
  const siecles=svg(150,r(0,0,340,150,F)
    +rom.map((s,i)=>r(20+i*30,54,30,34,i%2?'#DDE8F6':'#BCD2EC',S)+tx(35+i*30,76,s=='I'?'Ier':s+'e',13)).join('')+[...rom].reverse().map((s,i)=>r(170+i*30,54,30,34,i%2?'#FDF0D2':'#F6D690',S)+tx(185+i*30,76,s=='I'?'Ier':s+'e',13)).join('')
    +[500,400,300,200,100].map((a,i)=>tx(20+i*30,102,a,10,'#555')).join('')+tx(170,102,'1',10,'#555')+[100,200,300,400].map((a,i)=>tx(200+i*30,102,a,10,'#555')).join('')+tx(320,102,'500',10,'#555')
    +tx(95,119,'siècles av. J.-C.',12,B)+tx(245,119,'siècles ap. J.-C.',12,'#7A4E0E')
    +[[-480,'-480',4],[212,'212',-4],[300,'300',6]].map(([a,s,d])=>ligne(`M${Y(a)-(a==300?1.5:0)} 32V54`,R,2.5)+tx(Y(a)+d,26,s,13,R)).join('')+ligne('M170 46V92',R,3)
    +tx(95,140,'-480 : 4 + 1 = 5',12)+tx(245,140,'212 : 2 + 1 = 3',12),
    'Les siècles de part et d’autre de l’an 1 : -480 est au cinquième siècle avant, 212 et 300 sont au troisième siècle après');
  const Z=a=>34+(a+3300)*.0552;
  const periodes=svg(186,r(0,0,340,186,F)+p(`M4 62H34V96H4L12 88L4 79L12 70Z`,'#D9C3A0',S)
    +[[-3300,476,'#F3CE73'],[476,1492,'#8FC08A'],[1492,1789,'#9CC3E6'],[1789,2026,'#D9A5C8']].map(([a,b,c])=>r(Z(a),62,Z(b)-Z(a),34,c,S)).join('')
    +tx(138,84,'Antiquité',14)+tx((Z(476)+Z(1492))/2,76,'Moyen',12)+tx((Z(476)+Z(1492))/2,90,'Âge',12)
    +ligne(`M19 96V114`,'#4A4036',1.5)+tx(46,128,'Préhistoire',12)+tx(46,142,'(très longue)',10.5)
    +ligne(`M${Z(1640)} 96V112`,'#4A4036',1.5)+tx(254,125,'Temps modernes',12)
    +ligne(`M${Z(1907)} 96V134`,'#4A4036',1.5)+tx(276,147,'Époque contemporaine',11.5)
    +[[-3300,'vers -3300','écriture',8,44],[476,'476','fin de Rome',-20,44],[1492,'1492','Amérique',-14,44]].map(([a,d,s,k,y])=>ligne(`M${Z(a)} 48V66`,R,2)+tx(Z(a)+k,y-13,d,11.5,R)+tx(Z(a)+k,y-1,s,10.5)).join('')
    +ligne(`M${Z(1789)} 17V66`,R,2)+tx(Z(1789)+2,12,'1789',11.5,R)+tx(Z(1789)-45,12,'Révolution',10.5)
    +ligne('M6 156V162H242V156',B,2)+tx(124,177,'au programme de 6e',12,B),
    'Les grandes périodes à l’échelle depuis l’invention de l’écriture');

  // ── 2. Débuts de l'humanité ──
  const M=a=>316-a*41, K=a=>316-a*.7;
  const especes=svg(244,r(0,0,340,244,F)+p(`M${M(.4)} 96H316L316 142H36Z`,'#DDEBF8','opacity=".8"')+tx(170,15,'Il y a… millions d’années',12)+axe(14,336,92)
    +[7,6,5,4,3,2,1].map(a=>ligne(`M${M(a)} 88V96`,'#4A4036',1.5)+tx(M(a),108,a,11,'#555')).join('')+tx(316,108,'0',11,'#555')
    +[[7,1,-2,34],[3.2,2,-10,34],[2.5,3,-4,34],[2,4,8,34]].map(([a,n,d,y])=>ligne(`M${M(a)} 92L${M(a)+d} ${y+20}`,'#8A5A12',1.5)+rond(M(a),92,4.5,'#8A5A12','stroke="#fff"')+num(n,M(a)+d,y+14)).join('')
    +r(M(.4),86,16.4,12,'#8DB9E3',S)
    +tx(172,136,'les 400 000 dernières années',12)+r(36,144,280,4,'#4A4036')
    +[400,300,200,100].map(a=>tx(K(a)+(a==400?8:0),222,`-${a} 000`,10.5,'#555')+ligne(`M${K(a)} 148V210`,'#CFCBDD',1)).join('')+tx(306,222,'auj.',10.5,'#555')
    +r(K(400),154,K(40)-K(400),22,'#C9A36B',S)+tx(160,169,'Néandertal',12)+num(5,K(40)+14,165)
    +r(K(300),184,K(0)-K(300),22,'#7FB58A',S)+tx(210,199,'Homo sapiens',12)+num(6,K(300)-14,195)
    +tx(170,239,'en même temps pendant très longtemps',11.5,V),
    'Apparition des espèces humaines depuis sept millions d’années, et agrandissement des 400 000 dernières années');
  const migr=(()=>{const q=(a,b)=>xy(a,b),f=(a,b,c,k=0)=>fleche(...q(...a),...q(...b),c||R,k,2.2);
    return monde({},rond(...q(-8.5,31.9),3.5,'#8A5A12','stroke="#fff"')+rond(...q(25,3),15,'#F3CE73','opacity=".75"')+num(1,...q(20,2))
      +f([35,10],[44,30])+f([48,32],[98,32],R,-3)+f([104,26],[130,-16],R,-5)+f([38,36],[14,48],R,3)+f([108,38],[173,66],R,-5)+f([-172,66],[-108,46],R,-4)
      +num(2,...q(54,24))+num(3,...q(92,45))+num(4,...q(136,-25))+num(5,...q(-4,55))+num(6,...q(-100,38))+num(7,...q(-155,54))+num(8,...q(-20,27)),
      'Carte du monde : Homo sapiens quitte l’Afrique vers le Proche-Orient, l’Asie, l’Australie, l’Europe et l’Amérique');})();
  const sol='M0 34H70L92 60H172L194 34H262L290 104H340V112H0Z';
  const coupe=(y,titre,glace)=>`<g transform="translate(0 ${y})">${r(0,0,340,112,'#E9F3FA')+(glace?r(282,77,58,30,'#5FA3D6')+r(276,77,10,30,'#5FA3D6'):r(66,39,140,24,'#5FA3D6')+r(258,39,82,70,'#5FA3D6'))+p(sol,'#C9AE82',S)}</g>`+tx(36,y+56,'terre',12)+tx(228,y+56,'terre',12)+titre;
  const marcheur=(x,y)=>rond(x,y-18,3.6,'#5A3A22')+ligne(`M${x} ${y-14}V${y-7}L${x-4} ${y}M${x} ${y-7}L${x+5} ${y}M${x-5} ${y-9}L${x} ${y-12}L${x+5} ${y-8}`,'#5A3A22',2.2);
  const niveau=svg(234,coupe(0,tx(132,16,'Aujourd’hui',13)+tx(132,52,'mer',12,'#fff')+tx(312,62,'océan',12,'#fff')+tx(132,80,'passage noyé',12,B))
    +coupe(120,tx(100,135,'Pendant une période glaciaire',13)+p('M0 154V140Q22 134 46 154Z','#fff',S)+ligne('M272 159H340',B,1.5,'stroke-dasharray="5 4"')+ligne('M76 159H188',B,1.5,'stroke-dasharray="5 4"')
      +fleche(318,161,318,195,R)+tx(296,150,'120 m plus bas',11,R)+[112,132,152].map(x=>marcheur(x,179)).join('')+tx(132,200,'passage à pied sec',12,V)+tx(315,216,'océan',12,'#fff'),1),
    'Coupe : aujourd’hui la mer recouvre le passage ; pendant une période glaciaire, la mer est 120 mètres plus bas et on passe à pied');

  // ── 3. Néolithique ──
  const BLE='#D9952B';
  const ble=(x,y)=>ligne(`M${x} ${y}V${y-16}`,'#8A6A12',1.5)+[0,4,8].map(d=>`<ellipse cx="${x-2.5}" cy="${y-16+d}" rx="2.2" ry="3" fill="${BLE}"/><ellipse cx="${x+2.5}" cy="${y-16+d}" rx="2.2" ry="3" fill="${BLE}"/>`).join('');
  const bete=(x,y,c='#F4EFE4')=>ligne(`M${x-6} ${y}v-8M${x-2} ${y}v-8M${x+4} ${y}v-8M${x+8} ${y}v-8`,'#4A4036',2)+`<ellipse cx="${x}" cy="${y-11}" rx="11" ry="6.5" fill="${c}" ${S}/>`+`<ellipse cx="${x-12}" cy="${y-15}" rx="4.5" ry="3.8" fill="#6B5A48" ${S}/>`;
  const diffusion=zone([-11,58,52,24],{},pos=>p(trace(pos,[[30.2,31.4],[32.5,30.6],[34.5,31.2],[35,33],[36,36],[38.5,37.8],[42,37.6],[44.5,36],[47,33],[48.5,30.5],[46.5,30],[44.5,31.5],[42.5,34],[39.5,35.5],[37.6,34.5],[36.4,32],[35,29.6],[32.5,29.3],[31,29],[30.2,30]])+'Z',BLE,'opacity=".8" stroke="#7A4E0E" stroke-width="1.5" stroke-linejoin="round"')
      +fl(pos,[30.5,40.2],[25,43.2],R,-2)+fl(pos,[25,43.5],[10,49],R,-7)+fl(pos,[9,49.2],[3,48.5],R,0)
      +fl(pos,[32.5,35],[18,37],R,-8)+fl(pos,[17,37.5],[5,42.8],R,-4)
      +num(1,...pos(41.5,33.5))+num(2,...pos(18,50))+num(3,...pos(24,33.6))+num(4,...pos(0,46.5))+(([a,b])=>rond(a,b,4,'#2B2B3A','stroke="#fff"')+num(5,a+14,b-16))(pos(32.8,37.7))+mer(pos,3.5,38.3,'Méditerranée',10.5),
      'Carte : du Croissant fertile, l’agriculture gagne l’Europe par le Danube et par la Méditerranée');
  const hutte=(x,y)=>p(`M${x-24} ${y}Q${x-18} ${y-34} ${x} ${y-40}Q${x+18} ${y-34} ${x+24} ${y}Z`,'#A9855C',S)+p(`M${x-7} ${y}Q${x-6} ${y-18} ${x} ${y-20}Q${x+6} ${y-18} ${x+7} ${y}Z`,'#4A3422');
  const crue=(x,y,w=34)=>r(x,y-26,w,26,'#D8B98C',S)+r(x-3,y-31,w+6,6,'#B98F5E',S)+r(x+w/2-5,y-17,10,17,'#6B4A2B');
  const deuxAges=svg(262,r(0,0,166,262,'#F3E8D6')+r(174,0,166,262,'#E6F2DC')+tx(83,18,'Paléolithique',13.5)+tx(257,18,'Néolithique',13.5)
    +hutte(36,72)+hutte(134,72)+ligne('M64 66H100','#8A5A12',2.5,'stroke-dasharray="5 4"')+fleche(96,66,108,66,'#8A5A12')+tx(83,90,'nomades',12,R)
    +crue(190,74)+crue(232,74,40)+crue(280,74)+tx(257,90,'sédentaires, en village',12,R)
    +p('M28 142q-2 -14 12 -18l24 -2q6 -12 14 -10l4 6l-6 6l-2 18h-5l-1 -12h-20l-2 12h-5l-1 -12q-6 4 -7 12Z','#8C6239',S)+ligne('M74 112l-3 -9m3 5l-6 -1M78 112l4 -9m-3 5l6 -1','#5A3A22',2)+ligne('M96 134L126 112','#6B4A2B',2.5)+p('M132 107l-9 2l5 7Z','#8B8790',S)+[[110,142],[120,145],[130,141],[140,145]].map(([x,y])=>rond(x,y-3,4,'#8C2F5A')).join('')+tx(83,164,'prélèvent : chasse, cueillette',11,R)
    +sillons(182,126,66,18,'#CDB27A')+[190,202,214,226,238].map(x=>ble(x,134)).join('')+bete(282,142)+bete(314,142,'#D9C6A4')+tx(257,164,'produisent : champs, élevage',11,R)
    +p('M44 236Q30 212 44 186Q60 208 56 236Q50 242 44 236Z','#9A9CA3',S)+ligne('M44 186L48 204L42 216L50 228M48 204L55 212M42 216L36 220','#4A4C55',1.5)+tx(112,206,'pierre',12)+tx(112,221,'taillée',12)
    +p('M190 196Q204 188 216 196L212 234Q203 240 194 234Z','#8FA3A8',S)+p('M196 200Q201 197 205 200L204 222H199Z','#C3D0D3')+tx(212,256,'pierre polie',11)
    +p('M270 198H296L292 206Q310 220 298 238H268Q256 220 274 206Z','#C5794B',S)+ligne('M264 216l6 -5l6 5l6 -5l6 5l6 -5l6 5','#5A2E18',1.8)+tx(283,256,'poterie',11),
    'Comparaison du Paléolithique et du Néolithique : habitat, nourriture, outils');
  const pierre=(x,y,w,h,c='#A7A9AE')=>p(`M${x-w/2} ${y}L${x-w/2+2} ${y-h*.7}Q${x-1} ${y-h*1.1} ${x+w/2-2} ${y-h*.8}L${x+w/2+1} ${y}Z`,c,S);
  const megal=svg(206,r(0,0,340,206,'#E3F0F8')+r(0,62,340,42,'#CFE2B4')+r(0,104,340,102,'#DCEBC4')+r(170,104,170,102,'#D2E4BA')
    +pierre(50,72,20,50)+marcheur(86,76)+num(1,24,32)
    +r(214,42,13,34,'#A7A9AE',S)+r(282,42,13,34,'#A7A9AE',S)+r(248,44,12,26,'#8C8E95',S)+p('M200 30L306 26L312 40L204 44Z','#B9BBC0',S)+num(2,186,34)
    +[0,1,2].map(j=>[0,1,2,3,4,5].map(i=>pierre(42+i*21+j*3,134+j*24,9+j,16+j*3)).join('')).join('')+num(3,16,118)
    +[...Array(12)].map((_,i)=>{const a=i*Math.PI/6+.26;return [256+Math.cos(a)*54,162+Math.sin(a)*27];}).sort((a,b)=>a[1]-b[1]).map(([x,y])=>pierre(+x.toFixed(1),+y.toFixed(1),11,22)).join('')+num(4,188,118),
    'Un menhir, un dolmen, des alignements et un cercle de pierres');

  // ── 4. Premiers États ──
  const fleuves=zone([27,38.5,51,23.5],{},pos=>{const vert=(l,w)=>ligne(trace(pos,l),'#9CC77B',w,'stroke-linejoin="round" stroke-linecap="round" opacity=".9"');
    return vert(NIL,13)+p(trace(pos,[[31.1,29.9],[29.9,31.1],[31,31.5],[32.3,31.2]])+'Z','#9CC77B')+vert(EUPH.slice(3),14)+vert(TIG.slice(2),14)
      +fleuve(pos,NIL)+fleuve(pos,[[31.1,30.3],[30.4,31.4]])+fleuve(pos,[[31.1,30.3],[31.8,31.5]])+fleuve(pos,EUPH)+fleuve(pos,TIG)
      +nom(pos,40.2,33,'Euphrate',58,'#fff',B)+nom(pos,46.2,35.2,'Tigre',38,'#fff',B)+nom(pos,29.4,28.3,'Nil',26,'#fff',B)+mer(pos,30.4,33.6,'Méditerranée',10.5)
      +lieu(pos,45.6,31.3,8,22,1)+lieu(pos,44.4,32.5,-22,14,2)+lieu(pos,31.1,29.98,-26,4,3)
      +tx(...pos(41.5,29.6),'désert',11,'#7A5B30')+tx(...pos(29.3,25.6),'désert',11,'#7A5B30')+num(4,...pos(33.6,31.9))+num(5,...pos(34.2,24.6));},
    'Carte : le Nil en Égypte, le Tigre et l’Euphrate en Mésopotamie');
  const clou=(x,y,a=0,l=18)=>`<g transform="translate(${x} ${y}) rotate(${a})">${p(`M-5 0H5L0 7Z`,'#5A3A1E')}<path d="M0 4V${l}" stroke="#5A3A1E" stroke-width="2"/></g>`;
  const tablette=(x,c)=>r(x,34,88,92,'#D2A679','rx="12" stroke="#4A4036" stroke-width="1.5"')+c;
  const ecriture=svg(186,r(0,0,340,186,'#FBF6EC')+tx(50,20,'1. un dessin',12)+tx(170,20,'2. simplifié',12)+tx(290,20,'3. des clous',12)
    +tablette(6,ligne('M50 116V50','#5A3A1E',2.5)+[62,76,90].map(y=>ligne(`M50 ${y}Q40 ${y-2} 36 ${y-13}M50 ${y}Q60 ${y-2} 64 ${y-13}`,'#5A3A1E',2.5)+`<ellipse cx="36" cy="${y-13}" rx="3" ry="4.5" fill="#5A3A1E"/><ellipse cx="64" cy="${y-13}" rx="3" ry="4.5" fill="#5A3A1E"/>`).join(''))
    +tablette(126,ligne('M170 116V50','#5A3A1E',2.5)+[62,78,94].map(y=>ligne(`M170 ${y}L156 ${y-12}M170 ${y}L184 ${y-12}`,'#5A3A1E',2.5)).join(''))
    +tablette(246,clou(290,44,0,34)+clou(290,80,0,34)+[62,80,98].map(y=>clou(272,y-10,-45,20)+clou(308,y-10,45,20)).join(''))
    +fleche(97,80,123,80)+fleche(217,80,243,80)
    +p('M36 162L44 156L150 156V168H44Z','#C9A64E',S)+ligne('M76 156V168M112 156V168','#8A6A12',2)+tx(250,160,'le calame : un roseau',11.5)+tx(250,174,'taillé pour l’argile',11.5),
    'Un signe d’écriture passe du dessin d’un épi à des marques en forme de clous');
  const vallee='M0 30H64L88 56H140L152 76H188L200 56H252L276 30H340V104H0Z';
  const nil=(y,c,d)=>`<g transform="translate(0 ${y})">${r(0,0,340,104,'#E9F3FA')}${c}</g>`+d+tx(170,y==0?64:y+74,'Nil',12,'#fff')+tx(38,y+62,'désert',12)+tx(302,y+62,'désert',12);
  const crueNil=svg(218,nil(0,p('M78 45H262L252 60H202V78H138V60H88Z','#4F97CC')+p(vallee,'#E3C58C',S),tx(170,18,'1. L’été : la crue',13)+fleche(156,38,98,38,B)+fleche(184,38,242,38,B)+tx(170,95,'l’eau recouvre les berges',11.5,B))
    +nil(112,r(146,62,48,16,'#4F97CC')+p(vallee,'#E3C58C',S)+p('M88 50H137L141 57H89Z','#5A3A22')+p('M252 50H203L199 57H251Z','#5A3A22')+[96,108,120,132,208,220,232,244].map(x=>ble(x,51)).join(''),tx(170,130,'2. Ensuite : les cultures',13)
      +tx(114,192,'limon',12)+tx(228,192,'limon',12)+tx(170,209,'l’eau se retire, le limon fertile reste',11.5,V)),
    'Coupe de la vallée du Nil : la crue recouvre les berges, puis laisse un limon fertile où poussent les céréales');

  // ── 5. Cités grecques ──
  const egee=zone([19.6,41,29,35.8],{},pos=>mer(pos,25,38.9,'mer Égée',12)
      +lieu(pos,23.73,37.98,24,10,1)+lieu(pos,22.43,37.08,-6,26,2)+lieu(pos,22.9,37.9,6,28,3)+lieu(pos,23.32,38.32,16,-20,4)
      +lieu(pos,21.63,37.64,-24,2,5,B)+lieu(pos,22.5,38.48,-16,-18,6,B)+lieu(pos,22.36,40.08,-22,-4,7,B)+lieu(pos,26.24,39.96,16,-14,8,'#8A5A12')+lieu(pos,26.75,38.67,24,0,9,'#8A5A12')
      ,'Carte du monde grec autour de la mer Égée avec neuf lieux numérotés')+cles([[R,'cité'],[B,'sanctuaire ou lieu sacré'],['#8A5A12','autre lieu cité dans le cours']]);
  const boite=(x,y,w,h,f,ti,l)=>r(x,y,w,h,f,'rx="9" stroke="#4A4036" stroke-width="1.5"')+tx(x+w/2,y+18,ti,13)+l.map((s,i)=>tx(x+w/2,y+34+i*14,s,11)).join('');
  const athenes=svg(250,r(0,0,340,250,F)
    +boite(8,8,132,66,'#DDEBF8','Boulè',['500 citoyens','prépare les lois'])+boite(200,8,132,66,'#FFF1C9','Ecclésia',['vote les lois,','la guerre, la paix'])
    +fleche(142,42,197,42,B,0,3)+tx(170,32,'projets',11,B)
    +boite(8,98,92,54,'#EADFF3','Tribunaux',['jugent'])+boite(232,98,100,54,'#F8E1CF','Stratèges',['chefs militaires'])
    +r(44,206,252,38,'#E4F3DC','rx="9" stroke="#4A4036" stroke-width="1.5"')+[62,78,94].map(x=>pion(x,233,B)).join('')+tx(200,230,'Les citoyens (hommes)',13)
    +fleche(120,204,120,78,'#7A4FA0',0,2.5,'stroke-dasharray="6 4"')+fleche(72,204,56,155,'#7A4FA0',0,2.5,'stroke-dasharray="6 4"')+fleche(214,204,214,78,V,0,4)+fleche(262,204,276,155,R)
    +etiq(92,184,'tirage au sort',86,'#fff','#6B3F92')+tx(174,112,'tous',11,V)+tx(174,126,'peuvent',11,V)+tx(174,140,'venir',11,V)+etiq(276,184,'élection',52,'#fff',R),
    'Les citoyens siègent à l’Ecclésia, sont tirés au sort pour la Boulè et les tribunaux, et élisent les stratèges');
  const habitants=svg(150,r(0,0,340,150,F)+[...Array(30)].map((_,i)=>{const x=26+(i%10)*32,y=50+(i/10|0)*36,c=i<4;return (c?r(x-12,y-29,24,33,'#DDEBF8',`rx="4" stroke="${B}" stroke-width="1.5"`):'')+`<g transform="translate(${x} ${y}) scale(1.5)">${pion(0,0,c?B:'#A9A5B2')}</g>`;}).join('')
    +tx(74,13,'4 : les citoyens',12,B)+tx(170,145,'26 : les exclus du vote',12,'#555'),
    'Trente silhouettes : quatre citoyens et vingt-six habitants exclus du vote');

  // ── 6. Rome ──
  const louve=(x,y)=>`<g transform="translate(${x} ${y})">${ligne('M108 -48Q126 -46 124 -14','#6E6A70',6,'stroke-linecap="round"')}${[36,48,90,102].map((a,i)=>p(`M${a} -32L${a+1} -3H${a-3}V0H${a+8}V-32Z`,i%2?'#77737A':'#8B878E',S)).join('')}${p('M30 -50Q60 -60 106 -52Q114 -40 108 -26Q70 -20 42 -26Q28 -32 30 -50Z','#8B878E',S)}${p('M42 -54Q34 -68 20 -68L17 -78L10 -68Q4 -62 -6 -56L-5 -50L12 -48Q20 -40 34 -34Z','#8B878E',S)}${p('M20 -68L24 -78L27 -66Z','#8B878E',S)}${rond(9,-60,1.8,'#1E1E24')}${rond(-5,-54,2,'#1E1E24')}</g>`;
  const bebe=(x,y)=>ligne(`M${x} ${y-10}V${y-4}L${x+8} ${y-1}`,'#E2B48C',6,'stroke-linecap="round" stroke-linejoin="round"')+ligne(`M${x} ${y-9}L${x+5} ${y-16}`,'#E2B48C',3,'stroke-linecap="round"')+rond(x-1,y-16,5.5,'#E2B48C',S);
  const mytheHist=svg(212,r(0,0,166,212,'#FFF1D6')+r(174,0,166,212,'#E3EEF6')+tx(83,18,'Le mythe',13.5,'#7A4E0E')+tx(257,18,'L’archéologie',13.5,B)
    +r(0,128,166,10,'#B9CE8E')+louve(18,130)+bebe(74,131)+bebe(92,131)
    +tx(83,158,'Romulus et Rémus,',11.5)+tx(83,173,'sauvés par une louve',11.5)+tx(83,196,'fondation en -753',12,R)
    +p('M184 84Q186 62 220 52Q254 62 256 84Z','#C9A65A',S)+r(190,84,60,26,'#B98A5A',S)+r(213,88,14,22,'#4A3422')+[200,242].map(x=>ligne(`M${x} 60L${x+(x<220?-4:4)} 80`,'#8A6A2A',1.5)).join('')
    +r(174,110,166,10,'#B9CE8E')+r(174,120,166,20,'#9A7448')+[194,206,234,246].map(x=>r(x-3,120,6,13,'#3A2A1C')).join('')+p('M276 120H330V140H276Z','#7A5834')+p('M290 138q-4 -9 4 -12h10q8 3 4 12Z','#C5794B',S)+ligne('M318 110L324 136','#6B4A2B',3)
    +p('M320 134h8l-3 8h-3Z','#8B8790',S)+tx(298,82,'cabane',11)+tx(298,95,'reconstituée',11)+tx(257,158,'traces de cabanes',11.5)+tx(257,173,'sur le mont Palatin',11.5)+tx(257,196,'VIIIe siècle av. J.-C.',12,R),
    'À gauche, le mythe de la louve ; à droite, les traces de cabanes trouvées par les archéologues');
  const W=a=>20+(a+753)*.238;
  const regimes=svg(222,r(0,0,340,222,F)+r(W(-753),100,W(-509)-W(-753),34,'#F0CB62',S)+r(W(-509),100,W(-27)-W(-509),34,'#8DB9E3',S)+r(W(-27),100,W(476)-W(-27),34,'#C9A3DB',S)
    +tx(49,121,'Royauté',11.5)+tx(135,121,'République',13)+tx(252,121,'Empire',13)
    +[[-753,-4+8],[-509,0],[-27,-8],[476,0]].map(([a,d])=>ligne(`M${W(a)} 96V140`,R,2.5)+tx(W(a)+d,153,a,12,R)).join('')+ligne(`M${W(0)} 134V158`,'#4A4036',1.5)+tx(W(0)+14,170,'an 1',11,'#555')
    +p('M36 84V64L43 72L49 60L55 72L62 64V84Z','#F2C230',S)+tx(49,54,'un roi',12)
    +[122,148].map(x=>`<g transform="translate(${x} 84) scale(1.5)">${pion(0,0,B)}</g>`).join('')+tx(135,28,'2 consuls élus',12)+tx(135,42,'pour un an',12)+tx(135,56,'+ le Sénat',12)
    +`<g transform="translate(252 86) scale(1.9)">${pion(0,0,'#7A4FA0')}</g>`+ligne('M244 69Q242 58 249 54M260 69Q262 58 255 54','#3F8A45',3,'stroke-linecap="round"')+tx(252,44,'un empereur',12)
    +[[-753,-509,'244 ans'],[-509,-27,'482 ans']].map(([a,b,s])=>tx((W(a)+W(b))/2,90+0,'',11)+ligne(`M${W(a)+3} 182H${W(b)-3}`,'#4A4036',2)+tx((W(a)+W(b))/2,198,s,11.5)).join('')
    +tx(252,188,'476 : fin de l’Empire',11)+tx(252,202,'d’Occident',11),
    'Frise à l’échelle : Royauté, République puis Empire');
  const conquetes=zone([-11,52,32,29],{},pos=>fl(pos,[13.4,41.2],[16.4,38.8],R,-1,3)+fl(pos,[11.5,41],[10.5,37.6],R,4,3)+fl(pos,[14,42.3],[21.3,40],R,-8,3)+fl(pos,[11.3,42.8],[4.2,46],R,-4,3)
      +(([a,b])=>rond(a,b,6,'#2B2B3A','stroke="#fff" stroke-width="2"')+etiq(a+36,b-8,'Rome',36))(pos(12.5,41.9))
      +num(1,...pos(13.5,39))+lieu(pos,10.3,36.85,-16,16,2)+num(3,...pos(22.3,39.6))+num(4,...pos(2.6,46.8))+mer(pos,18,34.8,'mer Méditerranée',12),
      'Carte : depuis Rome, conquête de l’Italie, puis de Carthage, de la Grèce et de la Gaule');

  // ── 7. Monothéisme juif ──
  const TI='stroke-dasharray="7 4"',VI='#7A4FA0';
  const hebreux=zone([27.5,38.5,49.5,27],{},pos=>fleuve(pos,NIL.slice(5))+fleuve(pos,EUPH)+fleuve(pos,TIG)
      +fl(pos,[45.4,31],[36.3,33.2],VI,19,3,TI)+fl(pos,[31.5,30.5],[35,31],VI,15,3,TI)
      +fl(pos,[35.8,31.5],[43.8,32.1],R,7,3)+(([a,b])=>rond(a,b,5,'#2B2B3A','stroke="#fff" stroke-width="1.5"'))(pos(35.2,31.8))+(([a,b])=>rond(a,b,5,'#2B2B3A','stroke="#fff" stroke-width="1.5"'))(pos(44.4,32.5))
      +nom(pos,32.9,32.5,'Jérusalem',60)+nom(pos,46.3,32.9,'Babylone',54)+nom(pos,29.3,28.9,'Égypte',44)+nom(pos,43.9,35.1,'Mésopotamie',78)
      +num(1,...pos(39.2,34.5))+num(2,...pos(33.5,28.6))+num(3,...pos(40.3,30.3))+mer(pos,30.5,34.6,'Méditerranée',11),
      'Carte : les voyages d’Abraham et de Moïse dans la Bible, et l’exil à Babylone')+cles([[VI,'pointillés : récit de la Bible'],[R,'trait plein : fait historique']]);
  const J=a=>22+(a+1000)*.262;
  const juifs=svg(214,r(0,0,340,214,F)+axe(14,336,92)+[-1000,-800,-600,-400,-200].map(a=>ligne(`M${J(a)} 88V96`,'#4A4036',1.5)).join('')+tx(J(-1000)+6,108,'-1000',10.5,'#555')+ligne(`M${J(0)} 84V100`,'#4A4036',2.5)+tx(J(0)-2,112,'an 1',10.5,'#555')
    +[[-722,1,-12],[-587,2,-8],[-538,3,16],[70,4,0]].map(([a,n,d])=>ligne(`M${J(a)} 92L${J(a)+d} 56`,R,2)+rond(J(a),92,5,R,'stroke="#fff"')+num(n,J(a)+d,50)+tx(J(a)+d+(n==2?-3:n==3?3:0),32,a,12,R)).join('')
    +r(J(-800),122,J(-50)-J(-800),22,'#F3CE73',S)+tx(174,137,'écriture de la Bible',12)
    +r(J(-950),152,J(-587)-J(-950),18,'#CFE0F3',S)+r(J(-515),152,J(70)-J(-515),18,'#CFE0F3',S)+tx(82,165,'1er Temple',11)+tx(226,165,'second Temple',11)
    +tx(170,194,'Les sources confirment les faits 1 à 4.',11.5,R),
    'Frise : chute du royaume d’Israël, prise de Jérusalem, retour d’exil, destruction du second Temple, et mise par écrit de la Bible');
  const livre=(x,y,w,c)=>p(`M${x} ${y-16}Q${x-w/2} ${y-26} ${x-w} ${y-16}V${y+18}Q${x-w/2} ${y+8} ${x} ${y+18}Q${x+w/2} ${y+8} ${x+w} ${y+18}V${y-16}Q${x+w/2} ${y-26} ${x} ${y-16}Z`,c,S)+ligne(`M${x} ${y-16}V${y+18}`,'#4A4036',1.5);
  const heritage=svg(206,r(0,0,340,206,F)+r(82,8,176,72,'#CFE0F3','rx="10" stroke="#4A4036" stroke-width="1.5"')+tx(170,26,'Judaïsme',14)+tx(170,43,'un dieu unique',11.5)+tx(170,58,'Bible hébraïque',11.5)+tx(170,72,'Abraham, Moïse',11.5)
    +r(8,136,150,62,'#FFF1C9','rx="10" stroke="#4A4036" stroke-width="1.5"')+tx(83,154,'Christianisme',14)+tx(83,171,'la Bible hébraïque devient',11)+tx(83,186,'l’Ancien Testament',11)
    +r(182,136,150,62,'#DDF0E0','rx="10" stroke="#4A4036" stroke-width="1.5"')+tx(257,154,'Islam',14)+tx(257,171,'Abraham et Moïse,',11)+tx(257,186,'figures importantes',11)
    +fleche(134,82,92,132,R,0,3)+fleche(206,82,248,132,R,0,3)+tx(170,112,'s’inspirent du',11.5,R)+tx(170,126,'judaïsme',11.5,R),
    'Le christianisme et l’islam s’inspirent du judaïsme');

  // ── 8. Empire romain ──
  const LIM=[[-12,36],[-12,45],[-6.5,49.3],[-5.7,52],[-4.9,54.4],[-4.6,55.2],[-3,55],[-1.2,55.1],[2.3,53],[3.6,52.1],[4.6,52.1],[6.1,51.8],[7.4,50.5],[8.6,50.1],[9.6,49],[12,48.9],[13.5,48.5],[16.3,48.2],[18.8,47.8],[19,46],[20.4,45.2],[21.2,46.5],[22.8,47.2],[24.6,47],[25.8,46],[25.6,44.8],[28,45.3],[29.9,45.2],[33,43.5],[38,42.5],[41.6,42.4],[45,41.2],[47.5,39.6],[46,37.5],[45.3,35.5],[46.8,33.3],[48.3,30.4],[47.6,29.9],[46,30.6],[43.5,32.5],[41,34],[39,34.2],[37.6,32],[36.8,30],[35.5,28.2],[34.6,27.3],[36,23.8],[31.5,23.8],[30.5,27],[29,29],[25,30],[22,30],[19,29.5],[15,30.5],[11,32],[9,33.2],[6,34.5],[2,35],[-2,34.3],[-5,33.8],[-7.6,33.5],[-12,33.5]];
  // La surface colorée est limitée aux terres grâce à un découpage par la carte.
  const empire=zone([-12,57,50,24],{},pos=>{const [x0,y0]=xy(-12,57),k=340/(xy(50,57)[0]-x0);
    return `<clipPath id="histoire-6e-decoupe"><use href="#carte-terre" transform="scale(${k.toFixed(3)}) translate(${-x0} ${-y0})"/></clipPath>`+p(trace(pos,LIM)+'Z','#D98B7E','clip-path="url(#histoire-6e-decoupe)"')
      +ligne(trace(pos,LIM.slice(10,28)),'#5A1E18',3,'stroke-linejoin="round"')+ligne(trace(pos,LIM.slice(5,8)),'#5A1E18',3.5)
      +(([a,b])=>rond(a,b,5.5,'#2B2B3A','stroke="#fff" stroke-width="2"')+etiq(a+28,b-6,'Rome',36))(pos(12.5,41.9))
      +num(1,...pos(1.4,57-2.3))+num(2,...pos(13,51.5))+lieu(pos,4.5,47.5,-22,2,3)+lieu(pos,4.84,45.76,18,-3,4)+lieu(pos,4.36,43.84,-20,6,5)+etiq(...pos(18.5,34.6),'Mare Nostrum',88,'#CFE6F4','#1F5A86')+tx(...pos(39,26),'',10);},
    'Carte de l’Empire romain à sa plus grande étendue, tout autour de la Méditerranée');
  const ville=svg(262,r(0,0,340,262,'#DCE9C4')+r(44,30,232,196,'#EADCC0','stroke="#7B746A" stroke-width="5"')
    +[49,84,119,171,206,241].map((x,i)=>[37,80,141,184].map((y,j)=>(j<2&&(i==3||i==4))||(j==2&&i<2)||(j==3&&i>3)?'':r(x,y,30,34,'#D99C78',S)+r(x+9,y+10,12,14,'#F1E4CC',S)).join('')).join('')
    +r(154.5,8,11,246,'#9C968C')+r(20,128-5,292,11,'#9C968C')
    +r(171,46,65,72,'#F7F1E3',S)+r(175,50,20,28,'#C7B8DE',S)+[178,183,187,192].map(x=>rond(x,75,1.3,'#4A4036')).join('')+r(199,50,33,15,'#BFD1E6',S)+r(216,72,16,16,'#E8C07A',S)
    +r(49,141,65,34,'#BFDDF0',S)+r(53,146,22,24,'#4F97CC',S)+rond(100,158,9,'#4F97CC',S)
    +p('M209 214A29.5 29.5 0 0 1 268 214Z','#EFE0B8',S)+p('M219 214A19.5 19.5 0 0 1 258 214Z','#E2CC94',S)+r(212,213,53,7,'#B98A5A',S)
    +`<ellipse cx="306" cy="78" rx="24" ry="34" fill="#EFE0B8" ${S}/><ellipse cx="306" cy="78" rx="17" ry="26" fill="#DEC68C" ${S}/><ellipse cx="306" cy="78" rx="10" ry="17" fill="#F2DDA0" ${S}/>`
    +r(178,234,148,24,'#EFE0B8','rx="12" stroke="#4A4036" stroke-width="1.5"')+r(184,239,136,14,'#E6C98A','rx="7" stroke="#4A4036"')+ligne('M200 246H304','#4A4036',3)
    +r(0,58,46,8,'#8FB9D6',S)+[6,18,30].map(x=>ligne(`M${x} 66v8`,'#7B746A',4)).join('')
    +num(1,160,22)+num(2,26,128)+num(3,200,98)+num(4,82,177)+num(5,238.5,203)+num(6,306,78)+num(7,252,246)+num(8,22,48)+num(9,134,97),
    'Plan d’une ville romaine quadrillée avec neuf éléments numérotés');
  const toge=(x,y,o)=>`<g transform="translate(${x} ${y}) scale(1.5)">${pion(0,0,o?VI:'#fff').replace(/\/>/g,` stroke="${VI}" stroke-width="1"/>`)}</g>`;
  const serf=(x,y)=>`<g transform="translate(${x} ${y}) scale(1.5)">${pion(0,0,'#8B8790')}</g>`;
  const caracalla=svg(192,[[4,'Avant 212',2,'#F3EEE2'],[100,'Après 212',8,'#EADFF3']].map(([y,s,n,c])=>r(4,y,332,88,c,'rx="9"')+tx(170,y+18,s,13.5,R)+[...Array(8)].map((_,i)=>toge(24+i*25,y+54,i<n)).join('')+[252,277,302].map(x=>serf(x,y+54)).join('')+ligne(`M230 ${y+26}V${y+80}`,'#4A4036',1.5,'stroke-dasharray="4 3"')+tx(112,y+75,n==2?'hommes libres : une partie':'hommes libres : tous citoyens',11.5)+tx(282,y+75,'esclaves',11.5)).join(''),
    'Avant 212, une partie des hommes libres est citoyenne ; après 212, tous les hommes libres le sont, mais pas les esclaves')+cles([[VI,'plein : citoyen romain'],['#FFFFFF;box-shadow:inset 0 0 0 1.5px #7A4FA0','vide : pas citoyen']]);

  // ── 9. Chrétiens ──
  const diffChr=zone([-3,50,42,28],{},pos=>fl(pos,[35.2,32.6],[35.4,36.3],R,0,3)+fl(pos,[34,37.2],[24.6,38.6],R,-9,3)+fl(pos,[22,38.4],[13.6,41.3],R,-6,3)+fl(pos,[33.8,31.6],[13.8,40.6],B,-16,2.2,'stroke-dasharray="6 4"')
      +rond(...pos(35.2,31.8),6,'#2B2B3A','stroke="#fff" stroke-width="2"')+nom(pos,38.1,30.3,'Jérusalem',62)+lieu(pos,12.5,41.9,-16,-14,4)+lieu(pos,4.84,45.76,16,-12,5,'#8A5A12')
      +num(1,...pos(31.8,32.9))+num(2,...pos(37.8,35.2))+num(3,...pos(22.7,40.2))+mer(pos,5,38.3,'mer Méditerranée',11),
      'Carte : le christianisme part de Jérusalem vers l’Orient, la Grèce et Rome');
  const C=a=>18+a*.61;
  const chret=svg(226,r(0,0,340,226,F)+r(C(30),90,C(313)-C(30),30,'#F3E1C0',S)+r(C(313),90,C(380)-C(313),30,'#BFDDF0',S)+r(C(380),90,C(476)-C(380),30,'#C9A3DB',S)+axe(12,336,120)
    +[[64,68],[177,183]].map(([a,b])=>r(C(a)-2.5,90,(b-a)*.61+2,30,R)).join('')+r(C(303),90,C(313)-C(303),30,R)
    +[[30,1,-4,66],[64,2,0,40],[177,3,0,66],[303,4,-8,66],[313,5,0,24],[380,6,-10,66],[392,7,2,40],[395,8,16,66],[476,9,0,66]].map(([a,n,d,y])=>ligne(`M${C(a)} 90L${C(a)+d} ${y}`,'#4A4036',1.5)+num(n,C(a)+d,y)).join('')
    +[0,100,200,300,400,500].map(a=>ligne(`M${C(a)} 117V124`,'#4A4036',1.5)+tx(C(a)+(a==0?3:0),136,a||'an 1',10.5,'#555')).join('')
    +ligne(`M${C(36)} 142v6H${C(309)}v-6`,'#8A5A12',2)+tx(122,164,'refusé : persécutions par moments',11.5,'#7A4E0E')
    +ligne(`M${C(317)} 142v6H${C(376)}v-6`,B,2)+ligne(`M${C(347)} 148V172`,B,1.5)+tx(C(347)-4,185,'toléré',12,B)
    +ligne(`M${C(384)} 142v6H${C(473)}v-6`,VI,2)+tx(286,164,'officiel',12,VI)+tx(104,210,'en rouge : temps de persécution',11,R),
    'Frise de l’an 1 à 500 : le christianisme persécuté, puis toléré en 313, puis officiel en 380');
  const bible=svg(178,r(0,0,340,178,F)+r(6,6,328,166,'#F6F1E6','rx="12" stroke="#4A4036" stroke-width="1.5"')+tx(170,24,'La Bible des chrétiens',14)
    +r(16,36,148,126,'#CFE0F3','rx="9"')+tx(90,54,'Ancien Testament',13)+livre(90,88,32,'#fff')+tx(90,130,'= la Bible hébraïque,',11.5)+tx(90,146,'texte sacré des juifs',11.5)
    +r(176,36,148,126,'#FFF1C9','rx="9"')+tx(250,54,'Nouveau Testament',13)
    +['Marc','Matthieu','Luc','Jean'].map((s,i)=>{const x=184+(i%2)*68,y=62+(i/2|0)*25;return r(x,y,64,21,'#fff',S)+tx(x+32,y+15,s,11.5);}).join('')+tx(250,127,'4 Évangiles',11.5,R)+r(196,134,108,21,'#fff',S)+tx(250,149,'lettres de Paul',11.5),
    'La Bible des chrétiens : Ancien Testament, puis Nouveau Testament avec quatre Évangiles et les lettres de Paul');

  // ── 10. Rome et la Chine ──
  const TER=[[36.2,36.2],[44.4,33.1],[51,35.6],[61.8,37.6],[67,39.6],[76,39.5],[88,40.5],[95,40.1],[103.8,36],[109,34.3]];
  const soie=zone([-3,58,125,-8],{},pos=>ligne(trace(pos,TER),R,3,'stroke-linejoin="round"')
      +ligne(trace(pos,[[109,34.3],[113,30],[113.5,22.5],[110,17],[109.5,11],[105,7],[104,1.5],[100,4],[95,6.5],[85,7],[79,6],[76,9],[72,16],[60,15],[50,13],[43.5,12],[40,18],[34,27],[32.6,29.9]]),B,2.5,'stroke-dasharray="6 4" stroke-linejoin="round"')
      +ligne(trace(pos,[[36,36],[30,35],[22,35.6],[16,38],[12.5,41.9]]),B,2.5,'stroke-dasharray="6 4"')+ligne(trace(pos,[[31,31.3],[24,34.6]]),B,2.5,'stroke-dasharray="6 4"')
      +lieu(pos,12.5,41.9,-8,-18,1)+lieu(pos,109,34.3,8,-20,2)+num(3,...pos(54,30.2))+num(4,...pos(68,45.5))+num(5,...pos(78,21))+num(6,...pos(62,7.5))+mer(pos,78,-3,'océan Indien',11),
      'Carte : pistes terrestres et routes maritimes entre Rome et Chang’an')+cles([[R,'trait plein : pistes terrestres'],[B,'pointillés : routes maritimes']]);
  const H=a=>24+(a+250)*.4;
  const han=svg(176,r(0,0,340,176,F)+r(H(-27),30,H(220)-H(-27),112,'#E4F3DC')+tx((H(-27)+H(220))/2,22,'en même temps : près de 250 ans',11.5,V)
    +r(H(-206),48,H(220)-H(-206),28,'#F3A58F',S)+tx(H(7),67,'Chine des Han',13)+r(H(-27),100,H(476)-H(-27),28,'#C9A3DB',S)+tx(H(224),119,'Empire romain',13)
    +[[-206,'-206',-2,43],[220,'220',16,43],[-27,'-27',-14,119],[476,'476',0,95]].map(([a,s,d,y])=>tx(H(a)+d,y,s,12,R)).join('')
    +axe(14,336,150)+[-200,-100,0,100,200,300,400].map(a=>ligne(`M${H(a)} 146V154`,'#4A4036',1.5)+tx(H(a),167,a||'an 1',10.5,'#555')).join('')
    +[[-138,1],[166,2]].map(([a,n])=>ligne(`M${H(a)} 76V${n==1?92:88}`,'#4A4036',2)+num(n,H(a),88)).join(''),
    'Frise : la Chine des Han de -206 à 220 et l’Empire romain de -27 à 476');
  const chaine=svg(168,r(0,0,340,168,'#FBF6EC')+[['Rome','#EADFF3',34],['Parthes','#FFF1C9',124],['Asie','#FFF1C9',214],['Chine','#F8D9CE',306]].map(([s,c,x],i)=>r(x-31,66,62,36,c,'rx="8" stroke="#4A4036" stroke-width="1.5"')+(i==2?tx(x,81,'Asie',11.5)+tx(x,94,'centrale',11.5):tx(x,88,s,12.5))).join('')
    +[[275,245],[183,155],[93,65]].map(([a,b])=>fleche(a,75,b,75,R,0,2.5)+fleche(b,93,a,93,'#8A6A12',0,2.5)).join('')
    +tx(182,20,'vers Rome : soie, laque, fer',12.5,R)+fleche(86,16,40,16,R,0,3)+ligne('M93 52V46H245V52','#4A4036',1.5)+tx(169,40,'des intermédiaires',12)
    +tx(158,130,'vers l’Est : or et argent, verre,',12.5,'#6B4E08')+tx(158,147,'vin, corail, laine',12.5,'#6B4E08')+fleche(268,134,320,134,'#8A6A12',0,3),
    'La soie va de la Chine à Rome et l’or va vers l’Est, en passant par des intermédiaires');

  const f=(id,titre,avant,s,legende,note)=>({id:'histoire-6e-'+id,titre,avant,svg:s,legende,note});
  return {
    'reperes-temps':[
      f('an1','Calculer une durée autour de l’an 1','Avant et après',an1,null,'Il n’y a pas d’année 0. Avant l’an 1, les années se comptent « à l’envers ».'),
      f('siecles','Trouver le siècle d’une date','Siècles et',siecles,null,'On prend le nombre de centaines et on ajoute 1. Attention : l’an 300 est le dernier du IIIe siècle.'),
      f('periodes','Les grandes périodes, à l’échelle','Les grandes périodes',periodes,null,'La Préhistoire ne tient pas dans le dessin : à cette échelle, elle serait plus de 1 000 fois plus longue que tout le reste.')],
    'debuts-humanite':[
      f('especes','Plusieurs espèces humaines','Une très longue',especes,['Toumaï (Tchad), environ 7 millions d’années','Lucy, australopithèque (Éthiopie), environ 3,2 millions d’années','Homo habilis, environ 2,5 millions d’années','Homo erectus, environ 2 millions d’années','Néandertal, d’environ -400 000 à -40 000','Homo sapiens, d’environ -300 000 à aujourd’hui'],'Les points 1 à 4 marquent seulement l’âge des fossiles ou le début de l’espèce.'),
      f('migrations','Homo sapiens peuple la Terre','Le peuplement',migr,['L’Afrique, berceau de l’humanité','Le Proche-Orient : sortie d’Afrique il y a plus de 100 000 ans','L’Asie','L’Australie, vers -65 000/-50 000','L’Europe, vers -45 000','L’Amérique, au moins vers -15 000','La Béringie : passage entre la Sibérie et l’Alaska','Djebel Irhoud (Maroc) : plus anciens restes connus'],'Les flèches montrent des directions, pas des chemins exacts. La flèche qui sort à droite rentre à gauche : la Terre est ronde.'),
      f('glaciaire','Pourquoi pouvait-on passer à pied ?','Le peuplement',niveau,null,'Les lignes en pointillés montrent le niveau actuel de la mer.')],
    'neolithique':[
      f('neolithique-diffusion','Du Croissant fertile à l’Europe','La diffusion',diffusion,['Le Croissant fertile : début vers -10 000/-9 000','Par la vallée du Danube','Par la Méditerranée','Territoire de la France : vers -6000/-5500','Çatal Höyük, gros village vers -7000'],'Les flèches indiquent des directions, pas des trajets exacts.'),
      f('comparer','Ce qui change au Néolithique','Agriculture et',deuxAges,null,'Le changement est profond, mais très lent : il s’étale sur des milliers d’années.'),
      f('megalithes','Reconnaître les mégalithes','Vers la fin',megal,['Le menhir : une pierre levée','Le dolmen : une dalle posée sur des pierres, une tombe collective','Des alignements de menhirs, comme à Carnac','Un cercle de pierres, comme à Stonehenge'])],
    'premiers-etats':[
      f('fleuves','Les premiers États, près des grands fleuves','Des villes aux',fleuves,['Uruk (la cité d’Ur est toute proche)','Babylone','Les pyramides de Gizeh','La Basse-Égypte, au nord : le delta','La Haute-Égypte, au sud'],'En vert : les terres fertiles le long des fleuves. Le Nil coule du sud vers le nord.'),
      f('ecriture','Du dessin aux clous','L\'invention de',ecriture,null,'Exemple simplifié : le signe de l’épi devient un groupe de petits clous. C’est l’écriture cunéiforme.'),
      f('crue','La crue du Nil','L\'Égypte, un',crueNil,null,'La vallée est vue en coupe. La crue revient chaque été.')],
    'cites-grecques':[
      f('cites-grecques-carte','Des cités autour de la mer Égée','Un monde grec',egee,['Athènes','Sparte','Corinthe','Thèbes','Olympie : sanctuaire de Zeus','Delphes : sanctuaire d’Apollon','Le mont Olympe, séjour des dieux','Troie, la ville de l’Iliade','Phocée : des Grecs en partent vers -600 et fondent Massalia (Marseille)']),
      f('institutions','Qui décide à Athènes ?','Athènes, la',athenes,null,'C’est une démocratie directe : les citoyens votent eux-mêmes les lois.'),
      f('citoyens','Peu d’habitants sont citoyens','Les limites',habitants,null,'1 silhouette = 10 000 habitants. Environ 40 000 citoyens sur peut-être 300 000 habitants. Exclus : les femmes, les métèques, les esclaves ; les enfants ne votent pas non plus.')],
    'rome-mythe':[
      f('mythe','Comparer le mythe et les fouilles','Ce que disent',mytheHist,null,'Les fouilles ne prouvent pas le mythe. Elles montrent que des villages existaient bien à cette époque.'),
      f('regimes','Trois régimes, à l’échelle','Les trois régimes',regimes,null,'Le premier empereur est Auguste, en -27.'),
      f('conquetes','Rome conquiert la Méditerranée','De la petite',conquetes,['D’abord l’Italie','Carthage, la cité du général Hannibal','La Grèce','La Gaule, conquise par Jules César'],'Les flèches partent de Rome et montrent les directions des conquêtes.')],
    'monotheisme-juif':[
      f('monotheisme-juif-carte','Récits de la Bible et fait historique','Croyances et',hebreux,['Abraham quitte la Mésopotamie pour Canaan','Moïse fait sortir les Hébreux d’Égypte','L’Exil à Babylone, en -587'],'Pour Abraham et Moïse, il n’y a aucune trace archéologique : leurs trajets sont donnés à titre indicatif.'),
      f('monotheisme-juif-frise','Des faits confirmés par les sources','Croyances et',juifs,['-722 : les Assyriens détruisent le royaume d’Israël','-587 : Nabuchodonosor II prend Jérusalem et détruit le Temple','-538 : Cyrus permet le retour des exilés','70 ap. J.-C. : les Romains détruisent le second Temple'],'Les dates de construction des Temples et de l’écriture de la Bible sont approximatives.'),
      f('heritage','Trois monothéismes liés','Une religion qui',heritage)],
    'empire-romain':[
      f('empire-romain-carte','L’Empire autour de la Méditerranée','Un immense',empire,['Le mur d’Hadrien','Le limes, frontière fortifiée (trait foncé)','Alésia : défaite de Vercingétorix en -52','Lugdunum (Lyon)','Nemausus (Nîmes)'],'Carte simplifiée, au début du IIe siècle ap. J.-C. Le limes existe aussi en Afrique et en Orient. Le mur d’Hadrien a été construit juste après Trajan.'),
      f('ville','Le plan d’une ville romaine','La romanisation',ville,['Le cardo, grande rue','Le decumanus, l’autre grande rue','Le forum : temple, basilique, curie','Les thermes : bains publics','Le théâtre','L’amphithéâtre : combats de gladiateurs','Le cirque : courses de chars','L’aqueduc, qui amène l’eau','Les maisons, dans un plan quadrillé']),
      f('caracalla','212 : l’édit de Caracalla','L\'exemple de la Gaule r',caracalla,null,'Le nombre de silhouettes est un exemple, pas une proportion exacte.')],
    'chretiens-empire':[
      f('chretiens-empire-diffusion','Le christianisme se diffuse','La diffusion',diffChr,['Jérusalem, où Jésus est crucifié vers 30','La Méditerranée orientale','La Grèce','Rome','Lyon : des chrétiens y sont persécutés en 177'],'Trait plein : par étapes. Pointillés : par la mer. Les flèches montrent des directions, pas les trajets exacts.'),
      f('chretiens-empire-frise','Refusé, toléré, puis officiel','Du christianisme',chret,['Vers 30 : mort de Jésus','64 : persécution sous Néron','177 : persécution à Lyon','303 : « grande persécution » de Dioclétien','313 : édit de Milan, liberté de culte','380 : religion officielle (Théodose)','392 : les cultes païens sont interdits','395 : partage de l’empire en deux','476 : fin de l’Empire d’Occident'],'Entre les persécutions, il y a de longues périodes de tolérance.'),
      f('bible','Les textes des chrétiens','Les sources',bible)],
    'rome-chine-han':[
      f('rome-chine-han-carte','Les routes de la soie','La route de',soie,['Rome','Chang’an, capitale des Han','L’empire des Parthes','Les marchands d’Asie centrale','L’Inde, escale des bateaux','La route maritime'],'Tracés simplifiés : il y avait plusieurs pistes et plusieurs routes maritimes.'),
      f('rome-chine-han-frise','Deux empires à la même époque','Deux grands',han,['Vers -138 : Wudi envoie Zhang Qian vers l’ouest','166 : des envoyés se disant de Da Qin (Rome) arrivent à la cour Han']),
      f('chaine','Des échanges par intermédiaires','Ce que chacun',chaine,null,'Aucun marchand ne fait tout le trajet. D’autres routes passent par l’Inde, qui vend des épices, des pierres précieuses et du coton.')]
  };
})();
