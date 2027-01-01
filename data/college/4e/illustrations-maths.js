// Illustrations des cours 4e (maths) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['maths-4e']=(function(){
  const {svg,r,p,num,S,fleche}=ILLU;
  const O='#E07B2E',OT='#A84E0C',OP='#FBD9BC',B='#2F6DB5',BP='#CFE0F5',V='#2F7D43',VP='#CDE8CF',R='#B3261E',RP='#F3C9C5',N='#2B2B3A',G='#5E5E74',J='#F4CE5E',GR='#E3E5EC';
  const im=(h,c,alt)=>svg(h,r(0,0,340,h,'#F4F7FC')+c,alt);
  // Texte : taille, couleur, ancrage (middle, start, end)
  const T=(x,y,s,z=12,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="800" fill="${c}">${s}</text>`;
  // Exposant, suivi du reste du texte
  const E=(n,reste='')=>`<tspan dy="-5" font-size="10.5">${n}</tspan>`+(reste?`<tspan dy="5">${reste}</tspan>`:'');
  const L=(x1,y1,x2,y2,c=N,e=2,o='')=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${e}" fill="none" ${o}/>`;
  const C=(x,y,q,f='#fff',o=S)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`;
  const B1='stroke="#4A4036" stroke-width="1"',TIR='stroke-dasharray="4 3"';
  const suite=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const n2=x=>+x.toFixed(2);
  const fr=(x,y,a,b,z=14,c=N)=>{const w=z*.32*Math.max(String(a).length,String(b).length)+2;return T(x,y-4,a,z,c)+L(n2(x-w),y,n2(x+w),y,c,2)+T(x,n2(y+z*.92),b,z,c);};
  const calc=(y,l,z=16)=>l.map(([x,s,c=N])=>Array.isArray(s)?fr(x,y,s[0],s[1],z,c):T(x,y+z*.36,s,z,c)).join('');
  const bloc=(x,y,w,h,c,s,z=12,tc=N)=>r(x,y,w,h,c,S)+T(n2(x+w/2),n2(y+h/2+z*.36),s,z,tc);
  const cadre=(x,y,w,h,f='#fff')=>r(x,y,w,h,f,'rx="8" stroke="#C9CCD6"');
  const quad=(x,y,l,h,sx,sy=sx,f='#fff',c='#C3CAD9',e=.8)=>r(x,y,l*sx,h*sy,f)+`<path d="${suite(l+1,i=>`M${n2(x+i*sx)} ${y}V${n2(y+h*sy)}`)+suite(h+1,i=>`M${x} ${n2(y+i*sy)}H${n2(x+l*sx)}`)}" stroke="${c}" stroke-width="${e}" fill="none"/>`;
  const P=(cx,cy,q,a)=>[n2(cx+q*Math.cos(a*Math.PI/180)),n2(cy-q*Math.sin(a*Math.PI/180))];
  const sect=(cx,cy,q,a,b,f,o='')=>{const u=P(cx,cy,q,a),v=P(cx,cy,q,b);return p(`M${cx} ${cy}L${u.join(' ')}A${q} ${q} 0 ${b-a>180?1:0} 0 ${v.join(' ')}Z`,f,o);};
  const accol=(x1,x2,y,s=1,c=N)=>`<path d="M${x1} ${y}V${y+6*s}H${x2}V${y}M${(x1+x2)/2} ${y+6*s}v${5*s}" fill="none" stroke="${c}" stroke-width="1.8"/>`;
  const carre=(x,y,sx,sy,q=9)=>`<path d="M${x+sx*q} ${y}V${y+sy*q}H${x}" fill="none" stroke="${R}" stroke-width="2"/>`;
  const poly=(l,f,o=S)=>p('M'+l.map(a=>a.map(n2).join(' ')).join('L')+'Z',f,o);
  const ligne=(l,c,e=2.5,o='')=>`<path d="M${l.map(a=>a.map(n2).join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${e}" ${o}/>`;
  const ell=(x,y,a,b,f,o=S)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const sep=y=>L(10,y,330,y,'#C9CCD6',1.5);
  const croix=(x,y,c=R)=>L(x-4,y-4,x+4,y+4,c,2.2)+L(x+4,y-4,x-4,y+4,c,2.2);
  // Repère quadrillé : origine (ox,oy), unités ux et uy, de x0 à x1 et de y0 à y1
  const repere=(ox,oy,ux,uy,x0,x1,y0,y1)=>({X:x=>n2(ox+x*ux),Y:y=>n2(oy-y*uy),
    s:quad(ox+x0*ux,oy-y1*uy,x1-x0,y1-y0,ux,uy)+fleche(ox+x0*ux,oy,ox+x1*ux+7,oy,N,0,1.6)+fleche(ox,oy-y0*uy,ox,oy-y1*uy-8,N,0,1.6)});
  const barre=(x,y,w,h,n,k,c)=>suite(n,i=>r(n2(x+i*w/n),y,n2(w/n),h,i<k?c:'#fff',S));
  const arc=(cx,cy,q,a,b,c,e=2,o='')=>{const u=P(cx,cy,q,a),v=P(cx,cy,q,b);return `<path d="M${u.join(' ')}A${q} ${q} 0 0 0 ${v.join(' ')}" fill="none" stroke="${c}" stroke-width="${e}" ${o}/>`;};
  const lettre=(a,s,dx,dy,c=N,z=14)=>T(n2(a[0]+dx),n2(a[1]+dy),s,z,c);
  // Codage d'un angle droit en A, côtés vers U et W
  const droitA=(A,U,W,q=9)=>{const u=[U[0]-A[0],U[1]-A[1]],w=[W[0]-A[0],W[1]-A[1]],a=Math.hypot(...u),b=Math.hypot(...w);const i=[A[0]+u[0]/a*q,A[1]+u[1]/a*q],k=[A[0]+w[0]/b*q,A[1]+w[1]/b*q];return ligne([i,[i[0]+w[0]/b*q,i[1]+w[1]/b*q],k],R,2);};

  // ── 1. Nombres relatifs ──
  const addition=(()=>{const X=v=>300+v*27;
    const un=(y,a,b,t)=>T(170,y-60,t,16)+L(16,y,334,y,N,1.8)+suite(12,i=>{const v=i-10;return L(X(v),y-5,X(v),y+5,N,1.6)+T(X(v),y+19,v<0?'−'+-v:v,12,v===a+b?R:N);})
      +fleche(X(0),y-14,X(a),y-14,B,0,2.6)+fleche(X(a),y-32,X(a+b),y-32,b>0?OT:B,0,2.6)+L(X(a),y-34,X(a),y-6,G,1.2,TIR)+L(X(a+b),y-32,X(a+b),y,R,1.4,TIR)+C(X(a+b),y,5,R,'');
    return im(212,un(78,-9,5,'(−9) + 5 = −4')+T(X(-2),60,'−9',13,B)+T(X(-4)+8,50,'+5',13,OT,'start')+sep(106)+un(182,-4,-6,'(−4) + (−6) = −10')+T(X(-2),162,'−4',13,B)+T(X(-4)+8,154,'−6',13,B,'start'),
      'Sur une droite graduée : de 0 on va à −9, puis on avance de 5 et on arrive à −4. De 0 on va à −4, puis on recule encore de 6 et on arrive à −10');})();
  const facteurs=(()=>{const st=['+','−','−','+','−'],f=['(−2)','5','(−1)','(−3)'];
    return im(176,T(170,20,'A = (−2) × 5 × (−1) × (−3)',16)
      +st.map((s,i)=>C(28+i*71,98,15,s==='+'?VP:RP,`stroke="${s==='+'?V:R}" stroke-width="2"`)+T(28+i*71,105,s,20,s==='+'?V:R)).join('')
      +f.map((s,i)=>{const x=63.5+i*71,n=i!==1;return fleche(x-17,98,x+17,98,n?R:G,0,2.2)+bloc(x-21,48,42,26,n?RP:'#fff',s,14)+T(x,89,'×',13,G)+T(x,124,n?'change':'garde',11,n?R:G);}).join('')
      +T(170,148,'3 facteurs négatifs, nombre impair : A est négatif.',12.5,R)+T(170,168,'Distances : 2 × 5 × 1 × 3 = 30, donc A = −30',12.5),
      'Le signe du produit part de plus : moins 2 le change en moins, 5 le garde, moins 1 le change en plus, moins 3 le change en moins');})();
  const priorites=im(206,
    T(24,39,'B =',16)+T(60,39,'−3',18)+T(88,39,'+',18)+r(100,18,80,32,J,`rx="6" ${S}`)+T(140,39,'4 × (−5)',16)+T(194,39,'−',18)+r(208,18,110,32,OP,`rx="6" ${S}`)+T(263,39,'(−2) × (−6)',16)
    +fleche(140,54,140,80,R)+fleche(263,54,263,80,R)+T(201,72,'les produits',11.5,R)
    +T(24,105,'B =',16)+T(60,105,'−3',18)+T(88,105,'+',18)+r(112,84,56,32,J,`rx="6" ${S}`)+T(140,105,'(−20)',16)+T(194,105,'−',18)+r(240,84,46,32,OP,`rx="6" ${S}`)+T(263,105,'12',17)
    +`<path d="M44 124V132H286V124" fill="none" stroke="${B}" stroke-width="2"/>`+fleche(140,132,140,166,B)+T(150,148,'additions et soustractions,',11.5,B,'start')+T(150,163,'de gauche à droite',11.5,B,'start')
    +T(140,190,'B = −35',20,V),
    'On calcule d’abord les deux produits, −20 et 12, puis les additions et soustractions : −3 − 20 − 12 = −35');

  // ── 2. Fractions ──
  const sommeFr=im(226,
    barre(12,14,120,28,2,1,BP)+fr(150,28,'1','2',15,B)+barre(188,14,120,28,6,3,BP)+fr(324,28,'3','6',15,B)
    +barre(12,70,120,28,3,1,OP)+fr(150,84,'1','3',15,OT)+barre(188,70,120,28,6,2,OP)+fr(324,84,'2','6',15,OT)
    +fleche(162,28,184,28,G,0,2)+fleche(162,84,184,84,G,0,2)+T(248,58,'parts égales : des sixièmes',11.5,G)
    +sep(112)+suite(6,i=>r(188+i*20,126,20,28,i<3?BP:i<5?OP:'#fff',S))+calc(140,[[20,['1','2'],B],[42,'+'],[64,['1','3'],OT],[86,'='],[108,['5','6'],V]],17)+fr(324,140,'5','6',16,V)
    +T(170,182,'On additionne les numérateurs : 3 + 2 = 5.',12.5)+T(170,202,'On garde le dénominateur : 6.',12.5)+T(170,220,'1/2 + 1/3 ne vaut pas 2/5.',12,R),
    'Un demi devient trois sixièmes, un tiers devient deux sixièmes : ensemble ils font cinq sixièmes');
  const produitFr=im(190,
    suite(12,i=>{const a=i%4,b=Math.floor(i/4),q=a<3&&b<2;return r(40+a*36,30+b*36,36,36,q?J:a<3?BP:'#fff',S)+(q?T(58+a*36,54+b*36,i<4?i+1:i,13):'');})
    +accol(40,148,24,-1,B)+T(118,16,'3/4 du gâteau',12,B)+`<path d="M34 30H28V102H34M28 66H22" fill="none" stroke="${OT}" stroke-width="1.8"/>`+T(12,71,'2/3',12,OT)
    +T(262,38,'les 2/3 des 3/4 :',13)+T(262,62,'6 parts sur 12',14,'#7A5A08')+T(262,92,'2 × 3 = 6 parts prises',11.5)+T(262,110,'3 × 4 = 12 parts en tout',11.5)
    +calc(164,[[70,['2','3'],OT],[96,'×'],[122,['3','4'],B],[150,'='],[180,['6','12']],[210,'='],[238,['1','2'],V]],18),
    'Un gâteau coupé en 4 colonnes et 3 lignes. On garde 3 colonnes puis 2 lignes : 6 parts sur 12, soit la moitié');
  const inverse=(()=>{const X=v=>110+v*90,y=74;
    return im(214,fleche(10,y,330,y,N,0,1.8)+[[-1,'−1'],[0,'0'],[1,'1'],[2,'2']].map(([v,s])=>L(X(v),y-6,X(v),y+6,N,2)+T(X(v),y+22,s,13)).join('')
      +[[-2/3,R,'−2','3'],[2/3,B,'2','3'],[1.5,V,'3','2']].map(([v,c,a,b])=>C(n2(X(v)),y,5,c,'')+fr(n2(X(v)),y+26,a,b,13,c)).join('')
      +fleche(168,66,52,66,R,18,2)+T(110,26,'opposé',13,R)+fleche(172,66,243,66,V,-13,2)+T(212,35,'inverse',13,V)+sep(122)
      +T(170,138,'Diviser, c’est multiplier par l’inverse',12.5)
      +calc(178,[[32,['5','8']],[58,'÷'],[86,['15','4'],B],[114,'='],[140,['5','8']],[166,'×',R],[194,['4','15'],V],[222,'='],[256,['20','120']],[286,'='],[310,['1','6'],V]],16),
      'Sur une droite graduée : l’opposé de deux tiers est moins deux tiers, son inverse est trois demis. Cinq huitièmes divisé par quinze quarts égale cinq huitièmes fois quatre quinzièmes');})();

  // ── 3. Puissances ──
  const regles=(()=>{const dix=(x,y,f=BP,k=0)=>r(x,y,26,24,f,S)+T(x+13,y+17,'10',13)+(k?L(x+2,y+22,x+24,y+2,R,2.5):'');
    return im(238,T(170,18,'Quotient : on simplifie',12.5,B)
      +suite(2,i=>dix(60+i*32,28,RP,1))+L(14,60,204,60,N,2)+suite(6,i=>dix(14+i*32+1,67,i<2?RP:BP,i<2))
      +T(222,66,'=',18)+T(276,57,'1',16)+L(246,64,306,64,N,2)+T(276,84,`10${E(4)}`,16)
      +T(170,114,`10${E(2,' / 10')}${E(6,' = 10')}${E('2 − 6',' = 10')}${E('−4')}`,16,R)+sep(128)
      +T(170,146,'Puissance de puissance : on compte les paquets',12.5,OT)
      +suite(3,i=>r(30+i*98,156,82,36,OP,`rx="7" ${S}`)+dix(38+i*98,162,'#fff')+T(71+i*98,179,'×',12)+dix(78+i*98,162,'#fff')+(i?T(21+i*98,180,'×',15):''))
      +T(170,222,`(10${E(2,')')}${E(3,' = 10')}${E('2 × 3',' = 10')}${E(6)}`,16,R),
      '10 puissance 2 sur 10 puissance 6 : deux facteurs se simplifient, il en reste quatre en bas. 10 au carré puissance 3 : trois paquets de deux facteurs, soit six facteurs');})();
  const prefixes=(()=>{const l=[['−9','n','nano'],['−6','µ','micro'],['−3','m','milli'],['0','1','unité'],['3','k','kilo'],['6','M','méga'],['9','G','giga']];
    return im(186,L(28,94,312,94,N,2)+l.map(([e,s,n],i)=>{const x=28+i*47.33,c=i===3?J:i<3?OP:BP;return suite(1,()=>i<6?fleche(n2(x+5),42,n2(x+43),42,G,-7,1.6)+T(n2(x+23.7),24,'× 1 000',10,G):'')+C(n2(x),68,18,c,S)+T(n2(x),74,s,17)+L(n2(x),88,n2(x),100,N,2)+T(n2(x),118,`10${E(e)}`,13)+T(n2(x),136,n,11.5,i<3?OT:i>3?B:N);}).join('')
      +T(88,162,`3 µm = 3 × 10${E('−6',' m')}`,13,OT)+T(250,162,`5 Go = 5 × 10${E(9,' octets')}`,13,B)+T(170,180,'D’un préfixe au suivant, l’exposant augmente de 3.',11.5,G),
      'Échelle des préfixes : nano, micro, milli, unité, kilo, méga, giga. À chaque pas on multiplie par 1 000');})();
  const scientifique=(()=>{const rang=(d,x,y,from,to,c)=>[...d].map((q,i)=>r(x+i*32,y,32,34,(q!=='0')?J:'#fff',S)+T(x+16+i*32,y+24,q,20,q==='0'?G:N)).join('')
      +suite(5,i=>{const s=to>from?1:-1,a=x+(from+s*i)*32;return fleche(a,y+38,a+s*32,y+38,c,s>0?9:-9,1.8)+T(a+s*16,y+66,i+1,11,c);})+C(x+from*32,y+34,4,'#fff',`stroke="${c}" stroke-width="2"`)+C(x+to*32,y+34,4.5,c,'');
    return im(284,T(170,18,'grand nombre : 5 rangs vers la gauche',12.5,B)+rang('384000',74,26,6,1,B)+T(170,116,`384 000 = 3,84 × 10${E(5)}`,16,B)+sep(130)
      +T(170,150,'petit nombre : 5 rangs vers la droite',12.5,OT)+rang('0000052',58,158,1,6,OT)+T(170,250,`0,000 052 = 5,2 × 10${E('−5')}`,16,OT)+T(170,275,'Un seul chiffre non nul avant la virgule',12,R),
      'Pour 384 000, la virgule recule de 5 rangs vers la gauche : exposant 5. Pour 0,000 052, elle avance de 5 rangs vers la droite : exposant moins 5');})();

  // ── 4. Calcul littéral ──
  const distrib=im(216,
    T(86,16,'aires d’un rectangle',12,G)+r(30,40,80,70,BP,S)+r(110,40,46,70,OP,S)+r(30,110,80,38,VP,S)+r(110,110,46,38,J,S)
    +T(70,33,'c',15)+T(133,33,'d',15)+T(18,80,'a',15)+T(18,134,'b',15)+T(70,80,'ac',16)+T(133,80,'ad',16)+T(70,134,'bc',16)+T(133,134,'bd',16)
    +T(256,16,'avec un signe moins',12,G)+[['×',186,26,36,26],['x',222,26,54,26],['−4',276,26,54,26],['2x',186,52,36,48],['3',186,100,36,48]].map(([s,x,y,w,h])=>bloc(x,y,w,h,GR,s,15)).join('')
    +bloc(222,52,54,48,BP,'2x²',16)+bloc(276,52,54,48,OP,'−8x',16)+bloc(222,100,54,48,VP,'3x',16)+bloc(276,100,54,48,J,'−12',16)
    +T(170,172,'(a + b)(c + d) = ac + ad + bc + bd',15)+T(170,194,'(2x + 3)(x − 4) = 2x² − 8x + 3x − 12',13.5)+T(170,211,'= 2x² − 5x − 12',14,V),
    'Un rectangle de côtés a + b et c + d se découpe en quatre aires : ac, ad, bc, bd. Un tableau donne les quatre produits de 2x + 3 par x − 4');
  const equation=(()=>{const l=[['5x − 7','2x + 8'],['3x − 7','8'],['3x','15'],['x','5']],o=['− 2x','+ 7','÷ 3'];
    return im(246,T(112,16,'1er membre',11.5,B)+T(228,16,'2e membre',11.5,OT)
      +l.map(([a,b],i)=>{const y=24+i*50,k=i===3;return bloc(66,y,90,30,k?VP:BP,a,16)+T(170,y+21,'=',18)+bloc(184,y,90,30,k?VP:OP,b,16)
        +(i<3?fleche(62,y+17,62,y+63,R,10,2)+fleche(278,y+17,278,y+63,R,-10,2)+T(28,y+45,o[i],14,R)+T(312,y+45,o[i],14,R):'');}).join('')
      +T(170,224,'Même opération des deux côtés, à chaque étape.',12,R)+T(170,241,'Vérification : 5 × 5 − 7 = 18 et 2 × 5 + 8 = 18',12,V),
      'Résolution de 5x − 7 = 2x + 8 : on soustrait 2x aux deux membres, on ajoute 7, on divise par 3, on trouve x = 5');})();
  const ages=im(184,
    T(40,37,'frère',13,B)+bloc(76,18,62,30,BP,'x',16)+T(40,77,'sœur',13,OT)+suite(3,i=>bloc(76+i*62,58,62,30,OP,'x',16))+T(300,77,'3 fois x',12,OT)
    +bloc(46,106,62,28,BP,'x',15)+suite(3,i=>bloc(108+i*62,106,62,28,OP,'x',15))+accol(46,294,138,1,N)+T(170,164,'4x = 48, donc x = 12',15,R)+T(170,180,'Frère : 12 ans. Sœur : 3 × 12 = 36 ans.',12,V)+T(318,125,'48',15),
    'L’âge du frère est une barre x, celui de la sœur trois barres x. Les quatre barres valent 48, donc x = 12');

  // ── 5. Proportionnalité ──
  const graphes=(()=>{const a=repere(32,130,8,5,0,15,0,20),X=x=>n2(200+x*7),Y=y=>n2(130-y*.52);
    return im(206,r(32,25,120,105,'#fff')+suite(4,i=>L(32,105-i*25,152,105-i*25,'#C3CAD9',1))+suite(3,i=>L(72+i*40,25,72+i*40,130,'#C3CAD9',1))
      +fleche(32,130,164,130,N,0,1.8)+fleche(32,130,32,14,N,0,1.8)+L(32,130,a.X(15.6),a.Y(18.72),B,2.5)+[3,6,10,15].map(x=>C(a.X(x),a.Y(x*1.2),4.5,R,'')).join('')
      +T(40,18,'prix',11,G,'start')+T(92,164,'croissants',11,G)+[[72,5],[112,10],[152,15]].map(([x,s])=>T(x,146,s,11.5)).join('')+[[105,5],[80,10],[55,15]].map(([y,s])=>T(26,y+4,s,11.5,N,'end')).join('')+T(26,145,'0',11.5)
      +r(200,25,126,105,'#fff')+fleche(200,130,334,130,N,0,1.8)+fleche(200,130,200,14,N,0,1.8)+[[0,50],[3,95],[6,116],[10,139],[14,162],[17,174]].map(([x,y],i,l)=>(i?L(X(l[i-1][0]),Y(l[i-1][1]),X(x),Y(y),OT,2.5):'')+C(X(x),Y(y),4.5,R,'')).join('')
      +T(208,18,'taille',11,G,'start')+T(262,146,'âge',11,G)+T(194,145,'0',11.5)
      +T(92,186,'proportionnel',13,V)+T(92,201,'droite passant par l’origine',10.5)+T(262,186,'non proportionnel',13,R)+T(262,201,'points non alignés avec 0',10.5),
      'À gauche, le prix des croissants : les points sont sur une droite qui passe par l’origine. À droite, la taille selon l’âge : les points ne sont pas alignés avec l’origine');})();
  const evolution=im(228,
    T(14,17,'Réduction de 40 %',12.5,R,'start')+bloc(14,24,270,26,BP,'prix de départ : 45 €',13)+suite(10,i=>r(14+i*27,54,27,26,i<6?VP:'#fff',i<6?S:`stroke="${R}" stroke-width="1.4" ${TIR}`)+(i<6?'':L(18+i*27,76,37+i*27,58,R,1.8))+T(27.5+i*27,i<6?72:94,'10 %',i<6?10.5:10,i<6?N:R))
    +T(290,42,'100 %',12,B,'start')+T(290,72,'60 %',12,V,'start')+T(95,96,'45 × 0,6 = 27 €',14,V)+sep(110)
    +T(14,128,'Hausse de 25 %',12.5,OT,'start')+suite(4,i=>bloc(14+i*50,136,50,28,BP,'6 €',13))+T(222,155,'prix initial : 24 €',12,B,'start')
    +suite(5,i=>bloc(14+i*50,172,50,28,i<4?BP:OP,'6 €',13))+T(272,191,'30 €',14,OT,'start')+T(170,219,'24 × 1,25 = 30, donc 30 ÷ 1,25 = 24 €',13.5,V),
    'Un prix de 45 euros baissé de 40 % : il reste six parts sur dix, 27 euros. Un prix de 24 euros augmenté de 25 % : quatre parts plus une, 30 euros');
  const vitesse=im(214,
    r(20,52,300,20,'#6A6D78')+suite(15,i=>r(26+i*20,61,10,2,'#fff'))+[[20,'0 km','0 h'],[170,'75 km','1 h'],[320,'150 km','2 h']].map(([x,d,t],i)=>L(x,42,x,78,N,2.5)+T(i===0?14:i===2?330:x,94,d,12.5,B,['start','middle','end'][i])+T(i===0?14:i===2?330:x,36,t,12.5,OT,['start','middle','end'][i])).join('')
    +fleche(26,46,164,46,OT,0,1.8)+fleche(176,46,314,46,OT,0,1.8)+T(95,24,'en 1 h : 75 km',11.5)+T(245,24,'en 1 h : 75 km',11.5)
    +T(170,118,'v = d ÷ t = 150 ÷ 2 = 75 km/h',15,R)+sep(130)
    +C(56,170,28,J)+sect(126,170,28,-90,90,J)+C(126,170,28,'none')+T(56,174,'60 min',11)+T(140,174,'30',11)+T(91,175,'+',16)+T(246,162,'1,5 h = 1 h 30 min',14.5,V)+T(246,184,'et non 1 h 50 min',12.5,R)+T(126,210,'la moitié d’une heure',10.5,G),
    'Une route de 150 km parcourue en 2 heures, soit 75 km par heure. 1,5 heure, c’est une heure entière et une demi-heure, 1 h 30 min');

  // ── 6. Pythagore ──
  const racines=im(188,
    [[14,1,'1','√1 = 1',BP,B],[62,Math.SQRT2,'2','√2 ≈ 1,414',J,R],[128,2,'4','√4 = 2',OP,OT],[206,7,'49','√49 = 7',VP,V]].map(([x,a,s,c,f,k])=>{const w=n2(a*16),y=n2(130-w),cx=n2(x+w/2);
      return (Number.isInteger(a)?quad(x,y,a,a,16,16,f,'#8C95A8',.8)+r(x,y,w,w,'none',S):r(x,y,w,w,f,S))+T(cx,y-6,s,13)+T(a===1?28:a===2?152:a<2?84:cx,a>1&&a<2?166:148,c,13,k);}).join('')+L(73,132,80,154,G,1.2)
    +T(60,40,'nombre en haut :',11,G)+T(60,55,'l’aire du carré',11,G)+T(170,184,'√2 n’est pas un nombre décimal : valeur approchée.',11.5,R),
    'Des carrés d’aires 1, 2, 4 et 49 : leurs côtés mesurent racine de 1, racine de 2, racine de 4 et racine de 49, soit 1, environ 1,414, 2 et 7');
  const pythagore=(()=>{const A=[62,124],b=[62,76],c=[126,124];
    return im(200,r(14,76,48,48,BP,S)+r(62,124,64,64,OP,S)+poly([b,[110,12],[174,60],c],J)+poly([A,b,c],'#fff',`stroke="${N}" stroke-width="2.5"`)+carre(62,124,1,-1,8)
      +T(38,105,'36',16,B)+T(94,162,'64',16,OT)+T(118,73,'100',17)+T(75,112,'E',11.5)+T(54,71,'F',13)+T(138,134,'G',13)
      +T(256,26,'EFG rectangle en E',12.5)+T(256,50,'EF = 6 cm : EF² = 36',12.5,B)+T(256,70,'EG = 8 cm : EG² = 64',12.5,OT)+T(256,98,'FG² = EF² + EG²',14)+T(256,120,'FG² = 36 + 64 = 100',13)+T(256,144,'FG = √100 = 10 cm',14,R)+T(256,174,'[FG] : hypoténuse',12.5)+T(256,190,'nombres : aires en cm²',11,G),
      'Triangle rectangle de côtés 6, 8 et 10 cm avec un carré sur chaque côté : les aires 36 et 64 ont pour somme 100');})();
  const reciproque=(()=>{const K=[40,108],Lx=[40,45],M=[124,108],a=[198,108],b=[310,108],c=[244.4,55.6];
    return im(214,cadre(6,6,160,176)+cadre(174,6,160,176)+poly([K,Lx,M],BP)+droitA(K,Lx,M)+lettre(K,'K',-6,15)+lettre(Lx,'L',-6,-5)+lettre(M,'M',9,13)+T(24,81,'4,5',12)+T(82,123,'6',12)+T(96,72,'7,5',13,R)
      +poly([a,b,c],OP)+T(212,78,'5',12)+T(290,76,'6',12)+T(254,123,'8',13,R)
      +T(86,144,'7,5² = 56,25',12.5,R)+T(86,160,'4,5² + 6² = 56,25',12.5)+T(86,176,'égalité',12,V)+T(254,144,'8² = 64',12.5,R)+T(254,160,'5² + 6² = 61',12.5)+T(254,176,'64 ≠ 61',12,R)
      +T(86,24,'KLM',12.5,G)+T(254,24,'côtés 5, 6 et 8',12.5,G)+T(86,203,'rectangle en K',14,V)+T(254,203,'pas rectangle',14,R),
      'Triangle de côtés 4,5, 6 et 7,5 : les carrés sont égaux, il est rectangle. Triangle de côtés 5, 6 et 8 : 64 est différent de 61, il n’est pas rectangle');})();

  // ── 7. Thalès : triangle de côtés AB = 10, AC = 8, BC = 12 (unité u), sommet B en (x,y) ──
  const tri=(x,y,u)=>({b:[x,y],c:[x+12*u,y],a:[x+7.5*u,y-6.614*u]}),vers=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
  const config=(()=>{const q=tri(20,150,16),M=vers(q.a,q.b,.4),n=vers(q.a,q.c,.4);
    return im(216,poly([q.a,q.b,q.c],BP)+poly([q.a,M,n],OP)+L(...M.map(n2),...n.map(n2),O,4)+L(...q.b,...q.c,B,4)+lettre(q.a,'A',0,-8)+lettre(q.b,'B',-9,10)+lettre(q.c,'C',10,10)+lettre(M,'M',-12,0)+lettre(n,'N',12,0)
      +T(292,40,'(MN) // (BC)',13,R)+T(292,72,'petit triangle',12,OT)+T(292,87,'AMN',13,OT)+T(292,112,'grand triangle',12,B)+T(292,127,'ABC',13,B)
      +calc(188,[[104,['AM','AB']],[138,'='],[172,['AN','AC']],[206,'='],[240,['MN','BC']]],17)+T(44,183,'petit',12,OT)+T(44,202,'grand',12,B),
      'Triangle ABC avec M sur [AB], N sur [AC] et (MN) parallèle à (BC). Les rapports AM sur AB, AN sur AC et MN sur BC sont égaux');})();
  const reduction=(()=>{const g=tri(14,98,11),q=tri(232,98*1,4.4*1.0),m=(a,b,dx,dy,s,c,z=12.5)=>T(n2((a[0]+b[0])/2+dx),n2((a[1]+b[1])/2+dy),s,z,c);
    return im(212,poly([g.a,g.b,g.c],BP)+lettre(g.a,'A',0,-6)+lettre(g.b,'B',-3,15)+lettre(g.c,'C',3,15)+m(g.a,g.b,-12,-2,'10',B)+m(g.a,g.c,12,-2,'8',B)+m(g.b,g.c,0,15,'12',B)
      +fleche(168,66,218,66,R,0,2.8)+T(193,56,'× 0,4',14,R)+T(193,84,'4 ÷ 10',11.5,G)
      +poly([q.a,q.b,q.c],OP)+lettre(q.a,'A',0,-6)+lettre(q.b,'M',-7,12)+lettre(q.c,'N',8,12)+m(q.a,q.b,-9,-2,'4',OT)+m(q.a,q.c,14,-2,'3,2',OT)+m(q.b,q.c,0,15,'4,8',OT)
      +[['ABC',B,['AB = 10','AC = 8','BC = 12'],BP],['AMN',OT,['AM = 4','AN = 3,2','MN = 4,8'],OP]].map(([a,c,l,f],i)=>{const y=126+i*40;return bloc(10,y,52,26,f,a,13,c)+l.map((s,j)=>bloc(62+j*78,y,78,26,'#fff',s,13)).join('');}).join('')
      +[0,1,2].map(j=>fleche(101+j*78,153,101+j*78,165,R,0,1.8)).join('')+fleche(300,139,300,179,R,-8,2)+T(324,164,'× 0,4',11,R)+T(170,208,'longueurs en cm',11,G),
      'Le triangle ABC de côtés 10, 8 et 12 cm est réduit avec le coefficient 0,4 : AMN a pour côtés 4, 3,2 et 4,8 cm');})();
  const ombre=im(232,
    r(0,0,340,170,'#E6F1FA')+r(0,170,340,62,'#F4F7FC')+r(0,170,340,7,'#BFD9A8')
    +r(295,128,10,42,'#7A5230')+p('M300 30L326 132H274Z','#6FA565',S)+L(110,125,110,170,'#7A5230',5)
    +L(20,170,300,30,'#D99A2B',2.5,'stroke-dasharray="7 4"')+L(20,170,300,170,N,2)+L(110,170,110,125,O,2.5)+L(300,170,300,30,B,2)+carre(110,170,-1,-1,8)+carre(300,170,-1,-1,8)
    +C(20,170,4,N,'')+T(14,162,'A',14)+T(108,117,'M',14)+T(122,165,'N',14)+T(314,32,'B',14)+T(314,165,'C',14)+T(150,148,'bâton',12,OT)+T(252,118,'arbre',12,B)+T(150,70,'rayon du soleil',12,'#8A5A00')
    +T(62,189,'ombre du bâton',11,OT)+T(210,189,'ombre de l’arbre : [AC]',11,B)+calc(212,[[126,['AN','AC']],[158,'='],[190,['MN','BC']]],14)+T(284,216,'(MN) // (BC)',12,R),
    'Le bâton MN et l’arbre BC sont parallèles. Le rayon du soleil passe par leurs sommets M et B et touche le sol en A');

  // ── 8. Cosinus ──
  const cotes=(()=>{const un=(x,k)=>{const A=[x+62,118],b=[x+142,118],c=[x+62,50];const aB=Math.atan2(68,80)*180/Math.PI;
      return cadre(x,6,160,138)+T(x+80,24,k?'pour l’angle C':'pour l’angle B',13,V)+(k?sect(c[0],c[1],24,-90,-aB,VP,`stroke="${V}"`):sect(b[0],b[1],24,180-aB,180,VP,`stroke="${V}"`))
        +L(...A,...b,k?OT:B,4)+L(...A,...c,k?B:OT,4)+L(...b,...c,R,4)+carre(...A,1,-1)+lettre(A,'A',-8,14)+lettre(b,'B',9,14)+lettre(c,'C',-8,-4)
        +T(x+102,136,k?'opposé':'adjacent',11.5,k?OT:B)+T(x+32,88,k?'adjacent':'opposé',11,k?B:OT)+T(x+124,68,'hypoténuse',11.5,R);};
    return im(170,un(6,0)+un(174,1)+T(170,163,'L’hypoténuse ne change pas, les deux autres échangent.',11.5),
      'Dans le triangle ABC rectangle en A, le côté adjacent à B est [AB], le côté adjacent à C est [AC]');})();
  const cercle=(()=>{const O0=[34,186],q=150,pt=a=>P(...O0,q,a),un=(a,c)=>{const u=pt(a);return L(...O0,...u,c,3)+L(...u,u[0],186,c,1.8,TIR)+C(...u,4,c,'');};
    return im(226,sect(...O0,q,0,90,'#fff','')+arc(...O0,q,0,90,G,1.5,TIR)+un(0,V)+un(40,B)+un(60,OT)+un(90,R)+fleche(34,186,204,186,N,0,1.6)
      +arc(...O0,34,0,40,B,2)+arc(...O0,48,0,60,OT,2)+lettre(pt(40),'40°',16,2,B,12.5)+lettre(pt(60),'60°',14,-4,OT,12.5)+lettre(pt(90),'90°',0,-10,R,12.5)+lettre(pt(0),'0°',13,-6,V,12.5)
      +[[34,'0',R],[109,'0,5',OT],[148.9,'0,77',B],[184,'1',V]].map(([x,s,c])=>L(x,182,x,190,N,1.6)+T(x,205,s,12.5,c)).join('')+T(110,221,'le cosinus se lit sur cet axe',11,G)
      +[['cos 0° = 1',V],['cos 40° ≈ 0,77',B],['cos 60° = 0,5',OT],['cos 90° = 0',R]].map(([s,c],i)=>T(272,40+i*24,s,14,c)).join('')+T(272,146,'L’angle grandit,',12)+T(272,162,'le cosinus diminue.',12)+T(272,188,'hypoténuse : 1',11.5,G),
      'Quart de cercle de rayon 1 : pour 0, 40, 60 et 90 degrés, le côté adjacent mesure 1, environ 0,77, puis 0,5 et 0');})();
  const usages=(()=>{const un=(k,ang,adj,n,l,t1,res,c)=>{const x=4+k*112,a=[x+20,104],b=[x+20+adj,104],s=[x+20+adj,n2(104-adj*Math.tan(ang*Math.PI/180))];
      return cadre(x,6,108,196)+T(x+54,22,t1,11.5,c)+sect(a[0],a[1],20,0,ang,k===2?RP:VP,`stroke="${k===2?R:V}"`)+poly([a,b,s],'none',`stroke="${N}" stroke-width="2"`)+L(...a,...b,k===0?R:B,4)+L(...a,...s,k===1?R:B,4)+carre(...b,-1,-1,8)
        +lettre(a,n[0],-9,4,N,13)+lettre(b,n[1],8,4,N,13)+lettre(s,n[2],6,-5,N,13)+T(x+20+adj/2,119,l[0],12,k===0?R:B)+T(n2(x+12+adj/2),n2((104+s[1])/2-5),l[1],12,k===1?R:B)+T(n2(a[0]+(k===2?27:31)),k===2?93:99,l[2],11,k===2?R:V)
        +res.map((z,i)=>T(x+54,142+i*18,z,i===2?14:12,i===2?c:N)).join('');};
    return im(208,un(0,40,68,['E','D','F'],['?','9','40°'],'côté adjacent',['cos 40° = DE / 9','DE = 9 × cos 40°','≈ 6,9 cm'],B)+un(1,35,68,['S','R','T'],['5','?','35°'],'hypoténuse',['cos 35° = 5 / ST','ST = 5 / cos 35°','≈ 6,1 cm'],B)+un(2,55,46,['B','A','C'],['4','7','?'],'angle',['cos(B) = 4 / 7','Arccos(4 / 7)','≈ 55°'],B),
      'Trois triangles rectangles : on cherche le côté adjacent en multipliant par le cosinus, l’hypoténuse en divisant par le cosinus, l’angle avec la touche Arccos');})();

  // ── 9. Translations et rotations ──
  const translation=(()=>{const X=x=>10+x*20,Y=y=>148-y*20,q=(x,y)=>[X(x),Y(y)],A=q(2,2),b=q(5,4),M=q(9,2),M2=q(12,4);
    const dep=(x,y)=>L(...q(x,y),...q(x+3,y),OT,2,TIR)+L(...q(x+3,y),...q(x+3,y+2),OT,2,TIR);
    return im(198,quad(10,8,16,7,20)+poly([A,b,M2,M],'#FFF4CF',`stroke="${G}" stroke-width="1.5" ${TIR}`)+dep(2,2)+fleche(...A,...b,R,0,2.8)+fleche(...M,...M2,R,0,2.8)
      +poly([M,q(11,2),q(11,1)],BP)+poly([M2,q(14,4),q(14,3)],OP)+C(...A,3.5,N,'')+C(...M,3.5,N,'')+C(...b,3,N,'')+C(...M2,3,N,'')
      +lettre(A,'A',-8,12)+lettre(b,'B',-2,-7)+lettre(M,'M',-8,13)+lettre(M2,"M'",-2,-7)+T(80,122,'3 à droite',11,OT)+T(114,93,'2 vers le haut',11,OT,'start')
      +T(170,168,"ABM'M est un parallélogramme.",14,R)+T(170,188,'La figure glisse : elle ne tourne pas.',12),
      'Sur un quadrillage, de A à B : 3 carreaux à droite, 2 vers le haut. Le triangle glisse du même déplacement, M arrive en M prime');})();
  const rotation=(()=>{const o=[84,186],q=150,M=P(...o,q,8),M2=P(...o,q,68);
    return im(214,sect(...o,78,8,188-8,'#FFF4CF','stroke="#C9A94A" stroke-width="1.2"')+suite(7,i=>{const u=P(...o,70,8+i*10),v=P(...o,78,8+i*10);return L(...u,...v,'#8A6A10',1.4);})
      +L(...o,...M,B,3)+L(...o,...P(...o,186,68),OT,1.8,TIR)+L(...o,...M2,OT,3)+sect(...o,40,8,68,OP,`stroke="${O}"`)+T(...P(...o,55,38).map((v,i)=>i?v+5:v),'60°',13,OT)
      +arc(...o,q,63,74,R,2)+`<path d="M${P(...o,112,14).join(' ')}A112 112 0 0 0 ${P(...o,112,58).join(' ')}" fill="none" stroke="${V}" stroke-width="2.2"/>`+(()=>{const e=P(...o,112,62),s=P(...o,112,57);return fleche(s[0],s[1],e[0],e[1],V,0,2.2);})()
      +C(...o,4.5,N,'')+C(...M,4.5,N,'')+C(...M2,4.5,N,'')+lettre(o,'O',-13,6)+lettre(M,'M',13,5)+lettre(M2,"M'",-26,2)
      +num(1,160,192)+num(2,90,92)+num(3,176,42)+T(278,72,'sens',12,V)+T(278,87,'anti-horaire',12,V)+T(282,112,"OM' = OM",14.5,R),
      'Rotation de centre O, d’angle 60 degrés dans le sens anti-horaire : M tourne et arrive en M prime, à la même distance de O');})();
  const frise=(()=>{const mot=(x,y,f)=>p(`M${x} ${y}h24v8h-15v8h10v8h-10v14h-9Z`,f,S),tu=(x,y,f)=>p(`M${x} ${y}l15 9l15 -9v20l-15 9l-15 -9Z`,f,S);
    return im(222,T(14,18,'Frise : une seule direction',12.5,B,'start')+r(10,28,320,58,'#fff','stroke="#C9CCD6"')+suite(7,i=>mot(20+i*44,38,i?BP:J))+fleche(20,80,64,80,R,0,2.4)
      +sep(100)+T(14,118,'Pavage : deux directions',12.5,OT,'start')+suite(4,j=>suite(7,i=>tu(14+i*30,126+j*20,!i&&!j?J:(i+j)%2?OP:BP)))
      +fleche(29,145,59,145,R,0,2.6)+fleche(29,145,29,165,R,0,2.6)+T(282,152,'ni trou',12)+T(282,168,'ni chevauchement',12)+T(282,194,'motif de départ',11,'#7A5A08')+T(282,207,'en jaune',11,'#7A5A08'),
      'Une frise répète un motif par une translation dans une direction. Un pavage recouvre le plan avec des translations dans deux directions');})();

  // ── 10. Espace ──
  const solides=(()=>{const s=[78,26],a=[14,142],b=[100,142],c=[142,110],d=[56,110],o=[78,126];
    return im(190,poly([a,b,c,d],OP,'')+poly([s,a,b],BP,'fill-opacity=".8"')+poly([s,b,c],'#AFC8E8','fill-opacity=".8"')+ligne([a,b,c,s,a],N,2)+ligne([s,b],N,2)+ligne([a,d,c],G,1.5,TIR)+ligne([d,s],G,1.5,TIR)+L(...s,...o,R,2.4,'stroke-dasharray="6 3"')+ligne([[78,117],[86,120],[86,129]],R,1.6)
      +p('M198 126L256 26L314 126A58 15 0 0 1 198 126Z',BP,'')+ell(256,126,58,15,OP,'')+`<path d="M198 126A58 15 0 0 1 314 126" fill="none" stroke="${G}" stroke-width="1.5" ${TIR}/><path d="M198 126A58 15 0 0 0 314 126" fill="none" stroke="${N}" stroke-width="2"/>`+L(198,126,256,26,N,2)+L(256,26,314,126,V,3.4)+L(256,26,256,126,R,2.4,'stroke-dasharray="6 3"')+L(256,126,314,126,B,2.6)+carre(256,126,1,-1,8)
      +num(1,78,13)+num(1,256,13)+num(2,66,86)+num(2,244,80)+num(3,36,154)+num(3,216,154)+num(4,128,64)+num(5,303,74)+num(6,290,112)
      +T(90,184,'pyramide à base carrée',12)+T(256,184,'cône de révolution',12),
      'Une pyramide à base carrée et un cône de révolution, avec le sommet, la hauteur, la base, une arête latérale, la génératrice et le rayon');})();
  const tiers=(()=>{const boite=(x,f,o='')=>poly([[x,58],[x+54,58],[x+54,118],[x,118]],f,S+o)+poly([[x,58],[x+20,42],[x+74,42],[x+54,58]],f,S+o)+poly([[x+54,58],[x+74,42],[x+74,102],[x+54,118]],f,S+o);
    const pyr=(x)=>{const a=[x,118],b=[x+54,118],c=[x+74,102],s=[x+37,50];return poly([s,a,b],OP)+poly([s,b,c],'#EDB685');};
    return im(200,suite(3,i=>pyr(6+i*76))+fleche(236,90,254,90,R,0,2.6)+boite(260,BP)+T(112,24,'3 pyramides',14,OT)+T(297,24,'1 prisme',14,B)+T(170,140,'même base, même hauteur',12,G)
      +T(170,164,'V = (aire de la base × hauteur) / 3',15,R)+T(170,188,'base 36 cm², hauteur 10 cm : 360 / 3 = 120 cm³',12.5),
      'Trois pyramides de même base et de même hauteur ont ensemble le volume d’un prisme droit');})();
  const patrons=(()=>{const x=62,y=60,c=44,h=42;
    return im(192,T(84,14,'pyramide',12.5)+T(252,14,'cône',12.5)
      +poly([[x,y],[x+c,y],[x+c/2,y-h+4]],BP)+poly([[x,y+c],[x+c,y+c],[x+c/2,y+c+h-4]],BP)+poly([[x,y],[x,y+c],[x-h+4,y+c/2]],BP)+poly([[x+c,y],[x+c,y+c],[x+c+h-4,y+c/2]],BP)+r(x,y,c,c,OP,S)+T(84,86,'base',12)
      +sect(252,22,78,210,330,BP,S)+C(252,125,26,OP)+T(252,78,'secteur',12)+T(252,129,'base',12)
      +T(84,166,'1 carré',12)+T(84,182,'4 triangles isocèles',12)+T(252,166,'1 disque et',12)+T(252,182,'1 portion de disque',12),
      'Patron d’une pyramide à base carrée : un carré et quatre triangles. Patron d’un cône : un disque et un secteur de disque');})();

  // ── 11. Statistiques et probabilités ──
  const mediane=im(226,
    T(170,16,'notes dans le désordre',11.5,G)+[12,8,15,10,17,9,14].map((v,i)=>bloc(37+i*38,22,38,24,'#fff',v,13)).join('')+fleche(170,49,170,65,G,0,2)+T(184,62,'je range',11.5,G,'start')
    +[8,9,10,12,14,15,17].map((v,i)=>bloc(37+i*38,70,38,34,i===3?J:i<3?BP:OP,v,18)).join('')
    +accol(39,149,107,1,B)+accol(191,301,107,1,OT)+T(94,133,'3 valeurs',12,B)+T(246,133,'3 valeurs',12,OT)+fleche(170,136,170,108,R,0,2.4)+T(170,151,'médiane : 12',14,R)
    +fleche(170,174,56,174,V,0,2.2)+fleche(170,174,284,174,V,0,2.2)+T(170,168,'étendue : 17 − 8 = 9',13,V)+sep(186)
    +T(170,204,'moyenne : 85 ÷ 7 ≈ 12,1',14,B)+T(170,220,'85 est la somme des 7 notes.',11,G),
    'Sept notes rangées dans l’ordre croissant : la quatrième, 12, est la médiane. L’étendue va de 8 à 17');
  const urne=(()=>{const X=v=>30+v*280,bl=[['R',5,RP,R],['V',3,VP,V],['B',2,BP,B]].flatMap(([s,n,f,c])=>Array(n).fill([s,f,c]));
    const pos=[[0,0],[1,0],[2,0],[3,0],[4,0],[.5,1],[1.5,1],[2.5,1],[3.5,1],[2,2]],ord=[0,5,1,8,2,6,3,9,4,7];
    return im(216,p('M30 22Q24 100 40 106H132Q148 100 142 22Z','#E9E2D2',S)+pos.map(([a,b],i)=>{const [s,f,c]=bl[ord[i]],x=46+a*20,y=92-b*19;return C(x,y,9.3,f,`stroke="${c}" stroke-width="2"`)+T(x,y+4.5,s,12,c);}).join('')
      +T(246,26,'10 boules : 10 issues',12.5)+T(246,50,'P(rouge) = 5/10',13.5,R)+T(246,70,'P(verte) = 3/10',13.5,V)+T(246,90,'P(bleue) = 2/10',13.5,B)+T(246,112,'P(non bleue) = 1 − 2/10 = 8/10',11.5)
      +L(X(0),166,X(1),166,N,2)+suite(11,i=>L(X(i/10),161,X(i/10),171,N,1.5))+[[.2,'bleue',B],[.3,'verte',V],[.5,'rouge',R],[.8,'non bleue',N]].map(([v,s,c],i)=>{const h=i===1?136:150;return L(X(v),h+3,X(v),160,c,1.5)+C(X(v),166,5,c,'')+T(X(v),h,s,12,c)+T(X(v),186,String(v).replace('.',','),12,c);}).join('')
      +T(X(0),186,'0',13)+T(X(1),186,'1',13)+T(X(0)-16,205,'impossible',12,G,'start')+T(X(1)+14,205,'certain',12,G,'end'),
      'Un sac de 5 boules rouges, 3 vertes et 2 bleues. Sur une échelle de 0 à 1 : bleue 0,2, verte 0,3, rouge 0,5, non bleue 0,8');})();
  const frequence=(()=>{const n=[10,20,30,50,100,200,300,500,1000,2000,5000,10000],f=[0.4,0.55,0.5,0.46,0.52,0.505,0.52,0.52,0.511,0.504,0.504,0.506];const X=v=>n2(46+(Math.log10(v)-1)*88),Y=v=>n2(170-(v-.3)*350);
    return im(226,r(46,30,272,140,'#fff')+[.3,.4,.5,.6].map(v=>L(46,Y(v),318,Y(v),'#C3CAD9',1)+T(40,Y(v)+4,Math.round(v*100)+' %',11.5,v===.5?V:N,'end')).join('')+L(46,Y(.5),318,Y(.5),V,2.4,'stroke-dasharray="7 4"')+T(312,Y(.5)+19,'probabilité : 0,5',12.5,V,'end')
      +ligne(n.map((v,i)=>[X(v),Y(f[i])]),B,2.5)+n.map((v,i)=>C(X(v),Y(f[i]),3.8,B,'')).join('')+fleche(46,170,334,170,N,0,1.8)+fleche(46,170,46,22,N,0,1.8)
      +[10,100,1000,10000].map((v,i)=>L(X(v),166,X(v),174,N,1.6)+T(X(v),187,['10','100','1 000','10 000'][i],12)).join('')+T(54,20,'fréquence de « pile »',12,B,'start')+T(190,203,'nombre de lancers',12)+T(62,Y(.4)+17,'4 « pile » sur 10',11.5,R,'start')+C(X(10),Y(.4),5,R,'')
      +T(170,221,'Plus on lance, plus la fréquence est proche de 50 %.',12),
      'Simulation de lancers d’une pièce : la fréquence de pile vaut 40 % pour 10 lancers et se rapproche de 50 % pour 10 000 lancers');})();

  // ── 12. Algorithmique ──
  const briques=(()=>{const c=(x,y,w,f,s,z=11.5)=>r(x,y,w,24,f,`rx="5" ${S}`)+T(x+w/2,y+16,s,z),fl=(x,a,b)=>fleche(x,a,x,b,N,0,1.8);
    return im(212,[['séquence',B],['boucle',OT],['condition',V]].map(([s,k],i)=>cadre(4+i*112,4,108,204)+T(58+i*112,22,s,13,k)).join('')
      +[['instruction 1',34],['instruction 2',78],['instruction 3',122]].map(([s,y],i)=>c(14,y,88,BP,s)+fl(58,y+24,y+43)).join('')+T(58,180,'dans l’ordre,',11.5)+T(58,195,'de haut en bas',11.5)
      +c(126,34,88,OP,'répéter 3 fois',11)+fl(164,58,77)+c(138,78,66,'#fff','avancer',12)+fl(164,102,121)+c(138,122,66,'#fff','tourner',12)+ligne([[138,134],[120,134],[120,68]],OT,2)+ligne([[120,68],[120,46]],OT,2)+fleche(119,46,127,46,OT,0,2)+fl(188,146,160)+T(170,172,'puis on continue',11,G)+T(170,187,'le bloc se répète',11.5)+T(170,201,'n fois',11.5)
      +p('M282 30L328 54L282 78L236 54Z',VP,S)+T(282,58,'rouge ?',12)+fl(258,67,99)+fl(306,67,99)+T(246,90,'oui',11.5,V)+T(321,90,'non',11.5,R)+c(232,100,48,'#fff','+1',12)+c(284,100,48,'#fff','rien',12)+ligne([[256,124],[256,136],[308,136],[308,124]],N,1.8)+fl(282,136,156)+T(282,180,'un seul des deux',11.5)+T(282,195,'chemins est suivi',11.5),
      'Trois schémas : une séquence exécutée de haut en bas, une boucle qui répète un bloc, une condition qui choisit un chemin');})();
  const angle120=(()=>{const a=[26,120],b=[106,120],c=[66,50.7],h=(u,g,l)=>P(u[0],u[1],l,g);
    const D=[190,120],e1=[234,120],e2=P(...e1,44,60),e3=P(...e2,44,120);
    return im(210,cadre(4,6,164,148)+cadre(172,6,164,148)+T(86,24,'tourner de 120°',13,V)+T(254,24,'tourner de 60°',13,R)
      +L(106,120,160,120,G,1.5,TIR)+sect(106,120,20,0,120,VP,`stroke="${V}"`)+arc(106,120,20,120,180,B,2)+ligne([a,b,c,a],N,3)+T(141,102,'120°',13,V)+T(71,113,'60°',11.5,B)+C(...a,4.5,R,'')+T(36,140,'départ',11.5,R)+T(112,140,'on avance de 80',10.5,G)
      +L(...e1,284,120,G,1.5,TIR)+sect(...e1,18,0,60,RP,`stroke="${R}"`)+ligne([D,e1,e2,e3],N,3)+T(270,112,'60°',12,R)+C(...D,4.5,R,'')+C(...e3,4.5,N,'')+T(196,140,'départ',11.5,R)+T(218,86,'ouvert',12,R)
      +T(170,174,'Le lutin tourne de l’angle extérieur : 180° − 60° = 120°.',11.5)+T(170,196,'360 ÷ 3 = 120, et 3 × 120° = un tour complet',12.5,V),
      'Avec trois rotations de 120 degrés, le triangle équilatéral se ferme. Avec 60 degrés, le tracé reste ouvert');})();
  const programme=(()=>{const a=['5','8','16','10'],b=['x','x + 3','2x + 6','2x'],o=['+ 3','× 2','− 6'];
    return im(232,T(84,18,'avec 5',13,B)+T(256,18,'avec x',13,OT)+a.map((s,i)=>{const y=26+i*46,k=i===3;return r(44,y,80,28,k?VP:BP,`rx="6" ${S}`)+T(84,y+20,s,16)+r(206,y,100,28,k?VP:OP,`rx="6" ${S}`)+T(256,y+20,b[i],16)
      +(i<3?fleche(84,y+29,84,y+45,N,0,2)+fleche(256,y+29,256,y+45,N,0,2)+T(170,y+42,o[i],15,R):'');}).join('')+T(165,45,'nombre',12,G)+T(170,183,'résultat',12,G)
      +T(170,211,'2x : le double du nombre choisi',14,V)+T(170,227,'2 × 5 = 10',12,G),
      'Programme de calcul : 5 donne 8, puis 16, puis 10. x donne x + 3, puis 2x + 6, puis 2x, le double du nombre choisi');})();

  const f=(id,titre,avant,s,x={})=>({id:'maths-4e-'+id,titre,avant,svg:s,...x});
  return {
    relatifs:[f('addition','Additionner sur une droite graduée','Rappels de 5e',addition),
      f('facteurs','Le signe d’un produit, facteur après facteur','Produit de plusieurs facteurs',facteurs,{note:'Chaque facteur négatif change le signe du produit.'}),
      f('priorites','Les produits d’abord','Enchaîner les calculs',priorites)],
    fractions:[f('somme','Pourquoi réduire au même dénominateur','Addition et soustraction',sommeFr),
      f('produit','Les deux tiers des trois quarts d’un gâteau','Multiplication',produitFr,{note:'En bleu et en jaune : les 3/4. En jaune : les 2/3 de ces 3/4.'}),
      f('inverse','Opposé ou inverse ?','Inverse et division',inverse)],
    puissances:[f('regles','Compter les facteurs 10','Règles de calcul',regles),
      f('prefixes','L’échelle des préfixes','Préfixes',prefixes),
      f('scientifique','Déplacer la virgule','Notation scientifique',scientifique,{note:'Rond blanc : virgule au départ. Rond plein : virgule à l’arrivée.'})],
    'calcul-litteral':[f('distributivite','La double distributivité : quatre produits','Double distributivité',distrib),
      f('equation','Résoudre 5x − 7 = 2x + 8','Équations du premier degré',equation),
      f('ages','Le problème des âges en barres','Mettre un problème en équation',ages)],
    proportionnalite:[f('graphiques','Reconnaître la proportionnalité sur un graphique','Reconnaître',graphes,{note:'Croissants : 6 coûtent 7,20 €, donc 1,20 € pièce.'}),
      f('evolution','Une réduction et une hausse en barres','Augmentation et réduction',evolution),
      f('vitesse','Vitesse moyenne et durée décimale','Grandeurs composées',vitesse)],
    pythagore:[f('racines','La racine carrée, côté d’un carré','Carrés et racine carrée',racines),
      f('aires','Pythagore : une égalité entre des aires','Le théorème de Pythagore',pythagore),
      f('reciproque','Rectangle ou pas ? On compare les carrés','La réciproque',reciproque,{note:'Les deux triangles sont dessinés à la même échelle.'})],
    thales:[f('configuration','Deux triangles emboîtés','Le théorème',config),
      f('reduction','Le petit triangle est une réduction du grand','Exemple résolu',reduction),
      f('ombre','Mesurer un arbre avec son ombre','Applications',ombre)],
    cosinus:[f('cotes','Adjacent ou opposé : cela dépend de l’angle','Vocabulaire du triangle',cotes),
      f('variation','Quand l’angle grandit, le cosinus diminue','Définition',cercle),
      f('usages','Trois calculs avec le cosinus','Calculer une longueur',usages,{note:'En rouge : ce que l’on cherche. Longueurs en cm.'})],
    transformations:[f('translation','La translation qui transforme A en B','La translation',translation),
      f('rotation','Construire l’image d’un point par une rotation','La rotation',rotation,{legende:['Tracer [OM].','Placer le rapporteur en O, mesurer 60° dans le bon sens et tracer la demi-droite.','Reporter la longueur OM au compas.']}),
      f('frise-pavage','Frise ou pavage ?','Frises et pavages',frise,{note:'Flèches rouges : les translations.'})],
    espace:[f('solides','Lire une pyramide et un cône','La pyramide',solides,{legende:['Sommet','Hauteur','Base : un carré ou un disque','Arête latérale','Génératrice','Rayon']}),
      f('tiers','Pourquoi diviser par 3','Formules de volume',tiers),
      f('patrons','Les solides mis à plat','Représenter',patrons)],
    'stats-probas':[f('mediane','Médiane, étendue, moyenne','Moyenne, médiane, étendue',mediane),
      f('urne','Des probabilités entre 0 et 1','Calculer une probabilité',urne,{note:'R : rouge, V : verte, B : bleue.'}),
      f('frequence','La fréquence se rapproche de la probabilité','Fréquence et probabilité',frequence,{note:'Exemple de simulation. Sur l’axe horizontal, chaque graduation vaut 10 fois la précédente.'})],
    algorithmique:[f('briques','Séquence, boucle, condition','Les briques essentielles',briques,{note:'Exemple de condition : si le lutin touche la couleur rouge, ajouter 1 au score.'}),
      f('triangle','Tourner de 120° ou de 60° ?','Tracer des figures',angle120),
      f('programme','Le même programme avec 5 et avec x','Programmes de calcul',programme)]
  };
})();
