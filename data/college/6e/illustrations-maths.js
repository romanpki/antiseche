// Illustrations des cours 6e (maths) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['maths-6e']=(function(){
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

  const cot=(x,y,q,a,c=N,e=3)=>L(x,y,...P(x,y,q,a),c,e,'stroke-linecap="round"');
  const croix=(x,y,c=R)=>L(x-4,y-4,x+4,y+4,c,2.2)+L(x+4,y-4,x-4,y+4,c,2.2);
  // Codage d'angle droit en (x,y), côtés de directions a et a+90 degrés
  const droit=(x,y,a,q=9)=>{const u=P(x,y,q,a),v=P(x,y,q*1.4142,a+45),w=P(x,y,q,a+90);return `<path d="M${u.join(' ')}L${v.join(' ')}L${w.join(' ')}" fill="none" stroke="${R}" stroke-width="2"/>`;};

  // ── 1. Entiers et décimaux ──
  const centaines=im(212,
    [[14,'le chiffre','des centaines : 5',[1],B],[184,'le nombre','de centaines : 45',[0,1],OT]].map(([x,a,b,l,c])=>[...'4587'].map((q,i)=>r(x+i*35,40,35,38,l.includes(i)?J:'#fff',S)+T(x+17.5+i*35,67,q,23)).join('')+T(x+70,16,a,12.5,c)+T(x+70,32,b,12.5,c)).join('')
    +sep(92)+suite(45,i=>r(14+(i%10)*16,104+Math.floor(i/10)*16,13,13,i<40?BP:OP,B1))
    +T(186,136,'4 milliers',12,B,'start')+T(186,151,'= 40 centaines',12,B,'start')+T(106,180,'+ 5 centaines',12,OT,'start')+T(170,203,'4 587 = 45 centaines + 87 unités',13.5,R),
    'Dans 4 587, le chiffre des centaines est 5, mais il y a 45 centaines : 40 dans les 4 milliers et 5 de plus');
  const comparer=im(226,
    droite(28,298,62,10,{0:'3',10:'4'},{z:14})+T(55,84,'3,1',11,G)+T(82,84,'3,2',11,G)+point(68.5,62,'3,15',B)+point(271,62,'3,9',R)
    +T(170,20,'1 intervalle = 0,1',12,G)+sep(100)
    +[[20,1,5,'3,15','15 centièmes',BP,B],[190,9,0,'3,90','90 centièmes',RP,R]].map(([x,k,m,s,t,c,d])=>quad(x,112,10,10,8,'#fff')+quad(x,112,k,10,8,c)+(m?quad(x+k*8,112+(10-m)*8,1,m,8,c):'')+contour(x,112,80,80)+T(x+89,150,s,16,d,'start')+T(x+44,208,'3 et '+t,11.5,d)).join('')
    +T(154,188,'&lt;',24),
    'Sur une droite graduée de 3 à 4, 3,15 est entre 3,1 et 3,2, bien avant 3,9. Dans un carré de 100 centièmes, 15 carreaux contre 90');
  const arrondir=im(176,
    [...'12,768'].map((q,i)=>{const x=85+i*34;return i===2?T(x,42,',',28):r(x-15,14,30,36,i===3?J:i===4?OP:'#fff',S)+T(x,40,q,22);}).join('')
    +T(187,66,'dixièmes',11)+T(262,66,'centièmes : 5 ou +',11,OT)
    +droite(30,300,128,10,{0:'12,7',10:'12,8'},{z:13})+L(165,112,165,142,G,2,TIR)+T(165,155,'milieu : 12,75',11,G)+C(213.6,128,5,R,'')+T(200,108,'12,768',13,R)+fleche(221,121,295,121,R,-7,2)+T(278,104,'plus proche',11.5,R),
    'Dans 12,768, le chiffre après les dixièmes est 6. Sur la droite, 12,768 dépasse le milieu 12,75 : il est plus proche de 12,8');

  // ── 2. Opérations ──
  const glisse=im(232,
    ['dizaines','unités','dixièmes','centièmes'].map((s,i)=>T(135+i*54,16,s,11,i<2?B:OT)).join('')
    +[['3,45','.345',24],['3,45 × 10','345.',58],['56','56..',116],['56 × 0,1','.56.',150],['56 × 0,01','.056',184]].map(([s,q,y],j)=>T(54,y+21,s,15,j===0||j===2?N:R)+[...q].map((c,i)=>r(108+i*54,y,54,30,c==='.'?'#fff':c==='0'?GR:j===0||j===2?BP:J,S)+(c==='.'?'':T(135+i*54,y+22,c,19,c==='0'?G:N))).join('')+(q[2]!=='.'?C(216,y+17,9,'#fff',`stroke="${R}" stroke-width="1.5"`)+T(216,y+21,',',26,R):'')).join('')
    +T(170,104,'34,5 est 10 fois plus grand que 3,45.',11.5,B)+T(170,229,'5,6 et 0,56 sont plus petits que 56.',11.5,R),
    'Tableau : 3,45 fois 10 donne 34,5 ; 56 fois 0,1 donne 5,6 ; 56 fois 0,01 donne 0,56. La virgule reste après les unités');
  const euclide=im(204,
    quad(34,30,13,12,12,BP,'#5D7FA8',.8)+suite(14,i=>L(34+i*12,30,34+i*12,174,N,1.8))+L(34,30,190,30,N,1.8)+L(34,174,190,174,N,1.8)+r(200,162,12,12,R,S)
    +T(112,18,'13 colonnes',12.5,B)+T(17,98,'12',14,OT)+T(206,154,'1',13,R)
    +T(276,38,'157 =',15)+T(276,58,'12 × 13 + 1',15)
    +[['dividende : 157',N],['diviseur : 12',OT],['quotient : 13',B],['reste : 1',R]].map(([s,c],i)=>T(276,84+i*18,s,12,c)).join('')+T(276,172,'1 &lt; 12',14,R)
    +T(112,194,'157 carreaux en colonnes de 12',11.5),
    '157 carreaux rangés en 13 colonnes de 12, il en reste 1');
  const pts=(x,y,l,h,f)=>suite(h,j=>suite(l,i=>C(x+i*16,y+j*16,6,f,B1)));
  const priorites=im(176,
    [[6,'5 + 3 × 4'],[174,'(5 + 3) × 4']].map(([x,s])=>cadre(x,6,160,164)+T(x+80,28,s,17)).join('')
    +pts(18,76,5,1,BP)+T(103,81,'+',17)+r(112,48,50,56,'none',`rx="6" stroke="${OT}" stroke-width="1.5" ${TIR}`)+suite(3,j=>suite(4,i=>C(119+i*12,58+j*18,5,O,B1)))
    +T(50,118,'5',13,B)+T(130,118,'3 × 4 = 12',11.5,OT)+T(86,142,'5 + 12',13)+T(86,162,'= 17',16,R)
    +pts(198,52,5,4,BP)+suite(4,j=>suite(3,i=>C(278+i*16,52+j*16,6,O,B1)))+T(254,122,'4 lignes de 5 + 3 = 8',11.5)+T(254,142,'8 × 4',13)+T(254,162,'= 32',16,R),
    'À gauche, 5 points et 3 rangées de 4 points font 17. À droite, 4 lignes de 5 plus 3 points font 32');

  // ── 3. Fractions : sens ──
  const quotient=im(184,
    T(170,18,'3 unités à partager en 4 parts égales',12.5)
    +suite(3,k=>suite(4,i=>bloc(14+k*108+i*24,28,24,32,i?'#fff':J,i+1,13,i?G:N)))
    +suite(3,k=>fleche(26+k*108,64,146+k*24,92,R,0,1.8))
    +suite(4,i=>bloc(134+i*24,96,24,32,i<3?J:'#fff',i<3?'1':'',13))+contour(134,96,96,32,N,2.5)+T(60,109,'la part',12)+T(60,125,'numéro 1',12)+T(275,109,'1 unité',11.5,G)+T(275,125,'= 4 quarts',11.5,G)
    +calc(158,[[74,'3 ÷ 4',N],[124,'='],[156,['3','4'],R],[188,'='],[228,'0,75',B]],17),
    'Trois bandes coupées chacune en quatre. La part numéro 1 prend un quart de chaque bande, soit trois quarts d’unité');
  const vingtq=im(196,
    [[14,'2','3',3,2,'16',BP,B],[88,'5','8',8,5,'15',OP,OT]].map(([y,a,b,n,k,v,c,d])=>barre(14,y,264,34,n,k,c)+suite(23,i=>L(25+i*11,y+22,25+i*11,y+34,'#4A4036',.8))+suite(n-1,i=>L(n2(14+(i+1)*264/n),y,n2(14+(i+1)*264/n),y+34,N,2.6))+fr(302,y+16,a,b,16)+T(14+v*5.5,y+50,v+' petites parts sur 24',12,d)).join('')
    +L(190,8,190,126,R,2,TIR)
    +calc(166,[[60,['2','3'],B],[86,'='],[116,['16','24'],B],[154,'&gt;',R],[190,['15','24'],OT],[222,'='],[248,['5','8'],OT]],17),
    'Deux tiers et cinq huitièmes sur deux barres égales partagées en 24 : 16 petites parts contre 15');
  const septtiers=im(136,
    droite(26,296,72,9,{0:'0',3:'1',6:'2',9:'3'},{z:15})+suite(7,i=>fleche(26+i*30,64,56+i*30,64,B,-8,1.6)+T(41+i*30,45,i+1,12,B))+C(236,72,5,R,'')+fr(244,26,'7','3',17,R)
    +T(116,111,'3/3',12,G)+T(206,111,'6/3',12,G)+T(296,111,'9/3',12,G)+T(120,20,'un saut = 1/3',12.5,B)+T(66,130,'2 &lt; 7/3 &lt; 3',14,R)+T(236,130,'7/3 = 2 + 1/3',14,R),
    'Droite graduée en tiers de 0 à 3 : après 7 sauts d’un tiers, on arrive à 7/3, un peu après 2');

  // ── 4. Fractions : calcul ──
  const douz=(y,k,n,c)=>barre(14,y,252,30,12,k,c)+suite(n+1,i=>L(n2(14+i*252/n),y-3,n2(14+i*252/n),y+33,N,3));
  const diff=im(188,
    douz(16,9,4,BP)+fr(300,31,'3','4',16,B)+T(108,63,'9 douzièmes',12,B)+douz(80,8,3,OP)+fr(300,95,'2','3',16,OT)+T(98,128,'8 douzièmes',12,OT)
    +r(182,80,21,30,RP,`stroke="${R}" stroke-width="2.5"`)+L(203,46,203,80,R,2,TIR)+T(192.5,100,'?',15,R)+T(222,128,'l’écart : 1/12',12,R)
    +calc(160,[[60,['3','4'],B],[84,'−'],[108,['2','3'],OT],[134,'='],[162,['9','12'],B],[190,'−'],[216,['8','12'],OT],[246,'='],[272,['1','12'],R]],17),
    'Trois quarts font neuf douzièmes, deux tiers font huit douzièmes : l’écart est un douzième');
  const oeuf=(x,y,c)=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="12" fill="${c}" ${S}/>`;
  const oeufs=im(158,
    suite(3,g=>r(20+g*102,30,96,68,g<2?J:'#fff',`rx="10" ${S}`)+suite(4,i=>oeuf(50+g*102+(i%2)*36,48+Math.floor(i/2)*31,g<2?'#FFF6DF':'#EDE6DA'))+T(68+g*102,116,'1/3 : 4 œufs',12,g<2?OT:G))
    +accol(20,218,28,-1,R)+T(119,13,'2/3',13,R)+T(170,148,'12 ÷ 3 = 4, puis 4 × 2 = 8 œufs',14,R),
    'Douze œufs en trois groupes de quatre : deux groupes, soit deux tiers, font huit œufs');
  const livre=im(168,
    suite(20,i=>r(10+i*16,46,16,36,i<5?BP:i<13?OP:VP,B1))+L(90,42,90,86,N,3)+L(218,42,218,86,N,3)+contour(10,46,320,36)
    +T(50,20,'lundi',12,B)+T(50,37,'1/4 = 5/20',12,B)+T(154,20,'mardi',12,OT)+T(154,37,'2/5 = 8/20',12,OT)+T(274,37,'il reste',12,V)
    +accol(10,218,88,1,N)+T(114,114,'déjà lu : 13/20',12.5)+accol(218,330,88,1,V)+T(274,114,'7/20',14,V)+T(170,152,'20/20 − 13/20 = 7/20',15,V),
    'Le livre partagé en vingt parts : 5 lues lundi, 8 mardi, il en reste 7');

  // ── 5. Problèmes ──
  const billes=im(166,
    T(36,37,'Tom',12.5,B)+bloc(70,16,72,32,BP,'18',15)+T(36,85,'Inès',12.5,OT)+bloc(70,64,72,32,OP,'18',15)+bloc(142,64,72,32,OP,'18',15)
    +`<path d="M226 16h8V96h-8M234 56h8" fill="none" stroke="${N}" stroke-width="1.8"/>`+T(286,53,'54 billes',13)+T(286,69,'en tout',11.5)
    +T(170,124,'3 parts égales : 54 ÷ 3 = 18',13.5,R)+T(100,150,'Tom : 18',13,B)+T(226,150,'Inès : 2 × 18 = 36',13,OT),
    'Une barre pour Tom, deux barres pareilles pour Inès, 54 billes en tout : chaque barre vaut 18');
  const pull=im(224,
    [20,126].map((y,k)=>T(44,y+20,'tee-shirt',12,B)+bloc(84,y,104,30,BP,k?'13 €':'?',15,k?N:R)+T(44,y+58,'pull',12,OT)+bloc(84,y+38,104,30,BP,k?'13 €':'?',15,k?N:R)+(k?r(188,y+38,60,30,'none',`stroke="${G}" stroke-width="1.5" ${TIR}`):bloc(188,y+38,60,30,OP,'15 €',14))+`<path d="M256 ${y}h6V${y+68}h-6M262 ${y+34}h6" fill="none" stroke="${N}" stroke-width="1.8"/>`+T(302,y+40,k?'26 €':'41 €',17,k?R:N)).join('')
    +fleche(218,92,218,160,R,0,2)+T(212,113,'j’enlève 15 : 41 − 15 = 26',11.5,R,'end')+T(170,216,'26 ÷ 2 = 13 €, et le pull : 13 + 15 = 28 €',13,R),
    'Deux barres égales et 15 euros de plus font 41 euros. Sans les 15 euros, deux barres égales font 26 euros, donc 13 euros chacune');
  const al=(x1,y1,x2,y2,c)=>L(x1,y1,x2,y2,c,4,'stroke-linecap="round"')+C(x2,y2,3.2,N,'');
  const c3=(x,y,c)=>al(x+4,y,x+30,y,c)+al(x+34,y+4,x+34,y+30,c)+al(x+30,y+34,x+4,y+34,c);
  const allum=(x,y,n)=>al(x,y+30,x,y+4,R)+suite(n,i=>c3(x+i*34,y,i%2?O:B));
  const motif=im(158,
    allum(22,14,1)+allum(98,14,2)+allum(208,14,3)
    +[[39,1,4],[132,2,7],[259,3,10]].map(([x,a,b])=>T(x,70,'1 + 3 × '+a,13)+T(x,90,'= '+b,15,R)).join('')+sep(104)
    +T(170,124,'1 au départ, puis 3 par carré',12.5)+T(170,147,'20 carrés : 1 + 3 × 20 = 61',15,V),
    'Un, deux puis trois carrés alignés : 4, 7 puis 10 allumettes. Une allumette au départ, puis 3 par carré');

  // ── 6. Proportionnalité ──
  const cx=i=>144.5+i*53;
  const pommes=im(198,r(6,46,112,34,BP,S)+T(62,67,'Masse (kg)',12.5)+r(6,80,112,34,OP,S)+T(62,101,'Prix (€)',12.5)
    +suite(4,i=>r(118+i*53,46,53,34,'#fff',S)+T(cx(i),69,[1,2,4,6][i],17)+r(118+i*53,80,53,34,'#fff',S)+T(cx(i),103,['2,5','5','10','15'][i],17))
    +[[42,-1],[118,1]].map(([y,s])=>fleche(cx(1)-5,y,cx(0)+4,y,V,s>0?-9:9,2.2)+fleche(cx(1)+5,y,cx(2)-4,y,R,s*9,2.2)+T(cx(.5),s>0?y+26:y-20,'÷ 2',14,V)+T(cx(1.5),s>0?y+26:y-20,'× 2',14,R)).join('')
    +[63,97].map(y=>[['+',1.5],['=',2.5]].map(([s,i])=>C(cx(i),y,8.5,B,'')+T(cx(i),y+5,s,14,'#fff')).join('')).join('')
    +T(10,162,'÷ 2 : retour à l’unité',12,V,'start')+T(178,162,'× 2 : multiplicative',12,R,'start')+T(10,184,'+ : additive, 2 kg + 4 kg = 6 kg et 5 € + 10 € = 15 €',11.5,B,'start'),
    'Tableau : 1 kg coûte 2,50 euros, 2 kg 5 euros, 4 kg 10 euros, 6 kg 15 euros. Les mêmes opérations sur les deux lignes');
  const soldes=im(184,
    T(170,16,'100 % = 40 €',13.5)+accol(10,330,32,-1)+suite(10,i=>r(10+i*32,36,32,38,i<8?VP:RP,B1)+(i<8?T(26+i*32,60,'4 €',12):''))+r(266,36,16,38,VP,B1)+r(282,36,16,38,RP,B1)+T(314,60,'4 €',12)+L(282,32,282,78,R,3)
    +accol(10,282,80,1,V)+T(146,108,'34 € à payer',14,V)+accol(282,330,80,1,R)+T(306,106,'−15 %',13,R)+T(306,122,'= −6 €',13,R)
    +T(12,136,'10 % de 40 € : 40 ÷ 10 = 4 €',12.5,N,'start')+T(12,155,'5 % : la moitié de 4 €, donc 2 €',12.5,N,'start')+T(12,174,'15 % : 4 + 2 = 6 €, et 40 − 6 = 34 €',12.5,R,'start'),
    'Une barre de 40 euros en dix parts de 4 euros. On retire une part et demie, 6 euros : il reste 34 euros');
  const echelle=im(194,
    T(14,20,'sur le plan',12.5,B,'start')+T(318,20,'8 cm',15,B,'end')+r(22,30,288,22,'#FFF4CF',S)+suite(9,i=>L(22+i*36,30,22+i*36,i%8?44:52,N,1.8))+suite(8,i=>T(40+i*36,49,'1 cm',10.5))
    +suite(8,i=>i>2&&i<5?'':fleche(40+i*36,58,40+i*36,88,G,0,1.6))+T(166,78,'× 500',16,R)
    +suite(8,i=>bloc(22+i*36,92,36,26,VP,'5 m',12))+T(14,140,'en réalité',12.5,V,'start')+T(318,140,'40 m',15,V,'end')
    +T(170,164,'1 cm représente 500 cm = 5 m',12.5)+T(170,185,'8 × 500 = 4 000 cm = 40 m',14,R),
    'Huit centimètres sur le plan au 1/500 : chaque centimètre représente 5 mètres, donc 40 mètres en réalité');

  // ── 7. Longueurs ──
  const contourR=im(196,
    r(70,30,108,40.5,'#fff')+L(70,30,178,30,B,5)+L(178,30,178,70.5,O,5)+L(178,70.5,70,70.5,B,5)+L(70,70.5,70,30,O,5)+T(124,20,'120 cm',12.5,B)+T(208,55,'45 cm',12.5,OT)+C(70,30,5,R,'')+T(282,46,'1,2 m',13)+T(282,62,'= 120 cm',13)
    +fleche(124,80,124,102,N)+T(136,96,'je déroule le contour',12,G,'start')
    +[[21.5,108,B,'120'],[129.5,40.5,O,'45'],[170,108,B,'120'],[278,40.5,O,'45']].map(([x,w,c,s])=>L(x,122,x+w,122,c,6)+L(x,114,x,130,N,1.8)+T(n2(x+w/2),146,s,13,c===B?B:OT)).join('')+L(318.5,114,318.5,130,N,1.8)+C(21.5,122,5,R,'')
    +T(170,180,'P = 2 × (120 + 45) = 330 cm = 3,3 m',14.5,R),
    'Le contour du rectangle de 120 cm sur 45 cm déroulé : 120, 45, 120 et 45 font 330 cm');
  const roue=im(192,
    [[46,0],[281.5,1]].map(([x,f])=>C(x,52,37.5,f?'none':'#fff',`stroke="${f?G:N}" stroke-width="3" ${f?TIR:''}`)+C(x,52,3,N,'')+C(x,89.5,5.5,R,'')).join('')+L(8.5,52,83.5,52,O,3)+T(46,45,'60 cm',12,OT)
    +L(4,91,336,91,G,1.5)+L(46,91,281.5,91,R,4)+C(46,90,5.5,R,'')+C(281.5,90,5.5,R,'')+fleche(104,46,222,46,B)+T(163,36,'un tour',13,B)+T(163,80,'environ 188 cm',13,R)
    +suite(3,i=>bloc(46+i*75,106,75,24,OP,'60 cm',12))+r(271,106,10.5,24,J,S)+L(281.5,94,281.5,138,R,1.5,TIR)+T(158,146,'3 diamètres et un petit bout',12,OT)
    +T(170,178,'π × 60 ≈ 3,14 × 60 = 188,4 cm',14.5,R),
    'Une roue de diamètre 60 cm avance d’environ 188 cm en un tour : un peu plus de trois diamètres');
  const composee=im(198,
    p('M40 34H160A42 42 0 0 1 160 118H40Z','#fff')+L(160,118,40,118,B,4)+L(40,118,40,34,B,4)+L(40,34,160,34,B,4)+`<path d="M160 34A42 42 0 0 1 160 118" fill="none" stroke="${O}" stroke-width="4"/>`+L(160,36,160,116,G,2,TIR)
    +T(100,24,'6 cm',12.5,B)+T(100,136,'6 cm',12.5,B)+T(20,80,'4 cm',12,B)+T(128,72,'intérieur :',10.5,G)+T(128,85,'à ne pas',10.5,G)+T(128,98,'compter',10.5,G)
    +T(272,46,'demi-cercle',12.5,OT)+T(272,62,'de diamètre 4 cm',12,OT)+T(272,86,'π × 4 ÷ 2',13,OT)+T(272,104,'≈ 6,28 cm',13,OT)
    +T(170,164,'3 côtés : 6 + 4 + 6 = 16 cm',13,B)+T(170,186,'P ≈ 16 + 6,28 = 22,28 cm',14.5,R),
    'Rectangle de 6 cm sur 4 cm suivi d’un demi-cercle : on compte trois côtés et la moitié du cercle, pas le côté intérieur');

  // ── 8. Aires, volumes, durées ──
  const chambre=im(196,
    quad(28,30,4,3,36,BP,'#5D7FA8',1)+quad(172,66,2,2,36,OP,'#A07040',1)+`<path d="M28 30H172V66H244V138H28Z" fill="none" stroke="${N}" stroke-width="3"/>`+L(172,66,172,138,N,2,TIR)
    +suite(12,i=>T(46+(i%4)*36,53+Math.floor(i/4)*36,i+1,13,B))+suite(4,i=>T(190+(i%2)*36,89+Math.floor(i/2)*36,i+1,13,OT))
    +T(100,22,'4 m',12.5,B)+T(15,89,'3 m',12,B)+T(208,58,'2 m',12.5,OT)+T(258,106,'2 m',12.5,OT)+r(272,30,14,14,'#fff',S)+T(310,42,'= 1 m²',12)
    +T(100,158,'4 × 3 = 12 m²',13,B)+T(218,158,'2 × 2 = 4 m²',13,OT)+T(170,186,'Aire totale : 12 + 4 = 16 m²',14.5,R),
    'Chambre en L : un rectangle de 12 carrés de 1 m² et un carré de 4 carrés de 1 m²');
  const volume=(()=>{const s=21,dx=11,dy=9,x=14,y=68,col=[BP,OP,J];
    const pave=suite(4,j=>suite(5,i=>poly([[x+i*s+j*dx,y-j*dy],[x+(i+1)*s+j*dx,y-j*dy],[x+(i+1)*s+(j+1)*dx,y-(j+1)*dy],[x+i*s+(j+1)*dx,y-(j+1)*dy]],col[2],B1)))
      +suite(3,k=>suite(5,i=>r(x+i*s,y+(2-k)*s,s,s,col[k],B1))+suite(4,j=>{const a=x+5*s,b=y+(2-k)*s;return poly([[a+j*dx,b-j*dy],[a+(j+1)*dx,b-(j+1)*dy],[a+(j+1)*dx,b-(j+1)*dy+s],[a+j*dx,b-j*dy+s]],col[k],B1);}));
    return im(206,pave+T(66,149,'5 cubes',12)+T(150,128,'4 rangées',12,N,'start')
      +[2,1,0].map((k,e)=>{const yy=10+e*38;return quad(214,yy,5,4,8,col[k],'#4A4036',.8)+contour(214,yy,40,32,N,1.4)+T(262,yy+21,'20 cubes',12.5,N,'start');}).join('')
      +T(170,176,'un étage : 4 × 5 = 20 cubes',13,B)+T(170,197,'3 étages : 3 × 20 = 60 cubes, soit 60 cm³',13.5,R),
      'Empilement de 3 étages de 4 rangées de 5 cubes ; à droite, chaque étage vu de dessus contient 20 cubes ; 60 cubes en tout');})();
  const tx=m=>n2(32+m*2.5);
  const film=im(150,
    L(12,84,328,84,N,2.5)+[0,60,75,110].map(m=>L(tx(m),76,tx(m),92,N,2.5)).join('')
    +fleche(tx(0),73,tx(60),73,B,-15,2.4)+T(tx(30),35,'+ 1 h',14,B)+fleche(tx(60),73,tx(75),73,V,-8,2)+T(tx(67.5),42,'+ 15 min',12,V)+fleche(tx(75),73,tx(110),73,OT,-10,2.2)+T(tx(95),42,'+ 35 min',12,OT)
    +T(tx(0),109,'20 h 45',12.5)+T(tx(60)-8,109,'21 h 45',12.5)+T(tx(75)+8,109,'22 h',12.5)+T(tx(110)-4,109,'22 h 35',13,R)+T(170,138,'1 h + 15 min + 35 min = 1 h 50 min',13.5),
    'De 20 h 45, on ajoute 1 h, puis 15 min pour arriver à 22 h, puis 35 min : 22 h 35');

  // ── 9. Géométrie ──
  const notations=im(194,
    [['droite','(AB)',44,1],['demi-droite','[AB)',92,2],['segment','[AB]',140,3]].map(([a,b,y,k])=>L(k===1?106:150,y,k===3?250:332,y,[B,OT,V][k-1],3)+croix(150,y,N)+croix(250,y,N)+T(150,y-10,'A',14)+T(250,y-10,'B',14)+T(48,y-3,a,12.5,[B,OT,V][k-1])+T(48,y+14,b,15,[B,OT,V][k-1])).join('')
    +T(200,62,'illimitée des deux côtés',11.5,B)+T(200,112,'illimitée du côté de B',11.5,OT)
    +fleche(200,160,246,160,N,0,1.8)+fleche(200,160,154,160,N,0,1.8)+T(200,182,'AB : la longueur du segment',12),
    'La droite (AB) dépasse A et B, la demi-droite [AB) part de A et dépasse B, le segment [AB] s’arrête en A et en B');
  const mediatrice=(()=>{const pan=(k,f)=>{const x=4+k*112,a=x+22,b=x+86,y=84,q=45;return cadre(x,6,108,156)+num(k+1,x+14,20)+f(a,b,y,q)+L(a,y,b,y,N,2.5)+L(a,y-4,a,y+4,N,2)+L(b,y-4,b,y+4,N,2)+T(a-10,y+5,'A',13)+T(b+10,y+5,'B',13);};
    const aA=(a,y,q)=>arc(a,y,q,28,62,B,2.2)+arc(a,y,q,-62,-28,B,2.2),aB=(b,y,q)=>arc(b,y,q,118,152,OT,2.2)+arc(b,y,q,208,242,OT,2.2),h=31.64;
    return im(168,pan(0,(a,b,y,q)=>aA(a,y,q)+L(a,y,...P(a,y,q,34),B,1.5,TIR))+pan(1,(a,b,y,q)=>aA(a,y,q)+aB(b,y,q)+L(b,y,...P(b,y,q,146),OT,1.5,TIR))
      +pan(2,(a,b,y,q)=>{const m=(a+b)/2;return aA(a,y,q)+aB(b,y,q)+L(m,14,m,154,R,2.8)+C(m,n2(y-h),3.5,N,'')+C(m,n2(y+h),3.5,N,'')+T(m+16,y-h-3,'M',13)+T(m+16,y+h+12,'N',13)+carre(m,y,1,-1,8)+marque([a,y],[m,y],2)+marque([m,y],[b,y],2);}),
      'Construction de la médiatrice au compas : deux arcs depuis A, deux arcs depuis B, puis la droite qui passe par les deux points M et N');})();
  const circonscrit=(()=>{const o=[108,104],q=78,A=[98,212,328],s=A.map(a=>P(...o,q,a)),mid=[155,270,33];
    const m=[[0,1],[1,2],[2,0]].map(([i,j])=>[(s[i][0]+s[j][0])/2,(s[i][1]+s[j][1])/2]);
    return im(208,C(...o,q,'#fff',`stroke="${B}" stroke-width="3"`)+poly(s,OP)+mid.map((a,i)=>L(...P(...o,24,a+180),...P(...o,92,a),R,2)+droit(...m[i].map(n2),a+90,7)).join('')
      +s.map(z=>L(...o,...z,B,1.8,TIR)).join('')+[[0,1],[1,2],[2,0]].map(([i,j],k)=>marque(s[i],s[j],k+1,.25)+marque(s[i],s[j],k+1,.75)).join('')
      +C(...o,5,N,'')+T(o[0]+11,o[1]-12,'O',15)+[['A',-4,-7],['B',-11,9],['C',11,9]].map(([t,a,b],i)=>T(s[i][0]+a,s[i][1]+b,t,15)).join('')
      +T(268,34,'les 3 médiatrices',12,R)+T(268,50,'se coupent en O',12,R)+T(268,86,'OA = OB = OC',14,B)+T(268,122,'cercle circonscrit',12,B)+T(268,138,'de centre O',12,B),
      'Triangle ABC, ses trois médiatrices en rouge qui se coupent en O, et le cercle de centre O qui passe par A, B et C');})();

  // ── 10. Angles ──
  const rapporteur=(()=>{const o=[170,158],g=suite(37,i=>{const a=i*5;return L(...P(...o,150,a),...P(...o,i%2?145:141,a),N,i%2?.9:1.6);});
    return im(212,sect(...o,150,0,180,'#fff')+sect(...o,60,0,50,J,'')+g+suite(19,i=>{const a=P(...o,130,i*10),b=P(...o,107,i*10),h=i===5;return (h?C(a[0],a[1],12,VP,`stroke="${V}" stroke-width="2"`):'')+T(a[0],n2(a[1]+(i%18?4:-2)),i*10,10.5,h?V:B)+T(b[0],n2(b[1]+(i%18?4:-2)),180-i*10,10,h?R:G);})
      +cot(...o,160,0,N,3)+L(...o,...P(...o,94,50),N,3)+L(...P(...o,142,50),...P(...o,162,50),N,3)+C(...o,4.5,R,'')+T(206,146,'50°',14)+T(170,178,'le centre, sur le sommet',11.5,R)
      +T(170,201,'Angle aigu : je lis 50°, pas 130°.',13.5,V),
      'Rapporteur avec deux graduations : en partant du 0 du côté de l’angle, on lit 50 degrés et non 130');})();
  const particuliers=im(244,
    [[6,6],[174,6],[6,126],[174,126]].map(([x,y],k)=>cadre(x,y,160,112)+T(x+80,y+104,['adjacents','opposés par le sommet','supplémentaires','complémentaires'][k],12.5,R)).join('')
    +sect(44,84,46,0,35,BP)+sect(44,84,46,35,80,OP)+cot(44,84,84,0)+cot(44,84,72,35,B,4)+cot(44,84,68,80)+T(74,78,'1',13)+T(70,56,'2',13)+T(132,24,'côté',11,B)+T(132,37,'commun',11,B)
    +sect(254,54,32,-18,38,J)+sect(254,54,32,162,218,J)+[-18,38].map(a=>L(...P(254,54,62,a),...P(254,54,62,a+180),N,3)).join('')+T(302,55,'56°',13)+T(207,62,'56°',13)
    +sect(86,206,46,0,50,BP)+sect(86,206,46,50,180,OP)+L(20,206,152,206,N,3)+cot(86,206,66,50)+T(116,198,'50°',13)+T(70,188,'130°',13)+T(42,147,'50 + 130',11.5)+T(42,161,'= 180°',12)
    +sect(210,206,48,0,30,BP)+sect(210,206,48,30,90,OP)+cot(210,206,72,0)+cot(210,206,66,90)+cot(210,206,72,30)+T(246,200,'30°',12)+T(229,182,'60°',12)+carre(210,206,1,-1,8)+T(296,147,'60 + 30',11.5)+T(296,161,'= 90°',12),
    'Angles adjacents avec un côté commun ; opposés par le sommet, de même mesure ; supplémentaires, 50 et 130 degrés ; complémentaires, 30 et 60 degrés');
  const somme=(()=>{const A=[80,20],Bb=[28,131.5],c=[132,131.5];
    return im(206,poly([A,Bb,c],'#fff')+sect(...A,46,245,295,J)+sect(...Bb,34,0,65,BP)+sect(...c,34,115,180,OP)+L(...A,...Bb,N,2.5)+L(...A,...c,N,2.5)+L(...Bb,...c,N,2.5)
      +T(80,57,'50°',12)+T(47,125,'65°',11.5)+T(113,125,'65°',11.5)+T(80,14,'A',14)+T(16,138,'B',14)+T(144,138,'C',14)
      +fleche(146,84,178,84,N)+T(162,72,'j’assemble',10.5,G)
      +sect(256,116,60,0,65,OP)+sect(256,116,60,65,115,J)+sect(256,116,60,115,180,BP)+L(184,116,328,116,R,3)+T(290,98,'C 65°',12)+T(256,76,'A 50°',12)+T(222,98,'B 65°',12)+T(256,135,'un angle plat : 180°',12.5,R)
      +T(170,172,'50 + 65 + 65 = 180°',15)+T(170,195,'Angle en C : 180 − (50 + 65) = 65°',13,R),
      'Les trois angles du triangle, 50, 65 et 65 degrés, mis côte à côte forment un angle plat de 180 degrés');})();

  // ── 11. Symétrie, solides ──
  const symetrique=im(176,
    [0,1,2].map(k=>{const x=4+k*112,h=x+54,a=h-36,b=h+36,y=92;return cadre(x,6,108,162)+num(k+1,x+14,20)
      +(k===0?`<g transform="translate(${h} ${y}) scale(-1 1)">${p('M0 0V-66L46 0ZM10 -10H26L10 -33Z','#F4CE5E','fill-rule="evenodd" opacity=".85" '+S)}</g>`:'')
      +L(h,14,h,160,R,2.8)+T(h+14,156,'(d)',12,R)+L(x+6,y,x+102,y,G,1.8,k?'':TIR)+carre(h,y,1,-1,8)
      +(k?L(a,y,h,y,B,3.5)+T(h-(k===2?18:23),y+34,k===2?'2,5':'2,5 cm',11.5,B)+`<path d="M${a} ${y+8}v5H${h-2}v-5" fill="none" stroke="${B}" stroke-width="1.5"/>`:'')
      +(k===2?L(h,y,b,y,B,3.5)+T(h+18,y+34,'2,5',11.5,B)+`<path d="M${h+2} ${y+8}v5H${b}v-5" fill="none" stroke="${B}" stroke-width="1.5"/>`+croix(b,y)+T(b,y-12,'A’',15,R):'')
      +croix(a,y,N)+(k?T(a,y-12,'A',15):T(a-6,y+20,'A',15))+T(h+11,y-14,'H',13);}).join(''),
    'À l’équerre, on trace la perpendiculaire à (d) passant par A, on mesure AH, puis on reporte la même longueur de l’autre côté : A’');
  const axes=im(232,
    suite(6,i=>{const x=4+(i%3)*112,y=4+Math.floor(i/3)*114,X=x+54,Y=y+44,ax=(l,q)=>l.map(a=>L(...P(X,Y,q,a),...P(X,Y,q,a+180),R,2,TIR)).join('');
      const E=[90,210,330].map(a=>P(X,Y+4,34,a));
      return cadre(x,y,108,110)+[()=>poly([[X,Y-32],[X-20,Y+28],[X+20,Y+28]],BP)+marque([X,Y-32],[X-20,Y+28])+marque([X,Y-32],[X+20,Y+28])+ax([90],39),
        ()=>poly(E,VP)+suite(3,k=>marque(E[k],E[(k+1)%3],2,.3))+[90,210,330].map(a=>L(...P(X,Y+4,42,a),...P(X,Y+4,26,a+180),R,2,TIR)).join(''),
        ()=>r(X-36,Y-20,72,40,J,S)+L(X-46,Y,X+46,Y,R,2,TIR)+L(X,Y-32,X,Y+32,R,2,TIR),
        ()=>poly([[X,Y-34],[X+22,Y],[X,Y+34],[X-22,Y]],OP)+L(X,Y-40,X,Y+40,R,2,TIR)+L(X-34,Y,X+34,Y,R,2,TIR),
        ()=>r(X-25,Y-25,50,50,'#E6D4F0',S)+ax([0,90],36)+ax([45,135],42),
        ()=>C(X,Y,30,BP)+ax([0,30,60,90,120,150],38)][i]()
        +T(X,y+102,['isocèle : 1','équilatéral : 3','rectangle : 2','losange : 2','carré : 4','cercle : infinité'][i],12);}),
    'Axes de symétrie en pointillés : 1 pour le triangle isocèle, 3 pour l’équilatéral, 2 pour le rectangle et le losange, 4 pour le carré, une infinité pour le cercle');
  const patrons=im(232,
    [[1,0,'A',BP],[0,1,'C',VP],[1,1,'B',OP],[2,1,'C',VP],[1,2,'A',BP],[1,3,'B',OP]].map(([i,j,s,c])=>bloc(16+i*34,12+j*34,34,34,c,s,15)).join('')
    +fleche(128,80,168,80,N)+T(148,70,'je plie',11.5)+(()=>{const x=184,y=60,a=54,d=22;return poly([[x,y],[x+d,y-d],[x+a+d,y-d],[x+a,y]],BP)+poly([[x+a,y],[x+a+d,y-d],[x+a+d,y-d+a],[x+a,y+a]],VP)+bloc(x,y,a,a,OP,'B',17)+T(x+a/2+d/2,y-5.5,'A',15)+T(x+a+d/2,y+a/2-5,'C',14);})()
    +T(302,62,'✓ cube',13,V)+T(240,140,'même lettre : faces opposées',11.5,G)+sep(158)
    +['A','B','A','B','A','B'].map((s,i)=>bloc(16+i*32,172,32,32,i>3?RP:i%2?OP:BP,s,15)).join('')+T(276,186,'✗ pas un patron',12.5,R)+T(276,202,'aucune face C',11.5,R)+T(176,221,'se superposent',11.5,R),
    'La croix de six carrés se plie en cube. Six carrés en ligne : les deux derniers se superposent aux deux premiers et il manque deux faces');

  // ── 12. Données ──
  const by=v=>150-v*12.5,sports=im(218,
    suite(11,i=>L(36,by(i),330,by(i),i?'#D5DAE3':N,i?1:2.2)+(i%2?'':T(28,by(i)+4,i,12,N,'end')))+L(36,22,36,150,N,2.2)
    +[['Foot',9],['Danse',6],['Natation',7],['Basket',3]].map(([s,v],i)=>r(56+i*70,by(v),44,n2(v*12.5),i%3?GR:J,S)+T(78+i*70,by(v)-5,v,14,i%3?N:R)+T(78+i*70,166,s,12)).join('')
    +T(10,12,'effectif',11.5,N,'start')+T(190,186,'sport préféré',11.5,G)+r(44,198,14,14,J,S)+T(66,210,'sports collectifs : 9 + 3 = 12 élèves',13,R,'start'),
    'Diagramme en barres : foot 9, danse 6, natation 7, basket 3. Les sports collectifs, foot et basket, font 12 élèves');
  const boules=im(206,
    suite(10,i=>{const k=i<5?0:i<8?1:2;return C(28+i*31.5,36,13,[RP,B,VP][k],S)+T(28+i*31.5,41,'RBV'[k],14,k===1?'#fff':N);})+accol(171,264,56,1,B)+T(217,82,'3 favorables',12,B)+T(84,82,'10 issues en tout',12)
    +droite(34,306,140,10,{0:'0',10:'1'},{z:15,b:0})+T(40,180,'impossible',11.5,G)+T(302,180,'certain',11.5,G)+L(170,132,170,148,N,2.5)+T(170,162,'1/2',12)+point(115.6,140,'3/10',B,16)
    +T(170,200,'3/10 = 0,3 = 30 %',14,B),
    'Dix boules : 5 rouges, 3 bleues, 2 vertes. La probabilité de tirer une bleue, 3/10, est placée entre 0, impossible, et 1, certain');
  const scratch=(()=>{const blocs=(x,n,a)=>r(x,10,148,86,'#F0A830',`rx="7" ${S}`)+r(x+12,32,136,48,'#F4F7FC',S)+T(x+10,26,'répéter '+n+' fois',12.5,N,'start')+r(x+12,32,126,24,BP,`rx="5" ${S}`)+T(x+22,48,'avancer de 50',12,N,'start')+r(x+12,56,126,24,BP,`rx="5" ${S}`)+T(x+22,72,'tourner de '+a+'°',12,N,'start');
    const a=[[46,206],[116,206],[116,136],[46,136]],b=[P(216,206,0,0),[292,206],P(216,206,76,60)];
    return im(234,blocs(8,4,90)+blocs(180,3,120)+L(168,8,168,226,'#C9CCD6',1.5)
      +sect(116,206,20,0,90,J,'')+arc(116,206,20,0,90,R,2)+L(116,206,150,206,G,2,TIR)+a.map((q,i)=>fleche(...q,...a[(i+1)%4],B,0,3)).join('')+C(46,206,5,V,'')+T(146,190,'90°',13,R)+T(46,226,'départ',11.5,V)+T(81,176,'carré',13)
      +sect(292,206,20,0,120,J,'')+arc(292,206,20,0,120,R,2)+L(292,206,326,206,G,2,TIR)+b.map((q,i)=>fleche(...q,...b[(i+1)%3],B,0,3)).join('')+C(216,206,5,V,'')+T(318,180,'120°',13,R)+T(268,200,'60°',11.5,G)+T(216,226,'départ',11.5,V)+T(208,138,'triangle',12)+T(208,152,'équilatéral',12),
      'Répéter 4 fois avancer de 50 et tourner de 90 degrés trace un carré. Répéter 3 fois avec 120 degrés trace un triangle équilatéral');})();

  const f=(id,titre,avant,dessin,legende,note)=>({id:'maths-6e-'+id,titre,avant,svg:dessin,...(legende?{legende}:{}),...(note?{note}:{})});
  return {
    'entiers-decimaux':[
      f('centaines','Chiffre ou nombre de centaines ?','Les grands nombres entiers',centaines,0,'Un petit carré représente une centaine.'),
      f('comparer','3,15 est plus petit que 3,9','Comparer, ranger',comparer,0,'Les parties entières sont égales (3) : je compare les parties décimales. Un petit carreau est un centième.'),
      f('arrondir','Arrondir 12,768 au dixième','Arrondir',arrondir,0,'12,768 ≈ 12,8 au dixième.')],
    'operations':[
      f('glisser','Chaque chiffre change de rang','Multiplier par 10',glisse,0,'Multiplier par 0,1 revient à diviser par 10 ; multiplier par 0,01 revient à diviser par 100.'),
      f('euclidienne','Diviser 157 par 12','La division euclidienne',euclide,0,'Avec le carreau rouge seul, on ne peut pas faire une colonne de plus : le reste est plus petit que le diviseur.'),
      f('priorites','Les parenthèses changent tout','Ordre des calculs',priorites)],
    'fractions-sens':[
      f('quotient','3/4, c’est aussi 3 ÷ 4','Qu\'est-ce qu\'une fraction',quotient),
      f('comparer-fractions','Comparer 2/3 et 5/8','Comparer des fractions',vingtq,0,'Une petite part vaut 1/24. 2/3 dépasse 5/8 d’une seule petite part.'),
      f('sept-tiers','Placer 7/3','Placer une fraction',septtiers)],
    'fractions-calcul':[
      f('difference','Calculer 3/4 − 2/3','Avec des dénominateurs',diff,0,'Les traits épais montrent les quarts, puis les tiers. Les douzièmes conviennent aux deux.'),
      f('oeufs','Les 2/3 de 12 œufs','Prendre une fraction',oeufs),
      f('livre','Quelle fraction du livre reste-t-il ?','Résoudre un problème',livre)],
    'pre-algebre':[
      f('billes','54 billes en 3 parts égales','Le schéma en barres',billes),
      f('pull','Enlever la différence','Le schéma en barres',pull),
      f('motif','Un motif qui grandit de 3 en 3','Les motifs évolutifs',motif)],
    'proportionnalite':[
      f('methodes','Trois méthodes dans un seul tableau','Trois méthodes',pommes,0,'La même opération agit sur la masse et sur le prix.'),
      f('soldes','Une remise de 15 % sur 40 €','Les pourcentages',soldes,0,'Chaque grande case vaut 10 % de 40 €, soit 4 €. La petite case vaut 5 %, soit 2 €.'),
      f('echelle','Un plan au 1/500','Les échelles',echelle,0,'Le dessin n’est pas en vraie grandeur.')],
    'longueurs-perimetres':[
      f('derouler','Dérouler le contour d’un rectangle','Le périmètre',contourR),
      f('roue','Un tour de roue','Le cercle et le nombre',roue),
      f('composee','Suivre seulement le contour extérieur','Pièges fréquents',composee)],
    'aires-volumes-durees':[
      f('chambre','L’aire d’une chambre en L','Formules d\'aire',chambre),
      f('cubes','Compter les cubes étage par étage','Les volumes',volume,0,'Chaque petit cube a 1 cm d’arête : son volume est 1 cm³. À droite, les étages sont vus de dessus.'),
      f('film','À quelle heure finit le film ?','Les durées',film)],
    'geometrie-bases':[
      f('notations','Les crochets et les parenthèses','Le vocabulaire',notations,0,'Un crochet : ça s’arrête là. Une parenthèse : ça continue.'),
      f('mediatrice','Construire la médiatrice de [AB]','La médiatrice d\'un segment',mediatrice,['Compas ouvert un peu plus que la moitié de AB, pointe en A : deux arcs.','Même ouverture, pointe en B : deux arcs qui coupent les premiers.','Les arcs se coupent en M et N. La droite (MN) est la médiatrice de [AB].']),
      f('circonscrit','Le point à égale distance des trois sommets','Le cercle circonscrit',circonscrit)],
    'angles-triangles':[
      f('rapporteur','Choisir la bonne graduation','Utiliser le rapporteur',rapporteur,0,'Le côté horizontal passe par le 0 de la graduation extérieure : je lis donc sur la graduation extérieure.'),
      f('particuliers','Quatre paires d’angles','Angles particuliers',particuliers),
      f('somme','Trois angles qui font un angle plat','La somme des angles',somme)],
    'symetrie-solides':[
      f('symetrique','Construire A’, symétrique de A','Le symétrique d\'un point',symetrique,['Avec l’équerre, je trace la perpendiculaire à (d) qui passe par A. Elle coupe (d) en H.','Je mesure AH : 2,5 cm.','Je reporte 2,5 cm de l’autre côté : HA’ = HA.']),
      f('axes','Combien d’axes de symétrie ?','Axes de symétrie',axes,0,'Les diagonales du rectangle ne sont pas des axes de symétrie. Pour le cercle, seuls 6 axes sont dessinés.'),
      f('patrons','Patron de cube ou non ?','Représenter un solide',patrons)],
    'donnees-probas':[
      f('sports','Lire et filtrer un diagramme en barres','Organiser des données',sports,0,'En jaune, les données gardées : les élèves qui préfèrent un sport collectif.'),
      f('boules','3 chances sur 10','Calculer une probabilité',boules,0,'R : rouge, B : bleue, V : verte. Événement : « obtenir une boule bleue ».'),
      f('boucles','Deux boucles, deux figures','Algorithmique',scratch,0,'On tourne de l’angle marqué en rouge, entre le prolongement du trait et la nouvelle direction. Pour le triangle : 120° et non 60°.')]
  };
})();
