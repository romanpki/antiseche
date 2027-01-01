// Illustrations des cours de géographie CM2 : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['geo']=(function(){
  const {svg,r,p,num,S,arbre,maison,eglise,fleche,etiq,emoji,monde,france,xy,terre,sillons}=ILLU;
  const zone=(...a)=>ILLU.zone(...a).replace(/stroke-width="\.3"/g,'stroke-width=".08"');   // frontières fines sur les cartes agrandies

  // ── Outils du fichier ──
  const N='#2B2B3A',R='#B3261E',V='#2F6239',B='#1F4F7A',O='#7A5A08';
  const tx=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const lignes=(x,y,l,f=11,c=N,a)=>l.map((s,i)=>tx(x,y+i*(f+2.5),s,f,c,a)).join('');
  const et=(x,y,s,f='#fff',c)=>etiq(x,y,s,Math.round(s.length*6.3+10),f,c);
  const n7=(n,x,y)=>`<circle cx="${x}" cy="${y}" r="7.5" fill="#fff" stroke="${R}" stroke-width="1.6"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${R}">${n}</text>`;
  const lig=(d,c,e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const pil=(x,y,w,h,f,c)=>r(x,y,w,h,f,`rx="9"${c?` stroke="${c}" stroke-width="1.5"`:''}`);
  const gens=(x,y,c,cercle)=>(cercle?`<rect x="${x-12}" y="${y-39}" width="24" height="43" rx="8" fill="#FBE3E0" stroke="${R}" stroke-width="2"/>`:'')+rond(x,y-28,5.5,c)+p(`M${x-8} ${y}V${y-13}Q${x-8} ${y-20} ${x} ${y-20}Q${x+8} ${y-20} ${x+8} ${y-13}V${y}Z`,c);
  const heure=(x,y,a,h)=>{const g=h/12*2*Math.PI;return rond(x,y,a,'#fff','stroke="#4A4036" stroke-width="2"')+[...Array(12)].map((_,i)=>{const b=i*Math.PI/6;return lig(`M${(x+(a-4)*Math.sin(b)).toFixed(1)} ${(y-(a-4)*Math.cos(b)).toFixed(1)}L${(x+(a-1)*Math.sin(b)).toFixed(1)} ${(y-(a-1)*Math.cos(b)).toFixed(1)}`,'#4A4036',1);}).join('')+lig(`M${x} ${y}V${y-a*.72}`,'#4A4036',1.6)+lig(`M${x} ${y}L${(x+a*.5*Math.sin(g)).toFixed(1)} ${(y-a*.5*Math.cos(g)).toFixed(1)}`,R,3);};
  const antenne=(x,y,h=34)=>lig(`M${x-h*.16} ${y}L${x} ${y-h}L${x+h*.16} ${y}M${x-h*.1} ${y-h*.35}H${x+h*.1}`,'#4A4036',1.6)+lig(`M${x-5} ${y-h-5}a7 7 0 0 0 0 9M${x+5} ${y-h-5}a7 7 0 0 1 0 9M${x-9} ${y-h-8}a12 12 0 0 0 0 15M${x+9} ${y-h-8}a12 12 0 0 1 0 15`,R,1.6);
  const gratte=(x,y,w,h,c='#9FB0C8')=>r(x,y-h,w,h,c,S)+[...Array(Math.max(1,Math.floor(h/11)-1))].map((_,i)=>lig(`M${x+4} ${y-h+9+i*11}H${x+w-4}`,'#F7E9B4',3)).join('');
  const buisson=(x,y)=>p(`M${x-9} ${y}a6 6 0 0 1 2 -9a7 7 0 0 1 13 0a6 6 0 0 1 3 9Z`,'#5B9A4E','stroke="#3B6B34"');
  const herbe=(x,y)=>lig(`M${x-4} ${y}l-2 -7M${x} ${y}v-9M${x+4} ${y}l2 -7`,'#4F8A45',1.6);
  const soleil=(x,y,a)=>[...Array(10)].map((_,i)=>{const b=i*Math.PI/5;return lig(`M${(x+(a+3)*Math.cos(b)).toFixed(1)} ${(y+(a+3)*Math.sin(b)).toFixed(1)}L${(x+(a+7)*Math.cos(b)).toFixed(1)} ${(y+(a+7)*Math.sin(b)).toFixed(1)}`,'#E0A92E',2.5);}).join('')+rond(x,y,a,'#F7CF55','stroke="#C48F1C" stroke-width="1.5"');
  const gare=(x,y,w=46)=>r(x,y-24,w,24,'#F3DFC0',S)+p(`M${x-4} ${y-24}L${x+w/2} ${y-40}L${x+w+4} ${y-24}Z`,'#8A5A44',S)+rond(x+w/2,y-28,4.5,'#fff',S)+lig(`M${x+w/2} ${y-28}v-3M${x+w/2} ${y-28}h2`,'#4A4036',1)+r(x+w/2-5,y-13,10,13,'#6B4A2B');
  const ecole=(x,y)=>r(x,y-22,40,22,'#F3DFC0',S)+p(`M${x-4} ${y-22}L${x+20} ${y-36}L${x+44} ${y-22}Z`,'#9A5A48',S)+r(x+15,y-12,10,12,'#6B4A2B')+r(x+5,y-16,7,7,'#6A9CC4')+r(x+28,y-16,7,7,'#6A9CC4')+lig(`M${x+20} ${y-35}V${y-46}`,'#4A4036',1.5)+p(`M${x+20} ${y-47}l10 3.5l-10 3.5Z`,'#4C7FB0');

  // ── Cartes ──
  const EUROPE=['Norway','Sweden','Belarus','Ukraine','Poland','Austria','Hungary','Moldova','Romania','Lithuania','Latvia','Estonia','Germany','Bulgaria','Greece','Albania','Croatia','Switzerland','Luxembourg','Belgium','Netherlands','Portugal','Spain','Ireland','Italy','Denmark','United Kingdom','Iceland','Slovenia','Finland','Slovakia','Czechia','Bosnia and Herz.','Macedonia','Serbia','Montenegro','Kosovo'];
  const bouts=MONDE.France.split('M').slice(1),HEXA='M'+bouts.slice(1).join('M'),GUYANE='M'+bouts[0];
  const pays=(d,c)=>p(d,c,'stroke="#fff" stroke-width=".3"');
  const P=(a,b)=>xy(a,b);
  // Carte en vignette : coin (x,y), taille w x h, du point (lonO,latN) à lonE.
  const vign=(x,y,w,h,[lonO,latN,lonE],c,fond)=>{const [a,b]=P(lonO,latN),l=P(lonE,latN)[0]-a;return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${a} ${b} ${l.toFixed(2)} ${(l*h/w).toFixed(2)}" style="width:${w}px;height:${h}px;max-width:none;margin:0;border-radius:0">${r(a-5,b-5,l+10,l+10,'#CFE6F4')}${terre({},fond)}${c}</svg>`+r(x,y,w,h,'none','stroke="#4A4036" stroke-width="1.5"');};
  const cadre=([lonO,latN,lonE,latS],e)=>{const [a,b]=P(lonO,latN),[c,d]=P(lonE,latS);return r(a,b,(c-a).toFixed(1),(d-b).toFixed(1),'none',`stroke="${R}" stroke-width="${e}"`);};
  // Dessine des tracés du monde dans le repère agrandi d’une zone.
  const dansZone=([lonO,latN,lonE],c)=>{const [a,b]=P(lonO,latN),k=340/(P(lonE,latN)[0]-a);return `<g transform="scale(${k.toFixed(3)}) translate(${-a} ${-b})">${c}</g>`;};
  const ville=(q,a=4,c=N)=>rond(...q,a,c,'stroke="#fff" stroke-width="1.5"');
  const ligne=(l,c,e,o)=>lig('M'+l.map(q=>q.join(' ')).join('L'),c,e,o);

  // ═══ 1. Habiter ═══
  const placeFond=(x,ciel)=>r(x,24,108,104,ciel)+r(x,98,108,30,'#E0D3B8')+maison(x+8,76,26,22,'#EBD9B4','#9A5A48')+maison(x+78,72,24,26,'#E0B89A','#8A5A44')+`<g transform="translate(${x+38} 98) scale(.62)">${eglise(0,0)}</g>`;
  const place=svg(166,r(0,0,340,166,'#FBFAFF')+[['le matin',0,'#DDEFFA'],['à midi',116,'#CFE6F4'],['le soir',232,'#F6D9B8']].map(([s,x,c])=>tx(x+54,16,s,13)+placeFond(x,c)).join('')
    +[[14,R],[62,'#2F7D3A']].map(([x,c])=>r(x+2,106,30,12,'#9A6B3F',S)+[0,1,2,3].map(i=>r(x-1+i*9,92,9,8,i%2?'#fff':c,S)).join('')+lig(`M${x+1} 100V118M${x+33} 100V118`,'#4A4036',1.5)).join('')+emoji(31,111,'🍎',11)+emoji(80,111,'🥕',11)
    +[140,164,188].map((x,i)=>gens(x,124,['#4C7FB0','#A8761E','#8A5BA0'][i])+r(x-13,105,6,11,['#C5352B','#2F7D3A','#D99A2B'][i],S+' rx="2"')).join('')+fleche(202,112,220,112,R,0,2)
    +gens(252,122,'#4C6A92')+gens(274,122,'#8C4F6B')+[[300,118],[312,122],[322,115]].map(([x,y])=>rond(x,y,4.5,'#8B95A3',S)).join('')+rond(307,112,2.5,'#F2A230',S)
    +[['un marché',54],['un passage','vers l’école',170],['un jeu de boules',286]].map(a=>a.length>2?tx(a[2],144,a[0],11.5)+tx(a[2],158,a[1],11.5):tx(a[1],144,a[0],11.5)).join(''),'La même place de village le matin avec un marché, à midi avec des élèves, le soir avec des joueurs de boules');

  // Couches inclinées
  const couche=(y,f,c)=>`<g transform="translate(16 ${y}) skewX(-28)">${r(26,0,128,40,f,S)}${c}</g>`;
  const eauC=lig('M26 30Q70 34 86 18T154 8','#3F8FD0',5),routeC=lig('M50 0V40M26 14H154M120 14V40','#C0504D',3),batC=[[34,4],[60,4],[70,24],[98,26],[128,20],[136,28]].map(([x,y])=>r(x,y,11,7,'#4A4650')).join('');
  const couches=svg(232,r(0,0,340,232,'#F3F6FB')+couche(12,'#E9F4FB',eauC)+couche(66,'#FDF1E8',routeC)+couche(120,'#F4F2EA',batC)+[['les rivières',36],['les routes',90],['les bâtiments',144]].map(([s,y])=>tx(184,y,s,12,N,'start')).join('')
    +lig('M24 54V176M150 54V176','#8A8496',1.4,'stroke-dasharray="4 4"')+couche(182,'#DCEBC8',eauC+routeC+batC)+tx(184,200,'la carte complète :',12,V,'start')+tx(184,215,'les couches superposées',11,V,'start')+fleche(87,164,87,179,V,0,3),'Trois couches, rivières, routes et bâtiments, se superposent pour former une carte');

  const paysage=svg(206,r(0,0,340,206,'#DDEFFA')+p('M0 92L46 40L82 74L130 22L186 78L232 46L290 88L340 62V120H0Z','#9AA9B5',S)+p('M130 22L112 41L124 39L132 47L146 38Z','#fff')
    +p('M0 96Q90 80 170 96T340 90V150H0Z','#8DB26F')+[[18,104],[34,99],[52,104],[290,104],[308,99],[324,106]].map(a=>arbre(...a)).join('')+[[84,98,22,15],[112,94,22,18],[140,100,20,13]].map(a=>maison(...a)).join('')+gratte(178,114,20,44)+gratte(202,114,18,34)
    +p('M0 138Q100 120 190 140T340 132V206H0Z','#BFD98F')+p('M236 128Q212 152 224 170T196 206H270Q286 176 264 160T262 130Z','#6FB2DC')
    +p('M0 176H340V192H0Z','#8B8C94',S)+lig('M6 184H336','#fff',2,'stroke-dasharray="12 9"')+r(204,192,10,14,'#C9C4BA',S)+r(262,192,10,14,'#C9C4BA',S)+r(198,169,82,7,'#C9C4BA',S)+buisson(24,172)+buisson(60,170)+herbe(100,170)+herbe(316,170)
    +num(1,150,160)+num(2,64,122)+num(3,92,52),'Un paysage avec trois plans numérotés : route et pont devant, maisons au milieu, montagnes au fond');

  // ═══ 2. Cartes ═══
  const tole=svg(246,r(4,4,332,238,'#fff','stroke="#4A4036" stroke-width="2"')+tx(176,24,'Le village et ses environs',13)+num(1,74,20)
    +r(14,34,312,146,'#DCEBC8',S)+p('M14 34H110Q104 62 64 74T14 92Z','#4F8A45','opacity=".75"')+p('M220 180Q214 150 250 140T326 120V180Z','#E9D27A','stroke="#8C7A3C"')+lig('M150 34Q170 74 140 104T120 180','#3F8FD0',7)+lig('M14 128H150Q190 126 210 100T326 60','#C0504D',4)
    +[[176,120],[190,128],[176,136],[202,112],[164,122],[196,142]].map(([x,y])=>r(x,y,9,7,'#4A4650')).join('')
    +lig('M300 82V52','#2B2B3A',2.5)+p('M293 56L300 40L307 56Z',N)+tx(300,98,'N',13)+num(2,278,62)
    +num(3,26,196)+[['#4F8A45','forêt',44],['#E9D27A','champs',100],['#4A4650','maisons',170]].map(([c,s,x])=>r(x,191,14,10,c,S)+tx(x+19,200,s,11,N,'start')).join('')+lig('M44 217H58','#3F8FD0',5)+tx(63,221,'rivière',11,N,'start')+lig('M110 217H124','#C0504D',4)+tx(129,221,'route',11,N,'start')
    +num(4,240,214)+lig('M260 210V218H310V210','#2B2B3A',2.5)+tx(260,232,'0',10.5)+tx(308,232,'500 m',10.5),'Une carte avec son titre, son orientation, sa légende et son échelle, numérotés de 1 à 4');

  const cm=i=>50+i*60;
  const distance=svg(208,r(0,0,340,208,'#F3F6EA')+lig('M50 78V28H140V62H210V22H290V78','#C9C4BA',11)+lig('M50 78V28H140V62H210V22H290V78','#fff',1.5,'stroke-dasharray="6 5"')
    +lig('M50 78H290',R,3)+`<g transform="translate(-1 0)">${ecole(12,100)}</g>`+gare(287,104,42)+rond(50,78,4,R)+rond(290,78,4,R)+tx(32,114,'école',11.5)+tx(308,118,'gare',11.5)+et(170,100,'à vol d’oiseau',undefined,R)
    +r(40,126,262,28,'#F7E08A',S)+[0,1,2,3,4].map(i=>lig(`M${cm(i)} 126V${138}`,N,2)+tx(cm(i),150,i,11)).join('')+[0,1,2,3].flatMap(i=>[1,2,3,4,5,6,7,8,9].map(j=>lig(`M${cm(i)+j*6} 126V${j===5?133:130}`,N,.8))).join('')+tx(320,146,'cm',11)
    +[0,1,2,3].map(i=>lig(`M${cm(i)+3} 168H${cm(i)+57}`,'#2F7D3A',3)+tx(cm(i)+30,183,'500 m',11.5,V)).join('')+tx(170,202,'4 × 500 = 2 000 m, soit 2 km',13,V),'L’école et la gare sont à quatre centimètres sur le plan, soit deux kilomètres en réalité');

  const ZE=[-22,62,42],ZF=[-11,51.8,15];
  const plan=(x,y)=>r(x,y,150,71,'#E4E8D4',S)+lig(`M${x+2} ${y+36}H${x+148}M${x+52} ${y+2}V${y+69}M${x+108} ${y+2}V${y+69}`,'#fff',8)+[[8,8],[26,8],[64,8],[84,8],[120,8],[8,46],[28,46],[120,46],[120,58]].map(([a,b])=>r(x+a,y+b,13,12,'#B98A6B','stroke="#6B4A2B"')).join('')+r(x+62,y+46,38,18,'#8DB26F');
  const zoom=svg(212,r(0,0,340,212,'#FBFAFF')+vign(8,20,150,71,[-180,84,180],pays(HEXA,'#C0504D')+cadre([-22,62,42,34.8],5))+vign(182,20,150,71,ZE,pays(HEXA,'#C0504D')+cadre([-11,51.8,15,40.8],1.2))
    +vign(182,122,150,71,ZF,pays(HEXA,'#E7A79B')+rond(...P(2.35,48.86),.55,N)+r(P(2.35,48.86)[0]-1,P(2.35,48.86)[1]-1,2,2,'none',`stroke="${R}" stroke-width=".35"`))+plan(8,122)
    +tx(83,14,'le monde',12)+tx(257,14,'l’Europe',12)+tx(257,207,'le pays',12)+tx(83,207,'le quartier',12)+fleche(161,56,179,56,R,0,3)+fleche(257,94,257,118,R,0,3)+fleche(179,158,161,158,R,0,3),'Quatre images emboîtées : le monde, l’Europe, le pays, le quartier');

  // ═══ 3. Repères ═══
  const ZV=[-8,52.6,12.5,41];
  const voisins=zone(ZV,{'#F0C987':['Belgium','Germany','Italy'],'#BFD98F':['Luxembourg','Switzerland','Spain']},pos=>dansZone(ZV,pays(HEXA,'#9CC3E6'))+[['France',2.4,46.7,14],['Belgique',4.6,50.5,11],['Allemagne',9.9,50.4,12],['Suisse',8.2,46.7,11],['Italie',9.8,44.6,12],['Espagne',-3.6,42,12]].map(([s,a,b,f])=>tx(...pos(a,b),s,f)).join('')
    +[['Manche',-3.4,49.95],['mer du Nord',3,51.9],['océan',-5.3,46.3],['Atlantique',-5.3,45.5],['mer Méditerranée',5.6,42]].map(([s,a,b])=>tx(...pos(a,b),s,11,B)).join('')
    +lig(`M${pos(6.1,49.7).join(' ')}L${pos(8,49.15).join(' ')}`,N,1)+rond(...pos(6.1,49.75),2.5,N)+et(pos(10,49)[0],pos(10,48.95)[1],'Luxembourg')+rond(...pos(7.42,43.74),3,R)+lig(`M${pos(7.42,43.74).join(' ')}L${pos(8.4,42.9).join(' ')}`,N,1)+et(pos(9,42.9)[0]-16,pos(9,42.75)[1],'Monaco')+rond(...pos(1.55,42.55),3,R)+lig(`M${pos(1.55,42.55).join(' ')}L${pos(1.1,41.7).join(' ')}`,N,1)+et(pos(1,41.4)[0],pos(1,41.5)[1],'Andorre'),'Carte de la France avec ses huit voisins et ses quatre mers et océan');

  const mont=(q,n)=>[...Array(n)].map((_,i)=>p(`M${q[0]-6+i*8} ${q[1]+4+(i%2)*3}l5 -9l5 9Z`,'#A97C48','stroke="#6B4A2B" stroke-width=".8"')).join('');
  const reperes=france(pos=>{const f=l=>ligne(l.map(q=>pos(...q)),'#2F7FC0',3);
    return mont(pos(6.3,44.4),3)+mont(pos(.9,42.68),5)+mont(pos(2.6,45.2),3)+mont(pos(5.9,46.75),1)+mont(pos(6.85,48.1),1)
      +f([[4.7,47.5],[4.1,48.3],[3.4,48.5],[2.8,48.4],[2.35,48.86],[1.7,49],[1.1,49.4],[.2,49.45]])+f([[4.2,44.85],[4,45.7],[3.9,46.3],[3.1,47],[2.9,47.5],[1.9,47.9],[.7,47.4],[-.5,47.35],[-1.55,47.2],[-2.1,47.28]])+f([[.7,42.85],[.6,43.1],[1.44,43.6],[.6,44.2],[-.57,44.84],[-1.05,45.55]])+f([[6.15,46.2],[5.7,45.7],[4.85,45.75],[4.8,44.9],[4.65,43.7],[4.8,43.35]])+f([[7.6,47.6],[7.6,48.1],[7.8,48.6],[8.2,48.97]])
      +[['Paris',2.35,48.86,20,-9],['Lyon',4.85,45.75,24,8],['Marseille',5.37,43.3,-6,17],['Toulouse',1.44,43.6,-36,12],['Bordeaux',-.57,44.84,-36,3],['Nantes',-1.55,47.2,-30,10],['Lille',3.06,50.63,24,2],['Strasbourg',7.75,48.58,38,1],['Nice',7.27,43.7,22,-2],['Rennes',-1.68,48.11,-6,-15]].map(([s,a,b,dx,dy])=>{const q=pos(a,b);return ville(q,s==='Paris'?5.5:3.8,s==='Paris'?R:N)+et(q[0]+dx,q[1]+dy+3,s);}).join('')
      +n7(1,pos(.9,49.4)[0],pos(.9,49.75)[1]-2)+n7(2,...pos(1.2,47.4))+n7(3,...pos(.15,44.2))+n7(4,...pos(4.15,44.5))+n7(5,...pos(8.3,48));},'Carte de France : dix villes, cinq fleuves numérotés et les montagnes');

  const DROM=[[-61.6,16.2,128,60],[-61,14.6,139,76],[-53,4,142,96],[55.5,-21.1,236,130],[45.1,-12.8,236,106]];
  const drom=monde({},pays(HEXA,'#1F4F7A')+pays(GUYANE,R)+lig('M0 93.6H340',R,1.3,'stroke-dasharray="5 4"')+tx(26,90,'équateur',10,R)+tx(44,50,'hémisphère',10.5,B)+tx(44,62,'Nord',10.5,B)+tx(34,122,'hémisphère',10.5,B)+tx(34,134,'Sud',10.5,B)
    +DROM.map(([a,b,x,y],i)=>lig(`M${P(a,b).join(' ')}L${x} ${y}`,R,1.2)+(i===2?'':rond(...P(a,b),2.6,R,'stroke="#fff" stroke-width=".8"'))+n7(i+1,x,y)).join('')+et(150,33,'France d’Europe')+lig(`M${P(2,47).join(' ')}L162 36`,B,1)
    +tx(160,116,'océan',10,B)+tx(160,128,'Atlantique',10,B)+tx(260,134,'océan',10,B)+tx(260,146,'Indien',10,B),'Planisphère : la France d’Europe et cinq départements et régions d’outre-mer numérotés');

  // ═══ 4. Déplacements quotidiens ═══
  const sept=svg(124,r(0,0,340,124,'#FBFAFF')+tx(170,18,'Pour aller travailler : environ 7 sur 10 en voiture',12.5)
    +[...Array(10)].map((_,i)=>gens(20+i*(i<7?32:32)+(i>6?14:0)-4,70,i<7?'#C0504D':'#4C7FB0')+(i<7?emoji(20+i*32-4,94,'🚗',19):'')).join('')+lig('M223 34V112','#8A8496',1.5,'stroke-dasharray="4 4"')+tx(110,114,'en voiture',12,'#8C1F1F')+tx(284,92,'autres',12,B)+tx(284,107,'moyens',12,B),'Dix personnes : sept vont travailler en voiture, trois autrement');

  const ruban=svg(204,r(0,0,340,204,'#DDEFFA')+r(0,104,340,24,'#CFE0BE')+gratte(8,106,20,62)+gratte(31,106,18,72)+gratte(52,106,20,54)
    +gratte(92,106,24,42,'#B8C4D6')+gratte(120,106,22,36,'#B8C4D6')+maison(146,92,16,14)+maison(178,92,18,14)+maison(206,94,17,12)+maison(232,92,18,14)
    +p('M258 106L292 50L312 82L326 66L340 92V106Z','#9AA9B5',S)+maison(268,98,16,11,'#D9A066','#6B4A2B')+arbre(298,98)+arbre(324,99)
    +lig('M0 118H340','#8B8C94',7)+lig('M4 118H336','#fff',1.2,'stroke-dasharray="7 6"')+lig('M84 20V200M168 20V200M252 20V200','#8A8496',1.4,'stroke-dasharray="4 4"')
    +[['centre','de la ville',42],['banlieue','',126],['commune','périurbaine',210],['campagne,','montagne',296]].map(([a,b,x])=>tx(x,13,a,11)+(b?tx(x,26,b,11):'')).join('')
    +[[22,'🚇'],[42,'🚌'],[62,'🚶'],[42,'🚲',1]].map(([x,e,b])=>emoji(x,b?174:150,e,18)).join('')+[[104,'🚆'],[126,'🚌'],[148,'🚗']].map(([x,e])=>emoji(x,150,e,18)).join('')+emoji(210,158,'🚗',26)+emoji(296,158,'🚗',26)
    +tx(42,194,'choix large',11,V)+tx(126,194,'plusieurs choix',10.5,V)+tx(210,180,'voiture',11,R)+tx(210,194,'souvent utile',10.5,R)+tx(296,180,'peu',11,R)+tx(296,194,'de bus',11,R),'De la ville à la campagne : beaucoup de moyens de transport au centre, peu à la campagne');

  const mn=m=>28+m*8.1;
  const trajet=svg(152,r(0,0,340,152,'#F3F6EA')+[[0,10,'#E7A79B','🚗','10 min'],[10,30,'#9CC3E6','🚆','20 min'],[30,35,'#BFD98F','🚶','5 min']].map(([a,b,c,e,s])=>r(mn(a),66,mn(b)-mn(a),24,c,S)+emoji((mn(a)+mn(b))/2,58,e,24)+tx((mn(a)+mn(b))/2,82,s,b-a<6?11:12)).join('')
    +maison(14,110,26,18)+gare(88,132,42)+r(290,98,40,32,'#fff',S)+lig('M310 102v12M304 108h12',R,3.5)+r(305,118,10,12,'#6A9CC4',S)
    +tx(28,146,'village',11)+tx(109,146,'gare',11)+tx(309,146,'hôpital',11)+lig(`M${mn(10)} 90V94M${mn(35)} 90V96M${mn(0)} 90V98`,N,1.5)+tx(170,20,'10 + 20 + 5 = 35 minutes',14,V),'Un trajet de 35 minutes : 10 en voiture, 20 en train, 5 à pied');

  // ═══ 5. Ailleurs ═══
  const ouC=monde({'#E8743B':['Mexico','Netherlands']},pays(HEXA,'#1F4F7A')+pays(GUYANE,'#1F4F7A')+rond(...P(-99.1,19.4),3,R,'stroke="#fff"')+lig(`M${P(-99.1,19.4).join(' ')}L60 88`,N,1)+et(50,96,'Mexico')+lig(`M${P(5.5,52.3).join(' ')}L198 22`,N,1)+et(222,20,'Pays-Bas')+lig(`M${P(1,46.6).join(' ')}L140 46`,N,1)+et(134,50,'France')+tx(82,38,'Amérique',11,B),'Planisphère : Mexico au Mexique, les Pays-Bas et la France en Europe');

  const cabine=(x,y)=>lig(`M${x} ${y}v8`,'#4A4036',1.5)+r(x-9,y+8,18,15,'#C5352B',S+' rx="3"')+r(x-6,y+11,12,6,'#DDEFFA');
  const BC=['#D98F6B','#E3B873','#B9C48A','#C97F6B','#9FB8C9'];
  const mexico=svg(244,r(0,0,340,244,'#E4E6DC')+p('M0 96L60 34L110 78L168 26L226 84L286 40L340 88V130H0Z','#8F9BA8',S)+p('M168 26L154 40L164 38L170 44L182 38Z','#fff')+[[60,20,40],[196,14,46],[270,24,36]].map(([x,y,w])=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="8" fill="#8B8B8B" opacity=".45"/>`).join('')
    +p('M0 62Q70 70 128 156H0Z','#A9A06B',S)+[[6,78],[28,82],[50,92],[8,100],[32,104],[56,112],[78,118],[10,124],[36,128],[62,134]].map(([x,y],i)=>r(x,y,17,13,BC[i%5],S)+r(x+5,y+4,5,9,'#5A4330')).join('')
    +gratte(206,156,24,60)+gratte(234,156,22,76)+gratte(260,156,26,54)+gratte(290,156,22,68)+r(176,120,16,36,'#C9C4BA',S)+r(18,58,10,16,'#C9C4BA',S)+lig('M22 58L184 118','#4A4036',2)+cabine(76,78)+cabine(132,99)
    +r(0,156,340,42,'#8B8C94')+lig('M0 177H340','#F2C230',2.5)+emoji(60,174,'🚐',22)+emoji(106,174,'🚗',20)+emoji(144,174,'🚗',20)+emoji(240,174,'🚗',20)+emoji(280,174,'🚗',20)+emoji(322,174,'🚗',20)+emoji(180,194,'🚌',20)
    +r(0,198,340,46,'#A98A68')+r(0,208,340,28,'#4A4650',S)+emoji(150,231,'🚇',22)+emoji(174,231,'🚇',22)+emoji(198,231,'🚇',22)
    +num(1,158,92)+num(2,38,166)+num(3,214,188)+num(4,126,222)+num(5,232,20),'Mexico entourée de montagnes : télécabine, minibus, bus sur voie réservée, métro et air pollué');

  const velo=(x,y,c)=>`<g stroke-linecap="round">${rond(x-10,y-7,7,'none',`stroke="#2B2B3A" stroke-width="2"`)}${rond(x+10,y-7,7,'none',`stroke="#2B2B3A" stroke-width="2"`)}${lig(`M${x-10} ${y-7}L${x-4} ${y-17}H${x+6}L${x+10} ${y-7}M${x-4} ${y-17}L${x} ${y-7}L${x+6} ${y-17}M${x-10} ${y-7}H${x}M${x+6} ${y-17}V${y-21}H${x+10}`,c,2)}</g>`;
  const cycliste=(x,y,c)=>velo(x,y,'#4A4036')+lig(`M${x-4} ${y-19}L${x} ${y-32}L${x+8} ${y-22}M${x-4} ${y-19}L${x+3} ${y-15}L${x} ${y-7}`,c,4)+rond(x+1,y-38,5.5,'#E8BE98',S);
  const paysbas=svg(216,r(0,0,340,216,'#DDEFFA')+r(0,78,340,138,'#BFD98F')+[[18,64],[40,64],[62,64],[84,64]].map(([x,y],i)=>r(x,y-20,20,36,['#C97F6B','#8C5A44','#D9A066','#B5654F'][i],S)+p(`M${x-1} ${y-20}L${x+10} ${y-34}L${x+21} ${y-20}Z`,'#5A4650',S)+r(x+6,y-12,8,8,'#DDEFFA')+r(x+7,y+4,7,12,'#4A4036')).join('')
    +gare(216,80,74)+emoji(316,79,'🚆',24)+r(130,84,206,32,'#D5CDBB',S)+[148,174,200,226,252,278,304].map((x,i)=>velo(x,111,['#C5352B','#3F6FA8','#2F7D3A','#8A5BA0','#D99A2B','#3F6FA8','#C5352B'][i])).join('')
    +r(0,124,340,30,'#8B8C94')+lig('M0 139H340','#fff',2,'stroke-dasharray="12 9"')+emoji(60,147,'🚗',22)+emoji(246,147,'🚗',22)
    +r(0,154,340,14,'#7DAF5E')+[18,58,98,138,178,218,258,298,330].map(x=>buisson(x,166)).join('')+r(0,168,340,34,'#C98474')+[60,130,200,284].map((x,i)=>cycliste(x,198,['#4C6A92','#A8761E','#2F7D3A','#8C4F6B'][i])).join('')
    +num(1,18,186)+num(2,18,142)+num(3,118,100)+num(4,200,58),'Aux Pays-Bas : piste cyclable séparée de la route, parking à vélos près de la gare');

  // ═══ 6. De ville en ville ═══
  const etoile=france(pos=>{const A=pos(2.35,48.86),v={Lille:[3.06,50.63,24,2],Strasbourg:[7.75,48.58,42,1],Lyon:[4.85,45.75,26,3],Marseille:[5.37,43.3,0,17],Bordeaux:[-.57,44.84,-36,3],Rennes:[-1.68,48.11,-32,-2],Nantes:[-1.55,47.2,-30,8]};
    const t=(l,o)=>ligne(l.map(q=>pos(...q)),R,3.2,o);
    return t([[2.35,48.86],[2.8,49.8],[3.06,50.63]])+t([[2.35,48.86],[5,49.1],[7.75,48.58]])+t([[2.35,48.86],[4.1,47.2],[4.85,45.75],[4.9,44.5],[5.37,43.3]])+t([[2.35,48.86],[.7,47.4],[.3,46.5],[-.57,44.84]])+t([[2.35,48.86],[.2,48],[-1.68,48.11]])+t([[.2,48],[-.5,47.45],[-1.55,47.2]])
      +Object.entries(v).map(([s,[a,b,dx,dy]])=>{const q=pos(a,b);return ville(q,4.5)+et(q[0]+dx,q[1]+dy+3,s);}).join('')+ville(A,8,'#F2C230')+et(A[0]+30,A[1]-9,'Paris')+n7(1,A[0]-16,A[1]-12)+n7(2,...pos(4.1,47.9));},'Carte de France : les lignes de trains rapides partent de Paris en étoile');

  const ZT=[-7,54,11,40.6];
  const trains=zone(ZT,{'#E4D3A8':['United Kingdom','Belgium','Netherlands','Spain']},pos=>{const A=pos(2.35,48.86),c=[[['Londres',-.1,51.5,-34,2]],[['Bruxelles',4.35,50.85,38,3]],[['Amsterdam',4.9,52.37,42,1]],[['Barcelone',2.17,41.39,40,3]]].flat();
      return dansZone(ZT,pays(HEXA,'#9CC3E6'))+ligne([A,pos(2.6,50),pos(1.8,50.95),pos(1.1,51.1),pos(-.1,51.5)],R,3)+ligne([pos(2.6,50),pos(3.1,50.6),pos(4.35,50.85),pos(4.9,52.37)],R,3)+ligne([A,pos(4.1,47.2),pos(4.9,45.4),pos(4.6,43.9),pos(3,42.7),pos(2.17,41.39)],R,3)
        +c.map(([s,a,b,dx,dy])=>{const q=pos(a,b);return ville(q)+et(q[0]+dx,q[1]+dy,s);}).join('')+ville(A,5.5,'#F2C230')+et(A[0]-28,A[1]+4,'Paris')+n7(1,pos(1.3,51)[0]-6,pos(1.3,51)[1]+15);},'Carte : trains rapides de Paris vers Londres, Bruxelles, Amsterdam et Barcelone')
    +'<div style="height:8px"></div>'+svg(112,r(0,0,340,112,'#DDEFFA')+p('M0 34H52L74 70H266L288 34H340V112H0Z','#B99A72')+p('M53 36H287L266 70H74Z','#5E9CC4')+emoji(170,38,'🚢',22)+lig('M14 34Q50 92 90 92H250Q290 92 326 34','#4A4036',13)+lig('M14 34Q50 92 90 92H250Q290 92 326 34','#E9E4D6',9)+emoji(170,98,'🚆',17)+tx(30,18,'Angleterre',11)+tx(312,18,'France',11)+tx(170,62,'la Manche',12,'#fff')+n7(1,112,92),'Coupe du tunnel sous la Manche');

  const h1=h=>56+h*50;
  const portes=svg(184,r(0,0,340,184,'#FBFAFF')+[0,1,2,3,4,5].map(h=>lig(`M${h1(h)} 24V148`,'#DDD9E8',1)+tx(h1(h),163,h+' h',10.5,'#555')).join('')+lig('M56 24V148','#4A4036',1.6)
    +emoji(28,50,'🚗',24)+r(56,30,225,26,R,'rx="3"')+tx(168,48,'environ 4 h 30',13,'#fff')+emoji(28,92,'🚄',24)+r(56,72,100,26,'#2F7D3A','rx="3"')+tx(106,90,'environ 2 h',13,'#fff')+tx(164,90,'de gare à gare',11,V,'start')
    +emoji(28,134,'✈️',24)+r(56,114,50,26,B,'rx="3"')+tx(81,132,'1 h',13,'#fff')+`<rect x="106" y="114" width="150" height="26" fill="#fff" stroke="${B}" stroke-width="2" stroke-dasharray="5 4"/>`+tx(181,131,'+ trajet, contrôles, attente',10.5,B)+tx(282,132,'= ?',14,B)
    +tx(170,16,'Paris-Lyon, environ 460 km par la route',12.5),'Durées Paris-Lyon : voiture 4 h 30, TGV 2 h, avion 1 h de vol et du temps en plus');

  // ═══ 7. Développement durable ═══
  const trois=svg(226,r(0,0,340,226,'#FBFAFF')+[[126,86,'#8DC07C'],[214,86,'#8DB8E0'],[170,156,'#F2C766']].map(([x,y,c])=>rond(x,y,66,c,'opacity=".62" stroke="#4A4036" stroke-width="1.5"')).join('')
    +emoji(104,72,'🌳',26)+tx(104,92,'environnement',11)+emoji(238,72,'👪',26)+tx(238,92,'société',11.5)+emoji(170,184,'🛠️',24)+tx(170,204,'économie',11.5)+lignes(170,106,['transport','durable'],11,R)
    +lignes(44,18,['air plus propre'],10.5,V)+lignes(290,18,['vie des personnes'],10.5,B)+lignes(268,186,['emplois,','coûts'],10.5,O),'Trois cercles qui se croisent : environnement, société, économie');

  const nuage=(x,y,c,o='')=>p(`M${x-34} ${y+16}a16 16 0 0 1 3 -30a24 24 0 0 1 43 -6a18 18 0 0 1 22 36Z`,c,S+o);
  const tiers=svg(150,r(0,0,340,150,'#FBFAFF')+tx(170,18,'Les gaz à effet de serre rejetés en France',12.5)+nuage(64,68,'#8A8496')+nuage(172,68,'#DAD7E2')+nuage(280,68,'#DAD7E2')+tx(64,74,'un tiers',13,'#fff')
    +emoji(38,112,'🚗',20)+emoji(64,112,'🚚',20)+emoji(90,112,'✈️',20)+tx(64,132,'les transports',12,R)+lig('M140 100V106H312V100','#8A8496',2)+tx(226,126,'tout le reste',12),'Trois nuages de gaz : un vient des transports, deux viennent du reste');

  const gensT=[['#4C7FB0'],['#A8761E'],['#8A5BA0'],['#2F7D3A']].map(a=>a[0]);
  const covoit=svg(178,r(0,0,166,178,'#F8E1CF')+r(174,0,166,178,'#E4F3DC')+tx(83,18,'Chacun sa voiture',12.5)+tx(257,18,'Covoiturage',12.5)
    +[0,1,2,3].map(i=>gens(26+i*38,62,gensT[i])).join('')+[0,1,2,3].map(i=>fleche(26+i*38,67,26+i*38,80,N,0,2)+emoji(26+i*38,104,'🚗',28)).join('')+[0,1,2,3].map(i=>gens(200+i*38,62,gensT[i])+fleche(200+i*38,67,242+i*10,80,N,0,2)).join('')+emoji(257,112,'🚗',38)
    +tx(83,130,'4 voitures',13,R)+tx(257,136,'1 voiture',13,V)+r(60,146,220,24,'#fff','rx="8" stroke="#2F7D3A" stroke-width="1.500"')+tx(170,163,'4 - 1 = 3 voitures de moins',12.5,V),'Quatre voisins : quatre voitures, ou une seule voiture partagée');

  // ═══ 8. Internet ═══
  const ordi=(x,y)=>r(x-18,y-26,36,24,'#2B2B3A',S+' rx="3"')+r(x-15,y-23,30,18,'#9CCBEA')+p(`M${x-22} ${y}H${x+22}L${x+18} ${y-3}H${x-18}Z`,'#8B95A3',S);
  const services=svg(176,r(0,0,340,176,'#EEF4FB')+[['🌐','le Web','les sites',74],['✉️','le courrier','électronique',140],['📹','les appels','vidéo',206],['🎮','les jeux','en ligne',270]].map(([e,a,b,x],i)=>pil(x-31,22,62,68,i?'#fff':'#FFF1C9',i?'#9AA3B5':'#C48F1C')+emoji(x,46,e,20)+tx(x,64,a,10)+tx(x,77,b,10)+fleche(x,91,x,108,'#4C7FB0',0,2.5)).join('')
    +r(42,110,258,30,'#4C7FB0','rx="15" stroke="#1F4F7A" stroke-width="2"')+tx(171,130,'INTERNET : le réseau',14,'#fff')+ordi(22,138)+r(308,106,20,34,'#2B2B3A','rx="4"')+r(311,110,14,23,'#9CCBEA')+tx(171,14,'Des services…',12.5)+tx(171,162,'… qui passent tous par le même réseau',12.5),'Le Web, le courrier, les appels vidéo et les jeux passent par Internet');

  const centre=(x,y)=>r(x,y-34,40,34,'#C9CDD6',S)+[0,1,2].map(i=>r(x+4+i*11.5,y-29,9,25,'#3F4A5C')+[0,1,2,3].map(j=>r(x+6+i*11.500,y-27+j*6,5,2,j%2?'#F2C230':'#7BD07B')).join('')).join('');
  const atl=svg(206,r(0,0,340,206,'#DDEFFA')+r(0,92,340,114,'#C9A77C')+p('M112 92H238Q232 160 210 168H140Q118 160 112 92Z','#5E9CC4')+lig('M284 92V114H244Q232 116 226 150T206 172H142Q126 172 122 150T106 114H34V92','#3A2A20',7)+lig('M284 92V114H244Q232 116 226 150T206 172H142Q126 172 122 150T106 114H34V92','#F2C230',3)
    +antenne(284,92,44)+r(312,66,14,26,'#2B2B3A','rx="3"')+r(314.5,69,9,17,'#9CCBEA')+lig('M308 62Q300 50 294 50',R,2,'stroke-dasharray="3 3"')+centre(62,92)+ordi(26,90)+emoji(174,90,'🚢',22)+fleche(188,172,160,172,'#fff',0,3)+fleche(268,128,246,128,R,0,2.500)+fleche(96,128,72,128,R,0,2.500)
    +et(306,16,'Marseille')+et(40,16,'New York')+et(174,118,'Atlantique')+num(1,322,54)+num(2,260,62)+num(3,266,146)+num(4,174,152)+num(5,82,46)+num(6,26,52),'Coupe : un message va de Marseille à New York par des câbles sous la terre et sous la mer');

  const equip=(()=>{const c=l=>ligne(l.map(q=>P(...q)),R,1.7),pt=(a,b)=>`<rect x="${P(a,b)[0]-2.500}" y="${P(a,b)[1]-2.500}" width="5" height="5" fill="#2B2B3A" stroke="#fff" stroke-width=".7"/>`;
    return monde({'#F0C987':['United States of America','Canada','China','Japan','South Korea','Taiwan','North Korea'].concat(EUROPE)},pays(HEXA,'#F0C987')+c([[-74,40],[-45,46],[-5,50]])+c([[-73,41],[-45,50],[-8,53]])+c([[-75,38],[-45,38],[-9,40]])+c([[-122,36],[-150,38],[-180,38]])+c([[180,38],[160,36],[141,36]])+c([[-122,45],[-150,50],[-180,50]])+c([[180,50],[160,45],[142,40]])
      +c([[5.4,43.2],[10,38.5],[20,35.5],[32,31.5],[35,26],[43.3,12.5],[52,12.5],[78,6],[95,6],[103.8,1.2],[110,8],[116,19],[122,28]])+[[-77,39],[-95,40],[-120,38],[-84,35],[8,50],[-1,52],[5,52],[116,40],[139,36],[121,31],[127,37]].map(q=>pt(...q)).join('')
      +rond(...P(5.4,43.3),3.5,R,'stroke="#fff" stroke-width="1.2"')+lig(`M${P(5.4,43.3).join(' ')}L150 62`,N,1)+et(140,68,'Marseille')+n7(1,62,38)+n7(2,192,22)+n7(3,296,30),'Planisphère : les câbles et les centres de données sont nombreux en Amérique du Nord, en Europe et en Asie de l’Est');})();

  // ═══ 9. Connecté ═══
  const fuseaux=svg(252,r(0,0,340,160,'#CFE6F4')+terre()+r(0,160,340,92,'#FBFAFF')+[[-74,40.7,62,'New York','9 h',9,'🌞'],[2.35,48.9,170,'Paris','15 h',3,'🌞'],[139.7,35.7,282,'Tokyo','23 h',11,'🌙']].map(([a,b,x,s,h,k,e])=>{const q=P(a,b);return lig(`M${q.join(' ')}L${x} 176`,R,1.5,'stroke-dasharray="4 3"')+rond(...q,3.5,R,'stroke="#fff" stroke-width="1.200"')+heure(x,198,21,k)+emoji(x+38,206,e,20)+tx(x,233,s,12)+tx(x,247,h,13,R);}).join('')+fleche(198,172,258,172,B,0,2)+tx(228,166,'+ 8 h',11.5,B),'En hiver, 9 h à New York, 15 h à Paris et 23 h à Tokyo au même moment');

  const cadenas=(x,y)=>lig(`M${x-7} ${y}v-8a7 7 0 0 1 14 0v8`,'#4A4036',3)+r(x-11,y,22,17,'#F2C230',S+' rx="3"')+rond(x,y+7,2.500,'#4A4036')+r(x-1,y+8,2,5,'#4A4036');
  const secret=svg(208,r(0,0,340,208,'#EEEAF7')+[['mon nom','🏷️',58,36],['mon adresse','🏠',58,94],['mon école','🏫',58,152],['mes photos','🖼️',282,64],['mes mots','🔑',282,124]].map(([s,e,x,y],i)=>pil(x-50,y-20,100,i===4?58:44,'#fff','#8A5BA0')+emoji(x,y+3,e,20)+tx(x,y+18,s,11)+(i===4?tx(x,y+30,'de passe',11):'')+lig(x<100?`M108 ${y+2}H128`:`M232 ${y+2}H212`,'#8A5BA0',2)).join('')
    +r(128,18,84,172,'#2B2B3A','rx="12"')+r(135,30,70,144,'#F7F5FC')+cadenas(170,62)+lignes(170,104,['Un inconnu','me demande','tout cela ?'],10.5)+pil(141,140,58,24,R)+tx(170,157,'NON',13,'#fff'),'Un téléphone avec un cadenas entouré de cinq informations à ne pas donner');

  // ═══ 10. Inégalités Internet ═══
  const huit=svg(128,r(0,0,340,128,'#FBFAFF')+tx(170,18,'1 personnage = environ 1 milliard d’habitants',12)+[...Array(8)].map((_,i)=>{const x=24+i*38+(i>5?10:0);return gens(x,76,i>5?R:'#4C7FB0',i>5)+(i<6?emoji(x+16,66,'📱',14):'');}).join('')+tx(122,98,'utilisent Internet',12,B)+tx(122,113,'3 sur 4',12,B)+tx(281,98,'ne l’utilisent pas',11,R)+tx(281,113,'1 sur 4',12,R),'Huit personnages : six utilisent Internet, deux ne l’utilisent pas');

  const maillon=(x,e,a,b,c)=>pil(x-36,44,72,76,c,'#8B8376')+emoji(x,74,e,26)+tx(x,97,a,11)+tx(x,111,b,11);
  const chaine=svg(196,r(0,0,340,196,'#F3F6FB')+tx(170,20,'Pour être connecté, il faut les quatre',12.5)+[[45,'📱','un','appareil','#DDEBF8'],[128,'📡','un','réseau','#E4F3DC'],[211,'💶','de quoi','payer','#FFF1C9'],[295,'🎓','savoir','s’en servir','#F8E1CF']].map(a=>maillon(...a)).join('')+[86.5,169.500,253].map(x=>tx(x,87,'+',17,R)).join('')
    +[45,128,211,295].map(x=>lig(`M${x} 124V132`,'#8A8496',2)).join('')+[['trop cher',45],['pas d’antenne,',128],['abonnement',211],['illectronisme',292]].map(([s,x])=>tx(x,148,s,10.5,R)).join('')+tx(128,161,'zone blanche',10.5,R)+tx(211,161,'trop cher',10.5,R)+tx(170,186,'S’il en manque un seul, on est mal connecté.',12,R),'Quatre conditions : appareil, réseau, argent, savoir-faire, et ce qui peut manquer');

  const blanche=svg(184,r(0,0,340,184,'#DDEFFA')+[[70,92]].map(([x])=>`<ellipse cx="${x}" cy="104" rx="88" ry="62" fill="#F2C230" opacity=".35" stroke="#C48F1C" stroke-width="1.500" stroke-dasharray="5 4"/>`).join('')+r(0,138,340,46,'#CFE3B4')+p('M150 140L204 34L240 96L264 64L318 140Z','#9AA9B5',S)+p('M204 34L191 59L201 55L209 62L217 56Z','#fff')
    +antenne(66,140,70)+gratte(14,140,22,38)+maison(92,124,22,16)+maison(122,126,20,14)+maison(296,128,24,16,'#D9A066','#6B4A2B')+emoji(104,112,'📱',17)+lig('M116 96v8M121 92v12M126 88v16','#2F7D3A',3.500)+emoji(298,108,'📱',17)+lig('M311 92l10 10M321 92l-10 10',R,3)
    +tx(72,164,'le téléphone capte',12,V)+tx(276,158,'zone blanche :',12,R)+tx(276,173,'il ne capte pas',12,R),'Une antenne couvre le village, mais pas la maison derrière la montagne');

  // ═══ 11. Nature en ville ═══
  const goutte=(x,y)=>p(`M${x} ${y-6}Q${x+5} ${y} ${x+3} ${y+3}A4 4 0 0 1 ${x-3} ${y+3}Q${x-5} ${y} ${x} ${y-6}Z`,'#3F8FD0');
  const grand=(x,y,k=1)=>r(x-3*k,y-22*k,6*k,22*k,'#7A5230')+[[0,-44,17],[-12,-32,13],[12,-32,13]].map(([a,b,c])=>rond(x+a*k,y+b*k,c*k,'#4F8A45')).join('');
  const thermo=(x,y,h,c)=>r(x-4,y-40,8,40,'#fff',S+' rx="4"')+r(x-2,y-h,4,h,c)+rond(x,y+3,7,c,S);
  const rues=svg(232,r(0,0,166,188,'#F9E3CC')+r(174,0,166,188,'#DDEFFA')+soleil(28,26,11)+soleil(202,26,11)+gratte(8,122,30,62)+gratte(128,122,30,70)+gratte(182,122,30,62)+gratte(302,122,30,70)
    +r(0,122,166,20,'#55565E')+r(0,142,166,46,'#A98A68')+r(174,122,166,20,'#8DB26F')+r(174,142,166,46,'#A98A68')+grand(236,124,.95)+grand(266,124,.7)+[218,251,306].map(x=>herbe(x,123)).join('')
    +[58,78,98].map(x=>lig(`M${x} 112q-5 -6 0 -12t0 -12`,R,2.500)).join('')+thermo(118,108,34,R)+thermo(292,108,16,'#3F8FD0')
    +[50,72,94].map(x=>goutte(x,48)).join('')+[228,250,272].map(x=>goutte(x,48)).join('')
    +lig('M10 120q8 -5 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0','#3F8FD0',4)+fleche(88,132,148,132,'#9CCBEA',0,3)+[214,250,290].map(x=>fleche(x,136,x,172,'#DDEFFA',0,3)).join('')
    +tx(83,206,'goudron : chaud,',12,R)+tx(83,221,'la pluie coule',12,R)+tx(257,206,'arbres : plus frais,',12,V)+tx(257,221,'la pluie entre',12,V),'Une rue goudronnée chaude où la pluie coule, une rue plantée plus fraîche où l’eau entre dans la terre');

  const parc=(x,y)=>r(x,y,74,56,'#8DC07C',S+' rx="10"')+arbre(x+16,y+20)+arbre(x+58,y+22)+arbre(x+36,y+38);
  const corridor=svg(228,[[0,'#F8E9E0'],[116,'#E9F3E1']].map(([y,c])=>r(0,y,340,112,c)).join('')+[22,138].map(y=>r(92,y,156,56,'#C9C7D0',S)+[[100,5],[128,5],[200,5],[224,5],[100,36],[128,36],[200,36],[224,36]].map(([x,d])=>r(x,y+d,16,13,'#9A5A48','stroke="#4A4036"')).join('')+parc(12,y)+parc(254,y)).join('')
    +emoji(72,70,'🦔',20)+fleche(86,50,132,50,R,0,3)+lig('M140 43l13 13M153 43l-13 13',R,4)
    +r(84,160,172,13,'#6FAE5B')+[98,118,138,158,178,198,218,238].map(x=>buisson(x,172)).join('')+emoji(146,164,'🦔',20)+fleche(160,154,196,154,V,0,3)+tx(170,14,'Deux parcs isolés',12.5,R)+tx(170,98,'Le goudron et les murs bloquent le hérisson.',11.5)+tx(170,130,'Un corridor écologique',12.5,V)+tx(170,214,'La haie lui sert de passage.',11.5),'Deux parcs isolés, puis deux parcs reliés par une haie où passe un hérisson');

  const berge=(y,apres)=>r(0,y,340,92,'#DDEFFA')+[8,46,84,122,160,198,236,274,306].map((x,i)=>gratte(x,y+42,i>7?28:32,24+(i*7)%15,'#C9B9A0')).join('')+r(0,y+42,340,28,apres?'#A9CF8C':'#6B6C74')+p(`M0 ${y+70}H340V${y+92}H0Z`,'#5E9CC4')+tx(306,y+86,'le Rhône',11,'#fff')
    +(apres?[24,92,160,228,296].map(x=>grand(x,y+56,.62)).join('')+r(0,y+59,340,9,'#E3CFA2')+emoji(66,y+68,'🚶',17)+emoji(196,y+68,'🚲',17)+emoji(262,y+68,'🚶',17)+r(118,y+52,20,3,'#7A5230')+lig(`M121 ${y+55}v5M135 ${y+55}v5`,'#4A4036',2)
      :[10,48,86,124,162,200,238,276,314].map((x,i)=>lig(`M${x-6} ${y+44}v24`,'#fff',1.500)+emoji(x+13,y+64,'🚗',20)).join(''));
  const lyon=svg(226,tx(8,15,'Avant : des parkings',12.5,R,'start')+berge(20)+tx(8,129,'Après : une promenade',12.5,V,'start')+berge(134,1),'Les berges du Rhône à Lyon : des voitures garées, puis des arbres, des piétons et des vélos');

  // ═══ 12. Déchets ═══
  const bac=(x,y,c,f)=>p(`M${x-24} ${y-38}H${x+24}L${x+20} ${y}H${x-20}Z`,f,S)+r(x-27,y-46,54,8,c,S+' rx="3"');
  const verre=(x,y,c='#5FA36B')=>p(`M${x-5} ${y}v-14l3 -5v-7h4v7l3 5v14Z`,c,S);
  const carton=(x,y)=>r(x-9,y-14,18,14,'#D9B27C',S)+lig(`M${x} ${y-14}V${y}`,'#A5783F',2);
  const trier=svg(226,r(0,0,340,226,'#F3F6FB')+bac(44,104,'#F2C230','#8B95A3')+bac(128,104,'#5FA36B','#5FA36B')+bac(212,104,'#8A5A2E','#B98A5E')+bac(296,104,'#4A4650','#6B6C74')
    +carton(26,46)+r(39,30,11,16,'#C9CDD6',S+' rx="2"')+lig('M39 35h11',R,2)+p('M56 46v-13l2 -4h5l2 4v13Z','#CFE6F4',S)+verre(118,46)+r(127,31,14,15,'#CFE6F4',S+' rx="2"')+r(126,28,16,4,'#C5352B',S)+emoji(200,46,'🍌',17)+emoji(224,46,'🥕',17)+p('M284 46q12 -18 26 0q-6 3 -13 2t-13 -2Z','#E4E0D6',S)
    +[[['emballages,','papiers'],44],[['bouteilles,','bocaux'],128],[['restes,','épluchures'],212],[['le reste'],296]].map(([l,x])=>lignes(x,119,l,11)).join('')
    +r(6,146,328,74,'#fff','rx="10" stroke="#8B8376" stroke-width="1.500"')+tx(170,162,'Pas dans ces bacs !',12,R)+emoji(48,190,'🔋',20)+emoji(74,190,'💡',20)+emoji(160,190,'👕',22)+emoji(262,190,'🪑',22)+emoji(290,190,'🎨',20)+tx(62,210,'magasin, déchèterie',10)+tx(168,210,'borne spéciale',10)+tx(276,210,'déchèterie',10),'Quatre bacs : tri, verre, biodéchets, ordinaire, et trois sortes de déchets à porter ailleurs');

  const Z6=[[62,46],[170,46],[278,46],[278,150],[170,150],[62,150]];
  const boucle=svg(218,r(0,0,340,218,'#EEF5E6')+Z6.map(([x,y])=>rond(x,y,33,'#fff','stroke="#8B8376" stroke-width="1.500"')).join('')
    +[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]].map(([a,b])=>{const [x1,y1]=Z6[a],[x2,y2]=Z6[b],d=x1===x2;return d?(y2>y1?fleche(x1,y1+47,x2,y2-35,V,0,3):fleche(x1,y1-35,x2,y2+47,V,0,3)):fleche(x1+(x2>x1?36:-36),y1,x2-(x2>x1?36:-36),y2,V,0,3);}).join('')
    +r(44,38,34,30,'#5FA36B',S+' rx="6"')+rond(56,49,5,'#2B2B3A')+verre(56,48)+emoji(170,57,'🚚',32)+verre(268,60)+r(284,42,7,5,'#C5352B',S)+fleche(276,38,290,30,R,0,2)+r(286,54,9,6,'#D9B27C',S)
    +[[262,152],[272,142],[281,154],[290,144],[270,162],[286,164]].map(([x,y])=>p(`M${x} ${y}l6 -5l4 6l-6 5Z`,'#5FA36B',S)).join('')+r(146,138,48,32,'#B5654F',S)+p('M156 170v-12q14 -16 28 0v12Z','#3A2A20')+emoji(170,169,'🔥',17)+`<g transform="translate(62 168) scale(1.500)">${verre(0,0)}</g>`
    +[['le conteneur',62,93],['le camion',170,93],['on trie',278,93],['on casse',278,197],['on fait fondre',170,197],['bouteille neuve',62,197]].map(([s,x,y])=>tx(x,y-1,s,11)).join('')+Z6.map(([x,y],i)=>num(i+1,x-28,y-27)).join(''),'Six étapes : conteneur, camion, tri, verre cassé, four, nouvelle bouteille, puis cela recommence');

  const ordre=svg(212,p('M30 6H310L262 72H78Z','#8DC07C',S)+p('M78 76H262L220 138H120Z','#F2D27A',S)+p('M120 142H220L190 190H150Z','#9CC3E6',S)+[[1,'Réduire','acheter le nécessaire, peu d’emballages',28],[2,'Réutiliser, réparer','donner, recoudre',98],[3,'Recycler','trier',162]].map(([n,a,b,y])=>num(n,n===1?66:n===2?102:134,y+(n===1?2:n===2?-2:-4))+tx(n===1?176:174,y+(n===3?-2:4),a,n===1?15:n===2?12:12)+tx(n===3?174:172,y+(n===3?12:20),b,n===1?10.5:10.5)).join('')
    +fleche(326,20,326,186,R,0,3)+tx(300,206,'en dernier',11,R)+emoji(36,98,'🧵',24)+emoji(36,132,'🎁',24)+emoji(36,170,'♻️',24),'Un entonnoir : d’abord réduire, puis réutiliser et réparer, enfin recycler');

  // ═══ 13. Écoquartier ═══
  const fen=(x,y,n,m,dx=17,dy=20)=>[...Array(n*m)].map((_,i)=>r(x+(i%n)*dx,y+Math.floor(i/n)*dy,10,12,'#9CCBEA',S)).join('');
  const eco=svg(262,r(0,0,340,262,'#DDEFFA')+soleil(26,26,11)+r(0,160,340,102,'#A9CF8C')
    +r(46,66,78,96,'#F7F2E4',S)+fen(56,76,4,4)+p('M50 64L72 48H124L118 64Z','#2F4F8C',S)+lig('M68 62L86 49M86 62L104 49M102 62L118 50M60 57H120','#9CC3E6',1.2)
    +r(140,84,70,78,'#E9CDB0',S)+fen(149,94,4,3,15.5)+r(138,78,74,7,'#7A5230',S)+[146,160,174,188,202].map(x=>buisson(x,79)).join('')
    +ecole(232,162)+r(286,128,44,34,'#F7F2E4',S)+[0,1,2,3,4].map(i=>r(284+i*9.600,122,9.600,8,i%2?'#fff':'#C5352B',S)).join('')+r(312,142,10,20,'#6B4A2B')+r(291,136,16,13,'#CFE6F4',S)
    +r(0,166,340,18,'#C9C7D0')+lig('M0 172H340M0 180H340','#4A4036',1.5)+emoji(100,181,'🚊',24)+r(0,188,340,13,'#C98474')+emoji(208,201,'🚲',19)+emoji(246,201,'🚲',19)
    +`<ellipse cx="62" cy="230" rx="46" ry="15" fill="#6FB2DC" stroke="#4F8A45" stroke-width="3"/>`+herbe(20,226)+herbe(104,224)+herbe(96,246)
    +sillons(136,212,66,34,'#C9A06B')+[146,160,174,188].map(x=>herbe(x,226)+herbe(x,241)).join('')+r(232,216,30,28,'#8A5A2E',S)+lig('M232 223H262M232 230H262M232 237H262','#5A3A1E',1.500)+emoji(247,218,'🍂',12)+arbre(300,232)+arbre(322,222)
    +num(1,136,54)+num(2,62,230)+num(3,220,76)+num(4,126,214)+num(5,62,178)+num(6,274,232)+num(7,270,116),'Un écoquartier : panneaux solaires, bassin, toit végétalisé, jardin, tramway et vélos, compost, école et commerce');

  const isol=(x,hiver)=>r(x,0,166,170,hiver?'#DDE6F2':'#FDF0C9')+r(x,144,166,26,hiver?'#fff':'#BFD98F')+p(`M${x+26} 76L${x+83} 38L${x+140} 76Z`,'#9A5A48',S)+r(x+34,76,98,70,'#F2C766',S)+r(x+44,82,78,64,hiver?'#FBE3D0':'#DDF0FA',S)+r(x+74,116,18,30,'#6B4A2B',S);
  const isolation=svg(204,isol(0,1)+isol(174)+[[14,40],[22,80],[150,50],[152,92],[12,118],[154,126]].map(([x,y])=>emoji(x,y,'❄️',11)).join('')+soleil(318,24,11)+emoji(64,112,'😊',20)+emoji(238,112,'😊',20)
    +fleche(106,92,120,92,R,0,2.500)+fleche(120,104,106,104,R,0,2.500)+fleche(336,100,310,100,'#E08A1E',0,2.500)+tx(83,18,'En hiver',13,B)+tx(257,18,'En été',13,O)
    +tx(83,186,'la chaleur reste dedans',11.5,R)+tx(257,186,'la chaleur reste dehors',11.5,O)+tx(170,201,'en orange : l’isolation, dans les murs',10.500),'Une maison bien isolée garde la chaleur en hiver et la fraîcheur en été');

  const avenir=svg(196,r(0,0,166,196,'#F6DDBF')+r(174,0,166,196,'#DDEFFA')+tx(83,18,'Si rien ne change',12.5,R)+tx(257,18,'Si l’on agit',12.5,V)+soleil(140,48,15)+soleil(316,44,10)
    +[12,52,92].map((x,i)=>gratte(x,116,30,[56,70,48][i],'#B5A79A')).join('')+r(0,116,166,54,'#55565E')+lig('M0 143H166','#fff',2,'stroke-dasharray="10 8"')+[20,54,88,122,150].map(x=>emoji(x,137,'🚗',20)).join('')+[16,50,84,118,148].map(x=>emoji(x,164,'🚗',20)).join('')
    +[184,224,264].map((x,i)=>gratte(x,116,30,[56,70,48][i],'#E9CDB0')+r(x-1,116-[56,70,48][i]-5,32,6,'#4F8A45',S)).join('')+r(174,116,166,54,'#A9CF8C')+r(174,136,166,16,'#8B8C94')+r(174,154,166,11,'#C98474')+[218,258,300,328].map(x=>grand(x,130,.55)).join('')+emoji(210,150,'🚌',20)+emoji(244,166,'🚲',17)+emoji(290,166,'🚲',17)
    +tx(83,187,'voitures, goudron, chaleur',11)+tx(257,187,'arbres, bus, vélos',11),'Le même quartier en 2050 : plein de voitures et de goudron, ou avec des arbres, des bus et des vélos');

  return {
    'habiter-geographe':[
      {id:'geo-cm2-place',titre:'Un même lieu, plusieurs fonctions',avant:"Habiter, c'est plus que se loger",svg:place,note:'La place a aussi plusieurs usagers : les commerçants, les élèves, les joueurs.'},
      {id:'geo-cm2-couches',titre:'Une carte en couches',avant:'Les outils numériques',svg:couches,note:'C’est ce que fait un système d’information géographique (SIG).'},
      {id:'geo-cm2-paysage',titre:'Les trois plans d’un paysage',avant:'Lire un paysage',svg:paysage,legende:['Le premier plan : la route et le pont, aménagés par les humains. La rivière vient de la nature.','Le deuxième plan : des arbres, des maisons, des immeubles','L’arrière-plan : les montagnes, qui viennent de la nature']}],
    'cartes-echelles':[
      {id:'geo-cm2-tole',titre:'Le T.O.L.E. sur une carte',avant:'Lire une carte',svg:tole,legende:['T comme Titre','O comme Orientation : la flèche montre le nord','L comme Légende','E comme Échelle'],note:'Carte inventée.'},
      {id:'geo-cm2-distance',titre:'De la règle à la distance réelle',avant:'Calculer une distance',svg:distance,note:'Sur ce plan, 1 cm représente 500 m. Sur ton écran, les centimètres de la règle sont agrandis ou réduits. En gris : le trajet par les rues, plus long.'},
      {id:'geo-cm2-zoom',titre:'Du monde au quartier',avant:"Changer d'échelle",svg:zoom,note:'Le cadre rouge montre la partie agrandie dans l’image suivante. Entre le pays et le quartier, il y a aussi la région, le département et la commune. Le plan du quartier est inventé.'}],
    'reperes-france-monde':[
      {id:'geo-cm2-voisins',titre:'La France et ses huit voisins',avant:'La France en Europe',svg:voisins,note:'Les points rouges montrent deux tout petits pays : Monaco et Andorre.'},
      {id:'geo-cm2-outre-mer',titre:'Les cinq départements et régions d’outre-mer',avant:"La France d'outre-mer",svg:drom,legende:['La Guadeloupe','La Martinique','La Guyane','La Réunion','Mayotte'],note:'L’équateur sépare l’hémisphère Nord et l’hémisphère Sud. Un point montre une île ou un groupe d’îles trop petit pour la carte.'},
      {id:'geo-cm2-villes-fleuves',titre:'Dix villes et cinq fleuves',avant:'Des villes et des fleuves',svg:reperes,legende:['La Seine','La Loire','La Garonne','Le Rhône','Le Rhin'],note:'Les triangles montrent les montagnes : les Vosges et le Jura à l’est, les Alpes au sud-est, le Massif central au centre, les Pyrénées au sud. Tracés simplifiés.'}],
    'deplacements-quotidiens':[
      {id:'geo-cm2-sept-sur-dix',titre:'Comment va-t-on travailler ?',avant:'Les modes de transport',svg:sept},
      {id:'geo-cm2-ville-campagne',titre:'Le lieu change les choix',avant:'Le choix dépend du lieu',svg:ruban,note:'Dessin simplifié : d’autres moyens existent dans chaque lieu.'},
      {id:'geo-cm2-intermodal',titre:'Un trajet, trois modes',avant:'Les aménagements',svg:trajet,note:'Exemple inventé du cours : l’infirmière change de mode à la gare. C’est un trajet intermodal. La longueur des bandes montre la durée, pas la distance.'}],
    'deplacements-ailleurs':[
      {id:'geo-cm2-deux-lieux',titre:'Deux lieux à situer',avant:'Pourquoi comparer',svg:ouC,note:'Mexico est la capitale du Mexique, en Amérique. Les Pays-Bas sont en Europe.'},
      {id:'geo-cm2-mexico',titre:'Se déplacer à Mexico',avant:'Mexico, une ville immense',svg:mexico,legende:['La télécabine relie les quartiers des pentes','Un minibus','Un bus rapide sur sa voie réservée','Le métro, sous la ville','La pollution de l’air'],note:'Dessin simplifié.'},
      {id:'geo-cm2-pays-bas',titre:'Se déplacer aux Pays-Bas',avant:'Les Pays-Bas',svg:paysbas,legende:['La piste cyclable, séparée des voitures par une haie','La route','Un grand parking à vélos','La gare : on combine vélo et train'],note:'Le terrain est plat. Dessin simplifié.'}],
    'ville-en-ville':[
      {id:'geo-cm2-etoile',titre:'Un réseau en étoile',avant:'En France',svg:etoile,legende:['Un nœud : la ville où les lignes se rejoignent','Une ligne de trains rapides'],note:'Tracés simplifiés, avec quelques grandes villes seulement.'},
      {id:'geo-cm2-europe-trains',titre:'De Paris vers d’autres pays',avant:'En Europe',svg:trains,legende:['Le tunnel sous la Manche, ouvert en 1994 : environ 50 km'],note:'Tracés simplifiés. La coupe n’est pas à l’échelle.'},
      {id:'geo-cm2-paris-lyon',titre:'De porte à porte',avant:'Comparer des trajets',svg:portes,note:'La partie en pointillés n’est pas mesurée : sa durée change à chaque voyage. Pour le train aussi, il faut ajouter le trajet jusqu’à la gare.'}],
    'transports-durables':[
      {id:'geo-cm2-trois-domaines',titre:'Trois domaines à relier',avant:'Le développement durable',svg:trois},
      {id:'geo-cm2-tiers',titre:'La part des transports',avant:'Les problèmes causés par les transports',svg:tiers,note:'En France, les transports sont le premier secteur : environ un tiers des rejets.'},
      {id:'geo-cm2-covoiturage',titre:'Quatre voisins, une voiture',avant:"Calculer l'effet du covoiturage",svg:covoit}],
    'reseau-internet':[
      {id:'geo-cm2-web-internet',titre:'Internet n’est pas le Web',avant:"Internet, c'est quoi",svg:services},
      {id:'geo-cm2-message',titre:'Un message de Marseille à New York',avant:'Un réseau bien réel',svg:atl,legende:['Le téléphone','L’antenne (ou la box)','Les câbles terrestres','Le câble sous-marin dans l’Atlantique','Le centre de données, puis le réseau américain','L’ordinateur de la personne'],note:'Dessin en coupe, sans échelle. Tout cela prend moins d’une seconde.'},
      {id:'geo-cm2-equipements',titre:'Où sont les câbles et les centres de données ?',avant:'Où se trouvent les équipements',svg:equip,legende:['L’Amérique du Nord','L’Europe','L’Asie de l’Est'],note:'Lignes rouges : des câbles sous-marins. Carrés noirs : des centres de données. Carte simplifiée : il y en a aussi ailleurs, et leur nombre n’est pas réel.'}],
    'habitant-connecte':[
      {id:'geo-cm2-fuseaux',titre:'Au même moment, pas à la même heure',avant:"Un nouveau rapport à l'espace",svg:fuseaux,note:'Heures en hiver. Tokyo a 8 heures d’avance sur Paris.'},
      {id:'geo-cm2-secret',titre:'Ce que je garde pour moi',avant:'Être un citoyen responsable',svg:secret,note:'Si un message m’inquiète, je garde une preuve, je ne réponds pas et j’en parle à un adulte.'}],
    'inegalites-internet':[
      {id:'geo-cm2-trois-sur-quatre',titre:'Qui utilise Internet dans le monde ?',avant:'La fracture numérique',svg:huit,note:'La population mondiale dépasse 8 milliards d’habitants. Environ 2 milliards n’utilisent pas Internet.'},
      {id:'geo-cm2-quatre-conditions',titre:'Quatre choses à réunir',avant:'Pourquoi ces différences',svg:chaine,note:'En rouge : ce qui peut bloquer. L’illectronisme, c’est avoir du mal à utiliser les outils numériques.'},
      {id:'geo-cm2-zone-blanche',titre:'Une zone blanche',avant:'Et en France',svg:blanche,note:'En jaune : l’endroit où l’on capte l’antenne. Dessin simplifié.'}],
    'nature-en-ville':[
      {id:'geo-cm2-rues',titre:'Deux rues, le même jour',avant:'À quoi sert-elle',svg:rues,note:'Le goudron garde la chaleur : c’est un îlot de chaleur. Les thermomètres montrent une idée, pas une mesure.'},
      {id:'geo-cm2-corridor',titre:'Un passage pour les animaux',avant:'Relier les espaces verts',svg:corridor},
      {id:'geo-cm2-berges',titre:'Les berges du Rhône à Lyon',avant:"Des exemples d'aménagements",svg:lyon,note:'Dessin simplifié.'}],
    'recycler':[
      {id:'geo-cm2-trier',titre:'Chaque déchet à sa place',avant:'Bien trier',svg:trier,note:'Les couleurs des bacs changent selon la commune : lis toujours les consignes.'},
      {id:'geo-cm2-bouteille',titre:'Le voyage d’une bouteille',avant:"Le voyage d'une bouteille",svg:boucle,legende:['Je dépose la bouteille dans le conteneur','Un camion la transporte','On enlève les bouchons et les objets étrangers','On casse le verre en petits morceaux','On le fait fondre dans un four','On fabrique une nouvelle bouteille'],note:'Le verre peut recommencer ce voyage de très nombreuses fois.'},
      {id:'geo-cm2-ordre',titre:'Dans quel ordre agir ?',avant:"Recycler, c'est plus que trier",svg:ordre,note:'Le déchet le moins polluant est celui que l’on ne produit pas.'}],
    'ecoquartier':[
      {id:'geo-cm2-ecoquartier',titre:'Visite un écoquartier',avant:'Ses caractéristiques',svg:eco,legende:['Énergie : des panneaux solaires','Eau : un bassin pour la pluie','Nature : un toit végétalisé','Nature : un jardin partagé','Déplacements : le tramway et la piste cyclable','Déchets : un compost collectif','Activités : l’école et un commerce tout près'],note:'Quartier inventé. On y trouve aussi des logements pour des familles aux revenus différents : c’est la mixité sociale.'},
      {id:'geo-cm2-isolation',titre:'À quoi sert l’isolation ?',avant:'Des exemples',svg:isolation},
      {id:'geo-cm2-2050',titre:'Un quartier, deux avenirs possibles',avant:"Imaginer l'avenir d'un quartier",svg:avenir,note:'Deux scénarios pour le même quartier en 2050. Rien n’est écrit d’avance.'}],
  };
})();
