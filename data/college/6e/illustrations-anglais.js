// Illustrations du cours de 6e (anglais) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['anglais-6e']=(function(){
  const {svg,r,p,num,S,maison,fleche,emoji,perso,arbre,xy,monde}=ILLU;
  const zone=(...a)=>ILLU.zone(...a).replace(/stroke-width="\.3"/g,'stroke-width=".06"');   // frontières fines sur les cartes agrandies

  // ── Outils locaux ──
  // Largeur des lettres (police du site, en centièmes de la taille), pour placer les mots côte à côte.
  const LG={};[[26,'i.,:!’'],[28,'j '],[30,'I'],[34,'l'],[38,'fJ'],[40,'t'],[42,'r'],[44,'-'],[46,'?'],[48,'cz'],[50,'s'],[52,'«»'],[54,'evy'],[56,'akxF'],[58,'ouL'],[60,'bdhnpqEß'],[62,'gZ'],[64,'STY'],[66,'P'],[68,'CKX'],[70,'BR'],[72,'V'],[74,'GU'],[76,'AN'],[78,'DH…'],[80,'OQ'],[86,'w'],[88,'mMœ'],[112,'W']].forEach(([w,l])=>[...l].forEach(c=>LG[c]=w));
  const larg=(s,fs)=>[...s.replace(/<[^>]*>/g,'')].reduce((n,c)=>n+(LG[c]||LG[c.normalize('NFD')[0]]||56),0)*fs/100;
  const ROUGE='#B3261E',VERT='#2F6239',BLEU='#2F5E9E',GRIS='#4A4658',NOIR='#2B2B3A';
  const T=(x,y,s,fs=12,coul=NOIR,anc='middle',o='')=>`<text x="${x}" y="${y}" text-anchor="${anc}" font-size="${fs}" font-weight="800" fill="${coul}" ${o}>${s}</text>`;
  const h=s=>`<tspan fill="${ROUGE}" text-decoration="underline">${s}</tspan>`;
  const C={verbe:['#F9CFC8','#B3261E'],nom:['#CFE0F7','#2F5E9E'],adj:['#CDEBC9','#2F6239'],jaune:['#FFE7A3','#7A5A05'],mauve:['#E2D0F5','#6B3FA0'],rien:['#fff','#8A84A3'],nu:['none','#4A4658']};
  // Rangée de mots encadrés : [[texte, couleur, étiquette]]. Rend le SVG (s) et la position de chaque mot (b).
  const ligne=(y,l,{fs=14,gap=6,pad=7,ht=26,x,cx=170}={})=>{
    const ws=l.map(([a,,e])=>Math.max(larg(a,fs)+2*pad,e?larg(e,10.5)+4:0));
    let X=x??cx-(ws.reduce((a,b)=>a+b,0)+gap*(l.length-1))/2;const b=[];let s='';
    l.forEach(([a,c='rien',e],i)=>{const w=ws[i],m=+(X+w/2).toFixed(1),[f,st]=C[c];
      s+=(c==='nu'?'':r(X.toFixed(1),y,w.toFixed(1),ht,f,`rx="5" stroke="${st}" stroke-width="1.5"`))+T(m,y+ht/2+fs*.35,a,fs)+(e?T(m,y+ht+13,e,10.5,c==='rien'?GRIS:st):'');
      b.push({x:m,g:+X.toFixed(1),d:+(X+w).toFixed(1),y,bas:y+ht});X+=w+gap;});
    return {s,b};};
  const fond=(ht,c='#F6F4FC')=>r(0,0,340,ht,c);
  const carte=(x,y,w,ht,f='#fff',c='#D5D0E4')=>r(x,y,w,ht,f,`rx="8" stroke="${c}" stroke-width="1.5"`);
  const arc=(x1,x2,y,ha=14,coul=ROUGE)=>fleche(x1,y,x2,y,coul,x2>x1?-ha:ha,2.2);
  const trait=(d,c='#4A4036',e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,q,f,o='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`;
  const oval=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const grand=(x,y,k,d)=>`<g transform="translate(${x} ${y}) scale(${k})">${d}</g>`;
  const ok=(x,y)=>rond(x,y,9,'#2F7D3A')+trait(`M${x-4} ${y}L${x-1} ${y+4}L${x+5} ${y-4}`,'#fff',2.5);
  const non=(x,y)=>rond(x,y,9,ROUGE)+trait(`M${x-4} ${y-4}L${x+4} ${y+4}M${x+4} ${y-4}L${x-4} ${y+4}`,'#fff',2.5);
  const fille=(x,y,c='#8A5FA8')=>p(`M${x-10} ${y-20}V${y-38}Q${x-9} ${y-48} ${x} ${y-47}Q${x+9} ${y-48} ${x+10} ${y-38}V${y-20}Z`,'#5A3A22')+perso(x,y,c);
  const polar=(x,y,R,deg)=>[+(x+R*Math.sin(deg*Math.PI/180)).toFixed(1),+(y-R*Math.cos(deg*Math.PI/180)).toFixed(1)];
  // Horloge à l'heure H:M (aiguilles exactes). teinte : deux demi-cadrans colorés.
  const horloge=(x,y,R,H,M,teinte)=>{let s=rond(x,y,R,'#fff');
    if(teinte) s+=p(`M${x} ${y-R}A${R} ${R} 0 0 1 ${x} ${y+R}Z`,teinte[0])+p(`M${x} ${y-R}A${R} ${R} 0 0 0 ${x} ${y+R}Z`,teinte[1]);
    s+=rond(x,y,R,'none','stroke="#4A4036" stroke-width="2.5"');
    for(let i=1;i<=12;i++){const a=i*30,[u,v]=polar(x,y,R,a),[w,z]=polar(x,y,R-4,a),[q,k]=polar(x,y,R-12,a);s+=trait(`M${u} ${v}L${w} ${z}`,'#4A4036',1.5)+T(q,k+4,i,11);}
    const [a,b]=polar(x,y,R*.45,H%12*30+M/2),[c,d]=polar(x,y,R*.7,M*6);
    return s+trait(`M${x} ${y}L${a} ${b}`,NOIR,4.5)+trait(`M${x} ${y}L${c} ${d}`,ROUGE,2.8)+rond(x,y,3.5,NOIR);};
  // Fournitures, dessinées autour de (x,y), environ 56 x 40.
  const OBJ={
    stylo:`<g transform="rotate(-25)">${r(-24,-4,36,8,'#2F5E9E',S+' rx="2"')}${r(-28,-4,6,8,'#1F3F70',S)}${r(-22,-7,16,3,'#1F3F70')}${p('M12 -4L24 0L12 4Z','#D8D8E0',S)}</g>`,
    crayon:`<g transform="rotate(-25)">${r(-26,-4,38,8,'#F2C230',S)}${r(-30,-4,6,8,'#E38A8A',S)}${p('M12 -4L25 0L12 4Z','#F1D9B5',S)}${p('M20 -1.5L25 0L20 1.5Z',NOIR)}</g>`,
    gomme:`<g transform="rotate(-12)">${r(-20,-10,40,20,'#fff',S+' rx="3"')}${r(-20,-10,24,20,'#5A8FC8',S)}</g>`,
    regle:r(-34,-8,68,16,'#F7E3A1',S)+trait([...Array(13)].map((_,i)=>`M${-30+i*5} -8v${i%2?5:8}`).join(''),'#4A4036',1),
    ciseaux:trait('M-6 2L24 -14M-6 -2L24 14','#7D8794',4)+rond(-15,8,7,'none',`stroke="${ROUGE}" stroke-width="4"`)+rond(-15,-8,7,'none',`stroke="${ROUGE}" stroke-width="4"`)+rond(4,0,2,NOIR),
    colle:r(-8,-4,16,24,'#F2C230',S+' rx="2"')+r(-6,-14,12,10,'#fff',S)+r(-8,4,16,8,'#2F7D3A'),
    cahier:r(-17,-21,34,42,'#4F8A45',S+' rx="2"')+r(-17,-21,6,42,'#2F6239',S)+r(-6,-13,18,10,'#fff',S),
    trousse:r(-29,-12,58,26,'#8A5FA8',S+' rx="9"')+trait('M-24 -5H22','#F2C230',2.5,'stroke-dasharray="3 3"')+r(20,-7,10,5,'#F2C230',S),
    taille:p('M-15 -11L15 -7V7L-15 11Z','#AEB6C2',S)+p('M-8 -5L10 -3V3L-8 5Z','#5E6675')+rond(-1,0,2.2,'#fff')};
  const obj=(n,x,y,k=1)=>grand(x,y,k,OBJ[n]);
  const livre=(x,y,c='#2F5E9E',k=1)=>grand(x,y,k,r(-13,-18,26,36,c,S+' rx="2"')+r(-13,-18,5,36,'#00000033')+r(-4,-11,13,7,'#fff'));

  // ── Se présenter ──
  const jour=svg(160,r(0,0,114,112,'#FFE9B8')+r(114,0,112,112,'#CFE6F4')+r(226,0,114,112,'#3F4A78')+rond(52,90,15,'#F2A230')+rond(190,30,17,'#F2C230')+rond(290,34,13,'#F4F1DC')+rond(296,30,11,'#3F4A78')+[[246,20],[262,48],[320,62],[240,74]].map(([x,y])=>rond(x,y,1.8,'#fff')).join('')
    +trait('M52 68Q80 22 160 24','#B4631A',2,'stroke-dasharray="4 4"')+r(0,92,226,20,'#9CC07C')+r(226,92,114,20,'#4D6A4A')+[[78,98],[136,98],[266,98]].map(([x,y])=>maison(x,y-10,26,18)).join('')
    +T(57,130,'Good morning',13)+T(170,130,'Good afternoon',13)+T(283,130,'Good evening',13)+T(57,148,'le matin',11.5,GRIS)+T(170,148,'l’après-midi',11.5,GRIS)+T(283,148,'le soir',11.5,GRIS),'Le soleil se lève : Good morning. Il est haut : Good afternoon. Il fait nuit : Good evening');
  const teenty=(()=>{const col=(x,n,c)=>{let s='';for(let i=0;i<n;i++)s+=r(x,112-i*10,14,8,c,'stroke="#4A4036"');return s;},g=(s)=>`<tspan font-size="20" fill="${ROUGE}">${s}</tspan>`;
    return svg(186,fond(186)+carte(4,4,163,178)+carte(173,4,163,178)+col(60,10,'#9CC3E6')+col(82,3,'#F2C230')+T(132,80,'13',26)+col(188,10,'#9CC3E6')+col(208,10,'#9CC3E6')+col(228,10,'#9CC3E6')+T(296,80,'30',26)
      +T(85,146,`thir${g('TEEN')}`,14)+T(254,146,`${g('THIR')}ty`,14)+T(85,168,'on appuie sur la fin',11,GRIS)+T(254,168,'on appuie sur le début',11,GRIS),'13 : une dizaine et trois unités, accent sur la fin. 30 : trois dizaines, accent sur le début');})();

  // ── Be, have got ──
  const inversion=(()=>{const a=ligne(28,[['She','nom','sujet'],['is','verbe','verbe be'],['twelve.']],{fs:17,ht:30,gap:12}),b=ligne(118,[['Is','verbe','verbe be'],['she','nom','sujet'],['twelve?']],{fs:17,ht:30,gap:12});
    return svg(170,fond(170)+T(8,18,'Affirmation',11.5,GRIS,'start')+T(8,108,'Question',11.5,GRIS,'start')+a.s+b.s+fleche(a.b[0].x,75,b.b[1].x,114,BLEU)+fleche(a.b[1].x,75,b.b[0].x,114,ROUGE),'She is twelve devient Is she twelve : le sujet et le verbe échangent leur place');})();
  const chat=(x,y,k=1,c='#33313D')=>grand(x,y,k,trait('M17 -6Q34 -8 29 -26',c,5)+oval(0,-13,19,13,c)+rond(-16,-27,11,c)+p('M-26 -32L-25 -44L-17 -37ZM-14 -37L-7 -44L-6 -31Z',c)+rond(-20,-28,1.8,'#F2E27A')+rond(-12,-28,1.8,'#F2E27A')+r(-14,-5,5,10,c)+r(8,-5,5,10,c));
  const adjectif=(()=>{const a=ligne(20,[['un'],['chat','nom','nom'],['noir','adj','adjectif']],{fs:16,ht:28,gap:10,cx:125}),b=ligne(100,[['a'],['black','adj','adjectif'],['cat','nom','nom']],{fs:16,ht:28,gap:10,cx:125}),c=ligne(158,[['two'],['black','adj','jamais de -s'],[`cat${h('s')}`,'nom','pluriel']],{fs:16,ht:28,gap:10,cx:125});
    return svg(206,fond(206)+a.s+b.s+c.s+fleche(a.b[1].x,64,b.b[2].x,96,BLEU)+fleche(a.b[2].x,64,b.b[1].x,96,VERT)+chat(286,120,1.1)+chat(254,190,.85)+chat(308,190,.85),'un chat noir se dit a black cat : l’adjectif passe avant le nom. Au pluriel, two black cats');})();

  // ── Famille ──
  const hisher=(()=>{const f=(y,en,fr,fig,q)=>{const a=ligne(y+36,en,{fs:15,ht:27,cx:192}),b=ligne(y+88,fr,{fs:13,ht:23,cx:192});
      return carte(4,y,332,132)+fig+T(32,y+92,q,11,GRIS)+a.s+b.s+arc(a.b[2].x,a.b[0].x,y+33,11)+arc(b.b[2].x,b.b[3].x,y+114,-7,GRIS)+T(66,y+16,'anglais',10.5,ROUGE,'start')+T(66,y+84,'français',10.5,GRIS,'start');};
    return svg(276,fond(276)+f(4,[['Tom','nom'],['and','nu'],['his','verbe'],['sister']],[['Tom','nu'],['et','nu'],['sa'],['sœur']],perso(32,80,'#3F6FA8'),'garçon')+f(140,[['Emma','nom'],['and','nu'],['her','verbe'],['brother']],[['Emma','nu'],['et','nu'],['son'],['frère']],fille(32,216),'fille'),'his renvoie à Tom, un garçon ; her renvoie à Emma, une fille. En français, sa et son dépendent de sœur et de frère');})();
  const genitif=(()=>{const a=ligne(14,[['le chien','adj','objet possédé'],['de'],['Paul','nom','possesseur']],{fs:15,ht:27,gap:10}),b=ligne(98,[['Paul','nom','possesseur'],['’s','verbe'],['dog','adj','objet possédé']],{fs:15,ht:27,gap:10});
    return svg(242,fond(242)+a.s+b.s+fleche(a.b[0].x,58,b.b[2].x,94,VERT)+fleche(a.b[2].x,58,b.b[0].x,94,BLEU)+carte(4,152,163,86)+carte(173,152,163,86)
      +perso(62,214)+emoji(108,214,'🐕',28)+trait('M75 203Q84 210 94 200',ROUGE,1.8)+T(85,232,`Paul${h('’s')} dog`,13)
      +perso(206,214,'#4F8A45')+fille(234,214)+maison(272,190,36,24)+T(254,232,`my parents${h('’')} house`,13),'le chien de Paul se dit Paul’s dog : le possesseur passe devant. My parents’ house : la maison de mes parents');})();

  // ── Pluriels, maison ──
  const proche=(()=>{const f=(y,n,a,b)=>{let pr='',lo='';for(let i=0;i<n;i++){pr+=livre(96+i*17-(n-1)*8,y+38,'#2F5E9E',.9);lo+=livre(272+i*17-(n-1)*8,y+38,'#2F5E9E',.9);}
      return carte(4,y,332,96)+perso(34,y+62,'#4F8A45')+pr+lo+fleche(49,y+42,n>1?66:80,y+42,ROUGE)+fleche(46,y+24,n>1?240:255,y+24,GRIS,-10,2,'stroke-dasharray="4 4"')+T(96,y+84,a,14)+T(272,y+84,b,14);};
    return svg(222,fond(222)+T(96,16,'proche',12,GRIS)+T(272,16,'loin',12,GRIS)+f(24,1,`${h('this')} book`,`${h('that')} book`)+f(124,3,`${h('these')} books`,`${h('those')} books`),'this et these pour ce qui est proche, that et those pour ce qui est loin');})();
  const prepositions=(()=>{const boite=(x,y,w=34,ht=30)=>r(x,y-ht,w,ht,'#D9A766',S)+trait(`M${x+w/2} ${y-ht}v${ht}`,'#A87838',3),bal=(x,y)=>rond(x,y,9,ROUGE,S),table=(x,y)=>r(x,y-32,56,6,'#A87838',S)+r(x+4,y-26,5,26,'#8A5E3A',S)+r(x+47,y-26,5,26,'#8A5E3A',S),
      chaise=(x,y,s)=>trait(`M${x-s*9} ${y-38}V${y}M${x-s*9} ${y-18}H${x+s*9}V${y}`,'#8A5E3A',4.5);
    const l=[['in','dans',r(37,24,34,10,'#8A5E3A',S)+bal(54,26)+r(37,32,34,26,'#D9A766',S)],['on','sur',table(26,58)+bal(54,17)],['under','sous',table(26,58)+bal(54,49)],['next to','à côté de',boite(28,58)+bal(74,49)],['between','entre',boite(8,58,30)+bal(54,49)+boite(70,58,30)],['in front of','devant',boite(37,56,34,32)+bal(54,55)],['behind','derrière',bal(67,24)+boite(37,58,34,32)],['above','au-dessus de',table(26,58)+bal(54,10)+trait('M54 21v3',GRIS,1.5)],['opposite','en face de',chaise(28,58,1)+chaise(80,58,-1)+trait('M44 42h20',GRIS,2,'stroke-dasharray="3 4"')]];
    return svg(300,fond(300)+l.map(([a,b,d],i)=>{const x=5+i%3*112,y=4+Math.floor(i/3)*99;return carte(x,y,106,94)+`<g transform="translate(${x-1} ${y+2})">${trait('M10 58H98','#B9B3CC',1.5)}${d}</g>`+T(x+53,y+75,a,13,ROUGE)+T(x+53,y+89,b,11,GRIS);}).join(''),'Neuf dessins de prépositions : où est la balle par rapport à la boîte, à la table');})();

  // ── Présent simple ──
  const le_s=(()=>{const a=ligne(12,[['She','nom'],[`play${h('s')}`,'verbe'],['tennis.']],{fs:16,ht:28,x:66}),b=ligne(76,[['She','nom'],[`doe${h('s')}n’t`,'jaune'],['play','verbe'],['tennis.']],{fs:16,ht:28,x:66}),c=ligne(140,[[`Doe${h('s')}`,'jaune'],['she','nom'],['play','verbe'],['tennis?']],{fs:16,ht:28,x:66});
    return svg(182,fond(182)+a.s+b.s+c.s+[['+',31],['−',95],['?',159]].map(([s,y])=>rond(30,y-5,14,'#fff',`stroke="${GRIS}" stroke-width="2"`)+T(30,y+1,s,17)).join('')+fleche(a.b[1].x+18,42,b.b[1].x+2,73)+fleche(b.b[1].x-6,106,c.b[0].x+14,137),'Le s de plays passe sur does : She doesn’t play, Does she play');})();
  const frequence=(()=>{const l=['always|toujours','usually|d’habitude','often|souvent','sometimes|parfois','rarely|rarement','never|jamais'];
    const a=ligne(172,[['I'],['often','jaune'],['play','verbe','verbe'],['football.']],{x:62,fs:14}),b=ligne(222,[['I'],['am','verbe','be'],['never','jaune'],['late.']],{x:62,fs:14});
    return svg(266,fond(266)+carte(4,4,332,152)+l.map((s,i)=>{const [e,f]=s.split('|'),y=10+i*24;return T(12,y+15,e,13,NOIR,'start')+r(160,y+3,120,14,'#ECE9F4','rx="4"')+(i<5?r(160,y+3,120-24*i,14,BLEU,'rx="4"'):'')+T(92,y+15,f,10.5,GRIS,'start');}).join('')+T(308,25,'100 %',12)+T(308,145,'0 %',12)+a.s+b.s+T(8,190,'avant',12,ROUGE,'start')+T(8,240,'après',12,ROUGE,'start'),'Du plus fréquent, always, au moins fréquent, never. L’adverbe se place avant le verbe, mais après be');})();

  // ── Be + -ing ──
  const habitude=(()=>{let cal='';'MTWTFSS'.split('').forEach((j,i)=>{const x=44+i*36;cal+=T(x+18,46,j,11,i===5?ROUGE:GRIS);for(let k=0;k<3;k++)cal+=r(x+1,51+k*22,34,20,i===5?'#FFE7A3':'#F1EFF7','rx="3"')+(i===5?emoji(x+18,66+k*22,'⚽',14):'');});
    return svg(258,fond(258)+carte(4,4,332,126)+T(170,24,`I ${h('play')} football on Saturdays.`,14)+cal+carte(4,136,332,118)+T(170,158,`I${h('’m')} play${h('ing')} football now.`,14)+fleche(20,218,322,218,GRIS)+r(110,211,120,14,'#F2A230',S+' rx="6"')+emoji(140,204,'⚽',20)+trait('M170 188V230',ROUGE,3)+T(170,183,'now',12,ROUGE)+T(60,240,'avant',11,GRIS)+T(170,246,'action en cours',11.5)+T(280,240,'après',11,GRIS),'Présent simple : le football revient chaque samedi. Be et ing : l’action est en cours maintenant');})();
  const parc=(()=>{const roue=(x,y)=>rond(x,y,15,'none','stroke="#33313D" stroke-width="3"')+rond(x,y,2,'#33313D');
    return svg(210,r(0,0,340,90,'#BFE0F4')+rond(300,26,15,'#F2C230')+r(0,80,340,130,'#A9CF86')+[[30,.9],[70,1.2],[110,.9],[225,1.1],[265,.9]].map(([x,k])=>grand(x,80,k*1.5,arbre(0,0))).join('')
      +p('M0 166H340V190H0Z','#E3D6B4')
      +roue(56,164)+roue(112,164)+trait('M56 164L72 138H100L112 164M72 138L84 164H56M84 164L100 138M100 138L96 128H106',ROUGE,3)+r(66,133,14,4,'#33313D','rx="2"')
      +trait('M74 132L90 146L84 164','#3A4A78',6)+trait('M74 132L82 106','#3F6FA8',11)+trait('M82 110L101 128','#3F6FA8',5)+rond(85,92,9,'#E8BE98','stroke="#4A4036" stroke-width="1.5"')+p('M75 91Q75 81 85 81Q95 81 95 90Q87 86 75 91Z','#5A3A22')
      +grand(212,186,1.25,fille(0,0,'#B4631A'))+grand(310,186,1.25,fille(0,0,'#8A5FA8'))+emoji(262,188,'🐕',34)
      +num(1,148,66)+num(2,170,197)+num(3,24,118)+num(4,262,138),'Un parc au soleil : des arbres au fond, un garçon à vélo à gauche, deux filles et un chien à droite');})();

  // ── Can, must ──
  const modal=(()=>{const s=['I','She','They'];
    return svg(194,fond(194)+s.map((a,i)=>r(14,14+i*36,62,27,C.nom[0],`rx="5" stroke="${C.nom[1]}" stroke-width="1.5"`)+T(45,33+i*36,a,15)+fleche(80,27+i*36,124,58+i*5,GRIS)).join('')+r(128,46,72,34,C.jaune[0],`rx="6" stroke="${C.jaune[1]}" stroke-width="2"`)+T(164,69,'can',18)+fleche(204,63,232,63,GRIS)+r(236,46,90,34,C.verbe[0],`rx="6" stroke="${C.verbe[1]}" stroke-width="2"`)+T(281,69,'swim',18)+T(164,97,'jamais de -s',11,C.jaune[1])+T(281,97,'base verbale',11,ROUGE)+emoji(281,38,'🏊',28)
      +carte(4,126,332,62)+ok(24,142)+T(40,147,'She can swim.',13.5,NOIR,'start')+non(24,172)+T(40,177,`She can${h('s')} swim.`,13.5,NOIR,'start')+non(178,172)+T(194,177,`She can ${h('to')} swim.`,13.5,NOIR,'start'),'Après I, She ou They, can ne change pas et il est suivi de la base verbale');})();
  const panneaux=(()=>{const c=[57,170,283];
    return svg(176,fond(176)+[0,1,2].map(i=>carte(4+i*112,4,108,168)).join('')
      +rond(57,56,38,BLEU,'stroke="#fff" stroke-width="3"')+p('M45 34L31 42L36 55L42 52V80H72V52L78 55L83 42L69 34L57 42Z','#fff')+p('M54 43H60L59 49L62 66L57 72L52 66L55 49Z',ROUGE)
      +rond(170,56,36,'#fff',`stroke="${ROUGE}" stroke-width="7"`)+rond(177,33,5.5,NOIR)+trait('M173 42L167 58M167 58L179 65L175 78M167 58L161 70H149M173 44L183 53L190 48M172 44L160 46L156 54',NOIR,5)+trait('M145 31L195 81',ROUGE,6)
      +r(247,20,72,72,'#2F7D3A','rx="10" stroke="#fff" stroke-width="3"')+obj('stylo',283,56,1.15)
      +[['You must','wear a uniform.','obligation',BLEU],['You mustn’t','run.','interdiction',ROUGE],['You can','use my pen.','permission',VERT]].map(([a,b,d,k],i)=>T(c[i],116,a,13.5,k)+T(c[i],133,b,12.5)+T(c[i],158,d,11.5,GRIS)).join(''),'Trois panneaux : obligation avec must, interdiction avec mustn’t, permission avec can');})();

  // ── Heure et dates ──
  const cadran=svg(262,fond(262)+horloge(170,128,72,3,0,['#FFE7A3','#CFE0F7'])+T(197,108,'past',14,C.jaune[1])+T(137,106,'to',14,BLEU)
    +T(170,46,'three o’clock',12.5)+T(238,88,'ten past three',12.5,C.jaune[1],'start')+T(248,133,'quarter',12.5,C.jaune[1],'start')+T(248,148,'past three',12.5,C.jaune[1],'start')+T(170,219,'half past three',12.5)+T(102,176,'twenty to four',12.5,BLEU,'end')+T(92,126,'quarter',12.5,BLEU,'end')+T(92,141,'to four',12.5,BLEU,'end')
    +T(8,18,'31 à 59 min : avant 4 h',11.5,BLEU,'start')+T(332,18,'1 à 30 min : après 3 h',11.5,C.jaune[1],'end')+T(170,246,'On lit la place de la grande aiguille.',11.5,GRIS),'Cadran : à droite, past, les minutes après trois heures ; à gauche, to, les minutes avant quatre heures');
  const atonin=svg(206,fond(206)+r(6,6,328,194,'#DCE8F8',`rx="12" stroke="${BLEU}" stroke-width="2"`)+r(60,58,266,134,'#FFF0C4',`rx="12" stroke="${C.jaune[1]}" stroke-width="2"`)+r(128,114,190,70,'#FBDDD8',`rx="12" stroke="${ROUGE}" stroke-width="2"`)
    +T(18,36,'in',22,BLEU,'start')+T(52,28,'in May',13,NOIR,'start')+T(52,46,'mois, saison, année',11.5,GRIS,'start')
    +T(70,88,'on',22,C.jaune[1],'start')+T(110,80,'on Monday, on the 3rd of May',13,NOIR,'start')+T(110,98,'jour, date précise',11.5,GRIS,'start')
    +T(140,156,'at',22,ROUGE,'start')+T(174,146,'at 8 o’clock',13,NOIR,'start')+T(174,164,'heure',11.5,GRIS,'start')+horloge(288,149,25,8,0).replace(/<text[^]*?<\/text>/g,''),'Trois cadres emboîtés : in pour le mois, on pour le jour, at pour l’heure');

  // ── École ──
  const question=(()=>{const W=[[4,84,'mot interrogatif','mauve'],[92,62,'auxiliaire','jaune'],[158,96,'sujet','nom'],[258,78,'verbe','verbe']],L=[['Where','do','you','live?'],['What time','does','school','start?'],['When','is','your birthday?',''],['How','do','you','go to school?']];
    return svg(184,fond(184)+W.map(([x,w,t,c],i)=>T(x+w/2,18,t,i?11.5:10.5,C[c][1])+num(i+1,x+w/2,36)).join('')+L.map((l,j)=>l.map((m,i)=>{const [x,w,,c]=W[i];return m?r(x,54+j*32,w,26,C[c][0],`rx="5" stroke="${C[c][1]}" stroke-width="1.5"`)+T(x+w/2,71+j*32,m,m.length>12?11:13):r(x,54+j*32,w,26,'none','rx="5" stroke="#B9B3CC" stroke-width="1.5" stroke-dasharray="4 4"');}).join('')).join(''),'Quatre colonnes : mot interrogatif, auxiliaire, sujet, verbe. Exemple : Where do you live');})();
  const fournitures=svg(172,fond(172)+['trousse','stylo','crayon','gomme','regle','ciseaux','colle','cahier'].map((n,i)=>{const x=4+i%4*84,y=4+Math.floor(i/4)*84;return carte(x,y,80,80)+obj(n,x+42,y+47,1)+num(i+1,x+13,y+13);}).join(''),'Huit fournitures scolaires numérotées');

  // ── Nourriture ──
  const fauxamis=(()=>{let fr='';for(let i=0;i<6;i++)fr+=r(-15+i*5.4,-20-(i*7%11),5,26,'#F2C230','stroke="#A87B0A"');fr+=p('M-20 -4H20L14 24H-14Z',ROUGE,S);
    const cr=[[-14,4,-20],[12,6,15],[0,-9,0],[2,14,-8]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})">${oval(0,0,15,9,'#F5D57A','stroke="#A87B0A" stroke-width="1.5"')}${trait('M-8 -1Q0 4 8 -1','#C99A2E',1.5)}</g>`).join('');
    const col=[136,214,294],row=(y,d,l)=>carte(4,y,332,70)+grand(48,y+35,1,d)+l.map((s,i)=>T(col[i],y+40,s,i===1?16:12.5,i===1?ROUGE:NOIR)).join('');
    return svg(188,fond(188)+['français','Royaume-Uni','États-Unis'].map((s,i)=>T(col[i],22,s,11.5,GRIS)).join('')+row(34,fr,['frites','chips','French fries'])+row(110,cr,['chips','crisps','chips'])+r(172,7,84,178,'none',`rx="8" stroke="${ROUGE}" stroke-width="2"`),'Les frites se disent chips au Royaume-Uni et French fries aux États-Unis ; les chips se disent crisps au Royaume-Uni et chips aux États-Unis');})();
  const compter=(()=>{const pomme=(x,y)=>p(`M${x} ${y-10}Q${x-16} ${y-16} ${x-15} ${y+1}Q${x-12} ${y+16} ${x} ${y+12}Q${x+12} ${y+16} ${x+15} ${y+1}Q${x+16} ${y-16} ${x} ${y-10}Z`,'#CF3B2E',S)+trait(`M${x} ${y-10}q0 -6 4 -9`,'#6B4A2B',2.5);
    const pain=p('M-24 12V-4Q-32 -18 -14 -17H14Q32 -18 24 -4V12Z','#D9A25C',S)+trait('M-10 -12l5 8M2 -12l5 8','#A8703A',2),lait=p('M-12 -20L-9 20H9L12 -20Z','#EAF4FB',S)+p('M-11 -10L-9 19H9L11 -10Z','#fff',S),from=p('M-24 8L20 -12L24 8Z','#F7D04A',S)+r(-24,8,48,9,'#F2C230',S)+rond(8,1,2.6,'#C99A2E')+rond(-6,13,2.2,'#C99A2E'),eau=p('M-5 -24H5V-14Q11 -10 11 -3V22H-11V-3Q-11 -10 -5 -14Z','#BFE0F4',S)+r(-6,-28,12,6,BLEU,S)+r(-11,2,22,10,'#fff',S);
    return svg(236,fond(236)+carte(4,4,110,228)+T(59,24,'on compte',12.5,VERT)+pomme(59,62)+T(59,98,`${h('an')} apple`,13.5)+pomme(40,146)+pomme(78,146)+T(59,182,`${h('two')} apple${h('s')}`,13.5)
      +carte(120,4,216,228)+T(228,24,'on ne compte pas directement',12.5,ROUGE)+[[174,66,pain,'some','bread'],[282,66,lait,'a glass of','milk'],[174,164,from,'a slice of','cheese'],[282,164,eau,'a bottle of','water']].map(([x,y,d,a,b])=>grand(x,y,1,d)+T(x,y+38,h(a),12.5)+T(x,y+54,b,12.5)).join(''),'On compte les pommes : an apple, two apples. Pour le pain, le lait, le fromage et l’eau, on dit some bread, a glass of milk, a slice of cheese, a bottle of water');})();

  // ── Monde anglophone ──
  const pt=([x,y],s,dx=7,dy=4,a='start',c=NOIR)=>rond(x,y,3.5,ROUGE,'stroke="#fff" stroke-width="1.2"')+T(x+dx,y+dy,s,11,c,a,'stroke="#fff" stroke-width="3" paint-order="stroke"');
  const uk=zone([-11,59.2,3,49.6],{'#F0C987':['United Kingdom'],'#BFD98F':['Ireland']},pos=>{
    const l=a=>trait('M'+a.map(([x,y])=>pos(x,y).join(' ')).join('L'),'#7A4A10',2,'stroke-dasharray="4 3"'),n=(k,a,b)=>num(k,...pos(a,b));
    return l([[-3.6,54.95],[-2.5,55.25],[-2,55.75]])+l([[-3.05,53.25],[-2.95,52.8],[-3.1,52.2],[-2.7,51.65]])+n(1,-1.3,52.9)+n(2,-4.3,57.1)+n(3,-3.8,52.45)+n(4,-7,54.75)+n(5,-8.2,52.9)
      +pt(pos(-.13,51.5),'Londres',-7,4,'end')+pt(pos(-3.2,55.9),'Édimbourg',-4,-7,'end')+pt(pos(-3.2,51.5),'Cardiff',-6,14,'end')+pt(pos(-5.93,54.6),'Belfast',9,2)+pt(pos(-6.26,53.35),'Dublin',8,4);},'Carte du Royaume-Uni et de l’Irlande, avec cinq capitales');
  const mondeAnglo=(()=>{const A=[['Canada',-105,61],['USA',-100,40],['UK',-2,54,188,20],['IE',-8,53,142,34],['IN',79,22],['NG',8,9.5,160,100],['KE',38,.5,234,92],['ZA',24,-29,168,126],['AU',134,-25],['NZ',172,-42,311,149]];
    return monde({'#F0A24A':['Canada','United States of America','United Kingdom','Ireland','India','Nigeria','Kenya','South Africa','Australia','New Zealand']},A.map(([,a,b,x,y],i)=>{const q=xy(a,b);return (x?trait(`M${q[0]} ${q[1]}L${x} ${y}`,ROUGE,1.2):'')+rond(x||q[0],y||q[1],8,'#fff',`stroke="${ROUGE}" stroke-width="1.6"`)+T(x||q[0],(y||q[1])+4,i+1,11,ROUGE);}).join(''),'Carte du monde : dix pays où l’anglais est langue officielle ou très parlée');})();

  return {
    'se-presenter':[
      {id:'anglais-6e-saluer',titre:'Saluer selon le moment de la journée',avant:'Saluer et se présenter',svg:jour,note:'Pour se quitter : Goodbye! Bye! See you!'},
      {id:'anglais-6e-teen-ty',titre:'13 ou 30 ? Écoute où la voix appuie',avant:'Les nombres',svg:teenty,note:'-teen pour les nombres de 13 à 19, -ty pour les dizaines.'}],
    'be-have-got':[
      {id:'anglais-6e-be-question',titre:'Poser une question avec be : on inverse',avant:'Le verbe be',svg:inversion,note:'« Elle a douze ans » devient « A-t-elle douze ans ? ». Réponses courtes : Yes, she is. / No, she isn’t.'},
      {id:'anglais-6e-adjectif',titre:'L’adjectif passe devant le nom',avant:'Se décrire',svg:adjectif,note:'L’adjectif est invariable : seul le nom prend le -s du pluriel.'}],
    'famille-possessifs':[
      {id:'anglais-6e-his-her',titre:'his ou her ? Regarde qui possède',avant:'Le grand piège',svg:hisher,note:'En anglais, la flèche part vers le possesseur. En français, elle part vers le nom qui suit.'},
      {id:'anglais-6e-genitif',titre:'Le possesseur d’abord',avant:'Le génitif',svg:genitif,note:'Après un pluriel en -s, on ajoute seulement l’apostrophe. Le premier « le » disparaît : pas d’article devant l’objet possédé.'}],
    'pluriels-there-is':[
      {id:'anglais-6e-this-that',titre:'this, that, these, those',avant:'Les articles et les démonstratifs',svg:proche,note:'Deux questions à se poser : est-ce proche ou loin ? Y en a-t-il un ou plusieurs ?'},
      {id:'anglais-6e-prepositions',titre:'Où est la balle ?',avant:'La maison et les prépositions',svg:prepositions,note:'Pour « opposite », ce sont deux chaises placées l’une en face de l’autre.'}],
    'present-simple':[
      {id:'anglais-6e-s-voyage',titre:'Le -s de la 3e personne passe sur does',avant:'Formation',svg:le_s,note:'Avec he, she, it : quand does arrive, il prend le -s et le verbe redevient play.'},
      {id:'anglais-6e-frequence',titre:'De toujours à jamais',avant:'Les adverbes de fréquence',svg:frequence,note:'Les barres donnent un ordre, pas une mesure exacte : seuls 100 % et 0 % sont des valeurs précises.'}],
    'be-ing':[
      {id:'anglais-6e-simple-ing',titre:'Habitude ou action en cours ?',avant:'Présent simple ou be',svg:habitude,note:'En haut, trois semaines du lundi (Monday) au dimanche (Sunday) : le football revient chaque samedi.'},
      {id:'anglais-6e-image',titre:'In this picture, I can see a park.',avant:'Décrire une image',svg:parc,legende:['in the background (à l’arrière-plan) : des arbres','in the foreground (au premier plan) : three children','on the left : A boy is riding a bike.','on the right : Two girls are playing with a dog.'],note:'It’s sunny.'}],
    'can-imperatif':[
      {id:'anglais-6e-can',titre:'can ne change jamais',avant:'Can / can',svg:modal},
      {id:'anglais-6e-must',titre:'Obligation, interdiction, permission',avant:'Must / mustn',svg:panneaux,note:'Dans le cours : You mustn’t run in the corridors (dans les couloirs).'}],
    'heure-dates':[
      {id:'anglais-6e-cadran',titre:'past à droite, to à gauche',avant:'Demander et dire l’heure'.replace('’',"'"),svg:cadran,note:'À partir de la 31e minute, on compte ce qui manque pour arriver à l’heure suivante.'},
      {id:'anglais-6e-at-on-in',titre:'at, on, in : du plus précis au plus large',avant:'Les nombres ordinaux',svg:atonin}],
    'ecole':[
      {id:'anglais-6e-fournitures',titre:'Dans le cartable (schoolbag)',avant:'Le vocabulaire de l',svg:fournitures,legende:['pencil case : trousse','pen : stylo','pencil : crayon','rubber : gomme (eraser en américain)','ruler : règle','scissors : ciseaux','glue stick : bâton de colle','exercise book : cahier']},
      {id:'anglais-6e-question',titre:'L’ordre des mots dans la question',avant:'Les mots interrogatifs',svg:question,legende:['le mot interrogatif ouvre la question','l’auxiliaire : be, do, does ou can','le sujet','le verbe (la case reste vide avec be tout seul)']}],
    'nourriture':[
      {id:'anglais-6e-chips',titre:'chips : le faux ami',avant:'Le vocabulaire de la nourriture',svg:fauxamis},
      {id:'anglais-6e-denombrable',titre:'Ce qui se compte et ce qui ne se compte pas',avant:'Dénombrable ou non',svg:compter,note:'some bread : du pain. Pour compter le lait, le fromage ou l’eau, on compte les verres, les tranches ou les bouteilles.'}],
    'monde-anglophone':[
      {id:'anglais-6e-royaume-uni',titre:'Quatre nations, un royaume, et un pays voisin',avant:'Le Royaume-Uni',svg:uk,legende:['Angleterre','Écosse','pays de Galles','Irlande du Nord','République d’Irlande : un autre pays (en vert)'],note:'En orange, le Royaume-Uni (1 à 4), capitale Londres. Frontières intérieures simplifiées.'},
      {id:'anglais-6e-monde',titre:'L’anglais sur la planète',avant:'Autour du monde',svg:mondeAnglo,legende:['Canada : Ottawa','États-Unis : Washington, D.C.','Royaume-Uni : Londres','Irlande : Dublin','Inde : New Delhi','Nigeria','Kenya : Nairobi','Afrique du Sud','Australie : Canberra','Nouvelle-Zélande : Wellington'],note:'Après les deux-points : la capitale, quand le cours la donne. L’anglais est aussi parlé dans d’autres pays.'}]
  };
})();
