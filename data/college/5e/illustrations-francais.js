// Illustrations des cours de français 5e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['francais-5e']=(function(){
  const {svg,r,p,num,S,fleche,emoji,cases,etapes}=ILLU;

  // ── Outils du fichier ──
  // Largeur approchée d'un texte (centièmes de corps)
  const LG={};[[26,'i.,:!’'],[28,'j '],[30,'I'],[34,'l'],[38,'fJ'],[40,'t'],[42,'r'],[44,'-'],[46,'?'],[48,'cz'],[50,'s'],[52,'«»'],[54,'evy'],[56,'akxF'],[58,'ouL'],[60,'bdhnpqE'],[62,'gZ'],[64,'STY'],[66,'P'],[68,'CKX'],[70,'BR'],[72,'V'],[74,'GU'],[76,'AN'],[78,'DH…'],[80,'OQ'],[86,'w'],[88,'mMœ'],[112,'W']].forEach(([w,l])=>[...l].forEach(c=>LG[c]=w));
  const larg=(s,fs)=>[...s.replace(/<[^>]*>/g,'')].reduce((n,c)=>n+(LG[c]||LG[c.normalize('NFD')[0]]||56),0)*fs/100;
  const N='#2B2B3A',R='#B3261E',V='#2F6239',B='#1F4F7A',O='#7A5A08',M='#5B3E8C',G='#4A4658';
  const T=(x,y,s,fs=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${fs}" font-weight="800" fill="${c}">${s}</text>`;
  const TT=(x,y,l,fs=11,c=N,a)=>l.map((s,i)=>T(x,y+i*(fs+2.5),s,fs,c,a)).join('');
  const h=s=>`<tspan fill="${R}" text-decoration="underline">${s}</tspan>`;
  // Couleurs : [fond, bord]
  const C={verbe:['#F9CFC8',R],nom:['#CFE0F7',B],adj:['#CDEBC9',V],circ:['#FFE7A3',O],cod:['#E2D0F5',M],rien:['#fff','#C9C5D6'],nu:['none',G]};
  // Phrase en étiquettes : [[texte, couleur, mot dessous]]
  const ligne=(y,l,{fs=13,gap=5,pad=6,ht=25,cx=170}={})=>{
    const ws=l.map(([a,,e])=>Math.max(larg(a,fs)+2*pad,e?larg(e,10.5)+2:0));
    let X=cx-(ws.reduce((a,b)=>a+b,0)+gap*(l.length-1))/2;const b=[];let s='';
    l.forEach(([a,c='rien',e],i)=>{const w=ws[i],m=+(X+w/2).toFixed(1),[f,st]=C[c];
      s+=(c==='nu'?'':r(X.toFixed(1),y,w.toFixed(1),ht,f,`rx="5" stroke="${st}" stroke-width="1.5"`))+T(m,y+ht/2+fs*.35,a,fs)+(e?T(m,y+ht+13,e,10.5,c==='rien'?G:st):'');
      b.push({x:m,g:+X.toFixed(1),d:+(X+w).toFixed(1)});X+=w+gap;});
    return {s,b};};
  const arc=(x1,x2,y,ha=12,c=R)=>fleche(x1,y,x2,y,c,x2>x1?-ha:ha,2.2);
  const fond=(ht,c='#F6F4FC')=>r(0,0,340,ht,c);
  const im=(ht,c,alt)=>svg(ht,fond(ht)+c,alt);
  const carte=(x,y,w,ht,f='#fff',c='#D5D0E4')=>r(x,y,w,ht,f,`rx="8" stroke="${c}" stroke-width="1.5"`);
  const coul=(x,y,w,ht,c)=>carte(x,y,w,ht,C[c][0],C[c][1]);
  const trait=(d,c='#4A4036',e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const gens=(x,y,c,k=1)=>rond(x,y-28*k,5.5*k,c)+p(`M${x-8*k} ${y}V${y-13*k}Q${x-8*k} ${y-20*k} ${x} ${y-20*k}Q${x+8*k} ${y-20*k} ${x+8*k} ${y-13*k}V${y}Z`,c);
  const puce=(x,y,s,c=G)=>r(x-larg(s,11)/2-6,y-12,larg(s,11)+12,17,c,'rx="8"')+T(x,y+1,s,11,'#fff');

  // ═══ 1. Héros ═══
  const figures=etapes([
    ['Antiquité','🏛️','Le héros épique : Achille, Ulysse, Gilgamesh. Exploits, force, ruse, avec l’aide ou la colère des dieux.',O],
    ['Moyen Âge','🏰','Le chevalier : Yvain, Lancelot, Perceval. Il part en quête et respecte l’idéal chevaleresque.',B],
    ['Roman moderne','📖','Le personnage humain : il doute, se trompe et grandit au fil des épreuves.',V],
    ['Aujourd’hui','🦸','Le super-héros : pouvoirs, mission, ennemi, double identité, comme dans une épopée moderne.',R]]);
  const actantiel=im(206,
    coul(106,70,128,58,'nom')+T(170,92,'le chevalier',14)+T(170,112,'héros (sujet)',11.5,B)
    +coul(106,4,128,40,'circ')+T(170,21,'le Graal',14)+T(170,37,'quête (objet)',11.5,O)+fleche(170,68,170,47,O,0,3)+T(182,62,'cherche',11,O,'start')
    +coul(4,150,140,52,'adj')+T(74,169,'Merlin, une fée…',12.5)+T(74,189,'adjuvants',12,V)+fleche(92,148,122,130,V,0,3)+T(78,138,'aident',11.5,V)
    +coul(196,150,140,52,'verbe')+T(266,169,'géants, dragons…',12.5)+T(266,189,'opposants',12,R)+fleche(248,148,218,130,R,0,3)+T(264,138,'gênent',11.5,R),
    'Au centre le chevalier, héros ; en haut le Graal, objet de la quête ; en bas les adjuvants qui aident et les opposants qui gênent');

  // ═══ 2. Poésie ═══
  const vers=(()=>{const li=(y,l,i0)=>{const tot=l.reduce((a,b)=>a+larg(b,14),0),e=(300-5*4-tot)/6;let x=20;return l.map((a,i)=>{const w=larg(a,14)+e,m=(x+w/2).toFixed(1),s=r(x.toFixed(1),y,w.toFixed(1),30,i0?C.circ[0]:C.nom[0],`rx="4" stroke="${i0?O:B}" stroke-width="1.2"`)+T(m,y+20,a,14)+T(m,y+45,i0+i+1,11.5,i0?O:B);x+=w+4;return s;}).join('');};
    const g=s=>`<tspan fill="${R}" text-decoration="line-through">${s}</tspan>`;
    return im(194,T(170,20,'Heureux qui, comme Ulysse, a fait un beau voyage',12.5)+T(170,36,'(Joachim du Bellay)',11,G)
      +li(46,['Heu','reux','qui','com',`m${g('e')} U`,`lyss${g('e')}`],0)+li(100,['a','fait','un','beau','voy',`ag${g('e')}`],6)
      +T(170,166,'6 + 6 = 12 syllabes : un alexandrin',13.5)+T(170,184,'« e » muet barré : il ne compte pas',12,R),
      'Le vers de du Bellay découpé en douze syllabes ; trois e muets ne comptent pas');})();
  const images=(()=>{const mer=(x,y,w)=>r(x,y,w,26,'#3F8FD0',S)+trait(`M${x+5} ${y+10}q6 -6 12 0t12 0t12 0M${x+14} ${y+19}q6 -6 12 0t12 0`,'#DDEFFA',1.8);
    const mir=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="15" ry="19" fill="#DDEFFA" stroke="#8A5E3A" stroke-width="4"/>`+trait(`M${x-5} ${y+5}l10 -12`,'#fff',3)+r(x-3,y+21,6,11,'#8A5E3A');
    return im(246,[['Comparaison : avec un outil','nom',4],['Métaphore : sans outil','cod',84],['Personnification : des traits humains','adj',164]].map(([s,c,y])=>carte(4,y,332,76)+T(14,y+17,s,12,C[c][1],'start')).join('')
      +mer(20,30,52)+T(170,42,'La mer est',13)+puce(170,58,'comme',B)+T(170,75,'un miroir',13)+mir(296,40)
      +mer(20,112,52)+T(170,125,'La mer est',13)+T(170,143,'un miroir',13)+mir(296,120)
      +emoji(46,222,'🚂',34)+T(170,212,'Le train chante',13)+T(296,212,'🎵',24),
      'La mer comparée à un miroir avec le mot comme, puis sans outil dans la métaphore ; le train qui chante est une personnification');})();
  const rimes=im(172,[['plates','A A B B',[[0,1],[2,3]]],['croisées','A B A B',[[0,2],[1,3]]],['embrassées','A B B A',[[0,3],[1,2]]]].map(([a,m,l],i)=>{const x=4+i*112,q=m.split(' ');return carte(x,4,108,164)+T(x+54,23,a,13)+q.map((k,j)=>{const y=48+j*28;return trait(`M${x+8} ${y}H${x+[52,46,55,49][j]}`,'#A9A2BD',3)+rond(x+70,y,9,k==='A'?B:O)+T(x+70,y+4,k,12,'#fff');}).join('')
      +l.map(([u,v])=>{const d=v-u>2?24:12+(u%2)*7;return `<path d="M${x+80} ${48+u*28}C${x+80+d} ${48+u*28} ${x+80+d} ${48+v*28} ${x+80} ${48+v*28}" fill="none" stroke="${q[u]==='A'?B:O}" stroke-width="2.2"/>`;}).join('')+T(x+54,160,m.replace(/ /g,''),12.5,G);}).join(''),
    'Rimes plates AABB, croisées ABAB, embrassées ABBA');

  // ═══ 3. Théâtre ═══
  const scene=(()=>{const bulle=(x,y,w,ht,l,qx,qy,c='#4A4036',da='')=>r(x,y,w,ht,'#fff',`rx="9" stroke="${c}" stroke-width="1.8" ${da}`)+p(`M${qx-6} ${y+ht-1}L${qx} ${qy}L${qx+6} ${y+ht-1}Z`,'#fff')+trait(`M${qx-6} ${y+ht}L${qx} ${qy}L${qx+6} ${y+ht}`,c,1.8)+TT(x+w/2,y+16,l,11.5);
    return im(232,r(0,0,340,160,'#FBEFD9')+p('M0 0H340V14Q320 26 300 14Q280 26 260 14Q240 26 220 14Q200 26 180 14Q160 26 140 14Q120 26 100 14Q80 26 60 14Q40 26 20 14Q10 20 0 14Z','#A32B3A')+p('M0 14H18Q26 90 12 160H0ZM340 14H322Q314 90 328 160H340Z','#A32B3A')+r(0,150,340,14,'#8A5E3A')
      +gens(90,150,V,1.5)+gens(250,150,B,1.5)+T(54,146,'valet',11,V)+T(290,146,'maître',11,B)
      +bulle(196,40,108,36,['Où est mon','argent ?'],250,96)+bulle(38,34,108,36,['Il ne se doute','de rien !'],90,94,R,'stroke-dasharray="5 3"')
      +num(1,302,38)+num(2,40,32)+T(170,122,'(il se cache)',11.5,G)+num(3,170,100)
      +r(0,164,340,68,'#E3E0EC')+[30,86,142,198,254,310].map(x=>gens(x,232,'#6A6480',1.15)).join('')+fleche(114,72,122,186,R,-7,2.2,'stroke-dasharray="5 3"')+T(234,184,'les spectateurs entendent tout',11.5,G),
      'Scène de théâtre : le maître dit une réplique, le valet parle en aparté au public, une didascalie indique un geste');})();
  const renverse=(()=>{const pan=(x,t,a,b,c1,c2,s,c)=>carte(x,4,162,176)+T(x+81,23,t,13,c)+r(x+92,92,60,48,'#DAD5EA',S)+r(x+12,120,80,20,'#EEEAF7',S)+gens(x+122,90,c1,1.25)+gens(x+50,118,c2,1.25)+T(x+122,43,a,12,c1)+T(x+50,71,b,12,c2)+fleche(x+104,68,x+68,84,c,0,2.8)+TT(x+81,157,s,11.5);
    return im(206,pan(4,'l’ordre établi','le maître','le valet',B,V,['le maître commande,','le valet obéit'],G)+pan(174,'le monde à l’envers','le valet','le maître',V,B,['le valet rusé commande,','le maître est trompé'],R)
      +T(170,198,'Ce renversement vient du carnaval.',12.5,M),
      'À gauche le maître commande au valet ; à droite, dans la comédie, le valet est en haut et commande au maître');})();

  // ═══ 4. Plaire et instruire ═══
  const schema=im(214,
    trait('M8 150H62L92 104L116 120L140 74L164 92L190 52L246 120L268 150H332',M,4)+[[36,150,1],[78,126,2],[150,82,3],[228,98,4],[304,150,5]].map(([x,y,n])=>num(n,x,y)).join('')
    +T(36,176,'avant',12,G)+T(304,176,'après',12,G)+T(150,24,'tension du récit',12,M)+fleche(24,128,24,30,M,0,2)+trait('M8 186H332','#C9C5D6',1.5)+T(170,204,'« Il était une fois… » ouvre la situation initiale.',12),
    'Ligne du récit : plate au début, elle monte avec les péripéties, redescend avec la résolution et redevient plate');
  const animaux=cases([['🦁','le lion','le roi, le puissant','#FFF0C9'],['🦊','le renard','le rusé, le flatteur','#FBE0D0'],['🐺','le loup','le cruel','#E6E4EE'],['🐑','l’agneau','l’innocent','#E4F1E2']],2);

  // ═══ 5. Phrase ═══
  const propositions=(()=>{const pr=(y,n,c,mot,av,vb,ap,x=14)=>{const W=s=>larg(s,13);const a=x+8,m=mot?W(mot)+14:0,v0=a+m+W(av)+4,v=W(vb)+10;
      return carte(x,y,326-x,34,C[c][0],C[c][1])+(mot?r(a-3,y+6,W(mot)+8,22,'#fff',`rx="5" stroke="${G}" stroke-width="1.5"`)+T(a+W(mot)/2+1,y+22,mot,13):'')+T(a+m+W(av)/2,y+22,av,13)+r(v0.toFixed(1),y+6,v.toFixed(1),22,C.verbe[0],`rx="5" stroke="${R}" stroke-width="2"`)+T((v0+v/2).toFixed(1),y+22,vb,13)+(ap?T((v0+v+4).toFixed(1),y+22,ap,13,N,'start'):'')+T(318,y+22,n,12,C[c][1],'end');};
    return im(198,pr(8,'1','nom','','Le renard','s’approcha','')+pr(62,'2','nom','et','il','flatta','le corbeau')+pr(116,'3','cod','qui','','ouvrit','son bec.',44)
      +fleche(300,44,300,60,B,0,2.2)+T(290,56,'coordonnée par « et »',11,B,'end')+fleche(150,114,150,98,M,0,2.2)+T(162,110,'dépend de la proposition 2',11,M,'start')
      +T(170,172,'3 verbes conjugués = 3 propositions',14,R)+T(170,190,'c’est une phrase complexe',12,G),
      'La phrase du renard et du corbeau découpée en trois propositions, une par verbe conjugué');})();
  const liaisons=(()=>{const f=(y,t,c,m,l,d)=>{const A=ligne(y+26,l,{fs:12.5,gap:4,pad:5,ht:26});return carte(4,y,332,64)+T(14,y+18,t,12.5,C[c][1],'start')+T(326,y+18,d,11,G,'end')+A.s;};
    return im(208,f(4,'Juxtaposition','circ','',[['Il pleuvait'],[' , ','circ'],['nous sommes restés.']],'un signe de ponctuation')
      +f(72,'Coordination','nom','',[['Il pleuvait,'],['donc','nom'],['nous sommes restés.']],'mais, ou, et, donc, or, ni, car')
      +f(140,'Subordination','cod','',[['Nous sommes restés'],['parce qu’','cod'],['il pleuvait.']],'une proposition dépend de l’autre'),
      'Trois façons de relier deux propositions : une virgule, le mot donc, les mots parce que');})();

  // ═══ 6. Classes ═══
  const groupe=(()=>{const A=ligne(20,[['le','rien','déterminant'],['chevalier','nom','nom noyau']],{fs:15,ht:28});
    const f=(y,c,av,ap,n)=>{const l=[['le','rien'],...(av?[[av,c]]:[]),['chevalier','nom'],...(ap?[[ap,c]]:[])];const D=ligne(y+4,l,{fs:12.5,ht:24,gap:4,pad:5});return carte(4,y-2,332,52)+D.s+T(170,y+43,n,11,C[c][1]);};
    return im(250,T(14,14,'GN minimal',12,G,'start')+A.s+T(14,78,'GN étendu : on ajoute une expansion',12,G,'start')+f(88,'adj','jeune','','adjectif épithète')+f(142,'circ','','au lion','complément du nom')+f(196,'cod','','qui combattit le dragon','proposition subordonnée relative'),
      'Le groupe nominal le chevalier, puis agrandi par un adjectif, un complément du nom ou une proposition relative');})();
  const leLeur=(()=>{const f=(x,y,l,j,c,t)=>{const A=ligne(y,l,{fs:14,ht:27,gap:5,cx:x});return A.s+arc(A.b[j].x,A.b[j+1].x,y-2,8,C[c][1])+T(x,y+44,t,11,C[c][1]);};
    return im(218,carte(4,4,162,210)+carte(174,4,162,210)+T(85,24,'devant un nom',12.5,B)+T(85,40,'déterminant',13,B)+T(255,24,'devant un verbe',12.5,R)+T(255,40,'pronom',13,R)
      +f(85,68,[['le','circ'],['livre','nom']],0,'nom','nom')+f(85,146,[['leurs','circ'],['amis','nom']],0,'nom','il s’accorde : -s')
      +f(255,68,[['je','nu'],['le','circ'],['lis','verbe']],1,'verbe','le = le livre')+f(255,146,[['je','nu'],['leur','circ'],['parle','verbe']],1,'verbe','jamais de -s')+T(85,206,'un mot, deux classes',11,G)+T(255,206,'regarde le mot qui suit',11,G),
      'Le et leurs devant un nom sont des déterminants ; le et leur devant un verbe sont des pronoms');})();

  // ═══ 7. Fonctions ═══
  const analyse=(()=>{const A=ligne(70,[['Hier soir,','circ'],['Scapin','nom'],['a joué','verbe'],['un tour','cod'],['à Géronte.','adj']],{fs:13,gap:4,pad:5,ht:27}),b=A.b;
    return im(210,A.s+arc(b[2].x-4,b[1].x,67,11,B)+T((b[1].x+b[2].x)/2-4,38,'qui est-ce qui ?',11,B)+arc(b[2].x+6,b[3].x,67,10,M)+T(b[3].x-6,52,'quoi ?',11.5,M)+fleche(b[2].x,123,b[4].x,123,V,9,2.2)+T((b[2].x+b[4].x)/2,147,'à qui ?',11.5,V)
      +['CC de temps','sujet','verbe','COD','COI'].map((s,i)=>T(b[i].x+(i===0?4:0),[118,118,118,118,118][i],s,11.5,[O,B,R,M,V][i])).join('')
      +r(b[0].g,158,332-2*(b[0].g-4),24,C.circ[0],`rx="5" stroke="${O}" stroke-width="1.5" stroke-dasharray="5 3"`)+T(170,174,'« Hier soir » : supprimable et déplaçable',12)+T(170,201,'On part toujours du verbe conjugué.',13,R),
      'La phrase Hier soir Scapin a joué un tour à Géronte : des flèches partent du verbe vers le sujet, le COD et le COI');})();
  const attribut=(()=>{const A=ligne(112,[['Il','nom','sujet'],['regarde','verbe'],['un chevalier.','cod','COD']],{fs:11.5,gap:3,pad:3.5,cx:85}),D=ligne(112,[['Il','nom','sujet'],['est','verbe'],['un chevalier.','adj','attribut']],{fs:11.5,gap:3,pad:3.5,cx:255});
    return im(192,carte(4,4,162,184)+carte(174,4,162,184)+T(85,24,'deux personnes',12.5,M)+T(255,24,'une seule personne',12.5,V)+gens(42,96,B,1.6)+gens(128,96,M,1.6)+r(136,62,4,34,'#8A84A3',S)+trait('M54 54H112',G,2,'stroke-dasharray="4 4"')+p('M116 54l-9 -5v10Z',G)
      +gens(255,96,B,1.6)+r(265,62,4,34,'#8A84A3',S)+A.s+D.s+T(85,178,'Il ≠ le chevalier',13,M)+T(255,178,'Il = le chevalier',13,V),
      'Il regarde un chevalier : deux personnes, chevalier est COD. Il est un chevalier : une seule personne, chevalier est attribut du sujet');})();

  // ═══ 8. Conjugaison ═══
  const conditionnel=(()=>{const bl=(x,y,w,s,c,n)=>r(x,y,w,34,C[c][0],`rx="5" stroke="${C[c][1]}" stroke-width="2"`)+T(x+w/2,y+23,s,17)+(n?T(x+w/2,y-6,n,11,C[c][1]):'');
    return im(214,T(8,46,'futur',12.5,G,'start')+T(8,62,'certain',10.5,G,'start')+bl(104,30,94,'chanter','nom','radical + r')+bl(200,30,60,'ai','circ')+T(8,104,'imparfait',12.5,G,'start')+bl(104,88,76,'chant','rien')+bl(200,88,60,'ais','verbe','terminaison')
      +fleche(94,48,94,160,B,18,2.4)+fleche(266,106,266,160,R,-14,2.4)+T(8,162,'conditionnel',12.5,N,'start')+T(8,178,'« si… »',10.5,G,'start')+bl(104,146,94,'chanter','nom')+bl(200,146,60,'ais','verbe')
      +T(170,204,'je chanterai / je chanterais',13.5,R),
      'Le conditionnel prend le radical du futur et la terminaison de l’imparfait : chanter plus ais');})();
  const recit=(()=>im(196,r(8,74,324,40,C.nom[0],`rx="6" stroke="${B}" stroke-width="1.5"`)+T(104,91,'Le ciel était sombre ;',12)+T(104,107,'le vent soufflait.',12)
      +p('M236 62L248 92L236 126L224 92Z',R,S)+T(236,36,'Soudain, le dragon surgit.',12,R)+T(236,52,'passé simple : premier plan',11,R)+rond(40,148,7,O,S)+fleche(8,148,332,148,G,0,2.2)+rond(40,148,7,O,S)+trait('M236 126V148',R,2)+rond(236,148,7,R,S)
      +T(104,66,'imparfait : arrière-plan',11,B)+T(8,172,'Il avait perdu son épée la veille.',12,O,'start')+T(8,188,'plus-que-parfait : encore avant',11,O,'start')+T(318,166,'temps',11,G),
      'Ligne du temps : une longue bande à l’imparfait pour le décor, un éclair au passé simple pour l’action, un point plus tôt au plus-que-parfait'))();

  // ═══ 9. Accords ═══
  const sujetLoin=(()=>{const f=(y,l,i,j,t,o)=>{const A=ligne(y+38,l,{fs:12,gap:3,pad:5,ht:25,...o});return carte(4,y,332,78)+T(14,y+16,t,11.5,G,'start')+arc(A.b[i].x,A.b[j].x,y+36,9,B)+A.s;};
    return im(246,f(4,[['Les élèves','nom'],['de la classe de 5e B','rien'],['partent','verbe'],['demain.','nu']],0,2,'sujet éloigné')
      +f(84,[['Au loin','nu'],['brillaient','verbe'],['les lumières.','nom']],2,1,'sujet inversé')+f(164,[['C’est','nu'],['moi','nom'],['qui','rien'],['suis','verbe'],['parti.','nu']],1,3,'avec « qui » : l’antécédent commande'),
      'Trois phrases avec une flèche du sujet vers le verbe : sujet éloigné, sujet inversé, sujet qui');})();
  const participe=(()=>{const q=(y,s,c,a,l)=>carte(4,y,126,52,'#FFF6DC','#4A4036')+TT(67,y+(s.length>1?23:30),s,12)+fleche(130,y+26,160,y+26,G,0,2.5)+coul(162,y,174,52,c)+T(249,y+20,a,12,c==='rien'?G:C[c][1])+T(249,y+40,l,12);
    return im(266,T(170,17,'Quel auxiliaire ?',13)+q(26,['aucun'],'nom','accord avec le nom',`des portes fermé${h('es')}`)+q(84,['être'],'adj','accord avec le sujet',`Elle est parti${h('e')}.`)
      +q(142,['avoir,','COD avant'],'cod','accord avec le COD',`La lettre que Scapin a écrit${h('e')}`)+q(200,['avoir, COD après','ou pas de COD'],'rien','pas d’accord','Elle a mangé les pommes.'),
      'Tableau de décision : sans auxiliaire, avec être, avec avoir et COD placé avant, avec avoir et COD placé après');})();

  // ═══ 10. Lexique ═══
  const famille=(()=>{const o=[170,110],l=[[62,34,'enterrer'],[170,22,'terrain'],[278,34,'terrestre'],[62,178,'atterrir'],[278,178,'territoire']],m={enterrer:['en','terr','er'],terrain:['','terr','ain'],terrestre:['','terr','estre'],atterrir:['at','terr','ir'],territoire:['','terr','itoire']};
    return im(212,l.map(([x,y])=>trait(`M${o[0]} ${o[1]}L${x} ${y}`,'#8A84A3',3)).join('')+rond(...o,40,C.nom[0],`stroke="${B}" stroke-width="2.5"`)+T(170,108,'terre',19)+T(170,126,'radical : terr',11,B)
      +l.map(([x,y,k])=>{const [a,b,c]=m[k];return r(x-46,y-16,92,30,'#fff',`rx="8" stroke="${G}" stroke-width="1.5"`)+`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="14.5" font-weight="800">`+(a?`<tspan fill="${O}">${a}</tspan>`:'')+`<tspan fill="${B}" text-decoration="underline">${b}</tspan><tspan fill="${V}">${c}</tspan></text>`;}).join('')
      +T(50,104,'avant :',11.5,O)+T(50,119,'préfixe',12.5,O)+T(290,104,'après :',11.5,V)+T(290,119,'suffixe',12.5,V)+T(170,203,'même radical',11.5,B),
      'La famille du mot terre : enterrer, terrain, terrestre, atterrir, territoire, avec le radical terr souligné');})();
  const registres=im(232,[[4,154,'familier','verbe','avec des proches, à l’oral',['« J’ai pas capté,','c’est trop chelou. »']],[40,80,'courant','circ','à l’école, tous les jours',['« Je n’ai pas compris,','c’est bizarre. »']],[76,6,'soutenu','adj','textes littéraires, discours',['« Je n’ai point saisi,','cela me paraît fort étrange. »']]].map(([x,y,t,c,d,l])=>coul(x,y,336-x-(76-x)*.5,70,c)+T(x+12,y+18,t,13.5,C[c][1],'start')+T(x+12,y+32,d,11,G,'start')+TT(x+12,y+48,l,12,N,'start')).join('')+fleche(20,146,52,20,M,-8,3),
    'Un escalier à trois marches : la même idée en registre familier, courant, puis soutenu');
  const piece=cases([['🎭','théâtre','une pièce de théâtre','#E9E1F7'],['🪙','monnaie','une pièce de monnaie','#FFF0C9'],['🛋️','maison','une pièce de la maison','#DCEBF7']],3);

  // ═══ 11. Écrire et dire ═══
  const paroles=(()=>{const A=ligne(28,[['Il déclara','nu'],[`${h(':')} ${h('«')}`,'nu'],['J’','nom'],['ai gagné','verbe'],[`. ${h('»')}`,'nu']],{fs:14,gap:5,pad:5,ht:28}),D=ligne(128,[['Il déclara','nu'],[h('qu’'),'cod'],['il','nom'],['avait gagné','verbe'],['.','nu']],{fs:14,gap:5,pad:5,ht:28}),a=A.b,b=D.b;
    return im(206,carte(4,4,332,62)+carte(4,104,332,62)+T(14,20,'discours direct',12,G,'start')+T(14,120,'discours indirect',12,G,'start')+A.s+D.s+fleche(a[1].x,60,b[1].x,125,M,0,2.2)+fleche(a[2].x,60,b[2].x,125,B,0,2.2)+fleche(a[3].x,60,b[3].x,125,R,0,2.2)
      +T(b[1].x-14,90,'les guillemets partent',10.5,M,'end')+T(b[3].x+16,90,'le temps change',10.5,R,'start')+T(170,184,'« je » devient « il », « que » relie les paroles',12)+T(170,200,'le passé composé devient plus-que-parfait',12),
      'Il déclara : J’ai gagné, devient Il déclara qu’il avait gagné ; les guillemets, le pronom et le temps changent');})();
  const plan=im(252,r(40,4,260,244,'#fff','stroke="#8A84A3" stroke-width="2"')
      +[[12,38,'nom','introduction','la question + mon avis'],[56,42,'circ','d’abord','argument 1 + exemple'],[104,42,'circ','de plus','argument 2 + exemple'],[152,42,'circ','enfin','argument 3 + exemple'],[200,40,'adj','donc','conclusion : mon opinion']].map(([y,ht,c,a,b])=>coul(50,y,240,ht,c)+T(60,y+ht/2+4,a,a==='introduction'?11:12.5,C[c][1],'start')+T(a==='introduction'?213:215,y+ht/2+4,b,11.5)).join('')
      +trait('M34 58H26V192H34',O,2)+num(1,16,125),
    'Une page organisée : introduction, trois arguments illustrés chacun par un exemple, conclusion');

  const f=(id,titre,avant,s,legende,note)=>({id:'francais-5e-'+id,titre,avant,svg:s,...(legende?{legende}:{}),...(note?{note}:{})});
  return {
    heros:[
      f('figures','Le héros change avec les époques','Le héros de l\'épopée',figures),
      f('actantiel','Qui aide, qui gêne le héros ?','Outils d\'analyse du récit',actantiel,0,'C’est le schéma actantiel d’une quête de chevalerie. Selon les récits, une fée ou un enchanteur peut aussi devenir un opposant.')],
    'poesie-voyage':[
      f('syllabes','Compter les syllabes d’un vers','La versification',vers,0,'Le « e » muet ne se prononce ni devant une voyelle, ni en fin de vers.'),
      f('rimes','Trois façons de disposer les rimes','Les sons et le rythme',rimes),
      f('images','Trois images poétiques','Les images poétiques',images)],
    theatre:[
      f('scene','Qui entend quoi ?','Le vocabulaire du théâtre',scene,['Réplique : le maître parle au valet, tout le monde entend.','Aparté : le maître n’est pas censé entendre, seuls les spectateurs entendent.','Didascalie : une indication de jeu, qui n’est pas prononcée.']),
      f('renversement','La société sens dessus dessous','Rire pour critiquer',renverse)],
    'plaire-instruire':[
      f('animaux','Des animaux qui parlent des humains','La fable',animaux),
      f('schema','Les cinq étapes du conte','Plaire : les procédés du récit',schema,['Situation initiale','Élément perturbateur','Péripéties','Résolution','Situation finale'])],
    phrase:[
      f('propositions','Compter les verbes pour compter les propositions','Phrase simple et phrase complexe',propositions),
      f('liaisons','Trois façons de relier deux propositions','La cohérence du texte',liaisons)],
    'classes-mots':[
      f('groupe','Agrandir un groupe nominal','Le groupe nominal',groupe),
      f('le-leur','« le », « leur » : déterminant ou pronom ?','Les mots invariables',leLeur)],
    fonctions:[
      f('attribut','COD ou attribut ?','L\'attribut du sujet',attribut),
      f('analyse','Les questions partent du verbe','Méthode d\'analyse',analyse)],
    conjugaison:[
      f('conditionnel','Fabriquer le conditionnel présent','Le conditionnel présent',conditionnel),
      f('recit','Les temps du récit au passé','L\'emploi des temps dans le récit',recit)],
    accords:[
      f('sujet','Retrouver le sujet qui commande','L\'accord du verbe avec son sujet',sujetLoin),
      f('participe','Accorder le participe passé','L\'accord du participe passé',participe)],
    lexique:[
      f('famille','La famille du mot « terre »','La formation des mots',famille),
      f('piece','Un mot, trois sens : la polysémie','Les relations de sens',piece),
      f('registres','La même idée, trois registres','Les registres',registres)],
    'ecrire-dire':[
      f('paroles','Du discours direct au discours indirect','Rapporter des paroles',paroles),
      f('plan','Le plan d’un texte argumentatif','Écrire un texte argumentatif',plan,['Le développement : plusieurs arguments, chacun avec son exemple.'],'Deux ou trois arguments, un paragraphe pour chacun.')]
  };
})();
