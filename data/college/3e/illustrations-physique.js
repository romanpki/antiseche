// Illustrations du cours de physique-chimie de 3e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['physique-3e']=(function(){
  const {svg,r,p,num,S,fleche}=ILLU;
  const N='#2B2B3A',ROUGE='#B3261E',VERT='#2F6B34',BLEU='#2C5F93',BRUN='#7A4300',VIOLET='#553C88',EAU='#BFE0F2',GRIS='#6B6875',J='#E0A21B';
  const T=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const L=(d,c='#4A4036',e=1.5,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" ${o}/>`;
  const O=(x,y,q,f,o='')=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${q}" fill="${f}" ${o}/>`;
  const G=(x,y,k,c,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${c}</g>`;
  const fond=(h,c='#F6F8FC')=>r(0,0,340,h,c);
  const boite=(x,y,w,h,f,c,o='')=>r(x,y,w,h,f,`stroke="${c}" stroke-width="2" rx="8" ${o}`);
  const TR='stroke-dasharray="5 4"';
  // Atomes des modèles moléculaires : couleur et symbole.
  const AT={H:['#FFFFFF',8,N],O:['#D9362B',11,'#fff'],C:['#33333B',12,'#fff'],N:['#2F62B5',11,'#fff']};
  const at=(x,y,s)=>O(x,y,AT[s][1],AT[s][0],'stroke="#33333B" stroke-width="1.3"')+T(x,y+4,s,11,AT[s][2]);
  const mol={H2O:(x,y)=>at(x-13,y+9,'H')+at(x+13,y+9,'H')+at(x,y,'O'),CO2:(x,y)=>at(x-19,y,'O')+at(x+19,y,'O')+at(x,y,'C'),
    O2:(x,y)=>at(x-9,y,'O')+at(x+9,y,'O'),H2:(x,y)=>at(x-7,y,'H')+at(x+7,y,'H'),N2:(x,y)=>at(x-9,y,'N')+at(x+9,y,'N'),
    CH4:(x,y)=>at(x-13,y-13,'H')+at(x+13,y-13,'H')+at(x-13,y+13,'H')+at(x+13,y+13,'H')+at(x,y,'C')};
  const tube=(x,y,h,niv,c,dans='')=>p(`M${x-13} ${y+h-niv}V${y+h-13}A13 13 0 0 0 ${x+13} ${y+h-13}V${y+h-niv}Z`,c)+dans+L(`M${x-16} ${y}H${x-13}V${y+h-13}A13 13 0 0 0 ${x+13} ${y+h-13}V${y}H${x+16}`,'#4A5A6A',2);
  const balance=(x,y,a)=>r(x-36,y,72,5,'#B8BCC4',S)+r(x-32,y+5,64,24,'#E4E6EA',S)+r(x-27,y+9,54,16,'#CFE3C0','stroke="#5A6B50"')+T(x,y+21,a,12);
  const flamme=(x,y,k=1)=>G(x,y,k,p('M0 0Q-11 -6 -6 -16Q-3 -20 -1 -28Q9 -18 8 -8Q7 -2 0 0Z','#F28C28','stroke="#B3261E" stroke-width="1.2"')+p('M0 -1Q-5 -5 -1 -13Q5 -8 0 -1Z','#FFE27A'));

  // ── Atomes ──
  const noy=[[-11,-14,1],[0,-14,0],[11,-14,1],[-16.5,-4.5,0],[-5.5,-4.5,1],[5.5,-4.5,0],[16.5,-4.5,1],[-11,5,1],[0,5,0],[11,5,0],[-5.5,14.5,0],[5.5,14.5,1]];
  const atome=svg(222,fond(222)+O(112,108,92,'#E3ECF8',`stroke="${BLEU}" stroke-width="1.5" ${TR}`)
    +noy.map(([x,y,k])=>O(112+x,104+y,6,k?'#D9362B':'#C9CBD3','stroke="#33333B" stroke-width="1"')+(k?L(`M${109+x} ${104+y}h6M${112+x} ${101+y}v6`,'#fff',1.6):'')).join('')
    +[[60,62],[134,42],[178,92],[160,160],[84,170],[42,118]].map(([x,y])=>O(x,y,6.5,BLEU)+L(`M${x-3.5} ${y}h7`,'#fff',2)).join('')
    +L('M134 96L214 66M184 92L214 112M150 130L214 160',N,1)+T(218,58,'noyau',13,ROUGE,'start')+T(218,73,'6 protons (+)',11,ROUGE,'start')+T(218,87,'et des neutrons',11,GRIS,'start')
    +T(218,112,'6 électrons (-)',12,BLEU,'start')+T(218,160,'du vide',13,N,'start')+T(112,216,'6 charges + et 6 charges - : atome neutre',11.5,VERT),'Atome de carbone : au centre un noyau avec 6 protons et des neutrons, autour 6 électrons, entre les deux du vide');
  const cellM=(x,y,m,f,n)=>r(x,y,110,92,'#fff','stroke="#C5CBDA" rx="8"')+mol[m](x+55,y+32)+T(x+55,y+70,f,13,ROUGE)+T(x+55,y+85,n,10.5);
  const molecules=svg(224,fond(224)+cellM(3,4,'H2O','H₂O','eau')+cellM(115,4,'CO2','CO₂','dioxyde de carbone')+cellM(227,4,'CH4','CH₄','méthane')
    +cellM(3,100,'O2','O₂','dioxygène')+cellM(115,100,'H2','H₂','dihydrogène')+cellM(227,100,'N2','N₂','diazote')
    +at(24,208,'H')+T(36,212,'hydrogène',10.5,N,'start')+at(112,208,'O')+T(127,212,'oxygène',10.5,N,'start')+at(188,208,'C')+T(204,212,'carbone',10.5,N,'start')+at(266,208,'N')+T(281,212,'azote',10.5,N,'start'),'Modèles des molécules d’eau, de dioxyde de carbone, de méthane, de dioxygène, de dihydrogène et de diazote');
  const bac=(x,dens,ob,y)=>r(x,64,104,62,EAU)+ob+L(`M${x} 46V126H${x+104}V46`,'#4A5A6A',2.4);
  const massevol=svg(216,fond(216)+L('M113 8V208M226 8V208','#C5CBDA',1)+T(56,20,'mesurer',12.5,BLEU)
    +r(36,67,40,55,'#F2D88A')+L('M36 40V122H76V40','#4A5A6A',2.4)+[0,1,2,3,4,5,6].map(i=>L(`M76 ${122-i*11}h${i===5?-14:-8}`,N,1.2)).join('')+T(81,71,'50',11,N,'start')+T(81,83,'cm³',10.5,N,'start')+balance(56,124,'40 g')
    +T(56,174,'ρ = m / V',12.5)+T(56,191,'= 40 / 50',12)+T(56,208,'= 0,8 g/cm³',12.5,ROUGE)
    +T(169,20,'moins dense',12.5,VERT)+r(122,64,94,62,EAU)+r(152,56,34,40,'#F2D88A',S)+T(169,78,'0,8',12)+L('M122 46V126H216V46','#4A5A6A',2.4)+T(169,174,'0,8 < 1',13)+T(169,191,'l’objet flotte',12,VERT)
    +T(283,20,'plus dense',12.5,ROUGE)+r(236,64,94,62,EAU)+r(266,86,34,40,'#9AA0A6',S)+T(283,110,'2,7',12)+L('M236 46V126H330V46','#4A5A6A',2.4)+T(283,174,'2,7 > 1',13)+T(283,191,'l’objet coule',12,ROUGE)+T(169,146,'eau : 1',12,BLEU)+T(283,146,'eau : 1',12,BLEU),'50 centimètres cubes de liquide pèsent 40 grammes : 0,8 gramme par centimètre cube. Un solide de 0,8 flotte sur l’eau, un solide de 2,7 coule');

  // ── Ions ──
  const couronne=(x,y,n,z,sym,neuf=-1,f='#E3ECF8')=>O(x,y,46,f,'stroke="#9FB0CC" stroke-width="1"')+Array.from({length:n},(_,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,X=x+38*Math.cos(a),Y=y+38*Math.sin(a);return O(X,Y,i===neuf?4.6:3.3,i===neuf?'#E0701B':BLEU,i===neuf?'stroke="#2B2B3A" stroke-width="1"':'');}).join('')+O(x,y,19,'#F7D3CE','stroke="#B3261E" stroke-width="2"')+T(x,y+5,z+' +',13,ROUGE)+T(x,y+63,sym,16)+T(x,y+79,n+' électrons',11.5,BLEU);
  const ions=svg(292,r(0,0,340,144,'#F1F6FA')+r(0,148,340,144,'#FBF3EA')+couronne(58,52,17,17,'Cl')+couronne(282,52,18,17,'Cl⁻',2)+fleche(116,52,222,52,N,0,3)+T(169,26,'gagne',13,VERT)+T(169,41,'1 électron',12,VERT)+T(169,78,'17 - 18 = -1',13)+T(169,96,'ion négatif',12.5,BLEU)
    +couronne(58,200,29,29,'Cu')+couronne(282,200,27,29,'Cu²⁺')+fleche(116,200,222,200,N,0,3)+T(169,174,'perd',13,ROUGE)+T(169,189,'2 électrons',12,ROUGE)+T(169,226,'29 - 27 = +2',13)+T(169,244,'ion positif',12.5,ROUGE),'L’atome de chlore, 17 protons et 17 électrons, gagne 1 électron : ion chlorure. L’atome de cuivre, 29 protons et 29 électrons, en perd 2 : ion cuivre 2 plus');
  const lampe=(x,y,on=0)=>O(x,y,11,on?'#FFE88A':'#fff','stroke="#2B2B3A" stroke-width="2"')+L(`M${x-7.8} ${y-7.8}l15.6 15.6M${x+7.8} ${y-7.8}l-15.6 15.6`,N,1.8);
  const rond=(x,y,a,c=N)=>O(x,y,11,'#fff',`stroke="${c}" stroke-width="2"`)+T(x,y+4.5,a,13,c);
  const ionp=(x,y,pos)=>O(x,y,11,pos?'#F7D3CE':'#D3E3F5',`stroke="${pos?ROUGE:BLEU}" stroke-width="1.5"`)+T(x,y+3.5,pos?'Na⁺':'Cl⁻',10,pos?ROUGE:BLEU);
  const solution=svg(236,fond(236)+L('M100 150V34H240V150',N,2)+rond(140,34,'G')+lampe(210,34,1)+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return L(`M${(210+15*Math.cos(a)).toFixed(1)} ${(34+15*Math.sin(a)).toFixed(1)}L${(210+20*Math.cos(a)).toFixed(1)} ${(34+20*Math.sin(a)).toFixed(1)}`,J,2);}).join('')+T(122,26,'-',15)+T(158,26,'+',14)
    +r(62,96,216,112,EAU)+L('M62 76V208H278V76','#4A5A6A',2.6)+r(95,84,10,106,'#55555F')+r(235,84,10,106,'#55555F')+T(88,90,'-',15,N,'end')+T(252,90,'+',14,N,'start')
    +[[150,118],[200,140],[148,164],[204,188]].map(([x,y])=>ionp(x,y,1)+fleche(x-12,y,x-32,y,ROUGE,0,2)).join('')+[[182,114],[134,141],[182,164],[136,188]].map(([x,y])=>ionp(x,y,0)+fleche(x+12,y,x+32,y,BLEU,0,2)).join('')
    +T(250,38,'la lampe',11,N,'start')+T(250,51,'brille',11,N,'start')+T(170,226,'4 ions Na⁺ et 4 ions Cl⁻ : solution neutre',11.5,VERT),'Circuit avec un générateur, une lampe allumée et deux électrodes dans l’eau salée. Les ions sodium vont vers la borne moins, les ions chlorure vers la borne plus');
  const tp=(x,c,ion,co,prec,e='#4A5A6A')=>tube(x,58,82,52,'#DCEBF5',p(`M${x-13} 112V127A13 13 0 0 0 ${x+13} 127V112Q${x+6} 106 ${x} 111T${x-13} 112Z`,c,`stroke="${e}" stroke-width="1"`))+p(`M${x} 38q5 7 0 10q-5 -3 0 -10Z`,'#3E8FC4')+T(x,162,ion,14)+T(x,178,co,11)+(prec?T(x,191,prec,10.5,GRIS):'');
  const tests=svg(200,r(0,0,268,200,'#F4F7FB')+r(272,0,68,200,'#F4EFF8')+T(134,18,'on ajoute de la soude',12.5,BLEU)+T(306,15,'nitrate',11,VIOLET)+T(306,28,'d’argent',11,VIOLET)
    +tp(34,'#3F8FDB','Cu²⁺','bleu')+tp(100,'#5FA66B','Fe²⁺','vert')+tp(166,'#D2691E','Fe³⁺','orange','(rouille)')+tp(232,'#FFFFFF','Zn²⁺','blanc')+tp(306,'#FFFFFF','Cl⁻','blanc','puis noircit'),'Précipités avec la soude : bleu pour le cuivre 2, vert pour le fer 2, orange pour le fer 3, blanc pour le zinc. Avec le nitrate d’argent : blanc qui noircit pour l’ion chlorure');

  // ── pH ──
  const PH=['#C8202A','#DB3B2A','#E75A2B','#F07F2E','#F5A339','#F8C649','#E5D64E','#8CC152','#5DB075','#3E9E94','#3585AE','#3569B0','#3F51A3','#4A3E93','#4B2C7F'];
  const px=v=>28+v*20.3;
  const ph=svg(214,fond(214)+PH.map((c,i)=>r((px(i)-10.1).toFixed(1),76,20.4,26,c)+T(px(i).toFixed(1),94,i,11,[4,5,6,7].includes(i)?N:'#fff')).join('')
    +[[2,50,'jus de','citron'],[3,98,'vinaigre,','soda'],[7,170,'eau','pure'],[12,272,'eau de','Javel']].map(([v,x,a,b])=>L(`M${x} 48L${px(v).toFixed(1)} 74`,N,1.3)+T(x,30,a,11)+T(x,43,b,11)).join('')
    +T(86,122,'ACIDE',13,ROUGE)+T(170,122,'NEUTRE',12.5,VERT)+T(256,122,'BASIQUE',13,BLEU)
    +[[86,6,2],[170,4,4],[256,2,6]].map(([x,a,b])=>Array.from({length:8},(_,i)=>{const X=x-27+(i%4)*18,Y=142+Math.floor(i/4)*17;return i<a?O(X,Y,7,'#F7D3CE',`stroke="${ROUGE}" stroke-width="1.3"`)+L(`M${X-3.5} ${Y}h7M${X} ${Y-3.5}v7`,ROUGE,1.8):O(X,Y,7,'#D3E3F5',`stroke="${BLEU}" stroke-width="1.3"`)+L(`M${X-3.5} ${Y}h7`,BLEU,1.8);}).join('')).join('')
    +T(86,182,'plus de H⁺',11,ROUGE)+T(170,182,'autant',11,VERT)+T(256,182,'plus de HO⁻',11,BLEU)
    +O(100,203,7,'#F7D3CE',`stroke="${ROUGE}" stroke-width="1.3"`)+L('M96.5 203h7M100 199.5v7',ROUGE,1.8)+T(112,207,'ion H⁺',11,N,'start')+O(184,203,7,'#D3E3F5',`stroke="${BLEU}" stroke-width="1.3"`)+L('M180.5 203h7',BLEU,1.8)+T(196,207,'ion HO⁻',11,N,'start'),'Échelle de pH de 0 à 14 : citron 2, vinaigre et soda 3, eau pure 7, eau de Javel 12. Acide : plus d’ions H plus. Basique : plus d’ions HO moins');
  const gy=v=>188-v*11.5,cour=(a,k)=>Array.from({length:25},(_,i)=>`${i?'L':'M'}${52+i*10.5} ${gy(7+(a-7)*Math.exp(-i*k)).toFixed(1)}`).join('');
  const dilution=svg(224,fond(224)+r(52,gy(14),256,gy(7)-gy(14),'#E3ECF8')+r(52,gy(7),256,gy(0)-gy(7),'#FBE9E6')+[0,7,14].map(v=>T(46,gy(v)+4,v,12,N,'end')).join('')+fleche(52,188,52,10,N,0,1.8)+fleche(52,188,326,188,N,0,1.8)+T(60,20,'pH',12.5,N,'start')
    +L(`M52 ${gy(7)}H308`,VERT,2.5,TR)+L(cour(12,.09),BLEU,3.5)+L(cour(2,.09),ROUGE,3.5)+T(122,58,'base diluée : pH diminue',12,BLEU,'start')+T(122,160,'acide dilué : pH augmente',12,ROUGE,'start')+T(58,121,'pH 7 jamais dépassé',11,VERT,'start')+T(190,206,'quantité d’eau ajoutée',11.5),'Quand on ajoute de l’eau, le pH d’une base diminue vers 7 et celui d’un acide augmente vers 7, sans jamais dépasser 7');
  const clou=(x,y)=>r(x-2.5,y,5,36,'#8A8F98',S)+r(x-6,y-3,12,4,'#8A8F98',S);
  const acidemetal=svg(222,fond(222)+L('M113 8V214M227 8V214','#C5CBDA',1)+num(1,18,18)+num(2,132,18)+num(3,246,18)
    +tube(56,50,104,62,'#E5F0F7',clou(56,112)+[[48,128],[64,120],[49,112],[63,138],[47,102],[62,104],[53,98]].map(([x,y])=>O(x,y,2.8,'#fff','stroke="#5A7A9A" stroke-width="1"')).join(''))+T(56,176,'fer + acide',12)+T(56,191,'chlorhydrique',12)+T(56,208,'bulles de gaz',11.5,ROUGE)
    +tube(170,62,92,50,'#E5F0F7',[[163,140],[176,128],[164,118]].map(([x,y])=>O(x,y,2.8,'#fff','stroke="#5A7A9A" stroke-width="1"')).join(''))+L('M214 50L187 53','#A9774A',4)+flamme(184,54,.9)+L('M154 46l-8 -7M156 36l-5 -9M150 55l-10 -1',ROUGE,2.5)+T(170,176,'flamme :',12)+T(170,191,'détonation',12)+T(170,208,'gaz = H₂',12.5,ROUGE)
    +tube(284,50,104,62,'#DCEBF5',p('M271 124V141A13 13 0 0 0 297 141V124Q290 118 284 123T271 124Z','#5FA66B','stroke="#2F6B34" stroke-width="1"'))+p('M284 28q7 10 0 14q-7 -4 0 -14Z','#3E8FC4')+T(284,176,'soude :',12)+T(284,191,'précipité vert',12,VERT)+T(284,208,'ions Fe²⁺',12.5,ROUGE),'1 : le fer dans l’acide chlorhydrique dégage des bulles. 2 : près d’une flamme, le gaz détone. 3 : la soude donne un précipité vert');

  // ── Réactions ──
  const erl=(x,y,dans,bouchon)=>p(`M${x-9.5} ${y+30}L${x-27} ${y+62}Q${x-29} ${y+70} ${x-22} ${y+70}H${x+22}Q${x+29} ${y+70} ${x+27} ${y+62}L${x+9.5} ${y+30}Z`,'#EEF5FA')+p(`M${x-20} ${y+50}L${x-27} ${y+62}Q${x-29} ${y+70} ${x-22} ${y+70}H${x+22}Q${x+29} ${y+70} ${x+27} ${y+62}L${x+20} ${y+50}Z`,EAU)+dans+L(`M${x-9.5} ${y+4}V${y+30}L${x-27} ${y+62}Q${x-29} ${y+70} ${x-22} ${y+70}H${x+22}Q${x+29} ${y+70} ${x+27} ${y+62}L${x+9.5} ${y+30}V${y+4}`,'#4A5A6A',2.2)+(bouchon?p(`M${x-11} ${y-4}H${x+11}L${x+8} ${y+10}H${x-8}Z`,'#8A5A3A',S):'');
  const bul=(x,y,l)=>l.map(([a,b])=>O(x+a,y+b,2.6,'#fff','stroke="#5A7A9A" stroke-width="1"')).join('');
  const B1=[[-10,62],[6,64],[14,58],[-4,54]],B2=[...B1,[0,42],[-8,38],[7,36],[3,24],[-3,16]];
  const caillou=(x,y,k)=>G(x,y,k,p('M-9 0Q-11 -8 -2 -10Q9 -11 9 0Z','#B9A98A',S));
  const masse=svg(274,r(0,0,340,134,'#EEF5E8')+r(0,138,340,136,'#FBEFE9')+T(170,18,'récipient fermé',13,VERT)+T(170,156,'récipient ouvert',13,ROUGE)
    +[[0,1],[138,0]].map(([y,b])=>erl(62,y+24,caillou(62,y+92,1),b)+balance(62,y+96,'200 g')+erl(278,y+24,caillou(278,y+92,.5)+bul(278,y+24,B2),b)+balance(278,y+96,b?'200 g':'198 g')+fleche(122,y+66,218,y+66,N,0,3)+T(170,y+56,'réaction',12)).join('')
    +T(170,92,'200 = 200',13,VERT)+T(170,109,'rien ne sort',11)+bul(278,138,[[-3,20],[6,14],[-8,10],[2,4]])+fleche(300,166,322,146,ROUGE,0,2.5)+T(170,226,'2 g de gaz',12.5,ROUGE)+T(170,242,'partis dans l’air',11)+T(170,260,'198 + 2 = 200',12.5,VERT),'Une réaction qui dégage un gaz. En récipient fermé, la balance reste à 200 grammes. En récipient ouvert, elle passe à 198 grammes : 2 grammes de gaz sont partis');
  const equation=svg(214,fond(214)+T(88,18,'réactifs',12.5,BLEU)+T(256,18,'produits',12.5,BRUN)+mol.CH4(36,70)+T(70,75,'+',17)+mol.O2(108,52)+mol.O2(108,88)+fleche(142,70,182,70,N,0,3)+mol.CO2(222,70)+T(262,75,'+',17)+mol.H2O(300,44)+mol.H2O(300,82)
    +T(36,126,'CH₄',14)+T(70,126,'+',14)+T(108,126,'2 O₂',14)+T(162,126,'→',16)+T(222,126,'CO₂',14)+T(262,126,'+',14)+T(300,126,'2 H₂O',14)
    +[['C',1,1,148],['H',4,4,172],['O',4,4,196]].map(([s,a,b,y])=>r(20,y-13,300,21,'#fff','stroke="#C5CBDA" rx="5"')+T(88,y+2,a+' atome'+(a>1?'s':'')+' '+s,11.5,BLEU)+T(170,y+3,'=',15,VERT)+T(256,y+2,b+' atome'+(b>1?'s':'')+' '+s,11.5,BRUN)).join(''),'Une molécule de méthane et 2 de dioxygène donnent une molécule de dioxyde de carbone et 2 d’eau : 1 atome de carbone, 4 d’hydrogène et 4 d’oxygène de chaque côté');
  const cg=(i,gaz,te,res,d)=>{const x=i*85;return r(x+1,0,83,206,['#F1F5F8','#FFF5E2','#FBEAE6','#EAF2FA'][i])+T(x+42.5,20,gaz,13)+d(x+42.5)+T(x+42.5,160,te[0],10.5)+T(x+42.5,173,te[1],10.5)+T(x+42.5,191,res,10.5,ROUGE);};
  const gaz=svg(206,cg(0,'CO₂',['eau','de chaux'],'se trouble',x=>tube(x,50,92,50,'#EFEFEA',[[-6,8],[4,16],[-3,24],[7,30],[-8,34],[2,38]].map(([a,b])=>O(x+a,96+b,2,'#fff','stroke="#A9A9A0" stroke-width=".8"')).join(''))+L(`M${x+24} 36H${x}V126`,'#7F95A8',3))
    +cg(1,'O₂',['bûchette','incandescente'],'se rallume',x=>tube(x,62,80,0,'none')+L(`M${x+22} 32L${x+2} 92`,'#A9774A',4.5)+flamme(x+1,112,.95))
    +cg(2,'H₂',['flamme','approchée'],'détonation',x=>tube(x,62,80,0,'none')+L(`M${x+36} 40L${x+14} 52`,'#A9774A',4)+flamme(x+11,55,.8)+L(`M${x-14} 50l-9 -6M${x-10} 42l-6 -9M${x-16} 58l-10 0`,ROUGE,2.5))
    +cg(3,'H₂O',['sulfate de','cuivre anhydre'],'blanc → bleu',x=>p(`M${x-30} 104H${x+30}Q${x+24} 122 ${x} 122T${x-30} 104Z`,'#DDE5EC',S)+p(`M${x-24} 104Q${x-8} 84 ${x} 84L${x} 104Z`,'#fff','stroke="#7F8FA0" stroke-width="1"')+p(`M${x} 84Q${x+10} 84 ${x+24} 104H${x}Z`,'#2F7FD0','stroke="#1F4F8A" stroke-width="1"')+p(`M${x+10} 50q8 12 0 16q-8 -4 0 -16Z`,'#3E8FC4')),'Dioxyde de carbone : l’eau de chaux se trouble. Dioxygène : la bûchette se rallume. Dihydrogène : détonation. Eau : le sulfate de cuivre anhydre passe du blanc au bleu');

  // ── Mouvement ──
  const lig=(y,ti,ds,f,c)=>{let m=0;const X=[0,...ds.map(d=>m+=d)].map(d=>26+d*4.8);return r(0,y,340,82,f)+T(12,y+18,ti,13,c,'start')+L(`M26 ${y+46}H${X[X.length-1]}`,'#8F8A99',1.5)+X.map(a=>O(a.toFixed(1),y+46,6,c,'stroke="#fff" stroke-width="1"')).join('')+ds.map((d,i)=>T(((X[i]+X[i+1])/2).toFixed(1),y+70,d+' m',10.5)).join('');};
  const chrono=svg(274,lig(0,'uniforme : écarts égaux',[10,10,10,10,10],'#E8F0F9',BLEU)+lig(86,'accéléré : écarts de plus en plus grands',[6,8,10,12,14],'#FBE9E6',ROUGE)+lig(172,'ralenti : écarts de plus en plus petits',[14,12,10,8,6],'#EEF5E8',VERT)+T(170,268,'une position toutes les secondes',11.5),'Trois chronophotographies avec une position par seconde. Uniforme : 10 mètres à chaque fois. Accéléré : 6, 8, 10, 12, 14 mètres. Ralenti : 14, 12, 10, 8, 6 mètres');
  const vx=k=>30+k*2.35;
  const conv=svg(178,fond(178)+T(20,24,'km/h',13,BLEU,'start')+T(20,162,'m/s',13,ROUGE,'start')+L('M30 64H320',BLEU,3)+L('M30 124H320',ROUGE,3)
    +[[0,0],[36,10],[72,20],[90,25],[108,30]].map(([a,b])=>L(`M${vx(a)} 58V70M${vx(a)} 118V130`,N,2)+L(`M${vx(a)} 70V118`,GRIS,1,'stroke-dasharray="3 3"')+T(vx(a),50,a,13,BLEU)+T(vx(a),146,b,13,ROUGE)).join('')
    +fleche(54,78,54,112,N,0,2.5)+T(62,99,': 3,6',13,N,'start')+fleche(138,112,138,78,N,0,2.5)+T(146,99,'× 3,6',13,N,'start')+T(200,168,'90 km/h = 25 m/s',13),'Double échelle : 36 kilomètres par heure font 10 mètres par seconde, 72 font 20, 90 font 25, 108 font 30');
  const auto=(x,y,c='#35568C')=>p(`M${x-36} ${y-6}V${y-14}L${x-27} ${y-16}L${x-20} ${y-26}H${x-4}L${x+4} ${y-16}V${y-6}Z`.replace(/M/,'M'),c,S)+O(x-27,y-5,5,N)+O(x-5,y-5,5,N);
  const rangA=(y,ti,b,c)=>r(0,y,340,92,c)+T(12,y+17,ti,12.5,N,'start')+r(0,y+56,340,36,'#8E929B')+auto(40,y+56)+r(40,y+62,100,20,'#F0B429',S)+T(90,y+76,'réaction 25 m',11.5)+r(140,y+62,b,20,'#B3261E',S)+T(140+b/2,y+76,'freinage',11.5,'#fff')+L(`M140 ${y+30}V${y+62}`,N,1.5,TR)+T(144,y+40,'le conducteur freine',10.5,N,'start');
  const arret=svg(222,rangA(0,'route sèche',110,'#E3F1F9')+rangA(96,'route mouillée',180,'#DCE3EC')+T(170,210,'distance d’arrêt = réaction + freinage',12.5,ROUGE),'À 90 kilomètres par heure, la voiture parcourt 25 mètres pendant la réaction, puis la distance de freinage, plus longue sur route mouillée');

  // ── Forces ──
  const bulle=(x,y,a,f,c,w=52)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="22" fill="${f}" stroke="${c}" stroke-width="2.5"/>`+T(x,y+5,a,14);
  const doi=svg(212,fond(212)+r(20,70,90,7,'#A9774A',S)+r(28,77,6,46,'#A9774A',S)+r(96,77,6,46,'#A9774A',S)+r(42,56,46,14,'#3F7FBF',S)+L('M42 60H84',"#fff",1.5)+p('M0 123H130V150H0Z','#B7D694')+T(65,142,'Terre',11.5)+T(65,48,'livre',11.5)+T(65,92,'table',11.5)
    +L('M238 58L188 118',N,3)+L('M238 58L288 118',N,3,'stroke-dasharray="7 5"')+bulle(238,42,'livre','#DCEBF7',BLEU)+bulle(186,128,'table','#FFF3D2',J,44)+bulle(288,128,'Terre','#E4F1D9',VERT,44)+T(206,84,'contact',11,N,'end')+T(272,84,'à distance',11,N,'start')
    +L('M40 172H84',N,3)+T(94,176,'trait plein : interaction de contact',11.5,N,'start')+L('M40 196H84',N,3,'stroke-dasharray="7 5"')+T(94,200,'pointillés : interaction à distance',11.5,N,'start'),'Diagramme objet-interaction d’un livre posé sur une table : trait plein entre livre et table, pointillés entre livre et Terre');
  const carres=(y,h)=>Array.from({length:8},(_,i)=>L(`M${20+i*40} ${y}V${y+h}`,'#DDE2EE',1)).join('')+Array.from({length:Math.floor(h/40)+1},(_,i)=>L(`M20 ${y+i*40}H300`,'#DDE2EE',1)).join('');
  const vecteur=svg(214,fond(214)+carres(20,120)+r(0,140,340,10,'#CFC7B5')+r(20,60,80,80,'#D9B56A',S)+T(60,104,'caisse',12)+L('M100 100H320',GRIS,1.2,TR)+fleche(100,100,220,100,ROUGE,0,5)+O(100,100,5,N)
    +T(160,88,'F = 30 N',13.5,ROUGE)+num(1,100,76)+num(2,290,100)+num(3,220,76)+num(4,160,120)+L('M40 168H80M40 163V173M80 163V173',N,2)+T(60,188,'10 N',12)+T(100,176,'échelle : 1 carreau pour 10 N',11.5,N,'start')+T(100,194,'3 carreaux : 3 × 10 = 30 N',11.5,ROUGE,'start'),'Force de 30 newtons sur une caisse : flèche horizontale vers la droite, longue de 3 carreaux, un carreau pour 10 newtons');
  const compens=svg(250,r(0,0,111,250,'#EEF5E8')+r(114,0,112,250,'#E8F0F9')+r(229,0,111,250,'#FBE9E6')+T(56,18,'immobile',12.5,VERT)+T(170,18,'vitesse constante',12,BLEU)+T(285,18,'accéléré',12.5,ROUGE)
    +r(6,122,100,7,'#A9774A',S)+r(10,129,6,50,'#A9774A',S)+r(96,129,6,50,'#A9774A',S)+r(32,104,48,18,'#3F7FBF',S)+fleche(56,122,56,64,BLEU,0,4)+fleche(56,113,56,171,ROUGE,0,4)+O(56,113,3,N)+T(62,62,'table',11,BLEU,'start')+T(62,160,'poids',11,ROUGE,'start')
    +p('M134 78Q140 40 170 40T206 78Q196 72 188 78Q180 72 170 78Q160 72 152 78Q144 72 134 78Z','#F2C14A',S)+L('M134 78L168 116M152 78L169 116M188 78L171 116M206 78L172 116',GRIS,1)+O(170,118,5,'#E8BE98',S)+r(165,123,10,18,'#35568C',S)+L('M168 141V153M172 141V153',N,3)
    +fleche(170,132,170,182,ROUGE,0,4)+fleche(170,90,170,40,BLEU,0,4)+T(177,178,'poids',11,ROUGE,'start')+T(180,58,'air',11,BLEU,'start')
    +[[44],[56],[80],[116]].map(([y],i)=>O(285,y,8,i===3?'#E08A2E':'#F6D2A8','stroke="#7A4300" stroke-width="1.2"')).join('')+fleche(285,116,285,174,ROUGE,0,4)+T(295,150,'poids',11,ROUGE,'start')
    +T(56,204,'les forces',11)+T(56,218,'se compensent',11,VERT)+T(170,204,'les forces',11)+T(170,218,'se compensent',11,VERT)+T(285,204,'le poids n’est',11)+T(285,218,'pas compensé',11,ROUGE)+T(56,240,'livre posé',11,GRIS)+T(170,240,'parachutiste',11,GRIS)+T(285,240,'balle qui tombe',11,GRIS),'Livre immobile et parachutiste à vitesse constante : deux forces opposées de même valeur. Balle qui tombe : seul le poids agit, la vitesse augmente');

  // ── Poids ──
  const ast=(x,y,q,a,f)=>O(x,y,q,f,S)+T(x,y+5,a,14,'#fff');
  const grav=svg(216,r(0,0,340,106,'#EAF0F8')+r(0,110,340,106,'#F2EDF8')+ast(50,46,18,'A','#35568C')+ast(160,46,18,'B','#8A5A10')+fleche(70,46,102,46,ROUGE,0,4)+fleche(140,46,108,46,ROUGE,0,4)
    +L('M50 78H160M50 72V84M160 72V84',N,1.5)+T(105,96,'d',14)+T(210,42,'forces de même valeur',11,N,'start')+T(210,58,'et de sens opposés',11,N,'start')+T(210,80,'force : F',13,ROUGE,'start')
    +ast(50,152,18,'A','#35568C')+ast(270,152,18,'B','#8A5A10')+fleche(70,152,78,152,ROUGE,0,1.6)+fleche(250,152,242,152,ROUGE,0,1.6)+L('M50 184H270M50 178V190M270 178V190',N,1.5)+T(160,204,'2 × d',14)+T(160,140,'distance × 2',12)+T(160,160,'force : F / 4',13.5,ROUGE),'Les astres A et B s’attirent avec deux forces opposées de même valeur. Quand la distance double, la force est divisée par 4');
  const astro=(x,y)=>r(x-11,y-44,22,26,'#F4F5F7',S+' rx="5"')+r(x-10,y-20,8,20,'#F4F5F7',S)+r(x+2,y-20,8,20,'#F4F5F7',S)+L(`M${x-13} ${y-40}L${x-20} ${y-24}M${x+13} ${y-40}L${x+20} ${y-24}`,'#4A4036',7.5,'stroke-linecap="round"')+L(`M${x-13} ${y-40}L${x-20} ${y-24}M${x+13} ${y-40}L${x+20} ${y-24}`,'#F4F5F7',5,'stroke-linecap="round"')+O(x,y-54,12,'#F4F5F7',S)+`<ellipse cx="${x}" cy="${y-54}" rx="8" ry="6.5" fill="#35568C"/>`;
  const poids=svg(258,r(0,0,168,258,'#DCEBF7')+r(172,0,168,258,'#2E3346')+p('M0 110H168V206H0Z','#B7D694')+p('M172 110H340V206H172Z','#A9ABB3')+T(84,20,'sur Terre',13.5)+T(256,20,'sur la Lune',13.5,'#fff')+astro(56,110)+astro(228,110)
    +fleche(56,84,56,182,ROUGE,0,4.5)+fleche(228,84,228,100,ROUGE,0,3.5)+O(56,84,3.5,N)+O(228,84,3.5,N)
    +T(84,54,'masse',11,N,'start')+T(84,70,'80 kg',14,N,'start')+T(258,54,'masse',11,'#fff','start')+T(258,70,'80 kg',14,'#fff','start')+T(66,150,'P = 784 N',14,ROUGE,'start')+T(190,150,'P = 128 N',14,'#7A130D','start')
    +r(0,206,168,52,'#fff')+r(172,206,168,52,'#fff')+T(84,226,'g = 9,8 N/kg',12)+T(84,245,'80 × 9,8 = 784',12.5)+T(256,226,'g = 1,6 N/kg',12)+T(256,245,'80 × 1,6 = 128',12.5),'Astronaute de 80 kilogrammes : poids 784 newtons sur Terre, 128 newtons sur la Lune. Les flèches sont à la même échelle');
  const mx=m=>52+m*23,my=P=>186-P*1.6;
  const graphe=svg(226,fond(226)+[20,40,60,80,100].map(v=>L(`M52 ${my(v)}H290`,'#DDE2EE',1)+T(46,my(v)+4,v,10.5,N,'end')).join('')+[2,4,5,6,8,10].map(v=>L(`M${mx(v)} 20V186`,'#DDE2EE',1)+T(mx(v),201,v,10.5)).join('')+T(46,190,'0',10.5,N,'end')+fleche(52,186,52,10,N,0,1.8)+fleche(52,186,312,186,N,0,1.8)+T(60,18,'P (N)',12,N,'start')+T(190,218,'masse m (kg)',11.5)
    +[[9.8,ROUGE,'Terre'],[3.7,BRUN,'Mars'],[1.6,BLEU,'Lune']].map(([g,c,n])=>L(`M52 186L${mx(10)} ${my(g*10).toFixed(1)}`,c,3)+T(286,+(my(g*10)+4).toFixed(1),n,12,c,'start')).join('')
    +L(`M${mx(5)} 186V${my(49)}H52`,ROUGE,1.5,TR)+O(mx(5),my(49),4,ROUGE)+T(58,+(my(49)-6).toFixed(1),'49 N',12,ROUGE,'start'),'Poids en fonction de la masse : droites passant par l’origine pour la Terre, Mars et la Lune. Sur Terre, 5 kilogrammes correspondent à 49 newtons');

  // ── Énergie ──
  const ch=(y,c,a,conv,b,perte)=>boite(4,y+10,82,34,'#DCEBF7',BLEU)+T(45,y+31,a,12,BLEU)+fleche(88,y+27,116,y+27,N,0,2.5)+`<ellipse cx="164" cy="${y+27}" rx="46" ry="20" fill="#fff" stroke="#2B2B3A" stroke-width="2"/>`+T(164,y+31,conv,11.5)+fleche(212,y+27,244,y+27,N,0,2.5)+boite(246,y+10,90,34,'#E4F1D9',VERT)+T(291,y+31,b,12,VERT)+(perte?fleche(164,y+48,164,y+64,ROUGE,0,2.2)+T(172,y+62,'thermique (dissipée)',11,ROUGE,'start'):'');
  const chaines=svg(276,fond(276)+T(45,16,'énergie reçue',11.5,BLEU)+T(164,16,'convertisseur',11.5)+T(291,16,'énergie utile',11.5,VERT)+ch(20,0,'électrique','lampe','lumineuse',1)+ch(90,0,'électrique','moteur','mécanique',1)+ch(160,0,'cinétique','éolienne','électrique',0)+ch(214,0,'chimique','pile','électrique',0),'Lampe : électrique vers lumineuse, plus thermique dissipée. Moteur : électrique vers mécanique, plus thermique. Éolienne : cinétique du vent vers électrique. Pile : chimique vers électrique');
  const car=(x,n,v,ms,e,c)=>{let s='';for(let i=0;i<n;i++)for(let j=0;j<n;j++)s+=r(x-n*13+i*26,160-(j+1)*26,26,26,c,'stroke="#fff" stroke-width="2"');return s+T(x,180,v,12.5)+T(x,196,ms,11,GRIS)+T(x,216,e,13,ROUGE);};
  const ec=svg(226,fond(226)+T(74,24,'1 carré = 50 kJ',12)+car(44,1,'36 km/h','10 m/s','50 kJ','#E8A33B')+car(140,2,'72 km/h','20 m/s','200 kJ','#DD7A2B')+car(266,4,'144 km/h','40 m/s','800 kJ','#B3261E')+fleche(62,120,106,96,N,-4,2)+T(70,92,'× 4',14)+fleche(150,98,206,64,N,-6,2)+T(160,64,'× 4',14),'Voiture de 1000 kilogrammes : 50 kilojoules à 36 kilomètres par heure, 200 à 72 et 800 à 144. Quand la vitesse double, l’énergie est multipliée par 4');
  const barre=(x,pp,n)=>{const h=80;return r(x-16,160+h-h*pp,32,h*pp,'#5B8BC9')+r(x-16,160,32,h*(1-pp),'#E08A2E')+r(x-16,160,32,h,'none',S)+num(n,x,142);};
  const meca=svg(292,r(0,0,340,128,'#E8F2FA')+p('M0 30H46C90 30 96 110 140 110S180 70 216 70S262 104 340 104V128H0Z','#CBB88F')+L('M0 30H46C90 30 96 110 140 110S180 70 216 70S262 104 340 104',N,3)
    +[[46,30],[140,110],[216,70]].map(([x,y],i)=>r(x-13,y-13,26,11,'#B3261E',S+' rx="3"')+O(x-7,y-2.5,2.8,N)+O(x+7,y-2.5,2.8,N)).join('')+num(1,74,18)+num(2,140,84)+num(3,216,42)
    +L('M10 110H330',GRIS,1,TR)+T(254,122,'h = 0',11,N,'start')
    +barre(46,1,1)+barre(140,0,2)+barre(216,.5,3)+L('M20 160H242',VERT,1.8,TR)+T(246,164,'Em constante',11.5,VERT,'start')+r(258,186,14,14,'#E08A2E',S)+T(278,198,'Ec',12.5,N,'start')+r(258,210,14,14,'#5B8BC9',S)+T(278,222,'Epp',12.5,N,'start')
    +T(46,258,'tout en Epp',11)+T(140,258,'tout en Ec',11)+T(216,258,'moitié-moitié',11)+T(170,282,'Em = Ec + Epp (sans frottements)',12.5,ROUGE),'Montagnes russes : en haut toute l’énergie est potentielle, en bas elle est cinétique, à mi-hauteur moitié-moitié. Le total reste constant');

  // ── Électricité ──
  const noeud=(x,y)=>O(x,y,4,N);
  const circuits=svg(424,r(0,0,340,212,'#F4F7FB')+r(0,216,340,208,'#FBF6EC')+T(10,18,'en série',13.5,BLEU,'start')+T(10,234,'en dérivation',13.5,BRUN,'start')
    +r(50,66,240,74,'none','stroke="#2B2B3A" stroke-width="2"')+L('M140 66V34H200V66M85 140V180H145V140M195 140V180H255V140',VIOLET,1.6)+noeud(140,66)+noeud(200,66)+[85,145,195,255].map(x=>noeud(x,140)).join('')+rond(170,66,'G')+rond(170,34,'V',VIOLET)+T(188,26,'6 V',13,VIOLET,'start')
    +rond(50,103,'A',ROUGE)+T(66,108,'0,2 A',13,ROUGE,'start')+rond(290,103,'A',ROUGE)+T(274,108,'0,2 A',13,ROUGE,'end')+lampe(115,140,1)+lampe(225,140,1)+rond(115,180,'V',VIOLET)+rond(225,180,'V',VIOLET)+T(115,205,'2 V',13,VIOLET)+T(225,205,'4 V',13,VIOLET)+T(170,122,'6 = 2 + 4',13,VERT)
    +L('M50 276H290V384H50Z',N,2)+L('M50 330H290',N,2)+L('M140 276V248H200V276M180 384V408H240V384M180 330V354H240V330',VIOLET,1.6)+noeud(140,276)+noeud(200,276)+noeud(50,330)+noeud(290,330)+[180,240].map(x=>noeud(x,330)+noeud(x,384)).join('')+rond(170,276,'G')+rond(170,248,'V',VIOLET)+T(188,242,'6 V',13,VIOLET,'start')
    +rond(50,303,'A',ROUGE)+T(66,308,'0,5 A',13,ROUGE,'start')+rond(100,330,'A',ROUGE)+T(100,355,'0,2 A',13,ROUGE)+rond(100,384,'A',ROUGE)+T(100,409,'0,3 A',13,ROUGE)+lampe(210,330,1)+lampe(210,384,1)+rond(210,355,'V',VIOLET)+rond(210,408,'V',VIOLET)+T(248,359,'6 V',13,VIOLET,'start')+T(248,412,'6 V',13,VIOLET,'start')+T(205,311,'0,5 = 0,2 + 0,3',13,VERT),'Circuit en série : 0,2 ampère partout, 6 volts égalent 2 plus 4. Circuit en dérivation : 6 volts aux bornes de chaque lampe, 0,5 ampère égale 0,2 plus 0,3');
  const kwh=svg(198,fond(198)+Array.from({length:10},(_,i)=>r(62+(i%5)*46,46+Math.floor(i/5)*46,46,46,i<5?'#F5B94A':'#F2A93A','stroke="#fff" stroke-width="2"')+T(85+(i%5)*46,73+Math.floor(i/5)*46,'1 kWh',11)).join('')+fleche(62,138,62,22,N,0,1.8)+fleche(62,138,318,138,N,0,1.8)+T(70,30,'puissance (kW)',11.5,N,'start')+T(54,142,'0',11,N,'end')+T(54,96,'1',12,N,'end')+T(54,50,'2',12,N,'end')+[1,2,3,4,5].map(i=>T(62+i*46,154,i,12)).join('')+T(326,154,'h',12)
    +T(190,172,'2 kW × 5 h = 10 kWh',14,ROUGE)+T(190,190,'10 × 0,25 € = 2,50 €',12),'Un radiateur de 2 kilowatts pendant 5 heures : 10 carrés d’un kilowattheure, donc 10 kilowattheures');
  const rendement=svg(206,fond(206)+p('M12 46H118V126H12Z','#F2C14A')+p('M118 46H244V34L286 78L244 122V110H118Z','#7DB95F')+p('M118 110H170Q196 110 196 136V150H206L188 174L170 150H180V136Q180 126 170 126H118Z','#E07A5F')+boite(112,30,76,108,'none',N)+T(150,24,'moteur',12.5)
    +T(60,80,'énergie électrique',10.5)+T(60,98,'500 J',15)+T(222,74,'utile',12)+T(222,92,'400 J',15)+T(272,60,'mécanique',11,VERT,'start')+T(214,160,'100 J dissipés',13,ROUGE,'start')+T(214,175,'(thermique)',11,ROUGE,'start')
    +T(12,162,'rendement',11.5,N,'start')+T(12,179,'η = 400 / 500',13,N,'start')+T(12,197,'= 0,8 = 80 %',13,VERT,'start'),'Un moteur reçoit 500 joules, fournit 400 joules utiles et dissipe 100 joules en chaleur : rendement 80 pour cent. Les largeurs sont proportionnelles');

  // ── Signaux ──
  const sinus=(y,n,c)=>L(Array.from({length:n*16+1},(_,i)=>`${i?'L':'M'}${(30+i*280/(n*16)).toFixed(1)} ${(y-22*Math.sin(i*Math.PI/8)).toFixed(1)}`).join(''),c,2.5);
  const son=svg(274,r(0,0,340,90,'#E8F0F9')+r(0,94,340,90,'#FBE9E6')+T(12,18,'son grave : 200 Hz',12.5,BLEU,'start')+T(12,112,'son aigu : 800 Hz',12.5,ROUGE,'start')+L('M30 52H316M30 142H316','#8F8A99',1)+sinus(52,2,BLEU)+sinus(142,8,ROUGE)
    +L('M30 76V86M170 76V86M30 81H170',N,1.5)+T(178,85,'T = 1 / 200 = 0,005 s',11.5,N,'start')+T(328,18,'2 vibrations',11,N,'end')+T(328,112,'8 vibrations',11,N,'end')+T(170,179,'pendant la même durée : 0,01 s',11)
    +r(6,196,72,34,'#D9D3E8',S)+r(78,196,184,34,'#CFE8C4',S)+r(262,196,72,34,'#D9D3E8',S)+T(42,217,'infrasons',11.5)+T(170,217,'sons audibles',13,VERT)+T(298,217,'ultrasons',11.5)+L('M78 230V238M262 230V238',N,2)+T(78,252,'20 Hz',12)+T(262,252,'20 000 Hz',12)+T(170,269,'fréquence →',11,GRIS),'En 0,01 seconde, un son grave de 200 hertz fait 2 vibrations, un son aigu de 800 hertz en fait 8. L’oreille entend de 20 à 20000 hertz');
  const sonar=svg(246,r(0,0,340,52,'#EAF5FC')+r(0,52,340,148,'#9CCBE6')+p('M0 192Q60 184 120 192T240 190T340 194V212H0Z','#9A7447')+p('M110 38H222L208 62H124Z','#C5352B',S)+r(142,18,44,20,'#fff',S)+[150,164,178].map(x=>O(x,28,3.5,'#35568C')).join('')
    +fleche(152,66,152,186,ROUGE,0,4)+fleche(184,186,184,66,VERT,0,4)+T(142,118,'aller',12.5,ROUGE,'end')+T(142,134,'300 m',13,ROUGE,'end')+T(194,118,'retour',12.5,VERT,'start')+T(194,134,'300 m',13,VERT,'start')+L('M42 64V188M36 64H48M36 188H48',N,1.8)+T(50,160,'profondeur',11,N,'start')+T(298,100,'écho reçu',11.5)+T(298,116,'après 0,4 s',12.5)
    +r(0,212,340,34,'#fff')+T(170,226,'aller-retour : 1 500 × 0,4 = 600 m',12)+T(170,242,'profondeur : 600 / 2 = 300 m',12.5,ROUGE),'Un bateau envoie un ultrason vers le fond. L’écho revient après 0,4 seconde : 600 mètres aller-retour, donc 300 mètres de profondeur');
  const etoile=(x,y,q,c='#FFD94A')=>p(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,R=i%2?q*.45:q;return `${i?'L':'M'}${(x+R*Math.cos(a)).toFixed(1)} ${(y+R*Math.sin(a)).toFixed(1)}`;}).join('')+'Z',c,'stroke="#C98E12" stroke-width="1"');
  const terre=(x,y)=>O(x,y,13,'#3E8FC4','stroke="#fff" stroke-width="1"')+p(`M${x-9} ${y-5}q6 -6 10 -1q-1 6 -6 6q-4 0 -4 -5ZM${x+1} ${y+3}q7 -3 8 1q-3 7 -7 6Z`,'#6BAA5A');
  const al=svg(216,r(0,0,340,216,'#1F2540')+etoile(36,58,18)+terre(304,58)+L('M62 58H270','#FFD94A',2,'stroke-dasharray="8 5"')+fleche(266,58,284,58,'#FFD94A',0,3)+T(36,92,'étoile',12,'#fff')+T(304,92,'Terre',12,'#fff')+T(170,46,'la lumière voyage 100 ans',12.5,'#FFD94A')+L('M36 104H304M36 98V110M304 98V110','#fff',1.5)+T(170,122,'distance : 100 années-lumière',12.5,'#fff')
    +r(20,138,138,62,'#35406B','rx="8"')+r(182,138,138,62,'#35406B','rx="8"')+T(89,158,'il y a 100 ans',12.5,'#FFD94A')+T(89,175,'la lumière quitte',11,'#fff')+T(89,189,'l’étoile',11,'#fff')+T(251,158,'aujourd’hui',12.5,'#FFD94A')+T(251,175,'on voit l’étoile telle',11,'#fff')+T(251,189,'qu’elle était alors',11,'#fff')+fleche(160,169,180,169,'#fff',0,2),'Une étoile à 100 années-lumière : sa lumière voyage 100 ans, on la voit donc telle qu’elle était il y a 100 ans');

  return {
    atomes:[
      {id:'physique-3e-atome',titre:'L’atome de carbone (Z = 6)',avant:'La matière est faite d\'atomes',svg:atome,note:'Le dessin n’est pas à l’échelle. Si le noyau mesurait 1 cm, l’atome mesurerait environ 1 km : 100 000 fois plus.'},
      {id:'physique-3e-molecules',titre:'Lire une formule avec les modèles de molécules',avant:'Les molécules',svg:molecules,note:'Le petit chiffre compte les atomes du symbole placé juste avant lui : dans CH₄, il y a 4 atomes H. Sans chiffre, il y a un seul atome : ici, 1 atome C.'},
      {id:'physique-3e-masse-volumique',titre:'Masse volumique : calculer, puis prévoir',avant:'Corps purs, mélanges et masse volumique',svg:massevol,note:'La balance affiche ici la masse du liquide seul. Les nombres 0,8, 1 et 2,7 sont des masses volumiques en g/cm³.'}],
    ions:[
      {id:'physique-3e-ions',titre:'De l’atome à l’ion : seuls les électrons changent',avant:'Qu\'est-ce qu\'un ion ?',svg:ions,note:'Au centre : la charge du noyau, qui ne change pas. Les points bleus sont les électrons ; le point orange cerclé est l’électron gagné.'},
      {id:'physique-3e-solution',titre:'Dans l’eau salée, les ions se déplacent',avant:'Solutions ioniques',svg:solution,note:'Dans le circuit, le courant passe grâce aux ions. Le générateur est noté G.'},
      {id:'physique-3e-tests-ions',titre:'La couleur du précipité identifie l’ion',avant:'Tests d\'identification des ions',svg:tests}],
    ph:[
      {id:'physique-3e-ph',titre:'L’échelle de pH',avant:'L\'échelle de pH',svg:ph,note:'Les couleurs rappellent celles du papier pH ; elles varient selon la marque. Les petits ions montrent lequel des deux est majoritaire, pas les vraies proportions.'},
      {id:'physique-3e-dilution',titre:'Diluer : le pH se rapproche de 7',avant:'La dilution',svg:dilution},
      {id:'physique-3e-acide-metal',titre:'Le fer et l’acide chlorhydrique',avant:'Réaction entre un acide et un métal',svg:acidemetal,legende:['Une effervescence se produit, le fer disparaît peu à peu et le tube chauffe.','On approche une flamme : la petite détonation montre que le gaz est du dihydrogène.','On ajoute de la soude à la solution obtenue : le précipité vert montre qu’il s’est formé des ions fer II.']}],
    reactions:[
      {id:'physique-3e-masse-conservee',titre:'La masse totale se conserve',avant:'Interprétation à l\'échelle des atomes',svg:masse,note:'Exemple d’une réaction qui dégage un gaz. Les masses affichées sont celles du contenu.'},
      {id:'physique-3e-equation',titre:'Combustion du méthane : les atomes se réarrangent',avant:'L\'équation de réaction',svg:equation},
      {id:'physique-3e-tests-gaz',titre:'Reconnaître trois gaz et l’eau',avant:'Tests des gaz et de l\'eau',svg:gaz}],
    mouvement:[
      {id:'physique-3e-chrono',titre:'Lire une chronophotographie',avant:'La chronophotographie',svg:chrono,note:'Première ligne : 10 m parcourus chaque seconde, donc v = 10 m/s.'},
      {id:'physique-3e-conversion',titre:'Passer des km/h aux m/s',avant:'Conversions',svg:conv},
      {id:'physique-3e-arret',titre:'La distance d’arrêt à 90 km/h',avant:'Application : la sécurité routière',svg:arret,note:'Réaction : 25 m/s × 1 s = 25 m. Les longueurs de freinage sont dessinées pour comparer, sans valeur précise.'}],
    forces:[
      {id:'physique-3e-doi',titre:'Du dessin au diagramme objet-interaction',avant:'Le diagramme objet-interaction (DOI)',svg:doi},
      {id:'physique-3e-vecteur',titre:'Une force et ses quatre caractéristiques',avant:'Modéliser une action par une force',svg:vecteur,legende:['Point d’application : le point de contact.','Direction : la droite horizontale en pointillés.','Sens : vers la droite.','Valeur : 30 N, donnée par la longueur de la flèche.']},
      {id:'physique-3e-compensation',titre:'Les forces se compensent-elles ?',avant:'Forces et mouvement : le principe d\'inertie',svg:compens,note:'Deux forces qui se compensent ont des flèches de même longueur et de sens opposés. Le parachutiste descend en ligne droite. Pour la balle, on néglige l’air.'}],
    poids:[
      {id:'physique-3e-gravitation',titre:'Plus la distance est grande, plus la force est faible',avant:'La gravitation universelle',svg:grav,note:'2² = 4 : la deuxième flèche est 4 fois plus courte que la première.'},
      {id:'physique-3e-poids-terre-lune',titre:'Même masse, poids différents',avant:'Le poids',svg:poids,note:'Les deux flèches du poids sont à la même échelle.'},
      {id:'physique-3e-graphique-poids',titre:'Le poids est proportionnel à la masse',avant:'Masse et poids : ne pas confondre',svg:graphe,note:'Plus g est grand, plus la droite est pentue : Terre 9,8 N/kg, Mars 3,7 N/kg, Lune 1,6 N/kg.'}],
    energie:[
      {id:'physique-3e-chaines',titre:'Quatre chaînes énergétiques',avant:'Conservation et conversion',svg:chaines,note:'L’éolienne et la pile dissipent aussi un peu d’énergie thermique.'},
      {id:'physique-3e-cinetique',titre:'La vitesse double, l’énergie cinétique quadruple',avant:'L\'énergie cinétique',svg:ec,note:'Voiture de 1 000 kg. Vérification à 72 km/h : 0,5 × 1 000 × 20² = 200 000 J = 200 kJ.'},
      {id:'physique-3e-mecanique',titre:'L’énergie change de forme, le total reste le même',avant:'L\'énergie mécanique',svg:meca,legende:['En haut, wagon presque arrêté : altitude maximale.','En bas : vitesse maximale.','À mi-hauteur : la moitié de l’énergie est redevenue potentielle.']}],
    electricite:[
      {id:'physique-3e-circuits',titre:'Série et dérivation : les lois du courant',avant:'Rappels sur les circuits',svg:circuits,note:'G : générateur. Cercle barré d’une croix : lampe. A : ampèremètre, branché en série. V : voltmètre, branché en dérivation.'},
      {id:'physique-3e-kwh',titre:'Compter des kilowattheures',avant:'L\'énergie électrique',svg:kwh},
      {id:'physique-3e-rendement',titre:'Le rendement d’un moteur',avant:'Le rendement',svg:rendement,note:'Les largeurs des flèches sont proportionnelles aux énergies.'}],
    signaux:[
      {id:'physique-3e-son',titre:'Son grave, son aigu',avant:'Le son',svg:son},
      {id:'physique-3e-sonar',titre:'Le sonar : penser à l’aller-retour',avant:'Calculs : d = v × t',svg:sonar},
      {id:'physique-3e-annee-lumiere',titre:'Regarder loin, c’est regarder dans le passé',avant:'L\'année-lumière',svg:al}]
  };
})();
