// Illustrations des cours CM1 (maths) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['maths-cm1']=(function(){
  const {svg,r,p,num,S,fleche,emoji,cases}=ILLU;
  const O='#E07B2E',OT='#A84E0C',OP='#FBD9BC',B='#2F6DB5',BP='#CFE0F5',V='#2F7D43',VP='#CDE8CF',R='#B3261E',N='#2B2B3A',G='#66667E',J='#F4CE5E';
  const fond=h=>r(0,0,340,h,'#F4F7FC');
  const im=(h,c,alt)=>svg(h,fond(h)+c,alt);
  // Texte : taille, couleur, ancrage (middle, start, end)
  const T=(x,y,s,z=12,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="800" fill="${c}">${s}</text>`;
  const L=(x1,y1,x2,y2,c=N,e=2,o='')=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${e}" fill="none" ${o}/>`;
  const C=(x,y,q,f='#fff',o=S)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`;
  const B1='stroke="#4A4036" stroke-width="1"';
  const suite=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  // Fraction écrite : a sur b, centrée en (x,y)
  const fr=(x,y,a,b,z=14,c=N)=>T(x,y-4,a,z,c)+L(x-z*.62*String(Math.max(a,b)).length,y,x+z*.62*String(Math.max(a,b)).length,y,c,2)+T(x,y+z*.92,b,z,c);
  // Barre partagée en n parts égales, k coloriées
  const barre=(x,y,w,h,n,k,c)=>suite(n,i=>r((x+i*w/n).toFixed(2),y,(w/n).toFixed(2),h,i<k?c:'#fff',S));
  const bloc=(x,y,w,h,c,s,z=12)=>r(x,y,w,h,c,S)+T(x+w/2,y+h/2+z*.36,s,z);
  // Quadrillage de l colonnes et h lignes ; f(col, ligne) donne la couleur
  const grille=(x,y,l,h,s,f,o=B1)=>suite(h,j=>suite(l,i=>r(x+i*s,y+j*s,s,s,f(i,j),o)));
  // Demi-droite graduée : n intervalles de x0 à x1, lab {rang: texte}
  const droite=(x0,x1,y,n,lab={},o={})=>fleche(x0,y,x1+(o.b??18),y,N,0,2)
    +suite(n+1,i=>{const g=lab[i]!==undefined,x=+(x0+(x1-x0)*i/n).toFixed(2);return L(x,y-(g?8:5),x,y+(g?8:5),N,g?2.5:1.5)+(g?T(x,y+22,lab[i],o.z||12):'');});
  const point=(x,y,s,c=R,h=18)=>L(x,y-h+2,x,y,c,2)+C(x,y,4.5,c,'')+(s?T(x,y-h-2,s,13,c):'');
  // Secteur de disque, angles en degrés depuis le haut, sens des aiguilles
  const pol=(cx,cy,q,a)=>[+(cx+q*Math.sin(a*Math.PI/180)).toFixed(2),+(cy-q*Math.cos(a*Math.PI/180)).toFixed(2)];
  const secteur=(cx,cy,q,a,b,f)=>{const [x1,y1]=pol(cx,cy,q,a),[x2,y2]=pol(cx,cy,q,b);return p(`M${cx} ${cy}L${x1} ${y1}A${q} ${q} 0 ${b-a>180?1:0} 1 ${x2} ${y2}Z`,f,S);};
  const disque=(cx,cy,q,n,k,c)=>suite(n,i=>secteur(cx,cy,q,i*360/n,(i+1)*360/n,i<k?c:'#fff'));
  // Chiffres en colonnes, dernier chiffre en xd, pas dx
  const chif=(s,xd,y,dx=24,z=19,c=N)=>{const q=[...s];return q.map((ch,i)=>ch===' '?'':T(xd-(q.length-1-i)*dx,y,ch,z,c)).join('');};
  // Accolade au-dessus (sens -1) ou au-dessous (sens 1)
  const accol=(x1,x2,y,s=1,c=N)=>`<path d="M${x1} ${y}V${y+6*s}H${x2}V${y}M${(x1+x2)/2} ${y+6*s}v${5*s}" fill="none" stroke="${c}" stroke-width="1.8"/>`;
  // Petite marque d'égalité sur un côté, et petit carré d'angle droit
  const marque=(x1,y1,x2,y2,n=1,k=.5)=>{const l=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/l,uy=(y2-y1)/l;return suite(n,i=>{const d=(i-(n-1)/2)*4,x=x1+(x2-x1)*k+ux*d,y=y1+(y2-y1)*k+uy*d;return L((x-uy*5).toFixed(1),(y+ux*5).toFixed(1),(x+uy*5).toFixed(1),(y-ux*5).toFixed(1),N,2);});};
  const carre=(x,y,sx,sy,q=9)=>`<path d="M${x+sx*q} ${y}V${y+sy*q}H${x}" fill="none" stroke="${R}" stroke-width="2"/>`;

  // ── 1. Compter et comparer ──
  const caisse=(x,y)=>r(x,y,44,34,'#D9A866',S)+L(x,y+10,x+44,y+10,'#4A4036',1.2)+T(x+22,y+27,'1 000',12);
  const sachet=(x,y)=>p(`M${x+3} ${y+5}L${x} ${y}H${x+28}L${x+25} ${y+5}Q${x+32} ${y+26} ${x+24} ${y+26}H${x+4}Q${x-4} ${y+26} ${x+3} ${y+5}Z`,BP,S)+T(x+14,y+19,'100',10.5);
  const tube=(x,y)=>r(x,y,17,40,VP,`rx="4" ${S}`)+T(x+8.5,y+25,'10',10.5);
  const bouchons=im(236,
    r(8,8,324,46,'#fff','rx="8" stroke="#C9CCD6"')+caisse(18,14)+caisse(70,14)+T(228,36,'2 milliers',14)
    +r(8,60,324,78,'#fff','rx="8" stroke="#C9CCD6"')+r(14,66,176,66,'none',`rx="6" stroke="${R}" stroke-width="2" stroke-dasharray="5 4"`)
    +suite(10,i=>sachet(20+(i%5)*33.5,70+Math.floor(i/5)*31))+suite(3,i=>sachet(200+i*34,70))
    +T(262,120,'10 sachets',11,R)+T(262,133,'= 1 millier',11,R)
    +r(8,144,158,54,'#fff','rx="8" stroke="#C9CCD6"')+suite(4,i=>tube(18+i*21,151))+T(133,176,'40',16)
    +r(174,144,158,54,'#fff','rx="8" stroke="#C9CCD6"')+suite(6,i=>C(192+(i%3)*20,161+Math.floor(i/3)*20,7.5,OP))+T(290,176,'6',16)
    +T(170,221,'3 milliers + 3 centaines + 40 + 6 = 3 346',13.5,R),
    'Deux caisses de 1 000, treize sachets de 100 dont dix forment un millier, quatre tubes de 10 et six bouchons : 3 346 bouchons');
  const u=5.6,gr=(x,y,w,h,c,nx,ny)=>r(x,y,w,h,c,S)+suite(nx-1,i=>L(x+(i+1)*w/nx,y,x+(i+1)*w/nx,y+h,'#4A4036',.5))+suite(ny-1,i=>L(x,y+(i+1)*h/ny,x+w,y+(i+1)*h/ny,'#4A4036',.5));
  const gc=(x,y)=>{const a=56,d=24;let s=p(`M${x} ${y}l${d} ${-d}h${a}l${-d} ${d}Z`,'#F7E3A6',S)+p(`M${x+a} ${y}l${d} ${-d}v${a}l${-d} ${d}Z`,'#E0B84A',S)+gr(x,y,a,a,J,10,10);
    for(let i=1;i<10;i++){const k=i*a/10,e=i*d/10;s+=L(x+k,y,x+k+d,y-d,'#4A4036',.5)+L(x+e,y-e,x+e+a,y-e,'#4A4036',.5)+L(x+a,y+k,x+a+d,y+k-d,'#4A4036',.5)+L(x+a+e,y-e,x+a+e,y-e+a,'#4A4036',.5);}return s;};
  const materiel=im(152,
    r(27,98-u,u,u,J,B1)+gr(92,42,u,56,J,1,10)+gr(148,42,56,56,J,10,10)+gc(246,42)
    +[[30,'1','petit cube'],[95,'10','barre'],[176,'100','plaque'],[284,'1 000','gros cube']].map(([x,a,b])=>T(x,118,a,15,R)+T(x,133,b,11)).join('')
    +fleche(42,90,84,90,B)+T(62,83,'× 10',11,B)+fleche(104,90,142,90,B)+T(122,83,'× 10',11,B)+fleche(209,90,241,90,B)+T(225,83,'× 10',11,B),
    'Petit cube 1, barre de 10 cubes, plaque de 100 cubes, gros cube de 1 000 cubes');
  const dr3000=im(118,droite(24,294,70,10,{0:'3 000',10:'4 000'})+suite(6,i=>fleche(24+27*i,62,24+27*(i+1),62,B,-7,1.4))
    +T(104,44,'6 sauts de 100',12,B)+C(186,70,4.5,R,'')+T(186,96,'3 600',13,R)+point(199.5,70,'3 650',V,40)+T(199.5,112,'au milieu entre 3 600 et 3 700',10.5,V),
    'Demi-droite graduée de 3 000 à 4 000 : 3 600 est la sixième graduation, 3 650 est au milieu de l’intervalle suivant');

  // ── 2. Nombres jusqu'à 999 999 ──
  const rang=im(176,
    r(11,34,159,24,BP,S)+r(170,34,159,24,OP,S)+T(90.5,51,'Classe des mille',12)+T(249.5,51,'Classe des unités',12)
    +['centaines','dizaines','unités','centaines','dizaines','unités'].map((m,i)=>r(11+i*53,58,53,34,i<3?'#E9F1FB':'#FDEEE0',S)+(i<3?T(37.5+i*53,72,m,10)+T(37.5+i*53,85,'de mille',10):T(37.5+i*53,79,m,10))).join('')
    +[...'347258'].map((c,i)=>r(11+i*53,92,53,40,'#fff',S)+T(37.5+i*53,120,c,23)).join('')
    +suite(5,i=>fleche(298-i*53,32,256-i*53,32,R,6,1.6)+T(277-i*53,16,'× 10',11,R))
    +T(90.5,154,'trois-cent-quarante-sept',11.5,B)+T(90.5,169,'mille',11.5,B)+T(249.5,154,'deux-cent-cinquante-huit',11.5,'#9A4A0E'),
    'Tableau des rangs : 347 258 dans la classe des mille et la classe des unités, chaque rang vaut 10 fois le rang à sa droite');
  const chiffreNombre=im(138,
    L(170,10,170,128,'#C9CCD6',2,'stroke-dasharray="5 5"')
    +T(85,22,'Le chiffre des centaines',11.5)+r(63,34,26,38,J,`rx="5" ${S}`)+chif('4732',128,62,26,26)+fleche(76,96,76,76,R)+T(85,116,'c’est 7',15,R)
    +T(255,22,'Le nombre de centaines',11.5)+r(207,34,52,38,J,`rx="5" ${S}`)+chif('47',246,62,26,26)+r(261,30,54,46,'#7C8796',`rx="6" ${S}`)+T(288,58,'caché',12,'#fff')+fleche(233,96,233,76,R)+T(255,116,'c’est 47',15,R),
    'Dans 4 732, le chiffre des centaines est 7 et le nombre de centaines est 47');
  const encadrer=im(190,
    p(`M108 52H135L310 128H30Z`,BP,'opacity=".7"')
    +droite(27,297,52,10,{0:'27 000',10:'28 000'})+point(130.7,52,'27 384')+T(238,24,'une graduation = 100',10.5,G)
    +droite(30,310,138,10,{0:'27 300',10:'27 400'},{b:16})+point(265.2,138,'27 384')+T(112,124,'une graduation = 10',10.5,G)
    +T(170,182,'27 300 &lt; 27 384 &lt; 27 400',13,R),
    'Le nombre 27 384 entre 27 000 et 28 000, puis, en agrandissant, entre 27 300 et 27 400');

  // ── 3. Calcul mental ──
  const gn=(y,s,lab)=>{const q=[...s.padStart(5)];return T(14,y+23,lab,13,R,'start')+q.map((c,i)=>{const d=c==='3'||c==='6';return r(92+i*48,y,48,34,d?J:'#fff',S)+(c===' '?'':T(116+i*48,y+25,c,20,d?N:G));}).join('');};
  const fois10=im(206,
    [['dizaines','de mille'],['milliers'],['centaines'],['dizaines'],['unités']].map((m,i)=>m.length>1?T(116,16,m[0],10)+T(116,28,m[1],10):T(116+i*48,28,m[0],10)).join('')
    +gn(36,'36','36')+gn(76,'360','× 10')+gn(116,'3600','× 100')+gn(156,'36000','× 1 000')
    +T(170,202,'1 rang, 2 rangs ou 3 rangs vers la gauche',11,B),
    'Le nombre 36 dans un tableau : les chiffres se décalent de 1, 2 ou 3 rangs quand on multiplie par 10, 100 ou 1 000');
  const arret=(x,y,n,c=N,z=13)=>C(x,y,4.5,c,'')+T(x,y+22,n,z,c);
  const sauts=im(214,
    T(12,20,'46 + 29',14,N,'start')+L(12,76,330,76,N,2)+arret(40,76,'46')+arret(246,76,'75',R,15)+arret(300,76,'76',G)
    +fleche(40,69,300,69,B,-24)+T(160,37,'+ 30',13,B)+fleche(296,82,252,82,R,7,2)+T(273,106,'− 1',13,R)
    +L(10,112,330,112,'#C9CCD6',1.5)
    +T(12,130,'83 − 19',14,N,'start')+L(12,182,330,182,N,2)+arret(300,182,'83')+arret(94,182,'64',R,15)+arret(40,182,'63',G)
    +fleche(300,175,40,175,B,24)+T(180,143,'− 20',13,B)+fleche(44,188,88,188,R,-7,2)+T(67,212,'+ 1',13,R),
    'Ajouter 29 : un saut de 30 puis un pas en arrière. Soustraire 19 : un saut de 20 en arrière puis un pas en avant');
  const doubles=im(176,
    [[1,'27','27'],[2,'54','2 × 27'],[4,'108','4 × 27'],[8,'216','8 × 27']].map(([k,v,l],i)=>{const y=12+i*41;
      return T(60,y+19,l,13,N,'end')+suite(k,j=>r(70+j*27,y,27,28,j<k/2||k===1?BP:OP,S))+T(70+k*27+20,y+19,k===8?'':v,15,R)+(i?T(44,y-6,'↓ × 2',11,B):'');}).join('')
    +T(304,154,'216',15,R),
    'Barres : 27, puis le double 54, puis 108, puis 216');

  // ── 4. Additions et soustractions ──
  const posee=im(186,
    suite(4,i=>r(104+i*34,14,34,150,i%2?'#fff':'#E9F1FB'))+['M','C','D','U'].map((m,i)=>T(121+i*34,28,m,12,B)).join('')
    +[0,1,2].map(i=>C(121+i*34,45,9,'#fff',`stroke="${R}" stroke-width="1.8"`)+T(121+i*34,49.5,'1',12,R)).join('')
    +chif('4738',223,80,34,22)+T(86,112,'+',22)+chif('2895',223,112,34,22)+L(78,122,244,122,N,2.5)+chif('7633',223,150,34,22,V)
    +fleche(210,177,118,177,G,0,2)+T(262,181,'je vais par là',11,G)
    +T(292,72,'8 + 5 = 13',12)+T(292,92,'j’écris 3',12,V)+T(292,112,'je retiens 1',12,R)+T(44,49,'retenues',11,R),
    'Addition posée 4 738 + 2 895 = 7 633 avec une retenue de 1 aux dizaines, aux centaines et aux milliers');
  const virgule=im(178,
    r(181,10,18,158,J,'rx="5"')+T(190,24,'virgule',10.5,R)
    +[['56','75',''],['234','','00'],['0','8','0']].map(([a,b,z],i)=>{const y=52+i*30;return chif(a,166,y,28,21)+T(190,y,',',24,R)+[...(b+z)].map((c,j)=>T(214+j*28,y,c,21,j>=b.length?G:N)).join('');}).join('')
    +T(82,112,'+',22)+L(72,122,262,122,N,2.5)+chif('291',166,150,28,21,V)+T(190,150,',',24,R)+T(214,150,'5',21,V)+T(242,150,'5',21,V)
    +T(298,78,'zéros',11,G)+T(298,91,'ajoutés',11,G)+fleche(274,80,254,78,G,0,1.6),
    'Addition posée 56,75 + 234,00 + 0,80 = 291,55 : les virgules sont alignées');
  const par=(x,a,o1,b,o2,c,g,res1,res)=>{const q=[x-52,x-26,x,x+26,x+52],m=g?[q[2]-10,q[4]+10]:[q[0]-12,q[2]+12];
    return r(m[0]-9,18,m[1]-m[0]+18,32,J,`rx="8" ${S}`)+T(q[0],41,a,18)+T(q[1]-(g?4:-4),41,o1,18)+T(q[2],41,b,18)+T(q[3]+(g?0:4),41,o2,18)+T(q[4],41,c,18)+T(m[0]-3,41,'(',19,R)+T(m[1]+3,41,')',19,R)
    +fleche((m[0]+m[1])/2,54,(m[0]+m[1])/2,76,R)+T((m[0]+m[1])/2,94,res1,17,R)+(g?T(q[0],94,a,18)+T(q[1]-4,94,o1,18):T(q[3]+4,94,o2,18)+T(q[4],94,c,18))
    +fleche(x,104,x,124,N)+T(x,146,res,22,V);};
  const parenth=im(158,L(170,10,170,150,'#C9CCD6',2,'stroke-dasharray="5 5"')+par(86,'20','−','8','+','5',1,'13','7')+par(254,'20','−','8','+','5',0,'12','17'),
    '20 − (8 + 5) = 7 mais (20 − 8) + 5 = 17');

  // ── 5. Multiplication ──
  const bonds=im(112,droite(28,308,72,4,{0:'0',1:'25',2:'50',3:'75',4:'100'},{z:13})+suite(4,i=>fleche(28+70*i,66,28+70*(i+1),66,B,-18,2)+T(63+70*i,38,'+ 25',13,B))+T(170,18,'4 × 25 = 25 + 25 + 25 + 25 = 100',13,R),
    'Quatre bonds de 25 sur une droite : 0, 25, 50, 75, 100');
  const fois23=im(186,
    chif('34',196,34,30,23)+T(136,64,'×',20)+T(166,64,'2',23,OT)+T(196,64,'3',23,B)+L(102,74,212,74,N,2.5)
    +chif('102',196,102,30,23,B)+chif('68',166,132,30,23,OT)+C(196,124,12,'#fff',`stroke="${R}" stroke-width="2"`)+T(196,132,'0',23,R)+T(106,132,'+',20)+L(102,142,212,142,N,2.5)+chif('782',196,170,30,23,V)
    +T(224,101,'34 × 3',13,B,'start')+T(224,131,'34 × 20',13,OT,'start')+T(224,169,'102 + 680',13,V,'start')
    +T(44,118,'un 0, car ce',10.5,R)+T(44,131,'sont des',10.5,R)+T(44,144,'dizaines',10.5,R),
    'Multiplication posée 34 × 23 : 102, puis 680, somme 782');
  const rectangle=im(232,
    grille(70,26,20,34,5.5,()=>OP,'stroke="#B77A45" stroke-width=".6"')+grille(188,26,3,34,5.5,()=>BP,'stroke="#4A7DB5" stroke-width=".6"')
    +r(70,26,110,187,'none',S)+r(188,26,16.5,187,'none',S)
    +T(125,18,'20 colonnes',12,'#9A4A0E')+T(200,18,'3',13,B)+T(34,116,'34',14)+T(34,131,'lignes',12)
    +T(272,64,'34 × 20 = 680',12.5,'#9A4A0E')+T(272,90,'34 × 3 = 102',12.5,B)+L(222,102,322,102,N,2)+T(272,122,'680 + 102',12.5)+T(272,146,'= 782 cases',14,V)
    +T(137,228,'20 + 3 = 23 colonnes',11),
    'Rectangle de 34 lignes et 23 colonnes découpé en 34 × 20 et 34 × 3');

  // ── 6. Division ──
  const paquets=im(178,
    suite(12,i=>{const x=12+(i%6)*53,y=10+Math.floor(i/6)*48;return r(x,y,47,40,'#fff',`rx="8" stroke="${B}" stroke-width="2"`)+suite(6,j=>C(x+10+(j%3)*13.5,y+13+Math.floor(j/3)*14,5,J,B1));})
    +C(30,124,5,O,B1)+C(46,124,5,O,B1)+T(60,128,'reste 2',13,OT,'start')+T(328,128,'12 paquets de 6',13,B,'end')
    +T(170,164,'74 = (6 × 12) + 2',19),
    '74 jetons rangés en 12 paquets de 6, il reste 2 jetons');
  const dx=[84,110,136,162],dv=(s,i,y,c=N)=>[...s].map((q,j)=>T(dx[i+j],y,q,20,c)).join('');
  const divPosee=im(222,
    L(184,12,184,206,N,2.5)+L(184,40,300,40,N,2.5)+dv('9456',0,32)+T(206,32,'7',20)+[...'1350'].map((c,i)=>T(206+i*26,64,c,20,V)).join('')
    +T(66,56,'−',16,G)+dv('7',0,56,G)+L(72,62,96,62,N,1.5)
    +dv('24',0,82)+T(66,106,'−',16,G)+dv('21',0,106,G)+L(72,112,122,112,N,1.5)
    +dv('35',1,132)+T(92,156,'−',16,G)+dv('35',1,156,G)+L(98,162,148,162,N,1.5)
    +dv('06',2,184)+r(149,166,26,24,'none',`rx="5" stroke="${R}" stroke-width="2"`)+T(162,208,'reste',12,R)
    +[[110,64],[136,114],[162,166]].map(([x,y])=>fleche(x,37,x,y,B,0,1.3,'stroke-dasharray="3 3"')).join('')
    +num(1,30,48)+num(2,30,92)+num(3,30,142)+num(4,30,180)+T(256,84,'quotient',12,V)
    +T(262,140,'7 × 1 350 + 6',13)+T(262,160,'= 9 456',13),
    'Division posée de 9 456 par 7 : quotient 1 350, reste 6');
  const oeuf=(x,y,f='#F3D9B8')=>`<ellipse cx="${x}" cy="${y}" rx="6.5" ry="8" fill="${f}" ${B1}/>`;
  const boite=(x,y,n)=>r(x,y,62,46,'#B9C2CC',`rx="6" ${S}`)+suite(6,i=>{const a=x+12+(i%3)*19,b=y+13+Math.floor(i/3)*20;return i<n?oeuf(a,b):`<ellipse cx="${a}" cy="${b}" rx="6.5" ry="8" fill="#8D98A5"/>`;});
  const reste=im(158,
    boite(12,34,6)+boite(82,34,6)+T(164,62,'…',22)+boite(182,34,6)+boite(266,34,4)
    +T(128,22,'409 boîtes pleines',13,B)+T(297,22,'4 œufs',13,OT)+accol(12,244,86,1,B)+T(128,113,'409 × 6 = 2 454 œufs',12,B)+T(297,98,'+ 1 boîte',12,OT)
    +T(170,144,'Pour tout ranger : 409 + 1 = 410 boîtes',13.5,R),
    '409 boîtes de 6 œufs pleines et une boîte avec les 4 œufs restants');

  // ── 7. Fractions ──
  const tarte=im(150,
    disque(82,76,58,4,3,'#E9A65A')+T(202,66,'3',34)+L(182,76,222,76,N,3)+T(202,114,'4',34)
    +T(330,54,'numérateur',12,R,'end')+T(330,68,'3 parts prises',10.5,N,'end')+T(330,98,'dénominateur',12,B,'end')+T(330,112,'4 parts égales',10.5,N,'end'),
    'Une tarte partagée en 4 parts égales, 3 parts sont coloriées : trois quarts');
  const un=im(214,
    L(150,8,150,200,R,2.5,'stroke-dasharray="6 4"')+T(150,211,'1 unité',12,R)
    +[[3,BP,'plus petit que 1'],[4,VP,'égal à 1'],[7,OP,'plus grand que 1']].map(([k,c,s],i)=>{const y=34+i*60;return T(30,y-10,s,12,N,'start')+barre(30,y,120,30,4,k,c)+(k>4?barre(150,y,120,30,4,k-4,c):'')+fr(302,y+14,String(k),'4',17);}).join(''),
    'Trois barres partagées en quarts : 3/4 plus petit que 1, 4/4 égal à 1, 7/4 plus grand que 1');
  const demis=im(138,droite(24,304,78,8,{0:'0',2:'1',4:'2',6:'3',8:'4'},{z:15})+suite(7,i=>fleche(24+35*i,70,24+35*(i+1),70,B,-9,1.8)+T(41.5+35*i,50,i+1,12,B))
    +T(18,20,'7 sauts d’un demi',12,B,'start')+fleche(269,41,269,70,R)+fr(269,20,'7','2',16,R)
    +T(170,128,'7/2 est au milieu entre 3 et 4',13,R),
    'Demi-droite graduée en demis : on avance de 7 demis et on arrive au milieu entre 3 et 4');

  // ── 8. Comparer et calculer des fractions ──
  const memeNum=im(150,
    barre(20,26,240,30,8,5,OP)+fr(302,40,'5','8',19)+T(20,18,'huitièmes : grandes parts',11.5,N,'start')
    +barre(20,92,240,30,12,5,BP)+fr(302,106,'5','12',19)+T(20,84,'douzièmes : petites parts',11.5,N,'start')
    +accol(20,170,58,1,O)+accol(20,120,124,1,B)+T(302,76,'plus grand',10.5,R)+T(302,140,'plus petit',10.5,R),
    'Deux barres de même longueur : 5/8 occupe plus de place que 5/12');
  const addFr=im(252,
    barre(20,14,120,26,3,3,OP)+fr(80,58,'3','2',16)+barre(20,104,120,26,6,6,OP)+fr(80,148,'6','4',16)+fleche(108,68,108,98,R)+T(114,88,'demis en quarts',10.5,R,'start')
    +T(160,123,'+',20)+barre(180,104,140,26,7,7,BP)+fr(250,148,'7','4',16)
    +barre(20,184,120,26,6,6,OP)+barre(140,184,140,26,7,7,BP)+[20,100,180,260].map(x=>L(x,178,x,217,R,3)).join('')+[60,140,220].map(x=>T(x,230,'1',14,R)).join('')+fr(270,230,'1','4',13,R)
    +fr(308,196,'13','4',16)+T(150,247,'13 quarts = 3 unités et 1 quart',12),
    '3/2 devient 6/4, puis 6/4 + 7/4 = 13/4, soit 3 unités et un quart');
  const tiers=im(146,
    suite(3,i=>r(14+i*106,14,100,72,i?'#fff':J,`rx="10" ${S}`)+suite(4,j=>oeuf(39+i*106+(j%2)*50,34+Math.floor(j/2)*32))+fr(64+i*106,50,'1','3',14))
    +T(170,110,'12 œufs en 3 parts égales : 12 ÷ 3 = 4',13)+T(170,133,'1/3 de 12 œufs, c’est 4 œufs',14,R),
    'Douze œufs partagés en trois groupes de quatre : un tiers de 12 est 4');

  // ── 9. Décimaux ──
  const centG=(x,y,s,f)=>grille(x,y,10,10,s,f,'stroke="#7B86A0" stroke-width=".6"')+r(x,y,10*s,10*s,'none',S);
  const dixcent=im(150,
    r(14,12,90,90,J,S)+r(125,12,90,90,'#fff',S)+suite(10,i=>r(125+i*9,12,9,90,i?'#fff':J,B1))+centG(236,12,9,(i,j)=>i||j?'#fff':R)
    +T(59,122,'1 unité',13)+T(170,122,'1 dixième',13)+T(281,122,'1 centième',13,R)
    +T(59,140,'1',14)+T(170,140,'1/10 = 0,1',13)+T(281,140,'1/100 = 0,01',13,R),
    'Un carré entier, un dixième du carré (une bande sur dix), un centième du carré (un petit carreau sur cent)');
  const comp=im(178,
    [[8,52,'4,52',BP],[176,70,'4,7',OP]].map(([x,n,s,c])=>suite(4,i=>r(x+4,26+i*26,22,22,c,S)+T(x+15,41+i*26,'1',11))+centG(x+36,26,10,(i,j)=>i*10+j<n?c:'#fff')+T(x+80,18,s,16)+T(x+80,144,n+' centièmes',12)).join('')
    +T(170,170,'52 centièmes &lt; 70 centièmes, donc 4,52 &lt; 4,7',12.5,R),
    '4,52 et 4,7 représentés avec 4 unités et un carré de cent carreaux : 52 et 70 carreaux coloriés');
  const loupe=im(184,
    p('M240 46H267L310 126H30Z',BP,'opacity=".8"')
    +droite(24,294,46,10,{0:'2',10:'3'},{z:15})+T(20,16,'une graduation = 0,1',10.5,G,'start')+C(240,46,4.5,R,'')+T(252,32,'28/10 = 2,8',13,R,'end')+T(271,32,'2,9',12)
    +droite(30,310,130,10,{0:'2,8',10:'2,9'},{z:14,b:16})+point(114,130,'2,83',V)+T(230,118,'une graduation = 0,01',10.5,G)
    +T(170,178,'2,83 : 3 centièmes après 2,8',12.5,V),
    'Entre 2 et 3, la huitième graduation est 2,8. En agrandissant entre 2,8 et 2,9, on place 2,83');

  // ── 10. Problèmes ──
  const schema=im(226,
    T(14,20,'Parties et tout',13,B,'start')+bloc(20,30,300,26,J,'le panier : 6 kg')+bloc(20,56,170,28,BP,'pommes : 3,4 kg')+bloc(190,56,130,28,'#fff','poires : ?',13)+T(170,104,'6 − 3,4 = 2,6 kg',14,R)
    +L(10,116,330,116,'#C9CCD6',1.5)+T(14,136,'Comparaison',13,B,'start')
    +T(14,164,'Alix',12,N,'start')+bloc(60,148,260,24,J,'1,61 m = 161 cm')+T(14,192,'Bruno',12,N,'start')+bloc(60,176,239,24,'#fff','?')+r(299,176,21,24,'none',`stroke="${R}" stroke-width="1.5" stroke-dasharray="3 3"`)+T(310,213,'13 cm',11,R)
    +T(150,218,'161 − 13 = 148 cm',14,R),
    'Schémas en barres : le tout 6 kg partagé en 3,4 kg et une partie inconnue ; Alix 161 cm et Bruno 13 cm de moins');
  const foisplus=im(190,
    [['le livre',1,8],['le jeu',4,42]].map(([s,k,y])=>T(12,y+18,s,12,N,'start')+suite(k,i=>bloc(74+i*56,y,56,26,BP,'7 €',13))).join('')
    +T(330,26,'4 fois plus : 4 × 7 = 28 €',12.5,B,'end')+L(10,82,330,82,'#C9CCD6',1.5)
    +T(12,110,'7 €',12,N,'start')+bloc(74,92,56,26,OP,'7 €',13)+T(12,144,'4 € de plus',11,N,'start')+bloc(74,126,56,26,OP,'7 €',13)+bloc(130,126,32,26,J,'4 €',12)
    +T(330,110,'4 de plus : 7 + 4 = 11 €',12.5,OT,'end')+T(170,178,'« fois plus » et « de plus » : pas pareil !',13,R),
    'Quatre fois plus que 7 : quatre barres de 7. Quatre de plus que 7 : une barre de 7 et un morceau de 4');
  const tee=(x,y,c)=>p(`M${x-7} ${y}L${x-15} ${y+6}L${x-11} ${y+13}L${x-8} ${y+11}V${y+25}H${x+8}V${y+11}L${x+11} ${y+13}L${x+15} ${y+6}L${x+7} ${y}Q${x} ${y+6} ${x-7} ${y}Z`,c,S);
  const pant=(x,y,c)=>p(`M${x-9} ${y}H${x+9}L${x+11} ${y+28}H${x+3}L${x} ${y+10}L${x-3} ${y+28}H${x-11}Z`,c,S);
  const tc=['#E2574C','#F4CE5E','#6BB36E','#5B9BD5','#B07CC6','#FFFFFF'],pc=['#3B4A6B','#9A6B3F','#9DA3AE'];
  const tenues=im(198,
    tc.map((c,i)=>tee(80+i*46,8,c)).join('')+pc.map((c,j)=>pant(28,46+j*42,c)).join('')
    +suite(18,i=>{const x=57+(i%6)*46,y=42+Math.floor(i/6)*42;return r(x,y,46,38,'#fff',S)+T(x+23,y+25,i+1,15);})
    +T(170,190,'6 tee-shirts × 3 pantalons = 18 tenues',13.5,R),
    'Tableau : 6 tee-shirts en colonnes, 3 pantalons en lignes, 18 cases');

  // ── 11. Algèbre ──
  const balance=im(168,
    p('M160 146L168 60H172L180 146Z','#9A6B3F',S)+r(130,146,80,9,'#9A6B3F',S)+L(76,58,264,58,'#4A4036',5)+C(170,58,7,J)
    +[[76,'144 + 7',BP],[264,'142 + 9',OP]].map(([x,s,c])=>L(x,58,x-44,106,'#4A4036',1.5)+L(x,58,x+44,106,'#4A4036',1.5)+p(`M${x-50} 106H${x+50}Q${x+40} 122 ${x} 122Q${x-40} 122 ${x-50} 106Z`,'#BFC6D1',S)+r(x-33,80,66,26,c,`rx="5" ${S}`)+T(x,98,s,14)+T(x,142,'= 151',15,R)).join('')
    +T(170,34,'=',34,R),
    'Balance en équilibre : 144 + 7 d’un côté, 142 + 9 de l’autre, chaque côté vaut 151');
  const triple=im(136,
    accol(20,320,30,-1)+T(170,14,'100',16)+suite(3,i=>bloc(20+i*93,32,93,32,BP,'?',18))+bloc(299,32,21,32,OP,'7',13)
    +accol(20,299,67,1,B)+T(160,95,'100 − 7 = 93',14,B)+T(160,120,'une barre : 93 ÷ 3 = 31',14,R),
    'Trois barres égales et un morceau de 7 mesurent ensemble 100 : une barre vaut 31');
  const motif=(cx,cy,n)=>{const s=12;let z=r(cx-s/2,cy-s/2,s,s,O,S);for(let i=1;i<=n;i++){const f=i===n?J:BP;z+=r(cx-s/2-i*s,cy-s/2,s,s,f,S)+r(cx-s/2+i*s,cy-s/2,s,s,f,S)+r(cx-s/2,cy-s/2-i*s,s,s,f,S);}return z;};
  const motifs=im(146,
    [[26,1,4],[86,2,7],[168,3,10],[276,4,13]].map(([x,n,k])=>motif(x,74,n)+T(x,104,n<2?'étape 1':'étape '+n,11)+T(x,124,k,17,R)).join('')
    +[[56,1],[127,1],[222,1]].map(([x])=>T(x,122,'+ 3',12,B)).join('')+r(14,7,11,11,J,S)+T(31,17,'les 3 carrés ajoutés',11,N,'start'),
    'Suite de motifs : 4, 7, 10 puis 13 carrés, on ajoute 3 carrés à chaque étape');

  // ── 12. Mesures ──
  const un7=[['kilo','km','1 000 m',''],['hecto','hm','100 m',''],['déca','dam','10 m',''],['','m','1 m',''],['déci','dm','un','dixième'],['centi','cm','un','centième'],['milli','mm','un','millième']];
  const escalier=im(206,
    un7.map(([a,b,c,d],i)=>{const x=9+i*46,y=46+i*15;return r(x,y,46,158-y,i===3?J:i<3?BP:OP,S)+T(x+23,y-7,a,11.5,R)+T(x+23,y+17,b,15)+T(x+23,173,c,10.5)+T(x+23,186,d,10);}).join('')
    +fleche(150,26,300,70,V)+T(252,22,'10 fois plus petit',12,V)+T(252,36,'à chaque marche',12,V),
    'Escalier des unités de longueur, de km à mm : chaque marche vaut 10 fois moins que la précédente');
  const regle=(x0,y)=>r(x0-12,y,312,30,'#F7E3A6',S)+suite(12*2+1,i=>L(x0+i*12,y,x0+i*12,y+(i%2?6:11),N,i%2?1:1.6))+suite(13,i=>T(x0+i*24,y+24,i,11));
  const crayon=(x,y,l)=>r(x,y,10,14,'#E58CA0',S)+r(x+10,y,l-30,14,O,S)+p(`M${x+l-20} ${y}L${x+l} ${y+7}L${x+l-20} ${y+14}Z`,'#F3D9B8',S)+p(`M${x+l-7} ${y+4.5}L${x+l} ${y+7}L${x+l-7} ${y+9.5}Z`,N);
  const mesurer=im(198,
    T(14,22,'✓ Juste : je pars du 0',13,V,'start')+L(28,28,28,58,V,1.8,'stroke-dasharray="4 3"')+crayon(28,36,192)+L(220,28,220,58,V,1.8,'stroke-dasharray="4 3"')+regle(28,58)+T(282,48,'8 cm',16,V)
    +L(10,100,330,100,'#C9CCD6',1.5)
    +T(14,120,'✗ Faux : je pars du bord',13,R,'start')+L(16,126,16,156,R,1.8,'stroke-dasharray="4 3"')+crayon(16,134,192)+L(208,126,208,156,R,1.8,'stroke-dasharray="4 3"')+regle(28,156)+T(276,146,'7 cm et demi',13,R),
    'Le même crayon de 8 cm mesuré en partant du 0, puis mal mesuré en partant du bord de la règle');

  // ── 13. Périmètre et aire ──
  const peri=im(168,
    suite(15,i=>r(30+(i%5)*24,40+Math.floor(i/5)*24,24,24,'#F4F7FC','stroke="#C9CCD6"'))+r(30,40,120,72,'none',`stroke="${R}" stroke-width="5"`)
    +T(90,26,'Périmètre',14,R)+T(90,134,'je fais le tour',12)+T(90,154,'5 + 3 + 5 + 3 = 16 cm',12,R)
    +grille(190,40,5,3,24,()=>'#A9D39A','stroke="#4F8A45" stroke-width="1"')+suite(15,i=>T(202+(i%5)*24,56+Math.floor(i/5)*24,i+1,11))
    +T(250,26,'Aire',14,V)+T(250,134,'je recouvre',12)+T(250,154,'3 × 5 = 15 cm²',12,V),
    'Un rectangle de 5 cm sur 3 cm : le contour mesure 16 cm, la surface contient 15 carrés de 1 cm²');
  const k=32,hx=74,hy=14,tri=(d)=>p(d,OP,S);
  const demi=im(132,
    '<g transform="translate(16 0)">'+grille(42,hy,7,2,k,()=>'#fff','stroke="#D5D9E3"')
    +grille(hx,hy,5,2,k,()=>BP,S)
    +tri(`M74 ${hy}L42 ${hy+k}H74Z`)+tri(`M42 ${hy+k}H74V${hy+2*k}Z`)+tri(`M234 ${hy}L266 ${hy+k}H234Z`)+tri(`M234 ${hy+k}H266L234 ${hy+2*k}Z`)
    +suite(10,i=>T(90+(i%5)*k,hy+21+Math.floor(i/5)*k,i+1,13))+[[65,39],[65,58],[244,39],[244,58]].map(([x,y])=>T(x,y,'½',12,'#9A4A0E')).join('')+'</g>'
    +T(170,102,'10 carreaux + 4 demi-carreaux',13)+T(170,122,'10 + 2 = 12 carreaux',14,R),
    'Figure de 10 carreaux entiers et 4 demi-carreaux : son aire est 12 carreaux');
  const re=(x,y,a,b)=>grille(x,y,a,b,20,()=>VP,'stroke="#4F8A45" stroke-width="1"')+r(x,y,a*20,b*20,'none',`stroke="${R}" stroke-width="3"`);
  const memeAire=im(206,
    re(20,16,4,3)+T(118,40,'4 cm sur 3 cm',12,N,'start')+T(118,58,'périmètre : 14 cm',13,R,'start')
    +re(20,90,6,2)+T(158,106,'6 cm sur 2 cm',12,N,'start')+T(158,124,'périmètre : 16 cm',13,R,'start')
    +re(20,144,12,1)+T(20,180,'12 cm sur 1 cm',12,N,'start')+T(140,180,'périmètre : 26 cm',13,R,'start')
    +T(170,201,'Toujours 12 carreaux : 12 cm²',13,V),
    'Trois rectangles de 12 cm² : 4 sur 3, 6 sur 2 et 12 sur 1, avec des périmètres de 14, 16 et 26 cm');

  // ── 14. Durées ──
  const horloge=(cx,cy,q,h,m,min)=>{const z=q>50?14:10.5,H=pol(cx,cy,q*(q>50?.42:.35),(h%12+m/60)*30),M=pol(cx,cy,q*(q>50?.62:.56),m*6);
    return C(cx,cy,q,'#fff',`stroke="#4A4036" stroke-width="3"`)+suite(60,i=>{const a=pol(cx,cy,q-2,i*6),b=pol(cx,cy,q-(i%5?5:8),i*6);return q>50||i%5===0?L(a[0],a[1],b[0],b[1],N,i%5?.8:2):'';})
    +suite(12,i=>{const a=pol(cx,cy,q-(q>50?18:14),(i+1)*30);return T(a[0],+(a[1]+z*.36).toFixed(1),i+1,z);})
    +(min?suite(12,i=>{const a=pol(cx,cy,q+12,(i+1)*30);return T(a[0],+(a[1]+4).toFixed(1),(i+1)*5%60,11,B);}):'')
    +L(cx,cy,M[0],M[1],B,q>50?4:3,'stroke-linecap="round"')+L(cx,cy,H[0],H[1],R,q>50?7:5,'stroke-linecap="round"')+C(cx,cy,q>50?5:3.5,N,'');};
  const h840=im(186,horloge(98,93,70,8,40,1)
    +T(262,42,'8 h 40',24)+T(262,76,'petite aiguille',12.5,R)+T(262,91,'entre 8 et 9 : 8 heures',11.5)
    +T(262,120,'grande aiguille',12.5,B)+T(262,135,'sur le 8 : 8 × 5 = 40',11.5)+T(262,160,'chiffres bleus :',11,B)+T(262,173,'les minutes',11,B),
    'Horloge à 8 h 40 : la petite aiguille est entre 8 et 9, la grande est sur le 8');
  const trois=im(140,
    [[60,10,0,'10 h'],[170,10,30,'10 h 30'],[280,11,0,'11 h']].map(([x,h,m,s])=>horloge(x,56,46,h,m)+T(x,124,s,16,R)).join('')+fleche(107,122,126,122,G,0,2)+fleche(214,122,250,122,G,0,2),
    'Trois horloges : 10 h, 10 h 30 avec la petite aiguille au milieu entre 10 et 11, et 11 h');
  const tx=m=>28+(m-532)*1.7;
  const ligne=im(146,
    L(14,78,326,78,N,2.5)+[532,540,600,660,697].map(m=>L(tx(m),70,tx(m),86,N,2.5)).join('')
    +fleche(tx(532),68,tx(540),68,R,-7,2)+T(36,46,'8 min',12,R)+fleche(tx(540),68,tx(660),68,B,-24,2.5)+T(tx(600),36,'2 h',15,B)+fleche(tx(660),68,tx(697),68,V,-12,2.2)+T(tx(678),46,'37 min',12,V)
    +L(28,86,28,102,N,1.5)+T(30,114,'8 h 52',12)+T(tx(540)+4,99,'9 h',12)+T(tx(600),99,'10 h',12,G)+T(tx(660),99,'11 h',12)+T(tx(697),114,'11 h 37',12)+L(tx(697),86,tx(697),102,N,1.5)
    +T(170,137,'2 h + 8 min + 37 min = 2 h 45 min',14),
    'Ligne du temps de 8 h 52 à 11 h 37 : sauts de 8 min, 2 h et 37 min, total 2 h 45 min');

  // ── 15. Droites et angles ──
  const pt=(x,y,s,dy=-10)=>`<path d="M${x-5} ${y-5}l10 10M${x+5} ${y-5}l-10 10" stroke="${R}" stroke-width="2.5"/>`+T(x,y+dy,s,14,R);
  const objets=im(206,
    [['point A',28],['segment [AB]',76],['demi-droite [AB)',128],['droite (AB)',180]].map(([s,y])=>T(12,y+4,s,12.5,N,'start')).join('')
    +pt(190,30,'A')+L(190,78,270,78,B,3)+pt(190,78,'A')+pt(270,78,'B')
    +L(190,130,340,130,B,3)+pt(190,130,'A')+pt(270,130,'B')+T(304,150,'sans fin →',10.5,G)
    +L(134,182,340,182,B,3)+pt(190,182,'A')+pt(270,182,'B')+T(304,201,'sans fin →',10.5,G)+T(160,201,'← sans fin',10.5,G),
    'Un point, un segment limité par A et B, une demi-droite qui part de A, une droite sans fin des deux côtés');
  const droites=im(156,
    L(115,8,115,148,'#C9CCD6',1.5)+L(225,8,225,148,'#C9CCD6',1.5)
    +L(12,76,104,76,B,3)+L(58,18,58,118,O,3)+carre(58,76,1,-1,11)+T(58,136,'perpendiculaires',11.5)+T(58,150,'un angle droit',10.5,R)
    +L(124,42,216,42,B,3)+L(124,92,216,92,O,3)+[146,194].map(x=>L(x,42,x,92,R,1.8,'stroke-dasharray="4 3"')+carre(x,42,1,1,7)+carre(x,92,1,-1,7)).join('')+T(170,136,'parallèles',11.5)+T(170,150,'même écart',10.5,R)
    +L(236,98,328,40,B,3)+L(244,32,320,112,O,3)+T(282,136,'sécantes',11.5)+T(282,150,'pas d’angle droit',10.5,R),
    'Droites perpendiculaires, droites parallèles et droites seulement sécantes');
  const ang=(x,y,a,l,c=B)=>{const e=pol(x,y,l,90-a),s=pol(x,y,Math.min(20,l*.5),90-a),q=Math.min(20,l*.5);return p(`M${x} ${y}H${x+q}A${q} ${q} 0 0 0 ${s[0]} ${s[1]}Z`,J)+L(x+l,y,x,y,c,3)+L(x,y,e[0],e[1],c,3)+C(x,y,3.5,N,'');};
  const coin=(x,y)=>r(x,y-50,50,50,'#fff',`stroke="${G}" stroke-width="1.3" stroke-dasharray="4 3"`);
  const angles=im(206,
    coin(28,80)+ang(28,80,45,62)+coin(140,80)+r(140,66,14,14,J,`stroke="${R}" stroke-width="2"`)+L(202,80,140,80,B,3)+L(140,80,140,18,B,3)+C(140,80,3.5,N,'')+coin(266,80)+ang(266,80,130,58)
    +T(56,100,'aigu',14)+T(56,114,'plus fermé',11)+T(168,100,'droit',14)+T(168,114,'coin de feuille',11)+T(276,100,'obtus',14)+T(276,114,'plus ouvert',11)
    +L(10,124,330,124,'#C9CCD6',1.5)+ang(30,186,40,40,O)+T(100,166,'=',24,R)+ang(128,186,40,80,O)
    +T(270,150,'même ouverture :',11.5)+T(270,166,'angles égaux',13,R)+T(270,182,'même si les côtés',11)+T(270,195,'sont plus longs',11),
    'Angle aigu, angle droit et angle obtus comparés au coin d’une feuille ; deux angles égaux avec des côtés de longueurs différentes');

  // ── 16. Figures et symétrie ──
  const dR=pol(96,92,66,55),d1=pol(96,92,66,100),d2=pol(96,92,66,280);
  const cercle=im(184,
    C(96,92,66,'#E3EEFB',`stroke="${B}" stroke-width="3.5"`)+L(d1[0],d1[1],d2[0],d2[1],O,3.5)+L(96,92,dR[0],dR[1],R,3.5)+C(96,92,4.5,N,'')
    +num(1,90,112)+num(2,118,62)+num(3,52,72)+num(4,96,26)+num(5,92,142)
    +T(254,56,'rayon',14,R)+bloc(219,64,66,18,'#F3C9C5','',10)+T(254,112,'diamètre',14,'#9A4A0E')+r(188,120,66,18,OP,S)+r(254,120,66,18,OP,S)+T(254,160,'= 2 rayons',13),
    'Un cercle avec son centre, un rayon, un diamètre qui passe par le centre et le disque coloré');
  const ax=(x1,y1,x2,y2)=>L(x1,y1,x2,y2,R,2,'stroke-dasharray="6 4"');
  const axes=im(232,
    r(28,24,56,56,BP,S)+ax(56,14,56,90)+ax(18,52,94,52)+ax(20,16,92,88)+ax(92,16,20,88)+T(56,106,'carré',12)+T(56,120,'4 axes',13,R)
    +r(132,32,76,42,VP,S)+ax(170,22,170,84)+ax(122,53,218,53)+T(170,106,'rectangle',12)+T(170,120,'2 axes',13,R)
    +p('M284 16L306 52L284 88L262 52Z',OP,S)+ax(284,8,284,94)+ax(252,52,316,52)+T(284,106,'losange',12)+T(284,120,'2 axes',13,R)
    +p('M100 134L122 194H78Z',J,S)+ax(100,128,100,201)+marque(100,134,78,194)+marque(100,134,122,194)+T(100,214,'isocèle',12)+T(100,228,'1 axe',13,R)
    +(()=>{const q=34,g=[240,172],A=[0,120,240].map(a=>pol(...g,q,a));return p(`M${A.map(a=>a.join(' ')).join('L')}Z`,'#E6D4F0',S)+[0,120,240].map(a=>{const u=pol(...g,q+7,a),v=pol(...g,q/2+8,a+180);return ax(u[0],u[1],v[0],v[1]);}).join('')+A.map((a,i)=>marque(...a,...A[(i+1)%3],1,.3)).join('');})()+T(240,214,'équilatéral',12)+T(240,228,'3 axes',13,R),
    'Axes de symétrie : carré 4, rectangle 2, losange 2, triangle isocèle 1, triangle équilatéral 3');
  const sy=(c,l)=>[170+c*22,14+l*22],fig=[[-3,1],[-1,4],[-1,6],[-5,6]];
  const symetrie=im(206,
    grille(38,14,12,7,22,()=>'#fff','stroke="#CBD1DE" stroke-width="1"')
    +p('M'+fig.map(a=>sy(...a).join(' ')).join('L')+'Z',BP,S)+p('M'+fig.map(([a,b])=>sy(-a,b).join(' ')).join('L')+'Z',OP,S)+L(170,6,170,176,R,3.5)
    +L(104,36,236,36,V,2,'stroke-dasharray="4 3"')+suite(7,i=>L(104+i*22,31,104+i*22,41,V,1.6))+T(137,30,'3 carreaux',11,V)+T(203,30,'3 carreaux',11,V)
    +C(104,36,4.5,N,'')+C(236,36,4.5,N,'')+T(92,34,'A',14)+T(250,34,'A’',14)
    +T(170,188,'axe',12,R)+T(104,188,'figure',12)+T(240,188,'symétrique',12),
    'Un quadrilatère et son symétrique par rapport à un axe vertical : le point A est à 3 carreaux à gauche, son symétrique à 3 carreaux à droite');

  // ── 17. Solides et espace ──
  const di=(d)=>`<path d="${d}" fill="none" stroke="#4A4036" stroke-width="1.3" stroke-dasharray="4 3"/>`;
  const pave=(x,y,a,b,d,c,cc,cf,cache=true)=>p(`M${x} ${y}l${d} ${-d}h${a}l${-d} ${d}Z`,cc,S)+p(`M${x+a} ${y}l${d} ${-d}v${b}l${-d} ${d}Z`,cf,S)+r(x,y,a,b,c,S)+(cache?di(`M${x} ${y+b}l${d} ${-d}V${y-d}M${x+d} ${y+b-d}h${a}`):'');
  const solides=im(262,
    pave(24,36,48,48,18,'#CFE0F5','#E6F0FB','#A9C6E8')+T(56,106,'cube',13)
    +pave(124,48,76,34,18,VP,'#E6F5E6','#A3CFA8')+T(168,106,'pavé',13)
    +p('M244 84L262 34L280 84Z',J,S)+p('M262 34L304 20L322 70L280 84Z','#F7E3A6',S)+di('M244 84L286 70H322M286 70L304 20')+T(284,106,'prisme droit',13)
    +p('M22 182L54 126L70 182Z',OP,S)+p('M70 182L54 126L86 166Z','#F0B582',S)+di('M22 182L38 166H86M38 166L54 126')+T(50,204,'pyramide',13)
    +p('M108 138V180A22 8 0 0 0 152 180V138Z','#E6D4F0',S)+`<ellipse cx="130" cy="138" rx="22" ry="8" fill="#F3EAF8" ${S}/>`+di('M108 180A22 8 0 0 1 152 180')+T(130,204,'cylindre',13)
    +p('M184 180L208 126L232 180A24 8 0 0 1 184 180Z','#F8CFCB',S)+di('M184 180A24 8 0 0 1 232 180')+T(208,204,'cône',13)
    +C(290,158,28,'#CDEBEA')+`<path d="M262 158A28 9 0 0 0 318 158" fill="none" ${S}/>`+di('M262 158A28 9 0 0 1 318 158')+T(290,204,'boule',13)
    +num(1,46,62)+num(2,18,60)+num(3,90,18)
    +T(170,230,'Les traits en pointillés sont les arêtes',11)+T(170,245,'et les bords cachés.',11),
    'Cube, pavé, prisme droit, pyramide, cylindre, cône et boule en perspective');
  const ca=(x,y,c,s)=>r(x,y,34,34,c,S)+T(x+17,y+22,s,15);
  const patron=im(220,
    ca(14,56,BP,'A')+ca(48,56,OP,'B')+ca(82,56,BP,'A')+ca(116,56,OP,'B')+ca(48,22,VP,'C')+ca(48,90,VP,'C')
    +T(82,16,'✓ C’est un patron du cube',12,V)
    +fleche(162,73,206,73,N)+T(184,64,'je plie',11)+pave(226,52,50,50,20,OP,VP,BP,false)+T(251,84,'B',16)+T(261,46,'C',13)+T(286,72,'A',14)
    +T(82,142,'Même lettre : faces opposées',11)+L(10,152,330,152,'#C9CCD6',1.5)
    +T(170,171,'✗ Une ligne de 6 carrés : pas un patron',12,R)+suite(6,i=>r(86+i*28,180,28,28,i<4?'#fff':'#F3C9C5',S)+T(100+i*28,199,i<4?i+1:'✗',13,i<4?N:R)),
    'Patron du cube : une ligne de 4 carrés, un carré au-dessus, un carré au-dessous. Une ligne de 6 carrés n’est pas un patron');
  const robot=(x,y,a,o='')=>`<g transform="translate(${x} ${y}) rotate(${a})" ${o}>${r(-10,-9,20,20,'#9DB7D6','rx="4" '+S)}${p('M-7 -11L0 -19L7 -11Z',R,S)}${C(-4,-2,2.5,N,'')}${C(4,-2,2.5,N,'')}</g>`;
  const deplac=im(200,
    grille(16,16,4,4,42,()=>'#fff','stroke="#AEB6C6" stroke-width="1.2"')
    +robot(79,163,0)+L(79,141,79,92,B,3,'stroke-dasharray="5 4"')+robot(79,79,0,'opacity=".35"')+fleche(94,79,108,79,B)+robot(122,79,90)
    +num(1,46,163)+num(2,46,79)+num(3,154,79)
    +['A','A','D','A'].map((c,i)=>bloc(202+i*32,22,28,28,c==='D'?J:BP,c,17)).join('')
    +T(266,80,'A : avancer d’une case',11)+T(266,100,'D : quart de tour',11)+T(266,114,'à droite, sur place',11),
    'Un robot sur un quadrillage : il monte de 2 cases, tourne à droite, avance d’une case');

  // ── 18. Proportionnalité ──
  const styl=(x,y)=>r(x,y+8,7,30,B,S)+p(`M${x} ${y+38}h7l-3.5 9Z`,'#F3D9B8',S)+r(x,y+2,7,7,N);
  const ouiNon=im(206,
    L(170,8,170,198,'#C9CCD6',2,'stroke-dasharray="5 5"')+T(84,20,'✓ Proportionnel',13,V)+T(256,20,'✗ Pas proportionnel',13,R)
    +T(84,36,'toujours le même prix',10.5)+T(256,36,'un lot en promotion',10.5)
    +emoji(84,72,'🥐',26)+T(84,90,'1 croissant',11)+[40,84,128].map(x=>emoji(x,150,'🥐',26)).join('')+T(84,170,'3 croissants',11)+fleche(84,96,84,122,V)+T(106,113,'× 3',13,V)+T(84,190,'le prix : × 3 aussi',12.5,V)
    +styl(222,44)+T(276,74,'2 €',18)+styl(206,112)+styl(222,112)+styl(238,112)+T(276,142,'5 €',18)+fleche(226,94,226,112,R,0,2)+T(246,106,'× 3',13,R)+T(256,178,'3 × 2 = 6 € et non 5 €',12)+T(256,194,'le prix n’est pas × 3',12,R),
    'Trois croissants au même prix coûtent 3 fois plus ; un lot de 3 stylos à 5 euros n’est pas proportionnel');
  const pile=(x,y)=>suite(5,i=>r(x+(i%2?3:0),y-9*(i+1),46,9,[B,O,V,J,'#B07CC6'][i],S));
  const plateau=(x,w,s)=>r(x,82,w,7,'#BFC6D1',S)+r(x+w/2-34,89,68,24,'#4A5568',`rx="4" ${S}`)+T(x+w/2,106,s,15,'#fff');
  const manuels=im(170,
    pile(26,82)+plateau(18,64,'2 kg')+suite(3,i=>pile(152+i*56,82))+plateau(144,176,'6 kg')
    +T(50,24,'5 manuels',12.5)+T(232,24,'15 manuels',12.5)+fleche(94,64,136,64,R)+T(115,54,'× 3',14,R)
    +T(170,136,'15 manuels, c’est 3 fois 5 manuels,',12)+T(170,155,'donc 3 fois plus lourd : 3 × 2 = 6 kg',13,R),
    'Une pile de 5 manuels pèse 2 kg, trois piles de 5 manuels pèsent 6 kg');
  const bon=(x,y)=>C(x,y-9,4,'#E8BE98',B1)+p(`M${x-5} ${y+6}Q${x-5} ${y-5} ${x} ${y-5}Q${x+5} ${y-5} ${x+5} ${y+6}Z`,'#6A7FB5',B1);
  const om=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="4.6" ry="5.8" fill="#F3D9B8" ${B1}/>`;
  const recette=im(238,
    [[2,3,100,26,36],[4,6,200,72,36],[12,18,600,148,64]].map(([a,b,c,y,h])=>r(62,y,268,h,a===4?'#FFF4CF':'#fff',`rx="8" ${S}`)
      +suite(a,i=>bon(76+(i%6)*13,y+h/2+3-(Math.ceil(a/6)-1)*12+Math.floor(i/6)*24))
      +suite(b,i=>om(168+(i%6)*13,y+h/2-(Math.ceil(b/6)-1)*8+Math.floor(i/6)*16))+T(292,y+h/2+5,c+' g',16)).join('')
    +T(108,17,'personnes',11.5)+T(200,17,'œufs',11.5)+T(292,17,'sucre',11.5)
    +fleche(58,86,58,48,B,-10,2)+T(24,70,'÷ 2',14,B)+fleche(58,96,58,178,R,10,2)+T(24,142,'× 3',14,R)
    +T(170,230,'Je fais pareil pour les œufs et pour le sucre',11.5),
    'Recette pour 4 personnes : 6 œufs et 200 g. Pour 2 : 3 œufs et 100 g. Pour 12 : 18 œufs et 600 g');

  // ── 19. Données ──
  const tab=[['','CM1','CM2','Total'],['À pied',12,9,21],['En voiture',8,10,18],['À vélo',5,6,11],['Total',25,25,50]];
  const tableau=im(204,
    tab.map((l,j)=>l.map((c,i)=>{const x=i?112+(i-1)*72:26,w=i?72:86,y=28+j*30,cr=i===2&&j===3,f=cr?J:j===3&&i<2||i===2&&j<3?BP:!i||!j?'#ECEBF5':'#fff';return r(x,y,w,30,f,S)+T(x+w/2,y+20,c,i&&j?15:12.5);}).join('')).join('')
    +r(184,118,72,30,'none',`stroke="${R}" stroke-width="3.5"`)+fleche(220,6,220,27,R)+T(232,18,'colonne CM2',11,R,'start')+fleche(4,133,25,133,R)+T(177,196,'ligne « À vélo », colonne CM2 : 6',12.5,R),
    'Tableau à double entrée : la case au croisement de la ligne À vélo et de la colonne CM2 contient 6');
  const by=v=>170-v*5.6;
  const barres=im(214,
    suite(6,i=>L(46,by(i*5),322,by(i*5),i?'#CBD1DE':N,i?1:2.5)+T(38,by(i*5)+4,i*5,12,N,'end'))+L(46,22,46,170,N,2.5)
    +[['à pied',21,BP],['en voiture',18,OP],['à vélo',11,VP]].map(([s,v,c],i)=>{const x=74+i*88;return r(x,by(v),50,v*5.6,c,S)+T(x+25,by(v)-6,v,14,R)+T(x+25,187,s,12);}).join('')
    +T(12,14,'nombre d’élèves',11.5,B,'start')+T(184,206,'Ici, une graduation vaut 5 élèves.',11.5,B),
    'Diagramme en barres : 21 élèves à pied, 18 en voiture, 11 à vélo');
  const px=j=>56+j*24,py=v=>164-v*14;
  const courbe=im(208,
    suite(11,i=>L(56,py(i),306,py(i),i?'#DDE1EA':N,i?1:2.5)+(i%2?'':T(48,py(i)+4,i,12,N,'end')))+[0,5,10].map(j=>L(px(j),py(0),px(j),py(0)+6,N,2)+T(px(j),182,j,13)).join('')+L(56,20,56,164,N,2.5)
    +L(px(5),py(0),px(5),py(4),R,2,'stroke-dasharray="4 3"')+L(px(5),py(4),56,py(4),R,2,'stroke-dasharray="4 3"')
    +`<path d="M${px(0)} ${py(2)}L${px(5)} ${py(4)}L${px(10)} ${py(9)}" fill="none" stroke="${V}" stroke-width="3.5"/>`
    +[[0,2],[5,4],[10,9]].map(([a,b])=>C(px(a),py(b),5,V)).join('')+T(px(0)+28,py(2)+17,'2 cm',12,V)+T(px(5)+22,py(4)+17,'4 cm',12,V)+T(px(10)-24,py(9)-4,'9 cm',12,V)
    +fleche(318,py(4),318,py(9),B)+L(px(5),py(4),324,py(4),B,1.3,'stroke-dasharray="3 3"')+T(290,76,'+ 5 cm',12,B)
    +T(12,13,'hauteur (cm)',11.5,N,'start')+T(180,200,'jours',12),
    'Courbe de la hauteur d’une plante : 2 cm au jour 0, 4 cm au jour 5, 9 cm au jour 10');

  // ── 20. Probabilités ──
  const pts={1:[4],2:[2,6],3:[2,4,6],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
  const de=(x,y,s,n,on)=>r(x,y,s,s,on?J:'#fff',`rx="${s*.2}" stroke="${on?'#4A4036':'#B9BECB'}" stroke-width="${on?2:1.2}"`)+pts[n].map(i=>C((x+s*(.25+.25*(i%3))).toFixed(1),(y+s*(.25+.25*Math.floor(i/3))).toFixed(1),s*.09,on?N:'#B9BECB','')).join('');
  const echelle=im(252,
    [['Impossible','obtenir 7',()=>0],['Peu probable','obtenir 2',n=>n===2],['Une chance sur deux','nombre pair',n=>n%2===0],['Probable','plus petit que 6',n=>n<6],['Certain','plus petit que 7',()=>1]].map(([a,b,f],i)=>{const y=6+i*48,c=[1,2,3,4,5,6].filter(f).length;
      return r(8,y,324,43,'#fff','rx="8" stroke="#C9CCD6"')+T(16,y+18,a,12.5,R,'start')+T(16,y+34,b,11.5,N,'start')+[1,2,3,4,5,6].map(n=>de(146+(n-1)*25,y+11,21,n,f(n))).join('')+T(313,y+19,c,15,B)+T(313,y+34,'sur 6',10.5,B);}).join(''),
    'Cinq mots illustrés avec un dé : impossible 0 face sur 6, peu probable 1, une chance sur deux 3, probable 5, certain 6');
  const plusDe2=im(140,
    T(14,22,'« obtenir 5 »',13,N,'start')+T(326,22,'1 issue',13,R,'end')+[1,2,3,4,5,6].map(n=>de(20+(n-1)*51,30,30,n,n===5)).join('')
    +T(14,86,'« obtenir plus de 2 »',13,N,'start')+T(326,86,'4 issues : plus probable',13,V,'end')+[1,2,3,4,5,6].map(n=>de(20+(n-1)*51,94,30,n,n>2)).join(''),
    'Une seule face convient pour obtenir 5 ; quatre faces conviennent pour obtenir plus de 2');
  const sac=(x,l)=>p(`M${x-24} 34Q${x-66} 70 ${x-54} 118Q${x} 136 ${x+54} 118Q${x+66} 70 ${x+24} 34Z`,'#E4D3B8',S)+p(`M${x-28} 24Q${x} 34 ${x+28} 24L${x+24} 38Q${x} 44 ${x-24} 38Z`,'#C9AE84',S)+l.map((n,i)=>C(x-26+(i%3)*26,70+Math.floor(i/3)*27,10.5,n?'#33333F':'#fff')).join('');
  const sacs=im(186,
    L(170,8,170,178,'#C9CCD6',2,'stroke-dasharray="5 5"')+sac(86,[1,1,0,1,1,1])+sac(254,[1,0,1,0,1,0])
    +T(86,18,'5 noires, 1 blanche',12)+T(254,18,'3 noires, 3 blanches',12)+T(86,154,'noire : plus probable',12.5,R)+T(86,172,'chances différentes',11)+T(254,154,'une chance sur deux',12.5,V)+T(254,172,'mêmes chances',11),
    'Un sac de 5 billes noires et 1 blanche, et un sac de 3 noires et 3 blanches');

  const f=(id,titre,avant,dessin,legende,note)=>({id:'maths-cm1-'+id,titre,avant,svg:dessin,...(legende?{legende}:{}),...(note?{note}:{})});
  return {
    'numeration-cm1':[
      f('bouchons','Compter 3 346 bouchons','Compter une grande collection',bouchons,0,'10 sachets de 100 font 1 millier. Avec les 2 caisses, cela fait 3 milliers.'),
      f('materiel','Dix petits font un plus grand','Les échanges entre les unités',materiel),
      f('droite-3000','Placer 3 600 et 3 650','Se repérer sur une demi-droite graduée',dr3000,0,'Je compte les intervalles, pas les traits.')],
    'nombres-cm1':[
      f('rangs','Les rangs de 347 258','Classes et rangs',rang,0,'De droite à gauche, chaque rang vaut 10 fois plus.'),
      f('chiffre-nombre','Chiffre ou nombre de centaines ?','Chiffre des',chiffreNombre,0,'Pour le nombre de centaines, je cache les chiffres à droite des centaines.'),
      f('encadrer','Encadrer 27 384 de plus en plus près','Encadrer, intercaler',encadrer)],
    'calcul-mental-cm1':[
      f('fois-dix','Les chiffres glissent vers la gauche','Multiplier par 10, 100, 1 000',fois10),
      f('sauts','Un grand saut, puis un petit pas','Ajouter ou soustraire astucieusement',sauts,0,'Ajouter 29, c’est +\u00a030 puis −\u00a01. Soustraire 19, c’est −\u00a020 puis +\u00a01. Le dessin n’est pas à l’échelle.'),
      f('doubles','Multiplier par 8 : doubler trois fois','Multiplier astucieusement',doubles)],
    'addition-soustraction-cm1':[
      f('addition','Poser 4 738 + 2 895','Poser une addition',posee,0,'M : milliers, C : centaines, D : dizaines, U : unités. À chaque fois qu’une colonne fait 10 ou plus, je retiens 1.'),
      f('virgules','Les virgules les unes sous les autres','Avec des nombres décimaux',virgule),
      f('parentheses','D’abord les parenthèses','Calculer avec des parenthèses',parenth,0,'Mêmes nombres, mais résultats différents.')],
    'multiplication-cm1':[
      f('bonds','Quatre bonds de 25','Le sens de la multiplication',bonds),
      f('posee','Poser 34 × 23','Multiplier par un nombre à deux chiffres',fois23,0,'Je fais une ligne pour les 3 unités et une ligne pour les 2 dizaines.'),
      f('rectangle','34 × 23 en deux rectangles','Décomposer pour comprendre',rectangle)],
    'division-cm1':[
      f('paquets','Combien de paquets de 6 dans 74 ?','La division euclidienne',paquets,0,'Le reste, 2, est plus petit que le diviseur, 6.'),
      f('division','Les étapes de 9 456 ÷ 7','Poser la division',divPosee,['En 9, 1 fois 7. Il reste 2.','J’abaisse 4. En 24, 3 fois 7. Il reste 3.','J’abaisse 5. En 35, 5 fois 7. Il reste 0.','J’abaisse 6. En 6, 0 fois 7. Il reste 6.']),
      f('reste','Ranger 2 458 œufs par 6','Que faire du reste ?',reste)],
    'fractions-cm1':[
      f('tarte','Trois quarts d’une tarte','Qu\'est-ce qu\'une fraction ?',tarte),
      f('un','Comparer une fraction à 1','Plus petite, égale ou plus grande que 1',un),
      f('sept-demis','Placer 7/2','Placer sur une demi-droite graduée',demis)],
    'fractions-calcul-cm1':[
      f('meme-numerateur','Cinq parts : grandes ou petites ?','Comparer : même numérateur',memeNum,0,'On prend 5 parts à chaque fois. Les huitièmes sont plus grands que les douzièmes, donc 5/12 &lt; 5/8.'),
      f('addition-fractions','Calculer 3/2 + 7/4','Additionner et soustraire : dénominateurs différents',addFr),
      f('tiers','Un tiers de 12 œufs','Prendre une fraction d\'une quantité',tiers)],
    'decimaux-cm1':[
      f('dixieme-centieme','L’unité, le dixième, le centième','Les fractions décimales',dixcent,0,'10 centièmes remplissent 1 dixième. 10 dixièmes remplissent 1 unité.'),
      f('comparer-decimaux','Comparer 4,52 et 4,7','Comparer',comp),
      f('loupe','Placer 2,8 puis 2,83','Placer sur une demi-droite graduée',loupe)],
    'problemes-cm1':[
      f('barres','Deux schémas en barres','Problèmes d\'addition et de soustraction',schema),
      f('fois-plus','« 4 fois plus » ou « 4 de plus » ?','Problèmes de multiplication et de division',foisplus),
      f('tenues','Un tableau pour n’oublier aucune tenue','Compter toutes les possibilités',tenues)],
    'algebre-cm1':[
      f('balance','Le signe égal est une balance','Le signe égal',balance),
      f('triple','Trouver le nombre caché','Avec un schéma en barres',triple),
      f('motifs','Un motif qui grandit','Suites de motifs',motifs,0,'Étape 5 : 13 + 3 = 16 carrés.')],
    'mesures-cm1':[
      f('escalier','L’escalier des longueurs','Le sens des préfixes',escalier,0,'La hauteur des marches n’est pas à l’échelle. Les préfixes sont les mêmes pour les grammes et les litres.'),
      f('reperes','Des mesures à garder en tête','Des repères pour estimer',cases([['🚪','2 m','la hauteur d’une porte','#E3EEFB'],['📏','20 ou 30 cm','une règle d’écolier','#E3EEFB'],['📎','1 g','un trombone','#FDEEE0'],['🚗','1 t','une petite voiture','#FDEEE0'],['🥛','20 cL','un verre','#E4F4E5'],['🥄','5 mL','une cuillère à café','#E4F4E5']]),0,'Ce sont des valeurs approchées. Un litre d’eau pèse 1\u00a0kg.'),
      f('regle','Bien placer la règle','Mesurer',mesurer)],
    'perimetre-aire-cm1':[
      f('contour-surface','Faire le tour ou recouvrir','Deux mesures différentes',peri,0,'Sur ce dessin, chaque petit carreau représente 1 cm².'),
      f('demi-carreaux','Compter les demi-carreaux','Mesurer une aire',demi),
      f('meme-aire','Trois rectangles de même aire','Même aire, périmètres différents',memeAire,0,'Sur ce dessin, chaque petit carreau représente 1 cm².')],
    'durees-cm1':[
      f('horloge','Lire 8 h 40','Lire une horloge à aiguilles',h840),
      f('petite-aiguille','La petite aiguille avance toute l’heure','Placer les aiguilles',trois,0,'À 10 h 30, la petite aiguille est au milieu entre 10 et 11.'),
      f('ligne-temps','De 8 h 52 à 11 h 37','Calculer une durée',ligne)],
    'droites-angles-cm1':[
      f('objets','Point, segment, demi-droite, droite','Le vocabulaire et les notations',objets),
      f('positions','Comment deux droites se placent','Droites perpendiculaires',droites,0,'Le petit carré rouge montre un angle droit.'),
      f('angles','Ouvrir ou fermer un angle','Trois sortes d\'angles',angles,0,'Le carré en pointillés est le coin d’une feuille : il sert à comparer.')],
    'figures-symetrie-cm1':[
      f('cercle','Le cercle et ses mots','Le cercle et le disque',cercle,['Le centre','Un rayon','Un diamètre : il passe par le centre','Le cercle : le contour','Le disque : le cercle et tout l’intérieur']),
      f('axes','Combien d’axes de symétrie ?','Axe de symétrie',axes),
      f('symetrique','Le symétrique sur un quadrillage','Construire le symétrique',symetrie)],
    'solides-espace-cm1':[
      f('solides','Les sept solides à connaître','Les solides à connaître',solides,['Une face','Une arête','Un sommet']),
      f('patron','Plier un patron de cube','Le patron du cube',patron),
      f('robot','Le programme A A D A','Se déplacer et coder un déplacement',deplac,['Départ : le robot regarde vers le haut','Après A A, il est ici. Avec D, il tourne sur place','Arrivée : 2 cases plus haut, 1 case plus à droite'])],
    'proportionnalite-cm1':[
      f('oui-non','Proportionnel ou pas ?','Reconnaître une situation',ouiNon),
      f('manuels','Trois fois plus de manuels','La méthode',manuels),
      f('recette','La recette pour 2, 4 et 12 personnes','Un problème à ta portée',recette)],
    'donnees-probabilites-cm1':[
      f('tableau','Au croisement de la ligne et de la colonne','Lire un tableau à double entrée',tableau,0,'6 élèves de CM2 viennent à vélo.'),
      f('diagramme','Comment les 50 élèves viennent à l’école','Le diagramme en barres',barres),
      f('courbe','La plante grandit','Les points et la courbe',courbe,0,'Pour le jour 5, je monte tout droit, puis je lis en face : 4 cm.')],
    'probabilites-cm1':[
      f('mots','Du mot « impossible » au mot « certain »','Les mots, de',echelle,0,'Les faces jaunes sont celles qui conviennent.'),
      f('comparer-de','Quel évènement a le plus de chances ?','Comparer des évènements',plusDe2),
      f('sacs','Deux couleurs, mais pas les mêmes chances','Les mêmes chances',sacs)]
  };
})();
