// Illustrations des cours d'histoire 4e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['histoire-4e']=(function(){
  const {svg,r,p,num,S,arbre,maison,fleche,emoji}=ILLU;

  // ── Outils du fichier ──
  const N='#2B2B3A',R='#B3261E',V='#2F6239',B='#1F4F7A',O='#7A5A08',L='#5B3E8C';
  const rose='#FBE9E4',vert='#E6F2E1',bleu='#E3EEF8',jaune='#FFF3D1',lilas='#EEEAF7',gris='#F6F5FB';
  const tx=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const txh=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  const lignes=(x,y,l,f=11,c=N,a='middle')=>l.map((s,i)=>tx(x,y+i*(f+2.5),s,f,c,a)).join('');
  const lig=(d,c=N,e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const pil=(x,y,w,h,f,c)=>r(x,y,w,h,f,`rx="9"${c?` stroke="${c}" stroke-width="1.5"`:''}`);
  const boite=(x,y,w,l,f='#fff',c='#8B8376',ct=N,t=11)=>pil(x,y,w,l.length*(t+2.5)+11,f,c)+lignes(x+w/2,y+t+5,l,t,ct);
  const gens=(x,y,c,k=1)=>rond(x,y-28*k,5.5*k,c)+p(`M${x-8*k} ${y}V${y-13*k}Q${x-8*k} ${y-20*k} ${x} ${y-20*k}Q${x+8*k} ${y-20*k} ${x+8*k} ${y-13*k}V${y}Z`,c);
  const croix=(x,y,a=7,c=R)=>lig(`M${x-a} ${y-a}L${x+a} ${y+a}M${x+a} ${y-a}L${x-a} ${y+a}`,c,3.5);
  const coche=(x,y,c='#2F7D3A')=>lig(`M${x-6} ${y}l4 5l9 -11`,c,3.5);
  const cles=l=>`<div class="illu-cles">${l.map(([c,s])=>`<span><i style="background:${c}"></i>${s}</span>`).join('')}</div>`;
  const zone=(...a)=>ILLU.zone(...a).replace(/stroke-width="\.3"/g,'stroke-width=".08"');
  const n7=(n,x,y)=>`<circle cx="${x}" cy="${y}" r="7.5" fill="#fff" stroke="${R}" stroke-width="1.6"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${R}">${n}</text>`;
  const pt=([x,y],c=N)=>rond(x,y,3.2,c,'stroke="#fff"');
  const nl=(n,q,dx,dy,c)=>(dx||dy?lig(`M${q.join(' ')}l${dx} ${dy}`,N,1)+pt(q,c):'')+n7(n,q[0]+dx,q[1]+dy);
  const trace=(pos,l)=>'M'+l.map(q=>pos(...q).join(' ')).join('L');
  const usine=(x,y)=>r(x,y-18,46,18,'#C9C4BA',S)+p(`M${x} ${y-18}V${y-27}L${x+15} ${y-18}V${y-27}L${x+30} ${y-18}V${y-27}L${x+46} ${y-18}Z`,'#8B95A3',S)+r(x+36,y-44,7,26,'#9A5A48',S);
  const immeuble=(x,y,w,h,c='#9FB0C8')=>r(x,y-h,w,h,c,S)+[...Array(Math.max(1,Math.floor(h/11)-1))].map((_,i)=>lig(`M${x+4} ${y-h+9+i*11}H${x+w-4}`,'#F7E9B4',3)).join('');
  const fumee=(x,y,c='#8A8893')=>rond(x,y,5,c)+rond(x+7,y-6,7,c)+rond(x+17,y-10,9,c);
  const navire=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M-22 0H22L15 11H-15Z','#7A5230',S)}${lig('M-8 0V-27M8 0V-24','#4A4036',2)}${p('M-17 -23H1Q-4 -13 1 -5H-17Q-12 -14 -17 -23Z','#fff',S)}${p('M2 -21H17Q13 -12 17 -4H2Q6 -12 2 -21Z','#fff',S)}</g>`;
  const bulletin=(x,y)=>r(x-7,y-5,14,10,'#fff','stroke="#2B2B3A" stroke-width="1.2"')+lig(`M${x-3} ${y}l2 2l4 -5`,'#2F7D3A',1.6);
  const urne=(x,y)=>p(`M${x-18} ${y}V${y-24}H${x+18}V${y}Z`,'#BFD3E8',S)+lig(`M${x-8} ${y-24}H${x+8}`,N,3)+`<g transform="rotate(-8 ${x} ${y-31})">${bulletin(x,y-31)}</g>`;
  const cour=(x,y)=>p(`M${x-11} ${y}V${y-14}L${x-5.5} ${y-7}L${x} ${y-16}L${x+5.5} ${y-7}L${x+11} ${y-14}V${y}Z`,'#F2C230',S);
  // Frise : axe de a0 à a1 sur toute la largeur.
  const axe=(a0,a1,x0=16,x1=324)=>a=>+(x0+(a-a0)/(a1-a0)*(x1-x0)).toFixed(1);
  const bande=(X,y,h,l)=>l.map(([a,b,c,s,f=11,ct])=>r(X(a),y,+(X(b)-X(a)).toFixed(1),h,c,S)+(s?tx((X(a)+X(b))/2,y+h/2+4,s,f,ct):'')).join('');
  const repere=(x,y0,y1,n,dx=0)=>lig(`M${x} ${y0}L${x+dx} ${y1}`,R,1.5)+num(n,x+dx,y1);

  // ═══ 1. Négoce ═══
  const negoce=zone([-112,66,150,-42],{'#F0B94A':['United Kingdom','France','Netherlands','Spain','Portugal']},pos=>{
    const e=pos(-5,48),am=pos(-66,18),asi=(a,b)=>pos(a,b);
    return lig(trace(pos,[[112,20],[107,5],[100,-4],[78,3],[55,-20],[35,-37],[17,-38],[-5,-15],[-20,8],[-18,30],[-11,42]]),'#8A4A00',3)+fleche(...pos(-14,36),...pos(-8,46),'#8A4A00',0,3)+lig(trace(pos,[[74,16],[76,6],[70,-4]]),'#8A4A00',3)
      +fleche(am[0],am[1]-4,e[0]-9,e[1]+2,'#2F7D3A',-12,3)+fleche(e[0]-9,e[1]+12,am[0]+10,am[1]+2,B,-4,3)
      +txh(pos(-90,40)[0],pos(-90,38)[1],'Amérique',11.5)+txh(pos(22,10)[0],pos(22,12)[1],'Afrique',11.5)+txh(pos(95,42)[0],pos(95,42)[1],'Asie',11.5)+txh(pos(24,54)[0],pos(24,55)[1],'Europe',11.5,O)
      +num(1,pos(52,-27)[0],pos(52,-27)[1])+num(2,pos(-52,45)[0],pos(-52,43)[1])+num(3,pos(-36,20)[0],pos(-36,18)[1]);},
    'Planisphère : les produits d’Asie et d’Amérique arrivent en Europe par la mer');

  const ordres=svg(212,r(0,0,340,212,gris)+pil(6,24,104,54,lilas,L)+tx(58,46,'CLERGÉ',12.5,L)+tx(58,62,'privilèges',11)+pil(118,24,104,54,bleu,B)+tx(170,46,'NOBLESSE',12.5,B)+tx(170,62,'privilèges',11)+tx(114,16,'Ordres privilégiés',11.5)
    +pil(6,88,328,118,jaune,O)+tx(74,108,'TIERS ÉTAT',12.5,O)+tx(74,124,'pas de privilèges',11)+[24,44,64,84,104,124].map((x,i)=>gens(x,176,['#8C6B3F','#6E8B5A','#8A6A52'][i%3],.9)).join('')+tx(74,196,'paysans, artisans…',11)
    +pil(152,96,174,102,'#fff',R)+tx(239,114,'BOURGEOISIE MARCHANDE',11,R)+navire(182,152,.8)+r(216,132,46,28,'#D9B98A',S)+lig('M239 132V160M216 146H262','#7A5230',1.5)+[[288,160],[288,154],[288,148],[306,160],[306,154]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="3.5" fill="#F2C230" stroke="#7A5A08"/>`).join('')
    +tx(239,178,'négociants, armateurs, banquiers',10.3)+tx(239,192,'riches et instruits',11),
    'Les trois ordres : la bourgeoisie marchande est à l’intérieur du tiers état');

  const guerre7=zone([-104,70,98,-4],{'#F0B94A':['France','Martinique'].slice(0,1)},pos=>{
    const q=pos(-72,49),i=pos(79,13),h=pos(-71.5,19.5),m=pos(-61.2,15.4);
    return lig(trace(pos,[[-64,49.5],[-71,47],[-76,45],[-83,44],[-87,43]]),R,11,'opacity=".4"')+croix(...q,6)+croix(...i,6)+rond(h[0],h[1],5,'#2F7D3A','stroke="#fff" stroke-width="1.5"')+rond(m[0],m[1],5,'#2F7D3A','stroke="#fff" stroke-width="1.5"')
      +num(1,q[0]+2,q[1]-20)+num(2,i[0]+19,i[1])+lig(`M${h[0]} ${h[1]}L${h[0]-16} ${h[1]+16}`,N,1)+num(3,h[0]-18,h[1]+18)+lig(`M${m[0]} ${m[1]}l17 7`,N,1)+num(4,m[0]+20,m[1]+8)
      +txh(pos(3,38)[0],pos(3,39)[1],'France',11.5)+txh(pos(-38,36)[0],pos(-40,36)[1],'océan Atlantique',10.5,B);},
    'Carte : la France perd le Canada et ses possessions en Inde, elle garde ses îles des Antilles').replace('</svg>','</svg>')+`<div class="illu-cles"><span><b style="color:${R}">✕</b> perdu en 1763</span><span><b style="color:#2F7D3A">●</b> gardé par la France</span></div>`;

  // ═══ 2. Traites ═══
  const triangle=zone([-100,58,40,-34],{},pos=>{
    const e=pos(-3,47.5),a=pos(1,7),c=pos(-64,17);
    return fleche(e[0]-9,e[1]+5,a[0]-9,a[1]+1,B,27,4)+fleche(a[0]-10,a[1]+10,c[0]+5,c[1]+6,'#3A3A44',-14,4)+fleche(c[0]+2,c[1]-8,e[0]-10,e[1]-2,'#2F7D3A',-16,4)
      +[e,a,c].map(q=>rond(q[0],q[1],5,N,'stroke="#fff" stroke-width="1.5"')).join('')
      +num(1,pos(-19,28)[0],pos(-19,28)[1])+num(2,pos(-31,3)[0],pos(-31,2)[1])+num(3,pos(-44,40)[0],pos(-44,40)[1])
      +txh(pos(14,50)[0],pos(14,49)[1],'Europe',12.5)+txh(pos(20,8)[0],pos(20,12)[1],'Afrique',12.5)+txh(pos(-85,34)[0],pos(-82,38)[1],'Amérique',12.5)+txh(c[0]-26,c[1]-3,'Antilles',11)+txh(a[0]+12,a[1]+20,'golfe de Guinée',10.5,B);},
    'Carte du commerce triangulaire entre l’Europe, l’Afrique et l’Amérique');
  const passage=svg(176,r(0,0,340,176,gris)+tx(170,18,'Pour 100 captifs embarqués',12.5)+[...Array(100)].map((_,i)=>{const x=20+(i%20)*15.8,y=42+Math.floor(i/20)*17;return i<85?rond(x,y,5.5,'#4A6A8C'):i<90?rond(x,y,5,'#fff','stroke="#8C2F39" stroke-width="2" stroke-dasharray="2.5 2"'):rond(x,y,5,'#fff','stroke="#8C2F39" stroke-width="2"');}).join('')
    +rond(18,140,5.5,'#4A6A8C')+tx(30,144,'arrivent en Amérique, où ils sont vendus',11,N,'start')+rond(18,160,5,'#fff','stroke="#8C2F39" stroke-width="2"')+tx(30,164,'10 à 15 meurent pendant la traversée',11,'#8C2F39','start'),
    'Sur cent captifs embarqués, dix à quinze meurent pendant la traversée');
  const XA=axe(1680,1860);
  const abolitions=svg(150,r(0,0,340,150,gris)+bande(XA,58,30,[[1685,1794,'#CFC9C2','esclavage autorisé',11.5],[1794,1802,'#9CCB93'],[1802,1848,'#CFC9C2','rétabli',11.5]])+p(`M${XA(1848)} 58H320L334 73L320 88H${XA(1848)}Z`,'#9CCB93',S)
    +[[1,1685,0,58,30],[2,1791,-14,58,30],[3,1794,6,58,30],[6,1848,0,58,30]].map(([n,a,d,y,z])=>repere(XA(a),y,z,n,d)).join('')+[[4,1802,-8],[5,1804,14]].map(([n,a,d])=>repere(XA(a),88,110,n,d)).join('')
    +[[1685,0,15],[1794,-2,15],[1848,0,15]].map(([a,d,y])=>tx(XA(a)+(a==1685?8:d),y,a,11.5,R)).join('')+tx(XA(1802)-4,134,'1802',11.5,R,'end')+tx(XA(1804)+6,134,'1804',11.5,R,'start')+tx(76,110,'gris : esclavage',10.5)+tx(286,110,'vert : aboli',10.5,V),
    'Frise à l’échelle de 1685 à 1848 : Code noir, première abolition, rétablissement, abolition définitive');

  // ═══ 3. Lumières ═══
  const pouvoirs=svg(206,pil(2,2,128,202,rose)+pil(134,2,204,202,vert)+tx(66,20,'Monarchie absolue',12,R)+tx(236,20,'Montesquieu : séparer',12,V)
    +cour(66,52)+gens(66,86,'#5B4A8C',1)+[['fait les lois',104],['gouverne',130],['juge',156]].map(([s,y])=>pil(18,y,96,21,'#fff',R)+tx(66,y+14.5,s,11)).join('')+tx(66,194,'un seul homme',11.5,R)
    +[['LÉGISLATIF','fait les lois',34,'#2F5F95'],['EXÉCUTIF','applique les lois',88,'#8A4A00'],['JUDICIAIRE','juge',142,'#5B3E8C']].map(([a,b,y,c])=>gens(158,y+38,c,.95)+pil(178,y,150,42,'#fff',c)+tx(253,y+18,a,12,c)+tx(253,y+33,b,11)).join('')+tx(236,198,'chaque pouvoir limite les autres',11,V),
    'À gauche, le roi a tous les pouvoirs ; à droite, trois pouvoirs séparés');
  const livre=(x,y,c='#8C2F39')=>r(x-9,y-12,18,24,c,S)+lig(`M${x-5} ${y-6}H${x+5}M${x-5} ${y-1}H${x+5}`,'#F2C230',1.5);
  const idees=svg(214,r(0,0,340,214,gris)+r(0,0,82,214,bleu)+lig('M82 0V214',R,3,'stroke-dasharray="9 5"')+lignes(41,16,['Pays-Bas,','Suisse'],11.5,B)+r(14,62,54,34,'#B98A5A',S)+r(22,44,38,18,'#8B8376',S)+lig('M41 44V39M30 39H52',N,3)+r(26,70,30,16,'#fff',S)+tx(41,112,'imprimeries',11)
    +fleche(62,136,156,116,'#2F7D3A',0,3)+livre(41,140)+livre(30,146,'#2F5F95')+txh(96,198,'censure',11.5,R)+tx(210,20,'En France',12)
    +rond(204,106,34,jaune,'stroke="#7A5A08" stroke-width="2"')+lignes(204,103,['idées','nouvelles'],11.5,O)
    +[['salons',126,56,1],['cafés',204,46,2],['journaux',290,52,3],['lettres',302,110,4],['académies',284,172,5],['loges maçonniques',164,178,6]].map(([s,x,y,n])=>{const g=Math.atan2(y-4-106,x-204);return lig(`M${(204+35*Math.cos(g)).toFixed(1)} ${(106+35*Math.sin(g)).toFixed(1)}L${(204+46*Math.cos(g)).toFixed(1)} ${(106+46*Math.sin(g)).toFixed(1)}`,O,2.5)+pil(x-(s.length*3.2+8),y-15,s.length*6.4+16,22,'#fff',O)+tx(x,y,s,11);}).join(''),
    'Des livres imprimés aux Pays-Bas et en Suisse passent malgré la censure ; les idées se diffusent par les salons, les cafés, les journaux, les lettres, les académies et les loges');
  const despotes=zone([-8,63,46,42],{},pos=>{const P=pos(2.35,48.85),b=pos(13.4,52.5),v=pos(16.4,48.2),s=pos(30.3,59.9);
    return fleche(P[0]+6,P[1]-5,b[0]-8,b[1]+2,B,-5,2.5)+fleche(P[0]+2,P[1]-8,s[0]-9,s[1]-2,B,-22,2.5)+[P,b,v,s].map(q=>pt(q)).join('')+num(1,b[0]+6,b[1]-15)+num(2,s[0]+17,s[1]+2)+num(3,v[0]+15,v[1]+4)
      +txh(P[0],P[1]+17,'France',12)+txh(b[0]+34,b[1]+4,'Prusse',12)+txh(s[0]+20,s[1]+26,'Russie',12)+txh(v[0]+4,v[1]+27,'Autriche',12);},
    'Carte de l’Europe : Prusse, Russie et Autriche, trois pays de despotes éclairés');

  // ═══ 4. Révolution ═══
  const tiers=svg(184,r(0,0,340,184,gris)+tx(170,18,'Sur 100 habitants du royaume',12.5)+[...Array(100)].map((_,i)=>r(13+(i%20)*15.8,28+Math.floor(i/20)*16,13,13,i%20==19?'#5B3E8C':'#E3A94A',i%20==19?'stroke="#2B2B3A" stroke-width="2"':'rx="3"')).join('')
    +pil(8,118,206,58,jaune,O)+lignes(111,135,['TIERS ÉTAT : plus de 95'],12,O)+lignes(111,152,['paie les impôts,','n’a pas de privilèges'],11)+pil(220,118,112,58,lilas,L)+lignes(276,133,['clergé et noblesse :','moins de 5'],10.5,L)+tx(276,167,'privilèges',11)+lig('M313 109V117',L,2),
    'Sur cent habitants, plus de quatre-vingt-quinze appartiennent au tiers état');
  const const91=svg(206,r(0,0,340,206,gris)+pil(8,8,140,76,rose,R)+cour(36,38)+gens(36,72,'#5B4A8C',.95)+lignes(98,34,['LE ROI'],13,R)+lignes(98,52,['pouvoir','exécutif'],11.5)
    +pil(192,8,140,76,bleu,B)+lignes(262,26,['L’ASSEMBLÉE'],13,B)+[0,1].map(j=>[...Array(7-j)].map((_,i)=>rond(217+j*7.5+i*15,40+j*12,4.5,'#2F5F95')).join('')).join('')+tx(262,76,'vote les lois',11.5)
    +lig('M170 8V84',N,2.5,'stroke-dasharray="6 5"')+lig('M170 84V90',N,2)+tx(170,102,'pouvoirs séparés',11)
    +pil(8,142,324,58,'#fff','#8B8376')+[28,48,68].map(x=>gens(x,182,'#3F6FA8',.85)).join('')+urne(104,183)+lignes(150,162,['votent : les hommes qui','paient un impôt (censitaire)'],10.8,B,'start')+tx(150,193,'les autres et les femmes : non',10.5,R,'start')+fleche(262,142,262,88,B,0,4)+tx(270,122,'élisent',11.5,B,'start'),
    'En 1791, le roi a le pouvoir exécutif, l’Assemblée élue au suffrage censitaire vote les lois');
  const XR=axe(1789,1800,18,328);
  const friseR=svg(172,r(0,0,340,172,gris)+[...Array(11)].map((_,i)=>lig(`M${XR(1789+i)} 92V97`,N,1)).join('')
    +bande(XR,60,32,[[1789,1792.72,'#F0CB62','monarchie',11.5],[1792.72,1799.86,'#8DB9E3']])+r(XR(1793.5),60,XR(1794.57)-XR(1793.5),32,'#C97A72',S)+tx(XR(1797.4),73,'1re République',11)+tx(XR(1797.4),87,'Directoire 1795-99',10.3)
    +[1789,1791,1793,1795,1797,1799].map(a=>tx(XR(a),110,a,11)).join('')
    +[[1,1789.34,-9],[2,1789.53,12],[3,1791.7,0],[4,1792.72,-2],[5,1793.06,18]].map(([n,a,d])=>repere(XR(a),60,26,n,d)).join('')+lig(`M${XR(1794.03)} 92V126`,R,1.5)+num(6,XR(1794.03),130)+lig(`M${XR(1799.86)} 92V126`,R,1.5)+num(7,XR(1799.86),130)+tx(XR(1789),158,'1 graduation = 1 an',10.5,N,'start'),
    'Frise à l’échelle de 1789 à 1799 : monarchie puis Première République');

  // ═══ 5. Empire ═══
  const bilan=svg(214,pil(2,2,166,210,vert)+pil(172,2,166,210,rose)+tx(85,21,'CONSERVÉ',13,V)+tx(255,21,'SUPPRIMÉ',13,R)
    +[['égalité devant la loi',48],['fin des privilèges',76],['propriété',104]].map(([s,y])=>coche(18,y-3)+tx(32,y,s,11.5,N,'start')).join('')+[['liberté de la presse',48],['vie politique libre',76],['abolition de l’esclavage',104]].map(([s,y])=>croix(188,y-4,5)+tx(200,y,s,11.2,N,'start')).join('')
    +livre(36,150,'#2F5F95')+lignes(56,147,['Code civil','(1804)'],11.5,B,'start')+lignes(85,186,['mais la femme mariée est','soumise à son mari'],10.8)
    +r(190,136,40,28,'#fff',S)+lig('M196 143H224M196 149H224M196 155H214',N,1.5)+croix(210,150,13)+lignes(282,146,['censure','et police'],11.5,R)+lignes(255,186,['esclavage rétabli','en 1802'],11.5),
    'Bilan : ce que Napoléon conserve et ce qu’il supprime de la Révolution');
  const batailles=zone([-11,60,44,34],{'#B9CBE8':['France']},pos=>{const m=(n,lo,la,dx,dy,c)=>{const q=pos(lo,la);return lig(`M${q.join(' ')}l${dx} ${dy}`,N,1)+(c?croix(q[0],q[1],4):rond(q[0],q[1],4.5,'#2F7D3A','stroke="#fff" stroke-width="1.5"'))+num(n,q[0]+dx,q[1]+dy);};
    return m(1,-6,36.2,-3,-20,1)+m(2,16.9,49.1,10,18)+m(3,11.6,50.9,-14,17)+m(4,16.5,48.3,-12,20)+lig(trace(pos,[[21,54.5],[30,54.7]]),B,2.5)+fleche(...pos(29,54.7),...pos(36,55.6),B,0,2.5)+m(5,37.6,55.7,-2,24,1)+m(6,12.4,51.3,9,-18,1)+m(7,4.4,50.7,-10,-18,1)+txh(...pos(1.8,46),'France',12)+txh(...pos(-3.5,40.5),'Espagne',11)+txh(...pos(27,60-3.2),'Russie',11.5);},
    'Carte des batailles de Napoléon : victoires et défaites')+`<div class="illu-cles"><span><b style="color:#2F7D3A">●</b> victoire</span><span><b style="color:${R}">✕</b> défaite</span></div>`;
  const XE=axe(1799,1816,18,326);
  const friseE=svg(140,r(0,0,340,140,gris)+bande(XE,54,32,[[1799.86,1804.92,'#8DB9E3','Consulat',12],[1804.92,1814.27,'#C9A3DB','Premier Empire',12.5],[1814.27,1815.2,'#F0CB62'],[1815.2,1815.47,'#C9A3DB']])+p(`M${XE(1815.47)} 54H330V86H${XE(1815.47)}Z`,'#F0CB62',S)
    +[[1,1799.86,0],[2,1802.6,0],[3,1804.92,0],[4,1805.92,10]].map(([n,a,d])=>repere(XE(a),54,26,n,d)).join('')+[[5,1812.75,0],[6,1814.27,0],[7,1815.46,4]].map(([n,a,d])=>repere(XE(a),54,26,n,d)).join('')
    +[1800,1805,1810,1815].map(a=>lig(`M${XE(a)} 86V92`,N,1.5)+tx(XE(a),105,a,11.5)).join('')+tx(324,128,'jaune : rois Bourbons',10.8,O,'end'),
    'Frise à l’échelle de 1799 à 1815 : Consulat, Premier Empire, retour des rois');

  // ═══ 6. Industrie ═══
  const diffusion=zone([-16,59.5,20,42],{'#C8612F':['United Kingdom'],'#EDB37A':['Belgium','France','Germany']},pos=>{const u=pos(-1.5,52.6);
    return fleche(u[0]+12,u[1]+2,...pos(4.3,50.9),N,0,3)+fleche(u[0]+4,u[1]+12,...pos(1.8,47.8),N,0,3)+fleche(u[0]+13,u[1]-4,...pos(9.5,52.3),N,-8,3)+fleche(u[0]-12,u[1]+2,6,u[1]+26,N,8,3.5)+num(1,...u)
      +txh(8,u[1]+46,'vers les',11.5,N,'start')+txh(8,u[1]+60,'États-Unis',11.5,N,'start')+txh(...pos(2.5,46.2),'France',12)+txh(...pos(11.6,48.9),'Allemagne',12)+txh(...pos(5.6,49.7),'Belgique',10.5)+txh(pos(-6,0)[0]-20,pos(0,56.5)[1],'Royaume-Uni',12,'#8A3A12');},
    'Carte : l’industrialisation part du Royaume-Uni et gagne la Belgique, la France, l’Allemagne et les États-Unis');
  const vapeur=svg(214,r(0,0,340,118,jaune)+r(0,122,340,92,bleu)+tx(8,16,'1re industrialisation',12,O,'start')+tx(8,138,'2de industrialisation',12,B,'start')
    +p('M10 74L18 58L32 52L46 60L52 74Z','#2B2930',S)+tx(31,90,'charbon',11)+fleche(56,62,72,62,N,0,2.5)
    +p('M78 76V52Q78 40 94 40H112Q128 40 128 52V76Z','#C9C4BA',S)+p('M84 54Q92 49 100 54T122 54V72H84Z','#5FA3D0')+p('M92 86Q90 80 97 76Q98 82 103 78Q112 84 106 88H95Z','#E8862E')+tx(103,104,'eau chauffée',11)
    +lig('M118 40V30H156V46','#8B8376',6)+tx(182,38,'vapeur',10.5,R)+r(144,46,44,26,'#EFF2F6',S)+r(162,48,7,22,'#5A4A3C')+lig('M169 59H202','#5A4A3C',4)+tx(162,88,'piston',11)+rond(218,58,17,'none','stroke="#6B4A2B" stroke-width="5"')+lig('M202 59L218 58M218 42V74','#6B4A2B',2.5)+tx(218,92,'roue',11)+fleche(240,58,256,58,N,0,2.5)+lignes(298,34,['textile','sidérurgie','chemin de fer','bateau'],11,O)+tx(298,92,'machines',11)
    +[['⚡','électricité',40],['🛢️','pétrole',105],['🚗','automobile',172],['🧪','chimie',236],['☎️','téléphone',298]].map(([e,s,x])=>emoji(x,176,e,24)+tx(x,198,s,11)).join(''),
    'La machine à vapeur : le charbon chauffe l’eau, la vapeur pousse un piston qui fait tourner une roue ; puis les énergies de la seconde industrialisation');
  const villeInd=svg(220,r(0,0,340,220,'#E9EEF2')+r(0,128,340,92,'#D9D2BE')+p('M0 128Q40 116 92 128V220H0Z','#B9D08A')
    +fumee(170,60)+fumee(218,60)+maison(14,140,26,18)+maison(54,152,24,16)+arbre(44,136)+[[24,192],[46,198],[68,190]].map(([x,y])=>gens(x,y,'#8C6B3F',.8)).join('')+fleche(82,184,118,172,R,0,4)
    +usine(130,112)+usine(178,112)+r(128,112,100,4,'#8B8376')+[0,1,2,3,4,5].map(i=>r(126+i*17,142,17,24,i%2?'#B5654A':'#C47A5E',S)+lig(`M${131+i*17} 150h7`,'#F0D58A',3)+r(132+i*17,156,5,10,'#4A3A2C')).join('')+[0,1,2,3].map(i=>gens(140+i*22,194,'#5B6B85',.72)).join('')
    +r(262,76,58,58,'#F3EAD6',S)+p('M258 76L268 58H314L324 76Z','#7C8796',S)+[272,288,304].map(x=>r(x,84,8,14,'#6A9CC4',S)+r(x,108,8,14,'#6A9CC4',S)).join('')+arbre(252,126)+arbre(332,126)+gens(284,172,'#2B2B3A',.95)+gens(304,172,'#7A3A6A',.95)
    +num(1,104,162)+num(2,240,92)+num(3,118,146)+num(4,328,62)+tx(44,214,'campagne',11.5)+tx(176,212,'quartier ouvrier',11.5)+tx(290,192,'beaux quartiers',11.5),
    'Exode rural vers la ville industrielle : usines, quartier ouvrier, beaux quartiers');

  // ═══ 7. Colonies ═══
  const GB='#C9605A',FR='#4C7FBF';
  const empires=zone([-130,72,180,-50],{[GB]:['United Kingdom','Canada','Australia','New Zealand','India','Pakistan','Bangladesh','Myanmar','Sri Lanka','Egypt','Sudan','S. Sudan','South Africa','Lesotho','eSwatini','Botswana','Zimbabwe','Zambia','Malawi','Kenya','Uganda','Nigeria','Ghana','Sierra Leone','Gambia','Somaliland','Malaysia','Brunei','Guyana','Jamaica'],[FR]:['France','Algeria','Tunisia','Morocco','Mauritania','Senegal','Mali','Niger','Chad','Burkina Faso',"Côte d'Ivoire",'Guinea','Benin','Central African Rep.','Congo','Gabon','Madagascar','Djibouti','Vietnam','Laos','Cambodia']},pos=>
    [[1,-100,57,0,0],[2,79,22,0,0],[3,30,26,10,-12],[4,25,-30,-14,4],[5,134,-25,0,0],[6,2,28,-16,-6],[7,2,15,-24,6],[8,47,-19,15,4],[9,106,15,15,2]].map(([n,a,b,x,y])=>nl(n,pos(a,b),x,y)).join(''),
    'Planisphère des empires britannique et français vers 1914')+cles([[GB,'1 à 5 : Empire britannique'],[FR,'6 à 9 : Empire français']]);
  const societe=svg(208,r(0,0,340,208,gris)+p('M108 8L150 82H66Z','#F3E2BF',S)+p('M62 88H154L212 187H4Z','#D9D2C4',S)+[96,120].map(x=>gens(x,76,'#F7F3E6',.8)+gens(x,76,'#4C7FBF',.72)).join('')
    +[0,1,2].map(j=>[...Array(6+j*2)].map((_,i)=>gens(108-(5+j*2)*8+i*16,120+j*31,'#7A5A3C',.72)).join('')).join('')
    +tx(108,203,'COLONISÉS : la majorité',11.5)+tx(218,24,'COLONS européens',11.5,B,'start')+lignes(218,40,['citoyenneté','meilleures terres','postes de pouvoir'],11,N,'start')+lig('M128 44L212 20',B,1.5)
    +lignes(222,106,['sujets sans droits','politiques','travail forcé, impôt','terres perdues','peu d’école'],11,N,'start')+lig('M178 128L216 112',N,1.5),
    'Pyramide de la société coloniale : peu de colons avec les droits, une majorité de colonisés sans droits politiques');
  const ecoCol=svg(176,r(0,0,340,176,'#CFE6F4')+p('M0 0H222Q206 60 220 104T212 176H0Z','#EBDCB4')+p('M340 0H302Q292 40 304 80T300 176H340Z','#DDE3EC')+tx(106,18,'COLONIE',12.5)+lignes(320,82,['mé-','tro-','pole'],11.5)
    +r(10,34,52,32,'#A9C77A',S)+[20,36,52].map(x=>rond(x,44,4,'#fff',S)+rond(x-4,57,4,'#fff',S)).join('')+lignes(36,80,['arachide, café,','cacao, coton'],10.3)+p('M14 142L30 116L42 126L54 112L70 142Z','#8B8376',S)+p('M34 142V130a7 7 0 0 1 14 0v12Z','#2B2930')+tx(42,157,'mines',11)
    +lig('M78 54Q120 60 130 92M78 134Q112 130 130 96M130 94H196','#555',3)+lig('M78 54Q120 60 130 92M78 134Q112 130 130 96M130 94H196','#8B5E3C',6,'stroke-dasharray="1.5 7"')+r(142,78,18,12,'#8C2F39',S)+r(160,82,16,8,'#3F4A55',S)+tx(166,122,'chemin de fer',11)+r(192,82,16,22,'#8B8376',S)+lig('M200 82V68H216','#4A4036',2.5)+tx(190,62,'port',11.5)
    +p('M228 88H266L258 102H236Z','#4A5668',S)+r(240,76,12,12,'#C5352B',S)+fleche(224,120,294,120,'#8A4A00',0,5)+lignes(258,140,['matières','premières'],10.8,'#8A4A00'),
    'L’économie coloniale : les cultures et les mines sont reliées au port, puis expédiées vers la métropole');

  // ═══ 8. Voter ═══
  const XV=axe(1814,1872,14,326);
  const friseV=svg(148,r(0,0,340,148,gris)+bande(XV,56,34,[[1815,1830.5,'#F0CB62','Restauration',11.5],[1830.5,1848.15,'#F7E3A8',''],[1848.15,1852.9,'#8DB9E3'],[1852.9,1870.67,'#C9A3DB','Second Empire',11.5]])
    +lignes(XV(1839.3),71,['Monarchie','de Juillet'],11)+[[1,1830.5,0],[2,1848.15,-10],[3,1848.95,11],[4,1851.92,18],[5,1870.67,0]].map(([n,a,d])=>repere(XV(a),56,26,n,d)).join('')+lig(`M${XV(1850.5)} 90V100`,B,1.5)+tx(XV(1850.5),113,'IIe République',11,B)+[1815,1830,1870].map(a=>lig(`M${XV(a)} 90V95`,N,1.5)+tx(XV(a)+(a==1815?8:0),108,a,11.5)).join('')
    +tx(XV(1831.6),138,'suffrage censitaire',11,O)+lig(`M${XV(1815)} 124H${XV(1847.6)}`,O,4)+lig(`M${XV(1849)} 124H${XV(1870.67)}`,B,4)+tx(XV(1860),138,'universel masculin',11,B),
    'Frise à l’échelle des régimes de 1815 à 1870 et du type de suffrage');
  const electeurs=svg(216,r(0,0,340,216,gris)+r(12,10,13,13,'#4C7FBF','rx="2"')+tx(32,21,'= 100 000 électeurs',11.5,N,'start')
    +tx(12,46,'Restauration',11.5,O,'start')+r(12,53,13,13,'#4C7FBF','rx="2"')+tx(32,64,'environ 100 000',11,N,'start')+tx(12,92,'Monarchie de Juillet',11.5,O,'start')+r(12,99,13,13,'#4C7FBF','rx="2"')+r(28,99,13,13,'#4C7FBF','rx="2"')+r(44,99,6.5,13,'#4C7FBF','rx="2"')+tx(58,110,'environ 250 000',11,N,'start')
    +lignes(12,148,['Dans les trois cas,','aucune femme','ne vote.'],11.5,R,'start')+pil(158,4,178,208,'#fff',B)+tx(247,22,'IIe République (1848)',12,B)+[...Array(90)].map((_,i)=>r(178+(i%9)*15.8,32+Math.floor(i/9)*15.8,13,13,'#4C7FBF','rx="2"')).join('')+tx(247,205,'environ 9 millions',12,B),
    'Un carré représente cent mille électeurs : un carré sous la Restauration, deux et demi sous la Monarchie de Juillet, quatre-vingt-dix en 1848');
  const plebi=svg(206,r(0,0,340,206,gris)+pil(98,4,144,42,lilas,L)+cour(122,34)+lignes(188,22,['NAPOLÉON III','garde le contrôle'],11,L)
    +[[2,'préfets','candidats','officiels'],[116,'circonscriptions','découpées','à son avantage'],[230,'presse','surveillée','']].map(([x,a,b,c],i)=>fleche(170+(i-1)*50,46,x+54,66,L,0,2.5)+pil(x,68,108,52,'#fff',R)+lignes(x+54,c?84:90,c?[a,b,c]:[a,b],11)+fleche(x+54+(1-i)*6,122,170+(i-1)*30,140,R,0,2.5)).join('')
    +pil(70,142,200,58,bleu,B)+urne(100,190)+lignes(196,162,['vote de tous les hommes','plébiscite : OUI ou NON','à une seule question'],11,B),
    'Sous le Second Empire, le vote existe mais il est contrôlé par les candidats officiels, le découpage des circonscriptions et la surveillance de la presse');

  // ═══ 9. Troisième République ═══
  const alsace=ILLU.france(pos=>{const P=pos(2.35,48.85);
    return `<clipPath id="hist-4e-clip-france"><path transform="translate(50 0)" d="${FRANCE}"/></clipPath><g clip-path="url(#hist-4e-clip-france)">${p(trace(pos,[[5.85,49.7],[5.9,49.1],[6.3,48.85],[6.85,48.65],[7.15,48.4],[7,48.05],[6.85,47.75],[7.1,47.35],[9,47.3],[9,49.7]])+'Z','#8B8790','stroke="#2B2B3A" stroke-width="1.5"')}</g>`
      +rond(...P,4.5,R,'stroke="#fff" stroke-width="1.5"')+txh(P[0],P[1]+18,'Paris',12)+lig(`M${pos(7.4,48.5).join(' ')}L272 92`,N,1.2)+lignes(296,104,['Alsace et','une partie de','la Lorraine'],11)+txh(292,30,'Allemagne',12,R)+num(1,P[0]-18,P[1]-10)+num(2,pos(7.5,48.9)[0]+20,pos(7,49)[1]-5);},
    'Carte de France : Paris et les territoires perdus en 1871, l’Alsace et une partie de la Lorraine');
  const inst75=svg(212,r(0,0,340,212,gris)+pil(8,146,324,60,'#fff','#8B8376')+[28,48,68].map(x=>gens(x,190,'#3F6FA8',.9)).join('')+urne(104,192)+lignes(222,170,['LES CITOYENS HOMMES','votent au suffrage universel'],11,B)+tx(222,199,'les femmes ne votent pas',11,R)
    +pil(8,54,206,62,bleu,B)+tx(111,69,'PARLEMENT : vote les lois',11.5,B)+r(16,76,112,32,'#fff',S)+lignes(72,89,['Chambre','des députés'],11)+r(138,76,68,32,'#fff',S)+tx(172,96,'Sénat',11.5)+fleche(72,146,72,119,B,0,4)+tx(82,136,'élisent',11,B,'start')
    +pil(236,8,96,52,jaune,O)+lignes(284,30,['Président de la','République'],11,O)+fleche(190,54,234,34,O,-6,3.5)+tx(180,34,'élit',11.5,O,'end'),
    'Les institutions de 1875 : les citoyens élisent les députés, le Parlement vote les lois et élit le président');
  const X3=axe(1870,1907,18,324);
  const enracine=svg(160,r(0,0,340,160,gris)+r(X3(1870.67),68,+(332-X3(1870.67)).toFixed(1),22,'#8DB9E3',S)+tx(X3(1889.5),83,'Troisième République',12)
    +[[1,1870.67,0],[2,1875.1,0],[3,1879.5,-7],[4,1881.55,8],[5,1884.2,14],[7,1901.5,0]].map(([n,a,d])=>repere(X3(a),68,38,n,d)).join('')+r(X3(1894.8),92,+(X3(1906.5)-X3(1894.8)).toFixed(1),9,'#C97A72',S)+num(6,X3(1894.8)-14,98)+repere(X3(1905.94),68,38,8,2)
    +[1870,1880,1890,1900].map(a=>lig(`M${X3(a)} 90V${a<1895?108:112}`,N,1,'opacity=".6"')+tx(X3(a),124,a,11.5)).join('')+tx(170,148,'De 1 à 8 : la République s’installe pour durer.',11),
    'Frise à l’échelle de 1870 à 1906 : lois, symboles, école et crises de la Troisième République');

  // ═══ 10. Femmes ═══
  const mineure=svg(190,r(0,0,340,190,gris)+gens(42,112,'#A8477C',1.5)+lignes(42,132,['femme','mariée'],11.5,'#8A2F60')+fleche(64,84,94,84,N,0,3)
    +p('M104 74a16 16 0 1 1 15 21H113a16 16 0 0 1 -9 -21Z','none')+pil(98,48,86,72,jaune,O)+lignes(141,68,['autorisation','du mari'],11.5,O)+rond(126,102,6,'none','stroke="#7A5A08" stroke-width="3"')+lig('M132 102H158M150 102V108M157 102V108',O,3)
    +[['travailler',14],['ouvrir un compte',64],['gérer ses biens',114]].map(([s,y])=>fleche(186,84,212,y+20,N,0,2)+r(216,y,118,40,'#fff',S)+tx(284,y+24,s,10.8)+r(221,y+18,14,12,'#C98F3A',S)+lig(`M224 ${y+18}v-4a4 4 0 0 1 8 0v4`,'#4A4036',2)).join('')
    +tx(170,180,'Code civil de 1804 : elle doit obéissance à son mari.',11.5,R),
    'La femme mariée a besoin de l’autorisation de son mari pour travailler, ouvrir un compte ou gérer ses biens');
  const milieux=svg(206,[[2,'#F3E2EE','Bourgeoises','#8A2F60'],[115,vert,'Paysannes',V],[228,bleu,'Ouvrières',B]].map(([x,f,s,c])=>pil(x,2,110,200,f)+tx(x+55,20,s,12.5,c)).join('')
    +gens(40,92,'#8A2F60',1.1)+r(62,70,40,5,'#8B5E3C',S)+lig('M68 75V92M96 75V92','#8B5E3C',3)+p('M72 70V62H84V70Z','#fff',S)+r(30,28,54,24,'#CFE6F4',S)+lig('M57 28V52',N,1.5)+lignes(57,112,['dirigent les','domestiques,','reçoivent, font des','œuvres de charité'],10.6)+tx(57,182,'ne travaillent pas',11,'#8A2F60')+tx(57,195,'en général',10.5)
    +r(120,76,100,18,'#C9A35A')+[126,140,154,168].map(x=>lig(`M${x} 94V74M${x-4} 78l4 4l4 -4`,'#5E9A4B',2)).join('')+gens(196,90,V,1.1)+lig('M180 88L190 62','#7A5230',3)+lignes(170,112,['travaillent aux','champs et à la','ferme, puis font les','tâches ménagères'],10.6)+tx(170,182,'un double travail',11,V)
    +r(234,62,44,30,'#8B8376',S)+rond(246,77,8,'#C9C4BA',S)+rond(266,77,8,'#C9C4BA',S)+lig('M246 69H266M246 85H266',N,1.5)+gens(306,92,B,1.1)+lignes(283,112,['usines textiles'],10.8)
    +[0,1].map(i=>`<ellipse cx="258" cy="${150-i*9}" rx="14" ry="5" fill="#F2C230" stroke="#7A5A08" stroke-width="1.5"/>`).join('')+`<ellipse cx="308" cy="150" rx="14" ry="5" fill="#F2C230" stroke="#7A5A08" stroke-width="1.5"/>`+tx(258,168,'homme',10.8)+tx(308,168,'femme',10.8)+lignes(283,184,['salaire environ','deux fois plus faible'],10,R),
    'Trois milieux : bourgeoises, paysannes, ouvrières aux salaires environ deux fois plus faibles que ceux des hommes');
  const XF=axe(1840,1950,18,326);
  const voteF=svg(196,r(0,0,340,196,gris)+[1850,1900,1950].map(a=>lig(`M${XF(a)} 26V182`,'#D0CCDC',1)+tx(XF(a),18,a,11,'#5A5670')).join('')
    +[['France (hommes)',1848,34,'#4C7FBF'],['Nouvelle-Zélande (femmes)',1893,72,'#A8477C'],['Royaume-Uni (femmes)',1918,110,'#A8477C'],['France (femmes)',1944,148,'#A8477C']].map(([s,a,y,c])=>r(18,y+5,+(XF(a)-18).toFixed(1),14,'#E4E1EA')+r(XF(a),y+5,+(332-XF(a)).toFixed(1),14,c,S)+(a==1918?p(`M${XF(1918)} ${y+5}H${XF(1928)}V${y+19}Z`,'#E4E1EA',S):'')+txh(XF(a)-5,y+16,a==1918?'1918-1928':a,11.5,R,'end')+(a==1848?tx(140,y+16,s,11,'#fff'):txh(20,y+1,s,11,N,'start'))).join('')+fleche(XF(1848),186,XF(1944),186,R,0,2)+txh(174,182,'96 ans d’écart en France',11.5,R),
    'Date du droit de vote : hommes en France 1848, femmes en Nouvelle-Zélande 1893, au Royaume-Uni 1918 à 1928, en France 1944');

  // ═══ 11. Repères ═══
  const XS=axe(1700,1910,14,328);
  const siecles=svg(168,r(0,0,340,168,gris)+bande(XS,64,34,[[1700,1800,'#F3CE73','XVIIIe siècle',13],[1800,1900,'#9CC3E6','XIXe siècle',13]])+p(`M${XS(1900)} 64H326L336 81L326 98H${XS(1900)}Z`,'#8FC08A',S)
    +[[1,1751,1],[2,1776.5,-3],[3,1789.5,-1],[4,1804,4],[5,1815,11],[6,1848,0],[7,1870.7,0],[8,1905.9,-2]].map(([n,a,d])=>repere(XS(a),64,34,n,d)).join('')
    +[[1701,10],[1800,-16],[1801,16],[1900,-6]].map(([a,d])=>lig(`M${XS(a)+(d>0&&a==1801?1.5:0)} 98L${XS(a)+d} 110`,N,1)+tx(XS(a)+d,122,a,11.5)).join('')+tx(170,148,'Le XVIIIe va de 1701 à 1800, le XIXe de 1801 à 1900.',11),
    'Frise à l’échelle des XVIIIe et XIXe siècles avec huit repères');
  const docu=svg(212,r(0,0,340,212,gris)+r(96,12,148,154,'#FFFDF5',S)+tx(108,28,'auteur, date',11,N,'start')+r(108,36,124,74,'#E3D9C4',S)+usine(128,106)+fumee(168,60)+[190,204,218].map(x=>gens(x,107,'#5A5560',.55)).join('')+lig('M108 124H232M108 136H232M108 148H196','#8B8376',2)
    +[[1,'Présenter',46,30,100,26],[2,'Relever',296,54,238,66],[3,'Expliquer',46,104,100,84],[4,'Critiquer',296,118,238,134]].map(([n,s,x,y,a,b])=>num(n,x,y)+tx(x,y+26,s,12.5,B)+fleche(x<100?x+14:x-14,y,a,b,B,0,2)).join('')+tx(170,186,'Exemple : une gravure sur les conditions',11)+tx(170,202,'de travail des ouvriers',11),
    'Analyser un document en quatre étapes autour d’une gravure');
  const XG=axe(1789,1906,14,326);
  const regimes=svg(150,r(0,0,340,150,gris)+bande(XG,48,34,[[1789,1792.72,'#F0CB62'],[1792.72,1804.9,'#8DB9E3','Ire',12.5],[1804.9,1815.3,'#C9A3DB','Ier',12.5],[1815.3,1848.15,'#F0CB62','rois',12.5],[1848.15,1852.9,'#8DB9E3'],[1852.9,1870.67,'#C9A3DB','IInd',12.5]])+p(`M${XG(1870.67)} 48H324L336 65L324 82H${XG(1870.67)}Z`,'#8DB9E3',S)+tx(XG(1889),69,'IIIe',12.5)
    +lig(`M${XG(1850.5)} 48V36`,B,1.5)+tx(XG(1850.5),32,'IIe',12.5,B)+[[1792,0],[1804,4],[1815,10],[1848,-6],[1852,18],[1870,8]].map(([a,d],i)=>lig(`M${XG(a+.5)} 82L${XG(a)+d} ${i%2?108:94}`,N,1)+tx(XG(a)+d,i%2?119:105,a,11)).join('')+tx(170,142,'Napoléon Ier : Ier Empire. Napoléon III, son neveu : IInd Empire.',10.3),
    'Frise à l’échelle des régimes de 1789 à 1905')+cles([['#8DB9E3','République'],['#C9A3DB','Empire'],['#F0CB62','Monarchie']]);

  const f=(id,titre,avant,svg,legende,note)=>({id:'histoire-4e-'+id,titre,avant,svg,...(legende&&{legende}),...(note&&{note})});
  return {
    negoce:[f('negoce-routes','Les grandes routes du commerce','Un commerce devenu mondial',negoce,['D’Asie : épices, thé, soie, indiennes, porcelaine','D’Amérique : sucre, café, cacao, tabac, coton, indigo','D’Europe : produits manufacturés, armes, alcool, tissus'],'En orange : les grandes puissances maritimes. Trajets simplifiés, frontières actuelles.'),
      f('bourgeoisie','La bourgeoisie fait partie du tiers état','La bourgeoisie marchande',ordres),
      f('sept-ans','1763 : ce que la France perd et garde','Une rivalité entre puissances',guerre7,['Canada (Nouvelle-France)','La plus grande partie des possessions en Inde','Saint-Domingue','Guadeloupe et Martinique'])],
    traites:[f('triangulaire','Le commerce triangulaire','Le commerce triangulaire',triangle,['Europe vers Afrique : tissus, armes, alcool, objets en métal, cauris','Afrique vers Amérique : des captifs, pendant environ deux mois','Amérique vers Europe : sucre, café, coton, tabac']),
      f('passage','Le passage du milieu, une traversée mortelle','L\'esclavage dans les plantations',passage,null,'Cercles vides : les morts. En pointillé, la différence entre 10 et 15.'),
      f('abolitions','Une abolition en deux fois','Vers les abolitions',abolitions,['1685 : Code noir','1791 : révolte de Saint-Domingue','1794 : première abolition','1802 : Bonaparte rétablit l’esclavage','1804 : indépendance d’Haïti','1848 : abolition définitive'])],
    lumieres:[f('pouvoirs','La séparation des pouvoirs','Les grands philosophes et leurs idées',pouvoirs),f('circulation','Comment les idées circulent','La circulation des idées',idees),
      f('despotes','Trois souverains « éclairés »','Le despotisme éclairé',despotes,['Frédéric II accueille Voltaire','Catherine II correspond avec Voltaire et invite Diderot','Joseph II accorde la tolérance religieuse (1781)'],'Flèches : les philosophes invités. Frontières actuelles. Ces souverains gardent un pouvoir absolu.')],
    revolution:[f('tiers-etat','Une société inégale','Les causes de la Révolution',tiers),f('constitution-1791','La monarchie constitutionnelle de 1791','La monarchie constitutionnelle',const91),
      f('frise-revolution','De la monarchie à la République','La Première République',friseR,['5 mai 1789 : États généraux','14 juillet 1789 : prise de la Bastille','1791 : Constitution','21-22 septembre 1792 : République','21 janvier 1793 : exécution de Louis XVI','1793-1794 : Terreur (en rouge)','1799 : coup d’État de Bonaparte'])],
    empire:[f('frise-empire','Du Consulat à la Restauration','Bonaparte prend le pouvoir',friseE,['1799 : coup d’État du 18 brumaire','1802 : Consul à vie','2 décembre 1804 : sacre','1805 : Austerlitz','1812 : campagne de Russie','1814 : abdication','1815 : Cent-Jours, puis Waterloo']),
      f('bilan','Napoléon et la Révolution : le bilan','Un pouvoir autoritaire',bilan),f('batailles','Victoires et défaites de Napoléon','L\'Europe napoléonienne',batailles,['Trafalgar (1805), sur mer','Austerlitz (1805)','Iéna (1806)','Wagram (1809)','Campagne de Russie (1812)','Leipzig (1813)','Waterloo (1815)'],'Frontières actuelles.')],
    industrie:[f('diffusion','L’industrialisation part du Royaume-Uni','Qu\'est-ce que l\'industrialisation ?',diffusion,['Départ : le Royaume-Uni, à la fin du XVIIIe siècle'],'Frontières actuelles.'),
      f('innovations','De la vapeur à l’électricité','Les innovations techniques',vapeur,null,'Schéma simplifié de la machine à vapeur.'),f('ville','La ville industrielle','Des sociétés transformées',villeInd,['Exode rural : des paysans partent pour la ville','Usines','Logements ouvriers surpeuplés','Logements de la bourgeoisie'])],
    colonies:[f('empires','Les deux plus grands empires vers 1914','Une nouvelle expansion coloniale',empires,['Canada','Inde','Égypte','Afrique australe','Australie','Afrique du Nord','Afrique de l’Ouest','Madagascar','Indochine'],'Carte simplifiée, avec les frontières actuelles.'),
      f('societe','Une société inégalitaire','Les sociétés coloniales',societe),f('economie','Une économie tournée vers la métropole','À retenir pour le contrôle',ecoCol)],
    voter:[f('regimes','Quatre régimes de 1815 à 1870','Des régimes qui se succèdent',friseV,['1830 : Trois Glorieuses','Février 1848 : révolution','Décembre 1848 : Louis-Napoléon Bonaparte est élu président','2 décembre 1851 : coup d’État','4 septembre 1870 : République']),
      f('electeurs','Combien d’électeurs ?','1848 : le suffrage universel masculin',electeurs),f('second-empire','Un vote sous contrôle','Le Second Empire',plebi)],
    republique3:[f('1871','Une République née dans la défaite','Une République fragile à ses débuts',alsace,['Paris : République (4 septembre 1870), Commune (mars-mai 1871)','Territoires cédés à l’Allemagne en 1871 (en gris)'],'Contour actuel de la France. Limites approximatives.'),
      f('institutions','Les institutions de 1875','Enraciner la République',inst75),f('enracinement','Une République qui s’enracine','L\'école de Jules Ferry',enracine,['1870 : République proclamée','1875 : lois constitutionnelles','1879-1880 : Marseillaise et 14 juillet','1881-1882 : presse, réunion, école','1884 : liberté syndicale','1894-1906 : affaire Dreyfus','1901 : liberté d’association','1905 : séparation des Églises et de l’État'])],
    femmes:[f('code-civil','Mineure devant la loi','Des femmes sans droits politiques',mineure),f('milieux','Des conditions, pas une seule','Des conditions différentes selon les milieux',milieux),
      f('vote','Le droit de vote : un long retard en France','Les combats féministes',voteF,null,'Partie colorée : le droit de vote existe. La partie en biais montre les deux étapes britanniques.')],
    reperes:[f('siecles','Situer une date dans son siècle','Les repères à connaître par cœur',siecles,['1751 : début de l’Encyclopédie','1776 : indépendance des États-Unis','1789 : Révolution française','1804 : Code civil, sacre','1815 : Waterloo','1848 : IIe République','1870 : IIIe République','1905 : séparation des Églises et de l’État']),
      f('document','Analyser un document','Méthodes attendues en 4e',docu,['Nature, auteur, date, contexte','Les informations utiles','Avec ses connaissances','Point de vue de l’auteur, propagande ?']),f('republiques-empires','Républiques et Empires : ne pas confondre','Pièges fréquents',regimes)]
  };
})();
