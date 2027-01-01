// Illustrations des cours 3e (maths) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['maths-3e']=(function(){
  const {svg,r,p,S,fleche}=ILLU;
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
  const courbe=(g,f,a,b,c,e=2.8,n=40)=>ligne(Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return [g.X(x),g.Y(f(x))];}),c,e);

  // ── 1. Arithmétique ──
  const PR=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47];
  const premiers=im(214,
    suite(50,i=>{const n=i+1,x=15+(i%10)*31,y=10+Math.floor(i/10)*30,k=PR.includes(n);return r(x,y,31,30,'#fff','stroke="#C9CCD6"')+(k?C(x+15.5,y+15,13,J,`stroke="${N}" stroke-width="2"`):'')+T(x+15.5,y+19.5,n,k?13.5:12,k?N:G);})
    +C(26,179,9,J,`stroke="${N}" stroke-width="2"`)+T(42,183,'premier : 2 diviseurs, 1 et lui-même',12.5,N,'start')
    +T(170,205,'1 a un seul diviseur : il n’est pas premier.',12.5,R),
    'Grille des nombres de 1 à 50 : les 15 nombres premiers sont entourés');
  const arbre360=(()=>{const c=[360,180,90,45,15],f=[2,2,2,3,3],X=i=>64+i*44,Y=i=>20+i*34;
    const rond=(x,y,s)=>C(x,y,12,J,`stroke="${N}" stroke-width="2"`)+T(x,y+5,s,14);
    return im(252,c.map((v,i)=>L(X(i),Y(i),X(i)-24,Y(i+1),G,1.8)+L(X(i),Y(i),X(i+1),Y(i+1),G,1.8)).join('')
      +c.map((v,i)=>r(X(i)-18,Y(i)-11,36,22,BP,`rx="5" ${S}`)+T(X(i),Y(i)+5,v,14)+rond(X(i)-24,Y(i+1),f[i])).join('')+rond(X(5),Y(5),5)
      +T(246,26,'360 = 2 × 180',12.5,G)+T(282,60,'180 = 2 × 90',12.5,G)
      +T(170,222,'360 = 2 × 2 × 2 × 3 × 3 × 5',14)+T(170,243,`360 = 2${E(3,' × 3')}${E(2,' × 5')}`,15.5,R),
      'Arbre de 360 : on sort les facteurs premiers 2, 2, 2, 3, 3, puis il reste 5');})();
  const communs=im(226,
    T(84,17,'84 = 2 × 2 × 3 × 7',13,B)+T(252,17,'126 = 2 × 3 × 3 × 7',13,OT)
    +ell(125,76,100,48,BP,'fill-opacity=".75" stroke="'+B+'" stroke-width="2.5"')+ell(215,76,100,48,OP,'fill-opacity=".65" stroke="'+O+'" stroke-width="2.5"')
    +T(70,83,'2',20,B)+T(270,83,'3',20,OT)+[2,3,7].map((v,i)=>T(144+i*26,83,v,20)).join('')
    +T(170,144,'facteurs communs : 2 × 3 × 7 = 42',13.5,R)
    +calc(178,[[56,['84','126']],[84,'='],[126,['2 × 42','3 × 42']],[168,'='],[190,['2','3'],R]],15)+T(268,176,'42 : plus grand',12,R)+T(268,191,'diviseur commun',12,R)
    +T(170,216,'42 bouquets de 2 roses et 3 tulipes',13,V),
    'Facteurs premiers de 84 et de 126 : 2, 3 et 7 sont communs, leur produit est 42. Il reste 2 d’un côté et 3 de l’autre');

  // ── 2. Puissances ──
  const exposants=im(206,
    [3,2,1,0,-1,-2,-3].map((e,i)=>{const x=32+i*46,h=8*2**e,c=e===0;return r(x-12,92-h,24,h,c?J:e>0?BP:OP,B1)
      +r(x-20,98,40,54,c?J:'#fff',S)+T(x,119,`2${E(e<0?'−'+-e:e)}`,15)+(e<0?fr(x,136,'1',2**-e,11.5,OT):T(x,143,2**e,15,B))
      +(i<6?fleche(x+4,158,x+42,158,R,8,1.8)+T(x+23,184,'÷ 2',12,R):'');}).join('')
    +T(236,24,'exposant diminué de 1 :',12.5)+T(236,40,'valeur divisée par 2',12.5,R)+T(170,201,'La suite des « ÷ 2 » donne 1 pour l’exposant 0.',11.5,N),
    'De 2 exposant 3 à 2 exposant moins 3 : 8, 4, 2, 1, un demi, un quart, un huitième, en divisant par 2 à chaque pas');
  const scientifique=(()=>{const rang=(d,x,y,from,to,c)=>[...d].map((q,i)=>r(x+i*32,y,32,34,(q!=='0')?J:'#fff',S)+T(x+16+i*32,y+24,q,20,q==='0'?G:N)).join('')
      +suite(5,i=>{const s=to>from?1:-1,a=x+(from+s*i)*32;return fleche(a,y+38,a+s*32,y+38,c,s>0?9:-9,1.8)+T(a+s*16,y+66,i+1,11,c);})+C(x+from*32,y+34,4,'#fff',`stroke="${c}" stroke-width="2"`)+C(x+to*32,y+34,4.5,c,'');
    return im(262,T(170,18,'384 000 : 5 rangs vers la gauche',13,B)+rang('384000',74,26,6,1,B)+T(170,116,`384 000 = 3,84 × 10${E(5)}`,16,B)+sep(130)
      +T(170,150,'0,000 072 : 5 rangs vers la droite',13,OT)+rang('0000072',58,158,1,6,OT)+T(170,250,`0,000 072 = 7,2 × 10${E('−5')}`,16,OT),
      'Pour 384 000, la virgule recule de 5 rangs vers la gauche : exposant 5. Pour 0,000 072, elle avance de 5 rangs vers la droite : exposant moins 5');})();
  const racine=im(200,
    [[14,7,'49','7',BP,B],[120,Math.sqrt(50),'50','√50',J,R],[226,8,'64','8',VP,V]].map(([x,a,s,c,f,k])=>{const w=n2(a*12);return r(x,n2(112-w),w,w,f,S)+T(n2(x+w/2),n2(112-w/2+1),'aire',11.5)+T(n2(x+w/2),n2(112-w/2+19),s,18)+T(n2(x+w/2),130,'côté '+c,13,k);}).join('')
    +T(170,160,'49 &lt; 50 &lt; 64, donc 7 &lt; √50 &lt; 8',15)+T(170,186,'√50 ≈ 7,07 : à peine plus grand que 7',13,R),
    'Trois carrés d’aires 49, 50 et 64 ont pour côtés 7, racine de 50 et 8');

  // ── 3. Calcul littéral ──
  const identite=im(212,
    r(36,34,96,96,BP,S)+r(132,34,42,96,OP,S)+r(36,130,96,42,OP,S)+r(132,130,42,42,J,S)
    +T(84,88,'x²',20)+T(153,88,'3x',17)+T(84,157,'3x',17)+T(153,157,'9',17)
    +T(84,26,'x',15,B)+T(153,26,'3',15,OT)+T(22,87,'x',15,B)+T(22,156,'3',15,OT)
    +T(258,50,'(x + 3)²',16)+T(258,76,'= x² + 3x + 3x + 9',13.5)+T(258,102,'= x² + 6x + 9',15,V)
    +T(258,136,'x² + 9 oublie les',12.5,R)+T(258,152,'deux rectangles 3x',12.5,R)+T(170,200,'6x est le double produit : 2 × x × 3',13,OT),
    'Un carré de côté x + 3 découpé en quatre : x², deux rectangles d’aire 3x et un carré d’aire 9');
  const difference=im(226,
    // carré de côté 110, petit carré de côté 44 retiré en bas à droite
    r(28,34,110,66,BP,S)+r(28,100,66,44,OP,S)+r(94,100,44,44,'#fff',`stroke="${G}" stroke-width="1.5" ${TIR}`)
    +T(83,24,'a',15)+T(16,94,'a',15)+T(116,126,'b²',14,G)+T(61,126,'②',16,OT)+T(83,72,'①',16,B)+accol(28,94,148,1,N)+T(61,174,'a − b',13)+accol(94,138,148,1,N)+T(116,174,'b',13)+T(152,127,'b',14)
    +fleche(150,74,172,74,N,0,2.5)
    +r(178,40,110,66,BP,S)+r(288,40,44,66,OP,S)+T(233,78,'①',16,B)+T(310,78,'②',16,OT)+T(233,32,'a',15)+T(310,32,'b',15)+accol(178,332,110,1,N)+T(255,136,'a + b',13)+T(255,160,'hauteur : a − b',12.5)
    +T(83,204,'aire : a² − b²',14,R)+T(170,204,'=',16)+T(255,204,'(a + b)(a − b)',14,R),
    'Un grand carré de côté a auquel on a retiré un petit carré de côté b. On découpe le reste en deux rectangles et on les réassemble en un rectangle de côtés a + b et a − b');
  const consecutifs=(()=>{const col=(x,k,t,h=0)=>bloc(x,54,34,70,BP,'n',16)+suite(k,i=>bloc(x,34-i*20,34,20,(h&&i===h-1)?J:OP,'1',13))+T(x+17,142,t,12.5);
    return im(190,`<g transform="translate(0 10)">${col(22,0,'n')+col(66,1,'n + 1')+col(110,2,'n + 2',2)}`
      +r(22,34,34,20,'none',`stroke="${R}" stroke-width="1.8" ${TIR}`)+fleche(108,20,40,31,R,9,2)+fleche(160,90,186,90,N)
      +col(198,1,'n + 1',1)+col(242,1,'n + 1')+col(286,1,'n + 1')+'</g>'
      +T(170,178,'n + (n + 1) + (n + 2) = 3(n + 1)',15,R),
      'Trois colonnes n, n + 1 et n + 2 : en déplaçant une unité de la troisième vers la première, on obtient trois colonnes égales à n + 1');})();

  // ── 4. Équations ──
  const probleme=im(232,
    r(44,18,98,63,'#fff',`stroke="${N}" stroke-width="3"`)+T(93,98,'x + 5',14,OT)+T(28,54,'x',15,B)+T(93,54,'P = 46 cm',13)
    +T(250,40,'2(x + x + 5) = 46',14)+T(250,64,'4x + 10 = 46',14)
    +suite(4,i=>bloc(20.5+i*58.5,116,58.5,30,BP,'x',15,B))+bloc(254.5,116,32.5,30,OP,'5',14,OT)+bloc(287,116,32.5,30,OP,'5',14,OT)
    +accol(20.5,319.5,150,1,N)+T(170,178,'46 cm',14)
    +T(170,201,'4x = 46 − 10 = 36, donc x = 9',14.5,R)+T(170,222,'Largeur : 9 cm ; longueur : 14 cm',13,V),
    'Rectangle de côtés x et x + 5. Le contour déplié donne quatre morceaux x et deux morceaux de 5 pour 46 cm');
  const carres=(()=>{const pan=(k,a,t,sol)=>{const x=4+k*112,ox=x+54,oy=104,u=34,f=v=>62*v*v,ya=n2(oy-a*62);
      return cadre(x,6,108,166)+L(x+6,oy,x+102,oy,N,1.5)+ligne(Array.from({length:25},(_,i)=>{const v=-1.15+2.3*i/24;return [ox+v*u,oy-f(v)];}),B,2.8)+(a?L(x+6,ya,x+102,ya,O,2.5):L(x+6,oy,x+102,oy,O,2.5))
        +T(x+54,20,t,13,OT)+(a>0?L(ox-u*Math.sqrt(a),ya,ox-u*Math.sqrt(a),oy,R,1.8,TIR)+L(ox+u*Math.sqrt(a),ya,ox+u*Math.sqrt(a),oy,R,1.8,TIR)+C(ox-u*Math.sqrt(a),oy,4,R,'')+C(ox+u*Math.sqrt(a),oy,4,R,'')+T(ox-u*Math.sqrt(a),oy+19,'−√a',13,R)+T(ox+u*Math.sqrt(a),oy+19,'√a',13,R):a===0?C(ox,oy,4.5,R,'')+T(ox,oy+19,'0',13,R):'')
        +T(x+54,160,sol,12.5);};
    return im(178,pan(0,.7,'a &gt; 0','2 solutions')+pan(1,0,'a = 0','1 solution')+pan(2,-.35,'a &lt; 0','0 solution'),
      'Courbe de x² et droite à la hauteur a : elles se coupent en deux points si a est positif, en un point si a est nul, jamais si a est négatif');})();
  const inequation=(()=>{const X=v=>310+v*35;
    return im(206,T(170,20,'−3x + 4 ≤ 19 donne x ≥ −5',15)
      +suite(12,i=>L(22+i*10,68,30+i*10,52,G,1.5))+L(X(-5),60,328,60,V,6)+fleche(14,60,334,60,N,0,1.8)+suite(9,i=>L(X(-8+i),55,X(-8+i),65,N,1.6)+T(X(-8+i),84,i===8?0:'−'+(8-i),13,i===3?R:N))
      +`<path d="M${X(-5)+7} 45H${X(-5)}V75H${X(-5)+7}" fill="none" stroke="${R}" stroke-width="3"/>`+T(76,44,'refusés',12,G)+T(230,44,'solutions',13,V)+sep(98)
      +[['−6','22','22 &gt; 19 : non',R],['−5','19','19 ≤ 19 : oui',V],['−4','16','16 ≤ 19 : oui',V]].map(([a,b,c,k],i)=>T(16,120+i*20,`x = ${a}`,12.5,N,'start')+T(74,120+i*20,`−3 × (${a}) + 4 = ${b}`,12.5,N,'start')+T(326,120+i*20,c,12.5,k,'end')).join('')
      +T(170,192,'On a divisé par −3 : ≤ est devenu ≥.',13,R),
      'Droite graduée de moins 8 à 0 : la partie à gauche de moins 5 est hachurée, les solutions sont à droite, moins 5 compris');})();

  // ── 5. Fonctions ──
  const antecedents=im(212,
    T(70,18,'antécédents x',13,B)+T(270,18,'images f(x) = x²',13,OT)+r(30,28,80,142,BP,`rx="38" stroke="${B}" stroke-width="2"`)+r(230,28,80,142,OP,`rx="38" stroke="${O}" stroke-width="2"`)
    +T(70,58,'−3',17)+T(70,92,'3',17)+T(70,146,'0',17)+T(270,80,'9',17)+T(270,118,'0',17)+T(270,154,'−4',17,R)
    +fleche(88,53,256,72,N,0,2)+fleche(88,87,256,77,N,0,2)+fleche(88,141,256,114,N,0,2)
    +T(170,190,'9 : deux antécédents ; 0 : un seul ; −4 : aucun',12.5)+T(170,206,'De chaque x part une seule flèche.',12.5,R),
    'Fonction carré : moins 3 et 3 ont pour image 9, 0 a pour image 0, et moins 4 n’a aucun antécédent');
  const lecture=(()=>{const f=x=>2*x*x-3,g=ox=>repere(ox,118,22,15,-3,3,-4,6),un=(ox,k)=>{const q=g(ox),c=k?OT:B;
      return q.s+courbe(q,f,-2.12,2.12,N,2.6)
        +(k?fleche(ox,q.Y(5),q.X(-2)+1,q.Y(5),c,0,2)+fleche(ox,q.Y(5),q.X(2)-1,q.Y(5),c,0,2)+fleche(q.X(-2),q.Y(5),q.X(-2),117,c,0,2)+fleche(q.X(2),q.Y(5),q.X(2),117,c,0,2)+T(q.X(-2),133,'−2',13,R)
          :fleche(q.X(2),118,q.X(2),q.Y(5)+1,c,0,2)+fleche(q.X(2),q.Y(5),ox+1,q.Y(5),c,0,2))
        +T(q.X(2),133,'2',13,k?R:c)+T(ox-9,q.Y(5)+(k?-4:5),'5',13,k?c:R);};
    return im(232,un(85,0)+un(255,1)+T(85,197,'image de 2 : 5',13.5,B)+T(255,197,'antécédents de 5 :',13,OT)+T(255,213,'−2 et 2',13.5,OT)+T(85,213,'x → courbe → axe vertical',11.5,G),
      'Courbe de f(x) = 2x² − 3. À gauche, de 2 on monte à la courbe et on lit 5. À droite, de 5 on va à la courbe des deux côtés et on lit moins 2 et 2');})();
  const tableur=(()=>{const X=[20,46,116],W=[26,70,90],xs=['−1','0','1','2','4'],ys=['−1','−3','−1','5','29'];
    return im(214,r(20,8,300,24,'#fff',S)+T(32,25,'B2',13,G,'start')+L(60,8,60,32,G,1)+T(72,25,'=2*A2^2-3',14,R,'start')
      +X.map((x,i)=>bloc(x,40,W[i],20,GR,['','A','B'][i],12,G)).join('')
      +suite(6,j=>bloc(X[0],60+j*22,W[0],22,GR,j+1,12,G)+bloc(X[1],60+j*22,W[1],22,'#fff',j?xs[j-1]:'x',13,j?N:B)+bloc(X[2],60+j*22,W[2],22,j===1?J:'#fff',j?ys[j-1]:'f(x)',13,j?N:B))
      +r(116,82,90,22,'none',`stroke="${R}" stroke-width="3"`)+fleche(214,100,214,188,R,0,2.5)
      +T(226,74,'= est obligatoire',11.5,N,'start')+T(226,98,'* veut dire ×',11.5,N,'start')+T(226,114,'^ : puissance',11.5,N,'start')+T(226,146,'on étire vers',12,R,'start')+T(226,162,'le bas',12,R,'start')
      +T(170,207,'En B6 : =2*A6^2-3 donne 2 × 16 − 3 = 29',12.5),
      'Feuille de tableur : x en colonne A, la formule =2*A2^2-3 écrite en B2 puis étirée jusqu’en B6');})();

  // ── 6. Fonctions affines, pourcentages ──
  const droites=(()=>{const a=repere(48,128,32,15,-1,3,-2,7),b=repere(218,128,32,15,-1,3,-2,7);
    const pas=(q,x,y,d,c)=>L(q.X(x),q.Y(y),q.X(x+1),q.Y(y),c,2.2)+fleche(q.X(x+1),q.Y(y),q.X(x+1),q.Y(y+d),c,0,2.2);
    return im(230,a.s+b.s+L(a.X(-1),a.Y(-2),a.X(2),a.Y(7),B,3)+L(b.X(-1),b.Y(5),b.X(2.5),b.Y(-2),OT,3)
      +pas(a,0,1,3,R)+T(a.X(.5),a.Y(1)+12,'+1',11.5,R)+T(a.X(1)+13,a.Y(2.3),'+3',12.5,R)+C(a.X(0),a.Y(1),4.5,N,'')+T(a.X(0)-9,a.Y(1)-2,'1',13)
      +pas(b,0,3,-2,R)+T(b.X(.55),b.Y(3)-5,'+1',11.5,R)+T(b.X(1)+13,b.Y(2)+4,'−2',12.5,R)+C(b.X(0),b.Y(3),4.5,N,'')+T(b.X(0)-9,b.Y(3)+10,'3',13)+C(b.X(2),b.Y(-1),4,N,'')
      +T(90,178,'f(x) = 3x + 1',14,B)+T(260,178,'g(x) = −2x + 3',14,OT)+T(90,196,'a = 3 : monte',12.5)+T(260,196,'a = −2 : descend',12.5)
      +T(170,219,'Point noir de l’axe vertical : b. Marche rouge : a.',12.5,R),
      'Droite de f(x) = 3x + 1 : coupe l’axe vertical en 1 et monte de 3 quand x augmente de 1. Droite de g(x) = −2x + 3 : coupe en 3 et descend de 2');})();
  const tarifs=(()=>{const X=x=>n2(46+x*17),Y=y=>n2(182-y*1.2);
    return im(240,r(46,Y(130),272,156,'#fff')+suite(3,i=>L(X(5*(i+1)),26,X(5*(i+1)),182,'#C3CAD9',1)+T(X(5*(i+1)),198,5*(i+1),12.5,i===1?R:N))+suite(6,i=>L(46,Y(20*(i+1)),318,Y(20*(i+1)),'#C3CAD9',1))
      +L(X(10),Y(80),X(10),182,R,2,TIR)+L(46,Y(80),X(10),Y(80),R,2,TIR)
      +L(X(0),Y(0),X(16),Y(128),B,3)+L(X(0),Y(30),X(16),Y(110),OT,3)+C(X(10),Y(80),5,R,'')
      +fleche(46,182,330,182,N,0,1.8)+fleche(46,182,46,16,N,0,1.8)+T(38,Y(80)+4,'80',12.5,R,'end')+T(38,Y(30)+4,'30',12.5,OT,'end')+T(38,187,'0',12.5,N,'end')+T(54,18,'prix (€)',12,N,'start')
      +T(X(11.6),Y(127),'A : 8x',13,B)+T(X(13.2),Y(62),'B : 5x + 30',13,OT)+T(200,213,'nombre de séances x',12)
      +T(92,232,'avant 10 : A moins cher',12,B)+T(248,232,'après 10 : B moins cher',12,OT),
      'Deux droites : A(x) = 8x part de 0, B(x) = 5x + 30 part de 30. Elles se coupent pour 10 séances, à 80 euros');})();
  const hausse=im(196,
    [[20,'départ'],[74,'+10 %'],[128,'−10 %']].map(([y,s],i)=>T(8,y+20,s,12,[N,V,R][i],'start')).join('')
    +bloc(58,20,220,30,BP,'100 €',14)+bloc(58,74,220,30,BP,'100 €',14)+bloc(278,74,22,30,VP,'10',12)+T(304,62,'110 €',13,V)
    +bloc(58,128,217.8,30,BP,'99 €',14,R)+r(275.8,128,24.2,30,RP,`stroke="${R}" stroke-width="1.5" ${TIR}`)+T(288,148,'11',12,R)
    +L(278,14,278,164,N,1.5,TIR)+T(179,67,'× 1,1 : 10 % de 100 €, c’est 10 €',12,V)+T(179,121,'× 0,9 : 10 % de 110 €, c’est 11 €',12,R)
    +T(170,185,'1,1 × 0,9 = 0,99 : une baisse de 1 %',14.5),
    'Barre de 100 euros, puis 110 euros après une hausse de 10 %, puis 99 euros après une baisse de 10 %');

  // ── 7. Pythagore et Thalès ──
  const pythagore=(()=>{const A=[62,124],b=[62,76],c=[126,124];
    return im(200,r(14,76,48,48,BP,S)+r(62,124,64,64,OP,S)+poly([b,[110,12],[174,60],c],J)+poly([A,b,c],'#fff',`stroke="${N}" stroke-width="2.5"`)+carre(62,124,1,-1,8)
      +T(38,105,'36',16,B)+T(94,162,'64',16,OT)+T(118,73,'100',17)+T(75,112,'A',11.5)+T(54,71,'B',13)+T(138,134,'C',13)
      +T(256,28,'ABC rectangle en A',12.5)+T(256,52,'AB = 6 cm : AB² = 36',12.5,B)+T(256,72,'AC = 8 cm : AC² = 64',12.5,OT)+T(256,100,'BC² = AB² + AC²',14)+T(256,122,'BC² = 36 + 64 = 100',13)+T(256,146,'BC = √100 = 10 cm',14,R)+T(256,178,'nombres : aires en cm²',11.5,G),
      'Triangle rectangle de côtés 6, 8 et 10 cm avec un carré sur chaque côté : les aires 36 et 64 ont pour somme 100');})();
  const lettre=(a,s,dx,dy,c=N)=>T(n2(a[0]+dx),n2(a[1]+dy),s,14,c);
  const thales=(()=>{const A=[84,24],b=[22,140],c=[152,140],k=.5,M=[53,82],n=[118,82],D=[258,76],e=[196,140],f=[326,140],M2=[295.2,37.6],N2=[217.2,37.6];
    return im(232,poly([A,b,c],BP)+poly([A,M,n],OP,`stroke="${O}" stroke-width="2.5"`)+L(...b,...c,B,4)+L(...M,...n,O,4)+lettre(A,'A',0,-7)+lettre(b,'B',-8,10)+lettre(c,'C',8,10)+lettre(M,'M',-11,2)+lettre(n,'N',11,2)
      +poly([D,e,f],BP)+poly([D,M2,N2],OP,`stroke="${O}" stroke-width="2.5"`)+L(...e,...f,B,4)+L(...M2,...N2,O,4)+lettre(D,'A',15,5)+lettre(e,'B',-4,15)+lettre(f,'C',4,15)+lettre(M2,'M',10,-3)+lettre(N2,'N',-10,-3)
      +T(85,164,'triangles emboîtés',12.5)+T(261,172,'papillon',12.5)
      +calc(203,[[104,['AM','AB']],[134,'='],[164,['AN','AC']],[194,'='],[224,['MN','BC']]],15)+T(44,198,'petit, en haut',11,OT)+T(44,217,'grand, en bas',11,B)+T(292,207,'(MN) // (BC)',12,R),
      'Deux configurations de Thalès : M et N sur les côtés du triangle ABC, ou de l’autre côté du sommet A. Dans les deux cas (MN) est parallèle à (BC)');})();
  const reciproque=(()=>{const U=a=>[Math.cos(a*Math.PI/180),-Math.sin(a*Math.PI/180)],d=U(245),e=U(300),z=(A,v,k)=>[n2(A[0]+v[0]*k),n2(A[1]+v[1]*k)];
    const fig=(A,s)=>{const b=z(A,d,80),c=z(A,e,120),M=z(A,d,32),n=z(A,e,48*s);
      return L(...A,...b,N,2)+L(...(s<0?n:A),...c,N,2)+L(...b,...c,B,3.5)+L(...M,...n,s>0?V:R,3.5)+[A,b,c,M,n].map(q=>C(...q,3,N,'')).join('')+lettre(A,'A',s>0?10:12,s>0?0:3)+lettre(b,'B',-10,5)+lettre(c,'C',11,5)+lettre(M,'M',-12,3)+lettre(n,'N',s>0?12:-11,2);};
    return im(238,cadre(4,6,162,178)+cadre(174,6,162,178)+fig([66,30],1)+fig([244,58],-1)
      +T(112,26,'A, N, C',12,V)+T(292,26,'N, A, C',12,R)+T(85,176,'parallèles',13,V)+T(255,178,'pas parallèles',13,R)
      +T(170,204,'Dans les deux cas : 4/10 = 6/15 = 0,4',13.5)+T(170,226,'L’ordre A, M, B doit être le même que A, N, C.',12.5,R),
      'À gauche, M et N sont du même côté de A : (MN) et (BC) sont parallèles. À droite, N est de l’autre côté de A : mêmes rapports, mais droites non parallèles');})();

  // ── 8. Trigonométrie ──
  const cotes=(()=>{const pan=(x,t,ang)=>{const A=[x+56,128],b=[x+146,128],c=[x+56,58],adj=ang?'AC':'AB',cA=ang?OT:B,cC=ang?B:OT;
      return cadre(x,6,162,160)+T(x+81,24,t,13.5,V)+(ang?sect(...c,24,270,322.1,VP,`stroke="${V}"`):sect(...b,28,142.1,180,VP,`stroke="${V}"`))+L(...c,...b,R,4)+L(...A,...b,cA,4)+L(...A,...c,cC,4)+carre(...A,1,-1,9)
        +T(x+48,142,'A',13)+T(x+153,142,'B',13)+T(x+50,50,'C',13)+T(x+121,73,'hypoténuse',11.5,R)+T(x+101,146,ang?'opposé':'adjacent',12,cA)+T(x+27,97,ang?'adjacent':'opposé',11,cC);};
    return im(196,pan(4,'pour l’angle B',0)+pan(174,'pour l’angle C',1)+T(170,187,'L’hypoténuse ne change pas, les deux autres échangent.',12),
      'Même triangle rectangle en A : pour l’angle B, le côté adjacent est AB et l’opposé AC ; pour l’angle C, c’est l’inverse');})();
  const formules=(()=>{const pan=(i,nom,h,b,l,mn)=>{const x=4+i*112,A=[x+22,86],b2=[x+92,86],c=[x+22,34],sty=k=>l.includes(k);
      return cadre(x,6,108,176)+sect(...b2,24,143.4,180,VP,`stroke="${V}"`)+[['h',c,b2,R],['a',A,b2,B],['o',A,c,OT]].map(([k,u,v,co])=>sty(k)?L(...u,...v,co,5):L(...u,...v,'#9A9DAA',1.6,TIR)).join('')+carre(...A,1,-1,8)
        +(sty('h')?T(x+68,50,'H',14,R):'')+(sty('a')?T(x+52,102,'A',14,B):'')+(sty('o')?T(x+12,64,'O',14,OT):'')
        +T(x+54,123,nom+' =',14)+fr(x+54,146,h,b,12.5)+T(x+54,176,mn,13,V);};
    return im(208,pan(0,'cos','adjacent','hypoténuse','ah','CAH')+pan(1,'sin','opposé','hypoténuse','oh','SOH')+pan(2,'tan','opposé','adjacent','oa','TOA')+T(170,201,'H : hypoténuse, A : adjacent, O : opposé',12.5),
      'Trois triangles rectangles avec l’angle en vert : cosinus avec adjacent et hypoténuse, sinus avec opposé et hypoténuse, tangente avec opposé et adjacent');})();
  const rampe=(()=>{const A=[22,86],b=[286,86],c=[286,n2(86-264*.15)];
    return im(178,poly([A,b,c],VP)+L(...A,...b,B,4)+L(...b,...c,OT,4)+sect(...A,76,0,8.53,J,S)+carre(286,86,-1,-1,8)+T(312,70,'1,2 m',13,OT)+T(154,106,'8 m',14,B)+T(128,52,'8,5°',15,R)+fleche(118,57,90,79,R,0,1.6)
      +T(154,122,'côté adjacent',11.5,B)+T(296,36,'opposé',11.5,OT)
      +calc(152,[[40,'tan ='],[86,['1,2','8']],[134,'= 0,15']],15)+T(178,157,'arctan : angle ≈ 8,5°',13.5,R,'start'),
      'Rampe à l’échelle : 8 mètres à l’horizontale, 1,2 mètre de hauteur, angle de 8,5 degrés avec le sol');})();

  // ── 9. Transformations ──
  const galerie=(()=>{const F=[[0,0],[0,42],[10,42],[10,26],[20,26],[20,18],[10,18],[10,9],[26,9],[26,0]];
    const pan=(i,t,f)=>{const x=4+(i%2)*170,y=6+Math.floor(i/2)*122;return cadre(x,y,162,114)+f(x,y)+T(x+81,y+106,t,12.5);};
    const fig=(g,c)=>poly(F.map(g),c),arr=(a,b)=>fleche(...a,...b,R,0,1.6);
    return im(250,
      pan(0,'symétrie axiale',(x,y)=>fig(([a,b])=>[x+40+a,y+24+b],BP)+fig(([a,b])=>[x+122-a,y+24+b],OP)+L(x+81,y+10,x+81,y+88,R,2.2,'stroke-dasharray="7 3"')+T(x+86,y+20,'axe',11,R,'start'))
      +pan(1,'symétrie centrale',(x,y)=>fig(([a,b])=>[x+44+a,y+8+b],BP)+fig(([a,b])=>[x+118-a,y+90-b],OP)+L(x+44,y+8,x+118,y+90,R,1.4,TIR)+C(x+81,y+49,3.5,R,'')+T(x+93,y+48,'O',13,R))
      +pan(2,'translation',(x,y)=>fig(([a,b])=>[x+22+a,y+38+b],BP)+fig(([a,b])=>[x+106+a,y+20+b],OP)+arr([x+22,y+38],[x+105,y+20.2])+arr([x+32,y+80],[x+115,y+62.2]))
      +pan(3,'rotation de 90°',(x,y)=>{const ox=x+88,oy=y+84,g=([a,b])=>[x+100+a,y+20+b],h=z=>{const [u,v]=g(z);return [ox+(v-oy),oy-(u-ox)];},d=[x+100,y+20],e=h([0,0]);
        return fig(g,BP)+fig(h,OP)+L(ox,oy,...d,R,1.4,TIR)+L(ox,oy,...e,R,1.4,TIR)+fleche(ox+3,oy-26,ox-26,oy-3,R,-7,1.8)+C(ox,oy,3.5,R,'')+T(ox+12,oy+5,'O',13,R);}),
      'Une même lettre F transformée par symétrie axiale, symétrie centrale, translation et rotation');})();
  const homothetie=(()=>{const q=repere(164,112,24,24,-6,6,-4,4),t=[[1,1],[3,1],[1,2]],pt=([a,b],k)=>[q.X(a*k),q.Y(b*k)],nm=['B','C','A'];
    return im(246,quad(20,16,12,8,24)+[t[2],t[1]].map(a=>L(...pt(a,-2),...pt(a,2),G,1.4,TIR)).join('')
      +poly(t.map(a=>pt(a,1)),J)+poly(t.map(a=>pt(a,2)),BP,`stroke="${B}" stroke-width="2"`)+poly(t.map(a=>pt(a,-2)),OP,`stroke="${O}" stroke-width="2"`)
      +C(164,112,4.5,R,'')+T(153,106,'O',14,R)+T(q.X(1)-8,q.Y(2)-1,'A',13)+T(q.X(2)-9,q.Y(4)+5,"A'",13,B)+T(q.X(-2)+11,q.Y(-4)+1,"A''",13,OT)
      +T(284,36,'k = 2',15,B)+T(48,200,'k = −2',15,OT)+T(170,228,"OA' = 2 × OA, et OA'' = 2 × OA aussi",13.5),
      'Triangle jaune et ses images par homothétie de centre O : rapport 2 du même côté de O, rapport moins 2 de l’autre côté, toutes deux deux fois plus grandes');})();
  const cube=(x,y,n,u,c)=>{const d=u*.45;return suite(n,j=>suite(n,i=>poly([[x+i*u+j*d,y-j*d],[x+(i+1)*u+j*d,y-j*d],[x+(i+1)*u+(j+1)*d,y-(j+1)*d],[x+i*u+(j+1)*d,y-(j+1)*d]],'#FFF1C4',B1)))
    +suite(n,k=>suite(n,i=>r(x+i*u,y+k*u,u,u,c,B1))+suite(n,j=>{const a=x+n*u,b=y+k*u;return poly([[a+j*d,b-j*d],[a+(j+1)*d,b-(j+1)*d],[a+(j+1)*d,b-(j+1)*d+u],[a+j*d,b-j*d+u]],'#DDAF6E',B1);}));};
  const agrandir=im(222,
    ['longueur','aire','volume'].map((s,i)=>cadre(4+i*112,6,108,184)+T(58+i*112,24,s,13.5)).join('')
    +L(43,62,73,62,B,5)+[43,73].map(x=>L(x,56,x,68,N,2)).join('')+L(28,136,88,136,B,5)+[28,58,88].map(x=>L(x,130,x,142,N,2)).join('')
    +r(155,46,30,30,BP,S)+suite(4,i=>r(140+(i%2)*30,102+Math.floor(i/2)*30,30,30,BP,S))
    +cube(262,52,1,26,OP)+cube(242,112,2,26,OP)
    +[['× 2',58],['× 4',170],['× 8',282]].map(([s,x])=>T(x,182,s,15,R)).join('')+[24,136,248].map(x=>fleche(x,70,x,98,R,0,2)).join('')
    +T(170,211,'rapport k = 2 : on multiplie par k, k², k³',13.5),
    'Agrandissement de rapport 2 : la longueur est multipliée par 2, l’aire par 4, le volume par 8');

  // ── 10. Espace ──
  const sections=(()=>{const cyl=(x,y,a,b,h,dessus='')=>p(`M${x-a} ${y}V${y+h}A${a} ${b} 0 0 0 ${x+a} ${y+h}V${y}`,BP,S)+ell(x,y,a,b,'#E4EEFA')+`<path d="M${x-a} ${y+h}A${a} ${b} 0 0 1 ${x+a} ${y+h}" fill="none" stroke="#4A4036" stroke-width="1" ${TIR}/>`+dessus;
    const sO=`fill-opacity=".85" stroke="${R}" stroke-width="2.2"`;
    const pan=(i,t,f)=>{const x=4+(i%2)*170,y=6+Math.floor(i/2)*126;return cadre(x,y,162,120)+f(x,y)+fleche(x+84,y+54,x+102,y+54,R,0,2)+T(x+81,y+112,t,12);};
    return im(262,
      pan(0,'plan parallèle à la base',(x,y)=>cyl(x+44,y+20,32,9,64,ell(x+44,y+54,32,9,OP,sO))+C(x+133,y+54,24,OP,`stroke="${R}" stroke-width="2.2"`)+T(x+133,y+58,'disque',11))
      +pan(1,'plan parallèle à l’axe',(x,y)=>cyl(x+44,y+20,32,9,64,r(x+18,y+25,52,64,OP,sO))+r(x+108,y+22,52*.9,64,OP,`stroke="${R}" stroke-width="2.2"`)+T(x+131.5,y+58,'rect.',11))
      +pan(2,'plan parallèle à la base',(x,y)=>p(`M${x+12} ${y+84}L${x+44} ${y+12}L${x+76} ${y+84}A32 9 0 0 1 ${x+12} ${y+84}`,BP,S)+`<path d="M${x+12} ${y+84}A32 9 0 0 1 ${x+76} ${y+84}" fill="none" stroke="#4A4036" ${TIR}/>`+ell(x+44,y+48,16,4.5,OP,sO)+C(x+133,y+54,24,'#fff',`stroke="${G}" stroke-width="1.5" ${TIR}`)+C(x+133,y+54,12,OP,`stroke="${R}" stroke-width="2.2"`)+T(x+123,y+94,'disque réduit',11))
      +pan(3,'plan parallèle à une face',(x,y)=>{const a=x+10,b=y+38,w=48,h=46,d=24;const fc=k=>[[a+d*k,b-d*k],[a+w+d*k,b-d*k],[a+w+d*k,b+h-d*k],[a+d*k,b+h-d*k]];
        return poly(fc(1),'#E4EEFA',B1)+poly(fc(.5),OP,`stroke="${R}" stroke-width="2.2"`)+[0,1,2,3].map(i=>L(...fc(0)[i],...fc(1)[i],N,i===3?1:1.5,i===3?TIR:'')).join('')+poly(fc(0),BP,`fill-opacity=".35" stroke="#4A4036" stroke-width="1.5"`)+r(x+109,y+31,48,46,OP,`stroke="${R}" stroke-width="2.2"`)+T(x+133,y+58,'rect.',11);}),
      'Quatre sections en rouge : cylindre coupé parallèlement à la base, un disque ; parallèlement à l’axe, un rectangle ; cône coupé parallèlement à la base, un disque réduit ; pavé coupé parallèlement à une face, un rectangle');})();
  const sphere=im(204,
    C(98,98,80,'#E4EEFA')+ell(98,98,80,18,'none',`stroke="#8A93A8" stroke-width="1.2" ${TIR}`)+ell(98,50,64,13,OP,`stroke="${R}" stroke-width="2.2"`)
    +poly([[98,98],[98,50],[162,50]],J,'fill-opacity=".7"')+L(98,98,98,50,B,3)+L(98,50,162,50,R,3)+L(98,98,162,50,V,3)+carre(98,50,1,1,8)
    +C(98,98,3.5,N,'')+T(88,108,'O',14)+T(88,46,'H',14)+T(174,46,'M',14)+T(78,80,'3 cm',12,B)+T(150,95,'5 cm',12,V)
    +T(262,40,'OHM rectangle en H',12.5)+T(262,68,'HM² = OM² − OH²',13.5)+T(262,92,'HM² = 25 − 9 = 16',13.5)+T(262,118,'HM = 4 cm',15,R)+T(262,142,'rayon de la section',12,R)
    +T(170,196,'O : centre de la sphère ; H : centre du cercle',12),
    'Sphère de rayon 5 cm coupée à 3 cm du centre : le triangle OHM rectangle en H donne un cercle de rayon 4 cm');
  const globe=(()=>{const cx=104,cy=104,q=90,l0=32,t0=22*Math.PI/180,k=Math.PI/180;
    const pr=(lon,lat)=>{const a=(lon-l0)*k,b=lat*k;return [cx+q*Math.cos(b)*Math.sin(a),cy-q*(Math.cos(t0)*Math.sin(b)-Math.sin(t0)*Math.cos(b)*Math.cos(a)),Math.sin(t0)*Math.sin(b)+Math.cos(t0)*Math.cos(b)*Math.cos(a)];};
    // tracé de la partie visible d'une ligne
    const tr=(f,a,b,c,e)=>{let d='',on=false;for(let i=0;i<=120;i++){const z=f(a+(b-a)*i/120);if(z[2]>=-.001){d+=(on?'L':'M')+n2(z[0])+' '+n2(z[1]);on=true;}else on=false;}return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}"/>`;};
    const M=pr(60,50),Q=pr(60,0),g=pr(0,0),seg=(f,a,b)=>Array.from({length:21},(_,i)=>f(a+(b-a)*i/20).slice(0,2));
    return im(222,C(cx,cy,q,'#E4EEFA')+[-60,-30,30,60].map(a=>tr(l=>pr(l,a),-180,180,'#A9B4C8',1)).join('')+[-60,-30,30,90,120].map(a=>tr(l=>pr(a,l),-90,90,'#A9B4C8',1)).join('')
      +poly([[cx,cy],...seg(l=>pr(l,0),0,60)],BP,'fill-opacity=".9"')+poly([[cx,cy],...seg(l=>pr(60,l),0,50)],OP,'fill-opacity=".9"')
      +tr(l=>pr(l,0),-180,180,N,2.2)+tr(l=>pr(0,l),-90,90,V,2.6)+tr(l=>pr(l,0),0,60,B,4.5)+tr(l=>pr(60,l),0,50,O,4.5)
      +L(cx,cy,n2(g[0]),n2(g[1]),B,1.8)+L(cx,cy,n2(Q[0]),n2(Q[1]),N,1.5)+L(cx,cy,n2(M[0]),n2(M[1]),OT,1.8)+C(cx,cy,3,N,'')+C(n2(M[0]),n2(M[1]),5.5,R,'')+T(n2(M[0]+13),n2(M[1]-4),'M',15,R)
      +[['M(50° N ; 60° E)',30,R,14],['latitude : 50° Nord',62,OT,13],['depuis l’équateur',78,OT,12],['longitude : 60° Est',108,B,13],['depuis Greenwich',124,B,12],['équateur : trait noir',156,N,12],['Greenwich : trait vert',174,V,12]].map(([s,y,c,z])=>T(268,y,s,z,c)).join('')
      +T(104,214,'angles mesurés au centre de la Terre',11.5,G),
      'Globe avec l’équateur et le méridien de Greenwich : le point M est à 50 degrés au nord de l’équateur et à 60 degrés à l’est de Greenwich');})();

  // ── 11. Statistiques et probabilités ──
  const salaires=(()=>{const Y=v=>n2(160-v*.0135);
    return im(216,L(24,160,326,160,N,2)+[1500,1600,1700,10000].map((v,i)=>{const x=30+i*56+(i===3?24:0);return r(x,Y(v),40,n2(160-Y(v)),i===3?OP:BP,S)+T(x+20,176,['1 500','1 600','1 700','10 000'][i],12.5);}).join('')
      +L(24,Y(3700),326,Y(3700),R,2.5,'stroke-dasharray="7 3"')+L(24,Y(1650),326,Y(1650),V,2.5)
      +T(100,Y(3700)-7,'moyenne : 3 700 €',13,R)+T(296,Y(1650)-16,'médiane',12,V)+T(296,Y(1650)-4,'1 650 €',12,V)
      +T(110,34,'un seul salaire très élevé',12,OT)+T(110,50,'tire la moyenne vers le haut',12,OT)+fleche(190,38,222,38,OT,0,1.8)
      +T(170,204,'3 salaires sur 4 sont loin sous la moyenne.',13),
      'Quatre salaires en bâtons : 1 500, 1 600, 1 700 et 10 000 euros. La moyenne 3 700 dépasse trois d’entre eux, la médiane 1 650 reste au milieu');})();
  const pieces=(()=>{const rd=(x,y,s)=>C(x,y,13,s==='P'?J:BP)+T(x,y+5,s,14),y1=[56,144],y2=[34,78,122,166],nm=['PP','PF','FP','FF'];
    return im(226,T(100,16,'1<tspan dy="-4" font-size="10">er</tspan><tspan dy="4"> lancer</tspan>',12)+T(190,16,'2<tspan dy="-4" font-size="10">e</tspan><tspan dy="4"> lancer</tspan>',12)+T(276,16,'issue',12)
      +y1.map((y,i)=>L(20,100,100,y,G,2)+fr(56,i?148:56,'1','2',11,G)+[0,1].map(j=>L(100,y,190,y2[i*2+j],G,2)).join('')).join('')+C(20,100,4,N,'')
      +y1.map((y,i)=>rd(100,y,'PF'[i])).join('')+y2.map((y,i)=>{const k=i===1||i===2;return rd(190,y,'PF'[i%2])+fleche(208,y,244,y,G,0,1.6)+r(252,y-13,48,26,k?VP:'#fff',k?`stroke="${V}" stroke-width="3"`:S)+T(276,y+5,nm[i],15)+(k?T(317,y+5,'✓',15,V):'');}).join('')
      +T(170,198,'P : pile ; F : face. 4 issues équiprobables.',12.5)+T(170,217,'exactement un pile : 2/4 = 1/2',14,V),
      'Arbre de deux lancers d’une pièce : PP, PF, FP, FF. Deux issues sur quatre ont exactement un pile');})();
  const des=im(226,
    suite(7,j=>suite(7,i=>{const h=i===0||j===0,x=14+i*26,y=14+j*26,s=i+j;return i+j===0?bloc(x,y,26,26,GR,'+',15):bloc(x,y,26,26,h?GR:s===7?J:'#fff',h?i+j:s,s===7&&!h?15:12.5,h?B:s===7?R:N);}))
    +T(270,40,'dé 1 : en haut',12,B)+T(270,58,'dé 2 : à gauche',12,B)+T(270,90,'6 × 6 = 36 issues',13)+T(270,116,'somme 7 : 6 cases',13,R)+calc(158,[[250,['6','36'],R],[274,'='],[294,['1','6'],R]],16)+T(219,163,'P =',13,R)
    +T(170,216,'La case 3 + 4 et la case 4 + 3 comptent toutes les deux.',11.5),
    'Tableau des sommes de deux dés : 36 cases, dont 6 donnent 7 sur la diagonale');

  // ── 12. Algorithmique ──
  const inst=(x,y,w,c,s,z=11.5)=>r(x,y,w,22,c,'rx="5" stroke="#fff"')+T(x+8,y+15,s,z,'#fff','start');
  const MV='#2B62B0',CT='#9A5200',ST='#0B6B52',VR='#A34A00',AP='#6A3FA0';
  const polygone=(()=>{const h=46,a=[[222,30],[268,30]];for(let i=1;i<5;i++){const t=-60*i;const u=a[a.length-1];a.push([u[0]+h*Math.cos(t*Math.PI/180),u[1]-h*Math.sin(t*Math.PI/180)]);}
    const A=[204,232],w=56,bb=[260,232],cc=[232,n2(232-w*.866)];
    return im(266,inst(10,14,160,ST,'stylo en position d’écriture',11)+inst(10,38,160,CT,'répéter 6 fois')+r(10,58,10,56,CT)+inst(20,61,150,MV,'avancer de 60')+inst(20,84,150,MV,'tourner de 60 degrés')+r(10,108,160,12,CT,'rx="4"')
      +poly(a,BP,`stroke="${B}" stroke-width="3"`)+L(268,30,312,30,G,1.8,TIR)+sect(268,30,26,-60,0,J,S)+T(312,48,'60°',14,R)+C(222,30,5,V,'')+T(212,20,'départ',11,V)+fleche(232,22,258,22,B,0,2)+T(245,74,'6 virages',11.5)+T(245,90,'de 60°',11.5)
      +T(90,142,'6 × 60° = 360°',14,R)+sep(152)
      +poly([A,bb,cc],OP,`stroke="${O}" stroke-width="3"`)+L(260,232,306,232,G,1.8,TIR)+sect(260,232,22,0,120,J,S)+T(292,214,'120°',14,R)+sect(260,232,15,120,180,'#fff',S)+T(222,254,'60° à l’intérieur',11,G)
      +T(94,180,'Triangle équilatéral',13,OT)+T(94,202,'360° ÷ 3 = 120°',14,R)+T(94,224,'Le lutin tourne de l’angle',11.5)+T(94,239,'extérieur, pas de 60°.',11.5),
      'Script de l’hexagone : 6 fois avancer de 60 et tourner de 60 degrés, l’angle extérieur. Pour un triangle équilatéral, le lutin tourne de 120 degrés');})();
  const scene=(()=>{const X=x=>n2(170+x*.5),Y=y=>n2(116-y*.5);
    return im(252,r(X(-240),Y(180),240,180,'#fff',S)+L(X(-240),Y(0),X(240),Y(0),N,1.6)+L(X(0),Y(180),X(0),Y(-180),N,1.6)
      +T(32,120,'−240',12,B)+T(307,120,'240',12,B)+T(170,20,'180',12,OT)+T(170,222,'−180',12,OT)+T(158,131,'0',12)
      +L(X(120),Y(0),X(120),Y(100),G,1.5,TIR)+L(X(0),Y(100),X(120),Y(100),G,1.5,TIR)+C(X(120),Y(100),5,R,'')+T(X(120),Y(100)-9,'x : 120   y : 100',12,R)+T(X(120),130,'120',12,B)+T(154,Y(100)+4,'100',12,OT)
      +fleche(X(-120),Y(-60),X(-120)+44,Y(-60),B,0,3)+fleche(X(-120),Y(-60),X(-120),Y(-60)-38,V,0,3)+C(X(-120),Y(-60),5,N,'')+T(X(-120)+20,Y(-60)+19,'90 : droite',12,B)+T(X(-120)-4,Y(-60)-44,'0 : haut',12,V)
      +T(170,243,'x de −240 à 240, y de −180 à 180',13),
      'Scène de Scratch : repère de centre 0, x de moins 240 à 240, y de moins 180 à 180. Orientation 90 vers la droite, 0 vers le haut');})();
  const suivi=(()=>{const v=[1,2,4,8,16,32,64,128];
    return im(222,inst(14,10,190,VR,'mettre n à 1',12)+inst(14,34,190,CT,'répéter jusqu’à n &gt; 100',12)+r(14,54,10,30,CT)+inst(24,57,180,VR,'mettre n à n × 2',12)+r(14,81,190,11,CT,'rx="4"')+inst(14,94,190,AP,'dire n',12)
      +T(272,36,'on teste, puis',12)+T(272,52,'on double si la',12)+T(272,68,'réponse est non',12)+T(272,104,'le lutin dit 128',12.5,V)
      +T(32,148,'n',15)+T(32,176,'&gt; 100 ?',12)+v.map((n,i)=>{const x=62+i*34,f=i===7;return bloc(x,130,34,28,f?J:'#fff',n,13.5,f?R:N)+bloc(x,158,34,26,f?VP:'#fff',f?'oui':'non',12,f?V:G);}).join('')
      +T(170,209,'7 tours de boucle : 128 dépasse 100, on s’arrête.',13),
      'Tableau de suivi : n vaut 1, 2, 4, 8, 16, 32, 64 puis 128. La condition n supérieur à 100 est vraie seulement pour 128');})();

  return {
    arithmetique:[
      {id:'maths-3e-premiers',titre:'Les nombres premiers jusqu’à 50',avant:'Nombres premiers',svg:premiers},
      {id:'maths-3e-arbre-360',titre:'Décomposer 360 en facteurs premiers',avant:'Décomposition',svg:arbre360,note:'À chaque étage, on sort un facteur premier (rond jaune).'},
      {id:'maths-3e-facteurs-communs',titre:'Les facteurs communs de 84 et 126',avant:'Applications',svg:communs}],
    puissances:[
      {id:'maths-3e-exposants',titre:'Des exposants positifs aux exposants négatifs',avant:"Puissances d'un nombre",svg:exposants},
      {id:'maths-3e-scientifique',titre:'Déplacer la virgule pour l’écriture scientifique',avant:'Notation scientifique',svg:scientifique,note:'Rond blanc : virgule au départ. Rond plein : virgule à l’arrivée, après le premier chiffre non nul.'},
      {id:'maths-3e-racine',titre:'Encadrer √50 avec des carrés',avant:'Racine carrée',svg:racine,note:'La racine carrée d’une aire donne le côté du carré.'}],
    'calcul-litteral':[
      {id:'maths-3e-identite',titre:'Pourquoi (x + 3)² n’est pas x² + 9',avant:'Identités remarquables',svg:identite},
      {id:'maths-3e-difference-carres',titre:'a² − b² devient un rectangle',avant:'Factoriser',svg:difference,note:'Le morceau ② a tourné d’un quart de tour. Aucune aire n’a été perdue.'},
      {id:'maths-3e-consecutifs',titre:'La somme de trois entiers consécutifs',avant:'Prouver un résultat général',svg:consecutifs,note:'La troisième colonne donne une unité à la première : trois colonnes égales, quel que soit n.'}],
    equations:[
      {id:'maths-3e-x-carre',titre:'x² = a : deux, une ou aucune solution',avant:'Équations x<sup>2</sup> = a',svg:carres,note:'Courbe bleue : les valeurs de x². Trait orange : la hauteur a. Chaque rencontre donne une solution.'},
      {id:'maths-3e-perimetre',titre:'Du rectangle à l’équation',avant:'Mettre un problème en équation',svg:probleme},
      {id:'maths-3e-inequation',titre:'Les solutions de −3x + 4 ≤ 19',avant:'Inéquations',svg:inequation}],
    fonctions:[
      {id:'maths-3e-antecedents',titre:'Une seule image, mais zéro, un ou plusieurs antécédents',avant:'Définition',svg:antecedents},
      {id:'maths-3e-lecture',titre:'Lire une image, lire des antécédents',avant:'Trois façons',svg:lecture,note:'Courbe de f(x) = 2x² − 3.'},
      {id:'maths-3e-tableur',titre:'La formule f(x) = 2x² − 3 dans un tableur',avant:'Avec un tableur',svg:tableur}],
    affines:[
      {id:'maths-3e-droites',titre:'Lire a et b sur une droite',avant:'Fonction affine',svg:droites},
      {id:'maths-3e-tarifs',titre:'Quel tarif choisir ?',avant:'Comparer deux tarifs',svg:tarifs},
      {id:'maths-3e-hausse-baisse',titre:'+10 % puis −10 % : on ne revient pas au départ',avant:'Pourcentages',svg:hausse}],
    'pythagore-thales':[
      {id:'maths-3e-pythagore',titre:'Pythagore : une égalité entre des aires',avant:'Théorème de Pythagore',svg:pythagore},
      {id:'maths-3e-thales',titre:'Les deux configurations de Thalès',avant:'Théorème de Thalès',svg:thales},
      {id:'maths-3e-reciproque',titre:'Réciproque de Thalès : vérifier l’ordre des points',avant:'Réciproque du théorème',svg:reciproque,note:'AM = 4, AB = 10, AN = 6, AC = 15 sur les deux figures.'}],
    trigonometrie:[
      {id:'maths-3e-cotes',titre:'Adjacent ou opposé : cela dépend de l’angle',avant:'Vocabulaire',svg:cotes},
      {id:'maths-3e-formules',titre:'Quelle formule pour quels côtés ?',avant:'Les trois formules',svg:formules,note:'En trait épais : les deux côtés utilisés par la formule. En vert : l’angle choisi.'},
      {id:'maths-3e-rampe',titre:'L’angle de la rampe, à l’échelle',avant:'Exemple 3',svg:rampe}],
    transformations:[
      {id:'maths-3e-galerie',titre:'Quatre transformations qui conservent les longueurs',avant:'Les transformations du plan',svg:galerie,note:'Figure de départ en bleu, image en orange.'},
      {id:'maths-3e-homothetie',titre:'Homothéties de rapport 2 et −2',avant:'Homothétie',svg:homothetie,note:"Triangle de départ en jaune. O, A, A' et A'' sont alignés."},
      {id:'maths-3e-agrandir',titre:'Doubler les longueurs : et l’aire, et le volume ?',avant:'Agrandissement et réduction',svg:agrandir}],
    espace:[
      {id:'maths-3e-sections',titre:'Couper un solide par un plan',avant:'Sections de solides',svg:sections,note:'À gauche de chaque case, le solide coupé. À droite, la section vue de face (« rect. » : rectangle).'},
      {id:'maths-3e-sphere',titre:'Le rayon de la section d’une sphère',avant:'Sections de solides',svg:sphere},
      {id:'maths-3e-globe',titre:'Latitude et longitude',avant:'Se repérer dans l',svg:globe}],
    'stats-probas':[
      {id:'maths-3e-salaires',titre:'Moyenne ou médiane ?',avant:'Statistiques : les indicateurs',svg:salaires},
      {id:'maths-3e-pieces',titre:'L’arbre de deux lancers de pièce',avant:'Expériences à deux épreuves',svg:pieces},
      {id:'maths-3e-des',titre:'La somme de deux dés',avant:'Expériences à deux épreuves',svg:des}],
    algorithmique:[
      {id:'maths-3e-scene',titre:'La scène de Scratch est un repère',avant:'Les éléments de base',svg:scene},
      {id:'maths-3e-polygone',titre:'Le lutin tourne de l’angle extérieur',avant:'Exemple 1',svg:polygone},
      {id:'maths-3e-suivi',titre:'Suivre une boucle « répéter jusqu’à »',avant:'Exemple 4',svg:suivi}]
  };
})();
