// Illustrations des cours CM2 (maths) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['maths']=(function(){
  const {svg,r,p,num,S,fleche,emoji,etiq}=ILLU;
  const O='#E07B2E',OT='#A84E0C',OP='#FBD9BC',B='#2F6DB5',BP='#CFE0F5',V='#2F7D43',VP='#CDE8CF',R='#B3261E',RP='#F3C9C5',N='#2B2B3A',G='#66667E',J='#F4CE5E',GR='#E3E5EC';
  const im=(h,c,alt)=>svg(h,r(0,0,340,h,'#F4F7FC')+c,alt);
  // Texte : taille, couleur, ancrage (middle, start, end)
  const T=(x,y,s,z=12,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="800" fill="${c}">${s}</text>`;
  const L=(x1,y1,x2,y2,c=N,e=2,o='')=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${e}" fill="none" ${o}/>`;
  const C=(x,y,q,f='#fff',o=S)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`;
  const B1='stroke="#4A4036" stroke-width="1"',TIR='stroke-dasharray="4 3"';
  const suite=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const n2=x=>+x.toFixed(2);
  // Fraction écrite : a sur b, centrée en (x,y)
  const fr=(x,y,a,b,z=14,c=N)=>{const w=z*.32*Math.max(String(a).length,String(b).length)+2;return T(x,y-4,a,z,c)+L(n2(x-w),y,n2(x+w),y,c,2)+T(x,n2(y+z*.92),b,z,c);};
  // Ligne de calcul mêlant textes et fractions [a,b] : [[x, contenu, couleur]]
  const calc=(y,l,z=16)=>l.map(([x,s,c=N])=>Array.isArray(s)?fr(x,y,s[0],s[1],z,c):T(x,y+z*.36,s,z,c)).join('');
  // Barre partagée en n parts égales, k coloriées
  const barre=(x,y,w,h,n,k,c)=>suite(n,i=>r(n2(x+i*w/n),y,n2(w/n),h,i<k?c:'#fff',S));
  const bloc=(x,y,w,h,c,s,z=12,tc=N)=>r(x,y,w,h,c,S)+T(n2(x+w/2),n2(y+h/2+z*.36),s,z,tc);
  const cadre=(x,y,w,h,f='#fff')=>r(x,y,w,h,f,'rx="8" stroke="#C9CCD6"');
  // Quadrillage léger : l colonnes, h lignes, pas s
  const quad=(x,y,l,h,s,f='#fff',c='#7B86A0',e=.7)=>r(x,y,l*s,h*s,f)+`<path d="${suite(l+1,i=>`M${n2(x+i*s)} ${y}V${n2(y+h*s)}`)+suite(h+1,i=>`M${x} ${n2(y+i*s)}H${n2(x+l*s)}`)}" stroke="${c}" stroke-width="${e}" fill="none"/>`;
  const contour=(x,y,w,h,c=N,e=1.8)=>r(x,y,w,h,'none',`stroke="${c}" stroke-width="${e}"`);
  // Demi-droite graduée : n intervalles de x0 à x1, lab {rang: texte}
  const droite=(x0,x1,y,n,lab={},o={})=>fleche(x0,y,x1+(o.b??18),y,N,0,2)
    +suite(n+1,i=>{const g=lab[i]!==undefined,x=n2(x0+(x1-x0)*i/n);return L(x,y-(g?8:5),x,y+(g?8:5),N,g?2.5:1.5)+(g?T(x,y+22,lab[i],o.z||12):'');});
  const point=(x,y,s,c=R,h=18)=>L(x,y-h+2,x,y,c,2)+C(x,y,4.5,c,'')+(s?T(x,y-h-2,s,13,c):'');
  // Point à l'angle a (degrés, sens inverse des aiguilles, 0 = droite)
  const P=(cx,cy,q,a)=>[n2(cx+q*Math.cos(a*Math.PI/180)),n2(cy-q*Math.sin(a*Math.PI/180))];
  const sect=(cx,cy,q,a,b,f,o=S)=>{const u=P(cx,cy,q,a),v=P(cx,cy,q,b);return p(`M${cx} ${cy}L${u.join(' ')}A${q} ${q} 0 ${b-a>180?1:0} 0 ${v.join(' ')}Z`,f,o);};
  const arc=(cx,cy,q,a,b,c,e=2)=>{const u=P(cx,cy,q,a),v=P(cx,cy,q,b);return `<path d="M${u.join(' ')}A${q} ${q} 0 0 0 ${v.join(' ')}" fill="none" stroke="${c}" stroke-width="${e}"/>`;};
  const disque=(cx,cy,q,n,k,c)=>suite(n,i=>sect(cx,cy,q,90-(i+1)*360/n,90-i*360/n,i<k?c:'#fff'));
  const accol=(x1,x2,y,s=1,c=N)=>`<path d="M${x1} ${y}V${y+6*s}H${x2}V${y}M${(x1+x2)/2} ${y+6*s}v${5*s}" fill="none" stroke="${c}" stroke-width="1.8"/>`;
  const marque=(a,b,n=1,k=.5)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l;return suite(n,i=>{const d=(i-(n-1)/2)*4,x=a[0]+(b[0]-a[0])*k+ux*d,y=a[1]+(b[1]-a[1])*k+uy*d;return L(n2(x-uy*5),n2(y+ux*5),n2(x+uy*5),n2(y-ux*5),N,2);});};
  const carre=(x,y,sx,sy,q=9)=>`<path d="M${x+sx*q} ${y}V${y+sy*q}H${x}" fill="none" stroke="${R}" stroke-width="2"/>`;
  const poly=(l,f,o=S)=>p('M'+l.map(a=>a.join(' ')).join('L')+'Z',f,o);
  const sep=y=>L(10,y,330,y,'#C9CCD6',1.5);

  // ── 1. Grands nombres ──
  const classes=im(160,
    [['Millions',BP,'#EDF3FB'],['Mille',OP,'#FEF1E6'],['Unités simples',VP,'#EEF8EF']].map(([s,c,d],k)=>r(8+k*108,38,108,24,c,S)+T(62+k*108,55,s,12.5)+suite(3,i=>r(8+k*108+i*36,62,36,18,d,S)+T(26+k*108+i*36,75,'cdu'[i],11.5))).join('')
    +[' ','5','2','0','4','7','3','0','6'].map((c,i)=>r(8+i*36,80,36,38,'#fff',S)+(c===' '?'':T(26+i*36,107,c,22))).join('')
    +[[278,170],[170,62]].map(([a,b])=>fleche(a-6,34,b+6,34,R,6,1.8)+T((a+b)/2,17,'× 1 000',12,R)).join('')
    +[['cinquante-deux','millions',B],['quarante-sept','mille',OT],['trois cent six','',V]].map(([a,b,c],k)=>T(62+k*108,135,a,12,c)+(b?T(62+k*108,150,b,12,c):'')).join(''),
    'Le nombre 52 047 306 rangé dans trois classes : 52 millions, 47 mille, 306 unités');
  const million=im(212,
    suite(10,i=>{const x=12+(i%5)*65,y=10+Math.floor(i/5)*64;return quad(x,y,10,10,5.6,BP,'#5D7FA8',.6)+contour(x,y,56,56);})+r(12,10,5.6,5.6,R)
    +r(20,146,11,11,R)+T(40,156,'1 petit carreau = 1 millier = 1 000',12,R,'start')
    +r(20,166,11,11,BP,S)+T(40,176,'1 plaque = 100 carreaux = 100 000',12,B,'start')
    +T(170,202,'10 plaques = 1 000 milliers = 1 000 000',13.5,V),
    'Dix plaques de cent carreaux. Un carreau vaut 1 000, une plaque vaut 100 000, les dix plaques valent 1 million');
  const dr240=im(112,droite(28,308,66,10,{0:'200 000',10:'300 000'},{b:16})+suite(4,i=>fleche(28+28*i,59,28+28*(i+1),59,B,-7,1.5)+T(42+28*i,40,i+1,12,B))
    +T(84,20,'4 sauts de 10 000',12.5,B)+C(140,66,4.5,R,'')+T(140,88,'240 000',13,R)+T(238,40,'100 000 ÷ 10 = 10 000',11.5,G)+T(238,54,'pour un intervalle',11,G),
    'Demi-droite graduée de 200 000 à 300 000 : après quatre sauts de 10 000, on arrive à 240 000');

  // ── 2. Multiples et diviseurs ──
  const vingt4=im(138,
    suite(4,j=>suite(6,i=>C(48+i*22,44+j*22,8,J,B1)))+T(103,20,'6 sur une ligne',12,B)+accol(40,166,34,-1,B)+T(17,74,'4',14,OT)+T(17,88,'lignes',10.5,OT)
    +T(256,38,'24 = 6 × 4',16)+T(256,64,'24 est un multiple',12,R)+T(256,79,'de 6 et de 4.',12,R)+T(256,102,'6 et 4 sont des',12,V)+T(256,117,'diviseurs de 24.',12,V),
    '24 jetons rangés en 4 lignes de 6 : 24 est un multiple de 6 et de 4, 6 et 4 sont des diviseurs de 24');
  const rc=(x,y,l,h,s,f)=>quad(x,y,l,h,s,f,'#4A4036',.8)+contour(x,y,l*s,h*s);
  const div30=im(236,
    rc(20,12,30,1,10,BP)+T(170,38,'1 × 30',14)+rc(20,50,15,2,10,OP)+T(206,65,'2 × 15',14)
    +rc(20,82,10,3,10,VP)+T(156,102,'3 × 10',14)+rc(20,124,7,4,10,GR)+r(90,124,10,20,GR,B1)+L(90,134,100,134,'#4A4036',.8)+T(112,142,'✗ 4 lignes : le rectangle',11.5,R,'start')+T(112,157,'n’est pas complet',11.5,R,'start')
    +rc(20,176,6,5,10,J)+T(116,205,'5 × 6',14)
    +T(244,186,'Diviseurs de 30 :',12,V)+T(244,204,'1, 2, 3, 5,',14,V)+T(244,222,'6, 10, 15 et 30',14,V),
    'Trente carreaux rangés en rectangles de 1 sur 30, 2 sur 15, 3 sur 10 et 5 sur 6. Avec 4 lignes, il manque des carreaux');
  const eclat=(x,y,c)=>suite(8,i=>{const a=P(x,y,8,i*45),b=P(x,y,12,i*45);return L(a[0],a[1],b[0],b[1],c,2);})+C(x,y,6.5,c);
  const fx=s=>26+s*12;
  const phares=im(194,
    [0,12,24].map(s=>r(fx(s)-15,24,30,140,'#FFF0B8','rx="8"')).join('')
    +[[4,64,O,OT],[6,134,'#5B9BD5',B]].map(([k,y,c,d])=>L(14,y,330,y,N,2)+suite(24/k+1,i=>eclat(fx(i*k),y,c)+T(fx(i*k),y+26,i*k,12.5,d))+T(98,y-19,'toutes les '+k+' s',12,d)).join('')
    +T(fx(0),18,'ensemble',11.5,R)+T(fx(12),18,'ensemble',11.5,R)+T(fx(24)-4,18,'ensemble',11.5,R)+T(170,184,'12 est le premier multiple commun (après 0).',12,R),
    'Un phare s’allume toutes les 4 secondes, l’autre toutes les 6 secondes. Ils s’allument ensemble à 0, 12 et 24 secondes');

  // ── 3. Sens des fractions ──
  const quatre=im(222,
    [[6,6],[174,6],[6,114],[174,114]].map(([x,y])=>cadre(x,y,160,102)).join('')
    +T(86,23,'une partie d’un tout',11.5,B)+disque(86,64,33,4,3,'#E9A65A')
    +T(254,23,'une mesure',11.5,B)+bloc(194,34,120,20,'#fff','1 unité',11)+barre(194,64,90,20,3,3,OP)+r(284,64,30,20,'none',`stroke="${G}" stroke-width="1.2" ${TIR}`)+T(239,102,'3/4 de l’unité',11.5)
    +T(86,131,'un point',11.5,B)+droite(24,136,180,4,{0:'0',4:'1'},{b:14,z:13})+C(108,180,5,R,'')+fr(108,156,'3','4',13,R)
    +T(254,131,'un opérateur',11.5,B)+T(254,149,'les 3/4 de 100 m',11.5)+barre(194,158,120,20,4,3,VP)+[0,1,2].map(i=>T(209+i*30,172,'25',11)).join('')+accol(194,284,181,1,V)+T(239,207,'75 m',13,V),
    'Trois quarts vu de quatre façons : une tarte, une bande, un point entre 0 et 1, et 75 m sur 100 m');
  const dix7=im(146,
    suite(4,k=>barre(10+k*82,18,74,34,5,k<3?5:2,k<3?BP:OP)+T(47+k*82,70,k<3?'5/5 = 1':'2/5',13,k<3?B:OT))
    +calc(112,[[46,['17','5']],[80,'='],[116,['15','5'],B],[148,'+'],[176,['2','5'],OT],[208,'='],[234,'3',B],[256,'+'],[282,['2','5'],OT]],18),
    'Dix-sept cinquièmes : trois unités entières de cinq cinquièmes, et deux cinquièmes');
  const egales=im(196,
    [[2,1],[4,2],[8,4],[10,5]].map(([n,k],i)=>barre(20,12+i*44,240,28,n,k,[BP,OP,VP,J][i])+fr(300,26+i*44,k,n,16)).join('')
    +L(140,4,140,180,R,2.5,'stroke-dasharray="6 4"')+T(140,192,'la moitié',12,R),
    'Quatre barres de même longueur : un demi, deux quarts, quatre huitièmes et cinq dixièmes s’arrêtent au même endroit');

  // ── 4. Calcul de fractions ──
  const cinq6=im(188,
    barre(16,14,246,30,3,2,OP)+fr(302,29,'2','3',18)+fleche(139,47,139,69,B,0,2)+T(152,62,'je coupe chaque part en 2',11.5,B,'start')
    +barre(16,72,246,30,6,4,OP)+fr(302,87,'4','6',18)+barre(16,126,246,30,6,5,BP)+fr(302,141,'5','6',18)
    +L(180,106,180,162,R,2,TIR)+T(200,176,'1 part de plus',12,R),
    'Deux tiers devient quatre sixièmes. Cinq sixièmes a une part de plus');
  const moins=im(214,
    barre(10,12,150,26,2,1,RP)+T(170,31,'=',18)+barre(180,12,150,26,8,4,RP)+fr(85,60,'1','2',15)+fr(255,60,'4','8',15)+sep(84)
    +barre(10,98,150,32,8,8,BP)+barre(180,98,150,32,8,5,BP)+[1,2,3,4].map(i=>{const x=180+i*18.75;return r(x,98,18.75,32,RP,S)+L(x+3,102,n2(x+15.75),126,R,2.5)+L(n2(x+15.75),102,x+3,126,R,2.5);}).join('')
    +T(236,145,'j’enlève 4 huitièmes',11.5,R)+T(85,145,'8 huitièmes = 1',11.5,B)
    +calc(180,[[70,['13','8']],[106,'−'],[138,['4','8'],R],[172,'='],[204,['9','8'],V]],20),
    'Treize huitièmes moins quatre huitièmes : il reste neuf huitièmes');
  const reservoir=im(224,
    suite(8,i=>r(28,12+i*25,92,25,i<2?OP:i<5?J:'#8FBFE8',i<5?`stroke="#8C8270" stroke-width="1" ${TIR}`:`stroke="#4A7DB5" stroke-width="1"`))
    +p('M24 8V212H124V8','none','stroke="#4A4036" stroke-width="4"')+suite(8,i=>T(74,29+i*25,'1/8',11.5))
    +[[13,61,OT],[63,136,'#806000'],[138,211,B]].map(([a,b,c])=>`<path d="M130 ${a}h6V${b}h-6M136 ${(a+b)/2}h5" fill="none" stroke="${c}" stroke-width="1.8"/>`).join('')
    +T(148,33,'matin : 1/4',13,OT,'start')+T(148,49,'= 2/8',13,OT,'start')+T(148,104,'après-midi : 3/8',13,'#806000','start')
    +T(148,154,'il reste 3/8',14,B,'start')+T(148,174,'une part : 60 ÷ 8 = 7,5 L',12,N,'start')+T(148,193,'3 × 7,5 = 22,5 L',13.5,B,'start'),
    'Réservoir de 60 L partagé en 8 parts : 2 parts utilisées le matin, 3 l’après-midi, il reste 3 parts, soit 22,5 L');

  // ── 5. Écriture décimale ──
  const zoom10=im(234,
    [[24,'1 unité'],[90,'1 dixième'],[156,'1 centième']].map(([y,s],i)=>(i<2?p(`M20 ${y+28}H50L320 ${y+66}H20Z`,BP,'opacity=".75"'):'')+barre(20,y,300,28,10,1,i===2?R:J)+T(i?206:170,i?y-8:17,i?s+', agrandi':s,12.5,i?B:N)).join('')
    +fleche(35,206,35,187,R,0,2)+T(52,206,'1 millième',13,R,'start')+T(170,226,'1 = 10/10 = 100/100 = 1 000/1 000',12.5),
    'Une unité coupée en dix dixièmes, un dixième coupé en dix centièmes, un centième coupé en dix millièmes');
  const valeurs=im(146,
    r(8,8,118,42,BP,'rx="8"')+r(140,8,192,42,OP,'rx="8"')+T(133,42,',',28,R)
    +[[36,'2','dizaines','20'],[98,'4','unités','4'],[172,'6','dixièmes','0,6',['6','10']],[236,'3','centièmes','0,03',['3','100']],[300,'5','millièmes','0,005',['5','1 000']]].map(([x,c,s,v,f],i)=>T(x,39,c,26)+T(x,64,s,11,i<2?B:OT)+fleche(x,70,x,84,G,0,1.8)+(f?fr(x,102,f[0],f[1],13)+T(x,138,'= '+v,13,OT):T(x,108,v,18,B))).join(''),
    'Dans 24,635 : le 2 vaut 20, le 4 vaut 4, le 6 vaut 6 dixièmes, le 3 vaut 3 centièmes, le 5 vaut 5 millièmes');
  const zeros=im(158,
    [[12,'0,5'],[125,'0,50'],[238,'0,05']].map(([x,s],i)=>(i===0?suite(10,j=>r(x+j*9,30,9,90,j<5?J:'#fff',B1)):quad(x,30,10,10,9,'#fff')+(i===1?quad(x,30,5,10,9,J):quad(x,30,1,5,9,J)))+contour(x,30,90,90)+T(x+45,21,s,17,i<2?V:R)+T(x+45,136,['5 dixièmes','50 centièmes','5 centièmes'][i],12)).join('')
    +T(113.5,82,'=',20,V)+T(226.5,82,'≠',20,R)+T(113,153,'même partie coloriée',11,V)+T(283,153,'bien plus petit',11,R),
    'Trois carrés : 5 bandes sur 10, 50 carreaux sur 100 (la même partie), et seulement 5 carreaux sur 100');

  // ── 6. Comparer des décimaux ──
  const rangs=im(166,
    [[72,'unités'],[146,'dixièmes'],[214,'centièmes'],[284,'millièmes']].map(([x,s],i)=>r(x-31,26,62,76,i===2?J:i>2?GR:'#fff','rx="6" stroke="#C9CCD6"')+T(x,18,s,11.5,i>2?G:N)+T(x,56,'5470'[i],24,i>2?G:N)+T(x,92,'5463'[i],24,i>2?G:N)).join('')
    +T(109,58,',',24,R)+T(109,94,',',24,R)+T(72,122,'pareil',12,V)+T(146,122,'pareil',12,V)+T(214,122,'7 &gt; 6',15,R)+T(284,115,'je ne regarde',10.5,G)+T(284,128,'plus',10.5,G)
    +T(170,154,'5,47 &gt; 5,463',17,R),
    'Comparaison de 5,470 et 5,463 rang par rang : les unités et les dixièmes sont pareils, 7 centièmes est plus grand que 6 centièmes');
  const loupes=im(252,
    p('M54 50H82L310 110H30Z',BP,'opacity=".75"')+p('M86 128H114L310 188H30Z',OP,'opacity=".75"')
    +droite(26,306,42,10,{0:'4',10:'5'},{z:14,b:16})+T(54,26,'4,1',12)+T(82,26,'4,2',12)+T(214,24,'dixièmes',12,B)
    +droite(30,310,120,10,{0:'4,1',10:'4,2'},{z:13,b:16})+T(86,106,'4,12',11.5)+T(114,106,'4,13',11.5)+T(228,106,'centièmes',12,B)
    +droite(30,310,198,10,{0:'4,12',10:'4,13'},{z:13,b:16})+point(170,198,'4,125',R,20)+T(260,182,'millièmes',12,B)
    +T(170,242,'4,12 &lt; 4,125 &lt; 4,13',14,R),
    'On agrandit entre 4 et 5, puis entre 4,1 et 4,2, puis entre 4,12 et 4,13 : 4,125 est juste au milieu');
  const arrondi=im(198,
    T(170,16,'chiffre des dixièmes',12)+suite(10,i=>bloc(20+i*30,24,30,30,i<5?BP:OP,i,16))
    +fleche(164,68,24,68,B)+T(94,86,'je garde la partie entière',11.5,B)+fleche(176,68,316,68,O)+T(246,86,'j’ajoute 1',11.5,OT)+sep(98)
    +droite(30,300,152,10,{0:'7',10:'8'},{z:15})+L(165,140,165,164,G,2,TIR)+T(165,178,'milieu',10.5,G)+C(192,152,5,R,'')+T(192,138,'7,6',14,R)+fleche(199,146,296,146,R,-7,2)+T(262,120,'le plus proche : 8',12,R)+T(64,120,'7,6 ≈ 8',16,R),
    'De 0 à 4 dixièmes on garde la partie entière, de 5 à 9 dixièmes on ajoute 1. Le nombre 7,6 est plus proche de 8 que de 7');

  // ── 7. Calcul mental ──
  const un=(x,y,c)=>r(x,y,36,36,c,S),dxm=(x,y,n,c)=>suite(n,i=>r(n2(x+i*6.6),y,3.6,36,c,'stroke="#4A4036" stroke-width=".8"'));
  const treize=im(196,
    [[12,3,6,'3,6',BP,B],[60,2,7,'2,7',OP,OT]].map(([y,a,b,s,c,d])=>T(32,y+25,s,18,d)+suite(a,i=>un(70+i*41,y,c))+dxm(210,y,b,c)+T(298,y+23,b+' dixièmes',11.5,d)).join('')
    +T(14,62,'+',18)+sep(104)+T(170,120,'6 + 7 = 13 dixièmes, et 10 dixièmes font 1 unité',11.5,R)
    +T(36,155,'= 6,3',18,V)+suite(5,i=>un(70+i*38,131,i<3?BP:OP))+r(260,131,36,36,J,S)+suite(9,i=>L(n2(263.6+i*3.6),131,n2(263.6+i*3.6),167,'#4A4036',.8))+dxm(304,131,3,J)
    +T(163,186,'5 unités',11.5)+T(278,186,'1 unité',11.5,R)+T(322,186,'+ 3 d',11),
    '3,6 plus 2,7 : 5 unités et 13 dixièmes. Dix dixièmes forment une unité, il reste 3 dixièmes, donc 6,3');
  const glisse=im(222,
    ['centaines','dizaines','unités','dixièmes','centièmes','millièmes'].map((s,i)=>T(100+i*43,i%2?13:27,s,10.5,i<3?B:OT)).join('')
    +[['× 100','470...'],['× 10','.47...'],['4,7','..47..'],['÷ 10','..047.'],['÷ 100','..0047']].map(([s,q],j)=>{const y=34+j*34;return T(40,y+21,s,14,j===2?R:N)+[...q].map((c,i)=>r(n2(78.5+i*43),y,43,30,c==='4'||c==='7'?J:'#fff',S)+(c==='.'?'':T(100+i*43,y+22,c,19,c==='0'?G:N))).join('')+(j>1?C(207.5,y+17,9,'#fff',`stroke="${R}" stroke-width="1.5"`)+T(207.5,y+21,',',26,R):'');}).join('')
    +T(170,217,'La virgule ne bouge pas : les chiffres changent de rang.',11,R),
    'Tableau : 4,7 multiplié par 100 donne 470, par 10 donne 47 ; divisé par 10 donne 0,47, par 100 donne 0,047');
  const distrib=im(226,
    rc(14,24,17,6,11,BP)+T(107.5,17,'17',13,B)+T(224,62,'+',20)+rc(248,24,3,6,11,OP)+T(264.5,17,'3',13,OT)+T(310,62,'6 lignes',11.5)
    +T(107,106,'6 × 17',13,B)+T(264,106,'6 × 3',13,OT)+fleche(156,112,156,128,R)+T(170,124,'je rapproche',11.5,R,'start')
    +rc(40,134,17,6,11,BP)+rc(227,134,3,6,11,OP)+T(299,172,'6 lignes',11.5)
    +T(170,219,'6 × (17 + 3) = 6 × 20 = 120',14.5,V),
    'Un rectangle de 6 lignes de 17 carreaux et un de 6 lignes de 3 carreaux, rapprochés, font 6 lignes de 20 carreaux : 120');

  // ── 8. Opérations ──
  const col=[34,60,86,112,138],li=(s,i,y,c=N)=>[...s].map((q,j)=>T(col[i+j],y,q,20,c)).join('');
  const divDec=im(200,
    L(162,12,162,188,N,2.5)+L(162,40,310,40,N,2.5)+li('527',0,32)+T(184,32,'4',20)+T(184,64,'1',20,V)+T(206,64,'3',20,V)+T(228,64,'1',20,V)+T(242,64,',',22,R)+T(256,64,'7',20,V)+T(278,64,'5',20,V)
    +li('12',0,62)+li('07',1,92)+li('3',2,122)+li('0',3,122,R)+li('2',3,152)+li('0',4,152,R)+li('0',4,182)
    +L(60,38,60,45,G,1.5,TIR)+L(86,38,86,74,G,1.5,TIR)
    +num(1,182,92)+T(198,96,'il reste 3 unités',11.5,N,'start')+num(2,182,120)+T(198,124,'30 dixièmes',11.5,N,'start')+num(3,182,148)+T(198,152,'20 centièmes',11.5,N,'start')+T(178,184,'527 ÷ 4 = 131,75',14,V,'start'),
    'Division posée de 527 par 4 : après les unités, on écrit la virgule au quotient et on continue, 131,75');
  const centi=im(174,
    bloc(14,26,104,38,BP,'4,37',18)+bloc(206,26,120,38,BP,'437 centièmes',13.5)+bloc(14,108,104,38,VP,'26,22',18,V)+bloc(206,108,120,38,VP,'2 622 centièmes',13)
    +fleche(122,45,202,45,B)+T(162,24,'sans',11,B)+T(162,37,'virgule',11,B)+fleche(266,68,266,104,R)+T(288,91,'× 6',15,R)+fleche(202,127,122,127,V)+T(162,106,'je replace',11,V)+T(162,119,'la virgule',11,V)
    +fleche(66,68,66,104,G,0,2,TIR)+T(40,91,'× 6',15,G)+T(170,166,'Contrôle : 4 × 6 = 24, 26,22 est possible.',11.5,G),
    '4,37 devient 437 centièmes, multiplié par 6 donne 2 622 centièmes, soit 26,22');
  const poupees=im(204,
    r(104,12,202,38,BP,`rx="9" ${S}`)+r(182,17,112,28,J,`rx="7" ${S}`)
    +[[40,'20'],[76,'−'],[113,'(',B],[132,'3'],[160,'×'],[190,'(',R],[209,'2'],[238,'+'],[267,'4'],[286,')',R],[300,')',B]].map(([x,s,c=N])=>T(x,38,s,20,c)).join('')
    +fleche(238,49,238,70,R)+T(252,65,'2 + 4',11.5,R,'start')
    +r(104,72,154,34,BP,`rx="9" ${S}`)+[[40,'20'],[76,'−'],[113,'(',B],[132,'3'],[160,'×'],[238,'6',R],[251,')',B]].map(([x,s,c=N])=>T(x,96,s,20,c)).join('')
    +fleche(178,108,178,128,B)+T(192,123,'3 × 6',11.5,B,'start')+[[40,'20'],[76,'−'],[178,'18',B]].map(([x,s,c=N])=>T(x,149,s,20,c)).join('')
    +fleche(108,154,108,172,V)+T(122,168,'20 − 18',11.5,V,'start')+T(108,195,'2',23,V)+num(1,322,60)+num(2,322,118)+num(3,322,163),
    '20 moins, entre parenthèses, 3 fois la somme 2 plus 4 : on calcule 6, puis 18, puis 2');

  // ── 9. Problèmes ──
  const modeles=im(228,
    [[6,6],[174,6],[6,116],[174,116]].map(([x,y],k)=>{const q=k===0||k===2,w=144,a=x+8,eg=k>1;
      return cadre(x,y,160,104)+T(x+80,y+18,['parties différentes','parties différentes','parties égales','parties égales'][k],11.5,G)
        +bloc(a,y+26,w,24,q?RP:J,q?'le tout : ?':'le tout',12.5,q?R:N)
        +(eg?suite(4,i=>bloc(a+i*36,y+50,36,24,q?BP:RP,q?'part':'?',q?11:13,q?N:R)):bloc(a,y+50,84,24,BP,'partie',12)+bloc(a+84,y+50,60,24,k===0?OP:RP,k===0?'partie':'?',k===0?12:14,k===0?N:R))
        +T(x+80,y+94,['+ addition','− soustraction','× multiplication','÷ division'][k],14,V);}).join(''),
    'Quatre schémas en barres : tout inconnu avec des parties différentes, addition ; partie inconnue, soustraction ; tout inconnu avec des parties égales, multiplication ; part inconnue, division');
  const douze=(x,y,c)=>r(x,y,50,36,c,S)+suite(12,i=>C(x+7+(i%6)*7.2,y+13+Math.floor(i/6)*11,2.9,N,''));
  const billes=im(174,
    T(10,38,'petit sac',12,N,'start')+douze(76,16,OP)+T(150,38,'12 billes',13,OT,'start')
    +T(10,86,'grand sac',12,N,'start')+suite(4,i=>douze(76+i*50,64,BP))+T(280,86,'48 billes',12.5,B,'start')
    +T(170,124,'5 parts égales = 60 billes',13)+T(170,144,'une part : 60 ÷ 5 = 12',14,R)+T(170,164,'4 parts : 4 × 12 = 48',14,B),
    'Le petit sac est une part de 12 billes, le grand sac est quatre parts de 12 billes, en tout 60 billes');
  const filets=im(184,
    bloc(20,14,300,26,J,'le club paie 115 €',13)+r(20,40,182.6,30,BP,S)+suite(4,i=>bloc(n2(20+i*45.65),40,45.65,30,BP,'17,50',11.5))+suite(3,i=>bloc(n2(202.6+i*39.13),40,39.13,30,OP,'?',14,R))
    +accol(20,202,74,1,B)+accol(204,320,74,1,OT)+T(111,99,'4 ballons',12.5,B)+T(262,99,'3 filets',12.5,OT)
    +num(1,24,122)+T(42,126,'4 × 17,50 = 70 €',13,B,'start')+num(2,24,146)+T(42,150,'115 − 70 = 45 €',13,OT,'start')+num(3,24,170)+T(42,174,'45 ÷ 3 = 15 €',13,R,'start')
    +T(190,126,'les ballons',11.5,G,'start')+T(190,150,'les 3 filets',11.5,G,'start')+T(190,174,'un filet',11.5,G,'start'),
    'Barre de 115 euros : 4 ballons à 17,50 euros et 3 filets au même prix inconnu');

  // ── 10. Dénombrement ──
  const arbreMenu=(()=>{const y0=40,d=20;let s=T(78,18,'2 entrées',12,B)+T(168,18,'3 plats',12,OT)+T(252,18,'2 desserts',12,V)+T(312,18,'menus',12,R),n='';
    for(let e=0;e<2;e++){const ye=y0+(e*6+2.5)*d;s+=L(20,y0+5.5*d,64,ye,G,2);n+=emoji(78,ye+7,['🥗','🍲'][e],22);
      for(let q=0;q<3;q++){const yq=y0+(e*6+q*2+.5)*d;s+=L(94,ye,154,yq,G,2);n+=emoji(168,yq+7,['🍝','🐟','🍕'][q],22);
        for(let f=0;f<2;f++){const k=e*6+q*2+f,yf=y0+k*d;s+=L(183,yq,240,yf,G,1.6);n+=emoji(252,yf+5,['🍎','🍰'][f],15)+T(312,yf+5,k+1,13,R);}}}
    return im(302,s+n+C(20,y0+5.5*d,5,N,'')+T(170,290,'2 × 3 × 2 = 12 menus',14.5,R),'Arbre : 2 entrées, puis 3 plats pour chaque entrée, puis 2 desserts pour chaque plat, ce qui fait 12 menus');})();
  const matchs=(()=>{const e={A:[44,40],B:[164,40],C:[164,150],D:[44,150]};
    const l=[['A','B',B,'',1,104,40],['A','C',B,'',2,76,69],['A','D',B,'',3,44,95],['B','C',OT,'stroke-dasharray="7 4"',4,164,95],['B','D',OT,'stroke-dasharray="7 4"',5,132,69],['C','D',V,'stroke-dasharray="2 4"',6,104,150]];
    return im(184,l.map(([a,b,c,o])=>L(...e[a],...e[b],c,4,o)).join('')+l.map(([,,c,,n,x,y])=>C(x,y,9.5,'#fff',`stroke="${c}" stroke-width="2"`)+T(x,y+4.5,n,12.5,c)).join('')
      +Object.entries(e).map(([k,[x,y]])=>C(x,y,17,J)+T(x,y+6,k,17)).join('')
      +T(266,34,'A joue contre B, C, D',11.5,B)+T(266,50,'3 matchs',13,B)+T(266,76,'B joue contre C, D',11.5,OT)+T(266,92,'2 matchs',13,OT)+T(266,118,'C joue contre D',11.5,V)+T(266,134,'1 match',13,V)+T(266,164,'3 + 2 + 1 = 6',15,R),
      'Quatre équipes reliées deux à deux par six traits numérotés : 6 matchs');})();
  const enclos=im(128,
    T(170,17,'Toujours 20 m de grillage',13,B)
    +[[9,1],[8,2],[7,3],[6,4],[5,5]].reduce((a,[l,h])=>{const w=l*8,bon=l===5;a.s+=quad(a.x,78-h*8,l,h,8,bon?J:VP,'#6E9A6E',.7)+contour(a.x,78-h*8,w,h*8,'#7A5230',2.4)+T(a.x+w/2,95,l+' × '+h,11.5)+T(a.x+w/2,114,l*h+' m²',bon?15:13,bon?R:V);a.x+=w+10;return a;},{s:'',x:10}).s,
    'Cinq enclos qui ont le même tour de 20 m : 9 m², 16 m², 21 m², 24 m² et 25 m² pour le carré de 5 m');

  // ── 11. Algorithmes ──
  const villages=(()=>{const v={A:[34,70],B:[182,34],C:[112,122],D:[304,70]},rt=[['A','B',4],['A','C',2,1],['C','B',1,1],['B','D',5,1],['C','D',8]];
    return im(270,rt.map(([a,b,k,o])=>L(...v[a],...v[b],o?R:'#B9BECB',o?7:4)).join('')
      +rt.map(([a,b,k,o])=>{const x=(v[a][0]+v[b][0])/2,y=(v[a][1]+v[b][1])/2;return etiq(x,y+3,k+' km',38,'#fff',o?R:N);}).join('')
      +Object.entries(v).map(([k,[x,y]])=>C(x,y,15,J)+T(x,y+5.5,k,15)).join('')
      +[['A, B, D',9],['A, C, D',10],['A, C, B, D',8],['A, B, C, D',13]].map(([s,k],i)=>{const y=150+i*28,b=k===8;return T(12,y+15,s,12.5,b?R:N,'start')+quad(88,y,k,1,15,b?RP:'#fff','#4A4036',1)+r(88,y+15,k*15,5,b?R:'#B9BECB')+T(92+k*15,y+15,k+' km',13,b?R:N,'start');}).join(''),
      'Plan de quatre villages reliés par des routes. Le chemin A, C, B, D mesure 8 km : c’est le plus court');})();
  const cache=im(218,
    [[1,15,8,'« Plus grand » : 9 à 15'],[9,15,12,'« Plus petit » : 9 à 11'],[9,11,10,'« Plus grand » : il reste 11'],[11,11,11,'« Gagné ! »']].map(([a,b,m,s],j)=>{const y=12+j*51;
      return T(12,y+4,(j+1)+'. Je propose '+m+'.',12.5,R,'start')+T(328,y+4,s,12,B,'end')
        +suite(15,i=>{const n=i+1,o=n>=a&&n<=b;return r(12.5+i*21,y+11,21,24,n===m?J:o?'#fff':'#C9CCD6',B1)+(n===m?contour(13.5+i*21,y+12,19,22,R,2.5):'')+T(23+i*21,y+27.5,n,11.5,o?N:'#6E7386')+(o?'':L(14+i*21,y+33,32+i*21,y+13,'#8D93A6',1));});}).join(''),
    'Jeu du nombre caché de 1 à 15 : en proposant 8, 12, 10 puis 11, on barre à chaque fois une grande partie des nombres');
  const riviere=im(262,
    r(96,24,148,232,'#BFE0F2')+r(4,24,92,232,'#DCECC8')+r(244,24,92,232,'#DCECC8')+T(50,16,'rive de départ',11)+T(170,16,'barque',11,B)+T(290,16,'arrivée',11)
    +[['🐺🥬','🐐','',1],['🐺🥬','','🐐',-1],['🥬','🐺','🐐',1],['🥬','🐐','🐺',-1],['🐐','🥬','🐺',1],['🐐','','🐺🥬',-1],['','🐐','🐺🥬',1]].map(([g,b,d,s],i)=>{const y=42+i*33,el=[...g],er=[...d];
      return (i?L(4,y-17,336,y-17,'#fff',1.5):'')+T(14,y+5,i+1,13,R)+el.map((e,k)=>emoji(42+k*28,y+7,e,20)).join('')+er.map((e,k)=>emoji(276+k*28,y+7,e,20)).join('')
        +p(`M138 ${y+5}H202L194 ${y+13}H146Z`,'#9A6B3F',S)+emoji(b?158:170,y+5,'👩',17)+(b?emoji(183,y+5,b,17):'')+(s>0?fleche(207,y+3,238,y+3,R):fleche(133,y+3,102,y+3,R));}).join(''),
    'Les sept traversées : à chaque ligne, qui reste sur la rive de départ, qui est dans la barque et qui est déjà arrivé. Le loup et la chèvre, ou la chèvre et le chou, ne sont jamais seuls ensemble');

  // ── 12. Algèbre ──
  const styl=(x,y,c=B)=>r(x,y+8,7,24,c,S)+p(`M${x} ${y+32}h7l-3.5 8Z`,'#F3D9B8',S)+r(x,y+3,7,6,N);
  const ciseaux=im(214,
    [[8,3,'20 €'],[62,5,'24 €']].map(([y,n,s])=>cadre(8,y,324,48)+emoji(36,y+34,'✂️',27)+emoji(76,y+34,'✂️',27)+suite(n,i=>styl(112+i*22,y+4,i<3?B:O))+T(246,y+31,'=',18)+T(292,y+31,s,19)).join('')
    +r(172,60,42,52,'none',`rx="6" stroke="${R}" stroke-width="2.5" ${TIR}`)
    +T(14,134,'2 stylos de plus, 4 € de plus :',12.5,R,'start')+T(206,134,'un stylo = 2 €',13,R,'start')
    +T(14,160,'3 stylos = 6 €',12.5,B,'start')+T(14,184,'2 paires de ciseaux = 20 − 6 = 14 €',12.5,N,'start')+T(14,207,'une paire de ciseaux = 7 €',13.5,V,'start'),
    'Deux paires de ciseaux et 3 stylos coûtent 20 euros ; avec 2 stylos de plus, 24 euros');
  const al=(x1,y1,x2,y2,c)=>L(x1,y1,x2,y2,c,4,'stroke-linecap="round"')+C(x2,y2,3.2,N,'');
  const c3=(x,y,c)=>al(x+4,y,x+30,y,c)+al(x+34,y+4,x+34,y+30,c)+al(x+30,y+34,x+4,y+34,c);
  const allum=(x,y,n)=>al(x,y+30,x,y+4,R)+suite(n,i=>c3(x+i*34,y,i%2?O:B));
  const allumettes=im(144,
    allum(24,16,1)+allum(104,16,2)+allum(218,16,3)
    +[[41,'1 + 3','4'],[138,'1 + 3 + 3','7'],[269,'1 + 3 + 3 + 3','10']].map(([x,a,b])=>T(x,74,a,13)+T(x,95,'= '+b,15,R)).join('')
    +T(170,132,'20 carrés : 1 + (3 × 20) = 61 allumettes',14,V),
    'Un carré utilise 4 allumettes, deux carrés 7, trois carrés 10 : une première allumette, puis 3 par carré');
  const machine=im(182,[[34,'8',J],[125,'10','#fff'],[216,'40','#fff'],[307,'37',VP]].map(([x,s,c])=>r(x-24,70,48,38,c,`rx="8" ${S}`)+T(x,96,s,20)).join('')
    +[[34,'+ 2','− 2'],[125,'× 4','÷ 4'],[216,'− 3','+ 3']].map(([x,a,b])=>fleche(x+8,66,x+83,66,B,-9,2.4)+T(x+45.5,42,a,16,B)+fleche(x+83,112,x+8,112,R,-9,2.4)+T(x+45.5,147,b,16,R)).join('')
    +T(10,16,'J’exécute le programme →',11,B,'start')+T(330,172,'← Je remonte',11,R,'end'),
    'Le programme ajoute 2, multiplie par 4, retire 3 : 8 donne 37. Pour remonter de 37 à 8, on ajoute 3, on divise par 4, on retire 2');

  // ── 13. Aires ──
  const dm2=im(206,
    quad(16,34,10,10,16,VP,'#4F8A45',1)+quad(16,34,10,1,16,J,'#4A4036',1)+r(16,34,16,16,R,S)+contour(16,34,160,160,N,2.5)+accol(16,176,28,-1)+T(96,13,'1 dm = 10 cm',12.5)
    +r(196,44,16,16,R,S)+T(222,57,'1 cm²',14,R,'start')+r(196,76,16,16,J,S)+T(222,89,'1 ligne : 10 cm²',12.5,N,'start')+T(196,122,'10 lignes de 10 :',12.5,N,'start')+T(196,142,'10 × 10 = 100',14,N,'start')+T(196,174,'1 dm² = 100 cm²',15,V,'start'),
    'Un carré de 1 dm de côté contient 10 lignes de 10 carrés de 1 cm², soit 100 cm²');
  const bassin=im(214,
    quad(14,28,12,9,12,VP,'#8DB98F',.8)+quad(98,64,3,3,12,'#8FBFE8','#4A7DB5',.8)+contour(98,64,36,36,B,2)+contour(14,28,144,108)+T(86,21,'12 m',12.5)+T(176,86,'9 m',12.5)+T(116,86,'bassin',10.5)
    +T(86,156,'12 × 9 = 108 m²',12)+T(86,173,'bassin : 3 × 3 = 9 m²',12,B)+T(86,196,'108 − 9 = 99 m²',14,R)
    +L(198,14,198,204,'#C9CCD6',1.5)+quad(212,46,6,4,18,'#fff','#C9CCD6',1)+p('M212 46V118H320Z',OP,S)+r(212,46,108,72,'none',`stroke="${N}" stroke-width="1.8" ${TIR}`)+T(266,38,'6 cm',12.5)+T(232,92,'4 cm',12.5)
    +carre(212,118,1,-1,10)+T(268,156,'rectangle : 24 cm²',12)+T(268,173,'je prends la moitié',12,OT)+T(268,196,'24 ÷ 2 = 12 cm²',14,R),
    'À gauche, un terrain de 12 m sur 9 m avec un bassin de 3 m de côté. À droite, un triangle rectangle est la moitié d’un rectangle de 6 cm sur 4 cm');
  const memeP=im(188,
    quad(14,58,7,1,24,VP,'#4F8A45',1)+contour(14,58,168,24,R,4)+suite(7,i=>T(26+i*24,75,i+1,12))+quad(224,14,4,4,24,VP,'#4F8A45',1)+contour(224,14,96,96,R,4)+suite(16,i=>T(236+(i%4)*24,31+Math.floor(i/4)*24,i+1,12))
    +T(98,104,'7 cm sur 1 cm',12)+T(272,130,'4 cm sur 4 cm',12)
    +T(98,152,'tour : 16 cm',13,R)+T(272,152,'tour : 16 cm',13,R)+T(185,152,'=',18,R)+T(98,176,'aire : 7 cm²',14,V)+T(272,176,'aire : 16 cm²',14,V)+T(185,176,'≠',18,V),
    'Un rectangle de 7 cm sur 1 cm et un carré de 4 cm ont le même périmètre, 16 cm, mais des aires de 7 cm² et 16 cm²');

  // ── 14. Mesures et durées ──
  const H=(cx,cy,q,m)=>P(cx,cy,q,90-m*6); // m : position en minutes sur le cadran
  const horloge=im(196,
    C(98,98,74,'#fff','stroke="#4A4036" stroke-width="3"')+suite(60,i=>{const a=H(98,98,72,i),b=H(98,98,i%5?68:65,i);return L(...a,...b,N,i%5?.9:2.2);})+suite(12,i=>{const a=H(98,98,54,(i+1)*5);return T(a[0],n2(a[1]+5),i+1,14);})
    +suite(12,i=>{const a=H(98,98,86,(i+1)*5);return T(a[0],n2(a[1]+4),((i+1)*5)%60,10.5,G);})
    +L(98,98,...H(98,98,44,20.5),B,4,'stroke-linecap="round"')+L(98,98,...H(98,98,28,46.708),R,7,'stroke-linecap="round"')+L(...H(98,98,14,0),...H(98,98,45,30),V,2)+C(98,98,5,N,'')
    +T(206,40,'petite aiguille',12,R,'start')+T(206,56,'après le 9 : 9 h',12,N,'start')+T(206,82,'grande aiguille',12,B,'start')+T(206,98,'après le 4 : 20 min',12,N,'start')+T(206,124,'trotteuse',12,V,'start')+T(206,140,'sur le 6 : 30 s',12,N,'start')+T(264,178,'9 h 20 min 30 s',15),
    'Horloge : la petite aiguille est un peu après le 9, la grande juste après le 4, la trotteuse sur le 6');
  const secondes=im(132,
    suite(4,k=>{const x=46+k*83;return C(x,46,32,'#fff','stroke="#4A4036" stroke-width="2.5"')+(k<3?C(x,46,29,BP,''):sect(x,46,29,-30,90,OP,''))+suite(12,i=>{const a=H(x,46,31,i*5),b=H(x,46,26,i*5);return L(...a,...b,N,1.5);})+T(k<3?x:x+12,k<3?51:43,k<3?'60 s':'20 s',k<3?15:12)+(k<3?T(x,94,'1 min',13,B)+T(x+41.5,51,'+',16):'');})
    +T(295,94,'20 s',13,OT)+T(170,121,'200 s = (3 × 60) + 20 = 3 min 20 s',13.5,R),
    'Trois tours complets de 60 secondes et un tiers de tour, 20 secondes : 200 secondes font 3 minutes 20 secondes');
  const tx=m=>n2(30+(m-520)*1.8);
  const trajet=im(146,
    L(14,78,328,78,N,2.5)+[520,540,600,660,675].map(m=>L(tx(m),70,tx(m),86,N,2.5)).join('')
    +fleche(tx(520),68,tx(540),68,R,-8,2)+T(tx(530),44,'20 min',12,R)+fleche(tx(540),68,tx(660),68,B,-24,2.5)+T(tx(600),36,'2 h',15,B)+fleche(tx(660),68,tx(675),68,V,-7,2)+T(tx(668),44,'15 min',12,V)
    +L(tx(520),86,tx(520),102,N,1.5)+T(tx(520)+2,114,'8 h 40',12)+T(tx(540)+4,99,'9 h',12)+T(tx(600),99,'10 h',12,G)+T(tx(660)-4,99,'11 h',12)+L(tx(675),86,tx(675),102,N,1.5)+T(tx(675),114,'11 h 15',12)
    +T(170,137,'20 min + 2 h + 15 min = 2 h 35 min',14),
    'Ligne du temps de 8 h 40 à 11 h 15 : sauts de 20 min, 2 h et 15 min, total 2 h 35 min');

  // ── 15. Angles ──
  const cot=(x,y,q,a,c=N,e=3)=>L(x,y,...P(x,y,q,a),c,e,'stroke-linecap="round"');
  const croix=(x,y)=>L(x-4,y-4,x+4,y+4,R,2.2)+L(x+4,y-4,x-4,y+4,R,2.2);
  const nommer=(()=>{const A=[44,126],b=P(...A,104,8),c=P(...A,96,62);
    return im(160,sect(...A,40,8,62,J,'')+arc(...A,40,8,62,OT,2)+cot(...A,138,8,B)+cot(...A,124,62,B)+croix(...b)+croix(...c)+C(...A,4,N,'')
      +T(A[0]-16,A[1]+5,'A',16,R)+T(b[0]+3,b[1]+20,'B',16)+T(c[0]+17,c[1]+8,'C',16)+num(1,46,146)+num(2,158,98)+num(2,72,46)+num(3,98,98)
      +T(262,74,'B',34)+r(273.5,46,26,36,J,'rx="5"')+T(286.5,74,'A',34,R)+T(311,74,'C',34)+`<path d="M252 42L286 28L321 42" fill="none" stroke="${N}" stroke-width="2.5"/>`+T(286,100,'le sommet',12,R)+T(286,115,'est au milieu',12,R),
      'Angle BAC : le sommet est A, les côtés sont les demi-droites qui passent par B et par C');})();
  const somme=im(222,
    sect(20,76,50,0,50,BP)+cot(20,76,62,0)+cot(20,76,62,50)+T(50,64,'1',15,B)+T(98,60,'+',20)+sect(122,76,50,0,30,OP)+cot(122,76,62,0)+cot(122,76,62,30)+T(158,71,'2',15,OT)+T(202,60,'=',20)
    +sect(238,76,50,0,50,BP)+sect(238,76,50,50,80,OP)+cot(238,76,74,0,R)+cot(238,76,50,50,N,2)+cot(238,76,70,80,R)+T(268,64,'1',15,B)+T(254,42,'2',15,OT)+C(238,76,4,N,'')+T(232,92,'O',13)
    +T(120,98,'même sommet, côte à côte',11.5,G)+sep(108)
    +sect(34,196,54,0,30,OP)+cot(34,196,70,0)+cot(34,196,70,30)+T(74,190,'30°',12)+fleche(124,170,164,170,N)+T(144,160,'× 3',14,R)
    +sect(188,196,62,0,30,OP)+sect(188,196,62,30,60,BP)+sect(188,196,62,60,90,VP)+cot(188,196,76,0)+cot(188,196,76,90)+[15,45,75].map(a=>{const q=P(188,196,44,a);return T(q[0],n2(q[1]+4),'30°',11);}).join('')+carre(188,196,1,-1,10)
    +T(300,140,'3 × 30 = 90',12.5,R)+T(300,157,'angle droit',12.5,R),
    'Deux angles posés côte à côte avec le même sommet forment leur somme. Trois angles de 30 degrés forment un angle droit');
  const mesures=im(138,
    L(108,10,108,128,'#C9CCD6',1.5)+L(212,10,212,128,'#C9CCD6',1.5)
    +sect(22,86,62,0,45,BP)+sect(22,86,62,45,90,OP)+cot(22,86,70,0)+cot(22,86,70,90)+cot(22,86,74,45,R,2)+carre(22,86,1,-1,9)+T(64,77,'45°',12.5)+T(41,42,'45°',12.5)+T(54,110,'la moitié',11.5)+T(54,127,'90 ÷ 2 = 45°',12,R)
    +sect(126,86,62,0,35,BP)+sect(126,86,62,35,90,OP)+cot(126,86,70,0)+cot(126,86,70,90)+cot(126,86,74,35,N,2)+carre(126,86,1,-1,9)+T(168,78,'35°',12.5)+T(150,52,'?',17,R)+T(160,110,'ce qui manque',11.5)+T(160,127,'90 − 35 = 55°',12,R)
    +sect(268,86,46,0,90,BP)+sect(268,86,46,90,135,OP)+cot(268,86,58,0)+cot(268,86,62,90,N,2)+cot(268,86,60,135)+carre(268,86,1,-1,9)+T(291,66,'90°',12.5)+T(253,55,'45°',11)+T(276,110,'un angle obtus',11.5)+T(276,127,'90 + 45 = 135°',12,R),
    'La moitié d’un angle droit mesure 45 degrés ; un angle droit partagé en 35 et 55 degrés ; un angle droit et 45 degrés font 135 degrés');

  // ── 16. Figures planes ──
  const arcA=(s,a,b,q=13)=>{const g=t=>Math.atan2(-(t[1]-s[1]),t[0]-s[0])*180/Math.PI;let u=g(a),v=g(b);if(u>v)[u,v]=[v,u];if(v-u>180)[u,v]=[v,u+360];return arc(...s,q,u,v,R,2);};
  const triangles=(()=>{const iA=[254,14],iB=[226,92],iC=[282,92];const E=[90,210,330].map(a=>P(78,170,44,a));
    return im(238,
      poly([[30,20],[30,92],[134,92]],BP)+carre(30,92,1,-1,11)+T(84,112,'rectangle',13)
      +poly([iA,iB,iC],J)+marque(iA,iB)+marque(iA,iC)+arcA(iB,iA,iC)+arcA(iC,iA,iB)+T(254,112,'isocèle',13)
      +poly(E,VP)+[0,1,2].map(i=>marque(E[i],E[(i+1)%3],2)+arcA(E[i],E[(i+1)%3],E[(i+2)%3],11)).join('')+T(78,214,'équilatéral',13)
      +r(218,126,70,70,'#fff',`stroke="${G}" stroke-width="1.5" ${TIR}`)+poly([[218,126],[218,196],[288,196]],OP)+carre(218,196,1,-1,11)+marque([218,126],[218,196])+marque([218,196],[288,196])+T(254,214,'rectangle et isocèle',13)+T(254,230,'la moitié d’un carré',11.5,G),
      'Quatre triangles codés : rectangle, isocèle avec deux côtés et deux angles égaux, équilatéral, et rectangle isocèle qui est la moitié d’un carré');})();
  const quadris=im(224,
    poly([[54,22],[108,22],[140,84],[20,84]],BP)+L(54,22,108,22,R,4)+L(20,84,140,84,R,4)+T(82,104,'trapèze',13)
    +poly([[200,22],[262,22],[306,84],[200,84]],VP)+L(200,22,262,22,R,4)+L(200,84,306,84,R,4)+carre(200,84,1,-1,10)+carre(200,22,1,1,10)+T(253,104,'trapèze rectangle',13)
    +(()=>{const l=[[56,124],[92,158],[56,192],[20,158]];return poly(l,OP)+suite(4,i=>marque(l[i],l[(i+1)%4]));})()+T(56,212,'losange',13)
    +r(122,136,92,46,J,S)+[[122,136,1,1],[214,136,-1,1],[214,182,-1,-1],[122,182,1,-1]].map(a=>carre(...a,8)).join('')+marque([122,136],[214,136],2)+marque([122,182],[214,182],2)+marque([122,136],[122,182])+marque([214,136],[214,182])+T(168,212,'rectangle',13)
    +r(252,129,60,60,'#E6D4F0',S)+[[252,129,1,1],[312,129,-1,1],[312,189,-1,-1],[252,189,1,-1]].map(a=>carre(...a,8)).join('')+marque([252,129],[312,129])+marque([252,189],[312,189])+marque([252,129],[252,189])+marque([312,129],[312,189])+T(282,212,'carré',13),
    'Trapèze et trapèze rectangle avec leurs deux bases parallèles en rouge, losange, rectangle et carré avec leurs codages');
  const chevre=im(188,
    C(104,96,78,'#CDE8B5',`stroke="${V}" stroke-width="4"`)+L(26,96,182,96,O,3)+L(104,96,...P(104,96,78,55),'#7A5230',2.5)+r(101,86,6,14,'#7A5230',S)
    +emoji(148,48,'🐐',26)+T(150,113,'8 m',13,OT)+T(112,58,'4 m',13,'#6B4A2B')
    +num(1,96,76)+num(2,60,42)+num(3,44,96)+num(4,104,140)
    +T(262,46,'laisse : 4 m',13,'#6B4A2B')+T(262,64,'= le rayon',12)+T(262,100,'diamètre :',13,OT)+T(262,118,'2 × 4 = 8 m',13,OT)+T(262,152,'herbe à brouter',12,V)+T(262,168,'= le disque',13,V),
    'Une chèvre attachée à un piquet par une laisse de 4 m : elle broute un disque de rayon 4 m et de diamètre 8 m');

  // ── 17. Constructions ──
  const compas=(()=>{const k=18,w=6*k,cx=3.75*k,cy=3.3072*k,a1=41.41,b1=124.23;
    const pan=(i,x,y,c)=>cadre(x,y,162,108)+num(i,x+14,y+14)+c(x+30,y+88);
    const base=(x,y)=>L(x,y,x+w,y,N,3)+T(x-10,y+5,'A',13)+T(x+w+10,y+5,'B',13),arA=(x,y)=>arc(x,y,90,a1-17,a1+17,B,2.2),arB=(x,y)=>arc(x+w,y,72,b1-20,b1+20,OT,2.2);
    return im(226,pan(1,6,4,(x,y)=>base(x,y)+T(x+w/2,y-8,'6 cm',12.5))
      +pan(2,172,4,(x,y)=>base(x,y)+arA(x,y)+L(x,y,...P(x,y,90,a1-10),B,1.5,TIR)+T(x+62,y-14,'5 cm',12,B))
      +pan(3,6,116,(x,y)=>base(x,y)+arA(x,y)+arB(x,y)+L(x+w,y,...P(x+w,y,72,b1+12),OT,1.5,TIR)+T(x+54,y-12,'4 cm',12,OT))
      +pan(4,172,116,(x,y)=>poly([[x,y],[x+w,y],[n2(x+cx),n2(y-cy)]],VP)+base(x,y)+arA(x,y)+arB(x,y)+L(x,y,n2(x+cx),n2(y-cy),B,3)+L(x+w,y,n2(x+cx),n2(y-cy),OT,3)+T(n2(x+cx),n2(y-cy-14),'C',14,R)),
      'Construction au compas d’un triangle de côtés 6, 5 et 4 cm en quatre étapes');})();
  const eq=(x,y)=>p(`M${x} ${y}V${y-74}L${x+44} ${y}ZM${x+10} ${y-10}H${x+26}L${x+10} ${y-38}Z`,'#F4CE5E','fill-rule="evenodd" opacity=".85" '+S);
  const equerre=im(160,
    [0,1,2].map(k=>cadre(4+k*112,6,108,124)).join('')+[0,1,2].map(k=>L(10+k*112,104,106+k*112,104,N,2.5)+T(99+k*112,121,'(d)',12)).join('')
    +eq(20,104)+fleche(24,18,50,18,R,0,2)+croix(56,46)+T(70,42,'A',14,R)
    +L(168,16,168,118,B,3)+croix(168,46)+T(182,42,'A',14,R)+carre(168,104,1,-1,10)
    +L(280,16,280,118,B,2)+carre(280,104,1,-1,10)+L(234,46,332,46,O,3.5)+croix(280,46)+T(294,39,'A',14,R)+carre(280,46,1,1,10)
    +num(1,92,20)+num(2,204,20)+num(3,316,20)
    +T(58,146,'l’équerre glisse',11.5)+T(170,146,'perpendiculaire',11.5,B)+T(282,146,'parallèle',11.5,OT),
    'L’équerre glisse sur la droite jusqu’au point A ; on trace la perpendiculaire ; une deuxième perpendiculaire en A est parallèle à la droite');
  const gy=(c,l)=>[14+c*20,194-l*20],fg=[[1,4],[1,8],[4,8],[4,6]];
  const diagonale=im(212,
    quad(14,14,9,9,20,'#fff','#CBD1DE',1)+poly(fg.map(a=>gy(...a)),BP)+poly(fg.map(([c,l])=>gy(l,c)),OP)+L(...gy(-.3,-.3),...gy(9.2,9.2),R,3)
    +fleche(...gy(1,4),...gy(4,4),V,0,2.5)+fleche(...gy(4,4),...gy(4,1),V,0,2.5)+C(...gy(1,4),4.5,N,'')+C(...gy(4,1),4.5,N,'')
    +T(gy(1,4)[0]-9,gy(1,4)[1]+14,'M',13)+T(gy(4,1)[0]-12,gy(4,1)[1]+14,'M’',13)+T(64,128,'3',13,V)+T(gy(4,2)[0]+9,gy(4,2.5)[1]+5,'3',13,V)
    +T(270,34,'axe en diagonale',12,R)+T(270,72,'3 carreaux',12.5,V)+T(270,88,'vers la droite,',12)+T(270,104,'jusqu’à l’axe,',12)+T(270,128,'puis 3 carreaux',12.5,V)+T(270,144,'vers le bas',12),
    'Symétrique d’un quadrilatère par rapport à un axe en diagonale : le point M est à 3 carreaux à gauche de l’axe, son symétrique à 3 carreaux au-dessous');

  // ── 18. Solides ──
  const cach=d=>`<path d="${d}" fill="none" stroke="#4A4036" stroke-width="1.4" ${TIR}/>`,som=l=>l.map(a=>C(...a,4,R,'')).join('');
  const deuxSol=im(214,
    poly([[28,130],[108,130],[80,20]],OP)+poly([[108,130],[142,98],[80,20]],'#F0B582')+cach('M28 130L62 98H142M62 98L80 20')+som([[28,130],[108,130],[142,98],[62,98],[80,20]])+T(84,152,'Pyramide à base carrée',12)
    +poly([[194,130],[258,130],[226,62]],BP)+poly([[258,130],[316,98],[284,30],[226,62]],'#E6F0FB')+cach('M194 130L252 98H316M252 98L284 30')+som([[194,130],[258,130],[226,62],[316,98],[284,30],[252,98]])+T(256,152,'Prisme droit',12)
    +T(84,170,'1 carré, 4 triangles',11.5,OT)+T(256,170,'2 triangles, 3 rectangles',11.5,B)
    +T(84,187,'8 arêtes',12.5)+T(84,204,'5 sommets',12.5,R)+T(256,187,'9 arêtes',12.5)+T(256,204,'6 sommets',12.5,R)+L(170,14,170,204,'#C9CCD6',1.5),
    'Une pyramide à base carrée avec ses 5 sommets, un prisme droit à base triangulaire avec ses 6 sommets, arêtes cachées en pointillés');
  const u=17,patP=(x,y,w,h,c,s)=>bloc(x,y,w*u,h*u,c,s,15);
  const patronP=im(222,
    patP(44,22,5,3,BP,'A')+patP(10,22,2,3,VP,'C')+patP(129,22,2,3,VP,'C')+patP(44,73,5,2,OP,'B')+patP(44,107,5,3,BP,'A')+patP(44,158,5,2,OP,'B')
    +T(86.5,16,'5 cm',11.5)+T(28,88,'2 cm',11.5)+T(28,136,'3 cm',11.5)+T(28,179,'2 cm',11.5)
    +fleche(174,47,206,47,N)+T(190,36,'je plie',11)
    +(()=>{const x=212,y=52,a=85,h=34,d=26;return poly([[x,y],[x+d,y-d],[x+a+d,y-d],[x+a,y]],BP)+poly([[x+a,y],[x+a+d,y-d],[x+a+d,y-d+h],[x+a,y+h]],VP)+bloc(x,y,a,h,OP,'B',15)+T(x+a/2+d/2,y-7,'A',15)+T(x+a+d/2,y+9,'C',13);})()
    +[['A','2 rectangles de 5 cm sur 3 cm',BP],['B','2 rectangles de 5 cm sur 2 cm',OP],['C','2 rectangles de 3 cm sur 2 cm',VP]].map(([s,t,c],i)=>bloc(150,112+i*34,20,20,c,s,12)+T(177,126.5+i*34,t,10.5,N,'start')).join(''),
    'Patron d’un pavé de 5 cm, 3 cm et 2 cm : deux rectangles A, deux rectangles B et deux rectangles C');
  const iso=(()=>{const s=32,cx=86,cy=118,q=(i,j,k)=>[n2(cx+(i-j)*s*.866),n2(cy+(i+j)*s*.5-k*s)],col=[BP,OP,J];let l=[];
    for(let i=0;i<3;i++)for(let j=0;i+j<3;j++)for(let k=0;k<3-i-j;k++)l.push([i,j,k]);
    l.sort((a,b)=>a[0]+a[1]-b[0]-b[1]||a[2]-b[2]);
    return im(214,l.map(([i,j,k])=>poly([q(i,j,k+1),q(i+1,j,k+1),q(i+1,j+1,k+1),q(i,j+1,k+1)],col[k])+poly([q(i,j+1,k+1),q(i+1,j+1,k+1),q(i+1,j+1,k),q(i,j+1,k)],col[k])+poly([q(i+1,j,k+1),q(i+1,j+1,k+1),q(i+1,j+1,k),q(i+1,j,k)],col[k])+poly([q(i+1,j,k+1),q(i+1,j+1,k+1),q(i+1,j+1,k),q(i+1,j,k)],'rgba(60,50,40,.16)')).join('')
      +[['en haut',1,2],['au milieu',3,1],['en bas',6,0]].map(([t,n,k],e)=>{const y=12+e*56;return T(194,y+28,t,12,N,'start')+suite(9,c=>{const i=c%3,j=Math.floor(c/3),f=i+j<3-k;return r(260+i*15,y+j*15,15,15,f?col[k]:'#fff',f?S:'stroke="#C9CCD6"');})+T(322,y+30,n,18,R);}).join('')
      +T(170,206,'6 + 3 + 1 = 10 cubes',15,R),
      'Empilement de cubes dans un coin et vue de chaque étage : 1 cube en haut, 3 au milieu, 6 en bas, donc 10 cubes dont certains sont cachés');})();

  // ── 19. Données ──
  const px=h=>56+(h-8)*20,py=v=>174-v*7.2,rel=[[8,6],[11,12],[14,17],[17,14],[20,9]];
  const temp=im(216,
    suite(11,i=>L(56,n2(py(i*2)),312,n2(py(i*2)),i?'#DDE1EA':N,i?1:2.5)+(i%5?'':T(48,n2(py(i*2)+4),i*2,12,N,'end')))+L(56,22,56,174,N,2.5)+rel.map(([h])=>L(px(h),174,px(h),180,N,2)+T(px(h),193,h+' h',12)).join('')
    +L(px(14),174,px(14),n2(py(17)),R,2,TIR)+L(px(14),n2(py(17)),56,n2(py(17)),R,2,TIR)
    +`<path d="M${rel.map(([a,b])=>px(a)+' '+n2(py(b))).join('L')}" fill="none" stroke="${B}" stroke-width="3.5"/>`+rel.map(([a,b])=>C(px(a),n2(py(b)),5,B)).join('')
    +[[8,6,26,8],[11,12,-22,-4],[14,17,4,-10],[17,14,24,-4],[20,9,8,-10]].map(([a,b,x,y])=>T(px(a)+x,n2(py(b)+y),b+' °C',12,a===14?R:B)).join('')
    +T(10,14,'température (°C)',11.5,N,'start')+T(184,210,'heure',12),
    'Courbe des températures : 6 degrés à 8 h, 12 à 11 h, 17 à 14 h, 14 à 17 h, 9 à 20 h');
  const stade=im(152,
    sect(86,76,64,-90,90,BP)+sect(86,76,64,90,180,OP)+sect(86,76,64,180,270,VP)+T(116,81,'à pied',13)+T(58,58,'à vélo',12)+T(58,104,'en bus',12)
    +r(170,26,12,12,BP,S)+T(190,37,'moitié : 120 ÷ 2 = 60',12,N,'start')+r(170,56,12,12,OP,S)+T(190,67,'quart : 120 ÷ 4 = 30',12,N,'start')+r(170,86,12,12,VP,S)+T(190,97,'le reste : 30',12,N,'start')+T(252,132,'60 + 30 + 30 = 120',13,R),
    'Diagramme circulaire de 120 personnes : la moitié à pied, un quart à vélo, un quart en bus');
  const choix=im(232,
    [[6,6],[174,6],[6,118],[174,118]].map(([x,y],k)=>{const ax=L(x+30,y+10,x+30,y+70,N,2)+L(x+30,y+70,x+134,y+70,N,2);
      return cadre(x,y,160,108)+[()=>ax+[24,44,14,34].map((h,i)=>r(x+38+i*24,y+70-h,16,h,[BP,OP,VP,J][i],S)).join(''),
        ()=>sect(x+80,y+40,31,-60,90,BP)+sect(x+80,y+40,31,90,200,OP)+sect(x+80,y+40,31,200,300,VP),
        ()=>ax+`<path d="M${x+36} ${y+58}L${x+58} ${y+40}L${x+82} ${y+20}L${x+106} ${y+30}L${x+128} ${y+48}" fill="none" stroke="${B}" stroke-width="3.5"/>`,
        ()=>ax+[[42,54],[56,46],[66,52],[80,36],[94,40],[104,24],[120,28]].map(([a,b])=>C(x+a,y+b,3.8,R,'')).join('')][k]()
        +T(x+80,y+87,['diagramme en barres','diagramme circulaire','courbe','points dans un repère'][k],12,R)+T(x+80,y+101,['comparer','voir les parts d’un tout','voir une évolution','placer des données'][k],11.5);}).join(''),
    'Quatre graphiques : les barres pour comparer, le disque pour les parts d’un tout, la courbe pour une évolution, les points pour placer des données');

  // ── 20. Probabilités ──
  const sacB=(x,l)=>p(`M${x-22} 36Q${x-60} 66 ${x-48} 106Q${x} 122 ${x+48} 106Q${x+60} 66 ${x+22} 36Z`,'#E4D3B8',S)+p(`M${x-26} 27Q${x} 36 ${x+26} 27L${x+22} 40Q${x} 46 ${x-22} 40Z`,'#C9AE84',S)+l.map(([a,b,g])=>C(x+a,b,11,g?J:'#fff')+(g?T(x+a,b+5,'★',13,R):'')).join('');
  const deuxSacs=im(212,
    T(86,18,'Sac A : 2 sur 5',13,B)+T(254,18,'Sac B : 2 sur 3',13,OT)+sacB(86,[[-26,66,1],[0,66,0],[26,66,1],[-13,92,0],[13,92,0]])+sacB(254,[[-14,68,1],[14,68,0],[0,94,1]])
    +T(26,147,'A',15,B)+barre(44,132,250,20,5,2,J)+T(26,179,'B',15,OT)+barre(44,164,250,20,3,2,J)+[0,1].map(i=>T(69+i*50,147,'★',12,R)+T(n2(85.7+i*83.3),179,'★',12,R)).join('')
    +L(169,124,169,192,R,2.5,'stroke-dasharray="5 3"')+T(169,206,'une chance sur deux',12,R),
    'Sac A avec 2 billes gagnantes sur 5, moins d’une chance sur deux. Sac B avec 2 billes gagnantes sur 3, plus d’une chance sur deux');
  const piece=(x,y,f)=>C(x,y,15,f?'#D5DAE3':J)+T(x,y+5.5,f?'F':'P',15);
  const pieces=(()=>{const ys=[46,82,118,154];return im(192,
    T(90,18,'1er lancer',11.5,G)+T(182,18,'2e lancer',11.5,G)+T(276,18,'issues',11.5,G)+[[64,0],[136,1]].map(([y,f])=>L(22,100,90,y,G,2.2)+[0,1].map(k=>L(90,y,182,ys[f*2+k],G,2.2)).join('')+piece(90,y,f)).join('')+C(22,100,5,N,'')
    +ys.map((y,i)=>piece(182,y,i%2)+r(216,y-14,118,28,i===0?J:'#fff',`rx="7" ${S}`)+T(275,y+4.5,['pile puis pile','pile puis face','face puis pile','face puis face'][i],12.5)).join('')
    +T(170,184,'« Deux fois pile » : 1 chance sur 4',13,R),
    'Arbre de deux lancers de pièce : pile puis pile, pile puis face, face puis pile, face puis face');})();
  const pts={1:[4],2:[2,6],3:[2,4,6],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
  const de=(x,y,s,n,on)=>r(x,y,s,s,on?J:'#fff',`rx="${n2(s*.2)}" stroke="#4A4036" stroke-width="${on?2.5:1.2}"`)+(n?pts[n].map(i=>C(n2(x+s*(.25+.25*(i%3))),n2(y+s*(.25+.25*Math.floor(i/3))),n2(s*.09),N,'')).join(''):T(x+s/2,y+s*.7,'?',s*.6,R));
  const memoire=im(168,
    [0,1,2].map(i=>de(34+i*52,26,36,6)).join('')+T(104,16,'déjà lancés',11.5,G)+fleche(188,44,222,44,N)+de(240,22,44,0)+T(262,16,'le suivant',11.5,R)
    +sep(82)+T(170,101,'Les 6 issues ont toujours la même chance :',12)+suite(6,i=>de(34+i*48,110,30,i+1,i===5))+T(170,161,'obtenir 6 : encore 1 chance sur 6',13,R),
    'Après trois 6 de suite, le prochain lancer a toujours six issues possibles, dont une seule est 6');

  // ── 21. Proportionnalité ──
  const ech=(x,y)=>emoji(x,y,'🧣',18);
  const echarpes=im(168,
    r(8,22,98,62,BP,`rx="8" ${S}`)+suite(4,i=>ech(24+i*22,58))+T(57,16,'4 écharpes',12,B)+T(118,58,'+',18)+r(130,22,202,62,OP,`rx="8" ${S}`)+suite(9,i=>ech(142+i*22,58))+T(231,16,'9 écharpes',12,OT)
    +fleche(57,88,57,106,G,0,2)+fleche(231,88,231,106,G,0,2)+T(57,124,'52 €',17,B)+T(118,124,'+',18)+T(231,124,'117 €',17,OT)+T(170,156,'13 écharpes : 52 + 117 = 169 €',14.5,R),
    'Quatre écharpes à 52 euros et neuf écharpes à 117 euros font treize écharpes à 169 euros');
  const essence=im(182,
    T(8,54,'route',12,N,'start')+suite(5,i=>bloc(50+i*56,34,56,30,i<4?BP:J,'50 km',12.5))+T(8,114,'litres',12,N,'start')+suite(5,i=>bloc(50+i*56,94,56,30,i<4?BP:J,'4 L',13.5))
    +accol(50,273,28,-1,B)+T(161,13,'200 km',13.5,B)+accol(50,273,128,1,B)+T(161,151,'16 L',13.5,B)+suite(5,i=>fleche(78+i*56,67,78+i*56,90,G,0,1.6))
    +T(302,24,'+ 50 km',12,OT)+T(302,142,'+ 4 L',12,OT)+T(170,176,'250 km : 16 + 4 = 20 L',13.5,R),
    'La route de 200 km est faite de quatre morceaux de 50 km, 16 L font quatre fois 4 L. Pour 250 km, on ajoute un morceau : 20 L');
  const cubes=im(216,
    [[6,16,10,44],[3,8,72,44],[15,40,134,74]].map(([n,k,y,h])=>r(62,y,268,h,n===3?'#FFF4CF':'#fff',`rx="8" ${S}`)+suite(n,i=>r(74+(i%5)*20,y+h/2-Math.ceil(n/5)*10+1+Math.floor(i/5)*20,16,16,O,S)))
    .join('')+[[6,16,32],[3,8,94],[15,40,171]].map(([n,k,y])=>T(222,y+5,n+' cubes',13)+T(296,y+6,k+' kg',17,R)).join('')
    +fleche(58,34,58,92,B,10,2)+T(24,67,'÷ 2',14,B)+fleche(58,98,58,168,R,10,2)+T(24,137,'× 5',14,R),
    '6 cubes pèsent 16 kg, 3 cubes pèsent 8 kg, 15 cubes pèsent 40 kg');

  const f=(id,titre,avant,dessin,legende,note)=>({id:'maths-cm2-'+id,titre,avant,svg:dessin,...(legende?{legende}:{}),...(note?{note}:{})});
  return {
    'grands-nombres':[
      f('classes','Trois classes pour lire 52 047 306','Classes et rangs',classes,0,'c : centaines, d : dizaines, u : unités. Je lis classe par classe, de gauche à droite.'),
      f('million','Un million, ça fait combien ?','Les liens entre les unités',million),
      f('droite-240000','Trouver 240 000','La demi-droite graduée',dr240,0,'Je compte les sauts à partir de 200 000.')],
    'multiples-diviseurs':[
      f('vingt-quatre','Multiple ou diviseur ?','Les mots à savoir',vingt4),
      f('rectangles-30','Ranger 30 carreaux en rectangles','Trouver tous les diviseurs',div30,0,'Chaque rectangle complet donne deux diviseurs. Après 5 × 6, on retrouve 6 × 5 : j’arrête.'),
      f('phares','Quand les deux phares s’allument ensemble','Multiples communs',phares,0,'Les nombres sont des secondes.')],
    'fractions-sens':[
      f('quatre-facons','3/4 de quatre façons','Plusieurs façons de voir 3/4',quatre),
      f('dix-sept-cinquiemes','Les unités cachées dans 17/5','Décomposer une fraction plus grande que 1',dix7),
      f('egales','Quatre écritures pour la même quantité','Des fractions égales',egales)],
    'fractions-calcul':[
      f('comparer','Comparer 5/6 et 2/3','Comparer deux fractions',cinq6,0,'2/3 = 4/6, et 5/6 &gt; 4/6. Donc 5/6 &gt; 2/3.'),
      f('soustraire','Calculer 13/8 − 1/2','Additionner et soustraire : dénominateurs différents',moins,0,'Je compte les parts bleues qui restent : 8 + 1 = 9 huitièmes.'),
      f('reservoir','Le réservoir de 60 L','Un problème résolu',reservoir)],
    'decimaux-ecriture':[
      f('zooms','Couper en 10, encore et encore','Dixièmes, centièmes, millièmes',zoom10),
      f('valeurs','Ce que vaut chaque chiffre de 24,635','La valeur d\'un chiffre',valeurs),
      f('zeros','Un zéro qui compte, un zéro qui ne compte pas','Les zéros utiles et inutiles',zeros,0,'Donc 4,5 = 4,50, mais 4,05 est différent de 4,5.')],
    'decimaux-comparer':[
      f('rang-par-rang','Comparer 5,47 et 5,463','Comparer deux nombres décimaux',rangs,0,'5,47 = 5,470. Je pars de la gauche et je m’arrête au premier rang différent.'),
      f('loupes','Deux coups de loupe pour placer 4,125','Placer sur une demi-droite graduée',loupes),
      f('arrondi','Arrondir à l’unité','Partie entière et arrondi',arrondi)],
    'calcul-mental':[
      f('treize-dixiemes','3,6 + 2,7 avec des carrés et des bandes','Ajouter et soustraire avec des décimaux',treize,0,'Un carré est une unité. Une bande est un dixième (d).'),
      f('glisser','Les chiffres de 4,7 changent de rang','Multiplier et diviser par 10',glisse),
      f('distributivite','Deux rectangles de même hauteur','La distributivité',distrib,0,'6 × 17 + 6 × 3, c’est 6 lignes de 20 carreaux.')],
    'operations':[
      f('decimal-entier','Multiplier 4,37 par 6','Multiplier</h4>',centi),
      f('division-decimale','Continuer après la virgule','La division décimale',divDec,['527 ÷ 4 : le quotient est 131, il reste 3 unités. J’écris la virgule au quotient.','3 unités = 30 dixièmes. 30 ÷ 4 : 7, reste 2 dixièmes.','2 dixièmes = 20 centièmes. 20 ÷ 4 : 5, reste 0.']),
      f('parentheses','Des parenthèses dans des parenthèses','Les parenthèses',poupees,['Je calcule à l’intérieur : 2 + 4 = 6.','Puis l’autre parenthèse : 3 × 6 = 18.','Enfin, 20 − 18 = 2.'])],
    'problemes':[
      f('modeles','Quatre schémas, quatre opérations','Le schéma en barres',modeles,0,'Le point d’interrogation montre ce que je cherche.'),
      f('billes','5 parts pour 60 billes','Connaître le total et la comparaison',billes),
      f('filets','Combien coûte un filet ?','Problèmes à plusieurs étapes',filets)],
    'denombrement':[
      f('menus','L’arbre des 12 menus','Outil 3',arbreMenu),
      f('matchs','Six matchs pour quatre équipes','Quand l\'ordre ne compte pas',matchs,0,'Chaque trait est un match. Le trait de A à B est le même que celui de B à A.'),
      f('enclos','Quel enclos est le plus grand ?','Optimiser',enclos,0,'Les longueurs sont en mètres. Le carré de 5 m de côté gagne.')],
    'problemes-algorithmes':[
      f('villages','De A à D, le chemin le plus court','Trouver le chemin le plus court',villages,0,'Le plan n’est pas à l’échelle : il faut lire les longueurs.'),
      f('nombre-cache','Proposer toujours le milieu','Trouver un nombre caché',cache,0,'Les nombres barrés ne sont plus possibles.'),
      f('riviere','Les 7 traversées','Traverser une rivière',riviere,0,'👩 est la fermière, 🐺 le loup, 🐐 la chèvre et 🥬 le chou. Regarde les rives : il n’y a jamais de dispute.')],
    'algebre':[
      f('ciseaux','Comparer deux achats','Problèmes avec des nombres inconnus',ciseaux),
      f('allumettes','Une allumette, puis 3 par carré','Les suites de motifs',allumettes),
      f('programme','Un programme, à l’endroit puis à l’envers','Les programmes de calcul',machine)],
    'aires':[
      f('dm2','1 dm² contient 100 cm²','Les unités d\'aire',dm2,0,'Le dessin n’est pas en vraie grandeur.'),
      f('composee','Enlever un bassin, couper en deux','L\'aire d\'une figure composée',bassin),
      f('meme-perimetre','Même tour, mais pas la même surface','Même périmètre, aires différentes',memeP,0,'Chaque carreau représente 1 cm².')],
    'mesures-durees':[
      f('horloge','Lire 9 h 20 min 30 s','Lire l\'heure',horloge),
      f('deux-cents-secondes','200 secondes, ça fait combien de tours ?','Les unités de durée',secondes,0,'La trotteuse fait un tour en 60 s, c’est-à-dire en 1 min.'),
      f('trajet','De 8 h 40 à 11 h 15','Calculer une durée',trajet)],
    'angles':[
      f('nommer','Lire le nom d’un angle','Nommer un angle',nommer,['Le sommet : A','Les deux côtés : ils passent par B et par C','L’angle : l’ouverture entre les deux côtés']),
      f('somme','Des gabarits côte à côte','Construire la somme de deux angles',somme),
      f('mesures','Trois calculs avec l’angle droit','Calculer des mesures',mesures)],
    'figures-planes':[
      f('triangles','Quatre triangles et leurs codages','Les triangles',triangles,0,'Petits traits : côtés de même longueur. Petit carré : angle droit. Petits arcs : angles égaux.'),
      f('quadrilateres','Cinq quadrilatères à reconnaître','Les quadrilatères',quadris,0,'En rouge épais, les deux bases parallèles des trapèzes. Le carré a les propriétés du rectangle et celles du losange.'),
      f('chevre','La chèvre et son disque d’herbe','Le cercle et le disque',chevre,['Le centre : le piquet','Le cercle : tous les points à 4 m du piquet','Le diamètre : 8 m','Le disque : tous les points à 4 m ou moins'])],
    'constructions':[
      f('equerre','Perpendiculaire, puis parallèle','Perpendiculaire et parallèle',equerre,['Je pose l’équerre sur la droite (d) et je la fais glisser jusqu’à A.','Je trace, puis je prolonge à la règle.','En A, je trace une perpendiculaire à la nouvelle droite : elle est parallèle à (d).']),
      f('compas','Un triangle avec le compas','Construire un triangle avec le compas',compas,['Je trace [AB] de 6 cm.','Compas ouvert de 5 cm : un arc de centre A.','Compas ouvert de 4 cm : un arc de centre B.','Les arcs se coupent en C. Je trace [AC] et [BC].']),
      f('axe-diagonale','Un axe en diagonale','La symétrie axiale',diagonale,0,'Je fais pareil pour chaque sommet, puis je relie les points dans le même ordre.')],
    'solides-deplacements':[
      f('deux-solides','Compter sur une pyramide et un prisme','Décrire un solide',deuxSol,0,'Les points rouges sont les sommets. Je compte aussi les arêtes en pointillés.'),
      f('patron-pave','Le patron d’un pavé de 5, 3 et 2 cm','Le patron d\'un pavé droit',patronP),
      f('etages','Compter les cubes étage par étage','Les assemblages de cubes',iso,0,'À droite, chaque étage est vu de dessus. On voit ainsi les cubes cachés.')],
    'donnees':[
      f('choisir','À chaque question son graphique','Quel graphique choisir ?',choix),
      f('temperatures','Lire la température à 14 h','Lire un graphique',temp,0,'Je pars de 14 h, je monte jusqu’à la courbe, puis je lis à gauche : 17 °C. Ici, une graduation vaut 2 °C.'),
      f('stade','Comment 120 personnes viennent au stade','Lire un diagramme circulaire',stade)],
    'probabilites':[
      f('deux-sacs','Quel sac choisir ?','Comparer des probabilités',deuxSacs,0,'★ : bille gagnante. Je choisis le sac B : il dépasse une chance sur deux.'),
      f('pieces','L’arbre de deux lancers','Deux épreuves à la suite',pieces,0,'P : pile, F : face.'),
      f('memoire','Trois fois 6, et après ?','Le dé n\'a pas de mémoire',memoire)],
    'proportionnalite':[
      f('echarpes','4 écharpes et 9 écharpes','Méthode 2',echarpes),
      f('essence','Un morceau de route en plus','Combiner les deux méthodes',essence),
      f('cubes','De 6 cubes à 15 cubes','Passer par une étape',cubes,0,'Je passe par 3 cubes, car 6 ÷ 2 = 3 et 5 × 3 = 15.')]
  };
})();
