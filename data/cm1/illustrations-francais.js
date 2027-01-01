// Illustrations des cours CM1 (francais) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['francais-cm1']=(function(){
  const {svg,r,p,num,S,arbre,maison,fleche,emoji,perso,etapes}=ILLU;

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
  const bulle=(x,y,w,ht,f='#fff')=>p(`M${x+8} ${y}H${x+w-8}Q${x+w} ${y} ${x+w} ${y+8}V${y+ht-8}Q${x+w} ${y+ht} ${x+w-8} ${y+ht}H${x+8}Q${x} ${y+ht} ${x} ${y+ht-8}V${y+ht/2+6}L${x-11} ${y+ht/2+4}L${x} ${y+ht/2-4}V${y+8}Q${x} ${y} ${x+8} ${y}Z`,f,S);
  const accolade=(x1,x2,y,coul='#4A4658')=>`<path d="M${x1} ${y}v5H${x2}v-5M${(x1+x2)/2} ${y+5}v5" fill="none" stroke="${coul}" stroke-width="2"/>`;
  const grand=(x,y,k,d)=>`<g transform="translate(${x} ${y}) scale(${k})">${d}</g>`;
  const axe=(y,x1=12,x2=328)=>fleche(x1,y,x2,y,'#4A4658',0,2.5);

  // ── 1. Phrases ──
  const types=svg(198,fond(198)+[['Le train arrive à midi.','type déclaratif : donner une information','#6A7FB5','#E3EDFA'],['Le train arrive-t-il à midi ?','type interrogatif : poser une question','#B3563B','#FFF1C9'],['Prends le train de midi.','type impératif : donner un ordre, un conseil','#4F8A45','#E4F3DC']]
    .map(([a,b,c,f],i)=>perso(28,58+i*64,c)+bulle(60,8+i*64,266,34,f)+T(193,30+i*64,a,14)+T(193,57+i*64,b,11,'#4A4658')).join(''),'Trois personnages disent une phrase déclarative, une interrogative et une impérative');
  const roue=(x,y,q=9)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="#4A4658"/><circle cx="${x}" cy="${y}" r="3.5" fill="#fff"/>`;
  const train=svg(156,fond(156,'#EAF4FB')+T(170,26,'« Ne cours pas dans le couloir ! »',14)+r(0,136,340,20,'#CFE3B4')+r(0,133,340,4,'#7A5A3A')
    +p('M14 122V88H62V56H120V122Z','#F2B5AC',S)+r(74,62,32,15,'#DDEFFA',S)+r(24,68,11,20,'#4A4658')+p('M20 62H39L36 69H23Z','#4A4658')+[[30,54,6],[42,46,8],[58,42,5]].map(([x,y,q])=>`<circle cx="${x}" cy="${y}" r="${q}" fill="#fff" stroke="#B9C3CC"/>`).join('')
    +T(90,93,'type',11)+T(67,108,'impératif',12,ROUGE)
    +[[136,'négative','#CFE0F7'],[240,'exclamative','#FFE7A3']].map(([x,a,c])=>r(x-18,116,20,4,'#4A4658')+r(x,76,86,46,c,S+' rx="4"')+T(x+43,97,'forme',11)+T(x+43,113,a,12)+roue(x+19,125)+roue(x+67,125)).join('')
    +roue(32,125)+roue(67,125)+roue(102,125),'Un train : la locomotive est le type de phrase, les wagons sont les formes');
  const engrenage=(x,y,q)=>Array.from({length:8},(_,i)=>`<rect x="${x-3}" y="${y-q-4}" width="6" height="8" fill="#8A84A3" transform="rotate(${i*45} ${x} ${y})"/>`).join('')+`<circle cx="${x}" cy="${y}" r="${q}" fill="#B7B2CC" stroke="#6A6480" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="${q/3}" fill="#fff"/>`;
  const machine=svg(236,fond(236)+ligne(8,[['Tu fermes la porte.','nom']],{fs:14}).s+fleche(170,34,170,50,'#4A4658')
    +p('M128 50H212L198 64H142Z','#8A84A3',S)+r(96,64,148,32,'#D8D4E6',S+' rx="6"')+engrenage(116,80,8)+engrenage(224,80,8)+T(170,84,'je transforme',12)
    +[['interrogative',`${h('Fermes-tu')} la porte ${h('?')}`],['impérative',`${h('Ferme')} la porte.`],['négative',`Tu ${h('ne')} fermes ${h('pas')} la porte.`],['exclamative',`${h('Comme')} tu fermes ${h('bien')} la porte ${h('!')}`]].map(([a,b],i)=>r(8,106+i*32,324,26,'#fff','rx="6" stroke="#D5D0E4" stroke-width="1.5"')+T(16,123+i*32,a,11,'#4A4658','start')+T(100,123.5+i*32,b,12.5,'#2B2B3A','start')).join(''),'Une machine transforme la phrase Tu fermes la porte en quatre phrases');

  // ── 2. Classes de mots ──
  const nf=(()=>{const f=(y,l,i,fo)=>{const L=ligne(y+40,l,{fs:15,ht:28}),b=L.b[i];return carte(6,y,328,112)+L.s+T(b.x,y+20,'nature : groupe nominal',11,C.nom[1])+fleche(b.x,y+25,b.x,y+38,C.nom[1],0,2)+fleche(b.x,y+84,b.x,y+71,ROUGE,0,2)+T(b.x,y+98,fo,12,ROUGE);};
    return svg(236,fond(236)+f(4,[['Le chat','nom'],['dort.','verbe']],0,'fonction : sujet')+emoji(292,70,'🐈',30)+T(312,48,'z z',12,'#4A4658')+f(120,[['Je','rien'],['caresse','verbe'],['le chat.','nom']],2,'fonction : COD')+emoji(40,186,'🐈',30)+emoji(40,158,'✋',18),'Le groupe nominal le chat est sujet dans une phrase et complément d’objet direct dans l’autre');})();
  const variable=svg(170,fond(170)+carte(4,4,192,162,'#EFF8ED')+carte(202,4,134,162,'#FFF4E8')+T(100,24,'mot variable',13,'#3A7D44')+T(269,24,'mot invariable',13,'#9A4F0E')
    +ligne(78,[['petit','adj']],{x:14}).s+[['petit'+h('e'),40],['petit'+h('s'),78],['petit'+h('es'),116]].map(([a,y])=>fleche(60,90,112,y+12,'#3A7D44',0,2)+ligne(y,[[a,'adj']],{x:116}).s).join('')+T(100,158,'son écriture change',11,'#4A4658')
    +[['Il court',46],['Ils courent',92]].map(([a,y])=>ligne(y,[[a,'nu'],['vite','inv']],{cx:269,fs:12.5,pad:5,gap:1}).s).join('')+emoji(269,144,'🔒',18)+T(269,158,'il ne change jamais',11,'#4A4658'),'Petit change d’écriture, vite ne change jamais');
  const natures=(()=>{const L=ligne(16,[['Cette','det','déterminant'],['jeune','adj','adjectif'],['fille','nom','nom'],['court','verbe','verbe'],['très','inv','adverbe'],['vite.','inv','adverbe']],{fs:13,gap:5,pad:5}),b=L.b;
    return svg(92,fond(92)+L.s+accolade(b[0].g,b[3].d,58,'#3A7D44')+T((b[0].g+b[3].d)/2,82,'mots variables',12,'#3A7D44')+accolade(b[4].g,b[5].d,58,'#9A4F0E')+T((b[4].g+b[5].d)/2,82,'invariables',12,'#9A4F0E'),'Phrase Cette jeune fille court très vite, avec la classe de chaque mot');})();

  // ── 3. Sujet et verbe ──
  const cestqui=(()=>{const A=ligne(10,[['Les joueurs de l’équipe','nom'],['rangent','verbe'],['le matériel.','nu']],{fs:12.5,gap:4,pad:5}),B=ligne(84,[['Ce sont','circ'],['les joueurs de l’équipe','nom'],['qui','circ']],{fs:14,ht:30,gap:3});const b=B.b;
    return svg(166,fond(166)+A.s+fleche(A.b[0].x,38,b[1].x,80,C.nom[1],0,2.5)+T(238,62,'j’encadre le sujet',11,'#8A6205')+B.s
      +`<path d="M${b[0].x} 120v12H${b[2].x}v-12" fill="none" stroke="#A87B0A" stroke-width="2.5"/>`+T(170,152,'Le sujet : les joueurs de l’équipe',12.5,C.nom[1]),'Le sujet les joueurs de l’équipe est encadré par ce sont et qui');})();
  const noyau=(()=>{const L=ligne(48,[['Les','det'],['fleur'+h('s'),'nom','nom noyau'],['du jardin','rien','à enlever'],['sent'+h('ent'),'verbe','verbe'],['bon.','nu']],{fs:14,ht:28}),b=L.b,M=ligne(118,[['Elles','nom'],['sent'+h('ent'),'verbe'],['bon.','nu']],{fs:14,ht:28});
    return svg(156,fond(156)+arc(b[1].x,b[3].x,46,17,C.nom[1])+T((b[1].x+b[3].x)/2,20,'il commande : pluriel',11.5,C.nom[1])+L.s+`<path d="M${b[2].g+4} 72L${b[2].d-4} 52" stroke="${ROUGE}" stroke-width="2"/>`
      +T(44,128,'je remplace',11,'#4A4658')+T(44,141,'par un pronom',11,'#4A4658')+M.s+emoji(312,142,'🌷',22),'Le nom noyau fleurs, au pluriel, commande le verbe sentent');})();
  const sujets=svg(192,fond(192)+[['Mon frère','ma sœur','ils','jou'+h('ent'),'#6A7FB5','#B3563B'],['Nina','moi','nous','jou'+h('ons'),'#B3563B','#4F8A45'],['Nina','toi','vous','jou'+h('ez'),'#B3563B','#8C6BB0']].map(([a,b,c,d,e,f],i)=>{const y=4+i*62;
    return carte(4,y,332,58)+perso(24,y+53,e)+perso(52,y+53,f)+ligne(y+17,[[a,'nom'],['et','nu'],[b,'nom']],{x:68,fs:12,pad:4,gap:0}).s+T(221,y+34,'=',15)+ligne(y+17,[[c,'circ'],[d,'verbe']],{x:230,fs:13,pad:5,gap:3}).s;}).join(''),'Mon frère et ma sœur égale ils, Nina et moi égale nous, Nina et toi égale vous');

  // ── 4. Groupe nominal ──
  const velo=(x,y,c,vieux)=>`<g fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><circle cx="${x+13}" cy="${y+28}" r="12" stroke="#4A4658"/><circle cx="${x+53}" cy="${y+28}" r="12" stroke="#4A4658" ${vieux?'stroke-dasharray="6 5"':''}/><path d="M${x+13} ${y+28}L${x+22} ${y+10}H${x+45}L${x+31} ${y+28}H${x+13}M${x+22} ${y+10}L${x+31} ${y+28}M${x+42} ${y+2}L${x+53} ${y+28}M${x+20} ${y+5}L${x+22} ${y+10}"/><path d="M${x+14} ${y+5}H${x+26}M${x+36} ${y+1}H${x+46}" stroke="#4A4658"/></g>`+(vieux?`<path d="M${x+50} ${y+2}l8 -4M${x+52} ${y+8}l9 0" stroke="#A3683A" stroke-width="2"/>`:'');
  const constr=svg(194,fond(194)+[[[['un','det','déterminant'],['vélo','nom','nom']],'#9AA0AC'],[[['un','det','déterminant'],['vélo','nom','nom'],['rouge','adj','adjectif']],'#D22B20'],[[['un','det','déterminant'],['vieux','adj','adjectif'],['vélo','nom','nom']],'#A3683A',1]].map(([l,c,v],i)=>carte(4,4+i*63,332,59)+velo(18,13+i*63,c,v)+ligne(13+i*63,l,{x:100,fs:15,ht:27,gap:7,pad:9}).s).join(''),'Un vélo, un vélo rouge et un vieux vélo : les trois constructions du groupe nominal');
  const tourGrise=svg(190,fond(190)+r(4,4,96,182,'#DDEFFA','rx="8"')+r(4,166,96,20,'#CFE3B4')+r(36,30,36,136,'#A9A9AE',S)+r(30,20,48,12,'#8E8E94',S)+[44,66,88,110].map(y=>r(43,y,7,11,'#DDEFFA',S)+r(58,y,7,11,'#DDEFFA',S)).join('')+r(49,146,10,20,'#5A4632',S)+maison(78,156,13,10)
    +(()=>{const o={x:106,fs:12.5,gap:3,pad:4,ht:26},A=ligne(8,[['cette','det','dét.'],['immense','adj','adjectif'],['tour','nom','nom'],['grise','adj','adjectif']],o),B=ligne(78,[['cette','det'],['immense','rien'],['tour','nom'],['grise','rien']],o),D=ligne(146,[['cette','det'],['tour','nom']],{cx:180,fs:14,ht:28});
      const barre=b=>`<path d="M${b.g+2} 102L${b.d-2} 80" stroke="${ROUGE}" stroke-width="2.5"/>`;
      return A.s+T(218,70,'j’enlève les adjectifs',11,'#4A4658')+B.s+barre(B.b[1])+barre(B.b[3])+fleche(180,110,180,140,'#4A4658')+T(250,128,'il reste',11,'#4A4658')+D.s+T(284,158,'nom noyau :',11,C.nom[1])+T(284,173,'tour',13,C.nom[1]);})(),'On enlève les adjectifs de cette immense tour grise, il reste cette tour');
  const grandHomme=svg(190,fond(190)+carte(4,4,163,182,'#FFF8E3')+carte(173,4,163,182,'#EAF4FB')
    +r(58,120,56,26,'#C9C4BA',S)+r(50,142,72,8,'#B4AD9F',S)+perso(86,120,'#8C6B3F')+[[52,66],[120,66],[50,92],[122,92]].map(([x,y])=>emoji(x,y,'⭐',13)).join('')+T(86,166,`un ${h('grand')} homme`,13)+T(86,180,'un homme célèbre',11,'#4A4658')
    +grand(232,150,2.2,perso(0,0,'#4F8A45'))+perso(292,150,'#6A7FB5')+T(254,24,' ')+T(254,166,`un homme ${h('grand')}`,13)+T(254,180,'de haute taille',11,'#4A4658'),'Un grand homme est célèbre, un homme grand est de haute taille');

  // ── 5. Accords ──
  const ours=(()=>{const c=(x,y,n,a,f)=>carte(x,y,163,66,f)+Array.from({length:n},(_,i)=>emoji(x+82+(i-(n-1)/2)*38,y+37,'🐻',30)).join('')+T(x+82,y+57,a,12);
    return svg(206,fond(206)+T(86,18,'masculin',12.5,C.nom[1])+T(254,18,'féminin',12.5,'#9A4F0E')+T(170,32,'singulier',12.5,VERT)+T(170,122,'pluriel',12.5,VERT)
      +c(4,40,1,'le petit ours brun','#EAF2FC')+c(173,40,1,`l${h('a')} petit${h('e')} ours${h('e')} brun${h('e')}`,'#FFF4E8')+c(4,130,3,`le${h('s')} petit${h('s')} ours brun${h('s')}`,'#EAF2FC')+c(173,130,3,`le${h('s')} petit${h('es')} ours${h('es')} brun${h('es')}`,'#FFF4E8'),'Le petit ours brun, au masculin, au féminin, au singulier et au pluriel');})();
  const pluriel=svg(208,fond(208)+T(62,16,'singulier',11,'#4A4658')+T(170,16,'je fais',11,'#4A4658')+T(278,16,'pluriel',11,'#4A4658')+[['🐱','un chat','+ s','des chat'+h('s')],['👃','un nez','rien','des nez'],['🍰','un gâteau','+ x','des gâteau'+h('x')],['📰','un journ'+h('al'),'al → aux','des journ'+h('aux')],['💎','un bijou','+ x','des bijou'+h('x')],['🔎','un détail','+ s','des détail'+h('s')]].map(([e,a,b,c],i)=>{const y=22+i*31;return r(4,y,332,27,i%2?'#fff':'#EFEBFA','rx="6"')+emoji(18,y+19,e,15)+T(32,y+18,a,12.5,'#2B2B3A','start')+fleche(112,y+13.5,134,y+13.5,'#6A6480',0,2)+r(137,y+3,66,21,'#FFE7A3','rx="5" stroke="#A87B0A"')+T(170,y+18,b,12)+fleche(206,y+13.5,228,y+13.5,'#6A6480',0,2)+T(234,y+18,c,12.5,'#2B2B3A','start');}).join(''),'Comment former le pluriel de six noms');
  const maisons=(()=>{const L=ligne(108,[['ce'+h('s'),'det','déterminant'],['vieill'+h('es'),'adj','adjectif'],['maison'+h('s'),'nom','nom noyau'],['blanch'+h('es'),'adj','adjectif']],{fs:14,ht:28}),b=L.b;
    return svg(154,fond(154,'#EAF4FB')+r(0,50,340,12,'#CFE3B4')+[50,140,230].map(x=>maison(x,24,48,28,'#FFFFFF','#9A5A48')+`<path d="M${x+9} 25l4 7l-4 5" fill="none" stroke="#8B8376" stroke-width="1.5"/>`).join('')+T(b[2].x-2,78,'féminin pluriel',11.5,C.nom[1])
      +arc(b[2].x-8,b[1].x,105,12,C.nom[1])+arc(b[2].x-3,b[0].x,105,21,C.nom[1])+arc(b[2].x+6,b[3].x,105,12,C.nom[1])+L.s,'Le nom maisons, féminin pluriel, donne son genre et son nombre à ces, vieilles et blanches');})();

  // ── 6. Compléments ──
  const deplacer=(()=>{const o={fs:12,gap:4,pad:5},A=ligne(24,[['Chaque matin,','circ'],['le facteur','nom'],['distribue','verbe'],['le courrier.','cod']],o),B=ligne(84,[['Le facteur','nom'],['distribue','verbe'],['le courrier','cod'],['chaque matin.','circ']],o),D=ligne(132,[['Le facteur','nom'],['distribue','verbe'],['le courrier.','cod']],{...o,x:14}),E=ligne(180,[['Le courrier','cod'],['le facteur','nom'],['distribue','verbe']],{...o,x:14});
    return svg(212,fond(212)+T(170,16,'« Chaque matin » : je peux…',11.5,'#8A6205')+A.s+fleche(A.b[0].x,50,B.b[3].x-10,82,'#A87B0A',-4)+ok(52,72)+T(98,76,'le déplacer',11,'#8A6205')+B.s+D.s+ok(244,144)+T(258,148,'le supprimer',11,'#8A6205','start')
      +`<path d="M8 168H332" stroke="#D5D0E4" stroke-width="1.5"/>`+E.s+non(244,192)+T(258,189,'« le courrier »',10.5,C.cod[1],'start')+T(258,202,'ne bouge pas',10.5,C.cod[1],'start'),'Le groupe circonstanciel se déplace et se supprime, le complément d’objet ne se déplace pas');})();
  const pont=svg(200,fond(200)+carte(4,4,332,88)+carte(4,98,332,98)
    +ligne(16,[['Elle dessine','verbe']],{x:16,fs:13.5,ht:28}).s+fleche(114,30,184,30,C.cod[1],0,3)+T(148,22,'direct',11,C.cod[1])+ligne(16,[['un château','cod','COD']],{x:190,fs:13.5,ht:28}).s+emoji(304,42,'🏰',26)+T(80,76,'Elle dessine quoi ?',11.5,'#4A4658')+T(232,80,`Elle ${h('le')} dessine.`,12.5)
    +r(98,150,90,9,'#8EC5E8')+ligne(114,[['Il parle','verbe']],{x:28,fs:13.5,ht:28}).s+p('M90 158V144H196V158H186A43 11 0 0 0 100 158Z','#D9B27C',S)+ligne(114,[['aux','circ']],{cx:143,fs:13.5,ht:28}).s+ligne(114,[['élèves','cod']],{x:198,fs:13.5,ht:28}).s+emoji(290,138,'👧',20)+emoji(312,138,'👦',20)
    +accolade(125,252,164,C.cod[1])+T(188,187,'COI',12,C.cod[1])+T(70,186,'Il parle à qui ?',11.5,'#4A4658')+T(276,187,`Il ${h('leur')} parle.`,12.5),'Le COD est relié directement au verbe, le COI passe par un petit mot');
  const enfant=(x,y,c)=>perso(x,y,c);
  const parc=(()=>{const L=ligne(112,[['Dans le parc,','circ'],['les enfants','nom'],['lancent','verbe'],['un ballon.','cod']],{fs:12.5,gap:5,pad:5,ht:26}),b=L.b;
    return svg(168,fond(168)+r(0,0,340,100,'#DDEFFA')+r(0,66,340,34,'#CFE3B4')+[[22,58],[52,52],[300,56],[326,62]].map(([x,y])=>grand(x,y,1.5,arbre(0,0))).join('')+perso(110,90,'#6A7FB5')+perso(232,90,'#B3563B')+`<path d="M126 62Q170 14 214 62" fill="none" stroke="#4A4658" stroke-width="2" stroke-dasharray="4 4"/><circle cx="170" cy="38" r="10" fill="#E8862E" stroke="#4A4036" stroke-width="1.5"/><path d="M161 34Q170 40 179 34M161 43Q170 37 179 43" fill="none" stroke="#4A4036"/>`
      +L.s+num(1,b[2].x,153)+num(2,b[1].x,153)+num(3,b[0].x,153)+num(4,b[3].x,153),'Dans le parc, les enfants lancent un ballon : analyse de la phrase');})();

  // ── 7. Pronoms ──
  const tortue=(()=>{const A=ligne(14,[['La tortue','nom'],['avance.','nu']],{x:70,fs:15,ht:28}),B=ligne(84,[['Elle','circ'],['cherche de l’eau.','nu']],{x:88,fs:15,ht:28});
    return svg(126,fond(126,'#EEF6E6')+emoji(36,42,'🐢',34)+emoji(294,112,'💧',26)+A.s+B.s+fleche(B.b[0].x,82,A.b[0].x,45,ROUGE,0)+T(128,68,'remplace « la tortue »',11.5,ROUGE,'start'),'Elle remplace la tortue');})();
  const personnes=svg(208,fond(208)+[['celui qui parle','#E3EDFA',4],['à qui l’on parle','#E4F3DC',117],['de qui l’on parle','#FFF1C9',230]].map(([a,c,x])=>r(x,4,106,200,c,'rx="8"')+T(x+53,20,a,11,'#4A4658')).join('')+`<path d="M4 113H336" stroke="#fff" stroke-width="3"/>`
    +perso(44,82,'#6A7FB5')+bulle(68,32,24,18)+T(80,45,'…',12)+T(57,103,'je',16,C.nom[1])+perso(170,82,'#4F8A45')+T(170,103,'tu',16,VERT)+perso(266,82,'#8C6B3F')+perso(300,82,'#B3563B')+T(283,103,'il, elle, on',14,'#8A6205')
    +perso(32,176,'#6A7FB5')+perso(60,176,'#8C6BB0')+bulle(82,126,22,18)+T(93,139,'…',12)+T(57,197,'nous',16,C.nom[1])+perso(155,176,'#4F8A45')+perso(186,176,'#3F8C8C')+T(170,197,'vous',16,VERT)+[250,283,316].map((x,i)=>perso(x,176,['#8C6B3F','#B3563B','#6E8B5A'][i])).join('')+T(283,197,'ils, elles',14,'#8A6205'),'Les pronoms sujets selon la personne : qui parle, à qui, de qui');
  const chienMoutons=(()=>{const A=ligne(50,[['Le chien','nom'],['garde','verbe'],['les moutons.','cod']],{fs:14,ht:28,gap:14}),B=ligne(138,[['Il','nom','sujet'],['les','cod','complément'],['gard'+h('e'),'verbe','verbe']],{fs:14,ht:28,gap:14}),a=A.b,b=B.b;
    return svg(184,fond(184,'#EEF6E6')+emoji(a[0].x,38,'🐕',28)+[-26,0,26].map(d=>emoji(a[2].x+d,38,'🐑',22)).join('')+A.s+fleche(a[0].x,80,b[0].x-4,135,C.nom[1],0)+fleche(a[2].x,80,b[1].x,135,C.cod[1],0)+arc(b[0].x+6,b[2].x,136,15,ROUGE)+T(b[2].x+28,122,'Il commande',11,ROUGE,'start')+T(b[2].x+28,135,'le verbe.',11,ROUGE,'start')+B.s,'Il remplace le chien et commande le verbe, les remplace les moutons');})();

  // ── 8. Présent ──
  const usages=(()=>{const X=170;return svg(204,fond(204)+r(X-22,18,44,182,'#FFE7A3','opacity=".6"')+T(X,14,'maintenant',11,'#8A6205')
    +[['🌧️','Il pleut.','en ce moment',0],['🏊','Chaque mardi, je vais à la piscine.','une habitude',1],['🌍','La Terre tourne autour du Soleil.','toujours vrai',2]].map(([e,a,b,k],i)=>{const y=42+i*62;return T(170,y-6,a,12)+axe(y+14)+(k===0?r(X-16,y+8,32,12,ROUGE,'rx="6"'):k===1?[50,90,130,170,210,250,290].map(x=>`<circle cx="${x}" cy="${y+14}" r="6" fill="#2F5E9E"/>`).join(''):r(12,y+8,304,12,'#3A7D44','rx="6"'))+emoji(20,y-3,e,16)+T(324,y+34,b,11,'#4A4658','end');}).join(''),'Trois emplois du présent : maintenant, une habitude, toujours vrai');})();
  const radical=svg(196,fond(196)+r(14,82,88,32,'#CDEBC9',S+' rx="6"')+T(58,104,'chant-',17)+T(58,70,'radical',12,C.adj[1])+T(58,132,'il porte le sens',11,'#4A4658')+T(190,14,'terminaison',12,ROUGE)+T(286,14,'personne',12,'#4A4658')
    +[['-e','je'],['-es','tu'],['-e','il, elle, on'],['-ons','nous'],['-ez','vous'],['-ent','ils, elles']].map(([a,b],i)=>{const y=20+i*29;return `<path d="M102 98C130 98 130 ${y+12} 160 ${y+12}" fill="none" stroke="#8A84A3" stroke-width="2"/>`+r(160,y,60,24,'#F9CFC8',S+' rx="6"')+T(190,y+17,a,14)+T(286,y+17,b,13);}).join(''),'Le radical chant- se combine avec six terminaisons selon la personne');
  const radChange=svg(196,fond(196)+[['lancer','nous lan'+h('ç')+'ons','ç devant o'],['manger','nous mang'+h('e')+'ons','e devant o'],['nettoyer','ils netto'+h('i')+'ent','y devient i'],['appeler','j’appe'+h('ll')+'e','l doublé'],['lever','je l'+h('è')+'ve','accent grave']].map(([a,b,c],i)=>{const y=5+i*38;return carte(4,y,332,34)+T(12,y+22,a,12.5,'#4A4658','start')+fleche(70,y+17,92,y+17,'#6A6480',0,2)+T(100,y+22,b,14.5,'#2B2B3A','start')+r(232,y+6,98,22,'#FFE7A3','rx="5"')+T(281,y+21,c,11.5);}).join(''),'Cinq verbes en -er dont le radical change au présent');

  // ── 9. Imparfait ──
  const duree=svg(146,fond(146)+emoji(66,34,'📖',26)+T(132,32,'Je lisais',14,C.nom[1])+r(36,74,184,16,'#9CC3E6','rx="8" stroke="#2F5E9E" stroke-width="1.5"')+T(104,64,'l’action durait',11,C.nom[1])+axe(82)+r(36,74,184,16,'#9CC3E6','rx="8" stroke="#2F5E9E" stroke-width="1.5"')
    +`<path d="M172 70V104" stroke="${ROUGE}" stroke-width="4"/>`+T(172,120,'quand le téléphone a sonné',12.5,ROUGE)+emoji(192,68,'📞',18)+T(172,136,'action terminée',11,'#4A4658')+`<path d="M290 68V96" stroke="#4A4658" stroke-width="3"/>`+T(290,60,'maintenant',11)+T(28,110,'passé',11,'#4A4658'),'Axe du temps : Je lisais quand le téléphone a sonné');
  const recette=(()=>{const o={gap:0,fs:14,ht:28},A=ligne(8,[['nous','nu'],['finiss','adj'],['ons','verbe']],{...o,x:110}),B=ligne(66,[['finiss-','adj','radical']],{x:A.b[1].g,fs:14,ht:28}),D=ligne(138,[['je','nu'],['finiss','adj'],['ais','verbe']],{...o,x:A.b[0].g});
    return svg(174,fond(174)+A.s+`<path d="M${A.b[2].g} 2V42" stroke="#2B2B3A" stroke-width="2" stroke-dasharray="4 3"/>`+emoji(A.b[2].g+2,58,'✂️',16)+B.s+fleche(B.b[0].x,110,D.b[1].x,135,'#4A4658')+T(B.b[0].x+14,126,'+ ais',13,ROUGE,'start')+D.s
      +[['1','au présent',26],['2','j’enlève -ons',84],['3','j’ajoute -ais',156]].map(([a,b,y])=>T(8,y,a+'.',13,ROUGE,'start')+T(22,y,b,11.5,'#4A4658','start')).join('')+T(250,84,'finir',13,'#4A4658','start')+T(250,98,'à l’imparfait',11,'#4A4658','start'),'Former l’imparfait de finir : nous finissons, finiss-, je finissais');})();
  const trois=(y,pr,l,o={})=>T(o.x||116,y+17,pr,13,'#4A4658','end')+ligne(y,l.map((a,i)=>[a,['adj','circ','verbe'][i]]),{x:(o.x||116)+8,gap:0,fs:14,pad:7}).s;
  const entetes=[['radical','#CDEBC9',4,92],['marque de temps','#FFE7A3',102,106],['marque de personne','#F9CFC8',214,122]].map(([a,c,x,w])=>r(x,5,w,18,c,'rx="5"')+T(x+w/2,18,a,10.5)).join('');
  const marques=svg(204,fond(204)+entetes+[['je','ai','s'],['tu','ai','s'],['il, elle, on','ai','t'],['nous','i','ons'],['vous','i','ez'],['ils, elles','ai','ent']].map(([a,b,c],i)=>trois(30+i*29,a,['chant',b,c],{x:130})).join(''),'Chanter à l’imparfait : radical, marque de temps, marque de personne');

  // ── 10. Futur ──
  const futurAxe=svg(138,fond(138)+r(70,58,246,16,'#CDEBC9','rx="8"')+axe(66)+[[66,'aujourd’hui'],[126,'demain'],[206,'l’année prochaine'],[288,'dans dix ans']].map(([x,a],i)=>`<circle cx="${x}" cy="66" r="6" fill="${i?'#3A7D44':'#4A4658'}"/>`+T(x,i%2?92:50,a,11,i?VERT:'#2B2B3A')).join('')+T(24,92,'passé',11,'#4A4658')+T(206,22,'le futur : plus tard',12.5,VERT)+fleche(126,98,126,110,'#3A7D44',0,2)+T(160,127,`Demain, nous visite${h('rons')} le musée.`,13)+emoji(306,130,'🏛️',20),'Axe du temps : aujourd’hui, puis demain, l’année prochaine, dans dix ans');
  const futurBlocs=svg(222,fond(222)+entetes
    +[['jouer','je','joue','ai'],['grandir','elle','grandi','a'],['aller','nous','i','ons'],['voir','tu','ver','as'],['vouloir','vous','voud','ez'],['venir','ils','viend','ont']].map(([v,a,b,c],i)=>{const y=31+i*31;return T(10,y+17,v,12,'#4A4658','start')+fleche(62,y+12,84,y+12,'#8A84A3',0,2)+trois(y,a,[b,'r',c],{x:128});}).join(''),'Six verbes au futur, avec la marque r');
  const faux=(()=>{const A=ligne(14,[['nous','nu'],['prépar','adj'],['ons','verbe']],{x:16,gap:0,fs:15,ht:28}),B=ligne(86,[['nous','nu'],['prépare','adj'],['r','circ'],['ons','verbe']],{x:16,gap:0,fs:15,ht:28});
    return svg(134,fond(134)+carte(4,4,332,60)+carte(4,70,332,60)+A.s+T(A.b[1].x,57,'ce r est dans le radical',11,'#4A4658')+B.s+T(B.b[2].x,126,'marque du futur',11,'#8A6205')+T(276,34,'présent',15,C.nom[1])+T(276,105,'futur',15,VERT),'Nous préparons est au présent, nous préparerons est au futur');})();

  // ── 11. Passé composé ──
  const compose=(()=>{const f=(y,l,v)=>{const L=ligne(y+8,l,{fs:14,ht:28,gap:6}),b=L.b;return carte(4,y,332,86)+L.s+accolade(b[1].g,b[2].d,y+52)+T((b[1].g+b[2].d)/2,y+77,v,12);};
    return svg(184,fond(184)+f(4,[['Nous','nu'],['avons','circ','auxiliaire avoir'],['chanté.','verbe','participe passé']],'un seul verbe : chanter')+f(94,[['Ma tante','nu'],['est','circ','auxiliaire être'],['venue.','verbe','participe passé']],'un seul verbe : venir'),'Le passé composé : un auxiliaire et un participe passé');})();
  const maisonEtre=svg(226,fond(226,'#E6F2FA')+r(0,196,340,30,'#CFE3B4')+r(112,84,116,112,'#FBF3DF',S)+p('M100 84L170 34L240 84Z','#A65B45',S)+`<path d="M112 140H228M170 84V140" stroke="#4A4036" stroke-width="1.5"/>`+T(170,72,'être',16,'#fff')
    +T(141,102,'naître',12)+emoji(141,130,'👶',18)+T(199,102,'devenir',12)+emoji(199,130,'🌱',18)+T(170,158,'rester',12)+T(170,176,'mourir',12)
    +r(112,160,14,36,'#6B4A2B',S)+r(214,160,14,36,'#6B4A2B',S)
    +fleche(16,186,108,186,'#2F5E9E',0,3)+['arriver','venir','revenir','entrer'].map((a,i)=>T(58,122+i*17,a,13,C.nom[1])).join('')+fleche(232,186,326,186,ROUGE,0,3)+['sortir','partir','aller'].map((a,i)=>T(284,139+i*17,a,13,ROUGE)).join('')
    +fleche(238,70,262,112,'#6B3FA0',-14,3)+T(292,82,'tomber',13,'#6B3FA0')+T(58,210,'vers la maison',11)+T(284,210,'hors de la maison',11),'Une maison avec douze verbes qui utilisent l’auxiliaire être');
  const accordEtre=(()=>{const A=ligne(40,[['Les','det'],['filles','nom','sujet'],['sont','circ','être'],['tombé'+h('es'),'verbe']],{x:16,fs:14,ht:28}),B=ligne(121,[['Elles','nom','sujet'],['ont','circ','avoir'],['chanté.','verbe']],{x:16,fs:14,ht:28});
    return svg(172,fond(172)+carte(4,4,332,82,'#EFF8ED')+carte(4,90,332,78,'#FDF1EF')+arc(A.b[1].x,A.b[3].x,38,14,VERT)+T(A.b[2].x,19,'féminin pluriel',11,VERT)+A.s+ok(258,48)+T(290,52,'accord',12,VERT)+T(284,68,'avec le sujet',11,'#4A4658')
      +arc(B.b[0].x,B.b[2].x,119,12,'#8A84A3','stroke-dasharray="4 4"')+non((B.b[0].x+B.b[2].x)/2,106)+B.s+T(276,134,'pas d’accord',12,ROUGE)+T(276,149,'avec le sujet',11,'#4A4658'),'Avec être, le participe s’accorde avec le sujet ; avec avoir, non');})();

  // ── 12. Formation des mots ──
  const briques=(()=>{const f=(y,l,m,s1,e)=>{const L=ligne(y+10,l.map((a,i)=>[a,['circ','adj','verbe'][i],['préfixe','radical','suffixe'][i]]),{x:14,fs:17,ht:32,gap:4,pad:9});return carte(4,y,332,98)+L.s+fleche(L.b[2].d+6,y+26,L.b[2].d+26,y+26,'#6A6480',0,2)+T((L.b[2].d+30+332)/2,y+31,m,14)+T(156,y+82,s1,11.5,'#4A4658')+emoji(312,y+86,e,24);};
    return svg(208,fond(208)+f(4,['em','barqu','er'],'embarquer','monter dans une barque ou un bateau','⛵')+f(106,['in','lav','able'],'inlavable','qu’on ne peut pas laver','👕'),'Embarquer et inlavable découpés en préfixe, radical et suffixe');})();
  const suffixes=svg(206,fond(206)+[['lent','adjectif','-eur','lent'+h('eur'),'nom'],['lent','adjectif','-ment','lente'+h('ment'),'adverbe'],['laver','verbe','-able','lav'+h('able'),'adjectif'],['pomme','nom','-ier','pomm'+h('ier'),'nom : un arbre']].map(([a,b,c,d,e],i)=>{const y=4+i*50;return carte(4,y,332,46)+T(46,y+20,a,14)+T(46,y+37,b,11,'#4A4658')+fleche(86,y+23,112,y+23,'#6A6480',0,2)+p(`M116 ${y+9}H172L186 ${y+23}L172 ${y+37}H116Z`,'#F9CFC8',S)+T(146,y+28,c,14)+fleche(190,y+23,212,y+23,'#6A6480',0,2)+T(272,y+20,d,14)+T(272,y+37,e,11,'#4A4658');}).join(''),'Quatre mots transformés par un suffixe');
  const famille=svg(230,fond(230,'#EAF4FB')+r(0,172,340,58,'#C9A67A')+p('M158 176Q164 130 154 92H186Q176 130 182 176Q200 182 214 196Q188 188 176 190Q172 204 170 212Q168 204 164 190Q150 188 126 196Q140 182 158 176Z','#8A5E3A',S)+`<path d="M160 120Q120 116 86 128M180 120Q220 116 254 128M162 98Q130 80 90 66M178 98Q210 80 250 66" fill="none" stroke="#8A5E3A" stroke-width="7" stroke-linecap="round"/>`
    +[[82,54,`${h('terr')}ain`],[258,54,`${h('terr')}estre`],[78,128,`en${h('terr')}er`],[262,128,`sou${h('terr')}ain`]].map(([x,y,a])=>`<ellipse cx="${x}" cy="${y}" rx="66" ry="25" fill="#9CCB8C" stroke="#3A7D44" stroke-width="1.5"/>`+T(x,y+5,a,15)).join('')+`<ellipse cx="170" cy="82" rx="26" ry="20" fill="#9CCB8C" stroke="#3A7D44" stroke-width="1.5"/>`
    +r(118,198,104,26,'#FFF6DC',S+' rx="6"')+T(170,216,`${h('terr')}e`,15)+T(56,216,'le radical',11.5,'#3A2A1A'),'Un arbre : le mot terre aux racines, quatre mots de la famille sur les branches');

  // ── 13. Sens des mots ──
  // Petit panneau titré ; les textes de d (repère du panneau) sont replacés dans le repère du dessin.
  const panneau=(x,y,w,ht,f,d,a,b)=>{let tx='';const dd=d.replace(/<text x="([\d.]+)" y="([\d.]+)"([^]*?<\/text>)/g,(_,X,Y,z)=>{tx+=`<text x="${+X+x}" y="${+Y+y}"${z}`;return '';});
    return `<g transform="translate(${x} ${y})">${r(0,0,w,ht,f,'rx="8"')}${dd}</g>`+tx+T(x+w/2,y+ht-(b?19:8),a,12)+(b?T(x+w/2,y+ht-6,b,11,'#4A4658'):'');};
  const oeil=p('M44 42Q82 8 120 42Q82 76 44 42Z','#fff',S)+'<circle cx="82" cy="42" r="15" fill="#4F86AA"/><circle cx="82" cy="42" r="7" fill="#2B2B3A"/><circle cx="87" cy="37" r="3" fill="#fff"/>';
  const vue=svg(228,fond(228)+panneau(4,4,163,108,'#E3EDFA',oeil,'une bonne vue','bien voir')
    +panneau(173,4,163,108,'#FFF8E3',r(12,8,139,62,'#CFE9F7')+'<circle cx="116" cy="26" r="10" fill="#F2C230"/>'+r(12,40,139,30,'#5A9CC8')+p('M12 70V36Q40 30 54 70Z','#7FA35E')+p('M84 52H108L102 60H90Z','#8A5E3A',S)+p('M96 50V30L108 48Z','#fff',S)+r(12,8,139,62,'none',S),'une belle vue sur la mer','un paysage')
    +panneau(4,116,163,108,'#E4F3DC',perso(24,72,'#6A7FB5')+bulle(44,10,50,28)+emoji(69,31,'👍',15)+perso(144,72,'#B3563B')+`<g transform="translate(168 0) scale(-1 1)">${bulle(44,44,50,28)}</g>`+emoji(99,65,'👎',15),'un point de vue','une opinion')
    +panneau(173,116,163,108,'#F6E6DA',r(12,8,139,62,'#CFE9F7')+r(12,34,139,36,'#A9C58B')+p('M56 70L80 34H83L107 70Z','#8B8376')+'<path d="M81.5 36V42M81.5 47V54M81.5 60V70" stroke="#fff" stroke-width="2"/>'+r(12,8,139,62,'none',S),'à perte de vue','très loin'),'Quatre sens du mot vue');
  const tete=(x,cou)=>p(`M${x-20} 74V122Q${x-52} 126 ${x-56} 146H${x+56}Q${x+52} 126 ${x+20} 122V74Z`,cou,S)+p(`M${x-56} 146Q${x-52} 128 ${x-26} 124Q${x} 138 ${x+26} 124Q${x+52} 128 ${x+56} 146Z`,'#6A7FB5',S)+`<circle cx="${x}" cy="54" r="32" fill="#E8BE98" stroke="#4A4036" stroke-width="1.5"/>`+p(`M${x-32} 52Q${x-34} 18 ${x} 20Q${x+34} 18 ${x+32} 52Q${x+18} 34 ${x} 36Q${x-18} 34 ${x-32} 52Z`,'#5A3A22')+`<circle cx="${x-11}" cy="52" r="3" fill="#2B2B3A"/><circle cx="${x+11}" cy="52" r="3" fill="#2B2B3A"/>`;
  const gorge=svg(192,fond(192)+carte(4,4,163,184,'#FFF8E3')+carte(173,4,163,184,'#E3EDFA')+tete(86,'#E8BE98')+`<ellipse cx="86" cy="70" rx="8" ry="6" fill="#7A2B22"/>`+emoji(86,114,'🐱',26)+T(86,166,'les mots : un chat',11.5)+T(86,180,'dans la gorge',11.5)
    +tete(236,'#F0A58F')+`<path d="M228 71Q236 65 244 71" fill="none" stroke="#7A2B22" stroke-width="2.5"/>`+bulle(284,46,48,26)+T(308,63,'kof kof',10.5)+T(254,166,'le sens figuré :',11.5)+T(254,180,'être enroué',12.5,ROUGE),'Avoir un chat dans la gorge : l’image et le sens figuré');
  const homonymes=svg(156,fond(156)+[['un ver','#F6E6DA',p('M12 52Q20 30 32 46T54 42Q62 34 66 46','none','stroke="#C4705E" stroke-width="10" stroke-linecap="round"')+'<circle cx="65" cy="43" r="1.8" fill="#2B2B3A"/>','un animal'],['un verre','#E3EDFA',p('M26 20H54L50 64H30Z','#fff',S)+p('M28 38H52L50 62H30Z','#8EC5E8')+p('M26 20H54L50 64H30Z','none',S),'pour boire'],['vert','#FFFDF3',p('M14 58Q10 36 28 24Q42 20 62 20Q64 50 44 60Q30 66 14 58Z','#3F9A4A',S)+'<path d="M12 64Q34 50 56 26" stroke="#2F6239" stroke-width="2" fill="none"/>','une couleur'],['vers','#F3ECFB',fleche(8,44,42,44,ROUGE,0,3)+maison(50,38,22,18),'une direction']].map(([a,c,d,b],i)=>panneau(4+i*84,38,80,114,c,d,a,b)).join('')+T(170,24,'🔊 on entend toujours le même son',13),'Ver, verre, vert et vers se prononcent pareil');

  // ── 14. Orthographe ──
  const balance=(x,pente,a,b)=>{const d=pente*12;return `<path d="M${x} 46V118M${x-22} 118H${x+22}" stroke="#6A6480" stroke-width="5" stroke-linecap="round"/><path d="M${x-52} ${46+d}L${x+52} ${46-d}" stroke="#6A6480" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="46" r="6" fill="#F2C230" stroke="#4A4036"/>`+[[x-52,46+d,a],[x+52,46-d,b]].map(([X,y,m],i)=>`<path d="M${X} ${y}L${X-27} ${y+32}M${X} ${y}L${X+27} ${y+32}" stroke="#6A6480" stroke-width="1.5"/>`+p(`M${X-28} ${y+32}H${X+28}Q${X+18} ${y+44} ${X} ${y+44}Q${X-18} ${y+44} ${X-26} ${y+32}Z`,'#D8D4E6',S)+T(X,y+29,m,i?11:17)).join('');};
  const homophones=svg(204,fond(204)+carte(4,4,163,196,'#EFF8ED')+carte(173,4,163,196,'#FDF1EF')+T(85,24,`Il ${h('a')} faim.`,14)+T(254,24,`Il va ${h('à')} Nice.`,14)+balance(85,0,'a','avait')+balance(254,1,'à','avait')
    +T(85,142,'Il avait faim.',12.5)+ok(24,138)+T(254,142,'Il va avait Nice.',12)+non(190,138)+T(85,164,'« avait » va bien :',11.5,'#4A4658')+T(85,186,'j’écris a (avoir)',13,VERT)+T(254,164,'« avait » ne va pas :',11.5,'#4A4658')+T(254,186,'j’écris à',13,ROUGE),'Une balance compare a et avait, puis à et avait');
  const poison=svg(172,fond(172)+carte(4,4,163,164,'#F3ECFB')+carte(173,4,163,164,'#E3EDFA')
    +r(74,16,22,10,'#8A5E3A',S)+p('M77 26H93V36Q110 42 110 56V76H60V56Q60 42 77 36Z','#A67BD0',S)+r(67,50,36,20,'#fff',S)+emoji(85,66,'☠️',14)
    +p('M208 50Q236 20 276 44L300 28V72L276 56Q236 80 208 50Z','#F08A3C',S)+'<circle cx="226" cy="46" r="3.5" fill="#2B2B3A"/><path d="M246 38Q252 50 246 62M260 40Q266 50 260 60" fill="none" stroke="#B4631A" stroke-width="2"/>'
    +T(85,106,`poi${h('s')}on`,20)+T(254,106,`poi${h('ss')}on`,20)+T(85,130,'un seul s entre',11.5)+T(85,144,'deux voyelles',11.5)+T(254,130,'deux s entre',11.5)+T(254,144,'deux voyelles',11.5)+T(85,162,'son [z]',13,ROUGE)+T(254,162,'son [s]',13,ROUGE),'Poison avec un s se dit z, poisson avec deux s se dit s');
  const muettes=svg(190,fond(190)+T(72,18,'lettre muette',11.5,'#4A4658')+T(256,18,'ici, je l’entends',11.5,'#4A4658')+[['lai'+h('d'),'lai'+h('d')+'eur'],['den'+h('t'),'den'+h('t')+'iste'],['gri'+h('s'),'gri'+h('s')+'e'],['gran'+h('d'),'gran'+h('d')+'e']].map(([a,b],i)=>{const y=26+i*41;return carte(4,y,332,36)+T(72,y+24,a,16)+emoji(30,y+24,'🤫',15)+fleche(206,y+18,126,y+18,'#3A7D44',0,2.5)+T(164,y+13,'m’aide',10.5,VERT)+T(250,y+24,b,16)+emoji(312,y+24,'🔊',15);}).join(''),'Quatre mots avec une lettre muette et le mot qui aide à la trouver');

  // ── 15. Lecture ──
  const lg=(x,y,w,c='#8A84A3')=>r(x,y,w,3.5,c,'rx="1.5"');
  const pages=(()=>{const pg=(x,y,d,a,b)=>carte(x,y,163,140)+T(x+82,y+17,a,13)+r(x+26,y+24,112,86,'#FFFEF8',S)+`<g transform="translate(${x+26} ${y+24})">${d}</g>`+T(x+82,y+129,b,10.5,'#4A4658');
    return svg(292,fond(292)
      +pg(4,4,[8,15,22,29].map((y,i)=>lg(i?8:16,y,i===3?60:i?96:88)).join('')+[42,49,56,63,70].map((y,i)=>lg(i?8:16,y,i===4?44:i?96:88)).join(''),'le récit','des paragraphes')
      +pg(173,4,[0,1].map(k=>[0,1,2,3].map(i=>lg(20,10+k*38+i*7.5,[52,64,46,58][i])).join('')).join('')+`<path d="M92 9v27M92 47v27" stroke="${ROUGE}" stroke-width="2"/>`,'le poème','des vers, des strophes')
      +pg(4,148,[['LE ROI',10],['LE FOU',36],['LE ROI',62]].map(([a,y],i)=>T(8,y+5,a,9.5,ROUGE,'start')+lg(46,y,i===1?50:56)+lg(8,y+9,i===2?50:84)).join(''),'le théâtre','un nom avant la réplique')
      +pg(173,148,r(8,7,72,6,'#2F5E9E','rx="2"')+lg(8,20,42)+lg(8,27,42)+lg(8,34,42)+lg(8,41,30)+r(58,18,46,30,'#CFE9F7',S)+p('M60 47L74 27L84 39L90 32L102 47Z','#7FA35E')+lg(62,52,38,'#B4631A')+r(8,60,54,5,'#2F5E9E','rx="2"')+lg(8,70,96)+lg(8,77,80),'le documentaire','sous-titres, images, légendes'),'Quatre mises en page : récit, poème, théâtre, documentaire');})();
  const iceberg=svg(262,r(0,0,340,136,'#DDEFFA')+r(0,136,340,126,'#3F7FAE')+p('M44 136L70 66L112 24L176 12L238 26L282 70L300 136Z','#fff',S)+p('M28 136H314L320 176L282 226L200 250L120 246L54 220L20 174Z','#CFE6F4',S)+`<path d="M0 136Q12 131 24 136M318 136Q330 131 340 136" fill="none" stroke="#fff" stroke-width="3"/>`
    +T(172,40,'explicite : c’est écrit',12,ROUGE)+emoji(122,72,'☂️',24)+emoji(224,72,'👢',24)+T(118,94,'Nour secoue',11.5)+T(118,109,'son parapluie.',11.5)+T(226,94,'Ses bottes',11.5)+T(226,109,'sont trempées.',11.5)
    +fleche(124,116,150,178,ROUGE,0,2.5)+fleche(220,116,194,178,ROUGE,0,2.5)+T(172,156,'indices',11,'#4A4658')+T(172,198,'Il pleut dehors.',15)+T(172,222,'implicite : je devine',12,ROUGE),'Un iceberg : ce qui est écrit est au-dessus de l’eau, ce qui est implicite est sous l’eau');

  // ── 16. Écriture ──
  const dragon=(x,y)=>grand(x,y,1,p('M-30 20Q-54 18 -60 2Q-44 10 -26 4Q-22 -14 0 -14Q20 -14 24 4Q28 20 14 24H-22Z','#5FA35A',S)+p('M14 0Q16 -26 30 -30L34 -38L38 -30Q54 -28 52 -18Q50 -12 36 -12Q32 2 24 10Z','#5FA35A',S)+p('M-14 -12L-26 -36L-6 -28L6 -34L4 -12Z','#E8A23C',S)+'<circle cx="40" cy="-23" r="2.5" fill="#2B2B3A"/>'+r(-20,20,8,12,'#5FA35A',S)+r(4,20,8,12,'#5FA35A',S));
  const coherent=(()=>{const o={x:14,fs:12.5,pad:5,gap:1,ht:23},A=ligne(64,[['Un matin,','circ'],['le dragon','nom'],['sort de sa grotte.','nu']],o),B=ligne(104,[['Il','nom'],['a faim.','nu']],{...o,x:74}),D=ligne(144,[['Soudain,','circ'],['la grosse bête','nom'],['voit un village.','nu']],o);
    return svg(206,fond(206)+r(0,0,340,54,'#EAF4FB')+r(0,46,340,8,'#CFE3B4')+p('M8 50V24Q26 2 48 24V50Z','#8B8376',S)+p('M18 50V34Q28 22 38 34V50Z','#3A342C')+grand(112,30,.6,dragon(0,0))+[238,266,294].map(x=>maison(x,34,18,13)).join('')+A.s+B.s+D.s
      +fleche(B.b[0].x,103,A.b[1].x-10,89,C.nom[1],0,2)+fleche(D.b[1].x-10,143,B.b[0].x+4,129,C.nom[1],0,2)
      +r(14,182,14,14,C.circ[0],`stroke="${C.circ[1]}"`)+T(34,193,'mots qui relient',11,'#4A4658','start')+r(152,182,14,14,C.nom[0],`stroke="${C.nom[1]}"`)+T(172,193,'reprises : c’est le dragon',11,'#4A4658','start'),'Trois phrases reliées par des mots de liaison et des reprises');})();
  const dialogue=(()=>{const l=[['Le gardien demanda','nu'],[':','circ'],['«','adj'],['Avez-vous un billet','nu'],['?','verbe'],['»','adj']],L=ligne(78,l,{fs:12.5,pad:5,gap:1,ht:26}),b=L.b;
    return svg(138,fond(138,'#FFF8E3')+perso(60,66,'#3F4A66','chapeau')+bulle(88,10,148,30)+T(162,30,'Avez-vous un billet ?',12)+emoji(280,46,'🎫',28)+L.s+[1,2,4,5].map((k,i)=>num(i+1,b[k].x+[-5,5,-7,2][i],120)).join(''),'La phrase Le gardien demanda, avec sa ponctuation numérotée');})();

  // ── 17. Culture littéraire ──
  const poucet=svg(206,fond(206,'#EEF6E6')+[14,52,326].map((x,i)=>grand(x,58-i%2*8,2,arbre(0,0))).join('')+[92,120,148,176,204,232].map((x,i)=>perso(x,76,['#8C6B3F','#6A7FB5','#7A7F55','#8C6B3F','#5B7285','#7A7F55'][i])).join('')+grand(266,76,.62,perso(0,0,'#C5352B','bonnet'))+fleche(266,22,266,40,ROUGE,0,2.5)+T(266,16,'le Petit Poucet',11.5,ROUGE)
    +[['sa qualité','la ruse','🧠','#E4F3DC'],['sa faiblesse','il est petit','📏','#FFF1C9'],['sa motivation','sauver sa famille','❤️','#F8E1CF']].map(([a,b,e,c],i)=>r(4+i*112,92,108,108,c,'rx="8" stroke="#D5D0E4"')+emoji(58+i*112,126,e,24)+T(58+i*112,156,a,12)+T(58+i*112,176,b,11.5,'#4A4658')).join(''),'Le Petit Poucet et ses frères, avec sa qualité, sa faiblesse et sa motivation');
  const citrouille=(x,y)=>`<ellipse cx="${x-12}" cy="${y}" rx="12" ry="15" fill="#EE8A2C" stroke="#4A4036" stroke-width="1.5"/><ellipse cx="${x+12}" cy="${y}" rx="12" ry="15" fill="#EE8A2C" stroke="#4A4036" stroke-width="1.5"/><ellipse cx="${x}" cy="${y}" rx="11" ry="16" fill="#F29A44" stroke="#4A4036" stroke-width="1.5"/>`+r(x-2,y-23,5,8,'#4F8A45',S);
  const carrosse=(x,y)=>p(`M${x-26} ${y-4}Q${x-26} ${y-30} ${x} ${y-32}Q${x+26} ${y-30} ${x+26} ${y-4}Q${x+18} ${y+10} ${x} ${y+10}Q${x-18} ${y+10} ${x-26} ${y-4}Z`,'#F2C230',S)+r(x-9,y-22,18,16,'#DDEFFA',S)+[x-17,x+17].map(X=>`<circle cx="${X}" cy="${y+13}" r="8" fill="#fff" stroke="#8A6205" stroke-width="2.5"/><path d="M${X-8} ${y+13}h16M${X} ${y+5}v16" stroke="#8A6205" stroke-width="1.5"/>`).join('')+`<circle cx="${x}" cy="${y-35}" r="4" fill="#E0533F" stroke="#4A4036"/>`;
  const merveilleux=svg(196,fond(196)+carte(4,4,163,188,'#FFF8E3')+carte(173,4,163,188,'#2F3557')+T(85,24,'merveilleux',14)+T(254,24,'étrange',14,'#fff')
    +citrouille(38,84)+carrosse(132,84)+fleche(66,84,100,84,ROUGE,0,2.5)+emoji(83,70,'✨',20)+T(85,130,'Une fée change la',11)+T(85,144,'citrouille en carrosse.',11)+T(85,168,'« C’est normal. »',12.5,VERT)+T(85,182,'tout le monde l’accepte',10.5,'#4A4658')
    +r(222,36,30,74,'#7A5230',S)+`<circle cx="237" cy="53" r="11" fill="#FFF8E3" stroke="#4A4036" stroke-width="1.5"/><path d="M237 53V45M237 53L242 57" stroke="#2B2B3A" stroke-width="2"/><path d="M229 45L236 51L232 56L240 62" fill="none" stroke="${ROUGE}" stroke-width="1.5"/>`+r(229,70,16,32,'#4A2F1A')+`<path d="M237 70V90" stroke="#F2C230" stroke-width="2"/><circle cx="237" cy="92" r="4" fill="#F2C230"/>`+T(290,58,'DONG',12,'#F2C230')+T(290,74,'treize',12,'#fff')+T(290,88,'coups !',12,'#fff')
    +T(254,130,'La nuit, une horloge',11,'#fff')+T(254,144,'cassée sonne 13 coups.',11,'#fff')+T(254,168,'« Que se passe-t-il ? »',12.5,'#FFD98A')+T(254,182,'les personnages doutent',10.5,'#fff'),'Le merveilleux avec la citrouille changée en carrosse, l’étrange avec l’horloge cassée');
  const course=svg(190,r(0,0,340,190,'#DDEFFA')+r(0,62,340,128,'#CFE3B4')+r(0,76,340,38,'#E2CFA3')+`<path d="M0 95H266" stroke="#fff" stroke-width="2" stroke-dasharray="8 6"/>`+Array.from({length:10},(_,i)=>r(270+i%2*6,76+Math.floor(i/2)*7.6,6,7.6,i%4===0||i%4===3?'#2B2B3A':'#fff')+r(270+(1-i%2)*6,76+Math.floor(i/2)*7.6,6,7.6,i%4===0||i%4===3?'#fff':'#2B2B3A')).join('')+T(276,70,'arrivée',11.5)
    +`<g transform="translate(606 0) scale(-1 1)">${emoji(298,106,'🐢',28)}</g>`+emoji(324,70,'🏆',18)+`<g transform="translate(360 0) scale(-1 1)">${emoji(180,106,'🐇',26)}</g>`+`<path d="M138 88h16M132 96h18M138 104h16" stroke="#8A6D3A" stroke-width="2"/>`
    +T(64,24,'elle part à temps',11.5,VERT)+emoji(64,50,'🐢',20)+T(206,24,'il part trop tard',11.5,ROUGE)+emoji(206,50,'🐇',20)
    +r(20,128,300,52,'#FFF6DC',S+' rx="8"')+T(170,149,'la morale : la leçon de l’histoire',12,'#4A4658')+T(170,169,'Mieux vaut s’y prendre à temps.',13.5,ROUGE),'La tortue franchit la ligne d’arrivée avant le lièvre');

  // ── 18. Poésie ──
  const quatrain=svg(186,fond(186,'#FFFDF3')+T(170,18,'4 vers = 1 strophe : un quatrain',12,'#4A4658')+[['Le vent se promène au jard'+h('in')+',','A'],['Il feuillette un livre d’im'+h('ages')+',','B'],['Il ébouriffe le vieux p'+h('in'),'A'],['Et fait danser tous les feuill'+h('ages')+'.','B']].map(([a,b],i)=>{const y=46+i*36;return r(6,y-18,262,28,i%2?'#E3EDFA':'#FFE7A3','rx="6"')+T(20,y+1,i+1,12,'#4A4658')+T(34,y+1,a,12.5,'#2B2B3A','start')+T(282,y+2,b,16,i%2?C.nom[1]:'#8A6205');}).join('')
    +`<path d="M293 42H312V114H293" fill="none" stroke="#A87B0A" stroke-width="2.5"/><path d="M293 78H328V150H293" fill="none" stroke="#2F5E9E" stroke-width="2.5" stroke-dasharray="5 3"/>`+T(170,178,'1 ligne = 1 vers',11.5,'#4A4658'),'Un quatrain avec ses vers numérotés et ses rimes croisées A B A B');
  const rimes=svg(166,fond(166)+[['suivies','AABB'],['croisées','ABAB'],['embrassées','ABBA']].map(([a,l],k)=>{const x=4+k*113;const a1=[...l],paires=['A','B'].map(c=>a1.map((z,i)=>z===c?i:-1).filter(i=>i>=0));return carte(x,4,106,158)+T(x+53,22,a,12.5)+a1.map((c,i)=>r(x+8,34+i*31,38,8,'#D5D0E4','rx="3"')+r(x+52,27+i*31,22,22,c==='A'?'#FFE7A3':'#CFE0F7',`rx="5" stroke="${c==='A'?'#A87B0A':'#2F5E9E'}" stroke-width="1.5"`)+T(x+63,43+i*31,c,14)).join('')
      +paires.map((q,i)=>{const X=l==='AABB'?88:l==='ABAB'?(i?98:86):(i?84:98);return `<path d="M${x+76} ${38+q[0]*31}H${x+X}V${38+q[1]*31}H${x+76}" fill="none" stroke="${i?'#2F5E9E':'#A87B0A'}" stroke-width="2.5" ${i?'stroke-dasharray="5 3"':''}/>`;}).join('');}).join(''),'Rimes suivies A A B B, croisées A B A B, embrassées A B B A');
  const serpent=svg(150,fond(150,'#EEF6E6')+r(0,118,340,32,'#CFE3B4')+p('M22 78Q56 18 96 62T172 62T248 62Q270 84 292 62','none','stroke="#8CC07A" stroke-width="30" stroke-linecap="round"')+`<ellipse cx="302" cy="52" rx="23" ry="17" fill="#8CC07A"/><circle cx="308" cy="46" r="3" fill="#2B2B3A"/><path d="M324 54h9l5 -4M333 54l5 4" fill="none" stroke="${ROUGE}" stroke-width="2"/>`
    +`<path id="francais-cm1-serpent-trace" d="M22 82Q56 22 96 66T172 66T248 66Q270 88 292 66" fill="none"/><text font-size="17" font-weight="800" fill="#23402A"><textPath href="#francais-cm1-serpent-trace" startOffset="3">Le ${h('s')}erpent ${h('s')}iffle ${h('s')}ous les ${h('s')}aules.</textPath></text>`+T(170,138,'Un son qui revient : sss… sss…',12.5),'Un vers écrit en forme de serpent, avec le son s qui se répète');

  // ── 19. Mots des matières ──
  const matieres=svg(244,fond(244)+panneau(4,4,163,116,'#E3EDFA',T(64,34,'3',24)+r(48,42,32,3,'#2B2B3A')+T(64,68,'4',24,ROUGE)+fleche(112,60,80,60,ROUGE,0,2.5)+T(136,64,'en bas',11,ROUGE),'dénominateur','mathématiques')
    +panneau(173,4,163,116,'#E3EDFA',`<path d="M36 42H128M82 8V80" stroke="#2F5E9E" stroke-width="3"/><path d="M82 30H94V42" fill="none" stroke="${ROUGE}" stroke-width="2.5"/>`+T(122,26,'angle droit',10.5,ROUGE),'perpendiculaires','mathématiques')
    +panneau(4,124,163,116,'#E4F3DC',p('M8 76V66H52L56 44H94L98 66L120 14L136 40L142 32L156 76Z','#A9C58B',S)+p('M112 32L120 14L131 32L125 29L120 34L116 29Z','#fff')+T(30,60,'plaine',10)+T(75,38,'plateau',10)+T(99,12,'montagne',10,'#2B2B3A','end'),'relief','géographie')
    +panneau(173,124,163,116,'#E4F3DC',r(8,10,147,68,'#8EC5E8')+p('M8 10H70Q92 24 78 42T92 78H8Z','#CFE3B4')+p('M70 10Q92 24 78 42T92 78','none',`stroke="#E9C97A" stroke-width="9"`)+T(38,48,'terre',11)+T(124,48,'mer',11)+fleche(122,24,92,24,ROUGE,0,2.5),'littoral','géographie'),'Quatre mots de matières dessinés');
  const deuxSens=svg(244,fond(244)+T(8,18,'« échelle »',13,ROUGE,'start')+T(8,140,'« volume »',13,ROUGE,'start')
    +panneau(4,26,163,92,'#E4F3DC',r(34,8,96,46,'#CFE6F4',S)+p('M44 14Q70 8 86 22T122 28Q120 48 92 46T48 44Q36 30 44 14Z','#E6DFC8',S)+`<path d="M62 61H102M62 57v8M102 57v8" stroke="${ROUGE}" stroke-width="2"/>`+T(121,65,'1 km',10.5,ROUGE),'celle d’une carte')
    +panneau(173,26,163,92,'#FFF8E3','<path d="M66 68L74 6M96 68L90 6M67.5 58H94.5M69 46H93M70.6 34H92M72 22H91M73 12H90.5" stroke="#8A5E3A" stroke-width="4" stroke-linecap="round"/>','pour grimper')
    +panneau(4,148,163,92,'#E3EDFA',p('M56 26L74 12H112L94 26Z','#CFE0F7',S)+r(56,26,38,38,'#9CC3E6',S)+p('M94 26L112 12V50L94 64Z','#6FA0D0',S),'place dans l’espace')
    +panneau(173,148,163,92,'#F3ECFB',p('M46 30H58L76 14V62L58 46H46Z','#6A6480',S)+'<path d="M84 28Q90 38 84 48M93 21Q104 38 93 55M103 14Q118 38 103 62" fill="none" stroke="#6B3FA0" stroke-width="3" stroke-linecap="round"/>','force du son'),'Deux sens du mot échelle et deux sens du mot volume');
  const boite=svg(200,fond(200)+T(290,24,'générique',11.5,ROUGE)+fleche(258,24,226,30,ROUGE,0,2)+p('M24 84L52 56H288L316 84Z','#C79A66',S)+r(24,84,292,108,'#E3BE8E',S)+r(118,20,104,26,'#FFF6DC',S+' rx="5"')+T(170,38,'siège',16)+`<path d="M170 46V70" stroke="#8A5E3A" stroke-width="2"/>`
    +`<g stroke="#4A4036" stroke-width="1.5" stroke-linejoin="round">${r(42,120,34,7,'#B3563B')}${r(46,127,5,26,'#8A5E3A')}${r(67,127,5,26,'#8A5E3A')}${r(100,126,64,7,'#4F8A45')}${r(106,133,6,20,'#8A5E3A')}${r(152,133,6,20,'#8A5E3A')}${r(190,96,6,57,'#8A5E3A')}${r(190,96,6,24,'#6A7FB5')}${r(190,124,32,7,'#6A7FB5')}${r(215,131,6,22,'#8A5E3A')}${p('M246 104Q246 96 254 96H290Q298 96 298 104V126H246Z','#8C6BB0')}${r(242,120,12,32,'#A98BC8')}${r(290,120,12,32,'#A98BC8')}${r(254,128,36,18,'#A98BC8')}</g>`
    +[[59,'tabouret'],[132,'banc'],[206,'chaise'],[272,'fauteuil']].map(([x,a])=>T(x,172,a,12)).join('')+T(170,187,'mots particuliers',11,'#5A3A14'),'Une boîte étiquetée siège contient un tabouret, un banc, une chaise et un fauteuil');

  // ── 20. Écrire pour apprendre ──
  const s2=s=>`<tspan text-decoration="underline" fill="${VERT}">${s}</tspan>`;
  const tri=svg(222,fond(222)+T(154,18,'Comment vit le hérisson ?',13.5)+emoji(292,22,'🦔',24)+[['Il vit dans les '+s2('haies')+' et les '+s2('jardins')+'.',1],['Tout le monde le trouve mignon.',0],['Il mange des '+s2('insectes')+' et des '+s2('vers de terre')+'.',1],['Il '+s2('dort')+' pendant l’'+s2('hiver')+'.',1]].map(([a,v],i)=>{const y=32+i*25;return r(6,y,328,22,v?'#EFF8ED':'#F1EEF0','rx="5"')+(v?ok(19,y+11):non(19,y+11))+T(36,y+15,a,12,v?'#2B2B3A':'#6A6480','start');}).join('')+fleche(170,134,170,150,'#4A4658')
    +[['Lieu','haies','jardins'],['Nourriture','insectes','vers de terre'],['Hiver','il dort','']].map(([a,b,c],i)=>r(6+i*110,154,108,20,'#3A7D44','stroke="#fff"')+T(60+i*110,168,a,12,'#fff')+r(6+i*110,174,108,42,'#fff','stroke="#3A7D44"')+T(60+i*110,191,b,12)+(c?T(60+i*110,207,c,12):'')).join(''),'On garde les phrases qui répondent à la question, puis on range les mots-clés dans un tableau');
  const avis=svg(206,fond(206)+r(232,4,104,198,'#DDEFFA','rx="8"')+r(232,164,104,38,'#CFE3B4')+'<circle cx="312" cy="28" r="12" fill="#F2C230"/><path d="M300 42L292 50M312 46V56M296 30H286" stroke="#F2C230" stroke-width="3"/><ellipse cx="268" cy="176" rx="32" ry="8" fill="#7FA35E"/>'+grand(276,132,3.4,arbre(0,0))+perso(252,178,'#B3563B')+T(284,196,'de l’ombre',11.5)
    +[['mon idée','Je pense que','la cour a besoin d’arbres,','#FFE7A3'],['ma raison','parce qu’ils donnent','de l’ombre.','#CDEBC9'],['un exemple','Par exemple, en juin, il n’y a','aucun coin frais pour jouer.','#CFE0F7']].map(([a,b,c,f],i)=>{const y=4+i*69;return r(4,y,220,60,f,S+' rx="8"')+T(14,y+17,(i+1)+'. '+a,12,ROUGE,'start')+T(14,y+34,b,12,'#2B2B3A','start')+T(14,y+50,c,12,'#2B2B3A','start')+(i<2?p(`M104 ${y+60}H124L114 ${y+69}Z`,'#4A4036'):'');}).join(''),'Expliquer un point de vue : mon idée, ma raison, un exemple');
  const ameliorer=(()=>{const o={x:10,fs:13,gap:4,pad:5,ht:25},y=[20,68,116,164],A=ligne(y[0],[['Le chien','nom'],['aboie.','verbe']],o),B=ligne(y[1],[['Le','nom'],['gros','adj'],['chien','nom'],['aboie','verbe'],['dans la cour.','circ']],o),D=ligne(y[2],[['Dans la cour,','circ'],['le gros chien','nom'],['aboie.','verbe']],o),F=ligne(y[3],[['Dans la cour,','circ'],['le gros chien','nom'],['grogne.','verbe']],o);
    return svg(196,fond(196)+T(12,14,'au départ',11,ROUGE,'start')+T(12,62,'j’ajoute',11,ROUGE,'start')+T(12,110,'je déplace',11,ROUGE,'start')+T(12,158,'je remplace',11,ROUGE,'start')+A.s+B.s+D.s+F.s+fleche(B.b[4].x,94,D.b[0].x+22,114,'#A87B0A',0,2.2)+fleche(D.b[2].x,142,F.b[2].x,162,ROUGE,0,2.2)+grand(290,44,1,emoji(0,0,'🐕',30)),'La phrase Le chien aboie s’améliore en trois étapes');})();

  const f=(id,titre,avant,svg,o={})=>({id:'francais-cm1-'+id,titre,avant,svg,...o});
  return {
    'phrases-cm1':[
      f('types','Trois types de phrases','Les trois types de phrases',types),
      f('train','Un seul type, puis des formes','Les formes : négative et exclamative',train,{note:'Une seule locomotive : le type. On peut accrocher un wagon, deux wagons ou aucun : les formes.'}),
      f('machine-phrases','La machine à transformer','Transformer une phrase',machine,{note:'Ce qui a changé est en rouge et souligné.'})],
    'classes-cm1':[
      f('nature-fonction','Même nature, autre fonction','Nature et fonction',nf),
      f('variable','Variable ou invariable ?','Les mots invariables',variable),
      f('natures','La classe de chaque mot','Trouver la classe d\'un mot',natures,{note:'« Cette » est un déterminant démonstratif.'})],
    'sujet-verbe-cm1':[
      f('cest-qui','Encadrer le sujet','Trouver le groupe sujet',cestqui),
      f('noyau-verbe','Le nom noyau commande le verbe','L\'accord du verbe',noyau),
      f('plusieurs-sujets','Plusieurs sujets, un pronom','Plusieurs sujets',sujets)],
    'groupe-nominal-cm1':[
      f('constructions','Trois façons de construire un groupe nominal','Les trois constructions',constr),
      f('nom-noyau','J’enlève pour trouver le noyau','Trouver le nom noyau',tourGrise),
      f('grand-homme','La place change le sens','Pièges fréquents',grandHomme)],
    'accord-gn-cm1':[
      f('ours','Un groupe, quatre écritures','La chaîne d\'accords',ours,{note:'Les marques ajoutées sont en rouge et soulignées. « Ours » finit déjà par -s : il ne change pas au pluriel.'}),
      f('pluriels','La fabrique du pluriel','Le pluriel',pluriel,{note:'« Bijou » est l’un des sept noms en -ou qui prennent un -x.'}),
      f('chaine-accords','Le nom donne son genre et son nombre','Exemple résolu',maisons)],
    'complements-cm1':[
      f('deplacer','Il bouge ou il reste ?','Deux sortes de compléments',deplacer),
      f('cod-coi','Lien direct ou petit pont','Le complément d\'objet indirect',pont,{note:'Pour le COI, un petit mot (à, au, aux, de, du, des) fait le pont entre le verbe et la suite.'}),
      f('analyse','Une phrase analysée pas à pas','Analyser une phrase',parc,{legende:['Je cherche le verbe conjugué : lancent','Qui lance ? Le sujet : les enfants','Je peux le déplacer et le supprimer : groupe circonstanciel','Ils lancent quoi ? Sans petit mot : COD']})],
    'pronoms-cm1':[
      f('remplacer','Le pronom évite de répéter','À quoi sert un pronom',tortue),
      f('personnes','Qui parle ? De qui parle-t-on ?','Pronoms sujets et pronoms compléments',personnes),
      f('sujet-complement','Chaque pronom prend sa place','Remplacer un groupe sujet',chienMoutons,{note:'« Les » est au pluriel, mais le verbe reste au singulier : il suit le sujet « il ».'})],
    'present-cm1':[
      f('usages-present','Le présent sur l’axe du temps','Quand l\'utiliser',usages),
      f('radical','Un radical, six personnes','Radical et terminaison',radical),
      f('radical-change','La lettre qui change','Les verbes en -er dont le radical change',radChange)],
    'imparfait-cm1':[
      f('duree','Une action qui durait','Quand l\'utiliser',duree),
      f('recette-imparfait','Fabriquer un imparfait','Comment le former',recette),
      f('marques-imparfait','Deux marques dans la terminaison','Les terminaisons',marques)],
    'futur-cm1':[
      f('axe-futur','Ce qui se passera plus tard','Quand l\'utiliser',futurAxe,{note:'Les distances ne sont pas à l’échelle.'}),
      f('blocs-futur','Toujours un r au milieu','Comment le former',futurBlocs),
      f('faux-futur','Quel r faut-il regarder ?','Repérer un futur',faux)],
    'passe-compose-cm1':[
      f('deux-mots','Deux mots pour un seul verbe','Comment est-il composé',compose),
      f('maison-etre','La maison du verbe être','Avoir ou être',maisonEtre),
      f('accord-etre','Accord ou pas accord ?','L\'accord avec être',accordEtre)],
    'formation-mots-cm1':[
      f('briques','Des mots en trois morceaux','Les mots se construisent',briques),
      f('suffixes','Le suffixe transforme le mot','Les suffixes courants',suffixes),
      f('famille-terre','L’arbre de la famille « terre »','Les familles de mots',famille)],
    'sens-mots-cm1':[
      f('vue','Un mot, quatre sens','Un mot, plusieurs sens',vue),
      f('chat-gorge','Avoir un chat dans la gorge','Sens propre et sens figuré',gorge),
      f('homonymes','Quatre homonymes','Homonymes',homonymes)],
    'orthographe-mots-cm1':[
      f('balance','« a » ou « à » ? Le test de la balance','Les homophones grammaticaux',homophones),
      f('poison','Poison ou poisson ?','Des lettres qui changent de son',poison),
      f('lettre-muette','Un mot de la famille donne la lettre','Trouver une lettre muette',muettes)],
    'lecture-cm1':[
      f('pages','La forme de la page est un indice','Reconnaître les genres',pages),
      f('iceberg','Ce qui est écrit, ce qui se devine','Explicite et implicite',iceberg,{note:'Comme un iceberg, un texte a une partie visible et une partie cachée.'})],
    'ecriture-cm1':[
      f('etapes','De l’idée au texte','Les étapes',etapes([['1. Préparer','💡','Je note mes idées en liste.','#8A6205'],['2. Organiser','🗂️','Une idée principale par paragraphe.','#8A6205'],['3. Écrire au brouillon','✏️','J’écris une ligne sur deux.'],['4. Améliorer','🔁','J’ajoute, j’enlève, je déplace, je remplace.'],['5. Recopier','📄','Au propre, avec une écriture lisible.','#2F7D3A']])),
      f('dragon','Des phrases qui s’enchaînent','Un texte cohérent',coherent),
      f('dialogue','Écrire les paroles de quelqu’un','La ponctuation',dialogue,{legende:['Les deux-points annoncent les paroles','Les guillemets s’ouvrent','Le point d’interrogation termine la question','Les guillemets se ferment']})],
    'culture-litteraire-cm1':[
      f('poucet','Un petit héros','Héroïnes et héros',poucet),
      f('merveilleux','Merveilleux ou étrange ?','Le merveilleux et l\'étrange',merveilleux),
      f('tortue-lievre','Le Lièvre et la Tortue','La morale',course)],
    'poesie-cm1':[
      f('quatrain','Un quatrain vu de près','Un exemple',quatrain),
      f('rimes','Trois façons de ranger les rimes','Les sortes de rimes',rimes),
      f('serpent','Jouer avec la forme et les sons','Le poète joue avec les mots',serpent,{note:'Les mots dessinent un serpent, comme dans un calligramme.'})],
    'vocabulaire-matieres-cm1':[
      f('matieres','Des mots précis en images','Chaque matière a ses mots',matieres),
      f('deux-sens','Un mot, deux sens','Le même mot dans deux matières',deuxSens),
      f('boite-sieges','La boîte à mots','Ranger les mots',boite)],
    'ecrire-apprendre-cm1':[
      f('tri','Trier pour répondre','Repérer et trier',tri),
      f('point-de-vue','Un point de vue en trois temps','Expliquer un point de vue',avis),
      f('ameliorer','Une phrase qui grandit','Améliorer une phrase',ameliorer)],
  };
})();
