// Illustrations du cours de français 6e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['francais-6e']=(function(){
  const {svg,r,p,num,S,fleche,emoji}=ILLU;

  // ── Outils locaux : phrases annotées ──
  // Largeur des lettres (police du site, en centièmes de la taille), pour placer les mots côte à côte.
  const LG={};[[26,'i.,:!’'],[28,'j '],[30,'I'],[34,'l'],[38,'fJ'],[40,'t'],[42,'r'],[44,'-'],[46,'?'],[48,'cz'],[50,'s'],[52,'«»'],[54,'evy'],[56,'akxF'],[58,'ouL'],[60,'bdhnpqE'],[62,'gZ'],[64,'STY'],[66,'P'],[68,'CKX'],[70,'BR'],[72,'V'],[74,'GU'],[76,'AN'],[78,'DH…'],[80,'OQ'],[86,'w'],[88,'mMœ'],[112,'W']].forEach(([w,l])=>[...l].forEach(c=>LG[c]=w));
  const larg=(s,fs)=>[...s.replace(/<[^>]*>/g,'')].reduce((n,c)=>n+(LG[c]||LG[c.normalize('NFD')[0]]||56),0)*fs/100;
  const T=(x,y,s,fs=11,coul='#2B2B3A',anc='middle',o='')=>`<text x="${x}" y="${y}" text-anchor="${anc}" font-size="${fs}" font-weight="800" fill="${coul}" ${o}>${s}</text>`;
  const ROUGE='#B3261E',VERT='#2F6239';
  // Partie d’un mot mise en valeur (rouge et soulignée).
  const h=s=>`<tspan fill="${ROUGE}" text-decoration="underline">${s}</tspan>`;
  // Couleurs : [fond, bord]
  const C={verbe:['#F9CFC8','#B3261E'],nom:['#CFE0F7','#2F5E9E'],det:['#E3E0EC','#6A6480'],adj:['#CDEBC9','#3A7D44'],circ:['#FFE7A3','#A87B0A'],cod:['#E2D0F5','#6B3FA0'],inv:['#FFDDBF','#B4631A'],rien:['#fff','#C9C5D6']};
  // Rangée de mots encadrés. l : [[texte, couleur, étiquette]] ; o : {fs, gap, pad, h, x (bord gauche), cx (centre)}. Rend le SVG (s) et la position de chaque mot (b).
  const ligne=(y,l,{fs=13,gap=5,pad=6,ht=24,x,cx=170}={})=>{
    const ws=l.map(([a,,e])=>Math.max(larg(a,fs)+2*pad,e?larg(e,10)+2:0));
    let X=x??cx-(ws.reduce((a,b)=>a+b,0)+gap*(l.length-1))/2;const b=[];let s='';
    l.forEach(([a,c='rien',e],i)=>{const w=ws[i],m=+(X+w/2).toFixed(1),[f,st]=C[c];
      s+=(c==='nu'?'':r(X.toFixed(1),y,w.toFixed(1),ht,f,`rx="5" stroke="${st}" stroke-width="1.5"`))+T(m,y+ht/2+fs*.35,a,fs)+(e?T(m,y+ht+12,e,10,st==='#C9C5D6'?'#4A4658':st):'');
      b.push({x:m,g:+X.toFixed(1),d:+(X+w).toFixed(1),y,bas:y+ht});X+=w+gap;});
    return {s,b};};
  C.nu=['none','#4A4658'];
  // Flèche en arc au-dessus des mots, de x1 vers x2.
  const arc=(x1,x2,y,ha=16,coul=ROUGE,o='')=>fleche(x1,y,x2,y,coul,x2>x1?-ha:ha,2.2,o);
  const ok=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="#2F7D3A"/><path d="M${x-4} ${y}L${x-1} ${y+4}L${x+5} ${y-4}" fill="none" stroke="#fff" stroke-width="2.5"/>`;
  const non=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="#B3261E"/><path d="M${x-4} ${y-4}L${x+4} ${y+4}M${x+4} ${y-4}L${x-4} ${y+4}" stroke="#fff" stroke-width="2.5"/>`;
  const fond=(ht,c='#F6F4FC')=>r(0,0,340,ht,c);
  const carte=(x,y,w,ht,f='#fff')=>r(x,y,w,ht,f,'rx="8" stroke="#D5D0E4" stroke-width="1.5"');
  const trait=(d,c='#4A4036',e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,q,f,o='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`;
  const oval=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const grand=(x,y,k,d)=>`<g transform="translate(${x} ${y}) scale(${k})">${d}</g>`;
  const GRIS='#4A4658',OCRE='#8A6205',BLEU='#2F5E9E',VIOLET='#6B3FA0',ORANGE='#9A4F0E';
  const bloc=(x,y,w,a,c,fs=14,ht=28)=>r(x,y,w,ht,C[c][0],`rx="5" stroke="${C[c][1]}" stroke-width="1.5"`)+T(x+w/2,y+ht/2+fs*.35,a,fs);
  const G=(x,y,s,fs=12,c='#2B2B3A')=>T(x,y,s,fs,c,'start');
  // Silhouette de pictogramme, pieds en (x,y), hauteur 48.
  const sil=(x,y,c=GRIS,k=1)=>grand(x,y,k,rond(0,-41,7,c)+p('M-10 -30Q-10 -33 -6 -33H6Q10 -33 10 -30V-14H6V0H1V-13H-1V0H-6V-14H-10Z',c));
  const bulle=(x,y,w,ht,f='#fff',px=0)=>p(`M${x+8} ${y}H${x+w-8}Q${x+w} ${y} ${x+w} ${y+8}V${y+ht-8}Q${x+w} ${y+ht} ${x+w-8} ${y+ht}H${px+12}L${px} ${y+ht+10}L${px} ${y+ht}H${x+8}Q${x} ${y+ht} ${x} ${y+ht-8}V${y+8}Q${x} ${y} ${x+8} ${y}Z`,f,S);
  const vague=(y,c='#fff',x1=0,x2=340,a=3)=>{let d=`M${x1} ${y}`;for(let x=x1;x<x2;x+=20)d+=`q5 ${-a*2} 10 0t10 0`;return trait(d,c,1.5);};

  // ── 1. Classes de mots ──
  const variables=(()=>{const l=[['déterminant','Le','Les','det'],['nom','géant','géants','nom'],['adjectif','affamé','affamés','adj'],['verbe','marche','marchent','verbe'],['adverbe','lentement','lentement','rien'],['préposition','vers','vers','rien']];
    return svg(262,fond(262)+T(170,20,'« Le géant affamé marche lentement vers la grotte. »',11.8)+T(147,42,'un géant',11.5,GRIS)+T(270,42,'deux géants',11.5,GRIS)
      +l.map(([c,a,b,k],i)=>{const y=50+i*31+(i>3?18:0),v=i<4;let bb=b;if(v){let n=0;while(a[n]===b[n]&&n<a.length)n++;bb=b.slice(0,n)+h(b.slice(n));if(i===3)bb='marche'+h('nt');}
        return G(10,y+17,c,11.5,v?C[k][1]:GRIS)+bloc(100,y,94,a,k,13.5,25)+(v?fleche(198,y+12.5,222,y+12.5,ROUGE):T(210,y+18,'=',18,GRIS))+bloc(226,y,94,bb,k,13.5,25);}).join('')
      +trait('M10 183H330','#8A84A3',1.5,'stroke-dasharray="5 4"')+r(112,175,116,16,'#F6F4FC')+T(170,187,'mots invariables',11.5,GRIS),'Quand le géant passe au pluriel, le déterminant, le nom, l’adjectif et le verbe changent ; l’adverbe et la préposition ne changent pas');})();
  const pieges=(()=>{const q=(y,w,a,na,b,vb)=>{const A=ligne(y+30,a,{fs:14,gap:5,cx:86,ht:26}),B=ligne(y+30,b,{fs:14,gap:5,cx:254,ht:26});
      return carte(4,y,163,92)+carte(173,y,163,92)+A.s+B.s+fleche(A.b[0].x,y+28,A.b[1].x,y+28,C.nom[1],-7,2)+fleche(B.b[1].x,y+28,B.b[2].x,y+28,C.verbe[1],-7,2)+T(86,y+84,na,11.5,C.det[1])+T(254,y+84,vb,11.5,VIOLET);};
    return svg(218,fond(218)+T(86,17,'devant un nom',13,BLEU)+T(254,17,'devant un verbe',13,ROUGE)
      +q(24,'le',[['le','det'],['bateau','nom','nom']],'déterminant',[['je','nu'],['le','cod'],['vois','verbe','verbe']],'pronom')
      +q(122,'leur',[['leur'+h('s'),'det'],['armes','nom','nom']],'déterminant : s’accorde',[['je','nu'],['leur','cod'],['parle','verbe','verbe']],'pronom : invariable'),'Devant un nom, le et leurs sont des déterminants ; devant un verbe, le et leur sont des pronoms');})();
  const gn=(()=>{const L=ligne(130,[['le','det','déterminant'],['géant','nom','nom noyau'],['terrifiant','adj','épithète'],['de l’île','inv','compl. du nom']],{fs:14.5,ht:28,gap:6,pad:7}),b=L.b;
    return svg(180,fond(180)+r(0,0,340,92,'#DDEBF7')+r(0,74,340,18,'#5A9CC8')+vague(84)+p('M60 78Q110 46 180 54Q250 50 286 78Z','#7FA35E',S)+p('M150 56L154 30Q156 20 166 20H178Q188 20 190 30L194 56H178L172 44L166 56Z','#6A6480',S)+rond(172,12,9,'#6A6480',S)+trait('M155 28L142 44M189 28L202 44','#6A6480',7)+p('M84 72V58H92V72ZM100 69V57H107V69Z','#8A5E3A')+p('M76 60L88 44L100 60ZM93 59L104 42L115 59Z','#3A7D44')+sil(238,66,'#2B2B3A',.3)+sil(250,67,'#2B2B3A',.3)
      +fleche(b[0].x,128,b[1].x-12,128,C.det[1],-8,2.2)+fleche(b[2].x,128,b[1].x+16,128,C.adj[1],7,2.2)+fleche(b[3].x,128,b[1].x+3,128,C.inv[1],15,2.2)+L.s,'Dans le géant terrifiant de l’île, trois éléments se rattachent au nom noyau géant');})();

  // ── 2. Phrase et fonctions ──
  const propositions=(()=>{const P=(x,y,w,a,b,c='nom',fin)=>{const L=ligne(y+9,[[a,'nu'],[b,'verbe'],...(fin?[[fin,'nu']]:[])],{fs:11.8,gap:0,pad:4,ht:22,cx:x+w/2});return r(x,y,w,40,C[c][0],`rx="7" stroke="${C[c][1]}" stroke-width="2"`)+L.s;};
    const lien=(y,m,w=26)=>r(170-w/2,y+8,w,24,'#FFE7A3',`rx="11" stroke="${C.circ[1]}" stroke-width="2"`)+T(170,y+25,m,m===','?18:12.5);
    return svg(282,fond(282)+carte(4,4,332,74)+G(14,22,'Juxtaposées : un signe de ponctuation',12,BLEU)+P(10,30,143,'Le vent','souffle')+lien(30,',')+P(187,30,143,'la mer','se creuse')
      +carte(4,84,332,74)+G(14,102,'Coordonnées : mais, ou, et, donc, or, ni, car',12,BLEU)+P(30,110,112,'Il','a','nom','peur,')+lien(110,'mais',46)+P(198,110,112,'il','avance')
      +carte(4,164,332,114)+G(14,182,'Subordonnée : elle dépend de la principale',12,BLEU)+P(20,190,122,'Il','partira')+T(226,208,'proposition',11.5,GRIS)+T(226,223,'principale',11.5,GRIS)+trait('M50 231V253H84',C.circ[1],3)+r(84,234,246,38,C.cod[0],`rx="7" stroke="${C.cod[1]}" stroke-width="2"`)+r(90,241,56,24,'#FFE7A3',`rx="11" stroke="${C.circ[1]}" stroke-width="2"`)+T(118,257,'quand',12.5)+ligne(242,[['le jour','nu'],['se lèvera','verbe']],{fs:12,gap:0,pad:5,ht:22,cx:237}).s,'Trois façons de relier deux propositions : une virgule, mais, ou quand');})();
  const fonctions=(()=>{const L=ligne(138,[['Le soir,','circ','CC de temps'],['Ulysse','nom','sujet'],['aveugle','verbe','verbe'],['le Cyclope','cod','COD']],{fs:13.5,pad:6,gap:6,ht:28}),M=ligne(198,[['dans la grotte.','circ','CC de lieu']],{fs:13.5,ht:28}),b=L.b;
    return svg(244,fond(244)+r(0,0,340,92,'#3E4264')+p('M0 92V40Q40 4 170 6Q300 4 340 40V92Z','#7A7066',S)+p('M30 92V58Q60 20 170 22Q290 20 312 58V92Z','#4B443E')+p('M30 92V62Q34 42 50 36V92Z','#3E4264')+rond(39,62,1.5,'#fff')+rond(44,50,1.5,'#fff')
      +sil(112,90,'#CFE0F7',.95)+trait('M122 62L204 44','#D9A55A',4)+p('M196 92Q196 68 216 64V58H244V64Q266 68 266 92Z','#A9B97C',S)+rond(230,42,21,'#A9B97C',S)+oval(226,40,8,6,'#fff',S)+rond(224,40,3,'#2B2B3A')+trait('M218 53q8 -4 16 0','#2B2B3A',2)
      +T(b[1].x,109,'C’est… qui',11,BLEU)+fleche(b[1].x,113,b[1].x,136,BLEU,0,2)+T(b[3].x,109,'aveugle qui ?',11,VIOLET)+fleche(b[3].x,113,b[3].x,136,VIOLET,0,2)+L.s+M.s+G(14,206,'Les deux CC :',11.5,OCRE)+G(14,221,'déplaçables,',11,OCRE)+G(14,235,'supprimables',11,OCRE),'Le soir, Ulysse aveugle le Cyclope dans la grotte : sujet, verbe, COD et deux compléments circonstanciels');})();
  const heros=(()=>{const et=(x,y)=>p(`M${x} ${y-9}l2.6 5.6 6.2.7-4.6 4.1 1.3 6-5.5-3.1-5.5 3.1 1.3-6-4.6-4.1 6.2-.7Z`,'#F2C230',S);
    return svg(190,fond(190)+carte(4,4,163,182,'#F0F8EE')+carte(173,4,163,182,'#F6F0FC')
      +sil(46,82,BLEU)+fleche(66,58,100,58,VERT)+sil(122,82,BLEU)+et(122,22)+sil(214,82,BLEU)+sil(294,82,ORANGE)+et(294,22)+trait('M232 58H276',VIOLET,2.5,'stroke-dasharray="5 5"')
      +T(85,106,`Il devient ${h('un héros')}.`,13)+T(85,128,'verbe d’état',11.5,GRIS)+T(85,145,'une seule personne',11.5,GRIS)+T(85,172,'attribut du sujet',14,VERT)
      +T(254,106,`Il rencontre ${h('un héros')}.`,13)+T(254,128,'verbe d’action',11.5,GRIS)+T(254,145,'deux personnes',11.5,GRIS)+T(254,172,'COD',14,VIOLET),'Il devient un héros : une seule personne ; il rencontre un héros : deux personnes');})();

  // ── 3. Temps simples ──
  const radical=(()=>{const l=[['présent','chant','ons'],['imparfait','chant','ions'],['futur','chante','rons'],['passé simple','chant','âmes']];
    return svg(226,fond(226)+T(190,18,'radical',13,BLEU)+T(284,18,'terminaison',13,ROUGE)+T(190,34,'le sens : chanter',11,GRIS)+T(284,34,'temps, personne',11,GRIS)+l.map(([a,b,c],i)=>{const y=44+i*45;return carte(4,y,332,39)+G(12,y+24,a,12,GRIS)+G(108,y+25,'nous',13)
      +p(`M148 ${y+5}H236V${y+14}a6 6 0 0 1 0 11V${y+34}H148Z`,C.nom[0],`stroke="${BLEU}" stroke-width="1.5"`)+p(`M246 ${y+5}H324V${y+34}H246V${y+25}a6 6 0 0 0 0 -11Z`,C.verbe[0],`stroke="${ROUGE}" stroke-width="1.5"`)+T(190,y+25,b,16)+T(287,y+25,c,16);}).join(''),'Le verbe chanter avec nous à quatre temps : le radical porte le sens, la terminaison indique le temps et la personne');})();
  const passeSimple=(()=>{const l=[['en a','marcher',['march','a'],['march','âmes'],['march','èrent'],'circ','1er groupe','et aller'],['en i','finir',['fin','it'],['fin','îmes'],['fin','irent'],'adj','2e groupe et','des verbes du 3e'],['en u','vouloir',['voul','ut'],['voul','ûmes'],['voul','urent'],'nom','d’autres verbes','du 3e groupe']];
    return svg(234,fond(234)+l.map(([a,v,i,n,e,c,g1,g2],k)=>{const x=36+k*101;return r(x,6,97,222,C[c][0],`rx="8" stroke="${C[c][1]}" stroke-width="2"`)+T(x+48.5,28,a,17,C[c][1])+T(x+48.5,46,v,12.5)+[i,n,e].map(([q,z],j)=>r(x+4,58+j*42,89,32,'#fff','rx="6"')+T(x+48.5,79+j*42,q+h(z),13.5)).join('')+T(x+48.5,202,g1,11,GRIS)+T(x+48.5,217,g2,11,GRIS);}).join('')+T(18,79,'il',13)+T(18,121,'nous',12)+T(18,163,'ils',13),'Trois séries de terminaisons au passé simple : il marcha, il finit, il voulut');})();
  const valeurs=svg(214,fond(214)+r(0,0,340,112,'#4A4F78')+r(0,0,340,44,'#33375A')+rond(292,24,11,'#F4E9B8')+[[30,16],[76,28],[130,12],[196,24],[238,10]].map(([x,y])=>rond(x,y,1.4,'#fff')).join('')+r(0,82,340,30,'#3C6C93')+vague(94,'#9CC3DE')+vague(106,'#9CC3DE')
    +p('M196 90Q196 48 214 46Q230 40 244 52Q258 60 254 90Z','#4F8A45',S)+rond(217,58,4,'#fff')+rond(234,58,4,'#fff')+rond(217,58,1.8,'#2B2B3A')+rond(234,58,1.8,'#2B2B3A')+p('M210 70L214 77L219 70L224 77L229 70L234 77L239 70Z','#fff')+trait('M186 88l-10 -14M264 88l10 -14M188 76l-4 -12M262 76l4 -12','#fff',2)
    +r(14,142,300,20,C.nom[0],`rx="4" stroke="${BLEU}" stroke-width="1.5"`)+T(92,156,'La nuit tombait…',12.5,BLEU)+trait('M225 124V166',ROUGE,3)+p('M225 114l8 9-8 9-8-9Z',ROUGE)+T(150,128,'le monstre surgit',12.5,ROUGE)+fleche(8,176,332,176,GRIS)+T(314,192,'temps',11,GRIS)
    +T(92,206,'imparfait : la durée',11.5,BLEU)+T(250,206,'passé simple : l’instant',11.5,ROUGE),'La nuit tombait, bande longue à l’imparfait ; le monstre surgit, point bref au passé simple');

  // ── 4. Temps composés ──
  const attente=svg(178,fond(178)+r(28,64,154,22,'#FFE7A3',`rx="4" stroke="${C.circ[1]}" stroke-width="1.5"`)+Array.from({length:19},(_,i)=>trait(`M${28+(i+1)*7.7} 80V86`,C.circ[1],1)).join('')+T(105,78,'20 ans d’attente',12,OCRE)
    +fleche(10,96,332,96,GRIS)+rond(184,96,6,ROUGE)+rond(290,96,6,GRIS)+trait('M28 90v12','#4A4658',2)
    +T(105,24,'Pénélope avait attendu',13,OCRE)+T(105,42,'plus-que-parfait',11.5,GRIS)+fleche(105,46,105,61,OCRE,0,2)+T(246,24,'Ulysse arriva',13,ROUGE)+T(246,42,'passé simple',11.5,GRIS)+fleche(226,46,190,88,ROUGE,0,2)+T(290,120,'maintenant',11.5,GRIS)
    +r(18,130,150,38,'#FFF6DC',S+' rx="7"')+T(93,146,'action antérieure :',11.5)+T(93,161,'avant l’autre',11.5)+r(176,130,146,38,'#FDECE9',S+' rx="7"')+T(249,154,'action passée',11.5),'Sur une frise, l’attente de Pénélope, au plus-que-parfait, se place avant l’arrivée d’Ulysse');
  const composes=(()=>{const f=(y,t,l,c)=>carte(4,y,332,102)+T(170,y+20,t,13.5,c==='adj'?VERT:OCRE)+T(90,y+39,c==='adj'?'auxiliaire au présent':'auxiliaire à l’imparfait',11.5,GRIS)+T(266,y+39,'participe passé',11.5,GRIS)+l.map(([s,a,pp],i)=>{const yy=y+46+i*27;return T(36,yy+17,s,13)+bloc(62,yy,92,a,c,14,23)+T(176,yy+18,'+',17,GRIS)+bloc(200,yy,128,pp,'nom',14,23);}).join('');
    return svg(216,fond(216)+f(4,'passé composé',[['j’','ai','chanté'],['elle','est','partie']],'adj')+f(110,'plus-que-parfait',[['j’','avais','chanté'],['ils','étaient','venus']],'circ'),'Passé composé : auxiliaire au présent et participe passé ; plus-que-parfait : auxiliaire à l’imparfait et participe passé');})();
  const conditionnel=svg(246,fond(246)+T(86,18,'futur',13,BLEU)+T(254,18,'imparfait',13,ROUGE)+G(14,48,'je',14)+bloc(34,28,74,'chanter','nom',16,30)+bloc(112,28,44,'ai','rien',16,30)+G(184,48,'je',14)+bloc(204,28,64,'chant','rien',16,30)+bloc(272,28,54,'ais','verbe',16,30)
    +fleche(71,62,132,92,BLEU,0,3)+fleche(299,62,214,92,ROUGE,0,3)+r(70,94,200,58,'#FFF6DC',S+' rx="9"')+G(80,122,'je',14)+bloc(100,102,84,'chanter','nom',17,30)+bloc(186,102,64,'ais','verbe',17,30)+T(170,146,'conditionnel présent',11,GRIS)
    +carte(4,162,332,80)+T(170,180,'Pour vérifier, remplace « je » par « nous ».',12,GRIS)+T(86,203,'je chanterai',13)+T(254,203,`je chanterai${h('s')}`,13)+fleche(86,208,86,222,BLEU,0,2)+fleche(254,208,254,222,ROUGE,0,2)+T(86,236,'nous chanterons : futur',11.5,BLEU)+T(252,236,'nous chanterions : cond.',11.5,ROUGE),'Le conditionnel prend le radical du futur et la terminaison de l’imparfait : je chanterais');

  // ── 5. Orthographe ──
  const chaine=(()=>{const L=ligne(112,[['D'+h('es'),'det','déterminant'],['vague'+h('s'),'nom','nom'],['immense'+h('s'),'adj','adjectif'],['et','nu'],['sombre'+h('s'),'adj','adjectif']],{fs:15,ht:30,gap:6,pad:6}),b=L.b;
    const ch=(x1,x2,y)=>{const n=Math.round((x2-x1)/13);let s='';for(let i=0;i<n;i++)s+=oval(x1+(i+.5)*(x2-x1)/n,y,(x2-x1)/n*.66,4.5,'none',`stroke="${GRIS}" stroke-width="2"`);return s;};
    return svg(184,fond(184)+r(0,0,340,74,'#C9CEDB')+p('M0 74V48Q40 50 62 24Q76 8 98 14Q84 18 84 30Q88 50 130 50Q156 48 174 24Q190 8 212 14Q197 18 198 30Q202 50 242 50Q268 48 284 24Q300 8 322 14Q307 18 308 30Q312 46 340 48V74Z','#35566F',S)+trait('M70 27Q78 14 92 15M182 27Q190 14 206 15M292 27Q300 14 316 15','#fff',3)
      +[0,2,4].map(i=>trait(`M${b[i].x} 92V110`,GRIS,2)).join('')+trait(`M${b[1].x} 92V110`,BLEU,3)+ch(b[0].x,b[4].x,91)+rond(b[1].x,91,8,BLEU,'stroke="#fff" stroke-width="2"')+L.s+T(170,176,'vagues : nom féminin pluriel, il commande la chaîne',12,BLEU),'Des vagues immenses et sombres : le déterminant et les deux adjectifs prennent le pluriel du nom');})();
  const sujets=(()=>{const f=(y,t,l,i,j,ps,cx=170,c=8)=>{const L=ligne(y+48,l,{fs:13.5,gap:4,pad:5,ht:26,cx}),b=L.b;return carte(4,y,332,82)+G(14,y+17,t,11.5,GRIS)+L.s+fleche(b[i].x,y+46,b[j].x,y+46,BLEU,j>i?-c:c,2.5)+(ps||'');};
    return svg(258,fond(258)+f(4,'sujet séparé du verbe par un pronom',[['Les marins','nom'],['le','nu'],['regarde'+h('nt'),'verbe']],0,2)+f(88,'sujet inversé',[['Au loin','nu'],['apparaisse'+h('nt'),'verbe'],['les côtes','nom']],2,1)+f(172,'plusieurs sujets',[['Ulysse','nom'],['et','nu'],['ses compagnons','nom'],['navigue'+h('nt'),'verbe']],2,3,fleche(62,218,284,218,BLEU,-9,2.5)),'Dans chaque phrase, une flèche relie le sujet au verbe, qui prend le pluriel');})();
  const participe=(()=>{const q=(x,y,w,a)=>r(x,y,w,12+a.length*15,'#FFF6DC',S+' rx="8"')+a.map((s,i)=>T(x+w/2,y+17+i*15,s,12)).join('');
    const rep=(x,y,s)=>{const w=larg(s,11)+12;return r(x-w/2,y-12,w,17,GRIS,'rx="8"')+T(x,y+1,s,11,'#fff');};
    const res=(x,w,c,a,b)=>r(x,152,w,98,C[c][0],`rx="8" stroke="${C[c][1]}" stroke-width="2"`)+a.map((s,i)=>T(x+w/2,170+i*15,s,12,C[c][1])).join('')+b.map((s,i)=>T(x+w/2,224+i*15,s,11)).join('');
    return svg(254,fond(254)+fleche(60,32,57,149,GRIS)+fleche(232,32,232,68,GRIS)+fleche(186,112,172,149,GRIS)+fleche(276,112,284,149,GRIS)+q(40,6,260,['Quel est l’auxiliaire ?'])+rep(59,92,'être')+rep(232,54,'avoir')+q(124,70,212,['Y a-t-il un COD','placé avant le verbe ?'])+rep(180,133,'non')+rep(280,133,'oui')
      +res(4,106,'adj',['Accord avec','le sujet'],['Elles sont',`parti${h('es')}.`])+res(117,106,'det',['Pas d’accord'],['Elles ont','mangé.'])+res(230,106,'cod',['Accord avec','le COD'],['Ces pommes, je',`les ai mang${h('ées')}.`]),'Arbre de décision : avec être, accord avec le sujet ; avec avoir, accord seulement avec un COD placé avant');})();

  // ── 6. Lexique ──
  const famille=(()=>{const m=[['','terr','ain',104,18],['','terr','estre',222,18],['en','terr','er',30,66],['dé','terr','er',224,66],['sou','terr','ain',22,114],['','terr','itoire',224,114]];
    const mot=([a,b,c,x,y])=>{const wa=a?larg(a,13)+10:0,wb=larg(b,13)+10,wc=larg(c,13)+10;return (a?bloc(x,y,wa,a,'circ',13,25):'')+bloc(x+wa,y,wb,b,'nom',13,25)+bloc(x+wa+wb,y,wc,c,'adj',13,25);};
    return svg(224,fond(224)+r(0,166,340,18,'#A9825A')+trait('M170 168V104M170 104L128 44M170 104L230 46M170 134L112 84M170 134L222 84M170 150L116 128M170 150L222 130','#7A5230',5)+trait('M170 168V100','#7A5230',11)+trait('M166 170Q150 176 138 180M174 170Q190 176 202 180','#7A5230',4)+m.map(mot).join('')+r(133,148,74,27,C.nom[0],`rx="6" stroke="${BLEU}" stroke-width="2.5"`)+T(170,167,'terre',16,BLEU)
      +[['préfixe (avant)','circ',14,OCRE],['radical','nom',142,BLEU],['suffixe (après)','adj',222,VERT]].map(([a,c,x,k])=>r(x,199,13,13,C[c][0],`stroke="${C[c][1]}" stroke-width="1.5"`)+G(x+18,210,a,11.5,k)).join(''),'Un arbre de mots formés sur le radical terr : terrain, terrestre, enterrer, déterrer, souterrain, territoire');})();
  const sens=(()=>{const pan=(x,y,t,f,d)=>carte(x,y,163,100,f)+d+T(x+81,y+91,t,12);
    const coeur=(x,y,k,f)=>grand(x,y,k,p('M0 20C-30 0 -24 -20 -11 -20C-4 -20 0 -14 0 -11C0 -14 4 -20 11 -20C24 -20 30 0 0 20Z',f,S));
    return svg(268,fond(268)+T(170,17,'Polysémie : un mot, plusieurs sens',12.5,VIOLET)
      +pan(4,24,'une feuille d’arbre','#EEF6E6',p('M50 88Q48 48 88 38Q116 34 126 44Q124 76 96 88Q72 98 50 88Z','#7DB35E',S)+trait('M42 96Q76 78 120 48M72 80Q72 68 78 58M90 69Q92 58 100 50M80 75Q96 80 104 76','#3A7D44',2))
      +pan(173,24,'une feuille de papier','#F3F6FB',r(226,32,56,68,'#fff',S)+[46,56,66,76,86].map(y=>trait(`M234 ${y}H274`,'#9DB4D6',1.5)).join('')+trait('M239 34V98','#E39A94',1.5))
      +T(85,145,'sens propre',12.5,BLEU)+T(254,145,'sens figuré',12.5,ROUGE)+pan(4,152,'un cœur qui bat','#FDF1EF',coeur(85,190,1.35,'#D9483B')+trait('M14 192H48M122 192H132l5 -14 7 26 5 -12h10',ROUGE,2))+pan(173,152,'un cœur de pierre','#F0EFEC',coeur(224,190,1.35,'#9C988F')+trait('M210 180l8 6-3 9 9 6M234 176l-5 8 8 5',GRIS,2)+T(296,186,'personne',11,GRIS)+T(296,200,'insensible',11,GRIS)),'Une feuille d’arbre et une feuille de papier ; un cœur qui bat et un cœur de pierre');})();
  const grec=(()=>{const pic={terre:(x,y)=>rond(x,y,13,'#5A9CC8',S)+p(`M${x-9} ${y-5}q5 -6 9 -2t-2 7q-5 3 -7 -5ZM${x+3} ${y+2}q6 -3 6 2t-5 5Z`,'#7FA35E'),ecrire:(x,y)=>grand(x,y,1,`<g transform="rotate(45)">${r(-4,-15,8,22,'#F2C230',S)+p('M-4 7H4L0 15Z','#F3DDBD',S)}</g>`)+trait(`M${x-16} ${y+14}h9`,GRIS,2),vie:(x,y)=>trait(`M${x} ${y+14}V${y-2}`,'#3A7D44',3)+p(`M${x} ${y}Q${x-15} ${y} ${x-14} ${y-13}Q${x} ${y-13} ${x} ${y}ZM${x} ${y+3}Q${x+14} ${y+2} ${x+14} ${y-10}Q${x+1} ${y-9} ${x} ${y+3}Z`,'#7DB35E',S),etude:(x,y)=>rond(x-3,y-3,9,'#DDEFFA',S)+trait(`M${x+4} ${y+4}L${x+13} ${y+13}`,'#4A4036',4),loin:(x,y)=>trait(`M${x-14} ${y+9}H${x+14}M${x-14} ${y+4}v10M${x+14} ${y+4}v10`,GRIS,2)+rond(x-14,y-4,4,BLEU)+rond(x+14,y-4,4,BLEU),son:(x,y)=>p(`M${x-13} ${y-5}h6l8 -7v24l-8 -7h-6Z`,'#6A6480',S)+trait(`M${x+6} ${y-6}q5 6 0 12M${x+11} ${y-10}q9 10 0 20`,GRIS,2)};
    return svg(216,fond(216)+[['géo','terre','terre','graphie','écrire','ecrire','géographie'],['bio','vie','vie','logie','étude','etude','biologie'],['télé','loin','loin','phone','son','son','téléphone']].map(([a,sa,pa,b,sb,pb,m],i)=>{const y=4+i*71;return carte(4,y,332,66)+r(10,y+6,92,54,C.circ[0],`rx="6" stroke="${C.circ[1]}"`)+pic[pa](30,y+33)+T(72,y+28,a,14.5)+T(72,y+47,sa,11.5,OCRE)+T(112,y+39,'+',16,GRIS)+r(122,y+6,104,54,C.nom[0],`rx="6" stroke="${BLEU}"`)+pic[pb](143,y+33)+T(191,y+28,b,14)+T(191,y+47,sb,11.5,BLEU)+T(236,y+39,'=',16,GRIS)+T(290,y+38,m,14,ROUGE);}).join(''),'Géo et graphie donnent géographie, bio et logie donnent biologie, télé et phone donnent téléphone');})();

  // ── 7. Lire et écrire ──
  const narrateur=svg(232,fond(232)+T(54,20,'dans la réalité',11.5,GRIS)+T(224,20,'dans le livre',11.5,GRIS)+carte(4,28,100,196,'#F0EFEC')+sil(54,112,GRIS,1.3)+T(54,138,'l’auteur',14)+T(54,156,'une vraie',11.5,GRIS)+T(54,171,'personne, qui',11.5,GRIS)+T(54,186,'écrit le livre',11.5,GRIS)+fleche(100,92,122,92,ROUGE,0,3)
    +p('M124 30H328Q334 30 334 36V218Q334 224 328 224H124Z','#fff',S)+r(124,30,8,194,'#8C5A48',S)+T(233,48,'le narrateur : celui qui raconte',11.8,ROUGE)
    +r(140,56,186,78,C.nom[0],`rx="7" stroke="${BLEU}" stroke-width="1.5"`)+sil(162,124,BLEU,1.05)+T(252,76,'un personnage',12.5,BLEU)+T(252,98,`« ${h('Je')} monte à bord. »`,12.5)+T(252,120,'il vit l’histoire',11,GRIS)
    +r(140,140,186,78,C.circ[0],`rx="7" stroke="${C.circ[1]}" stroke-width="1.5"`)+sil(162,208,OCRE,1.05)+T(252,160,'une voix extérieure',12.5,OCRE)+T(252,182,`« ${h('Il')} monte à bord. »`,12.5)+T(252,204,'hors de l’histoire',11,GRIS),'L’auteur est une vraie personne ; dans le livre, le narrateur dit je ou il');
  const narratif=svg(200,fond(200)+p('M14 150H66L92 112L120 56L142 82L166 38L190 76L214 46L244 104L270 150H326V166H14Z','#E3EDFA')+trait('M14 150H66',VERT,5)+trait('M66 150L92 112',ROUGE,5)+trait('M92 112L120 56L142 82L166 38L190 76L214 46',OCRE,5)+trait('M214 46L244 104L270 150',VIOLET,5)+trait('M270 150H326',VERT,5)
    +num(1,38,134)+num(2,64,122)+num(3,166,20)+num(4,258,92)+num(5,298,134)+T(38,184,'calme',12,VERT)+T(166,112,'les aventures',12,OCRE)+T(298,184,'calme retrouvé',11,VERT)+fleche(72,180,246,180,GRIS,0,2)+T(166,196,'le fil de l’histoire',10.5,GRIS),'Courbe du récit : plate au début, elle monte à l’élément perturbateur, zigzague pendant les péripéties, redescend puis redevient plate');
  const plans=svg(214,fond(214)+r(8,8,324,160,'#9A6A3C',S)+r(18,18,304,140,'#F6D9A8')+rond(222,58,18,'#F2A03D')+p('M18 104L70 62L112 92L160 52L214 96L262 70L322 104V120H18Z','#A9A3C4')+r(18,104,304,54,'#6FA5C6')+vague(114,'#F8E3BC',170,270,2)+p('M18 158V128Q90 114 180 128T322 124V158Z','#4F6B3A')
    +p('M78 158L88 84Q66 78 62 62Q72 46 92 50Q104 34 118 50Q138 50 136 68Q128 84 104 84L110 158Z','#2F4427')+sil(178,152,'#3A2A3E',1.25)
    +num(1,206,142)+num(2,256,84)+num(3,250,46)+T(170,188,'premier plan : près de nous, en grand',11.8,VERT)+T(170,206,'arrière-plan : au loin, en petit',11.8,VIOLET),'Un paysage dans un cadre : un arbre et une personne au premier plan, la mer et les montagnes à l’arrière-plan, le soleil couchant');

  // ── 8. Récits des origines ──
  const genese=(()=>{const W=80,d=[['1','la lumière',r(0,0,40,52,'#2B2B3A')+r(40,0,40,52,'#FBEBA6')],['2','le ciel',r(0,0,80,52,'#9CCBEA')+p('M14 34q-8 0 -6 -8q4 -6 10 -3q6 -11 16 -5q10 -3 11 7q8 2 4 9Z','#fff')+r(0,42,80,10,'#3F7FAE')],['3','terre, mers,|plantes',r(0,0,80,52,'#CBE4F5')+r(0,36,80,16,'#3F7FAE')+p('M0 52V30Q26 24 50 40L54 52Z','#8FAE62')+trait('M18 30V16','#7A5230',3)+rond(18,13,8,'#3A7D44')+trait('M36 32V24','#3A7D44',2)+rond(36,23,3,'#D9483B')],['4','les astres',r(0,0,40,52,'#CBE4F5')+r(40,0,40,52,'#33375A')+rond(20,24,10,'#F2C230')+p('M62 14a10 10 0 1 0 6 17a9 9 0 0 1 -6 -17Z','#F4E9B8')+rond(50,12,1.5,'#fff')+rond(73,12,1.5,'#fff')+rond(50,42,1.5,'#fff')],['5','poissons,|oiseaux',r(0,0,80,30,'#CBE4F5')+r(0,28,80,24,'#3F7FAE')+trait('M16 16q5 -6 9 0q4 -6 9 0M46 12q4 -5 7 0q3 -5 7 0',GRIS,2)+p('M24 40q12 -9 24 0l7 -5v10l-7 -5q-12 9 -24 0Z','#F2A03D',S)],['6','bêtes, homme|et femme',r(0,0,80,52,'#DDEBC9')+r(0,44,80,8,'#8FAE62')+sil(50,46,'#8A5E3A',.72)+sil(66,46,'#8A5E3A',.72)+p('M10 30H30V46H27V38H14V46H10ZM27 31V20L30 23H37V29L31 32Z','#6A6480')]];
    const g=(x,y,[n,t,s])=>{const l=t.split('|');return `<svg x="${x}" y="${y}" width="80" height="52" viewBox="0 0 80 52">${s}</svg>`+r(x,y,80,52,'none',S)+num(n,x+2,y+3)+l.map((a,i)=>T(x+40,y+67+i*14,a,11.5)).join('');};
    return svg(238,fond(238)+d.map((e,i)=>g(20+(i%3)*110,12+Math.floor(i/3)*96,e)).join('')+r(20,202,300,28,'#E3E0EC',S+' rx="7"')+num(7,36,216)+T(180,220,'repos : la création est achevée',12.5),'Les six jours de la création dans la Genèse, puis le repos du septième jour');})();
  const dieux=(()=>{const b=(x,y,w,a,s,c)=>r(x-w/2,y,w,s?38:28,C[c][0],`rx="7" stroke="${C[c][1]}" stroke-width="2"`)+T(x,y+(s?17:19),a,14)+(s?T(x,y+32,s,11.5,GRIS):'');
    return svg(266,fond(266)+b(170,6,150,'le Chaos','au début','det')+trait('M170 44V58','#8A84A3',2.5,'stroke-dasharray="4 4"')+T(190,58,'puis',11,GRIS)+b(95,64,120,'Gaïa','la Terre','adj')+b(245,64,120,'Ouranos','le Ciel','nom')+trait('M155 83H185M170 83V122M100 122H240M100 122V132M240 122V132',GRIS,2.5)+b(100,132,120,'Cronos','un Titan','inv')+b(240,132,120,'les autres Titans','','inv')
      +trait('M100 170V200',GRIS,2.5)+b(100,200,120,'Zeus','règne sur l’Olympe','circ')+fleche(162,212,162,158,ROUGE,16,2.5)+G(192,190,'renverse',12.5,ROUGE)+G(192,206,'son père',12.5,ROUGE)+T(170,257,'trait plein : parents et enfants',11,GRIS),'Généalogie : Gaïa et Ouranos sont les parents des Titans ; Cronos est le père de Zeus, qui le renverse');})();
  const communs=svg(150,fond(150)+[[4,'Au début :',['un vide','ou des eaux'],r(0,0,104,82,'#23263F')+r(0,52,104,30,'#35566F')+vague(60,'#8FB3CC',0,104)+vague(72,'#8FB3CC',0,104)],[118,'Puis :',['ciel et terre','séparés'],r(0,0,104,34,'#9CCBEA')+r(0,34,104,16,'#FFF6DC')+r(0,50,104,32,'#8FAE62')+fleche(52,40,52,12,ROUGE,0,3)+fleche(52,44,52,72,ROUGE,0,3)],[232,'Plus tard :',['un déluge','recouvre tout'],r(0,0,104,82,'#8A93A8')+[10,28,46,64,82,98].map((x,i)=>trait(`M${x} ${4+i%2*6}l-4 12M${x-2} ${24+i%2*5}l-3 9`,'#E3EDFA',1.5)).join('')+p('M34 50H72L66 62H40Z','#8A5E3A',S)+r(44,40,18,10,'#C79A63',S)+r(0,58,104,24,'#3F7FAE')+vague(60,'#fff',0,104)]].map(([x,a,l,d])=>`<svg x="${x}" y="24" width="104" height="82" viewBox="0 0 104 82">${d}</svg>`+r(x,24,104,82,'none',S)+T(x+52,17,a,12,GRIS)+l.map((s,i)=>T(x+52,123+i*15,s,12)).join('')).join(''),'Trois points communs à beaucoup de récits de création : un vide ou des eaux, le ciel séparé de la terre, un déluge');

  // ── 9. Poésie ──
  const rimes=svg(186,fond(186)+[['suivies','AABB',[[0,1],[2,3]]],['croisées','ABAB',[[0,2],[1,3]]],['embrassées','ABBA',[[0,3],[1,2]]]].map(([n,s,ar],k)=>{const x=4+k*112;return carte(x,4,108,178)+T(x+54,24,n,13)+[...s].map((c,i)=>{const y=36+i*28,A=c==='A';return [30,38,26,34].slice(i,i+1).map(w=>trait(`M${x+10} ${y+10}h${w}`,'#B9B4CC',4)).join('')+r(x+54,y,20,20,A?C.nom[0]:C.inv[0],`rx="${A?10:3}" stroke="${A?BLEU:C.inv[1]}" stroke-width="2"`)+T(x+64,y+15,c,13,A?BLEU:ORANGE);}).join('')
      +ar.map(([a,b])=>{const c=s[a]==='A'?BLEU:C.inv[1],e=b-a===1?10:b-a===2?(a?24:18):26;return trait(`M${x+77} ${46+a*28}C${x+77+e*1.1} ${46+a*28} ${x+77+e*1.1} ${46+b*28} ${x+77} ${46+b*28}`,c,2.2,s[a]==='A'?'':'stroke-dasharray="5 3"');}).join('')+T(x+54,170,s,15,ROUGE);}).join(''),'Rimes suivies AABB, croisées ABAB, embrassées ABBA');
  const images=svg(300,fond(300)+[['Comparaison','avec un outil : comme',(y)=>rond(40,y+46,20,'#F4E9B8',S)+rond(34,y+40,3.5,'#DCCF98')+rond(47,y+52,4.5,'#DCCF98')+T(84,y+44,'comme',12,'#FFD9D2')+trait(`M66 ${y+50}H102`,'#FFD9D2',2)+rond(128,y+46,20,'#F2C230',S)+rond(128,y+46,15,'none','stroke="#A87B0A" stroke-width="2"'),['« La lune est '+h('comme'),'une pièce d’or. »']],['Métaphore','sans outil',(y)=>rond(84,y+46,24,'#F2C230',S)+rond(84,y+46,19,'none','stroke="#A87B0A" stroke-width="2"')+rond(77,y+40,4,'#D3A21F')+rond(92,y+52,5,'#D3A21F')+[[40,30],[126,34],[48,64],[130,62]].map(([a,b])=>rond(a,y+b,1.8,'#fff')).join(''),['« La lune, pièce','d’or du ciel. »']],['Personnification','un geste humain',(y)=>p(`M26 ${y+52}q-8 -20 14 -22q8 -14 24 -6q18 -4 18 12q8 14 -8 18h-40q-8 2 -8 -2Z`,'#DCE6F2',S)+trait(`M48 ${y+40}h3M64 ${y+40}h3`,'#2B2B3A',3)+oval(60,y+48,5,4,'#8A3B3B')+T(104,y+36,'♪',18,'#fff')+T(122,y+50,'♫',18,'#fff')+T(138,y+32,'♪',16,'#fff'),['« Le vent '+h('chante'),'dans les arbres. »']]].map(([a,b,d,l],i)=>{const y=4+i*99;return carte(4,y,332,94)+r(10,y+8,148,78,'#4A5480','rx="7"')+d(y)+T(247,y+22,a,13.5,BLEU)+T(247,y+38,b,11,GRIS)+T(247,y+62,l[0],12.5)+T(247,y+78,l[1],12.5);}).join(''),'Comparaison avec comme, métaphore sans outil, personnification du vent');
  const alexandrin=(()=>{const s1=[['Pour',0],['qui',0],[h('s')+'ont',1],[h('c')+'es',1],[h('s')+'er',1],['pents',0]],s2=[['qui',0],[h('s')+'if',1],['flent',0],[h('s')+'ur',1],['vos',0],['tê(tes)',0]];
    const rg=(l,y,o)=>l.map(([a,q],i)=>{const x=8+i*54.5;return r(x,y,51,34,q?C.circ[0]:'#fff',`rx="6" stroke="${q?C.circ[1]:'#C9C5D6'}" stroke-width="${q?2:1.5}"`)+T(x+25.5,y+22,a,i===5&&o?13:14)+T(x+25.5,y+49,o+i+1,11.5,GRIS);}).join('');
    return svg(196,fond(196)+rg(s1,8,0)+rg(s2,70,6)+p('M30 166q14 -22 30 0t30 0t30 0t30 0q10 -14 22 -12q16 0 18 8q-4 9 -18 8q-10 0 -18 8q-16 18 -34 0q-14 -16 -30 0t-30 0t-30 0Z','#7DB35E',S)+rond(178,159,2,'#2B2B3A')+trait('M190 163h12l6 -4M202 163l6 4',ROUGE,2)+T(266,150,'12 syllabes :',12,GRIS)+T(266,166,'un alexandrin',12.5)+T(276,184,'son s : 5 fois',12,OCRE),'Le vers de Racine découpé en douze syllabes ; cinq commencent par le son s');})();

  // ── 10. Théâtre ──
  const page=(()=>{const it='font-style="italic"';return svg(250,fond(250)+r(34,6,272,238,'#fff',S)+T(170,28,'ACTE I',13)+T(170,46,'SCÈNE 2',12)+trait('M150 52H190','#B9B4CC',1.5)+T(170,69,'LE PÈRE, LE VALET',11.5,GRIS)
      +G(48,94,'LE PÈRE, <tspan font-style="italic" font-weight="600" fill="#6B3FA0">cherchant partout.</tspan>',12)+r(44,101,222,20,C.nom[0],'rx="4"')+G(48,115,'Où ai-je rangé ma bourse ?',12.5)
      +G(48,143,'LE VALET, <tspan font-style="italic" font-weight="600" fill="#6B3FA0">à part.</tspan>',12)+r(44,150,222,20,C.circ[0],'rx="4"')+G(48,164,'Elle est dans ma poche !',12.5)
      +G(48,192,'LE VALET, <tspan font-style="italic" font-weight="600" fill="#6B3FA0">au père.</tspan>',12)+r(44,199,222,20,C.nom[0],'rx="4"')+G(48,213,'Cherchons dans le jardin.',12.5)+T(210,236,'Ils sortent.',12,VIOLET,'middle',it)
      +num(1,222,35)+num(2,282,87)+num(3,282,112)+num(4,282,160)+num(2,266,232),'Une page de théâtre avec l’acte, la scène, les répliques, un aparté et les didascalies');})();
  const sac=(()=>{const toile=(x,y)=>p(`M${x-26} ${y}Q${x-34} ${y-34} ${x-10} ${y-50}L${x-14} ${y-60}H${x+14}L${x+10} ${y-50}Q${x+34} ${y-34} ${x+26} ${y}Z`,'#C9A873',S)+trait(`M${x-11} ${y-50}H${x+11}`,'#7A5230',3);
    return svg(262,fond(262)+carte(4,4,332,122,'#FDECE9')+carte(4,132,332,126,'#F0F8EE')+G(14,23,'L’illusion : ce que croit Géronte',12.5,ROUGE)+G(14,151,'La vérité : ce que voit le public',12.5,VERT)
      +toile(64,118)+bulle(8,30,112,22,'#fff',50)+T(64,45,'On m’attaque !',12)+[170,214,258,302].map(x=>sil(x,118,'#6A6480',1.15)+trait(`M${x+12} 100L${x+24} 70`,'#7A5230',4)).join('')+T(236,48,'plusieurs ennemis',12,GRIS)
      +toile(64,250)+T(64,170,'Géronte, caché',11.5,GRIS)+sil(140,250,BLEU,1.25)+trait('M128 212L92 192','#7A5230',5)+trait('M138 216L126 211',BLEU,6)+T(154,184,'Scapin, seul',12,BLEU)+[218,246,274,302].map(x=>rond(x,222,9,'#6A6480')+p(`M${x-13} 250Q${x-13} 233 ${x} 233Q${x+13} 233 ${x+13} 250Z`,'#6A6480')).join('')+T(260,186,'le public rit :',12,VERT)+T(260,202,'il sait tout',12,VERT),'Géronte, dans le sac, croit que des ennemis le battent ; le public voit que Scapin est seul');})();
  const comiques=(()=>{const l=[['de gestes','coups de bâton, chutes',sil(20,42,BLEU,.7)+trait('M27 24L44 12','#7A5230',4)+trait('M50 10l4 -4M52 15l6 0M47 6l0 -4',ROUGE,2)],['de mots','jargon, faux latin',bulle(6,6,54,26,'#fff',18),[33,24,'-us, -um',11.5]],['de répétition','« … dans cette galère ? »',[0,1,2].map(i=>bulle(4+i*13,4+i*5,36,20,'#fff',12+i*13)).join(''),[48,29,'× 3',12]],['de situation','quiproquo, trompeur trompé',sil(16,44,BLEU,.8)+sil(52,44,ORANGE,.8)+T(34,14,'?!',15,ROUGE)+trait('M25 28H42',ROUGE,2,'stroke-dasharray="4 3"')],['de caractère','l’avarice de Géronte',p('M18 42Q8 22 26 16L22 8H44L40 16Q58 22 48 42Z','#C9A873',S)+trait('M25 16H41','#7A5230',3)+rond(33,30,8,'#F2C230',S)]];
    return svg(280,fond(280)+l.map(([a,b,d,x],i)=>{const y=3+i*55;return carte(4,y,332,51,i%2?'#F6F0FC':'#fff')+grand(12,y+1,1,d)+(x?T(x[0]+12,x[1]+y+1,x[2],x[3]):'')+G(90,y+22,'comique '+a,13,BLEU)+G(90,y+40,b,12);}).join(''),'Cinq formes de comique : gestes, mots, répétition, situation, caractère');})();

  // ── 11. Aventure ──
  const odyssee=(()=>{const st=[[290,44],[172,44],[52,50],[52,136],[170,136],[288,140],[170,222]],ic=['🐴','👁️','🐖','🎶','🌀','🏝️','🏠'],n=['Troie','le Cyclope','Circé','les Sirènes','Charybde, Scylla','Calypso : 7 ans','Ithaque'];
    return svg(268,r(0,0,340,268,'#CFE3F1')+[[90,92],[230,96],[40,196],[270,214],[110,178]].map(([x,y])=>vague(y,'#fff',x,x+40)).join('')+trait('M290 44H172H76Q8 50 8 92T52 136H288Q336 140 330 184T170 222',BLEU,3,'stroke-dasharray="7 6"')
      +fleche(238,44,226,44,BLEU,0,3.2)+fleche(118,44,106,44,BLEU,0,3.2)+fleche(106,136,118,136,BLEU,0,3.2)+fleche(224,137,236,137,BLEU,0,3.2)+fleche(208,222,194,222,BLEU,0,3.2)
      +st.map(([x,y],i)=>rond(x,y,22,i===0||i===6?'#FFE7A3':'#fff',S)+emoji(x,y+8,ic[i],22)+r(x-larg(n[i],11.5)/2-5,y+24,larg(n[i],11.5)+10,17,'#fff','rx="5"')+T(x,y+36,n[i],11.5)).join('')+T(54,222,'départ : Troie',11.5,GRIS)+T(54,238,'arrivée : Ithaque',11.5,GRIS),'Les étapes d’Ulysse, de Troie à Ithaque : le Cyclope, Circé, les Sirènes, Charybde et Scylla, Calypso');})();
  const romans=(()=>{const X=a=>20+(a-1700)*1.5,l=[[1719,'Robinson Crusoé','Defoe','un naufragé, une île',52,0],[1870,'Vingt mille lieues…','Verne','le sous-marin Nautilus',8,1],[1872,'Le Tour du monde…','Verne','en 80 jours',112,0],[1883,'L’Île au trésor','Stevenson','Jim Hawkins, les pirates',112,1]];
    const c=(x,y,w,a,t,e,d)=>r(x,y,w,66,'#fff',S+' rx="7"')+T(x+w/2,y+17,a,13,ROUGE)+T(x+w/2,y+33,t,12)+T(x+w/2,y+47,e,11.5,BLEU)+T(x+w/2,y+60,d,10.5,GRIS);
    return svg(232,fond(232)+trait(`M${X(1719)} 116V72M${X(1872)} 116V107L262 72M${X(1870)} 116V126L96 160M${X(1883)} 116V126L268 160`,ROUGE,2)+c(6,6,160,1719,l[0][1],l[0][2],l[0][3])+c(174,6,160,1872,l[2][1],l[2][2],l[2][3])+r(20,107,300,18,'#E3E0EC',S)+[1750,1800,1850].map(a=>trait(`M${X(a)} 107v18`,GRIS,1.5)+T(X(a)-16,120,a,11,GRIS)).join('')+[1719,1870,1872,1883].map(a=>rond(X(a),116,4,ROUGE,'stroke="#fff"')).join('')+c(6,160,160,1870,l[1][1],l[1][2],l[1][3])+c(174,160,160,1883,l[3][1],l[3][2],l[3][3]),'Frise de 1700 à 1900 avec quatre romans d’aventures : 1719, 1870, 1872 et 1883');})();
  const roles=svg(214,fond(214)+r(112,78,76,82,C.nom[0],`rx="9" stroke="${BLEU}" stroke-width="2"`)+sil(150,128,BLEU,.9)+T(150,145,'Ulysse',13)+T(150,157,'héros',10.5,GRIS)+fleche(190,118,248,118,BLEU,0,4)+r(252,78,82,82,C.circ[0],`rx="9" stroke="${C.circ[1]}" stroke-width="2"`)+emoji(293,112,'🏠',24)+T(293,134,'son but :',11.5,OCRE)+T(293,150,'rentrer',12.5)
    +r(58,6,184,44,C.adj[0],`rx="9" stroke="${VERT}" stroke-width="2"`)+T(150,24,'adjuvant : aide',12.5,VERT)+T(150,41,'Athéna',13)+fleche(150,52,150,76,VERT,0,4)+G(162,69,'+',18,VERT)+r(28,186,284,24,C.verbe[0],`rx="9" stroke="${ROUGE}" stroke-width="2"`)+T(170,203,'opposants : Poséidon, le Cyclope, Circé…',12.3,ROUGE)+trait('M220 184V128',ROUGE,4)+trait('M206 127H234',ROUGE,5)+T(262,178,'font obstacle',11.5,ROUGE),'Athéna aide Ulysse à rentrer chez lui ; Poséidon, le Cyclope et Circé lui font obstacle');

  // ── 12. Monstres ──
  const bestiaire=(()=>{const cyc=p('M-34 46Q-34 20 -14 16H14Q34 20 34 46Z','#A9B97C',S)+oval(0,-4,24,27,'#A9B97C',S)+oval(0,-10,12,9,'#fff',S)+rond(0,-10,4.5,'#2B2B3A')+trait('M-12 -22Q0 -29 12 -22','#4A4036',3)+trait('M-9 10Q0 5 9 10','#4A4036',2.5)+p('M-4 0L0 -3L4 0L2 3H-2Z','#8D9C62');
      const mino=p('M-32 46Q-34 20 -14 14H14Q34 20 32 46Z','#D9A67E',S)+trait('M0 24V46M-14 30Q-7 35 -1 31M14 30Q7 35 1 31','#9A6A48',2)+p('M-16 -14Q-36 -16 -34 -34Q-26 -24 -12 -24ZM16 -14Q36 -16 34 -34Q26 -24 12 -24Z','#F0E6CF',S)+p('M-17 -22Q0 -30 17 -22L12 8Q0 20 -12 8Z','#7A5230',S)+oval(0,8,11,8,'#A9825A',S)+rond(-4,8,1.8,'#2B2B3A')+rond(4,8,1.8,'#2B2B3A')+rond(-8,-10,2.4,'#fff')+rond(8,-10,2.4,'#fff')+p('M-17 -14L-28 -8L-15 -5ZM17 -14L28 -8L15 -5Z','#7A5230',S);
      const sn=[[-14,-16,-38,-24],[-9,-22,-26,-38],[0,-25,-4,-44],[9,-22,20,-40],[14,-16,38,-26],[-15,-6,-38,-2],[15,-6,38,-4],[-13,4,-34,18],[13,4,34,18]].map(([a,b,c,d])=>{const mx=(a+c)/2,my=(b+d)/2,nx=-(d-b)*.35,ny=(c-a)*.35;return trait(`M${a} ${b}Q${a+nx} ${b+ny} ${mx} ${my}T${c} ${d}`,'#3A7D44',5)+oval(c,d,5,3.8,'#3A7D44')+rond(c,d-1,1.1,'#fff');}).join('');
      const med=p('M-26 46Q-26 24 -7 22V12H7V22Q26 24 26 46Z','#CDE0C4',S)+sn+oval(0,-4,16,20,'#CDE0C4',S)+oval(-6,-7,4,3,'#fff',S)+oval(6,-7,4,3,'#fff',S)+rond(-6,-7,1.6,ROUGE)+rond(6,-7,1.6,ROUGE)+trait('M-5 7Q0 4 5 7','#4A4036',2);
      const hyd=[[-38,-16],[-22,-34],[0,-40],[22,-34],[38,-16]].map(([x,y])=>trait(`M${x*.25} 26Q${x*.95} ${14} ${x} ${y}`,'#35566F',8)+trait(`M${x*.25} 26Q${x*.95} ${14} ${x} ${y}`,'#5A8CA8',5.5)+oval(x,y-3,8,5.5,'#5A8CA8',S)+rond(x-2,y-4,1.5,'#fff')+rond(x+3,y-4,1.5,'#fff')).join('')+p('M-26 46Q-30 18 0 18Q30 18 26 46Z','#5A8CA8',S);
      return svg(312,fond(312)+[[4,4,'le Cyclope Polyphème','géant, un seul œil','Ulysse',cyc,'#F3F0E4'],[173,4,'le Minotaure','homme à tête de taureau','Thésée',mino,'#FBEFE4'],[4,160,'Méduse','cheveux de serpents','Persée',med,'#EAF1F8'],[173,160,'l’Hydre de Lerne','têtes qui repoussent','Héraclès',hyd,'#EFF5E8']].map(([x,y,a,b,v,d,f])=>carte(x,y,163,148,f)+grand(x+81,y+50,.95,d)+T(x+81,y+110,a,12.5)+T(x+81,y+125,b,11,GRIS)+T(x+81,y+141,(/Méd|Hyd/.test(a)?'vaincue':'vaincu')+' par '+v,11.5,ROUGE)).join(''),'Quatre monstres de la mythologie et le héros qui les a vaincus');})();
  const labyrinthe=(()=>{const W=12,H=7,q=24,ox=26,oy=8,o=new Set(),vu=new Set(),pr={};let g=6;const al=()=>(g=(g*1103515245+12345)%2147483648)/2147483648,k=(x,y)=>x+','+y;
    const pile=[[0,H-1]];vu.add(k(0,H-1));while(pile.length){const [x,y]=pile[pile.length-1],v=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[x+a,y+b]).filter(([a,b])=>a>=0&&b>=0&&a<W&&b<H&&!vu.has(k(a,b)));if(!v.length){pile.pop();continue;}const [a,b]=v[Math.floor(al()*v.length)];o.add(k(x,y)+'|'+k(a,b));o.add(k(a,b)+'|'+k(x,y));vu.add(k(a,b));pr[k(a,b)]=[x,y];pile.push([a,b]);}
    const c=(x,y)=>[ox+x*q+q/2,oy+y*q+q/2];let d='';for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(x<W-1&&!o.has(k(x,y)+'|'+k(x+1,y)))d+=`M${ox+(x+1)*q} ${oy+y*q}v${q}`;if(y<H-1&&!o.has(k(x,y)+'|'+k(x,y+1)))d+=`M${ox+x*q} ${oy+(y+1)*q}h${q}`;}
    d+=`M${ox} ${oy+(H-1)*q}V${oy}H${ox+W*q}V${oy+H*q}H${ox}`;const ch=[];let z=[7,3];while(z){ch.unshift(c(...z));z=pr[k(...z)];}
    const [mx,my]=c(7,3);
    return svg(214,fond(214,'#EFE6D2')+trait(d,'#5A4A3A',3.5)+trait(`M6 ${oy+(H-.5)*q}L`+ch.map(a=>a.join(' ')).join('L'),ROUGE,3)+rond(mx,my,11,'#fff',S)+emoji(mx,my+5.5,'🐂',15)+num(1,13,oy+(H-.5)*q)+G(28,203,'le fil d’Ariane',12.5,ROUGE)+T(262,203,'le Minotaure : 🐂',12),'Un labyrinthe : un fil rouge relie l’entrée au Minotaure');})();
  const portrait=svg(250,fond(250,'#EEF0F6')+p('M118 84L96 40Q112 48 130 66ZM182 84L204 40Q188 48 170 66Z','#E5DAC0',S)+p('M100 148Q92 118 122 112H178Q208 118 200 148L194 192H106Z','#6F7F6A',S)+trait('M106 128Q78 150 74 178M194 128Q222 150 226 178','#6F7F6A',18)+[74,226].map(x=>p(`M${x-10} 182L${x-9} 200L${x-4} 187L${x} 203L${x+4} 187L${x+9} 200L${x+10} 182Z`,'#2B2B3A')).join('')+p('M110 190H144V230H104ZM156 190H190L196 230H156Z','#5E6D5A',S)+p('M98 230H146V240H92ZM154 230H202L208 240H154Z','#2B2B3A')
    +p('M114 84Q114 54 150 54T186 84Q186 118 150 120T114 84Z','#7F9078',S)+oval(136,82,8,7,'#D9281C',S)+oval(164,82,8,7,'#D9281C',S)+rond(136,82,3,'#FFD76B')+rond(164,82,3,'#FFD76B')+p('M128 100H172L168 106H132Z','#3A2A2A')+p('M132 100L136 108L140 100ZM160 100L164 108L168 100Z','#fff')+trait('M120 140l8 8M134 138l8 8M160 138l8 8M176 140l8 8M128 160l8 8M164 160l8 8','#4B5A47',2)
    +fleche(36,24,36,232,GRIS,0,3)+T(54,18,'de la tête…',11.5,GRIS)+T(50,246,'… aux pieds',11.5,GRIS)+num(1,222,44)+num(2,210,84)+trait('M198 84H176',ROUGE,1.5)+num(3,248,182)+num(4,226,230)+T(290,48,'cornes',11.5)+T(276,80,'« des yeux rouges',11)+T(276,95,`${h('comme')} des braises »`,11)+T(298,178,'griffes',11.5)+T(298,193,'terrifiantes',11.5)+T(286,234,'pieds difformes',11.5),'Un monstre décrit de la tête aux pieds : cornes, yeux comme des braises, griffes, pieds');

  const f=(id,titre,avant,s,plus={})=>({id:'francais-6e-'+id,titre,avant,svg:s,...plus});
  return {
    'classes-mots':[
      f('variables','Ce qui change, ce qui ne change pas','Les mots variables',variables,{note:'Un seul géant, puis deux : les mots variables changent de forme, les mots invariables restent identiques.'}),
      f('pieges','Déterminant ou pronom ? Regarde le mot qui suit','Pièges fréquents',pieges),
      f('gn','Tout s’accroche au nom noyau','Le groupe nominal',gn)],
    'phrase-fonctions':[
      f('propositions','Trois façons de relier deux propositions','Phrase simple et phrase complexe',propositions,{note:'En rouge, les verbes conjugués : il y en a deux dans chaque phrase, donc deux propositions.'}),
      f('fonctions','Chaque groupe a un rôle autour du verbe','Les fonctions autour du verbe',fonctions),
      f('attribut','Une personne ou deux ?','Attribut ou COD ?',heros)],
    'conjugaison-temps-simples':[
      f('radical','Deux parties dans un verbe conjugué','Radical, terminaison, groupes',radical),
      f('passe-simple','Trois séries au passé simple','Le passé simple',passeSimple,{note:'« Venir » est à part : il vint, ils vinrent.'}),
      f('valeurs','Arrière-plan et action brève','Les valeurs des temps',valeurs)],
    'conjugaison-temps-composes':[
      f('anterieur','Le passé d’avant le passé','Le plus-que-parfait',attente),
      f('auxiliaire','L’auxiliaire donne le nom du temps','Comment reconnaître le temps composé',composes),
      f('conditionnel','Le conditionnel, mélange de deux temps','Le conditionnel présent',conditionnel)],
    'orthographe-accords':[
      f('chaine','La chaîne d’accords','Les accords dans le groupe nominal',chaine),
      f('sujet','Retrouver le sujet qui commande','L\'accord du verbe avec son sujet',sujets),
      f('participe','Deux questions pour accorder le participe passé','L\'accord du participe passé',participe)],
    'lexique':[
      f('famille','La famille du mot « terre »','La formation des mots',famille),
      f('sens','Un même mot, des sens différents','Le sens des mots',sens),
      f('grec','Des mots construits avec du grec','Étymologie',grec)],
    'lire-ecrire':[
      f('narrateur','L’auteur n’est pas le narrateur','Comprendre un texte',narrateur),
      f('schema-narratif','Les cinq étapes d’un récit','Le schéma narratif',narratif,{legende:['situation initiale : le cadre, au calme','élément perturbateur : il lance l’histoire','péripéties : les aventures','élément de résolution','situation finale']}),
      f('plans','Décrire une image par plans','Lire une image',plans,{legende:['premier plan : l’arbre et la personne','arrière-plan : la mer et les montagnes','ce qui attire le regard : la lumière du soleil']})],
    'recits-origines':[
      f('genese','Les sept jours de la Genèse','La Bible : la Genèse',genese),
      f('dieux','Du Chaos à Zeus','Les mythes grecs',dieux),
      f('communs','Des points communs d’un récit à l’autre','Des récits venus du monde entier',communs)],
    'poesie':[
      f('rimes','Trois façons de disposer les rimes','Le vocabulaire du poème',rimes,{note:'Chaque ligne est un vers ; la même lettre signale la même rime. Ici, chaque strophe a 4 vers : c’est un quatrain.'}),
      f('images','Trois images poétiques','Les images poétiques',images),
      f('alexandrin','Compter les syllabes, écouter les sons','Les sons et le rythme',alexandrin,{note:'Vers de Racine. Le e de « sifflent » se prononce, car une consonne suit. Celui de « têtes », en fin de vers, ne compte pas.'})],
    'theatre-ruses':[
      f('page','Lire une page de théâtre','Le vocabulaire du théâtre',page,{legende:['l’acte et la scène','des didascalies : ton, gestes, sorties','une réplique','un aparté : le public l’entend, pas le père']}),
      f('sac','La scène du sac','Molière (1622-1673)',sac,{note:'Dans Les Fourberies de Scapin, l’écart entre l’illusion et la vérité fait rire.'}),
      f('comiques','Cinq façons de faire rire','Les formes du comique',comiques)],
    'aventure':[
      f('odyssee','Le long retour d’Ulysse','Un récit fondateur : l\'Odyssée',odyssee,{note:'C’est un schéma des étapes dans l’ordre, pas une carte : ces lieux sont légendaires pour la plupart.'}),
      f('romans','Quatre romans d’aventures sur une frise','Des romans d\'aventures',romans),
      f('roles','Qui aide le héros ? Qui lui fait obstacle ?','Les outils pour analyser le récit',roles)],
    'monstres':[
      f('bestiaire','Quatre monstres et leurs vainqueurs','Les monstres de la mythologie',bestiaire),
      f('labyrinthe','Thésée dans le labyrinthe','Les monstres des contes',labyrinthe,{legende:['l’entrée : en suivant le fil, Thésée retrouve la sortie']}),
      f('portrait','Décrire un monstre dans l’ordre','Décrire et inventer un monstre',portrait,{legende:['la tête','le regard : une comparaison','les mains : un adjectif précis','les pieds']})],
  };
})();
