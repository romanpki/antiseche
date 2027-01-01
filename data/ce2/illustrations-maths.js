// Illustrations des cours CE2 (maths) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['maths-ce2']=(function(){
  const {svg,r,p,num,S,fleche,emoji,perso,cases}=ILLU;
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
  const bande=(x,y,w,h=30)=>r(x,y,w,h,'#fff','rx="8" stroke="#C9CCD6"');
  const filet=y=>L(10,y,330,y,'#C9CCD6',1.5);
  const jeton=(x,y,f=J,q=7)=>C(x,y,q,f,B1);

  // ── 1. Nombres ──
  const gr=(x,y,w,h,c,nx,ny)=>r(x,y,w,h,c,B1)+suite(nx-1,i=>L(x+(i+1)*w/nx,y,x+(i+1)*w/nx,y+h,'#4A4036',.4))+suite(ny-1,i=>L(x,y+(i+1)*h/ny,x+w,y+(i+1)*h/ny,'#4A4036',.4));
  // Gros cube de mille : face avant en (x,y), arête a, profondeur d
  const gc=(x,y,a=34,d=14)=>p(`M${x} ${y}l${d} ${-d}h${a}l${-d} ${d}Z`,'#F7E3A6',B1)+p(`M${x+a} ${y}l${d} ${-d}v${a}l${-d} ${d}Z`,'#E0B84A',B1)+gr(x,y,a,a,J,10,10);
  const cols=[[8,122,'milliers'],[130,94,'centaines'],[224,56,'dizaines'],[280,52,'unités']];
  const materiel=im(222,
    cols.map(([x,w,s],i)=>r(x,8,w,22,'#ECEBF5',S)+r(x,30,w,126,'#fff',S)+r(x,156,w,34,BP,S)+T(x+w/2,23,s,10.5)+T(x+w/2,181,'4635'[i],22)+T(x+w/2,210,['4 000','600','30','5'][i],15,R)).join('')
    +suite(4,i=>gc(17+(i%2)*54,55+Math.floor(i/2)*56))+suite(6,i=>gr(141+(i%2)*38,36+Math.floor(i/2)*39,34,34,J,10,10))
    +suite(3,i=>gr(238+i*12,75,4,34,J,1,10))+suite(5,i=>r(290+(i%3)*12,86+Math.floor(i/3)*12,4.5,4.5,J,B1))
    +[[130,'+'],[224,'+'],[280,'+']].map(([x,s])=>T(x,210,s,14)).join(''),
    '4 gros cubes de mille, 6 plaques de cent, 3 barres de dix et 5 petits cubes : 4 635');
  const chiffreNombre=im(138,
    L(170,10,170,128,'#C9CCD6',2,'stroke-dasharray="5 5"')
    +T(85,22,'Le chiffre des centaines',11.5)+r(63,34,26,38,J,`rx="5" ${S}`)+chif('4635',128,62,26,26)+fleche(76,96,76,76,R)+T(85,116,'c’est 6',15,R)
    +T(255,22,'Le nombre de centaines',11.5)+r(207,34,52,38,J,`rx="5" ${S}`)+chif('46',246,62,26,26)+r(261,30,54,46,'#7C8796',`rx="6" ${S}`)+T(288,58,'caché',12,'#fff')+fleche(233,96,233,76,R)+T(255,116,'c’est 46',15,R),
    'Dans 4 635, le chiffre des centaines est 6 et le nombre de centaines est 46');
  const echange=im(202,
    suite(10,i=>gr(30+i*13,18,3.4,34,J,1,10))+T(90,74,'10 dizaines',13)+fleche(184,35,226,35,R)+gr(262,18,34,34,J,10,10)+T(279,74,'1 centaine',13,R)
    +filet(90)
    +suite(10,i=>gr(8+(i%5)*35,104+Math.floor(i/5)*35,32,32,J,10,10))+T(95,192,'10 centaines',13)+fleche(192,137,234,137,R)+gc(256,124,32,14)+T(279,192,'1 millier',13,R),
    'Dix barres de dix s’échangent contre une plaque de cent, dix plaques de cent contre un gros cube de mille');

  // ── 2. Comparer ──
  const signe=(x,y,s)=>`<path d="M${x+s*16} ${y-20}L${x-s*16} ${y}L${x+s*16} ${y+20}" fill="none" stroke="${R}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
  const tas=(x,y,n)=>bande(x,y,104,58)+suite(n,i=>jeton(x+(n>4?19:34)+(i%4)*(n>4?22:18),y+(n>4?18:29)+Math.floor(i/4)*22));
  const signes=im(200,
    [[8,3,8,1,'3 est plus petit que 8'],[106,8,3,-1,'8 est plus grand que 3']].map(([y,a,b,s,x])=>T(20,y+36,a,22)+tas(34,y,a)+signe(170,y+29,s)+tas(202,y,b)+T(321,y+36,b,22)+T(170,y+78,x,12.5)).join('')+filet(96),
    '3 jetons, signe plus petit que, 8 jetons ; puis 8 jetons, signe plus grand que, 3 jetons');
  const encadrer=im(192,
    p('M132 52H159L310 128H30Z',BP,'opacity=".7"')
    +droite(24,294,52,10,{0:'2 600',10:'2 700'})+point(153.6,52,'2 648')+T(252,24,'de 10 en 10',11,G)
    +droite(30,310,138,10,{0:'2 640',10:'2 650'},{b:16})+point(254,138,'2 648')+T(112,122,'de 1 en 1',11,G)
    +T(170,184,'2 640 &lt; 2 648 &lt; 2 650',14,R),
    'Le nombre 2 648 entre 2 600 et 2 700, puis, en agrandissant, entre 2 640 et 2 650');
  const dr4000=im(126,droite(24,294,72,10,{0:'4 000',10:'5 000'},{z:13})+suite(3,i=>fleche(24+27*i,64,24+27*(i+1),64,B,-9,1.8)+T(37.5+27*i,42,i+1,13,B))
    +C(105,72,5,R,'')+T(105,96,'4 300',14,R)+T(206,44,'3 sauts de 100',13,B)+T(170,119,'10 espaces entre 4 000 et 5 000',12),
    'Demi-droite graduée de 4 000 à 5 000 : trois sauts de 100 mènent à 4 300');

  // ── 3. Addition, soustraction ──
  const arret=(x,y,n,c=N,z=13)=>C(x,y,4.5,c,'')+T(x,y+22,n,z,c);
  const sauts=im(212,
    T(12,20,'54 + 29',14,N,'start')+L(12,76,330,76,N,2)+arret(40,76,'54')+arret(246,76,'83',R,15)+arret(300,76,'84',G)
    +fleche(40,69,300,69,B,-24)+T(160,37,'+ 30',13,B)+fleche(296,82,252,82,R,7,2)+T(273,106,'− 1',13,R)
    +filet(112)
    +T(12,130,'75 − 29',14,N,'start')+L(12,182,330,182,N,2)+arret(300,182,'75')+arret(94,182,'46',R,15)+arret(40,182,'45',G)
    +fleche(300,175,40,175,B,24)+T(180,143,'− 30',13,B)+fleche(44,188,88,188,R,-7,2)+T(67,209,'+ 1',13,R),
    'Ajouter 29 : un saut de 30 puis un pas en arrière. Soustraire 29 : un saut de 30 en arrière puis un pas en avant');
  const colonnes=(x,n,h)=>suite(n,i=>r(x+i*34,14,34,h,i%2?'#fff':'#E9F1FB')+T(x+17+i*34,28,'MCDU'[4-n+i],12,B));
  const posee=im(186,
    colonnes(104,4,150)+[0,1,2].map(i=>C(121+i*34,45,9,'#fff',`stroke="${R}" stroke-width="1.8"`)+T(121+i*34,49.5,'1',12,R)).join('')
    +chif('2586',223,80,34,22)+T(86,112,'+',22)+chif('1747',223,112,34,22)+L(78,122,244,122,N,2.5)+chif('4333',223,150,34,22,V)
    +fleche(210,177,118,177,G,0,2)+T(262,181,'je vais par là',11,G)
    +T(292,72,'6 + 7 = 13',12)+T(292,92,'j’écris 3',12,V)+T(292,112,'je retiens 1',12,R)+T(44,49,'retenues',11,R),
    'Addition posée 2 586 + 1 747 = 4 333 avec une retenue de 1 aux dizaines, aux centaines et aux milliers');
  const soustraction=im(186,
    colonnes(48,3,162)+['4','12','12'].map((s,i)=>T(65+i*34,52,s,16,R)).join('')+chif('532',133,82,34,22,G)+[0,1,2].map(i=>L(55+i*34,83,75+i*34,65,R,2.2)).join('')
    +T(32,114,'−',22)+chif('178',133,114,34,22)+L(28,124,156,124,N,2.5)+chif('354',133,154,34,22,V)
    +[['12 − 8 = 4',52],['12 − 7 = 5',98],['4 − 1 = 3',144]].map(([s,y],i)=>num(i+1,190,y)+T(208,y+5,s,15,N,'start')).join(''),
    'Soustraction posée 532 − 178 = 354 avec deux échanges');

  // ── 4. Tables ──
  const pts=(x,y,l,h,f,e=20)=>suite(l*h,i=>jeton(x+(i%l)*e,y+Math.floor(i/l)*e,f));
  const rangees=im(160,
    pts(30,24,5,4,J)+suite(4,i=>r(18,13.5+i*20,104,21,'none',`rx="9" stroke="${B}" stroke-width="1.6"`))+T(70,122,'4 rangées de 5',12.5,B)+T(70,146,'4 × 5 = 20',16)
    +T(170,64,'=',28,R)
    +pts(240,24,4,5,J)+suite(5,i=>r(228,13.5+i*20,84,21,'none',`rx="9" stroke="${B}" stroke-width="1.6"`))+T(270,131,'5 rangées de 4',12.5,B)+T(270,152,'5 × 4 = 20',16),
    'Quatre rangées de 5 jetons et cinq rangées de 4 jetons : 20 jetons à chaque fois');
  const paires=(x,n,f)=>suite(Math.ceil(n/2),i=>{const seul=i===(n-1)/2;return r(x+i*34,22,28,58,'#fff',`rx="12" stroke="${seul?R:V}" stroke-width="2" ${seul?'stroke-dasharray="4 3"':''}`)+jeton(x+14+i*34,37,f,9)+(seul?'':jeton(x+14+i*34,64,f,9));});
  const pairs=im(132,
    L(170,10,170,122,'#C9CCD6',2,'stroke-dasharray="5 5"')+paires(20,8,BP)+T(85,102,'8 est pair',15,V)+T(85,120,'tous ont un copain',11.5)
    +paires(192,7,OP)+T(257,102,'7 est impair',15,R)+T(257,120,'il en reste un tout seul',11.5),
    '8 jetons rangés par deux sans reste ; 7 jetons rangés par deux, il en reste un');
  const q6=(x,y,l,h,c,ly)=>grille(x,y,l,h,5.2,()=>c,'stroke="#4A4036" stroke-width=".6"')+T(x+l*2.6,ly,h+' × '+l,13);
  const soixante=im(160,
    q6(14,12,60,1,BP,34)+q6(14,50,30,2,OP,78)+q6(222,46,20,3,VP,78)+q6(14,100,15,4,J,146)+q6(130,96,12,5,'#E6D4F0',146)+q6(262,92,10,6,BP,146),
    'Six rectangles de 60 carreaux : 1 × 60, 2 × 30, 3 × 20, 4 × 15, 5 × 12, 6 × 10');

  // ── 5. Multiplication de tête ──
  const gn=(y,s,lab)=>{const q=[...s.padStart(4)];return T(14,y+23,lab,14,R,'start')+q.map((c,i)=>{const d=c==='2'||c==='3';return r(92+i*60,y,60,34,d?J:'#fff',S)+(c===' '?'':T(122+i*60,y+25,c,20,d?N:G));}).join('');};
  const fois10=im(170,
    ['milliers','centaines','dizaines','unités'].map((m,i)=>T(122+i*60,20,m,11)).join('')
    +gn(28,'23','23')+gn(72,'230','× 10')+gn(116,'2300','× 100')+T(212,165,'1 rang ou 2 rangs vers la gauche',11,B),
    'Le nombre 23 dans un tableau : les chiffres avancent de 1 rang avec × 10 et de 2 rangs avec × 100');
  const doubles=im(140,
    [[1,'37','1 × 37'],[2,'74','2 × 37'],[4,'148','4 × 37']].map(([k,v,l],i)=>{const y=12+i*44;
      return T(64,y+21,l,13,N,'end')+suite(k,j=>bloc(74+j*52,y,52,30,j<k/2||k===1?BP:OP,'37',13))+T(74+k*52+22,y+21,v,16,R)+(i?T(44,y-5,'↓ × 2',12,B):'');}).join(''),
    'Barres : 37, puis le double 74, puis encore le double 148');
  const coupe=im(232,
    grille(74,10,7,20,9,()=>OP,'stroke="#B77A45" stroke-width=".7"')+r(74,10,63,180,'none',S)
    +grille(74,196,7,3,9,()=>BP,'stroke="#4A7DB5" stroke-width=".7"')+r(74,196,63,27,'none',S)
    +T(36,98,'20',16,OT)+T(36,113,'rangées',11)+T(36,207,'3',16,B)+T(36,221,'rangées',11)
    +T(240,104,'20 × 7 = 140',16,OT)+T(240,215,'3 × 7 = 21',16,B)+T(240,150,'140 + 21 = 161',16,R)+T(240,40,'23 rangées',12.5)+T(240,56,'de 7 carreaux',12.5),
    'Un rectangle de 23 rangées de 7 carreaux coupé en 20 rangées et 3 rangées');

  // ── 6. Multiplication posée ──
  const fois3=im(150,
    C(116,22,9,'#fff',`stroke="${R}" stroke-width="1.8"`)+T(116,26.5,'1',12,R)+T(52,26,'retenue',11,R)
    +chif('124',146,56,30,23)+T(82,86,'×',20)+T(146,86,'3',23,B)+L(66,96,164,96,N,2.5)+chif('372',146,126,30,23,V)
    +[['3 × 4 = 12',34],['3 × 2 + 1 = 7',78],['3 × 1 = 3',122]].map(([s,y],i)=>num(i+1,198,y)+T(214,y+5,s,14,N,'start')).join(''),
    'Multiplication posée 124 × 3 = 372, avec une retenue de 1 au-dessus des dizaines');
  const fois16=im(190,
    chif('548',206,34,30,23)+T(116,64,'×',20)+T(176,64,'1',23,OT)+T(206,64,'6',23,B)+L(92,74,222,74,N,2.5)
    +chif('3288',206,104,30,23,B)+chif('548',176,136,30,23,OT)+C(206,128,12,'#fff',`stroke="${R}" stroke-width="2"`)+T(206,136,'0',23,R)+T(90,136,'+',20)+L(80,146,222,146,N,2.5)+chif('8768',206,176,30,23,V)
    +T(232,103,'548 × 6',13,B,'start')+T(232,135,'548 × 10',13,OT,'start')
    +T(40,112,'un 0, car',11,R)+T(40,126,'ce sont des',11,R)+T(40,140,'dizaines',11,R),
    'Multiplication posée 548 × 16 : 3 288, puis 5 480, somme 8 768');
  const proche=im(146,
    droite(28,304,66,6,{0:'0',1:'10',2:'20',3:'30',4:'40',5:'50',6:'60'},{z:13,b:16})
    +[[23,20,B],[47,50,OT]].map(([a,d,c])=>C(28+a*4.6,66,5,c,'')+T(28+a*4.6,34,a,16,c)+fleche(28+a*4.6,40,28+d*4.6,58,c,0,2)).join('')
    +T(170,114,'50 × 20 = 1 000',16,R)+T(170,136,'47 × 23 = 1 081 : c’est possible',13,V),
    'Sur une demi-droite graduée, 23 est proche de 20 et 47 est proche de 50');

  // ── 7. Division ──
  const partage=im(160,
    suite(4,i=>{const x=46+i*83;return perso(x,62,[BP,OP,VP,J][i])+r(x-34,70,68,46,'#fff',`rx="10" stroke="${B}" stroke-width="2"`)+suite(6,j=>jeton(x-20+(j%3)*20,82+Math.floor(j/3)*21,BP));})
    +T(170,146,'24 ÷ 4 = 6 billes chacun',16,R),
    'Quatre enfants ont chacun 6 billes : 24 billes partagées en 4');
  const oeuf=(x,y,f='#F3D9B8')=>`<ellipse cx="${x}" cy="${y}" rx="6.5" ry="8" fill="${f}" ${B1}/>`;
  const boite=(x,y,n)=>r(x,y,62,46,'#B9C2CC',`rx="6" ${S}`)+suite(6,i=>{const a=x+12+(i%3)*19,b=y+13+Math.floor(i/3)*20;return i<n?oeuf(a,b):`<ellipse cx="${a}" cy="${b}" rx="6.5" ry="8" fill="#8D98A5"/>`;});
  const boites=im(106,
    suite(5,i=>boite(7+i*66,12,6)+T(38+i*66,74,i+1,13,B))+T(170,98,'30 ÷ 6 = 5 boîtes',16,R),
    'Trente œufs rangés dans 5 boîtes de 6');
  const bonbon=(x,y)=>p(`M${x-5} ${y}L${x-11} ${y-5}V${y+5}ZM${x+5} ${y}L${x+11} ${y-5}V${y+5}Z`,'#F0A3A0',B1)+C(x,y,6,'#E2574C',B1);
  const reste=im(146,
    suite(3,i=>{const x=10+i*82;return p(`M${x+4} 22L${x} 14H${x+74}L${x+70} 22Q${x+78} 84 ${x+68} 84H${x+6}Q${x-4} 84 ${x+4} 22Z`,'#FFF4CF',S)+[[20,36],[54,36],[37,52],[20,69],[54,69]].map(([a,d])=>bonbon(x+a,d)).join('')+T(x+37,104,'5',14,B);})
    +r(262,22,68,62,'none',`rx="10" stroke="${R}" stroke-width="2" stroke-dasharray="5 4"`)+bonbon(280,53)+bonbon(312,53)+T(296,104,'reste 2',14,R)
    +T(170,134,'17 = 3 × 5 + 2',18),
    '17 bonbons : 3 sachets de 5 bonbons et 2 bonbons qui restent');

  // ── 8. Problèmes additifs ──
  const tout=im(146,
    bloc(20,14,300,32,J,'le tout : 1 450 livres',14)+bloc(20,46,203,32,BP,'980 romans',14)+bloc(223,46,97,32,'#fff','? BD',15)
    +fleche(271,84,271,102,R)+T(170,126,'1 450 − 980 = 470 BD',16,R),
    'Schéma en barres : le tout 1 450 livres, une partie de 980 romans, une partie inconnue de BD');
  const wagon=(x,s,f)=>r(x,46,108,48,f,`rx="8" ${S}`)+r(x+10,54,88,26,'#fff',S)+[24,84].map(a=>C(x+a,97,8,'#7C8796')).join('')+T(x+54,73,s,17);
  const train=im(176,
    L(8,106,332,106,'#7C8796',3)+wagon(14,'?',OP)+wagon(218,'120',BP)+T(68,36,'avant',13)+T(272,36,'après',13)
    +fleche(128,60,212,60,B)+T(170,40,'45 descendent',11)+T(170,54,'− 45',14,B)+fleche(212,88,128,88,R)+T(170,82,'+ 45',14,R)
    +T(170,134,'Pour retrouver l’avant, je reviens :',12.5)+T(170,160,'120 + 45 = 165 voyageurs',16,R),
    'Un wagon avant avec un nombre inconnu, 45 voyageurs descendent, il en reste 120 ; on revient en ajoutant 45');
  const immeuble=(x,h,f,s)=>r(x,178-h,56,h,f,S)+suite(Math.floor((h-16)/18),j=>suite(3,i=>r(x+8+i*15,188-h+j*18,10,10,'#FFF4CF',B1)))+T(x+28,196,s,15);
  const tours=im(204,
    L(10,178,330,178,N,2.5)+immeuble(40,162,BP,'324 m')+immeuble(130,105,OP,'210 m')+r(130,16,56,57,'none',`stroke="${R}" stroke-width="2" stroke-dasharray="5 4"`)+T(158,49,'?',20,R)
    +`<path d="M192 16h8v57h-8M200 44.5h8" fill="none" stroke="${R}" stroke-width="2"/>`+T(270,36,'l’écart',13,R)+T(270,58,'324 − 210',14)+T(270,80,'= 114 m',16,R),
    'Une tour de 324 m et une tour de 210 m : l’écart est de 114 m');

  // ── 9. Problèmes multiplicatifs ──
  const parts=im(262,
    T(14,20,'Je cherche le tout',12.5,B,'start')+accol(20,320,40,-1)+T(170,24,'?',15,R)+suite(4,i=>bloc(20+i*75,42,75,26,BP,'9',14))+T(320,20,'4 × 9 = 36',13,R,'end')
    +filet(80)+T(14,98,'Je cherche une part',12.5,B,'start')+T(320,98,'72 ÷ 6 = 12',13,R,'end')+bloc(20,106,300,24,J,'72 €',13)+suite(6,i=>bloc(20+i*50,130,50,26,i?'#fff':OP,i?'':'?',15))
    +filet(168)+T(14,186,'Je cherche le nombre de parts',12.5,B,'start')+T(320,186,'35 ÷ 5 = 7',13,R,'end')+bloc(20,194,300,24,J,'35 élèves',13)+bloc(20,218,43,26,VP,'5',14)+bloc(63,218,43,26,VP,'5',14)+r(106,218,214,26,'#fff',S)+T(213,235,'combien de fois 5 ?',12.5),
    'Trois schémas en barres : chercher le tout, chercher une part, chercher le nombre de parts');
  const fois=im(214,
    T(12,26,'casque',12,N,'start')+bloc(84,10,58,26,BP,'32 €',13)+T(12,60,'trottinette',12,N,'start')+suite(4,i=>bloc(84+i*58,44,58,26,BP,'32 €',13))
    +T(200,28,'4 fois plus',13,B,'start')+T(170,92,'4 × 32 = 128 €',15,R)+filet(106)
    +T(12,132,'corde',12,N,'start')+suite(5,i=>r(84+i*46.4,116,46.4,26,OP,S))+T(200,134,'40 m',14)+T(12,166,'ficelle',12,N,'start')+bloc(84,150,46.4,26,OP,'?',15)
    +T(200,168,'5 fois moins',13,OT,'start')+T(170,200,'40 ÷ 5 = 8 m',15,R),
    'Quatre fois plus que 32 euros : quatre barres de 32. Cinq fois moins que 40 m : une part sur cinq');
  const tee=(x,y,c)=>p(`M${x-7} ${y}L${x-15} ${y+6}L${x-11} ${y+13}L${x-8} ${y+11}V${y+25}H${x+8}V${y+11}L${x+11} ${y+13}L${x+15} ${y+6}L${x+7} ${y}Q${x} ${y+6} ${x-7} ${y}Z`,c,S);
  const pant=(x,y,c)=>p(`M${x-9} ${y}H${x+9}L${x+11} ${y+28}H${x+3}L${x} ${y+10}L${x-3} ${y+28}H${x-11}Z`,c,S);
  const chap=(x,y,c)=>p(`M${x-18} ${y+16}H${x+18}V${y+11}H${x+11}V${y-6}H${x-11}V${y+11}H${x-18}Z`,c,S);
  const arbreC=im(206,
    suite(2,i=>suite(3,j=>{const k=i*3+j,x=28.5+k*56.6,h=85+i*170;return L(h,34,x,62,G,1.8)+suite(2,m=>L(x,88,x-14.1+m*28.3,116,G,1.8));}))
    +suite(2,i=>chap(85+i*170,16,[N,'#9A6B3F'][i]))+suite(6,i=>tee(+(28.5+i*56.6).toFixed(1),64,['#E2574C',J,'#6BB36E'][i%3]))
    +suite(12,i=>pant(+(14.4+i*28.3).toFixed(1),118,['#5B7DB5','#9DA3AE'][i%2])+T(+(14.4+i*28.3).toFixed(1),162,i+1,13,B))
    +T(170,194,'2 × 3 × 2 = 12 costumes',16,R),
    'Arbre : de chacun des 2 chapeaux partent 3 T-shirts, de chaque T-shirt partent 2 pantalons, soit 12 costumes');

  // ── 10. Fractions ──
  const tarte=im(150,
    disque(82,76,58,4,3,'#E9A65A')+T(190,66,'3',34)+L(170,76,210,76,N,3)+T(190,114,'4',34)
    +T(222,50,'numérateur :',12,R,'start')+T(222,65,'3 parts prises',11.5,N,'start')+T(222,94,'dénominateur :',12,B,'start')+T(222,109,'4 parts égales',11.5,N,'start'),
    'Une tarte partagée en 4 parts égales, 3 parts sont coloriées : trois quarts');
  const demiQuarts=im(160,
    disque(84,64,50,2,1,'#E9A65A')+disque(256,64,50,4,2,'#E9A65A')+T(170,74,'=',30,R)+fr(84,138,'1','2',17)+fr(256,138,'2','4',17)+T(170,144,'=',22,R),
    'Une demi-tarte et deux quarts de la même tarte : autant de tarte');
  const bandes=im(164,
    barre(20,16,240,34,4,3,BP)+fr(302,33,'3','4',19)+barre(20,98,240,34,8,6,BP)+fr(302,115,'6','8',19)
    +L(200,8,200,140,R,2.5,'stroke-dasharray="6 4"')+T(104,79,'je coupe chaque part en 2',12)+[50,110,170].map(x=>fleche(x,84,x,96,G,0,1.6)).join('')+T(302,80,'=',22,R)+T(140,157,'même longueur coloriée',12.5,R),
    'Une bande avec 3 quarts coloriés ; la même bande coupée en 8 a 6 huitièmes coloriés : même longueur');

  // ── 11. Mesure avec des fractions ──
  const pliage=im(194,
    barre(30,14,280,26,1,1,J)+T(170,32,'1 unité',13)+T(170,59,'je plie en 2',12,B)+barre(30,68,280,26,2,2,J)+T(170,113,'je plie encore en 2',12,B)+barre(30,122,280,26,4,4,J)
    +suite(5,i=>L(30+i*70,122,30+i*70,154,R,2.5))+T(30,174,'0',15)+[1,2,3].map(i=>fr(30+i*70,172,String(i),'4',14)).join('')+T(310,174,'1',15),
    'Une bande d’une unité pliée en 2, puis encore en 2 : on obtient 4 quarts');
  const mesure=im(134,
    L(10,26,244,26,O,7)+[10,244].map(x=>L(x,16,x,84,R,1.6,'stroke-dasharray="4 3"')).join('')+T(127,16,'segment à mesurer',12,OT)
    +[[10,1],[114,1],[218,0]].map(([x,a])=>barre(x,46,104,26,4,a?4:1,a?BP:OP)).join('')+T(62,92,'1 unité',12.5,B)+T(166,92,'1 unité',12.5,B)+fr(231,98,'1','4',14,OT)
    +T(146,126,'2 unités + 1/4 d’unité',15,R)+suite(2,i=>L(114+i*104,42,114+i*104,76,N,3)),
    'Un segment mesuré avec une bande : 2 unités entières et un quart d’unité');
  const ranger=im(158,
    droite(30,290,88,10,{0:'0',10:'1'},{z:15,b:20})+[[2,'1','5',B],[5,'1','2',OT],[7,'7','10',V]].map(([k,a,b,c])=>{const x=30+26*k;return fr(x,28,a,b,16,c)+fleche(x,52,x,80,c)+fr(x,116,String(k),'10',13,N);}).join('')
    +T(170,152,'1/5 &lt; 1/2 &lt; 7/10',15,R),
    'Règle en dixièmes : 1/5 est sur 2/10, 1/2 est sur 5/10, 7/10 est plus loin');

  // ── 12. Calcul de fractions ──
  const tiersQuart=im(162,
    disque(84,62,50,3,1,OP)+disque(256,62,50,4,1,BP)+signe(170,62,-1)+fr(84,138,'1','3',17)+fr(256,138,'1','4',17)+T(170,138,'grande part',11)+T(170,152,'ou petite part',11),
    'Un tiers de tarte est plus gros qu’un quart de la même tarte');
  const meme=im(146,
    r(20,14,60,36,OP,S)+r(80,14,60,36,BP,S)+r(140,14,60,36,BP,S)+r(200,14,60,36,'#fff',S)+T(300,37,'quarts',12,G)
    +fr(50,82,'1','4',19,OT)+T(95,89,'+',20)+fr(140,82,'2','4',19,B)+T(188,89,'=',20)+fr(232,82,'3','4',19,R)
    +T(170,124,'1 quart + 2 quarts = 3 quarts',14)+T(170,141,'Le bas ne change pas.',12,R),
    'Une bande en quarts : 1 quart et 2 quarts font 3 quarts');
  const diff=im(196,
    barre(20,14,160,30,2,1,OP)+fr(206,29,'1','2',15,OT)+fleche(60,48,60,66,R)+T(76,62,'je coupe en quarts',12,R,'start')+barre(20,70,160,30,4,2,OP)+fr(206,85,'2','4',15,OT)
    +T(232,92,'+',20)+r(254,70,40,30,BP,S)+fr(314,85,'1','4',15,B)
    +filet(114)+r(20,126,80,30,OP,S)+r(100,126,40,30,BP,S)+r(140,126,40,30,'#fff',S)+T(232,148,'=',20)+fr(262,141,'3','4',20,R)+T(170,185,'2 quarts + 1 quart = 3 quarts',14),
    'Un demi devient deux quarts ; deux quarts plus un quart font trois quarts');

  // ── 13. Longueurs ──
  const regle=im(132,
    L(20,30,250.4,30,O,6)+L(20,18,20,62,R,1.8,'stroke-dasharray="4 3"')+L(250.4,18,250.4,62,R,1.8,'stroke-dasharray="4 3"')
    +r(8,50,324,38,'#F7E3A6',S)+suite(91,i=>{const x=+(20+i*3.2).toFixed(1);return L(x,50,x,i%10?(i%5?56:60):65,N,i%10?.7:1.8);})+suite(10,i=>T(20+i*32,81,i,13))
    +T(135,20,'72 mm',15,R)+accol(20,244,94,1,B)+T(132,122,'7 cm',14,B)+accol(244,250.4,94,1,R)+T(262,122,'et 2 mm',14,R),
    'Un segment posé sur une règle, du 0 jusqu’à 2 petits traits après le 7 : 7 cm et 2 mm');
  const tx=100+29/12*22,ty=70-1.7775*22,col=[['3 cm',3,B],['4 cm',4,V],['6 cm',6,OT]];
  const deroule=im(160,
    L(100,70,tx.toFixed(1),ty.toFixed(1),B,5,'stroke-linecap="round"')+L(tx.toFixed(1),ty.toFixed(1),232,70,V,5,'stroke-linecap="round"')+L(100,70,232,70,OT,5,'stroke-linecap="round"')
    +T(104,46,'3 cm',13,B)+T(214,46,'4 cm',13,V)+T(166,89,'6 cm',13,OT)
    +[[27,66,B,'3'],[93,88,V,'4'],[181,132,OT,'6']].map(([x,w,c,s])=>L(x,112,x+w,112,c,6)+T(x+w/2,104,s,13,c)).join('')+[27,93,181,313].map(x=>L(x,106,x,118,N,2)).join('')
    +T(170,146,'3 + 4 + 6 = 13 cm',16,R),
    'Un triangle de côtés 3, 4 et 6 cm : ses côtés mis bout à bout mesurent 13 cm');

  // ── 14. Masses, contenances ──
  const bal=(cx,d)=>p(`M${cx-34} 136H${cx+34}L${cx+24} 124H${cx-24}Z`,'#9A6B3F',S)+r(cx-4,92,8,34,'#9A6B3F',S)+L(cx-46,96+d,cx+46,96-d,'#4A4036',5)+C(cx,96,5,J)
    +[[-46,d],[46,-d]].map(([a,e])=>L(cx+a,96+e,cx+a,84+e,'#4A4036',3)+p(`M${cx+a-32} ${78+e}H${cx+a+32}Q${cx+a+26} ${86+e} ${cx+a} ${86+e}Q${cx+a-26} ${86+e} ${cx+a-32} ${78+e}Z`,'#BFC6D1',S)).join('');
  const balances=im(186,
    L(170,10,170,178,'#C9CCD6',2,'stroke-dasharray="5 5"')
    +bal(86,13)+C(40,80,11,'#9DA3AE')+`<path d="M31 76Q40 70 49 76M30 82Q40 76 50 82" fill="none" stroke="#4A4036" stroke-width="1"/>`+C(132,39,26,'#F3C9C5')+`<path d="M132 13Q118 39 132 65M132 13Q146 39 132 65M106 39H158" fill="none" stroke="#4A4036" stroke-width="1"/>`
    +T(40,54,'boule',11)+T(80,22,'ballon',11)+T(86,156,'Plus bas :',12)+T(86,173,'plus lourd',14,R)
    +bal(254,0)+r(197,42,22,36,BP,`rx="3" ${S}`)+r(203,32,10,10,BP,S)+T(208,24,'1 L d’eau',11)+p('M284 78V54H292V46H308V54H316V78Z','#E0B84A',S)+T(300,71,'1 kg',11)
    +T(254,156,'Même niveau :',12)+T(254,173,'même masse',14,V),
    'Balance : la petite boule de pétanque, plus lourde, est plus bas que le gros ballon. Autre balance en équilibre : 1 litre d’eau et 1 kilogramme');
  const verre=(x,y)=>p(`M${x+2} ${y+12}H${x+30}L${x+27} ${y+46}H${x+5}Z`,'#F6B04C')+`<path d="M${x} ${y}L${x+5} ${y+46}H${x+27}L${x+32} ${y}" fill="none" ${S}/>`+T(x+16,y+33,'20',13);
  const verres=im(146,
    p('M30 12H46V28Q62 36 62 50V104H14V50Q14 36 30 28Z','#F6B04C',S)+T(38,70,'1 L',16)+T(38,124,'100 cL',13,B)+fleche(70,74,92,74,R)
    +suite(5,i=>verre(100+i*47,54)+T(116+i*47,46,i+1,13,B))+T(216,124,'5 verres de 20 cL',13)+T(170,142,'5 × 20 = 100 cL = 1 L',13,R),
    'Une bouteille de 1 litre remplit 5 verres de 20 centilitres');

  // ── 15. Monnaie ──
  const ce='#D9A066',eu='#F4CE5E';
  const piece=(x,y,s,q,f,z=11)=>C(x,y,q,f)+C(x,y,s==='1 €'?q*.78:q-2.5,s==='1 €'?'#E3E5EA':'none','stroke="#4A4036" stroke-width=".7"')+T(x,y+z*.36,s,z);
  const change=im(190,
    suite(10,i=>piece(24+(i%5)*33,24+Math.floor(i/5)*33,'10 c',14.5,eu,10))+fleche(176,40,222,40,R)+piece(272,40,'1 €',23,eu,16)+T(90,88,'10 pièces de 10 centimes',11.5)+T(272,88,'1 euro',13,R)
    +filet(98)+suite(10,i=>piece(24+(i%5)*33,120+Math.floor(i/5)*33,'1 €',14.5,eu,10))+fleche(176,136,222,136,R)+r(230,116,86,42,'#F3C9C5',`rx="3" ${S}`)+T(273,143,'10 €',17)+T(90,184,'10 pièces de 1 euro',11.5)+T(272,184,'10 euros',13,R),
    'Dix pièces de 10 centimes valent 1 euro ; dix pièces de 1 euro valent 10 euros');
  const prix=im(176,
    suite(3,i=>piece(34+i*46,32,'1 €',20,eu,14))+piece(206,32,'20 c',19,eu,12)+piece(250,32,'20 c',19,eu,12)+piece(292,32,'5 c',17,ce,12)
    +T(80,72,'3 euros',13,B)+T(250,72,'45 centimes',13,OT)+fleche(84,80,128,102,B)+fleche(246,80,202,102,OT)
    +T(126,142,'3',40,B)+T(151,142,',',40,R)+T(190,142,'45',40,OT)+T(242,142,'€',32)+T(151,168,'la virgule sépare les euros et les centimes',11.5,R),
    '3 pièces de 1 euro, deux pièces de 20 centimes et une de 5 centimes : 3,45 euros');
  const rendre=im(136,
    L(16,74,324,74,N,2.5)+[[40,'3,68 €'],[97.6,'4 €'],[277.6,'5 €']].map(([x,s],i)=>L(x,65,x,83,N,2.5)+T(x,100,s,13,i===1?N:R)).join('')
    +fleche(40,62,97.6,62,B,-9)+T(69,38,'32 c',14,B)+fleche(97.6,62,277.6,62,V,-16)+T(188,26,'1 €',15,V)+T(40,116,'le prix',11)+T(277.6,116,'je donne',11)
    +T(160,130,'On me rend 1,32 €',15,R),
    'Du prix 3,68 euros à 4 euros il y a 32 centimes, de 4 à 5 euros il y a 1 euro : on rend 1,32 euro');

  // ── 16. Heure et durées ──
  const horloge=(cx,cy,q,h,m,min)=>{const z=q>50?14:10.5,H=pol(cx,cy,q*(q>50?.42:.35),(h%12+m/60)*30),M=pol(cx,cy,q*(q>50?.62:.56),m*6);
    return C(cx,cy,q,'#fff',`stroke="#4A4036" stroke-width="3"`)+suite(60,i=>{const a=pol(cx,cy,q-2,i*6),b=pol(cx,cy,q-(i%5?5:8),i*6);return q>50||i%5===0?L(a[0],a[1],b[0],b[1],N,i%5?.8:2):'';})
    +suite(12,i=>{const a=pol(cx,cy,q-(q>50?18:14),(i+1)*30);return T(a[0],+(a[1]+z*.36).toFixed(1),i+1,z);})
    +(min?suite(12,i=>{const a=pol(cx,cy,q+12,(i+1)*30);return T(a[0],+(a[1]+4).toFixed(1),(i+1)*5%60,11,B);}):'')
    +L(cx,cy,M[0],M[1],B,q>50?4:3,'stroke-linecap="round"')+L(cx,cy,H[0],H[1],R,q>50?7:5,'stroke-linecap="round"')+C(cx,cy,q>50?5:3.5,N,'');};
  const trois=im(156,
    [[60,5,15,'5 h 15','et quart'],[170,2,30,'2 h 30','et demie'],[280,7,45,'7 h 45','moins le quart']].map(([x,h,m,s,d])=>horloge(x,56,46,h,m)+T(x,124,s,17,R)+T(x,143,d,12)).join(''),
    'Trois horloges : 5 h 15, 2 h 30 et 7 h 45');
  const quarts=im(136,
    [[15,'15 min','un quart','d’heure'],[30,'30 min','une demi-','heure'],[45,'45 min','trois quarts','d’heure'],[60,'60 min','une heure','entière']].map(([m,a,b,c],i)=>{const x=44+i*84;
      return C(x,46,36,m===60?J:'#fff')+(m<60?secteur(x,46,36,0,m*6,J):'')+suite(12,k=>{const u=pol(x,46,36,k*30),v=pol(x,46,31,k*30);return L(u[0],u[1],v[0],v[1],N,1.8);})+T(x,100,a,14,R)+T(x,116,b,11.5)+T(x,130,c,11.5);}).join(''),
    'Quatre cadrans : la grande aiguille parcourt un quart de tour en 15 minutes, un demi-tour en 30, trois quarts en 45, un tour en 60');
  const hx=m=>40+(m-520)*2.7;
  const ligne=im(146,
    L(14,78,326,78,N,2.5)+[520,540,600,615].map(m=>L(hx(m),70,hx(m),86,N,2.5)).join('')
    +fleche(hx(520),68,hx(540),68,R,-9,2.2)+T(hx(530),44,'20 min',13,R)+fleche(hx(540),68,hx(600),68,B,-17,2.5)+T(hx(570),34,'1 h',16,B)+fleche(hx(600),68,hx(615),68,V,-8,2.2)+T(hx(607.5),44,'15 min',13,V)
    +T(hx(520),102,'8 h 40',13)+T(hx(540),102,'9 h',13)+T(hx(600)-4,102,'10 h',13)+T(hx(615)+4,102,'10 h 15',13)
    +T(170,134,'20 min + 1 h + 15 min = 1 h 35 min',14.5,R),
    'Ligne du temps de 8 h 40 à 10 h 15 : sauts de 20 min, 1 h et 15 min, total 1 h 35 min');

  // ── 17. Figures planes ──
  const ang=(x,y,a,l,c=B)=>{const e=pol(x,y,l,90-a),s=pol(x,y,Math.min(20,l*.5),90-a),q=Math.min(20,l*.5);return p(`M${x} ${y}H${x+q}A${q} ${q} 0 0 0 ${s[0]} ${s[1]}Z`,J)+L(x+l,y,x,y,c,3)+L(x,y,e[0],e[1],c,3)+C(x,y,3.5,N,'');};
  const coin=(x,y)=>r(x,y-50,50,50,'#fff',`stroke="${G}" stroke-width="1.3" stroke-dasharray="4 3"`);
  const angles=im(124,
    coin(28,80)+ang(28,80,45,62)+coin(140,80)+r(140,66,14,14,J,`stroke="${R}" stroke-width="2"`)+L(202,80,140,80,B,3)+L(140,80,140,18,B,3)+C(140,80,3.5,N,'')+coin(266,80)+ang(266,80,130,58)
    +T(56,101,'aigu',15)+T(56,117,'plus fermé',12)+T(168,101,'droit',15)+T(168,117,'coin de feuille',12)+T(276,101,'obtus',15)+T(276,117,'plus ouvert',12),
    'Angle aigu, angle droit et angle obtus comparés au coin d’une feuille');
  const cotes=(a,n)=>a.map((q,i)=>marque(...q,...a[(i+1)%a.length],n[i])).join('');
  const figures=im(244,
    r(52,16,66,66,BP,S)+cotes([[52,16],[118,16],[118,82],[52,82]],[1,1,1,1])+carre(52,16,1,1)+carre(118,16,-1,1)+carre(52,82,1,-1)+carre(118,82,-1,-1)+T(85,106,'carré',14)
    +r(200,26,110,50,VP,S)+cotes([[200,26],[310,26],[310,76],[200,76]],[2,1,2,1])+carre(200,26,1,1)+carre(310,26,-1,1)+carre(200,76,1,-1)+carre(310,76,-1,-1)+T(255,106,'rectangle',14)
    +p('M85 128L129 166L85 204L41 166Z',OP,S)+cotes([[85,128],[129,166],[85,204],[41,166]],[1,1,1,1])+T(85,230,'losange',14)
    +p('M210 134V200H312Z',J,S)+carre(210,200,1,-1,11)+T(256,230,'triangle rectangle',14),
    'Carré, rectangle, losange et triangle rectangle avec leurs codages');
  const dR=pol(96,92,66,55),d1=pol(96,92,66,100),d2=pol(96,92,66,280);
  const cercle=im(184,
    C(96,92,66,'#E3EEFB',`stroke="${B}" stroke-width="3.5"`)+L(d1[0],d1[1],d2[0],d2[1],O,3.5)+L(96,92,dR[0],dR[1],R,3.5)+C(96,92,4.5,N,'')
    +num(1,90,112)+num(2,118,62)+num(3,52,72)+num(4,96,26)+num(5,92,142)
    +T(254,56,'rayon',14,R)+bloc(219,64,66,18,'#F3C9C5','',10)+T(254,112,'diamètre',14,'#9A4A0E')+r(188,120,66,18,OP,S)+r(254,120,66,18,OP,S)+T(254,160,'= 2 rayons',13),
    'Un cercle avec son centre, un rayon, un diamètre qui passe par le centre et le disque coloré');

  // ── 18. Solides ──
  const di=(d)=>`<path d="${d}" fill="none" stroke="#4A4036" stroke-width="1.3" stroke-dasharray="4 3"/>`;
  const pave=(x,y,a,b,d,c,cc,cf,cache=true)=>p(`M${x} ${y}l${d} ${-d}h${a}l${-d} ${d}Z`,cc,S)+p(`M${x+a} ${y}l${d} ${-d}v${b}l${-d} ${d}Z`,cf,S)+r(x,y,a,b,c,S)+(cache?di(`M${x} ${y+b}l${d} ${-d}V${y-d}M${x+d} ${y+b-d}h${a}`):'');
  const solides=im(212,
    pave(28,34,46,46,18,'#CFE0F5','#E6F0FB','#A9C6E8')+T(60,104,'cube',13)+pave(126,46,76,34,18,VP,'#E6F5E6','#A3CFA8')+T(172,104,'pavé',13)
    +p('M246 80L278 20L296 80Z',OP,S)+p('M296 80L278 20L314 62Z','#F0B582',S)+di('M246 80L264 62H314M264 62L278 20')+T(280,104,'pyramide',13)
    +p('M34 130V174A24 8 0 0 0 82 174V130Z','#E6D4F0',S)+`<ellipse cx="58" cy="130" rx="24" ry="8" fill="#F3EAF8" ${S}/>`+di('M34 174A24 8 0 0 1 82 174')+T(58,202,'cylindre',13)
    +p('M146 174L172 118L198 174A26 8 0 0 1 146 174Z','#F8CFCB',S)+di('M146 174A26 8 0 0 1 198 174')+T(172,202,'cône',13)
    +C(280,152,30,'#CDEBEA')+`<path d="M250 152A30 9 0 0 0 310 152" fill="none" ${S}/>`+di('M250 152A30 9 0 0 1 310 152')+T(280,202,'boule',13),
    'Cube, pavé, pyramide, cylindre, cône et boule en perspective');
  // Cube en fil de fer avec 4 arêtes épaisses
  const fil=(x,y,a,d,g)=>{const A=[x,y],B2=[x+a,y],C2=[x+a+d,y-d],D=[x+d,y-d],bas=q=>[q[0],q[1]+a],h=[A,B2,C2,D],e=g==='haut'?h.map((q,i)=>[q,h[(i+1)%4]]):g==='bas'?h.map((q,i)=>[bas(q),bas(h[(i+1)%4])]):h.map(q=>[q,bas(q)]);
    return pave(x,y,a,a,d,'#fff','#fff','#fff')+e.map(([u,v])=>L(...u,...v,R,4,'stroke-linecap="round"')).join('');};
  const aretes=im(246,
    pave(36,46,76,76,28,BP,'#E6F0FB','#A9C6E8')+num(1,88,70)+num(2,36,84)+num(3,140,18)
    +[['6 faces',44,B],['12 arêtes',74,R],['8 sommets',104,V]].map(([s,y,c])=>T(196,y,s,17,c,'start')).join('')
    +filet(138)+[['haut','4 en haut'],['bas','4 en bas'],['debout','4 debout']].map(([g,s],i)=>fil(30+i*106,166,44,16,g)+T(60+i*106,232,s,13,R)).join('')+T(115,200,'+',20)+T(221,200,'+',20),
    'Un cube : une face, une arête et un sommet numérotés. Les 12 arêtes : 4 en haut, 4 en bas, 4 debout');
  const ca=(x,y,c,s)=>r(x,y,34,34,c,S)+T(x+17,y+22,s,15);
  const patron=im(220,
    ca(14,56,BP,'A')+ca(48,56,OP,'B')+ca(82,56,BP,'A')+ca(116,56,OP,'B')+ca(48,22,VP,'C')+ca(48,90,VP,'C')
    +T(82,16,'✓ C’est un patron du cube',12,V)
    +fleche(162,73,206,73,N)+T(184,64,'je plie',11)+pave(226,52,50,50,20,OP,VP,BP,false)+T(251,84,'B',16)+T(261,46,'C',13)+T(286,72,'A',14)
    +T(82,142,'Même lettre : faces opposées',11)+L(10,152,330,152,'#C9CCD6',1.5)
    +T(170,171,'✗ Une ligne de 6 carrés : pas un patron',12,R)+suite(6,i=>r(86+i*28,180,28,28,i<4?'#fff':'#F3C9C5',S)+T(100+i*28,199,i<4?i+1:'✗',13,i<4?N:R)),
    'Patron du cube : une ligne de 4 carrés, un carré au-dessus, un carré au-dessous. Une ligne de 6 carrés n’est pas un patron');

  // ── 19. Symétrie ──
  const ax=(x1,y1,x2,y2)=>L(x1,y1,x2,y2,R,2,'stroke-dasharray="6 4"');
  const axes=im(236,
    p('M85 82C40 52 46 18 66 18C77 18 83 26 85 34C87 26 93 18 104 18C124 18 130 52 85 82Z','#F3C9C5',S)+ax(85,10,85,92)+T(85,110,'cœur : 1 axe',13)
    +r(206,26,98,52,VP,S)+ax(255,14,255,90)+ax(194,52,316,52)+T(255,110,'rectangle : 2 axes',13)
    +p('M85 130L119 170L85 210L51 170Z',OP,S)+ax(85,122,85,218)+ax(41,170,129,170)+T(85,233,'losange : 2 axes',13)
    +r(223,138,64,64,BP,S)+ax(255,126,255,214)+ax(211,170,299,170)+ax(215,130,295,210)+ax(295,130,215,210)+T(255,233,'carré : 4 axes',13),
    'Axes de symétrie : cœur 1, rectangle 2, losange 2, carré 4');
  const k=26,toit=im(184,
    grille(40,18,10,5,k,()=>'#fff','stroke="#CBD1DE" stroke-width="1"')
    +p(`M170 44L66 96H170Z`,BP)+p(`M170 44L274 96H170Z`,OP)+L(170,44,66,96,B,4)+L(170,44,274,96,OT,4,'stroke-dasharray="8 5"')+L(170,8,170,154,R,3)
    +fleche(166,116,68,116,B,0,2)+fleche(174,116,272,116,OT,0,2)+T(118,134,'4 carreaux',12,B)+T(222,134,'4 carreaux',12,OT)
    +C(170,44,5,N,'')+C(66,96,5,N,'')+C(274,96,5,N,'')+T(182,38,'A',15)+T(53,92,'B',15)+T(170,170,'axe',13,R)+T(88,170,'le modèle',12)+T(254,170,'je complète',12),
    'La moitié d’un toit de A à B, et son symétrique : 4 carreaux à gauche de l’axe, 4 carreaux à droite');
  const diag=im(160,
    r(20,24,120,72,VP,S)+ax(8,16.8,152,103.2)+T(80,120,'je plie ici',13,R)+fleche(158,60,190,60,N)
    +p('M200 24V96H320Z',VP,S)+p(`M200 24L320 96L${(200+120*(1-2*72*72/(120*120+72*72))).toFixed(1)} ${(24+72*2*120*120/(120*120+72*72)).toFixed(1)}Z`,OP,S+' opacity=".85"')+L(200,24,320,96,R,2.5)+T(292,44,'ça dépasse !',13,R)
    +T(170,152,'Ce n’est pas un axe de symétrie.',13.5,R),
    'Un rectangle plié le long de sa diagonale : un coin dépasse, les deux moitiés ne se superposent pas');

  // ── 20. Données ──
  const fruits=[['orange','🍊',5,'#F6B04C'],['fraise','🍓',9,'#F0A3A0'],['banane','🍌',7,J],['kiwi','🥝',3,VP]];
  const releve=im(172,
    fruits.map(([s,e,n],i)=>{const y=8+i*40;return bande(8,y,324,35)+emoji(28,y+25,e,20)+T(46,y+23,s,13,N,'start')+suite(n,j=>L(122+j*16,y+8,119+j*16,y+27,B,3,'stroke-linecap="round"'))+T(306,y+25,n,19,R);}).join(''),
    'Petits traits pour compter : orange 5, fraise 9, banane 7, kiwi 3');
  const tab=[['','à pied','à vélo','voiture','Total'],['Filles',6,3,4,13],['Garçons',5,4,3,12],['Total',11,7,7,25]];
  const tableau=im(176,
    tab.map((l,j)=>l.map((c,i)=>{const x=i?92+(i-1)*59:24,w=i?59:68,y=30+j*30,f=i===2&&j===2?J:j===2&&i<2||i===2&&j<2?BP:!i||!j?'#ECEBF5':'#fff';return r(x,y,w,30,f,S)+T(x+w/2,y+20,c,i&&j?16:12);}).join('')).join('')
    +r(151,90,59,30,'none',`stroke="${R}" stroke-width="3.5"`)+fleche(180.5,6,180.5,29,R)+fleche(2,105,23,105,R)+T(177,170,'4 garçons viennent à vélo',14,R),
    'Tableau à double entrée : la case au croisement de la ligne Garçons et de la colonne à vélo contient 4');
  const by=v=>172-v*15;
  const barres=im(226,
    suite(11,i=>L(46,by(i),324,by(i),i?'#DDE1EA':N,i?1:2.5)+T(36,by(i)+4,i,12))+L(46,16,46,172,N,2.5)
    +fruits.map(([s,e,v,c],i)=>{const x=64+i*66;return r(x,by(v),42,v*15,c,S)+T(x+21,188,s,12)+emoji(x+21,210,e,18);}).join('')
    +L(130,by(9),50,by(9),R,2.5,'stroke-dasharray="5 4"')+C(36,by(9),9,'none',`stroke="${R}" stroke-width="2"`),
    'Diagramme en barres : orange 5, fraise 9, banane 7, kiwi 3');

  const f=(id,titre,avant,dessin,legende,note)=>({id:'maths-ce2-'+id,titre,avant,svg:dessin,...(legende?{legende}:{}),...(note?{note}:{})});
  return {
    'nombres-ce2':[
      f('materiel','4 635 avec le matériel','Plusieurs écritures',materiel),
      f('chiffre-nombre','Chiffre ou nombre de centaines ?','Chiffre des centaines',chiffreNombre,0,'Pour le nombre de centaines, je cache les dizaines et les unités.'),
      f('echange','Dix contre un','Faire des échanges',echange)],
    'comparer-ce2':[
      f('signes','Le côté ouvert est vers le plus grand','Les signes',signes),
      f('encadrer','Encadrer 2 648 à la dizaine','Encadrer et intercaler',encadrer),
      f('droite','Placer 4 300','La demi-droite graduée',dr4000,0,'Je compte les espaces, pas les traits.')],
    'addition-soustraction-ce2':[
      f('sauts','Un grand saut, puis un petit pas','Calculer de tête',sauts,0,'Le dessin n’est pas à l’échelle.'),
      f('addition','Poser 2 586 + 1 747','Poser une addition',posee,0,'M : milliers, C : centaines, D : dizaines, U : unités.'),
      f('soustraction','Poser 532 − 178','Poser une soustraction',soustraction,['Unités : j’échange 1 dizaine contre 10 unités. 2 devient 12.','Dizaines : il en reste 2. J’échange 1 centaine contre 10 dizaines. 2 devient 12.','Centaines : il en reste 4.'])],
    'tables-ce2':[
      f('rangees','4 × 5, c’est autant que 5 × 4','Le sens de la multiplication',rangees),
      f('pairs','Pair ou impair ?','Les multiples',pairs),
      f('soixante','Six façons de faire 60','Deux listes à savoir',soixante,0,'Chaque rectangle a 60 carreaux.')],
    'multiplication-mentale-ce2':[
      f('fois-dix','Les chiffres avancent vers la gauche','Multiplier par 10 ou par 100',fois10),
      f('doubles','4 × 37 : le double du double','Multiplier par 4',doubles),
      f('couper','23 × 7 en deux morceaux','Couper un nombre en deux',coupe)],
    'multiplication-posee-ce2':[
      f('un-chiffre','Poser 124 × 3','Multiplier par un nombre à un chiffre',fois3,['Unités : j’écris 2, je retiens 1.','Dizaines : 6, plus la retenue. J’écris 7.','Centaines : j’écris 3.']),
      f('deux-chiffres','Poser 548 × 16','Multiplier par un nombre à deux chiffres',fois16,0,'16 = 10 + 6 : je fais une ligne pour 6 et une ligne pour 10.'),
      f('proche','47 × 23 : à peu près combien ?','Vérifier que',proche)],
    'division-ce2':[
      f('partage','Combien dans chaque part ?','Chercher la valeur',partage),
      f('boites','Combien de parts ?','Chercher le nombre',boites),
      f('reste','Il reste 2 bonbons','Quand il en reste',reste)],
    'problemes-additifs-ce2':[
      f('tout','Un tout et deux parties','Des parties et un tout',tout),
      f('train','Revenir en arrière','Avant et après',train),
      f('tours','L’écart entre deux tours','Comparer',tours)],
    'problemes-multiplicatifs-ce2':[
      f('parts','Trois barres, trois questions','Reconnaître des parts égales',parts),
      f('fois-plus','4 fois plus, 5 fois moins','Fois plus, fois moins',fois,0,'Les deux dessins n’ont pas la même échelle.'),
      f('arbre','L’arbre des costumes','Compter toutes les possibilités',arbreC,0,'Je compte les bouts des branches, tout en bas.')],
    'fractions-ce2':[
      f('tarte','Trois quarts d’une tarte','Qu\'est-ce qu\'une fraction ?',tarte),
      f('demi-quarts','Un demi, c’est deux quarts','Des fractions égales',demiQuarts),
      f('bandes','Pourquoi 3/4 = 6/8','Expliquer pourquoi',bandes)],
    'mesure-fractions-ce2':[
      f('pliage','Plier une bande en quarts','Fabriquer une règle en quarts',pliage),
      f('mesurer','Deux unités et un petit bout','Mesurer',mesure),
      f('ranger','1/5, 1/2 et 7/10 sur la règle','Ranger les fractions',ranger)],
    'calcul-fractions-ce2':[
      f('tiers-quart','Un tiers ou un quart ?','Comparer : on prend autant',tiersQuart,0,'Plus on coupe, plus les parts sont petites.'),
      f('meme-parts','Ajouter des quarts','Additionner et soustraire des parts de même',meme),
      f('parts-differentes','Calculer 1/2 + 1/4','Additionner et soustraire des parts différentes',diff)],
    'longueurs-ce2':[
      f('regle','Lire 72 mm sur la règle','Mesurer et tracer',regle),
      f('reperes','Des longueurs à garder en tête','Estimer',cases([['🪙','2 mm','l’épaisseur d’une pièce','#FDEEE0'],['✏️','presque 20 cm','un crayon neuf','#E3EEFB'],['🚪','2 m','la hauteur d’une porte','#E4F4E5'],['🚶','1 km','15 minutes à pied','#FFF4CF']],2),0,'Ce sont des valeurs approchées.'),
      f('perimetre','Dérouler le contour','Le périmètre',deroule)],
    'masses-contenances-ce2':[
      f('balances','Lire une balance','Comparer des masses',balances,0,'La boule de pétanque est plus petite que le ballon, mais elle est plus lourde.'),
      f('reperes-masses','Du plus léger au plus lourd','Estimer une masse',cases([['📎','1 g','un trombone','#FDEEE0'],['📄','5 g','une feuille de papier','#FDEEE0'],['🍎','150 g','une pomme','#FDEEE0'],['📕','2 kg','un gros dictionnaire','#E3EEFB'],['💧','10 kg','un seau de 10\u00a0L d’eau','#E3EEFB'],['🚗','1 t','une petite voiture','#E4F4E5']]),0,'Ce sont des valeurs approchées.'),
      f('verres','Un litre dans des verres','Problème résolu',verres)],
    'monnaie-ce2':[
      f('echange-pieces','Dix contre un avec la monnaie','Les euros et les centimes',change),
      f('virgule','Écrire 3,45 €','Écrire un prix',prix),
      f('rendre','Rendre la monnaie par bonds','Payer et rendre',rendre)],
    'durees-ce2':[
      f('horloges','Trois heures à lire','Lire l\'heure',trois,0,'La petite aiguille rouge montre les heures. La grande aiguille bleue montre les minutes.'),
      f('quarts-heure','La grande aiguille fait le tour en une heure','Les unités de durée',quarts),
      f('ligne-temps','De 8 h 40 à 10 h 15','Calculer une durée',ligne)],
    'geometrie-ce2':[
      f('angles','Plus fermé ou plus ouvert','Les angles',angles,0,'Le carré en pointillés est le coin d’une feuille.'),
      f('figures','Quatre figures et leurs codages','Les figures à connaître',figures,0,'Petit carré rouge : angle droit. Mêmes petits traits : même longueur.'),
      f('cercle','Le cercle et ses mots','Le cercle',cercle,['Le centre','Un rayon','Un diamètre : il passe par le centre','Le cercle : la ligne','Le disque : la ligne et tout l’intérieur'])],
    'solides-ce2':[
      f('solides','Les six solides','Les solides à connaître',solides,0,'Les pointillés montrent les bords cachés.'),
      f('aretes','Compter sur un cube','Faces, arêtes, sommets',aretes,['Une face','Une arête','Un sommet']),
      f('patron','Plier un patron de cube','Le patron du cube',patron)],
    'symetrie-reperage-ce2':[
      f('axes','Combien d’axes de symétrie ?','L\'axe de symétrie',axes),
      f('toit','Compléter le toit','Exemple résolu',toit,0,'B est à 4 carreaux de l’axe. Son symétrique aussi, sur la même ligne.'),
      f('diagonale','Le piège de la diagonale','Pièges fréquents',diag)],
    'donnees-ce2':[
      f('traits','Un petit trait par réponse','Recueillir des données',releve),
      f('tableau','Là où les doigts se croisent','Le tableau à double entrée',tableau),
      f('diagramme','Les fruits préférés en barres','Le diagramme en barres',barres,0,'Du haut de la barre « fraise », je vais tout droit jusqu’à l’axe : 9 élèves.')]
  };
})();
