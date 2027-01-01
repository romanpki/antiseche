// Illustrations des cours 5e (maths) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['maths-5e']=(function(){
  const {svg,r,p,num,S,fleche}=ILLU;
  const O='#E07B2E',OT='#A84E0C',OP='#FBD9BC',B='#2F6DB5',BP='#CFE0F5',V='#2F7D43',VP='#CDE8CF',R='#B3261E',RP='#F3C9C5',N='#2B2B3A',G='#5E5E74',J='#F4CE5E';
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
  // Ligne de calcul mêlant textes et fractions [a,b] : [[x, contenu, couleur]]
  const calc=(y,l,z=16)=>l.map(([x,s,c=N])=>Array.isArray(s)?fr(x,y,s[0],s[1],z,c):T(x,y+z*.36,s,z,c)).join('');
  const bloc=(x,y,w,h,c,s,z=12,tc=N)=>r(n2(x),y,n2(w),h,c,S)+T(n2(x+w/2),n2(y+h/2+z*.36),s,z,tc);
  const cadre=(x,y,w,h,f='#fff')=>r(x,y,w,h,f,'rx="8" stroke="#C9CCD6"');
  const quad=(x,y,l,h,sx,sy=sx,f='#fff',c='#C3CAD9',e=.8)=>r(x,y,n2(l*sx),n2(h*sy),f)+`<path d="${suite(l+1,i=>`M${n2(x+i*sx)} ${y}V${n2(y+h*sy)}`)+suite(h+1,i=>`M${x} ${n2(y+i*sy)}H${n2(x+l*sx)}`)}" stroke="${c}" stroke-width="${e}" fill="none"/>`;
  const contour=(x,y,w,h,c=N,e=2)=>r(x,y,w,h,'none',`stroke="${c}" stroke-width="${e}"`);
  const P=(cx,cy,q,a)=>[n2(cx+q*Math.cos(a*Math.PI/180)),n2(cy-q*Math.sin(a*Math.PI/180))];
  const sect=(cx,cy,q,a,b,f,o='')=>{const u=P(cx,cy,q,a),v=P(cx,cy,q,b);return p(`M${cx} ${cy}L${u.join(' ')}A${q} ${q} 0 ${b-a>180?1:0} 0 ${v.join(' ')}Z`,f,o);};
  const arc=(cx,cy,q,a,b,c,e=2)=>{const u=P(cx,cy,q,a),v=P(cx,cy,q,b);return `<path d="M${u.join(' ')}A${q} ${q} 0 ${b-a>180?1:0} 0 ${v.join(' ')}" fill="none" stroke="${c}" stroke-width="${e}"/>`;};
  const accol=(x1,x2,y,s=1,c=N)=>`<path d="M${x1} ${y}V${y+6*s}H${x2}V${y}M${(x1+x2)/2} ${y+6*s}v${5*s}" fill="none" stroke="${c}" stroke-width="1.8"/>`;
  const accolV=(y1,y2,x,s=1,c=N)=>`<path d="M${x} ${y1}H${x+6*s}V${y2}H${x}M${x+6*s} ${(y1+y2)/2}h${5*s}" fill="none" stroke="${c}" stroke-width="1.8"/>`;
  // n petits traits de codage au milieu (ou à la fraction k) du segment [ab]
  const marque=(a,b,n=1,k=.5,c=N)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l;return suite(n,i=>{const d=(i-(n-1)/2)*4,x=a[0]+(b[0]-a[0])*k+ux*d,y=a[1]+(b[1]-a[1])*k+uy*d;return L(n2(x-uy*5),n2(y+ux*5),n2(x+uy*5),n2(y-ux*5),c,2);});};
  const droit=(x,y,a,q=9)=>{const u=P(x,y,q,a),v=P(x,y,q*1.4142,a+45),w=P(x,y,q,a+90);return `<path d="M${u.join(' ')}L${v.join(' ')}L${w.join(' ')}" fill="none" stroke="${R}" stroke-width="2"/>`;};
  const poly=(l,f,o=S)=>p('M'+l.map(a=>a.map(n2).join(' ')).join('L')+'Z',f,o);
  const ligne=(l,c,e=2.5,o='')=>`<path d="M${l.map(a=>a.map(n2).join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${e}" ${o}/>`;
  const ell=(x,y,a,b,f,o=S)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const sep=y=>L(10,y,330,y,'#C9CCD6',1.5);
  const croix=(x,y,c=R)=>L(x-4,y-4,x+4,y+4,c,2.2)+L(x+4,y-4,x-4,y+4,c,2.2);
  const rel=v=>v<0?'−'+-v:String(v);
  // Repère quadrillé : origine (ox,oy), unités ux et uy, de x0 à x1 et de y0 à y1
  const repere=(ox,oy,ux,uy,x0,x1,y0,y1)=>({X:x=>n2(ox+x*ux),Y:y=>n2(oy-y*uy),
    s:quad(ox+x0*ux,oy-y1*uy,x1-x0,y1-y0,ux,uy)+fleche(ox+x0*ux,oy,ox+x1*ux+9,oy,N,0,1.6)+fleche(ox,oy-y0*uy,ox,oy-y1*uy-9,N,0,1.6)});

  // ── 1. Opérations ──
  const priorites=(()=>{
    const gr=(x1,x2,y,xr,c)=>r(x1,y-20,x2-x1,28,c,`rx="6" ${S}`)+L(x1+6,y+9,xr-6,y+31,G,1.5)+L(x2-6,y+9,xr+6,y+31,G,1.5);
    const li=(y,l)=>l.map(([x,s])=>T(x,y,s,18)).join('');
    return im(262,T(14,30,'A =',14,G,'start')
      +gr(145,213,34,179,J)+li(34,[[60,'18'],[84,'−'],[104,'3'],[125,'×'],[179,'(7 − 2)'],[228,'+'],[252,'12'],[275,'÷'],[294,'4']])
      +gr(93,193,86,143,BP)+gr(238,306,86,272,BP)+li(86,[[60,'18'],[84,'−'],[104,'3'],[125,'×'],[179,'5'],[228,'+'],[252,'12'],[275,'÷'],[294,'4']])
      +gr(46,158,138,102,OP)+li(138,[[60,'18'],[84,'−'],[143,'15'],[207,'+'],[272,'3']])
      +gr(88,286,190,187,OP)+li(190,[[102,'3'],[187,'+'],[272,'3']])+T(187,243,'6',22,R)
      +T(326,61,'1. parenthèses',11,G,'end')+T(14,113,'2. × et ÷',11,G,'start')+T(326,165,'3. + et −, de gauche à droite',11,G,'end'),
      'Calcul de 18 − 3 × (7 − 2) + 12 ÷ 4 en quatre lignes : parenthèses, puis multiplication et division, puis de gauche à droite. Résultat 6');})();
  const diviser=im(186,
    T(170,18,'7,2 = 72 dixièmes',13.5,B)
    +suite(24,i=>suite(3,j=>r(26+i*12,42+j*16,12,16,i%2?OP:BP,B1))+([0,4,9,14,19,23].includes(i)?T(32+i*12,37,i+1,11):''))
    +contour(26,42,12,48,R,3)+L(32,91,32,102,R,2)+T(26,116,'0,3 = 3 dixièmes',12.5,R,'start')+T(314,116,'24 colonnes',12.5,B,'end')
    +T(74,156,'7,2 ÷ 0,3',17)+fleche(118,151,166,151,V,0,2.5)+T(142,142,'× 10',12,V)+T(206,156,'72 ÷ 3',17)+T(276,156,'= 24',18,R)+T(170,178,'les deux nombres sont multipliés par 10',11.5,V),
    '72 petits carreaux d’un dixième rangés en colonnes de 3 : il y a 24 colonnes, donc 7,2 divisé par 0,3 égale 24');
  const distrib=im(186,
    quad(34,28,13,7,13,13,BP,'#7C93B5',.9)+quad(34,119,13,3,13,13,OP,'#B98A60',.9)+contour(34,28,169,91)+contour(34,119,169,39)
    +T(118,20,'13',14)+T(20,79,'7',15,B)+T(20,144,'3',15,OT)+accolV(28,158,207)+T(232,98,'10',15,N)
    +T(118,178,'13 × 7 + 13 × 3',13)+T(290,60,'13 × 7',13,B)+T(290,78,'= 91',13,B)+T(290,134,'13 × 3',13,OT)+T(290,152,'= 39',13,OT)+T(266,178,'= 13 × 10 = 130',13.5,R),
    'Rectangle de 13 carreaux de large : 7 rangées bleues et 3 rangées orange font 10 rangées de 13, soit 130 carreaux');

  // ── 2. Relatifs ──
  const oppose=(()=>{const X=v=>170+v*20;
    return im(188,fleche(14,96,332,96,N,0,2)+suite(15,i=>{const v=i-7;return L(X(v),90,X(v),102,N,v?1.5:2.6)+T(X(v),118,rel(v),11.5,v===-7?OT:Math.abs(v)===3?B:N);})
      +accol(X(-3),X(0)-1,76,-1,B)+accol(X(0)+1,X(3),76,-1,B)+T(X(-1.5),60,'3',14,B)+T(X(1.5),60,'3',14,B)+T(X(4.4),64,'opposés',12,B,'start')+T(X(4.4),79,'−3 et 3',12,B,'start')
      +accol(X(-7),X(0),38,-1,OT)+T(X(-3.5),22,'7',14,OT)
      +[[-7,OT],[-3,B],[3,B]].map(([v,c])=>C(X(v),96,5,c,'')).join('')+T(170,142,'O : origine, abscisse 0',11,G)
      +T(170,164,'−7 &lt; −3 : −7 est plus à gauche,',13,R)+T(170,181,'sa distance à zéro est plus grande',12,R),
      'Droite graduée de moins 7 à 7. Moins 3 et 3 sont à la même distance de zéro. Moins 7 est à gauche de moins 3');})();
  const addition=(()=>{const X=v=>308+v*28,ax=(y,l)=>fleche(14,y,334,y,N,0,1.8)+suite(11,i=>{const v=i-10;return L(X(v),y-5,X(v),y+5,N,v?1.4:2.6)+T(X(v),y+19,rel(v),11.5,l===v?R:N);});
    const pas=(a,b,y,ya,c)=>L(X(a),ya,X(a),y,c,1.2,TIR)+L(X(b),ya,X(b),y,c,1.2,TIR)+fleche(X(a),ya,X(b),ya,c,0,3);
    return im(250,T(14,20,'même signe',12,G,'start')+T(326,20,'(−3) + (−5) = −8',15,R,'end')+pas(0,-3,84,52,OT)+pas(-3,-8,84,52,B)+T(X(-1.5),45,'−3',14,OT)+T(X(-5.5),45,'−5',14,B)+ax(84,-8)+C(X(-8),84,5,R,'')
      +sep(120)+T(14,140,'signes contraires',12,G,'start')+T(326,140,'(−9) + 4 = −5',15,R,'end')+pas(0,-9,222,168,OT)+pas(-9,-5,222,198,V)+T(X(-3),161,'−9',14,OT)+T(X(-7),191,'+4',14,V)+ax(222,-5)+C(X(-5),222,5,R,''),
      'Sur une droite graduée : 3 pas puis 5 pas vers la gauche mènent à moins 8 ; 9 pas vers la gauche puis 4 vers la droite mènent à moins 5');})();
  const ecart=(()=>{const Y=v=>104-v*14,th=(x,v,h,c)=>r(x-7,22,14,164,'#fff',`rx="7" ${S}`)+r(x-4,Y(v),8,178-Y(v),c)+C(x,186,12,c)+suite(11,i=>L(x-7,Y(i-5),x-1,Y(i-5),N,1.2))+T(x,14,h,12.5)+L(x-7,Y(0),x+7,Y(0),N,2);
    return im(206,th(46,-3,'6 h',B)+th(150,5,'14 h',R)+T(18,Y(-3)+5,'−3 °C',12,B)+T(184,Y(5)+5,'5 °C',13,R)+L(56,Y(0),140,Y(0),N,1.5,TIR)+T(28,Y(0)+5,'0',13)
      +L(54,Y(-3),104,Y(-3),B,1.5,TIR)+L(92,Y(5),142,Y(5),R,1.5,TIR)+fleche(98,Y(-3),98,Y(0)+1,V,0,3)+fleche(98,Y(0),98,Y(5)+1,V,0,3)+T(114,Y(-1.5)+5,'+3',14,V)+T(114,Y(2.5)+5,'+5',14,V)
      +T(262,92,'5 − (−3)',17)+T(262,118,'= 5 + 3',17)+T(262,144,'= 8 °C',18,R)+T(262,172,'soustraire −3,',12,G)+T(262,188,'c’est ajouter 3',12,G),
      'Deux thermomètres, moins 3 degrés à 6 h et 5 degrés à 14 h : de moins 3 à 0 il y a 3 degrés, de 0 à 5 il y a 5 degrés, l’écart est 8 degrés');})();

  // ── 3. Fractions ──
  const barre=(x,y,u,n,k,c,pas)=>suite(n,i=>r(n2(x+i*u),y,u,30,i<k?c:'#fff',B1))+suite(n/pas+1,i=>L(n2(x+i*pas*u),y-3,n2(x+i*pas*u),y+33,N,3));
  const comparer=im(200,
    barre(14,18,14,18,15,BP,3)+fr(304,33,'5','6',16,B)+T(119,68,'15 dix-huitièmes',12.5,B)+barre(14,86,14,18,14,OP,2)+fr(304,101,'7','9',16,OT)+T(112,136,'14 dix-huitièmes',12.5,OT)
    +L(210,86,210,130,R,2,TIR)+L(224,51,224,130,R,2,TIR)+T(217,145,'1/18 d’écart',12,R)
    +calc(172,[[74,['5','6'],B],[98,'='],[126,['15','18'],B],[160,'&gt;',R],[194,['14','18'],OT],[222,'='],[246,['7','9'],OT]],17),
    'Cinq sixièmes et sept neuvièmes sur deux barres égales partagées en 18 : 15 petites parts contre 14');
  const entier=im(160,
    suite(20,i=>r(n2(26+i*14.4),40,14.4,30,i<15?BP:i<17?J:'#fff',B1))+suite(5,i=>L(26+i*72,36,26+i*72,74,N,3))
    +accol(26,242,34,-1,B)+T(134,18,'15/5 = 3 unités',13,B)+accol(242,270.8,34,-1,OT)+T(262,18,'2/5',13,OT)
    +fleche(26,96,334,96,N,0,2)+suite(21,i=>L(n2(26+i*14.4),i%5?92:88,n2(26+i*14.4),i%5?100:104,N,i%5?1.2:2.4))+suite(5,i=>T(26+i*72,120,i,13))
    +L(270.8,72,270.8,96,R,2,TIR)+C(270.8,96,5,R,'')+T(271,121,'17/5',12.5,R)
    +T(170,148,'17/5 = 3 + 2/5, donc 3 &lt; 17/5 &lt; 4',14.5,R),
    'Dix-sept cinquièmes : trois unités entières de cinq cinquièmes et encore deux cinquièmes, entre 3 et 4 sur la droite graduée');
  const piege=im(222,
    suite(6,i=>r(14+i*42,36,42,32,i<3?BP:i<5?OP:'#fff',S))+L(140,30,140,74,N,3)+accol(14,139,30,-1,B)+T(77,14,'1/2',13.5,B)+accol(141,224,30,-1,OT)+T(183,14,'1/3',13.5,OT)
    +[['3 sixièmes',77,B],['2 sixièmes',183,OT]].map(([s,x,c])=>T(x,86,s,12,c)).join('')+fr(304,52,'5','6',17,V)+T(304,84,'juste',12,V)
    +suite(5,i=>r(n2(14+i*50.4),108,50.4,32,i<2?RP:'#fff',S))+L(140,74,140,146,R,1.8,TIR)+fr(304,124,'2','5',17,R)+T(304,156,'faux',12,R)+T(126,158,'2/5 est plus petit que 1/2 tout seul !',12,R)
    +calc(192,[[66,['1','2'],B],[88,'+'],[110,['1','3'],OT],[132,'='],[156,['3','6'],B],[178,'+'],[202,['2','6'],OT],[226,'='],[250,['5','6'],V]],17),
    'Un demi et un tiers mis bout à bout couvrent cinq sixièmes de la barre. Deux cinquièmes couvrent moins que la moitié');

  // ── 4. Puissances ──
  const cubes=(x,y,nx,nz,u,c)=>{const d=u*.45;let s='';
    for(let j=0;j<2;j++)for(let i=0;i<nx;i++)s+=poly([[x+i*u+j*d,y-j*d],[x+(i+1)*u+j*d,y-j*d],[x+(i+1)*u+(j+1)*d,y-(j+1)*d],[x+i*u+(j+1)*d,y-(j+1)*d]],c,B1);
    for(let k=0;k<nz;k++){for(let i=0;i<nx;i++)s+=r(n2(x+i*u),n2(y+k*u),u,u,c,B1);for(let j=0;j<2;j++){const a=x+nx*u+j*d,b=y+k*u-j*d;s+=poly([[a,b],[a+d,b-d],[a+d,b-d+u],[a,b+u]],c,B1);}}return s;};
  const notation=im(236,
    cadre(4,4,332,112)+suite(25,i=>C(30+(i%5)*17,26+Math.floor(i/5)*17,6.5,BP,B1))+T(146,58,`5${E(2)}`,20,B)+T(146,80,'= 5 × 5',13,B)+T(146,98,'= 25',14,B)
    +suite(10,i=>C(214+(i%2)*17,26+Math.floor(i/2)*17,6.5,OP,B1))+T(288,68,'5 × 2',17,OT)+T(288,90,'= 10',14,OT)+T(188,66,'≠',20,R)
    +cadre(4,120,332,112)+cubes(28,160,2,2,26,BP)+T(146,172,`2${E(3)}`,20,B)+T(146,194,'= 2 × 2 × 2',12,B)+T(146,212,'= 8',14,B)
    +suite(6,i=>r(208+(i%3)*19,160+Math.floor(i/3)*19,19,19,OP,B1))+T(300,178,'2 × 3',17,OT)+T(300,200,'= 6',14,OT)+T(196,182,'≠',20,R),
    '5 au carré : 5 rangées de 5 points, soit 25, alors que 5 fois 2 fait 10. 2 au cube : un cube de 8 petits cubes, alors que 2 fois 3 fait 6');
  const doubler=(()=>{const X=(n,i)=>n2(74+(i+.5)*258/2**n),Y=n=>20+n*31,q=[7,7,6,5,4,2.8,1.7];
    return im(236,suite(6,n=>`<path d="${suite(2**n,i=>`M${X(n,i)} ${Y(n)}L${X(n+1,2*i)} ${Y(n+1)}M${X(n,i)} ${Y(n)}L${X(n+1,2*i+1)} ${Y(n+1)}`)}" stroke="#8A93A8" stroke-width="1" fill="none"/>`)
      +suite(7,n=>suite(2**n,i=>C(X(n,i),Y(n),q[n],n%2?O:B,'')))+suite(7,n=>n?T(8,Y(n)+5,`2${E(n,` = ${2**n}`)}`,13.5,n%2?OT:B,'start'):T(8,25,'départ : 1',12,B,'start'))
      +T(170,229,'64 : on est parti de 1 et on a doublé 6 fois.',12,R),
      'Un point se divise en 2, puis 4, 8, 16, 32 et 64 points : on multiplie par 2 à chaque étage');})();
  const carreSomme=im(178,
    quad(40,30,2,2,24,24,BP,'#7C93B5',1)+quad(88,78,3,3,24,24,BP,'#7C93B5',1)+quad(88,30,3,2,24,24,RP,'#C08A84',1)+quad(40,78,2,3,24,24,RP,'#C08A84',1)+contour(40,30,120,120,N,2.5)+L(88,30,88,150,N,2.5)+L(40,78,160,78,N,2.5)
    +T(64,22,'2',14)+T(124,22,'3',14)+T(27,59,'2',14)+T(27,119,'3',14)
    +[[64,54,'4',B],[124,54,'6',R],[64,114,'6',R],[124,114,'9',B]].map(([x,y,s,c])=>C(x,y,12,'#fff',`stroke="${c}" stroke-width="2"`)+T(x,y+6,s,16,c)).join('')
    +T(252,42,`(2 + 3)${E(2)}`,16)+T(252,62,`= 5${E(2,' = 25')}`,15)+T(252,92,`2${E(2,' + 3')}${E(2)}`,16,B)+T(252,112,'= 4 + 9 = 13',14,B)+T(252,140,'il manque les deux',12,R)+T(252,155,'rectangles : 6 + 6 = 12',12,R)+T(100,170,'grand carré de côté 5',12,G),
    'Carré de côté 5 découpé en un carré de 4, un carré de 9 et deux rectangles de 6 : 25 n’est pas égal à 4 + 9');

  // ── 5. Calcul littéral ──
  const litteral=im(194,
    r(36,34,112,96,BP,S)+suite(3,i=>L(36,58+i*24,148,58+i*24,'#7C93B5',1))+quad(148,34,3,4,24,24,OP,'#B98A60',1)+contour(148,34,72,96)+contour(36,34,112,96)
    +T(92,26,'x',16,B)+T(184,26,'3',15,OT)+T(22,88,'4',16)+r(68,68,48,28,'#fff','rx="6"')+T(92,88,'4x',18,B)+r(164,68,40,28,'#fff','rx="6"')+T(184,88,'12',18,OT)
    +T(282,54,'produit',12,G)+T(282,74,'4(x + 3)',16)+fleche(262,86,262,108,V,0,2.2)+fleche(302,108,302,86,V,0,2.2)+T(282,126,'4x + 12',16)+T(282,143,'somme',12,G)
    +T(36,154,'4 rangées de x et 4 rangées de 3',12.5,N,'start')+T(36,180,'4x + 3 oublie 9 des 12 carreaux orange !',13,R,'start'),
    'Rectangle de hauteur 4 et de largeur x + 3 : une partie d’aire 4x et une partie de 12 carreaux');
  const reduire=(()=>{const x=(a,y,c=BP)=>bloc(a,y,38,26,c,'x',15,B),u=(a,y)=>bloc(a,y,14,26,OP,'1',12,OT);
    return im(190,suite(3,i=>x(18+i*38,14))+suite(5,i=>x(132+i*38,14,'#E6EFFA'))+accol(18,131,44,1,N)+accol(133,322,44,1,N)+T(75,70,'3x',14)+T(228,70,'5x',14)+T(170,92,'3x + 5x = 8x : même nature',13.5,V)+sep(102)
      +suite(3,i=>x(18+i*38,114))+suite(2,i=>u(132+i*14,114))+T(172,132,'3x + 2',14,N,'start')+suite(5,i=>x(18+i*38,148))+T(220,166,'5x',14,N,'start')+T(296,140,'pas la même',12,R)+T(296,155,'longueur',12,R),
      'Trois x et cinq x font huit x. Trois x et deux unités ne font pas cinq x : les deux bandes n’ont pas la même longueur');})();
  const equations=im(210,
    T(14,18,'x + 7 = 19',15,N,'start')+bloc(28,28,285,26,VP,'19',14)+bloc(28,54,180,26,BP,'x',16,B)+bloc(208,54,105,26,OP,'7',14,OT)+T(170,99,'x = 19 − 7 = 12',14.5,R)+sep(110)
    +T(14,130,'5x = 35',15,N,'start')+bloc(28,138,285,26,VP,'35',14)+suite(5,i=>bloc(28+i*57,164,57,24,BP,'x',15,B))+T(170,205,'x = 35 ÷ 5 = 7',14.5,R),
    'Deux schémas en barres : 19 est formé de x et de 7, donc x vaut 12 ; 35 est formé de cinq x, donc x vaut 7');

  // ── 6. Proportionnalité ──
  const recette=(()=>{const X=v=>40+v*34,l=[0,2,4,6,8];
    return im(206,T(14,18,'personnes',12.5,B,'start')+T(14,160,'farine (g)',12.5,OT,'start')+[78,112].map(y=>fleche(X(0),y,334,y,N,0,2)).join('')
      +l.map(v=>L(X(v),72,X(v),118,v===6?R:G,v===6?2:1.3,TIR)+T(X(v),64,v,14,v===6?R:B)+T(X(v),134,v*75,14,v===6?R:OT)).join('')+suite(9,i=>L(X(i),74,X(i),82,N,1.6)+L(X(i),108,X(i),116,N,1.6))
      +fleche(X(4)-4,48,X(2)+4,48,V,9,2)+T(X(3),34,'÷ 2',12.5,V)+fleche(X(4)+4,48,X(8)-4,48,B,-12,2)+T(X(6),30,'× 2',12.5,B)
      +fleche(X(4)-4,140,X(2)+4,140,V,-9,2)+T(X(3),166,'÷ 2',12.5,V)+fleche(X(4)+4,140,X(8)-4,140,B,12,2)+T(X(6),170,'× 2',12.5,B)
      +T(170,194,'6 = 4 + 2, donc 300 + 150 = 450 g',14.5,R),
      'Deux droites graduées alignées : 2 personnes et 150 g, 4 personnes et 300 g, 6 personnes et 450 g, 8 personnes et 600 g');})();
  const alignes=(()=>{const a=repere(32,140,22,8,0,5,0,13),b=repere(204,140,22,5.2,0,5,0,20),pa=[[2,5],[3,7.5],[5,12.5]],pb=[0,1,2,3,4,5].map(n=>[n,10+2*n]);
    return im(214,a.s+L(a.X(0),a.Y(0),a.X(5.2),a.Y(13),B,2)+pa.map(([x,y])=>C(a.X(x),a.Y(y),4.5,R,'')).join('')+C(a.X(0),a.Y(0),4.5,V,'')+[2,3,5].map(x=>T(a.X(x),155,x,11.5)).join('')+[[5,'5'],[7.5,'7,5'],[12.5,'12,5']].map(([y,s])=>T(a.X(0)-4,a.Y(y)+4,s,11,N,'end')).join('')+T(22,154,'0',11.5)
      +b.s+L(b.X(0),b.Y(10),b.X(5.2),b.Y(20.4),OT,2)+pb.map(([x,y])=>C(b.X(x),b.Y(y),4.5,R,'')).join('')+[1,2,3,4,5].map(x=>T(b.X(x),155,x,11.5)).join('')+[10,20].map(y=>T(b.X(0)-5,b.Y(y)+4,y,11.5,N,'end')).join('')+T(194,154,'0',11.5)
      +T(92,20,'prix (€), masse (kg)',11.5,G)+T(262,20,'prix (€), séances',11.5,G)
      +T(88,174,'passe par l’origine :',12,V)+T(88,190,'proportionnel',13,V)+T(258,174,'part de 10 :',12,R)+T(258,190,'pas proportionnel',13,R)+T(88,207,'tomates',11,G)+T(258,207,'10 € + 2 € par séance',11,G),
      'À gauche, des points alignés avec l’origine : proportionnel. À droite, des points alignés sur une droite qui part de 10 : pas proportionnel');})();
  const pourcent=(()=>{const gr=(x,y,c)=>suite(25,i=>r(x+(i%5)*c,y+Math.floor(i/5)*c,c,c,i<9?J:'#fff',B1))+contour(x,y,5*c,5*c,N,2.5);
    return im(178,gr(24,48,14)+T(59,24,'la classe :',12)+T(59,40,'9 sur 25',13.5,OT)+fleche(104,84,154,84,V,0,2.8)+T(129,74,'× 4',14,V)+T(59,138,'jaune : sport',11.5,G)+T(59,152,'en club',11.5,G)
      +[0,1,2,3].map(i=>gr(166+(i%2)*60,26+Math.floor(i/2)*60,12)).join('')+T(226,18,'36 sur 100',13.5,OT)+T(312,92,'36 %',17,R)+T(170,170,'9/25 = 36/100 = 36 %',15,R),
      'Un carré de 25 cases dont 9 jaunes, répété quatre fois, donne 100 cases dont 36 jaunes : 36 pour cent');})();

  // ── 7. Repérage ──
  const coord=(()=>{const q=repere(116,104,22,22,-4,4,-3,4);
    return im(198,q.s+[-4,-3,-2,-1,1,2,3,4].map(v=>(v===3?T(q.X(3),97,'3',11,B):T(q.X(v),118,rel(v),10.5,G))+(v>=-3?T(107,q.Y(v)+4,rel(v),10.5,G,'end'):'')).join('')
      +fleche(116,104,q.X(3),104,B,0,3.5)+fleche(q.X(3),104,q.X(3),q.Y(-2)-5,OT,0,3.5)+C(q.X(3),q.Y(-2),5,R,'')+T(q.X(3)+2,q.Y(-2)+18,'B(3 ; −2)',13.5,R)
      +C(q.X(-2),q.Y(3),5,V,'')+T(q.X(-2)-2,q.Y(3)-8,'(−2 ; 3)',13,V)+T(107,99,'O',12,R)
      +num(1,q.X(1.5),90)+num(2,q.X(3)+16,q.Y(-1))+T(275,24,'axe des',11.5,G)+T(275,38,'ordonnées ↕',11.5,G)+T(275,92,'axe des',11.5,G)+T(275,106,'abscisses ↔',11.5,G)+T(275,146,'(3 ; −2) et (−2 ; 3) :',11.5)+T(275,161,'deux points',11.5)+T(275,176,'différents',11.5),
      'Repère : pour placer B de coordonnées 3 et moins 2, on avance de 3 vers la droite puis on descend de 2. Le point (−2 ; 3) est ailleurs');})();
  const escalade=(()=>{const q=repere(44,172,52,5,0,4,0,30);
    return im(208,r(44,22,208,150,'#fff')+suite(7,i=>L(44,172-i*25,252,172-i*25,'#C3CAD9',.8)+T(38,176-i*25,i*5,11.5,N,'end'))+suite(5,i=>L(44+i*52,22,44+i*52,172,'#C3CAD9',.8)+T(44+i*52,188,i,12))+fleche(44,172,266,172,N,0,1.6)+fleche(44,172,44,12,N,0,1.6)
      +suite(4,i=>L(q.X(i),q.Y(8+5*i),q.X(i+1),q.Y(8+5*i),G,1.4,TIR)+fleche(q.X(i+1),q.Y(8+5*i),q.X(i+1),q.Y(13+5*i)+4,OT,0,2.2)+T(q.X(i+1)+6,q.Y(10+5*i)+2,'+5',12,OT,'start'))
      +L(44,172,44,q.Y(8),B,5)+suite(5,i=>C(q.X(i),q.Y(8+5*i),5,R,''))+T(54,160,'8 € d’inscription',11.5,B,'start')+T(54,18,'prix P (€)',12,N,'start')+T(252,204,'n séances',12,N,'end')
      +T(300,60,'n = 4 :',12.5)+T(300,78,'5 × 4 + 8',13)+T(300,96,'= 28 €',14,R)+T(300,128,'P = 5n + 8',13,R),
      'Points du prix de l’escalade : 8 euros pour 0 séance, puis 5 euros de plus à chaque séance, 28 euros pour 4 séances');})();
  const temperature=(()=>{const X=h=>n2(40+h*11.5),Y=t=>n2(164-t*7.5),f=h=>10+6*Math.cos((h-14)*Math.PI/12);
    return im(238,r(40,29,276,135,'#fff')+suite(10,i=>L(40,Y(i*2),316,Y(i*2),'#D5DAE5',.8)+(i%2?'':T(34,Y(i*2)+4,i*2,11.5,i===8?R:N,'end')))+suite(13,i=>L(X(i*2),29,X(i*2),164,'#D5DAE5',.8)+T(X(i*2),180,i*2,11,i===7?R:i===4||i===10?B:N))+T(34,Y(10)+4,'10',11.5,B,'end')
      +fleche(40,164,330,164,N,0,1.6)+fleche(40,164,40,18,N,0,1.6)+ligne(Array.from({length:49},(_,i)=>[X(i/2),Y(f(i/2))]),N,2.8)
      +fleche(X(14),164,X(14),Y(16)+2,R,0,2.2,TIR)+fleche(X(14),Y(16),42,Y(16),R,0,2.2,TIR)+L(40,Y(10),X(20),Y(10),B,2,TIR)+fleche(X(8),Y(10),X(8),162,B,0,2.2,TIR)+fleche(X(20),Y(10),X(20),162,B,0,2.2,TIR)
      +C(X(14),Y(16),4.5,R,'')+C(X(8),Y(10),4.5,B,'')+C(X(20),Y(10),4.5,B,'')+T(50,20,'température (°C)',11.5,N,'start')+T(330,194,'heure',11.5,N,'end')
      +T(14,212,'À 14 h, il fait 16 °C (le maximum).',12.5,R,'start')+T(14,230,'Il fait 10 °C à deux moments : 8 h et 20 h.',12.5,B,'start'),
      'Courbe de la température d’une journée : à 14 h on lit 16 degrés ; 10 degrés est atteint à 8 h et à 20 h');})();

  // ── 8. Symétrie et angles ──
  const symPoint=(()=>{const o=[118,90],u=26,A=[o[0]-3*u,o[1]+2*u],A2=[o[0]+3*u,o[1]-2*u];
    return im(190,quad(14,12,8,6,26,26)+fleche(A[0],A[1],o[0]-1,A[1],B,0,2.5)+fleche(o[0],A[1],o[0],o[1]+7,OT,0,2.5)+fleche(o[0]+5,o[1],A2[0]-1,o[1],B,0,2.5)+fleche(A2[0],o[1],A2[0],A2[1]+7,OT,0,2.5)
      +L(...A,...A2,N,2)+marque(A,o,2)+marque(o,A2,2)+[A,o,A2].map((a,i)=>C(a[0],a[1],5,i===1?R:N,'')).join('')+T(A[0]-10,A[1]-8,'A',16)+T(o[0]-9,o[1]-9,'O',16,R)+T(A2[0]+12,A2[1]-6,'A’',16)
      +T(A[0]+39,A[1]+16,'3',13,B)+T(o[0]+11,A[1]-20,'2',13,OT)+T(o[0]+45,o[1]+16,'3',13,B)+T(A2[0]+11,o[1]-20,'2',13,OT)
      +T(284,66,'de A à O :',12)+T(284,82,'3 à droite,',12,B)+T(284,98,'2 en haut',12,OT)+T(284,126,'puis encore',12)+T(284,142,'le même trajet',12)+T(170,184,'O est le milieu de [AA’].',14,R),
      'Sur quadrillage, de A à O on avance de 3 carreaux à droite et 2 en haut, puis on refait le même trajet pour arriver en A’');})();
  const comparSym=(()=>{const F=[[0,0],[4,0],[4,1],[1,1],[1,2],[3,2],[3,3],[1,3],[1,5],[0,5]],k=12;
    const a=F.map(([x,y])=>[24+x*k,58+y*k]),a2=a.map(([x,y])=>[170-x,y]),o=[255,106],b=F.map(([x,y])=>[193+x*k,36+y*k]),b2=b.map(([x,y])=>[2*o[0]-x,2*o[1]-y]);
    return im(218,cadre(4,4,162,208)+cadre(174,4,162,208)+poly(a,BP)+poly(a2,OP)+L(85,40,85,136,R,2.2)+T(97,48,'(d)',12,R)+[1,8].map(i=>L(...a[i],...a2[i],G,1.3,TIR)).join('')
      +poly(b,BP)+poly(b2,OP)+[0,1,9].map(i=>L(...b[i],...b2[i],G,1.3,TIR)).join('')+C(...o,4.5,R,'')+T(o[0]+15,o[1]-2,'O',14,R)
      +T(85,26,'symétrie axiale',12.5)+T(255,26,'symétrie centrale',12.5)+T(85,190,'pliage : figure retournée',11.5,G)+T(85,205,'(miroir)',11.5,G)+T(255,190,'demi-tour :',11.5,G)+T(255,205,'la figure a tourné',11.5,G),
      'La lettre F et son symétrique par rapport à une droite, comme dans un miroir ; puis par rapport à un point O, après un demi-tour');})();
  const anglesPar=(()=>{const a=62,d=70/Math.tan(a*Math.PI/180),pan=(x,t,z)=>{const P1=[n2(x+80+d/2),58],P2=[n2(x+80-d/2),128];
      const h=P(...P2,106,a),b=P(...P2,42,a+180);
      return cadre(x,4,162,202)+T(x+81,22,t,12.5)+(z?sect(...P1,26,180,180+a,J,S)+sect(...P2,26,0,a,J,S):sect(...P1,26,0,a,J,S)+sect(...P2,26,0,a,J,S))
        +L(x+8,58,x+152,58,N,2)+L(x+8,128,x+152,128,N,2)+L(...b,...h,N,2)
        +(z?ligne([[x+20,58],P1,P2,[x+146,128]],R,4):L(...b,...P1,R,4)+L(...P1,x+146,58,R,4)+L(...P2,x+146,128,R,4))
        +T(x+18,50,'(d)',12)+T(x+19,146,'(d’)',12)+T(h[0]-17,h[1]+10,'(Δ)',12)
        +(z?T(P1[0]-43,80,'62°',12.5)+T(P2[0]+45,118,'62°',12.5):T(P1[0]+39,46,'62°',12.5)+T(P2[0]+45,118,'62°',12.5));};
    return im(210,pan(4,'alternes-internes',1)+pan(174,'correspondants',0)+T(85,188,'forme de Z',13,R)+T(255,188,'forme de F',13,R),
      'Deux droites parallèles coupées par une sécante : deux angles alternes-internes de 62 degrés en forme de Z, deux angles correspondants de 62 degrés en forme de F');})();

  // ── 9. Triangles ──
  const somme=(()=>{const A=[150,52],b=[56,152],c=[280,152],be=Math.atan2(100,94)*180/Math.PI,ga=Math.atan2(100,130)*180/Math.PI,q=36,w=S,le=(o,x,s)=>{const z=P(...o,24,x);return T(z[0],n2(z[1]+5),s,13.5);};
    return im(214,poly([A,b,c],'#fff')+sect(...b,q,0,be,BP,w)+sect(...c,q,180-ga,180,VP,w)+sect(...A,q,180,180+be,BP,w)+sect(...A,q,180+be,360-ga,J,w)+sect(...A,q,360-ga,360,VP,w)
      +poly([A,b,c],'none','stroke="'+N+'" stroke-width="2.5"')+L(20,52,320,52,R,2.2)+T(296,44,'// (BC)',12,R)
      +le(b,be/2,'B')+le(c,180-ga/2,'C')+le(A,180+be/2,'B')+le(A,(540+be-ga)/2,'A')+le(A,360-ga/2,'C')+T(150,42,'A',16)+T(42,158,'B',16)+T(295,158,'C',16)
      +T(170,182,'B + A + C : un angle plat, 180°',14.5,R)+T(170,203,'angles de même couleur : alternes-internes',12,G),
      'Triangle ABC et la parallèle à (BC) passant par A : les angles B et C se retrouvent de chaque côté de A et forment avec lui un angle plat');})();
  const inegalite=(()=>{const k=12,pan=(i,l,t,c,res)=>{const x=4+i*112,a=[x+54-l*k/2,104],b=[x+54+l*k/2,104];let s='';
      if(l===6){const px=a[0]+2.4167*k,py=104-1.7772*k;s=poly([a,b,[px,py]],VP)+arc(...a,36,10,60,B)+arc(...b,48,140,176,OT);}
      else s=arc(...a,36,0,80,B)+arc(...b,48,100,180,OT);
      return cadre(x,4,108,190)+s+L(...a,...b,N,2.8)+C(...a,3,N,'')+C(...b,3,N,'')+(l===8?fleche(a[0]+42,74,a[0]+42,101,R,0,1.6)+T(a[0]+39,68,'trou',11,R):l===7?C(a[0]+36,104,4,R,''):'')+accol(a[0],b[0],108,1,N)+T(x+54,133,l+' cm',12.5)
        +T(x+54,154,t,12.5)+T(x+54,175,res[0],12,c)+(res[1]?T(x+54,188,res[1],12,c):'')+T(x+22,44,'3 cm',11.5,B)+T(x+84,44,'4 cm',11.5,OT);};
    return im(198,pan(0,8,'8 &gt; 3 + 4',R,['impossible'])+pan(1,7,'7 = 3 + 4',OT,['aplati'])+pan(2,6,'6 &lt; 3 + 4',V,['constructible']),
      'Avec deux côtés de 3 cm et 4 cm : pour 8 cm les arcs ne se rejoignent pas, pour 7 cm les points sont alignés, pour 6 cm le triangle existe');})();
  const remarquables=(()=>{const pan=(i,t,c,f,l)=>{const x=4+i*112,A=[x+32,46],b=[x+10,122],q=[x+98,122],m=[x+54,122];return cadre(x,4,108,190)+T(x+54,22,t,13,c)+poly([A,b,q],BP)+f(A,b,q,m)+T(b[0]+1,138,'B',13)+T(q[0]-1,138,'C',13)+l.map((s,j)=>T(x+54,162+j*15,s,11.5)).join('');};
    const nA=A=>T(A[0]-9,A[1]+1,'A',13);
    return im(198,pan(0,'hauteur',OT,(A,b,q,m)=>L(...A,A[0],122,O,3.2)+droit(A[0],122,0)+nA(A),['part du sommet,','perpendiculaire'])
      +pan(1,'médiatrice',R,(A,b,q,m)=>L(m[0],34,m[0],136,R,3.2)+droit(m[0],122,0)+marque(b,m,2)+marque(m,q,2)+nA(A),['perpendiculaire','au milieu'])
      +pan(2,'médiane',B,(A,b,q,m)=>L(...A,...m,B,3.2)+marque(b,m,2)+marque(m,q,2)+C(...m,4,B,'')+nA(A),['part du sommet,','va au milieu']),
      'Le même triangle ABC avec la hauteur issue de A, la médiatrice de [BC] et la médiane issue de A');})();

  // ── 10. Parallélogrammes ──
  const proprietes=(()=>{const A=[86,34],b=[266,34],c=[210,138],d=[30,138],o=[148,86],an=Math.atan2(104,56)*180/Math.PI;
    return im(226,poly([A,b,c,d],'#fff')+sect(...A,22,180+an,360,J,S)+sect(...c,22,an,180,J,S)+sect(...b,22,180,180+an,VP,S)+sect(...d,22,0,an,VP,S)+poly([A,b,c,d],'none',`stroke="${N}" stroke-width="2.8"`)+L(...A,...c,B,2.2)+L(...b,...d,OT,2.2)
      +marque(A,b,1)+marque(d,c,1)+marque(A,d,2)+marque(b,c,2)+[A,c].map(z=>{const m=[(z[0]+o[0])/2,(z[1]+o[1])/2];return C(...m,4,'#fff',`stroke="${B}" stroke-width="2"`);}).join('')+marque(o,b,3,.5,OT)+marque(o,d,3,.5,OT)+C(...o,5,R,'')
      +T(76,28,'A',15)+T(278,30,'B',15)+T(222,150,'C',15)+T(18,150,'D',15)+T(o[0],o[1]-12,'O',15,R)
      +T(302,76,'angles',11.5,G)+T(302,90,'opposés',11.5,G)+T(302,104,'égaux',11.5,G)
      +T(170,172,'AB = DC et AD = BC',14)+T(170,193,'OA = OC et OB = OD',14)+T(170,214,'O, milieu des diagonales : centre de symétrie',12.5,R),
      'Parallélogramme ABCD avec ses diagonales qui se coupent en leur milieu O ; côtés opposés et angles opposés codés égaux');})();
  const famille=(()=>{const pan=(x,y,t,pts,l,c,nc,perp)=>{const o=[x+49,y+62],z=pts.map(([a,b])=>[o[0]+a,o[1]+b]),e=nc?2:3;
      return cadre(x,y,164,112)+T(x+82,y+18,t,12.5,c)+poly(z,BP)+L(...z[0],...z[2],B,2.2)+L(...z[1],...z[3],OT,2.2)+marque(o,z[0],2,.55)+marque(o,z[2],2,.55)+marque(o,z[1],e,.55)+marque(o,z[3],e,.55)+(perp?droit(...o,perp,7):'')
        +l.map((s,i)=>T(x+128,y+50+i*15,s,10.5,i?c:G)).join('');};
    return im(236,pan(4,4,'parallélogramme',[[-22,-24],[44,-24],[22,24],[-44,24]],['même milieu'],N,0)
      +pan(172,4,'rectangle',[[-42,-24],[42,-24],[42,24],[-42,24]],['même milieu','+ même','longueur'],B,1)
      +pan(4,120,'losange',[[0,-32],[44,0],[0,32],[-44,0]],['même milieu','+ perpendi-','culaires'],OT,0,0.001)
      +pan(172,120,'carré',[[-28,-28],[28,-28],[28,28],[-28,28]],['même milieu','+ les deux !'],R,1,45),
      'Quatre figures avec leurs diagonales : parallélogramme, rectangle, losange et carré');})();
  const aire=im(196,
    poly([[12,110],[57,110],[57,59]],J)+poly([[57,59],[176,59],[131,110],[57,110]],BP)+L(57,59,57,110,N,1.8,TIR)+droit(57,110,0,8)+T(72,90,'3',14,R)+T(18,80,'4',13,G)+accol(12,131,114,1)+T(72,140,'base 7 cm',12.5)
    +fleche(34,50,160,50,V,-10,2.2)+T(97,20,'je découpe, je déplace',12,V)+T(194,92,'=',20)
    +poly([[212,59],[331,59],[286,110],[212,110]],BP)+poly([[286,110],[331,110],[331,59]],J)+`<path d="${suite(6,i=>`M${229+i*17} 59V110`)+suite(2,i=>`M212 ${76+i*17}H331`)}" stroke="#5E6C88" stroke-width=".8" fill="none"/>`+accol(212,331,114,1)+T(272,140,'7 cm sur 3 cm',12.5)+T(272,50,'21 carreaux',12.5,B)
    +T(170,166,'A = base × hauteur = 7 × 3 = 21 cm²',14,R)+T(170,186,'Le côté penché (4 cm) ne sert pas.',12,G),
    'On coupe un triangle à gauche du parallélogramme et on le déplace à droite : on obtient un rectangle de 7 cm sur 3 cm');

  // ── 11. Espace ──
  const perspective=im(178,
    (()=>{const x=46,y=62,w=150,h=84,d=40,g=`stroke="${N}" stroke-width="2.4" stroke-linejoin="round" fill="none"`;
      return r(x,y,w,h,BP)+p(`M${x} ${y}l${d} ${-d}h${w}l${-d} ${d}Z`,'#E4EEFA')+p(`M${x+w} ${y}l${d} ${-d}v${h}l${-d} ${d}Z`,'#B4CCE9')+`<path d="M${x} ${y}h${w}v${h}h${-w}Z" ${g}/>`
        +`<path d="M${x} ${y}l${d} ${-d}h${w}v${h}l${-d} ${d}M${x+w} ${y}l${d} ${-d}" stroke="${OT}" stroke-width="2.4" fill="none"/>`+`<path d="M${x+d} ${y-d}h${w}v${h}" ${g}/>`
        +`<path d="M${x} ${y+h}l${d} ${-d}h${w}M${x+d} ${y+h-d}v${-h}" stroke="${R}" stroke-width="2" stroke-dasharray="5 4" fill="none"/>`
        +num(1,x+62,y+28)+num(2,x+w+34,y+h-10)+num(3,x+d+66,y+h-d-1);})()
    +T(284,66,'parallèle',11.5,G)+T(284,80,'en vrai,',11.5,G)+T(284,94,'parallèle',11.5,G)+T(284,108,'sur le dessin',11.5,G)+T(121,166,'pavé droit',13),
    'Pavé droit en perspective cavalière : face avant rectangulaire, fuyantes en oblique, arêtes cachées en pointillés');
  const patron=(()=>{const q=22,w=138.2;
    return im(222,`<path d="M32 82V142A32 10 0 0 0 96 142V82" fill="none"/>`+p('M42 82V142A22 7 0 0 0 86 142V82',BP,S)+ell(64,82,22,7,OP)+L(64,82,86,82,R,2)+T(64,68,'r',14,R)+accolV(82,142,91,1)+T(112,117,'h',15)
      +fleche(124,112,154,112,V,0,2.8)+T(138,100,'à plat',11.5,V)
      +r(170,82,w,60,BP,S)+C(239,n2(82-q),q,OP)+C(239,142+q,q,OP)+L(239,60,261,60,R,2)+T(249,55,'r',13,R)+accolV(82,142,313,1)+T(331,117,'h',15)
      +L(170,142,308.2,142,R,4)+T(186,160,'2 × π × r',12,R)+`<path d="M217 164A22 22 0 1 0 261 164A22 22 0 1 0 217 164" fill="none" stroke="${R}" stroke-width="3.5"/>`
      +T(170,205,'longueur du rectangle = périmètre du disque',12.5,R)+T(64,170,'cylindre',12.5)+T(296,180,'patron',12.5),
      'Un cylindre et son patron : deux disques de rayon r et un rectangle de hauteur h dont la longueur est le périmètre du disque');})();
  const prisme=(()=>{const x=42,y=164,a=64,h=48,vx=15,vy=-7;
    return im(224,Array.from({length:10},(_,k)=>9-k).map(i=>{const t=(z,j)=>[z[0]+j*vx,z[1]+j*vy],Q=[x+a,y],Z=[x,y-h],F=[x,y];return poly([t(Q,i),t(Z,i),t(Z,i+1),t(Q,i+1)],i%2?'#E4EEFA':BP,B1)+(i===0?poly([F,Q,Z],J):'');}).join('')
      +droit(x,y,0,8)+T(x-20,y-20,'3 cm',12)+T(x+32,y+17,'4 cm',12)+T(x+22,y-13,'6 cm²',11.5,OT)
      +fleche(x+a+6,y+10,x+a+6+150,y+10-70,G,0,1.8)+fleche(x+a+156,y-60,x+a+6,y+10,G,0,1.8)+T(x+a+98,y-10,'hauteur 10 cm',12,G,'start')
      +T(14,22,'base : 3 × 4 ÷ 2 = 6 cm²',12.5,OT,'start')+T(14,39,'une tranche de 1 cm : 6 cm³',12.5,B,'start')
      +T(170,212,'10 tranches : V = 6 × 10 = 60 cm³',15,R),
      'Prisme droit couché à base triangulaire, coupé en 10 tranches de 1 cm : chaque tranche a un volume de 6 cm cubes');})();

  // ── 12. Données ──
  const circulaire=(()=>{const o=[88,92],q=76;
    return im(210,sect(...o,q,-90,90,BP,S)+sect(...o,q,90,198,OP,S)+sect(...o,q,198,270,VP,S)+T(124,88,'foot',13)+T(124,105,'180°',13,B)+T(51,72,'danse',12.5)+T(51,88,'108°',13,OT)+T(61,136,'natation',11)+T(63,150,'72°',12,V)
      +[['Foot : 10 sur 20',180,'0,5',B],['Danse : 6 sur 20',108,'0,3',OT],['Natation : 4 sur 20',72,'0,2',V]].map(([a,d,f,c],i)=>T(254,34+i*46,a,12.5,c)+T(254,52+i*46,`${f} × 360° = ${d}°`,13)).join('')
      +T(170,190,'180° + 108° + 72° = 360° : le tour complet',13.5,R),
      'Diagramme circulaire : foot 180 degrés, danse 108 degrés, natation 72 degrés');})();
  const moyenne=(()=>{const v=[12,8,15,11,14],Y=n=>n2(150-n*8),X=i=>44+i*46;
    return im(212,L(36,150,272,150,N,2)+v.map((n,i)=>r(X(i),Y(Math.min(n,12)),34,150-Y(Math.min(n,12)),BP,S)+(n>12?r(X(i),Y(n),34,Y(12)-Y(n),J,S)+T(X(i)+17,(Y(n)+Y(12))/2+4,'−'+(n-12),11.5,OT):n<12?r(X(i),Y(12),34,Y(n)-Y(12),'#fff',`stroke="${V}" stroke-width="2" ${TIR}`)+T(X(i)+17,n===11?Y(n)+15:(Y(n)+Y(12))/2+4,'+'+(12-n),12,V):'')+T(X(i)+17,168,n,14)).join('')
      +L(30,Y(12),280,Y(12),R,2.5)+T(286,Y(12)-4,'moyenne',11.5,R,'start')+T(308,Y(12)+14,'12',15,R)+T(308,100,'en trop :',11,OT)+T(308,114,'3 + 2 = 5',11,OT)+T(308,134,'il manque :',11,V)+T(308,148,'4 + 1 = 5',11,V)
      +T(18,168,'notes',11.5,G)+T(170,200,'(12 + 8 + 15 + 11 + 14) ÷ 5 = 60 ÷ 5 = 12',13.5,R),
      'Barres des notes 12, 8, 15, 11 et 14 : ce qui dépasse 12 comble exactement ce qui manque');})();
  const echelle=(()=>{const X=q=>n2(34+q*272);
    const e=(q,y,l,c,h,a='middle')=>L(X(q),y,X(q),h?86:110,c,1.6,TIR)+l.map((s,i)=>T(X(q)+(a==='start'?-20:a==='end'?20:0),h?y-6-(l.length-1-i)*14:y+14+i*14,s,11.5,c,a)).join('');
    return im(188,r(34,92,272,12,BP,S)+[[0,'0'],[1/6,'1/6'],[1/4,'1/4'],[1/2,'1/2'],[1,'1']].map(([q,s])=>C(X(q),98,5.5,R,S)).join('')
      +e(0,58,['0 : impossible','obtenir 7'],R,1,'start')+e(1/2,58,['1/2 = 50 %','nombre pair : 3 sur 6'],B,1)+e(1,58,['1 : certain'],V,1,'end')
      +e(1/6,122,['1/6','obtenir 6'],OT,0)+e(1/4,26,['1/4 = 25 %'],G,1)+e(1/2,122,['1/2','verte : 5 boules sur 10'],B,0)
      +fleche(80,180,260,180,G,0,2)+T(170,173,'de plus en plus probable',12,G),
      'Échelle des probabilités de 0 à 1 : obtenir 7 est impossible, obtenir 6 vaut un sixième, un nombre pair un demi, un événement certain vaut 1');})();

  const f=(id,titre,avant,s,legende,note)=>({id:'maths-5e-'+id,titre,avant,svg:s,...(legende?{legende}:{}),...(note?{note}:{})});
  return {
    operations:[
      f('priorites','Un calcul, étage par étage','Les règles de priorité',priorites),
      f('diviser','Combien de fois 0,3 dans 7,2 ?','Diviser par un nombre décimal',diviser),
      f('distributivite','13 × 7 + 13 × 3, c’est 13 × 10','Distributivité simple',distrib)],
    relatifs:[
      f('opposes','Distance à zéro, opposés et comparaison','Comparer deux nombres relatifs',oppose),
      f('addition','Additionner en se déplaçant','Additionner deux nombres relatifs',addition,0,'Ajouter un nombre négatif, c’est aller vers la gauche ; ajouter un nombre positif, c’est aller vers la droite.'),
      f('ecart','De −3 °C à 5 °C : quel écart ?','Soustraire un nombre relatif',ecart)],
    fractions:[
      f('comparer','5/6 ou 7/9 : laquelle est la plus grande ?','Comparer des fractions',comparer),
      f('entier','17/5, c’est 3 unités et 2/5','Écrire une fraction comme entier',entier),
      f('piege','1/2 + 1/3 ne fait pas 2/5','Additionner et soustraire des fractions',piege)],
    puissances:[
      f('notation','Carré et cube : attention au piège','Notation puissance',notation),
      f('doubler','Les puissances de 2 : on double à chaque étage','Puissances de 2 et de 3',doubler),
      f('carre-somme','(2 + 3)² n’est pas 2² + 3²','Priorités avec les puissances',carreSomme)],
    'calcul-litteral':[
      f('developper','Développer 4(x + 3) avec un rectangle','Distributivité : développer et factoriser',litteral,0,'De haut en bas, on développe. De bas en haut, on factorise.'),
      f('reduire','Réduire : compter des morceaux pareils','Réduire une expression',reduire),
      f('equations','Trouver x avec un schéma en barres','Résoudre des problèmes',equations)],
    proportionnalite:[
      f('recette','De 4 à 6 personnes','Les méthodes pour calculer',recette),
      f('graphique','Alignés, oui, mais avec l’origine ?','Représentation graphique',alignes),
      f('pourcentage','9 élèves sur 25, c’est 36 %','Pourcentages',pourcent)],
    'reperage-fonctions':[
      f('coordonnees','Placer B(3 ; −2)','Repérer un point dans le plan',coord,['Abscisse 3 : je pars de O et j’avance de 3 unités vers la droite.','Ordonnée −2 : je descends de 2 unités.']),
      f('escalade','Le prix en fonction du nombre de séances','Représenter graphiquement',escalade),
      f('temperature','Lire une courbe dans les deux sens','Lire et interpréter un graphique',temperature)],
    'symetrie-angles':[
      f('symetrique','Construire A’, symétrique de A par rapport à O','La symétrie centrale',symPoint),
      f('deux-symetries','Miroir ou demi-tour ?','Propriétés de la symétrie centrale',comparSym),
      f('paralleles','Repérer le Z et le F','Les propriétés à connaître',anglesPar,0,'Ici (d) // (d’) : les angles marqués ont la même mesure.')],
    triangles:[
      f('somme','Pourquoi la somme fait 180°','La somme des angles',somme),
      f('inegalite','Peut-on construire le triangle ?','Construire un triangle',inegalite),
      f('droites','Hauteur, médiatrice ou médiane ?','Médiatrices et cercle circonscrit',remarquables)],
    parallelogrammes:[
      f('proprietes','Tout ce qui est égal dans un parallélogramme','Propriétés du parallélogramme',proprietes),
      f('diagonales','Les diagonales trahissent la figure','Les parallélogrammes particuliers',famille),
      f('aire','Du parallélogramme au rectangle','Aire d\'un parallélogramme',aire)],
    espace:[
      f('perspective','Les règles de la perspective cavalière','La perspective cavalière',perspective,['La face avant est en vraie grandeur.','Les fuyantes sont obliques (souvent à 45°) et raccourcies.','Les arêtes cachées sont en pointillés.']),
      f('patron','Le cylindre déplié','Les patrons',patron),
      f('prisme','Volume du prisme : base × hauteur','Volumes',prisme)],
    'donnees-probas-algo':[
      f('circulaire','Des effectifs aux angles','Représenter des données',circulaire),
      f('moyenne','La moyenne met tout au même niveau','La moyenne',moyenne),
      f('echelle','L’échelle des probabilités','Calculer une probabilité',echelle,0,'Dé équilibré à 6 faces ; urne de 3 boules rouges, 5 vertes et 2 bleues.')]
  };
})();
