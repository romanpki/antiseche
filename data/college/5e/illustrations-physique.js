// Illustrations du cours de physique-chimie de 5e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['physique-5e']=(function(){
  const {svg,r,p,num,S,fleche}=ILLU;
  const N='#2B2B3A',ROUGE='#B3261E',VERT='#2F6B34',BLEU='#2C5F93',BRUN='#7A4300',VIOLET='#553C88',EAU='#BFE0F2',GRIS='#5F5C69';
  const T=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const L=(d,c='#4A4036',e=1.5,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" ${o}/>`;
  const O=(x,y,q,f,o='')=>`<circle cx="${+(+x).toFixed(1)}" cy="${+(+y).toFixed(1)}" r="${q}" fill="${f}" ${o}/>`;
  const G=(x,y,k,c,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${c}</g>`;
  const fond=(h,c='#F6F8FC')=>r(0,0,340,h,c);
  const boite=(x,y,w,h,f,c,o='')=>r(x,y,w,h,f,`stroke="${c}" stroke-width="2" rx="7" ${o}`);
  const TR='stroke-dasharray="5 4"';
  const VERRE='#4A5A6A';
  // Bécher : coin haut gauche (x,y), niveau de liquide niv, contenu dessiné par-dessus le liquide.
  const becher=(x,y,w,h,niv,c,dans='')=>r(x,y+h-niv,w,niv,c)+dans+L(`M${x-4} ${y}L${x} ${y+4}V${y+h}H${x+w}V${y}`,VERRE,2.4);
  const erlen=(x,y,niv,c)=>{const k=v=>7+17*v/40;return p(`M${x-k(44-niv)} ${y+56-niv}L${x-24} ${y+52}Q${x-24} ${y+56} ${x-20} ${y+56}H${x+20}Q${x+24} ${y+56} ${x+24} ${y+52}L${x+k(44-niv)} ${y+56-niv}Z`,c)+L(`M${x-10} ${y}H${x-7}V${y+12}L${x-24} ${y+52}Q${x-24} ${y+56} ${x-20} ${y+56}H${x+20}Q${x+24} ${y+56} ${x+24} ${y+52}L${x+7} ${y+12}V${y}H${x+10}`,VERRE,2.2);};
  const balance=(x,y,a)=>r(x-36,y,72,5,'#B8BCC4',S)+r(x-32,y+5,64,24,'#E4E6EA',S)+r(x-27,y+9,54,16,'#CFE3C0','stroke="#5A6B50"')+T(x,y+21,a,12);
  const grain=(x,y,c='#8A5A2B')=>O(x,y,2.6,c);

  // ── Mélanges ──
  const loupe=(x,y,c)=>O(x,y,30,'#fff',`stroke="${N}" stroke-width="2"`)+c;
  const eauP=(x,y)=>O(x,y,5,'#5BA3D0','stroke="#2C5F93"'),sucreP=(x,y)=>r(x-4.5,y-4.5,9,9,'#F0A742','stroke="#7A4300"');
  const posL=[[-16,-14],[0,-18],[16,-14],[-20,1],[-6,-2],[8,1],[21,3],[-12,15],[3,16],[16,17]];
  const loupeC=(x,y,suc)=>loupe(x,y,posL.map(([a,b],i)=>(suc.includes(i)?sucreP:eauP)(x+a,y+b)).join(''));
  const boue=[[8,8],[22,14],[38,7],[52,16],[14,26],[32,24],[48,30],[60,24],[8,40],[24,38],[40,42],[56,41]];
  const pur=svg(252,fond(252)+L('M113 8V244M227 8V244','#C5CBDA',1)
    +T(56,20,'eau distillée',12,BLEU)+T(170,20,'eau sucrée',12,BLEU)+T(284,20,'eau boueuse',12,BLEU)
    +becher(24,34,64,56,44,EAU)+becher(138,34,64,56,44,EAU)+becher(252,34,64,56,44,'#D9C6A5',boue.slice(0,11).map(([a,b])=>grain(252+a*.95,48+b*.95)).join(''))
    +L('M56 78V108M170 78V108',N,1.2,TR)+loupeC(56,138,[])+loupeC(170,138,[1,5,7])+T(284,116,'les grains se',11)+T(284,130,'voient à l’œil nu',11)+T(284,152,'sable, argile,',11,BRUN)+T(284,166,'eau…',11,BRUN)
    +T(56,192,'une seule',11)+T(56,205,'espèce',11)+T(170,192,'deux espèces,',11)+T(170,205,'une seule phase',11)+T(284,192,'plusieurs',11)+T(284,205,'constituants visibles',10.5)
    +T(56,224,'CORPS PUR',12,VERT)+T(170,224,'MÉLANGE',12,ROUGE)+T(170,239,'homogène',12,ROUGE)+T(284,224,'MÉLANGE',12,ROUGE)+T(284,239,'hétérogène',12,ROUGE),'Trois béchers : eau distillée, une seule espèce, corps pur ; eau sucrée, deux espèces mais une seule phase, mélange homogène ; eau boueuse, grains visibles, mélange hétérogène');
  const depot=(x,y,w)=>p(`M${x} ${y}V${y-9}Q${x+w*.3} ${y-15} ${x+w*.55} ${y-10}T${x+w} ${y-10}V${y}Z`,'#8A5A2B');
  const filtre=svg(206,fond(206)+becher(18,92,66,66,52,'#D9C6A5',boue.map(([a,b])=>grain(18+a*.98,108+b)).join(''))+T(51,178,'eau boueuse',11.5)
    +fleche(92,126,112,126,N,0,2.5)+becher(122,92,66,66,52,'#CFE3EA',depot(122,158,66)+grain(138,122)+grain(160,116)+grain(172,132))+num(1,155,76)+T(155,178,'on laisse reposer',11)
    +fleche(196,126,222,126,N,0,2.5)
    +r(308,20,5,140,'#8A8F99')+r(292,158,44,6,'#8A8F99')+L('M308 60H286',N,2.5)
    +p('M242 40L262 72L282 40Z','#fff')+p('M247 48L262 72L277 48Z','#CFE3EA')+p('M256 62L262 72L268 62Z','#8A5A2B')+L('M240 36L260 74V100H264V74L284 36',VERRE,2.2)+L('M244 40L262 70L280 40','#9A8F7A',1.6)
    +erlen(262,104,22,EAU)+p('M262 103q3 5 0 7q-3 -2 0 -7Z','#3E8FC4')
    +num(2,228,50)+num(3,228,148)+T(262,178,'eau limpide',11.5,BLEU)+T(170,200,'limpide ne veut pas dire pure : des espèces restent dissoutes',10.5,ROUGE),'L’eau boueuse est décantée dans un bécher, puis versée dans un entonnoir avec papier filtre ; le filtrat limpide est recueilli dans un erlenmeyer');
  const distil=svg(232,fond(232)
    +r(38,172,64,30,'#8A8F99',S)+p('M42 172A28 28 0 0 0 98 172Z','#F07F2E')+O(70,146,27,'#fff')+p('M43.3 150A27 27 0 0 0 96.7 150Z','#9CCBE4')+L('M64 74V119.7A27 27 0 1 0 76 119.7V74',VERRE,2.2)+r(62,66,16,10,'#7A5230',S)
    +[[56,162],[70,166],[84,160],[63,155],[78,154]].map(([a,b])=>O(a,b,2.5,'#fff','stroke="#2C5F93"')).join('')
    +G(100,92,1,r(0,-12,135,24,EAU,`stroke="${VERRE}" stroke-width="2" rx="4"`)+r(-24,-4,189,8,'#fff',`stroke="${VERRE}" stroke-width="1.6"`)+L('M120 12V28M14 -12V-28',VERRE,5),20)
    +[[68,132],[72,112],[68,94],[86,87],[103,93]].map(([a,b])=>O(a,b,2,'#8FA6B8')).join('')
    +fleche(200,190,203,164,BLEU,0,2.5)+T(200,204,'eau froide',11,BLEU)+T(198,217,'(entrée)',10.5,BLEU)+fleche(126,68,133,44,ROUGE,0,2.5)+T(150,36,'eau (sortie)',11,ROUGE)
    +erlen(262,158,20,EAU)+p('M259 150q4 6 0 9q-4 -3 0 -9Z','#3E8FC4')
    +num(1,24,186)+num(2,42,104)+num(3,190,92)+num(4,302,196),'Montage de distillation : ballon chauffé, vapeur qui monte, réfrigérant refroidi par un courant d’eau froide, distillat recueilli dans un erlenmeyer');
  const air=svg(172,fond(172)+Array.from({length:100},(_,i)=>{const c=i%20,l=Math.floor(i/20),k=i<78?0:i<99?1:2;return r(20+c*15,14+l*15,13,13,['#9DB7DD','#E8837A','#3F3F4D'][k])+(k===1?L(`M${22.5+c*15} ${24.5+l*15}l8 -8`,'#fff',1.6):'');}).join('')
    +r(20,98,13,13,'#9DB7DD')+T(40,109,'78 cases : diazote, 78 %',12,N,'start')+r(20,118,13,13,'#E8837A')+L('M22.5 128.5l8 -8','#fff',1.6)+T(40,129,'21 cases : dioxygène, 21 %',12,N,'start')+r(20,138,13,13,'#3F3F4D')+T(40,149,'1 case : autres gaz, 1 %',12,N,'start')+T(40,163,'(argon, dioxyde de carbone, vapeur d’eau)',10.5,GRIS,'start'),'Grille de 100 cases : 78 pour le diazote, 21 pour le dioxygène, 1 pour les autres gaz');

  // ── Solutions ──
  const eauA=[[-22,22],[-8,24],[8,22],[22,25],[-24,10],[-10,10],[4,9],[18,11],[-18,-3],[-3,-4],[12,-3],[25,-2]];
  const masse=svg(246,fond(246)+becher(20,34,64,58,40,EAU)+balance(52,94,'200 g')+T(52,20,'eau : solvant',12,BLEU)+T(105,74,'+',22)
    +p('M132 92Q154 64 176 92Z','#fff',S)+balance(154,94,'10 g')+T(154,20,'sel : soluté',12,BRUN)+T(207,74,'=',22)
    +becher(252,34,64,58,42,EAU)+balance(284,94,'210 g')+T(284,20,'solution',12,VERT)
    +T(170,142,'200 g + 10 g = 210 g : la masse se conserve',12,ROUGE)
    +O(52,194,36,'#fff',`stroke="${N}" stroke-width="2"`)+eauA.map(([a,b])=>O(52+a*.9,184+b*.9,4.5,'#5BA3D0','stroke="#2C5F93"')).join('')+T(105,200,'+',20)
    +O(154,194,36,'#fff',`stroke="${N}" stroke-width="2"`)+[[148.5,188.5],[159.5,188.5],[148.5,199.5],[159.5,199.5]].map(([a,b])=>r(a-5,b-5,10,10,'#F0A742','stroke="#7A4300"')).join('')+T(207,200,'=',20)
    +O(284,194,36,'#fff',`stroke="${N}" stroke-width="2"`)+[[-20,-20],[-4,-26],[11,-22],[24,-12],[-28,-5],[-1,-10],[13,-3],[28,4],[-20,8],[-7,20],[7,10],[17,24]].map(([a,b])=>O(284+a,194+b,4.5,'#5BA3D0','stroke="#2C5F93"')).join('')+[[-14,-8],[20,13],[-6,4],[-20,21]].map(([a,b])=>r(284+a-5,194+b-5,10,10,'#F0A742','stroke="#7A4300"')).join('')
    ,'200 grammes d’eau plus 10 grammes de sel donnent 210 grammes de solution. Dans la loupe, 12 particules d’eau et 4 particules de sel se retrouvent toutes, mélangées');
  const satB=(x,a,et,dep,c)=>becher(x-36,58,72,70,56,EAU,dep?p(`M${x-36} 128V121Q${x-10} 108 ${x+8} 116T${x+36} 121V128Z`,'#fff','stroke="#7A4300" stroke-width="1.3"'):'')+T(x,22,a,13)+T(x,37,'de sel',11)+fleche(x,42,x,64,BRUN,0,2.5)+T(x,96,'1 L',12,BLEU)+T(x,148,et[0],11,c)+T(x,162,et[1],11,c)+(et[2]?T(x,180,et[2],11.5,ROUGE):'');
  const satur=svg(192,fond(192)+satB(56,'100 g',['tout est','dissous'],0,VERT)+satB(170,'360 g',['tout est dissous :','limite atteinte'],0,VERT)+satB(284,'400 g',['dépôt au fond :','400 - 360 = 40 g','solution saturée'],1,N),'Dans 1 litre d’eau à 20 degrés, 100 grammes de sel se dissolvent, 360 grammes aussi, mais avec 400 grammes il reste 40 grammes au fond');
  const tubeH=(x,c1,c2,lim)=>p(`M${x-17} 70H${x+17}V153A17 17 0 0 1 ${x-17} 153Z`,c1)+(c2?r(x-17,70,34,38,c2)+L(`M${x-17} 108H${x+17}`,N,1.5):'')+L(`M${x-21} 40H${x-17}V153A17 17 0 0 0 ${x+17} 153V40H${x+21}`,VERRE,2.4);
  const misc=svg(226,r(0,0,166,226,'#EEF5EE')+r(170,0,170,226,'#FBF1EA')+T(83,20,'miscibles',13,VERT)+T(255,20,'non miscibles',13,ROUGE)
    +tubeH(83,'#EBA9B6')+T(83,192,'eau + sirop',12)+T(83,208,'mélange homogène',11,VERT)
    +tubeH(215,EAU,'#F2CF57')+T(240,92,'huile (moins',11,BRUN,'start')+T(240,105,'dense) : dessus',11,BRUN,'start')+T(240,138,'eau : dessous',11,BLEU,'start')+T(255,192,'eau + huile',12)+T(255,208,'deux couches',11,ROUGE),'Un tube d’eau et de sirop forme un mélange homogène. Un tube d’eau et d’huile forme deux couches, l’huile au-dessus');

  // ── Changements d'état ──
  const P=(x,y)=>O(x,y,6,'#5BA3D0','stroke="#2C5F93" stroke-width="1.2"');
  const bocal=(x)=>L(`M${x-42} 34V126H${x+42}V34`,VERRE,2.4);
  const etats=svg(206,fond(206)+T(56,22,'SOLIDE',13,BLEU)+T(170,22,'LIQUIDE',13,BLEU)+T(284,22,'GAZ',13,BLEU)
    +[0,1,2,3].flatMap(l=>[0,1,2,3].map(c=>P(37.5+c*12.4,81+l*12.4+.5))).join('')+bocal(56)
    +r(129,77,82,48,'#E3F1F9')+[[136,119],[149,118],[162,120],[175,118],[189,119],[203,118],[142,106],[156,107],[169,105],[182,107],[196,105],[135,94],[150,94],[164,92],[190,93],[204,92]].map(([a,b])=>P(a,b)).join('')+L('M129 84H211',BLEU,1.5)+bocal(170)
    +r(242,34,84,92,'none',`stroke="${VERRE}" stroke-width="2.4"`)+[[258,50],[300,46],[281,72],[313,82],[255,92],[290,110]].map(([a,b],i)=>P(a,b)+[L(`M${a+8} ${b+3}l9 4`,ROUGE,1.6),L(`M${a-8} ${b+4}l-9 5`,ROUGE,1.6),L(`M${a+7} ${b-5}l7 -7`,ROUGE,1.6),L(`M${a-7} ${b-5}l-6 -7`,ROUGE,1.6),L(`M${a+6} ${b+7}l5 8`,ROUGE,1.6),L(`M${a+8} ${b-3}l10 -4`,ROUGE,1.6)][i]).join('')
    +T(56,146,'serrées',11.5)+T(56,160,'et ordonnées',11.5)+T(170,146,'serrées',11.5)+T(170,160,'et désordonnées',11.5)+T(284,146,'éloignées',11.5)+T(284,160,'et très agitées',11.5)
    +T(56,182,'forme propre',11,VERT)+T(56,196,'volume propre',11,VERT)+T(170,182,'forme du récipient',11,VERT)+T(170,196,'volume propre',11,VERT)+T(284,182,'occupe tout',11,VERT)+T(284,196,'l’espace',11,VERT),'Particules serrées et ordonnées dans un solide, serrées et désordonnées dans un liquide, éloignées et agitées dans un gaz');
  const bx=(x,s,f)=>boite(x-38,112,76,38,f,N)+T(x,136,s,14);
  const noms=svg(262,r(0,0,340,131,'#FBEFEC')+r(0,131,340,131,'#EAF2FA')+bx(50,'solide','#fff')+bx(170,'liquide','#fff')+bx(290,'gaz','#fff')
    +fleche(60,110,158,110,ROUGE,-14,2.6)+T(109,76,'fusion',12.5,ROUGE)+fleche(182,110,280,110,ROUGE,-14,2.6)+T(221,79,'vaporisation',12,ROUGE)+fleche(36,110,304,110,ROUGE,-76,2.6)+T(170,26,'sublimation',12.5,ROUGE)
    +fleche(158,152,60,152,BLEU,-14,2.6)+T(121,185,'solidification',12,BLEU)+fleche(280,152,182,152,BLEU,-14,2.6)+T(224,185,'liquéfaction',12,BLEU)+fleche(304,152,36,152,BLEU,-76,2.6)+T(170,246,'condensation',12.5,BLEU)
    +T(8,16,'on chauffe',11,ROUGE,'start')+T(8,254,'on refroidit',11,BLEU,'start'),'En chauffant : fusion du solide au liquide, vaporisation du liquide au gaz, sublimation du solide au gaz. En refroidissant : solidification, liquéfaction, condensation');
  const gx=m=>46+m*18.5,gy=c=>108-c*7;
  const palier=svg(246,fond(246)+r(gx(4),gy(10)-4,gx(9)-gx(4),150,'#DDEBF7')+[10,5,0,-5,-10].map(v=>L(`M${gx(0)} ${gy(v)}H326`,v?'#D5D9E3':'#8FA0B8',v?1:1.5)+T(38,gy(v)+4,v,11,N,'end')).join('')+L(`M${gx(0)} 24V186H330`,N,2)+T(46,16,'température (°C)',11.5,N,'start')+T(326,217,'temps (min)',11.5,N,'end')+[0,4,9,14].map(m=>L(`M${gx(m)} 183v6`,N,1.5)+T(gx(m),201,m,11)).join('')
    +L(`M${gx(0)} ${gy(10)}L${gx(4)} ${gy(0)}H${gx(9)}L${gx(14)} ${gy(-10)}`,BLEU,3.5)+T((gx(4)+gx(9))/2,gy(0)-8,'palier à 0 °C',12,BLEU)+T((gx(4)+gx(9))/2,52,'liquide',11)+T((gx(4)+gx(9))/2,65,'+ solide',11)+T(76,140,'liquide',11.5,GRIS)+T(296,90,'solide',11.5,GRIS)
    +T(170,238,'5 minutes à température constante : eau pure',11.5,VERT)
    ,'Courbe de refroidissement de l’eau pure : la température baisse de 10 à 0 degré en 4 minutes, reste à 0 degré pendant 5 minutes, puis baisse encore');

  // ── Circuits : symboles normalisés ──
  const lampe=(x,y,et=0)=>O(x,y,12,et?'#FFE27A':'#fff',`stroke="${N}" stroke-width="2"`)+L(`M${x-8.5} ${y-8.5}l17 17M${x+8.5} ${y-8.5}l-17 17`,N,2)+(et?[-135,-90,-45].map(a=>{const q=a*Math.PI/180,f=n=>`${(x+n*Math.cos(q)).toFixed(1)} ${(y+n*Math.sin(q)).toFixed(1)}`;return L(`M${f(16)}L${f(22)}`,'#C98A00',2.5);}).join(''):'');
  const pile=(x,y,f='#F6F8FC')=>r(x-4,y-3,8,6,f)+L(`M${x-4} ${y-14}v28`,N,2)+L(`M${x+4} ${y-8}v16`,N,4)+T(x-12,y-7,'+',14,ROUGE)+T(x+14,y-7,'-',15,BLEU);
  const inter=(x,y,ferme,f='#F6F8FC')=>r(x-14,y-3,28,6,f)+O(x-14,y,2.8,N)+O(x+14,y,2.8,N)+(ferme?L(`M${x-14} ${y}H${x+14}`,N,2):L(`M${x-14} ${y}L${x+10} ${y-15}`,N,2));
  const del=(x,y)=>p(`M${x-9} ${y-11}L${x+9} ${y}L${x-9} ${y+11}Z`,'#fff',`stroke="${N}" stroke-width="2"`)+L(`M${x+9} ${y-11}V${y+11}`,N,2)+fleche(x-1,y-13,x+8,y-25,N,0,1.6)+fleche(x+8,y-13,x+17,y-25,N,0,1.6);
  const symb=(i,s,n1,n2='')=>{const x=3+(i%3)*112,y=4+Math.floor(i/3)*98;return r(x,y,110,94,'#fff','stroke="#C5CBDA" rx="8"')+L(`M${x+8} ${y+40}H${x+102}`,N,2)+s(x+55,y+40)+T(x+55,y+74,n1,11.5)+(n2?T(x+55,y+87,n2,10.5,GRIS):'');};
  const symboles=svg(202,fond(202)+symb(0,(x,y)=>pile(x,y,'#fff'),'pile','trait long : borne +')+symb(1,(x,y)=>lampe(x,y),'lampe')+symb(2,(x,y)=>O(x,y,13,'#fff',`stroke="${N}" stroke-width="2"`)+T(x,y+5,'M',14),'moteur')
    +symb(3,del,'DEL','sens passant : →')+symb(4,(x,y)=>inter(x,y,0,'#fff'),'interrupteur','ouvert')+symb(5,(x,y)=>inter(x,y,1,'#fff'),'interrupteur','fermé'),'Symboles normalisés : pile, lampe, moteur, DEL, interrupteur ouvert, interrupteur fermé');
  // Panneau de circuit (160 x 130). Lampe dévissée : la lampe manque, le fil est coupé.
  const vide=(x,y,f)=>r(x-13,y-13,26,26,f)+O(x-13,y,2.6,N)+O(x+13,y,2.6,N)+L(`M${x-7} ${y-7}l14 14M${x+7} ${y-7}l-14 14`,ROUGE,2.6);
  const serie=(ok,f)=>L('M14 24H146V98H14Z',N,2)+pile(54,24,f)+inter(106,24,1,f)+(ok?lampe(50,98,1)+lampe(110,98,1):lampe(50,98)+vide(110,98,f))+(ok?fleche(14,48,14,70,ROUGE,0,3):'');
  const deriv=(ok,f)=>L('M14 24H146V126H14ZM14 76H146',N,2)+pile(54,24,f)+inter(106,24,1,f)+lampe(80,76,1)+(ok?lampe(80,126,1):vide(80,126,f))+O(14,76,4,ROUGE)+O(146,76,4,ROUGE)+fleche(14,40,14,64,ROUGE,0,3);
  const F1='#EEF3FA',F2='#FBF1EA';
  const circuits=svg(394,r(0,0,340,186,F1)+r(0,190,340,204,F2)+T(170,16,'EN SÉRIE : une seule boucle',12.5,BLEU)+G(4,18,1,serie(1,F1))+G(176,18,1,serie(0,F1))+T(54,144,'L1',11)+T(114,144,'L2',11)+T(226,144,'L1',11)+T(286,144,'L2',11)+T(84,164,'les deux brillent',11)+T(84,178,'(faiblement)',11,GRIS)+T(256,164,'L2 dévissée :',11)+T(256,178,'tout s’éteint',11.5,ROUGE)
    +T(170,208,'EN DÉRIVATION : plusieurs boucles',12.5,BRUN)+G(4,208,1,deriv(1,F2))+G(176,208,1,deriv(0,F2))+[108,280].map(x=>T(x,278,'L1',11)+T(x,326,'L2',11)).join('')+T(32,300,'nœud',10.5,ROUGE,'start')+T(84,368,'les deux brillent',11)+T(84,382,'normalement',11,GRIS)+T(256,368,'L2 dévissée :',11)+T(256,382,'L1 reste allumée',11.5,VERT),'En série, si la lampe L2 est dévissée, tout s’éteint. En dérivation, L1 reste allumée');
  const court=svg(196,r(0,0,166,196,F1)+r(170,0,170,196,F2)+G(4,30,1,L('M14 24H146V98H14ZM20 98V132H100V98',N,2)+L('M20 98V132H100V98',ROUGE,4)+pile(80,24,F1)+lampe(60,98)+lampe(124,98,1)+O(20,98,3.5,ROUGE)+O(100,98,3.5,ROUGE)+T(60,76,'L1',11)+T(124,124,'L2',11)+fleche(40,132,76,132,ROUGE,0,4))+T(83,18,'une lampe court-circuitée',11,BLEU)+T(83,180,'L1 éteinte, L2 brille',11.5)
    +G(174,30,1,L('M14 24H146V98H14Z',N,2)+L('M14 24V60H146V24',ROUGE,4)+L('M14 24H146',ROUGE,4)+pile(80,24,F2)+lampe(80,98)+fleche(56,60,96,60,ROUGE,0,4))+T(255,18,'la pile court-circuitée',11,ROUGE)+T(255,166,'courant très intense :',11)+T(255,180,'danger d’incendie',11.5,ROUGE),'À gauche un fil rouge relie les deux bornes de la lampe L1, qui s’éteint. À droite un fil rouge relie les deux bornes de la pile : courant très intense et danger');

  // ── Lumière ──
  const oeil=(x,y)=>p(`M${x} ${y}Q${x-18} ${y-15} ${x-34} ${y}Q${x-18} ${y+15} ${x} ${y}Z`,'#fff',`stroke="${N}" stroke-width="2"`)+O(x-24,y,7,'#6A8FB5',S)+O(x-26,y,3.2,N);
  const voir=svg(178,fond(178)+O(44,40,15,'#FFD84A','stroke="#C98A00" stroke-width="2"')+[0,45,90,135,180,225,270,315].map(a=>{const q=a*Math.PI/180;return L(`M${(44+19*Math.cos(q)).toFixed(1)} ${(40+19*Math.sin(q)).toFixed(1)}L${(44+26*Math.cos(q)).toFixed(1)} ${(40+26*Math.sin(q)).toFixed(1)}`,'#C98A00',2.5);}).join('')
    +T(44,84,'source primaire',11,BRUN)+r(152,106,44,30,'#8FB3DA',S)+T(174,152,'objet diffusant',11,BLEU)+T(174,166,'(livre)',11,BLEU)
    +fleche(68,54,148,102,'#C98A00',0,3)+fleche(200,112,286,76,BLEU,0,3)+[[174,102,174,78],[158,102,146,80],[190,103,206,82]].map(a=>fleche(...a,BLEU,0,1.8)).join('')+oeil(324,70)+T(304,102,'l’œil reçoit',11)+T(304,116,'la lumière',11)+num(1,98,90)+num(2,252,76),'La lampe éclaire le livre ; le livre diffuse la lumière dans toutes les directions ; une partie entre dans l’œil');
  const ombre=svg(206,fond(206)+p('M124.2 76.7L290 35.7V164.3L124.2 123.3Z','#C9CCD8')+L('M30 100L290 35.7M30 100L290 164.3','#C98A00',2)+fleche(30,100,80,87.6,'#C98A00',0,2)+fleche(30,100,80,112.4,'#C98A00',0,2)+fleche(30,100,104,100,'#C98A00',0,2)+fleche(30,100,118,46,'#C98A00',0,2)+fleche(30,100,118,154,'#C98A00',0,2)
    +O(130,100,24,'#F0A742')+p('M124.2 76.7A24 24 0 1 1 124.2 123.3Z','#5A4A3A')+O(130,100,24,'none',S)+O(30,100,8,'#FFD84A','stroke="#C98A00" stroke-width="2"')
    +r(290,10,10,180,'#F3EBD8',S)+r(290,35.7,10,128.6,'#33333F')+T(30,126,'source',11,BRUN)+num(1,141,100)+num(2,216,100)+num(3,316,100)+T(295,203,'écran',11),'Une source éclaire une balle opaque. La partie non éclairée de la balle est l’ombre propre, derrière se trouve le cône d’ombre, et sur l’écran l’ombre portée');
  const lune=(x,y,q)=>O(x,y,q,'#3A3A48')+p(`M${x} ${y-q}A${q} ${q} 0 0 0 ${x} ${y+q}Z`,'#FFE9A0')+O(x,y,q,'none',`stroke="${N}" stroke-width="1"`);
  const vue=(x,n,a,b)=>O(x,226,18,'#3A3A48')+(n===1?p(`M${x} 208A18 18 0 0 1 ${x} 244Z`,'#FFE9A0'):n===2?O(x,226,18,'#FFE9A0'):n===3?p(`M${x} 208A18 18 0 0 0 ${x} 244Z`,'#FFE9A0'):'')+O(x,226,18,'none',`stroke="${N}" stroke-width="1.5"`)+num(n+1,x,194)+T(x,259,a,11)+T(x,272,b,11);
  const phases=svg(280,fond(280,'#F3F3F9')+r(0,0,340,178,'#E4E6F3')+[30,90,150].map(y=>fleche(8,y,58,y,'#C98A00',0,3)).join('')+T(8,54,'lumière',11,BRUN,'start')+T(8,67,'du Soleil',11,BRUN,'start')+O(190,90,62,'none',`stroke="#8A8FA8" stroke-width="1.5" ${TR}`)
    +O(190,90,17,'#4A8CC7',S)+p('M190 73A17 17 0 0 1 190 107Z','#274B6E')+T(190,122,'Terre',11)+lune(128,90,11)+lune(190,152,11)+lune(252,90,11)+lune(190,28,11)+num(1,104,90)+num(2,214,164)+num(3,278,90)+num(4,214,20)+fleche(140,140,156,151,GRIS,0,2)
    +vue(44,0,'nouvelle','lune')+vue(128,1,'premier','quartier')+vue(212,2,'pleine','lune')+vue(296,3,'dernier','quartier'),'La Lune à quatre positions autour de la Terre, toujours éclairée du côté du Soleil, et ce que l’on voit : nouvelle lune, premier quartier, pleine lune, dernier quartier');
  const soleil=y=>O(36,y,24,'#FFD84A','stroke="#C98A00" stroke-width="2"')+T(36,y+4,'Soleil',11);
  const terre=(x,y)=>O(x,y,16,'#4A8CC7',S),moon=(x,y)=>O(x,y,7,'#C9CBD3',S);
  const eclipses=svg(220,r(0,0,340,108,'#F2F3FA')+r(0,112,340,108,'#ECEEF7')+T(170,18,'ÉCLIPSE DE SOLEIL',12.5,BRUN)+L('M36 34L289 58M36 82L289 58','#C98A00',1.2)+p('M215 51L275 56.7V59.3L215 65Z','#4A4A5A')+soleil(58)+moon(215,58)+terre(290,58)+T(215,86,'Lune',11)+T(290,90,'Terre',11)+T(140,102,'la Lune cache le Soleil',11,GRIS)
    +T(170,130,'ÉCLIPSE DE LUNE',12.5,BRUN)+L('M36 146L215 154M36 194L215 186','#C98A00',1.2)+p('M215 154L330 159.1V180.9L215 186Z','#4A4A5A')+soleil(170)+terre(215,170)+moon(290,170)+T(215,203,'Terre',11)+T(290,198,'Lune',11)+T(104,214,'la Lune entre dans l’ombre de la Terre',11,GRIS),'Éclipse de Soleil : Soleil, Lune, Terre alignés. Éclipse de Lune : Soleil, Terre, Lune alignés, la Lune est dans l’ombre de la Terre');

  // ── Mouvement ──
  const train=(x,y)=>boite(x,y,120,46,'#DCE6F4',BLEU)+O(x+22,y+50,6,N)+O(x+98,y+50,6,N)+r(x+40,y+24,5,18,'#8A8F99')+r(x+40,y+36,18,5,'#8A8F99')+O(x+53,y+14,6,'#F0A742',S)+r(x+47,y+20,12,16,'#F0A742',S)+r(x+108,y+8,5,30,'#8A8F99');
  const quai=y=>L(`M0 ${y}H340`,N,2)+r(24,y-62,6,62,'#7A5230')+r(12,y-70,30,14,'#fff',S)+T(27,y-59,'quai',10.5);
  const cote=(x1,x2,y,s,c)=>fleche((x1+x2)/2,y,x1,y,c,0,1.8)+fleche((x1+x2)/2,y,x2,y,c,0,1.8)+T((x1+x2)/2,y-5,s,11,c);
  const refer=svg(246,r(0,0,340,120,'#F3F6FB')+r(0,124,340,122,'#EAF0F8')+T(50,18,'instant 1',12,N,'start')+quai(88)+train(66,32)+cote(27,119,112,'écart avec le quai',ROUGE)
    +T(50,142,'plus tard',12,N,'start')+quai(212)+train(196,156)+cote(27,249,238,'il a changé : le passager est en mouvement',ROUGE)+T(320,58,'→',18,BLEU),'Le passager reste au même endroit dans le train, mais il s’éloigne du panneau du quai');
  const traj=svg(178,fond(178)+L('M113 8V170M227 8V170','#C5CBDA',1)+T(56,20,'rectiligne',12.5,BLEU)+T(170,20,'circulaire',12.5,BLEU)+T(284,20,'curviligne',12.5,BLEU)
    +L('M12 90H96',ROUGE,2,TR)+[16,40,64].map(x=>O(x,90,4.5,N)).join('')+fleche(78,90,104,90,ROUGE,0,2.5)+T(56,140,'une droite',11.5)+T(56,156,'voiture sur',10.5,GRIS)+T(56,169,'route droite',10.5,GRIS)
    +O(170,80,38,'none',`stroke="${ROUGE}" stroke-width="2" ${TR}`)+O(170,80,3,GRIS)+[0,60,120,180,240,300].map(a=>O(170+38*Math.cos(a*Math.PI/180),80+38*Math.sin(a*Math.PI/180),4.5,N)).join('')+fleche(194,49.5,202,58,ROUGE,0,2.5)+T(170,140,'un cercle',11.5)+T(170,156,'valve, par rapport',10.5,GRIS)+T(170,169,'au vélo',10.5,GRIS)
    +L('M240 116Q284 -28 328 116',ROUGE,2,TR)+[.05,.2,.35,.5,.65,.8].map(t=>O(240+88*t,116*(1-t)**2-56*t*(1-t)+116*t*t,4.5,N)).join('')+fleche(322,97,328,116,ROUGE,0,2.5)+T(284,140,'une courbe',11.5)+T(284,156,'ballon lancé',10.5,GRIS),'Trajectoires rectiligne, circulaire et curviligne, avec les positions successives');
  const chronoL=(y,xs,s,c,v)=>r(6,y-16,328,52,'#fff','stroke="#C5CBDA" rx="8"')+xs.map(x=>O(x,y+20,5,c)).join('')+L(`M${xs[0]} ${y+20}H${xs[6]}`,c,1)+T(14,y,s,12,c,'start')+T(326,y,v,11,GRIS,'end');
  const chrono=svg(196,fond(196)+chronoL(22,[20,69,118,167,216,265,314],'uniforme',BLEU,'écarts égaux')+chronoL(80,[20,34,62,104,160,230,314],'accéléré',ROUGE,'les points s’écartent')+chronoL(138,[20,104,174,230,272,300,314],'ralenti',VERT,'les points se rapprochent')+fleche(120,186,220,186,N,0,2.5)+T(110,190,'sens du mouvement',11,N,'end'),'Trois chronophotographies de 7 positions : écarts égaux, écarts de plus en plus grands, écarts de plus en plus petits');
  const bar=(y,a,b,v)=>T(12,y-6,v,12.5,N,'start')+r(12,y,a,26,'#F0A742',S)+r(12+a,y,b,26,'#D9604F',S);
  const arret=svg(170,fond(170)+bar(28,52,52,'vitesse v')+T(38,45,'1',13)+T(90,45,'1',13,'#fff')+bar(88,104,208,'vitesse 2 fois plus grande')+T(64,105,'2',13)+T(220,105,'4',13,'#fff')
    +r(12,130,14,12,'#F0A742',S)+T(32,140,'parcourue pendant la réaction : × 2',11,N,'start')+r(12,150,14,12,'#D9604F',S)+T(32,160,'distance de freinage : × 4',11,N,'start'),'Quand la vitesse double, la distance de réaction est multipliée par 2 et la distance de freinage par 4');

  // ── Énergie ──
  const barrage=svg(206,r(0,0,340,206,'#EAF3FA')+p('M0 52H128V176H0Z','#6FB2DA')+p('M128 30H146L176 176H128Z','#B8BCC4',S)+p('M0 176H340V206H0Z','#A58A68')+p('M176 160H340V176H176Z','#6FB2DA')+p('M118 138L196 158L194 168L118 150Z','#9CCBE4',S)+boite(196,116,58,46,'#fff',N)+O(214,146,10,'#fff',`stroke="${N}" stroke-width="2"`)+L('M214 136V156M204 146H224M207 139l14 14M221 139l-14 14',N,1.5)+r(230,132,18,22,'#F0C64A',S)
    +L('M254 126H280V62H340M280 62l-10 -0',N,2)+L('M274 176V54M264 62H284',N,3)+num(1,60,76)+num(2,106,126)+num(3,244,104)+num(4,310,48)+T(60,110,'eau en hauteur',11,'#123A5C')+T(225,192,'turbine et génératrice',11,'#fff'),'Barrage : eau retenue en hauteur, eau qui descend dans une conduite, turbine et génératrice, ligne électrique');
  const conv=(y,h,s)=>boite(120,y,100,h,'#FFF3C9',N)+(Array.isArray(s)?T(170,y+h/2-3,s[0],12)+T(170,y+h/2+12,s[1],12):T(170,y+h/2+4,s,12.5));
  const ent=(y,a)=>fleche(8,y,118,y,BLEU,0,3)+T(60,y-20,'énergie',10.5,BLEU)+T(60,y-7,a,11.5,BLEU);
  const sor=(y,a,c=BLEU,d='')=>fleche(222,y,332,y,c,0,3)+T(274,y-20,'énergie',10.5,c)+T(274,y-7,a,11.5,c)+(d?T(274,y+14,d,10.5,c):'');
  const chaine=svg(266,fond(266)+conv(20,86,'lampe')+ent(64,'électrique')+sor(42,'lumineuse',BLEU)+sor(88,'thermique',ROUGE,'(perdue)')+L('M10 126H330M10 184H330','#C5CBDA',1)
    +conv(136,40,'éolienne')+ent(160,'cinétique')+sor(160,'électrique')+conv(196,46,['panneau','solaire'])+ent(222,'lumineuse')+sor(222,'électrique')+T(170,260,'rectangle : convertisseur · flèche : énergie',11,GRIS),'Chaînes énergétiques : la lampe convertit l’énergie électrique en énergie lumineuse et thermique ; l’éolienne convertit l’énergie cinétique en énergie électrique ; le panneau solaire convertit l’énergie lumineuse en énergie électrique');
  const perte=svg(214,fond(214)+T(170,16,'pour la même quantité de lumière',12)
    +p('M20 30H130H226V26L248 35L226 44V40H130Q170 40 170 64V104H176L140 124L104 104H110V90H20Z','#E8A39A')+p('M20 30H226V26L248 35L226 44V40H20Z','#F2CF57')+T(66,62,'incandescence',11.5)+T(66,77,'(électrique)',10.5)+T(286,39,'lumineuse',11.5,BRUN)+T(232,100,'thermique',11.5,ROUGE)+T(232,114,'(perdue)',11,ROUGE)
    +p('M20 150H226V146L248 155L226 164V160H20Z','#F2CF57')+p('M20 160H126Q140 160 140 172V182H146L135 194L124 182H130V172Q130 170 126 170H20Z','#E8A39A')+T(60,188,'lampe à DEL',11.5)+T(286,159,'lumineuse',11.5,BRUN)+T(200,188,'thermique : peu',11.5,ROUGE),'Pour la même lumière, la lampe à incandescence reçoit beaucoup d’énergie électrique et en perd la plus grande partie en chaleur ; la lampe à DEL en perd peu');
  const seche=svg(140,fond(140)+conv(24,92,['sèche-','cheveux'])+ent(74,'électrique')+sor(50,'thermique',ROUGE,'(air chaud, utile)')+sor(106,'cinétique',BLEU,'(air en mouvement)')+T(60,94,'(secteur)',10.5,BLEU),'Chaîne énergétique du sèche-cheveux : énergie électrique vers énergie thermique et énergie cinétique');

  return {
    melanges:[
      {id:'physique-5e-corps-pur',titre:'Corps pur, mélange homogène, mélange hétérogène',avant:'Corps pur ou mélange ?',svg:pur,note:'Dans la loupe, les ronds représentent l’eau et les carrés le sucre. Le schéma n’est pas à l’échelle.'},
      {id:'physique-5e-filtration',titre:'De l’eau boueuse à l’eau limpide',avant:'Séparer les constituants',svg:filtre,legende:['Décantation : les particules lourdes tombent au fond du bécher.','Filtration : le papier filtre, dans l’entonnoir, retient les particules solides.','Le filtrat coule dans l’erlenmeyer.']},
      {id:'physique-5e-distillation',titre:'Le montage de distillation',avant:'Identifier l\'eau',svg:distil,legende:['On chauffe le mélange dans le ballon : l’eau bout.','La vapeur monte et passe dans le tube.','Le tube est refroidi par l’eau froide qui l’entoure : la vapeur redevient liquide.','Le distillat est recueilli : il est pur.'],note:'L’eau de refroidissement ne se mélange jamais au distillat.'},
      {id:'physique-5e-air',titre:'La composition de l’air en 100 cases',avant:'Les gaz de l\'air',svg:air}],
    solutions:[
      {id:'physique-5e-saturation',titre:'Jusqu’à la saturation : du sel dans 1 L d’eau à 20 °C',avant:'Saturation et solubilité',svg:satur,note:'La solubilité du sel à 20 °C est d’environ 360 g/L.'},
      {id:'physique-5e-masse',titre:'Dissoudre ne fait rien disparaître',avant:'Conservation de la masse',svg:masse,note:'Les balances affichent la masse du contenu seul. Dans les loupes, on retrouve à la fin les 12 particules d’eau (ronds) et les 4 particules de sel (carrés). Nombres choisis pour l’exemple.'},
      {id:'physique-5e-miscibilite',titre:'Miscibles ou non miscibles ?',avant:'Miscibilité',svg:misc}],
    'changements-etat':[
      {id:'physique-5e-etats',titre:'Les particules dans les trois états',avant:'Les trois états',svg:etats},
      {id:'physique-5e-noms',titre:'Les six changements d’état',avant:'Le nom des changements d\'état',svg:noms},
      {id:'physique-5e-palier',titre:'Refroidir de l’eau pure : le palier',avant:'La température pendant un changement d\'état',svg:palier,note:'Avec de l’eau salée, on n’observerait pas de palier net.'}],
    circuits:[
      {id:'physique-5e-symboles',titre:'Les symboles normalisés',avant:'Les symboles normalisés',svg:symboles},
      {id:'physique-5e-serie-derivation',titre:'Une lampe dévissée : série ou dérivation ?',avant:'Circuit en série',svg:circuits,note:'La flèche rouge donne le sens conventionnel du courant : de la borne + vers la borne -, à l’extérieur de la pile. La croix rouge marque la lampe retirée.'},
      {id:'physique-5e-court-circuit',titre:'Le court-circuit',avant:'Le court-circuit',svg:court,note:'Le fil rouge relie les deux bornes du dipôle : le courant passe par ce fil. Ne fais jamais le montage de droite.'}],
    lumiere:[
      {id:'physique-5e-voir',titre:'Comment voit-on un livre ?',avant:'Sources et objets diffusants',svg:voir,legende:['La lampe éclaire le livre.','Le livre renvoie la lumière dans toutes les directions. Une partie entre dans l’œil.']},
      {id:'physique-5e-ombres',titre:'Ombre propre, cône d’ombre, ombre portée',avant:'Ombres',svg:ombre,legende:['Ombre propre : la partie non éclairée de l’objet.','Cône d’ombre : la zone de l’espace sans lumière.','Ombre portée : la zone sombre sur l’écran.']},
      {id:'physique-5e-phases',titre:'Les phases de la Lune',avant:'Phases de la Lune et éclipses',svg:phases,note:'En haut, vue depuis l’espace (pas à l’échelle) : la moitié tournée vers le Soleil est toujours éclairée. En bas, ce que l’on voit depuis la France.'},
      {id:'physique-5e-eclipses',titre:'Éclipse de Soleil et éclipse de Lune',avant:'Phases de la Lune et éclipses',svg:eclipses,note:'Les tailles et les distances ne sont pas à l’échelle.'}],
    mouvement:[
      {id:'physique-5e-referentiel',titre:'Immobile ou en mouvement ? Tout dépend du référentiel',avant:'Le référentiel',svg:refer,note:'Par rapport au train, le passager est resté sur son siège : il est immobile. Par rapport au quai, il est en mouvement.'},
      {id:'physique-5e-trajectoires',titre:'Trois formes de trajectoire',avant:'La trajectoire',svg:traj},
      {id:'physique-5e-chronophotographie',titre:'Lire une chronophotographie',avant:'Nature du mouvement',svg:chrono,note:'Le temps écoulé entre deux points voisins est toujours le même.'},
      {id:'physique-5e-arret',titre:'Distance d’arrêt quand la vitesse double',avant:'Vitesse et sécurité routière',svg:arret,note:'Exemple où les deux distances sont égales au départ. Distance d’arrêt = distance parcourue pendant la réaction + distance de freinage : elle passe de 1 + 1 = 2 à 2 + 4 = 6.'}],
    energie:[
      {id:'physique-5e-barrage',titre:'Les formes d’énergie dans un barrage',avant:'Les formes d\'énergie',svg:barrage,legende:['Énergie de position : l’eau est retenue en hauteur.','Énergie cinétique : l’eau descend et prend de la vitesse.','L’eau fait tourner la turbine et la génératrice.','Énergie électrique : elle part sur la ligne.']},
      {id:'physique-5e-chaines',titre:'Des chaînes énergétiques',avant:'Conversions d\'énergie',svg:chaine},
      {id:'physique-5e-pertes',titre:'Une DEL gaspille moins d’énergie',avant:'Conservation de l\'énergie',svg:perte,note:'Plus la bande est large, plus il y a d’énergie. L’énergie qui sort est égale à celle qui entre. Largeurs choisies pour montrer l’idée.'},
      {id:'physique-5e-seche-cheveux',titre:'La chaîne énergétique du sèche-cheveux',avant:'Exercice type',svg:seche}]
  };
})();
