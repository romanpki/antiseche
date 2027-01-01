// Illustrations des cours d'histoire 3e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['histoire-3e']=(function(){
  const {svg,r,p,num,S,fleche,monde,france,xy,maison,arbre}=ILLU;

  // ── Outils du fichier ──
  const N='#2B2B3A',R='#B3261E',V='#2F6239',B='#1F4F7A',O='#7A5A08',M='#5B2C83',G='#5A5A66';
  const tx=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const txh=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  const lignes=(x,y,l,f=11,c=N,a)=>l.map((s,i)=>tx(x,y+i*(f+2.5),s,f,c,a)).join('');
  const n7=(n,x,y)=>`<circle cx="${x}" cy="${y}" r="7.5" fill="#fff" stroke="${R}" stroke-width="1.6"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${R}">${n}</text>`;
  const lig=(d,c,e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const pil=(x,y,w,h,f,c)=>r(x,y,w,h,f,`rx="8"${c?` stroke="${c}" stroke-width="1.5"`:''}`);
  // Boîte de schéma : titre en gras coloré puis lignes, centrés.
  const boite=(x,y,w,h,f,c,l,t1=12,t2=10.5)=>{const H=t1+(l.length-1)*(t2+2.5),y0=y+(h-H)/2+t1-1.5;return pil(x,y,w,h,f,c)+l.map((s,i)=>tx(x+w/2,+(y0+i*(t2+2.5)).toFixed(1),s,i?t2:t1,i?N:c)).join('');};
  const gens=(x,y,c,k=1)=>rond(x,y-28*k,5.5*k,c)+p(`M${x-8*k} ${y}V${y-13*k}Q${x-8*k} ${y-20*k} ${x} ${y-20*k}Q${x+8*k} ${y-20*k} ${x+8*k} ${y-13*k}V${y}Z`,c);
  const cles=l=>`<div class="illu-cles">${l.map(([c,s])=>`<span><i style="background:${c}"></i>${s}</span>`).join('')}</div>`;
  // ── Cartes ──
  const zone=(...a)=>ILLU.zone(...a).replace(/stroke-width="\.3"/g,'stroke-width=".08"');
  const bouts=MONDE.France.split('M').slice(1),HEXA='M'+bouts.slice(1).join('M');
  const dansZone=([lonO,latN,lonE],c)=>{const [a,b]=xy(lonO,latN),k=340/(xy(lonE,latN)[0]-a);return `<g transform="scale(${k.toFixed(3)}) translate(${-a} ${-b})">${c}</g>`;};
  const pays=(d,c)=>p(d,c,'stroke="#fff" stroke-width=".08"');
  const trace=(l,pos)=>'M'+l.map(q=>pos(...q).join(' ')).join('L');
  const point=(q,a=4,c=N)=>rond(...q,a,c,'stroke="#fff" stroke-width="1.3"');
  // Nom posé sur une carte, décalé de (dx,dy) ; avec n, un numéro relié au lieu.
  const nom=(pos,s,lon,lat,f=11,c=N,dx=0,dy=0,a)=>{const q=pos(lon,lat);return txh(q[0]+dx,q[1]+dy+4,s,f,c,a);};
  const rep=(pos,n,lon,lat,dx,dy)=>{const q=pos(lon,lat);return lig(`M${q[0]} ${q[1]}L${q[0]+dx} ${q[1]+dy}`,R,1.4)+rond(...q,2.8,R,'stroke="#fff" stroke-width="1"')+n7(n,q[0]+dx,q[1]+dy);};
  const AUJ='Carte dessinée avec les frontières d’aujourd’hui.';
  const URSS=['Russia','Ukraine','Belarus','Moldova','Estonia','Latvia','Lithuania','Georgia','Armenia','Azerbaijan','Kazakhstan','Uzbekistan','Turkmenistan','Kyrgyzstan','Tajikistan'];
  // ── Frises ── ech : date vers abscisse ; cran : années en cases ; jalon : numéro relié à sa date.
  const ech=(a0,a1,x0=12,x1=328)=>a=>+(x0+(a-a0)/(a1-a0)*(x1-x0)).toFixed(1);
  const cran=(f,a0,a1,y)=>[...Array(a1-a0)].map((_,i)=>r(f(a0+i),y,+(f(a0+i+1)-f(a0+i)).toFixed(1),18,i%2?'#E4E1EC':'#F1F0F8','stroke="#B9B3C7"')+tx(+((f(a0+i)+f(a0+i+1))/2).toFixed(1),y+13,a0+i,11)).join('');
  const regle=(f,l,y,a0,a1)=>lig(`M${f(a0)} ${y}H${f(a1)}`,N,2)+l.map(a=>lig(`M${f(a)} ${y-4}V${y+4}`,N,1.5)+tx(f(a),y+17,a,11)).join('');
  const bande=(f,a,b,y,h,c,s='',ct='#fff',t=11)=>r(f(a),y,+(f(b)-f(a)).toFixed(1),h,c,'rx="2"')+(s?tx(+((f(a)+f(b))/2).toFixed(1),y+h/2+4,s,t,ct):'');
  const jalon=(f,n,a,yb,y,dx=0)=>lig(`M${f(a)} ${yb}L${f(a)+dx} ${y}`,R,1.5)+num(n,f(a)+dx,y);

  // ═══ 1. Première Guerre mondiale ═══
  const Z14=[-12,62,50,31];
  const alliances=zone(Z14,{'#6F9BCB':['United Kingdom','Ireland',...URSS,'Finland'],'#DDA15E':['Germany','Austria','Hungary','Czechia','Slovakia','Slovenia','Croatia','Bosnia and Herz.','Bulgaria','Turkey','Syria','Lebanon','Iraq','Israel','Palestine','Jordan']},
    pos=>dansZone(Z14,pays(HEXA,'#6F9BCB'))+nom(pos,'France',2.4,46.8)+nom(pos,'Royaume-Uni',-3.5,54.2)+nom(pos,'Russie',37,56,13)+nom(pos,'Allemagne',10.3,51.3)+nom(pos,'Autriche-Hongrie',17,47.6)+nom(pos,'Bulgarie',25.4,42.9)+nom(pos,'Empire ottoman',35,38.8)
      +rep(pos,1,18.4,43.86,-8,26),'Carte des alliances de 1914 : Triple Entente et empires centraux')+cles([['#6F9BCB','Triple Entente'],['#DDA15E','empires centraux et alliés']]);

  const f14=ech(1914,1919);
  const frise14=svg(226,r(0,0,340,226,'#FBFAFF')+cran(f14,1914,1919,82)
    +bande(f14,1914.6,1914.9,54,22,'#3F7A4A')+bande(f14,1914.9,1918,54,22,'#7A5230','guerre de position')+bande(f14,1918,1918.86,54,22,'#3F7A4A')
    +tx(f14(1914.6)-38,16,'guerre de mouvement',10.5,V,'start')+lig(`M${f14(1914.72)} 21V53`,V,1.3)+tx(324,16,'mouvement',10.5,V,'end')+lig(`M${f14(1918.4)} 21V53`,V,1.3)
    +num(1,f14(1914.7)+32,36)+lig(`M${f14(1914.7)+22} 39L${f14(1914.72)+2} 52`,R,1.3)
    +bande(f14,1916.13,1916.95,108,20,'#8C5B5B','Verdun','#fff',10.5)+bande(f14,1916.5,1916.9,134,20,'#8C5B5B')+tx(f14(1916.9)+5,148,'Somme',11,'#6E3F3F','start')
    +bande(f14,1915.3,1917,162,20,'#4A4650','')+tx(f14(1915.3),198,'génocide des Arméniens',11,N,'start')+tx(f14(1915.3),212,'(1915-1916)',11,N,'start')
    +[[2,1917.27,122],[3,1918.17,122],[4,1918.86,122]].map(([n,a,y])=>jalon(f14,n,a,100,y)).join(''),'Frise de 1914 à 1918 : guerre de mouvement, guerre de position, retour du mouvement');

  const totale=svg(244,r(0,0,340,244,'#FBFAFF')+[['Humaines','#E3EEF8',B,['soldats au front,','femmes aux champs','et à l’usine'],6,6],['Économiques','#FFF0CC',O,['les usines font','des armes','et des obus'],188,6],['Financières','#E4F3DC',V,['les civils prêtent','de l’argent à l’État','(emprunts)'],6,164],['Morales','#F1E6F5',M,['propagande,','censure'],188,164]].map(([a,f,c,l,x,y])=>boite(x,y,146,74,f,c,[a,...l],13,11)).join('')
    +boite(95,98,150,48,'#4A4650','#4A4650',[''],13)+tx(170,118,'L’État dirige',13,'#fff')+tx(170,134,'l’effort de guerre',12,'#fff')
    +fleche(79,81,112,97,N,0,2.2)+fleche(261,81,228,97,N,0,2.2)+fleche(79,163,112,147,N,0,2.2)+fleche(261,163,228,147,N,0,2.2),'Quatre types de ressources mobilisées par l’État : humaines, économiques, financières et morales');

  // ═══ 2. Totalitarismes ═══
  const controle=svg(224,r(0,0,340,224,'#FBFAFF')+[[['Parti unique','pas d’élections','libres'],4,6],[['Culte du chef','un chef','tout-puissant'],4,82],[['Propagande','affiches, radio,','défilés'],4,158],[['Idéologie','une seule pensée','officielle'],226,6],[['Jeunesse','embrigadée'],226,82],[['Terreur','police politique,','camps'],226,158]].map(([l,x,y])=>boite(x,y,110,60,x<9?'#EDEBF4':'#F7EBE6',x<9?'#3F3A5A':'#8A3A2A',l,12.5,11)+(x<9?fleche(115,y+30,136,y<50?84:y>100?140:112,N,0,2.2):fleche(225,y+30,204,y<50?84:y>100?140:112,N,0,2.2))).join('')
    +rond(170,112,36,'#fff',`stroke="${N}" stroke-width="2"`)+gens(152,120,'#8B8790',.75)+gens(170,120,'#8B8790',.75)+gens(188,120,'#8B8790',.75)+tx(170,135,'individus',11),'Six moyens de contrôle entourent les individus : parti unique, culte du chef, propagande, idéologie, jeunesse embrigadée, terreur');

  const f17=ech(1917,1940);
  const troisPays=svg(262,r(0,0,340,262,'#FBFAFF')+regle(f17,[1920,1925,1930,1935],238,1917,1940)
    +[['URSS',16],['Allemagne',90],['France',164]].map(([s,y])=>tx(12,y,s,13,N,'start')).join('')
    +bande(f17,1917.8,1924,22,20,'#B98A6B','Lénine')+bande(f17,1924,1940,22,20,'#8A3A2A','Staline : régime totalitaire')
    +bande(f17,1918.9,1933.08,96,20,'#6F9BCB','République de Weimar')+bande(f17,1933.08,1940,96,20,'#4A4650','Hitler, régime nazi','#fff',10)
    +bande(f17,1917,1940,170,20,'#6F9BCB')+bande(f17,1936.35,1938.4,170,20,'#2F6239')+tx(f17(1926),184,'IIIe République : une démocratie',11,'#fff')
    +[[1,1917.85,42,58],[2,1922.9,42,58],[3,1929,42,58],[4,1937,42,58],[5,1929.8,116,132],[6,1933.08,116,132],[7,1935.7,116,132],[8,1938.85,116,132],[9,1934.1,190,206],[10,1937,190,206]].map(([n,a,b,y])=>jalon(f17,n,a,b,y)).join(''),'Trois frises parallèles de 1917 à 1939 : URSS, Allemagne, France');

  const cal=(x,y)=>r(x,y,66,8,R)+[0,1].map(j=>[0,1,2,3,4,5,6].map(i=>r(x+1+i*9.2,y+10+j*12,8.5,10.5,'#FFE3A8','stroke="#7A5A08"')).join('')).join('');
  const frontpop=svg(266,r(0,0,340,266,'#FBFAFF')+[['SFIO','socialistes',6],['Radicaux','',120],['Communistes','',234]].map(([a,b,x])=>boite(x,6,100,36,'#F7EBE6','#8A3A2A',b?[a,b]:[a])).join('')
    +[[56,110],[170,170],[284,230]].map(([a,b])=>fleche(a,43,b,64,N,0,2.2)).join('')+boite(60,66,220,42,'#E4F3DC',V,['Front populaire','élections gagnées en 1936, Léon Blum'],14,11)+fleche(170,109,170,126,N,0,2.2)
    +boite(40,128,260,42,'#FFF0CC',O,['Grèves, puis accords de Matignon','juin 1936'],12.5,11)+fleche(170,171,170,188,N,0,2.2)
    +pil(4,190,332,72,'#fff',N)+cal(22,200)+[[55,'congés payés'],[170,'semaine'],[284,'hausse']].map(([x,s])=>tx(x,246,s,11)).join('')+tx(170,257,'de travail',10.5)+tx(284,257,'des salaires',10.5)+tx(55,257,'(2 semaines)',10.5)+tx(170,227,'40 h',24,B)+[0,1,2].map(i=>r(262+i*16,226-i*9,12,8+i*9,'#6FA86B',S)).join(''),'Trois partis s’unissent, gagnent en 1936, puis viennent les accords de Matignon et trois réformes');

  // ═══ 3. Deuxième Guerre mondiale ═══
  const mondeGM=monde({'#DDA15E':['Germany','Austria','Italy','Japan'],'#6F9BCB':['United Kingdom','United States of America','France','China',...URSS]},
    [[1,19.5,52,-4,-20],[2,-158,21.4,4,17],[3,-177.4,28.2,10,-13],[4,29,30.8,4,18],[5,44.5,48.7,18,-10],[6,-.5,49.3,-19,-7],[7,132,33.9,14,14]].map(a=>rep(xy,...a)).join(''),'Carte du monde des deux camps de la Deuxième Guerre mondiale, avec sept lieux')+cles([['#DDA15E','l’Axe'],['#6F9BCB','les Alliés']]);

  const f39=ech(1939,1946);
  const frise39=svg(150,r(0,0,340,150,'#FBFAFF')+cran(f39,1939,1946,66)+bande(f39,1939.67,1942,90,24,'#A8651E','victoires de l’Axe')+bande(f39,1942,1944,90,24,'#5A5A66','le tournant')+bande(f39,1944,1945.67,90,24,'#2F5F95','victoire Alliés','#fff',10)
    +bande(f39,1941.93,1945.67,120,18,'#8C5B5B','le conflit devient mondial')
    +[[1,1939.67,40],[2,1940.47,40],[3,1941.47,40],[4,1941.93,16],[5,1942.45,40],[6,1943.1,40],[7,1944.43,40],[8,1945.35,40],[9,1945.67,16]].map(([n,a,y])=>jalon(f39,n,a,66,y)).join(''),'Frise de la Deuxième Guerre mondiale avec trois phases et neuf dates');

  const ZC=[4,55.5,28,46.6];
  const carre=(q,c=N)=>r(q[0]-5,q[1]-5,10,10,c,'stroke="#fff" stroke-width="1.3"');
  const camps=zone(ZC,{'#D9D2C3':['Germany'],'#F1E7CF':['Poland']},pos=>nom(pos,'Allemagne',9.8,52.6,12,G)+nom(pos,'Pologne',17.6,53.9,12,G)
    +[['Treblinka',22.05,52.63,0,-13],['Sobibor',23.6,51.45,10,0,'start'],['Majdanek',22.6,51.22,-9,4,'end'],['Belzec',23.46,50.37,10,2,'start'],['Chelmno',18.73,52.15,-9,0,'end']].map(([s,a,b,dx,dy,an])=>carre(pos(a,b))+nom(pos,s,a,b,11,N,dx,dy,an)).join('')
    +carre(pos(19.18,50.03))+rond(...pos(19.18,50.03),2.6,'#fff')+nom(pos,'Auschwitz-Birkenau',19.18,50.03,11,N,0,15)
    +[['Dachau',11.47,48.26],['Buchenwald',11.25,51.02]].map(([s,a,b])=>rond(...pos(a,b),5,'#fff',`stroke="${N}" stroke-width="2.5"`)+nom(pos,s,a,b,11,N,0,-14)).join(''),'Carte des six centres de mise à mort en Pologne et de deux camps de concentration en Allemagne')
    +`<div class="illu-cles"><span><i style="background:${N};border-radius:0"></i>centre de mise à mort</span><span><i style="background:#fff;border:3px solid ${N};border-radius:50%;box-sizing:border-box"></i>camp de concentration</span></div>`;

  // ═══ 4. Vichy ═══
  const demar=[[-1.25,43.05],[-.85,43.5],[-.5,43.95],[-.25,44.55],[.15,45.1],[.4,45.65],[.45,46.1],[.75,46.5],[.75,47.1],[1.4,47.3],[2.07,47.22],[2.9,46.85],[3.33,46.57],[4.1,46.45],[4.7,46.75],[5.4,47.05],[5.75,46.85],[6.15,46.35]];
  const masque=`<path transform="translate(50 0)" fill-rule="evenodd" fill="#CFE6F4" d="M-60 -10H300V240H-60Z${FRANCE}"/><path transform="translate(50 0)" d="${FRANCE}" fill="none" stroke="#8B8376"/>`;
  const zones40=france(pos=>p(trace([...demar,[9,46.3],[10.5,41],[-3,41]],pos)+'Z','#F7E6A6')+p(trace([[5.8,49.7],[6,49.1],[6.1,48.95],[6.75,48.72],[7.15,48.5],[7.1,48.25],[6.9,47.95],[6.9,47.78],[7.1,47.5],[7.4,47.3],[9,47.3],[9,49.7]],pos)+'Z','#6E5A8C')+masque
    +lig(trace(demar,pos),R,3.5,'stroke-dasharray="7 5"')+nom(pos,'zone occupée',.9,48.35,12)+nom(pos,'zone libre',3.3,44.7,12)+nom(pos,'Alsace-Moselle',9.6,50.1)+nom(pos,'annexée',9.6,49.45)+nom(pos,'océan',-4.6,46.2,10.5,B)+nom(pos,'Atlantique',-4.6,45.6,10.5,B)
    +[['Paris',2.35,48.86,0,-12],['Vichy',3.42,46.13,2,13],['Montoire',.87,47.75,-32,2]].map(([s,a,b,dx,dy])=>point(pos(a,b))+nom(pos,s,a,b,11,N,dx,dy)).join(''),'Carte de la France de 1940 : zone occupée, zone libre, Alsace-Moselle annexée, ligne de séparation','#C98B7A')+cles([['#C98B7A','zone occupée'],['#F7E6A6','zone libre'],['#6E5A8C','zone annexée'],[R,'limite entre les zones']]);

  const f40=ech(1940,1945);
  const deuxFrance=svg(216,r(0,0,340,106,'#F4EDEA')+r(0,106,340,110,'#E8F0F8')+tx(10,18,'Vichy et la collaboration',13,'#8A3A2A','start')+tx(10,206,'De Gaulle et la Résistance',13,B,'start')+cran(f40,1940,1945,97)
    +[[1,1940.52,42],[2,1940.8,70],[3,1942.54,56],[4,1942.86,76],[5,1943.12,42]].map(([n,a,y])=>jalon(f40,n,a,97,y)).join('')
    +[[6,1940.46,146],[7,1943.4,146],[8,1944.2,166],[9,1944.43,138],[10,1944.65,166]].map(([n,a,y])=>jalon(f40,n,a,115,y)).join(''),'Frise de 1940 à 1944 : en haut Vichy et la collaboration, en bas de Gaulle et la Résistance');

  const cnr=svg(232,r(0,0,340,232,'#FBFAFF')+boite(6,8,128,74,'#E3EEF8',B,['Londres','de Gaulle,','la France libre (FFL)'],14,11)+boite(206,8,128,74,'#E4F3DC',V,['France','mouvements de la','Résistance intérieure'],14,11)
    +fleche(136,45,204,45,N,0,2.5)+tx(170,24,'envoie',11)+tx(170,36,'Jean Moulin',10.8)+tx(170,64,'pour unifier',10.5)
    +fleche(70,83,120,108,B,0,2.5)+fleche(270,83,220,108,V,0,2.5)+boite(56,110,228,46,'#FFF0CC',O,['CNR, 27 mai 1943','Conseil national de la Résistance'],14,11.5)+fleche(170,157,170,178,N,0,2.5)
    +boite(40,180,260,44,'#fff',N,['Mars 1944 : un programme','pour la France libérée'],12.5,12),'De Gaulle envoie Jean Moulin en France pour unifier la Résistance : création du CNR, puis programme');

  // ═══ 5. Décolonisation ═══
  const CG='#6FA86B',CR='#D98472';
  const AOF=['Senegal','Mali','Mauritania','Niger','Burkina Faso','Benin',"Côte d'Ivoire",'Chad','Central African Rep.','Congo','Gabon','Cameroon','Togo','Madagascar'];
  const ZD=[-21,41,126,-27];
  const indep=zone(ZD,{[CG]:['India','Pakistan','Bangladesh',...AOF],[CR]:['Vietnam','Laos','Cambodia','Algeria']},pos=>nom(pos,'Algérie',2.5,29.5)+nom(pos,'1962',2.5,24.5,12)+nom(pos,'Afrique française',4,17.5)+nom(pos,'1960',4,12.5,12)+nom(pos,'Madagascar',60,-19)+nom(pos,'1960',60,-24,12)
    +nom(pos,'Inde, Pakistan',78,24)+nom(pos,'1947',78,19,12)+nom(pos,'Indochine',107,23.5)+nom(pos,'1954',107,18.5,12)+nom(pos,'océan Indien',74,-6,11,B)+rep(pos,1,107.6,-6.9,-20,16),'Carte des indépendances en Afrique et en Asie : Inde et Pakistan 1947, Indochine 1954, Afrique française 1960, Algérie 1962')+cles([[CG,'indépendance plutôt négociée'],[CR,'indépendance par la guerre']]);

  const ZI=[56,37.5,104,6];
  const partition=zone(ZI,{'#E8B45A':['India'],'#7FB08A':['Pakistan','Bangladesh']},pos=>nom(pos,'Inde',78.5,22.5,15)+nom(pos,'majorité hindoue',78.5,20.3,11)+nom(pos,'Pakistan',66.2,29.6,13)+nom(pos,'majorité',66.2,27.5,10.5)+nom(pos,'musulmane',66.2,25.7,10.5)+nom(pos,'Pakistan (partie est)',93.5,18.5,11)
    +nom(pos,'océan Indien',88,10.5,11,B)+lig(trace([[90.3,22.8],[92.5,19.6]],pos),N,1)
    +((a,b,c,d)=>fleche(...a,...b,R,0,3)+fleche(...c,...d,M,0,3))(pos(71.5,28.6),pos(76.3,26.8),pos(77.2,29),pos(72.6,30.9))+((a,b,c,d)=>fleche(...a,...b,R,0,3)+fleche(...c,...d,M,0,3))(pos(89.3,24.7),pos(85.2,25),pos(85.2,23.6),pos(89.4,23.4)),'Carte de la partition de 1947 entre l’Inde et le Pakistan avec des flèches de déplacements dans les deux sens');

  const f45=ech(1945,1964,18);
  const decolo=svg(190,r(0,0,340,190,'#FBFAFF')+regle(f45,[1945,1950,1955,1960],146,1945,1964)
    +[[1,1947.6,62],[2,1954.35,34],[3,1955.3,62],[4,1960.5,62],[5,1961.7,34],[6,1962.5,62]].map(([n,a,y])=>jalon(f45,n,a,146,y)).join('')
    +bande(f45,1946.9,1954.55,98,24,'#A8443A','guerre d’Indochine')+bande(f45,1954.83,1962.5,98,24,'#8A3A2A','guerre d’Algérie')+bande(f45,1947.2,1964,172,12,'#8B95A3')+tx(f45(1955.6),182,'pendant la guerre froide',10.5,'#fff'),'Frise de la décolonisation de 1945 à 1962 : guerres d’Indochine et d’Algérie, six dates');

  // ═══ 6. Guerre froide ═══
  const pts=k=>MONDE[k].split('M').slice(1).map(s=>s.replace('Z','').split('L'));
  // Frontière commune à deux pays : segments dont les deux bouts sont dans les deux tracés.
  const commune=(a,b)=>{const E=new Set(pts(b).flat());return pts(a).flatMap(l=>l.slice(1).map((q,i)=>E.has(q)&&E.has(l[i])?`M${l[i]}L${q}`:'')).join('');};
  const INTER=[[12.3,50.3],[11.9,50.4],[11.4,50.4],[10.7,50.25],[10.1,50.5],[10,50.8],[10,51.1],[10.2,51.3],[9.95,51.4],[10.5,51.6],[10.6,52],[10.9,52.1],[11,52.4],[10.8,52.6],[10.9,52.8],[11.5,53],[11.1,53.2],[10.6,53.4],[10.85,53.7],[10.9,54]];
  const ESTRDA=[[12,54.2],[12.5,54.5],[13.7,54.1],[14.1,53.8],[14.4,53.2],[14.1,53],[14.4,52.6],[14.7,52.1],[14.6,51.8],[15,51.1],[14.6,51],[14.3,51.2],[14.1,50.9],[13.3,50.7],[12.9,50.4]];
  const ZF=[-12,66,45,35],OUEST='#8FB3DB',EST='#E0917F';
  const rideau=zone(ZF,{[OUEST]:['United Kingdom','Norway','Denmark','Netherlands','Belgium','Luxembourg','Germany','Italy','Portugal','Greece','Turkey','Iceland'],[EST]:[...URSS,'Poland','Czechia','Slovakia','Hungary','Romania','Bulgaria','Albania']},
    pos=>dansZone(ZF,pays(HEXA,OUEST))+p(trace([...INTER,...ESTRDA],pos)+'Z',EST,'stroke="#fff" stroke-width=".6"')
      +lig(trace(INTER,pos),N,4)+dansZone(ZF,`<path d="${[['Germany','Czechia'],['Czechia','Austria'],['Slovakia','Austria'],['Hungary','Austria'],['Hungary','Slovenia'],['Hungary','Croatia'],['Hungary','Serbia'],['Romania','Serbia'],['Bulgaria','Serbia'],['Bulgaria','Macedonia'],['Bulgaria','Greece'],['Bulgaria','Turkey']].map(a=>commune(...a)).join('')}" fill="none" stroke="${N}" stroke-width=".63" stroke-linecap="round"/>`)
      +point(pos(13.4,52.5),4,R)+lig(`M${pos(13.4,52.5).join(' ')}L${pos(15.5,57.2).join(' ')}`,R,1.2)+nom(pos,'Berlin',16,57.9,11,R)+nom(pos,'URSS',36,54.5,15)+nom(pos,'RFA',8.7,49.8,10.5)+nom(pos,'RDA',12.6,51.6,10)+nom(pos,'France',2.4,46.9)+nom(pos,'Pologne',20.3,52.2)+nom(pos,'Italie',12.6,41.6)+nom(pos,'Royaume-Uni',-4,54.3)+nom(pos,'Turquie',34,39)+nom(pos,'Yougoslavie',17.2,44.4,10.3,G)+nom(pos,'Roumanie',26,46.3),'Carte de l’Europe coupée en deux par le rideau de fer, avec Berlin en RDA')+cles([[OUEST,'membres de l’OTAN'],[EST,'pacte de Varsovie'],['#DCD6C6','autres pays'],[N,'rideau de fer']]);

  const berlin=(x,an,l1,l2,c)=>r(x,24,108,118,'#F0C9BF',S)+tx(x+54,16,an,13,R)+p(`M${x+54} 46Q${x+12} 44 ${x+14} 80T${x+54} 114Z`,OUEST,S)+p(`M${x+54} 46Q${x+96} 44 ${x+94} 80T${x+54} 114Z`,'#C96B58',S)+tx(x+35,84,'Ouest',10.5)+tx(x+73,84,'Est',10.5,'#fff')+c+tx(x+13,137,'RDA',10.3,N,'start')+tx(x+54,158,l1,11.5)+tx(x+54,172,l2,10.5);
  const avion=(x,y)=>p(`M${x-8} ${y}L${x+6} ${y-2}L${x+9} ${y}L${x+6} ${y+2}ZM${x-2} ${y-8}H${x+1}L${x+4} ${y}L${x+1} ${y+8}H${x-2}L${x} ${y}ZM${x-8} ${y-4}H${x-6}L${x-5} ${y}L${x-6} ${y+4}H${x-8}Z`,B);
  const murB=x=>lig(`M${x+54} 46Q${x+12} 44 ${x+14} 80T${x+54} 114Z`,N,5);
  const berlin3=svg(180,r(0,0,340,180,'#FBFAFF')+berlin(2,'1948-1949','Le blocus','et le pont aérien',lig('M4 80H15','#6B6875',5)+lig('M5 74L13 86M13 74L5 86',R,2.5)+lig('M6 35H46',B,1.5,'stroke-dasharray="4 3"')+fleche(38,36,42,58,B,0,2)+avion(20,35))
    +berlin(116,'1961','Le mur','entoure Berlin-Ouest',murB(116))
    +berlin(230,'1989','La chute du mur','9 novembre',`<path d="M284 46Q242 44 244 80T284 114Z" fill="none" stroke="${N}" stroke-width="5" stroke-dasharray="9 11"/>`+fleche(268,97,300,97,'#fff',0,2.5)+fleche(300,65,268,65,'#fff',0,2.5)),'Trois plans de Berlin : blocus de 1948 à 1949, mur de 1961, chute du mur en 1989');

  const crises=monde({[OUEST]:['United States of America'],[EST]:URSS},nom(xy,'États-Unis',-100,41)+nom(xy,'URSS',90,62,12)
    +[[1,13.4,52.5,-14,-16],[2,19,47.5,-20,8],[3,127.5,38,14,-4],[4,-79,22,-10,12],[5,107.5,16,12,10],[6,66,34,-4,17]].map(a=>rep(xy,...a)).join(''),'Carte du monde des crises et conflits de la guerre froide')+cles([[OUEST,'États-Unis'],[EST,'URSS']]);

  // ═══ 7. Projet européen ═══
  const ZU=[-12,67,36,33.4],VAG=[['#1F4F94',['Germany','Italy','Belgium','Netherlands','Luxembourg']],['#5B8FC7',['Ireland','Denmark']],['#E0A93A',['Greece','Spain','Portugal']],['#6FA86B',['Austria','Finland','Sweden']],['#D98472',['Poland','Czechia','Slovakia','Hungary','Slovenia','Estonia','Latvia','Lithuania','Cyprus']],['#A888C4',['Bulgaria','Romania','Croatia']]];
  const vagues=zone(ZU,{...Object.fromEntries(VAG),'#C9D6E4':['United Kingdom']},pos=>dansZone(ZU,pays(HEXA,'#1F4F94'))
    +[[1,2.4,46.7],[1,10.2,51.2],[1,12.5,42.6],[1,5.6,52.3],[1,4.1,50.6],[2,-8,53.2],[2,9.2,56.2],[3,22,39.5],[3,-3.5,40],[3,-8.2,39.6],[4,14.5,47.5],[4,26,62.5],[4,15,61],[5,19.5,52],[5,15.4,49.8],[5,19.6,48.7],[5,19.2,46.7],[5,14.5,46],[5,25.8,58.8],[5,25,57],[5,24,55.3],[5,33,35.1],[6,25.3,42.7],[6,25,45.8],[6,16.2,45.3]].map(([n,a,b])=>n7(n,...pos(a,b))).join('')
    +nom(pos,'Royaume-Uni',-3.5,56.6,10.5)+nom(pos,'1973 à 2020',-3.5,55.3,10.5),'Carte des élargissements de la Communauté puis de l’Union européenne, de 1957 à 2013')+cles(VAG.map(([c],i)=>[c,`<b>${i+1}</b>&nbsp;${['1957','1973','1981 et 1986','1995','2004','2007 et 2013'][i]}`]));

  const PAL=[[1957,6],[1973,9],[1981,10],[1986,12],[1995,15],[2004,25],[2007,27],[2013,28],[2020,27]],fu=ech(1957,2026,30,330),hu=n=>+(168-n*5).toFixed(1);
  const membres=svg(206,r(0,0,340,206,'#FBFAFF')+[0,10,20].map(n=>lig(`M30 ${hu(n)}H330`,'#DDD9E8',1)+tx(24,hu(n)+4,n,11,G,'end')).join('')
    +PAL.map(([a,n],i)=>r(fu(a),hu(n),+(fu((PAL[i+1]||[2026])[0])-fu(a)).toFixed(1),+(168-hu(n)).toFixed(1),i%2?'#8FB3DB':'#5B8FC7')).join('')+lig('M30 168H330',N,2)
    +[[6,36,-5],[9,106,-5],[10,139,-5],[12,162,-5],[15,213,-5]].map(([n,x,d])=>tx(x+(n===6?24:8),hu(n)+d,n,12,B)).join('')+tx(240,hu(25)-5,'25',12,B)+tx(254,hu(28)-6,'27',12,B)+tx(287,hu(28)-5,'28',12,B)+tx(316,hu(27)-5,'27',12,B)
    +[[1957,'1957'],[1973,'1973'],[1986,'1986'],[1995,'1995'],[2004,'2004'],[2020,'2020']].map(([a,s])=>lig(`M${fu(a)} 168V173`,N,1.5)+tx(a===1957?fu(a)+6:fu(a),186,s,11)).join('')+tx(30,14,'nombre de pays membres',11,G,'start'),'Graphique en escalier du nombre de pays membres, de 6 en 1957 à 27 depuis 2020');

  const appro=svg(226,r(0,0,340,226,'#FBFAFF')+[['1951','CECA',['charbon','et acier'],'#DCE7F4'],['1957','CEE',['marché','commun'],'#C3D7EE'],['1985','Schengen',['circuler','librement'],'#A9C6E8'],['1992','UE',['citoyenneté','européenne'],'#8FB3DB'],['2002','euro',['pièces','et billets'],'#F3D37A']].map(([a,b,l,c],i)=>{const x=4+i*66.5,y=134-i*26;return r(x,y,66,222-y,c,S)+tx(x+33,y-5,a,12.5,R)+tx(x+33,y+18,b,12)+lignes(x+33,y+34,l,10.3);}).join('')+tx(8,18,'L’approfondissement :',12.5,N,'start')+tx(8,34,'une union de plus en plus forte',11,N,'start'),'Escalier de cinq marches : CECA 1951, CEE 1957, Schengen 1985, Union européenne 1992, euro en circulation 2002');

  // ═══ 8. Après 1989 ═══
  const conflits=monde({},[[1,47.7,29.3,8,18],[2,18,44,-20,9],[3,30,-2,-16,10],[4,-74,40.7,14,-10],[5,66,34,14,-6],[6,43.5,33,-24,17],[7,2.35,48.9,-20,-10],[8,32,49,6,-18]].map(a=>rep(xy,...a)).join(''),'Carte du monde de huit conflits et attentats depuis 1991');

  const pole=(x,y,a,s,c,f=11)=>rond(x,y,a,c,'stroke="#fff" stroke-width="1.5"')+tx(x,y+4,s,f,'#fff');
  const ordres=svg(196,[0,1,2].map(i=>r(2+i*114,2,108,192,'#F1F4F9','rx="9"')).join('')+[['1947-1991','bipolaire'],['après 1991','hyperpuissance'],['aujourd’hui','multipolaire']].map(([a,b],i)=>tx(56+i*114,20,a,12,R)+tx(56+i*114,36,b,12.5)).join('')
    +pole(56,74,31,'États-Unis',B,10)+pole(56,144,29,'URSS','#A8443A')+lig('M58 104L53 109H59L54 114',R,2)
    +pole(170,104,38,'États-Unis',B,12)+[[134,62],[206,64],[136,152],[204,150],[170,164]].map(([x,y])=>rond(x,y,6,'#A9B0BD')).join('')
    +pole(264,72,30,'États-Unis',B,10)+pole(314,96,20,'Chine','#A8443A')+pole(254,124,19,'UE','#3F6FA8')+pole(307,138,19,'Russie','#6E5A8C',10)+pole(266,164,17,'Inde',V,10.5)+tx(56,184,'deux blocs',11)+tx(170,186,'une superpuissance',10.5),'Trois schémas : monde bipolaire, une seule superpuissance, monde multipolaire');

  const veto=svg(206,r(0,0,340,206,'#FBFAFF')+tx(170,18,'Les 5 membres permanents votent',12.5)+['États-Unis','Russie','Chine','Roy.-Uni','France'].map((s,i)=>gens(36+i*67,74,'#5B7FA8',1.1)+tx(36+i*67,90,s,11)).join('')
    +lig('M6 98H334','#8B5E3C',5)+tx(83,122,'Aucun veto',12.5,V)+tx(257,122,'Un seul veto',12.5,R)+fleche(83,128,83,146,V,0,3)+fleche(257,128,257,146,R,0,3)+boite(8,148,150,50,'#E4F3DC',V,['L’ONU peut agir','envoi de casques bleus'],12.5,11)+boite(182,148,150,50,'#FBE3E0',R,['Décision bloquée','l’ONU est paralysée'],12.5,11),'Les cinq membres permanents du Conseil de sécurité : un seul veto suffit à bloquer une décision');

  // ═══ 9. Refonder ═══
  const f44=ech(1944,1948);
  const frise44=svg(158,r(0,0,340,158,'#FBFAFF')+cran(f44,1944,1948,74)+bande(f44,1944.45,1946.8,98,22,'#2F5F95','GPRF')+bande(f44,1946.8,1948,98,22,'#8A3A2A','IVe République')
    +bande(f44,1944.45,1946.06,126,20,'#8B95A3','de Gaulle à la tête','#fff',10.5)+[[1,1944.2,48],[2,1944.3,20],[3,1945.32,48],[4,1945.78,48],[5,1946.06,20],[6,1946.79,48],[7,1947.35,48]].map(([n,a,y])=>jalon(f44,n,a,74,y)).join(''),'Frise de 1944 à 1947 : GPRF puis IVe République, avec sept dates');

  const urne=(x,y)=>r(x-15,y-16,30,22,'#9CC3E6',S)+r(x-8,y-18,16,3,N)+r(x-6,y-30,12,13,'#fff',S);
  const democ=svg(222,r(0,0,340,222,'#F3F6FB')+p('M8 54L170 6L332 54Z','#E9DDBF',S)+tx(170,34,'La démocratie',13)+tx(170,48,'redéfinie en 1944-1946',11)
    +[['politique',B,['élections','et libertés','rétablies'],8],['sociale',V,['Sécurité sociale,','nationalisations,','droit de grève'],118],['plus inclusive',M,['les femmes','votent et','sont éligibles'],228]].map(([a,c,l,x],i)=>r(x,56,104,8,'#D8CFBC',S)+r(x+3,64,98,136,'#fff',S)+tx(x+52,126,a,12.5,c)+lignes(x+52,148,l,10.8)).join('')
    +urne(60,104)+rond(170,92,19,'#DCEFD9',`stroke="${V}" stroke-width="2"`)+lig('M170 82V102M160 92H180',V,5)+gens(262,110,M)+gens(280,110,'#5B7FA8')+gens(298,110,M)+r(2,202,336,14,'#CFC7B5',S),'Un temple à trois piliers : démocratie politique, sociale, plus inclusive');

  const quatre=svg(206,r(0,0,340,206,'#FBFAFF')+boite(6,18,92,62,'#F1F0F8',G,['Président','peu de','pouvoir'],12,11)+boite(122,8,212,82,'#FFF0CC',O,['Assemblée nationale','l’essentiel du pouvoir'],15,12)+fleche(200,91,200,122,O,0,3.5)+tx(210,111,'soutient ou renverse',11,O,'start')
    +[0,1,2,3].map(i=>pil(122+i*54,126,48,30,['#E3EEF8','#F7EBE6','#E4F3DC','#F1E6F5'][i],N)+tx(146+i*54,145,'gouv.',10.5)).join('')+[0,1,2].map(i=>fleche(170+i*54,141,176+i*54,141,N,0,1.5)).join('')+tx(228,176,'des gouvernements instables :',11.5,R)+tx(228,191,'ils changent souvent',11.5,R)+lignes(52,140,['un régime','parlementaire'],11.5),'IVe République : l’Assemblée a l’essentiel du pouvoir, le président peu, les gouvernements se succèdent');

  // ═══ 10. Ve République ═══
  const instit=svg(268,r(0,0,340,268,'#FBFAFF')+pil(4,4,150,176,'#E3EEF8')+tx(79,20,'pouvoir exécutif',11,B)+pil(198,4,138,176,'#FFF0CC')+tx(267,20,'pouvoir législatif',11,O)
    +boite(30,28,118,46,'#fff',B,['Président','de la République'],13,11)+boite(30,124,118,46,'#fff',B,['Premier ministre','et gouvernement'],12,11)+boite(204,28,72,142,'#fff',O,['Assemblée','nationale'],11.5,11.5)+boite(282,28,48,142,'#fff',O,['Sénat'],12)
    +fleche(89,75,89,122,B,0,2.5)+tx(95,102,'nomme',11,B,'start')+fleche(149,46,203,46,R,0,2.5)+tx(176,62,'peut',10.5,R)+tx(176,74,'dissoudre',10.3,R)+fleche(203,146,149,146,O,0,2.5)+tx(176,137,'contrôle',10.5,O)
    +boite(4,224,332,38,'#4A4650','#4A4650',[''])+tx(170,248,'Le peuple (suffrage universel)',13,'#fff')+lig('M17 223V52',N,2.5)+lig('M17 52H24',N,2.5)+fleche(20,52,29,52,N,0,2.5)+fleche(240,223,240,172,N,0,2.5)+tx(24,206,'élit directement (depuis 1962)',11,N,'start')+tx(248,206,'élit',11,N,'start'),'Schéma des institutions de la Ve République : président, gouvernement, Parlement, peuple');

  const f58=ech(1958,2003);
  const presidents=svg(178,r(0,0,340,178,'#FBFAFF')+[[1958,1969,'de Gaulle','#3F6FA8'],[1969,1974,'2','#3F6FA8'],[1974,1981.36,'3','#3F6FA8'],[1981.36,1995.36,'Mitterrand','#B8546A'],[1995.36,2003,'Chirac','#3F6FA8']].map(([a,b,s,c])=>bande(f58,a,b,44,30,c,s.length>1?s:'','#fff',11.5)+lig(`M${f58(b)} 44V74`,'#fff',1.5)).join('')
    +num(1,f58(1971.5),59)+num(2,f58(1977.7),59)+bande(f58,1986.2,1988.35,80,18,'#E0A93A')+bande(f58,1993.25,1995.36,80,18,'#E0A93A')+bande(f58,1997.4,2002.35,80,18,'#E0A93A')+regle(f58,[1960,1970,1980,1990,2000],140,1958,2003)
    +tx(f58(1985.6),94,'cohabitations',11.5,O,'end')+tx(f58(1987.2),112,'1986',10.3)+tx(f58(1987.2),123,'1988',10.3)+tx(f58(1994),112,'1993',10.3)+tx(f58(1994),123,'1995',10.3)+tx(f58(2000),112,'1997',10.3)+tx(f58(2000),123,'2002',10.3)
    +jalon(f58,3,1981.36,44,24)+[['droite',70],['gauche',f58(1988.4)],['droite',f58(1999.2)]].map(([s,x])=>tx(x,38,s,10.5,G)).join(''),'Frise des présidents de la Ve République de 1958 à 2002 avec l’alternance de 1981 et trois cohabitations');

  const hemi=(x,y,A,C)=>p(`M${x-40} ${y}A40 40 0 0 1 ${x+12.4} ${y-38}L${x+5} ${y-15.2}A16 16 0 0 0 ${x-16} ${y}Z`,A,S)+p(`M${x+12.4} ${y-38}A40 40 0 0 1 ${x+40} ${y}H${x+16}A16 16 0 0 0 ${x+5} ${y-15.2}Z`,C,S);
  const CA='#3F6FA8',CB='#C27A1E';
  const cohab=svg(252,[['Situation habituelle',2,CA,'A'],['Cohabitation',174,CB,'B']].map(([ti,x,c,l])=>r(x,2,164,248,'#F4F5FA','rx="9"')+tx(x+82,21,ti,13,x>9?R:N)+pil(x+22,30,120,36,CA)+tx(x+82,46,'Président',12,'#fff')+tx(x+82,60,'camp A',11,'#fff')
      +hemi(x+82,152,c,c===CA?'#E3C79B':'#AFC4DE')+tx(x+66,136,l,15,'#fff')+lignes(x+82,168,['Assemblée nationale',`majorité : camp ${l}`],11)+fleche(x+82,186,x+82,204,N,0,2.5)+pil(x+22,206,120,36,c)+tx(x+82,222,'Premier ministre',12,'#fff')+tx(x+82,236,`camp ${l}`,11,'#fff')
      +(x<9?tx(x+82,90,'= même camp',12,V):tx(x+82,90,'≠ camps opposés',12,R))).join(''),'À gauche président et Assemblée du même camp, à droite camps opposés et Premier ministre de l’autre camp');

  // ═══ 11. Société ═══
  const lois=svg(262,r(0,0,340,262,'#FBFAFF')+tx(70,16,'Ce que les femmes',11.5,M)+tx(70,29,'réclament',11.5,M)+tx(255,22,'La réponse de l’État',11.5,B)+[[['être autonomes','(travail, argent)'],'1965',['sans autorisation','du mari']],[['la contraception'],'1967',['loi Neuwirth']],[['l’autorité sur','les enfants'],'1970',['autorité parentale','partagée']],[['l’IVG'],'1975',['loi Veil']],[['l’égalité','au travail'],'1983',['loi Roudy']]].map(([a,d,b],i)=>{const y=38+i*45;
      const c=(x,l,f)=>lignes(x,y+20-(l.length-1)*6.5+4,l,11,f);return pil(4,y,132,39,'#F1E6F5',M)+c(70,a,N)+fleche(138,y+20,162,y+20,N,0,2.5)+pil(166,y,170,39,'#E3EEF8',B)+tx(188,y+24,d,13,R)+c(273,b,N);}).join(''),'Cinq revendications des femmes reliées à cinq lois de 1965 à 1983');

  const f50=ech(1945,1987);
  const glorieuses=svg(150,r(0,0,340,150,'#FBFAFF')+bande(f50,1945,1973.8,60,30,'#3F7A4A','Trente Glorieuses : croissance')+bande(f50,1973.8,1987,60,30,'#8A3A2A','chômage de masse','#fff',10.5)+regle(f50,[1950,1960,1970,1980],106,1945,1987)
    +[[1,1963.5,34],[2,1968.4,34],[3,1973.8,34],[4,1974.5,12,16],[5,1983.8,34],[6,1985.7,12]].map(([n,a,y,d])=>jalon(f50,n,a,60,y,d)).join(''),'Frise de 1945 aux années 1980 : Trente Glorieuses puis crise et chômage de masse');

  const grand=(x,y,w,h)=>r(x,y-h,w,h,'#D9D2C3',S)+[...Array(Math.floor(h/12))].map((_,j)=>[...Array(Math.floor(w/9))].map((_,i)=>r(x+4+i*9,y-h+5+j*12,5,6,'#6A9CC4')).join('')).join('');
  const villes=svg(214,r(0,0,340,214,'#E9F2F8')+r(0,116,340,98,'#CFE0B8')+maison(14,94,24,18)+arbre(54,108)+arbre(68,112)+[0,1,2].map(i=>lig(`M${8+i*26} 120l18 14`,'#8C7A3C',2)).join('')
    +r(206,112,134,102,'#D9D4CC')+grand(212,122,26,84)+grand(242,122,40,60)+grand(286,122,26,96)+grand(316,122,20,54)+p('M220 186V160L234 168V160L248 168V160L262 168V186Z','#9AA3B0',S)+r(266,150,8,36,'#9A5A48',S)+r(282,168,48,18,'#F3DFC0',S)+r(282,163,48,6,R)
    +[92,110,128].map(x=>gens(x,104,'#8C5B3A',.9)).join('')+fleche(84,120,202,120,R,0,4)+[92,110,128].map(x=>gens(x,182,'#3F5F8A',.9)).join('')+fleche(84,196,202,196,B,0,4)
    +num(1,46,62)+num(2,152,98)+num(3,152,174)+num(4,262,38)+num(5,242,200)+num(6,306,200),'Schéma : habitants des campagnes et travailleurs immigrés arrivent vers les villes, grands ensembles, usines et supermarché');

  // ═══ 12. Repères ═══
  const fs=ech(1910,2010,18);
  const siecle=svg(262,r(0,0,340,262,'#FBFAFF')+[1910,1930,1950,1970,1990,2010].map(a=>lig(`M${fs(a)} 14V232`,'#DDD9E8',1)).join('')
    +[[1914.6,1918.86,10,'#4A4650','Première Guerre mondiale'],[1924,1953,34,'#8A3A2A','Staline au pouvoir'],[1933.08,1945.35,58,'#8A3A2A','Hitler au pouvoir'],[1939.67,1945.67,82,'#4A4650','Seconde Guerre mondiale'],[1940.5,1944.65,106,'#8B6A3A','régime de Vichy'],[1947,1991.95,130,'#5B7FA8','guerre froide'],[1954.83,1962.5,154,'#4A4650','guerre d’Algérie'],[1958.75,2010,178,'#2F5F95','Ve République'],[1992,2010,202,'#3F7A4A','Union européenne']].map(([a,b,y,c,s])=>{const w=fs(b)-fs(a),d=w>100;return bande(fs,a,b,y,18,c)+(d?tx(+((fs(a)+fs(b))/2).toFixed(1),y+13,s,11.5,'#fff'):b>2000?tx(fs(a)-5,y+13,s,11.5,N,'end'):tx(fs(b)+5,y+13,s,11.5,N,'start'));}).join('')
    +regle(fs,[1910,1930,1950,1970,1990],234,1910,2010),'Grande frise de 1910 à 2010 avec neuf périodes');

  const fd=ech(1936,1956,20,320);
  const situer=svg(208,r(0,0,340,208,'#FBFAFF')+regle(fd,[1940,1950],72,1936,1956)+lig(`M${fd(1940.46)} 72V40`,R,2)+rond(fd(1940.46),72,5,R)+tx(fd(1940.46),20,'une date',13,R)+tx(fd(1940.46),34,'18 juin 1940',11)+bande(fd,1947,1956,58,14,'#5B7FA8')+tx(fd(1951.5),34,'une période',13,B)+tx(fd(1951.5),49,'1947-1991',11)+fleche(fd(1955.5),65,334,65,'#5B7FA8',0,4)
    +r(10,118,232,34,'#DCE7F4',S)+r(242,118,88,34,'#FFE9B8',S)+tx(126,140,'XXe siècle',14,B)+tx(286,140,'XXIe siècle',13,O)+[['1901',12,'start'],['2000',238,'end'],['2001',262,'start']].map(([s,x,a])=>tx(x,168,s,11.5,N,a)).join('')+lig(`M50 118V152`,R,2)+tx(50,112,'1914',11,R)+lig('M244 152V178',R,2)+tx(192,190,'11 septembre 2001',11,R)+lig('M254 152V178',R,2)+tx(292,190,'euro (2002)',11,R),'Une date est un point, une période un segment ; les vingtième et vingt-et-unième siècles');

  const devoir=svg(252,r(18,4,210,244,'#fff',S)+lig('M44 4V248','#E3A7A0',1.5)+[[14,44,'#DCE7F4',2],[68,40,'#E4F3DC',2],[114,40,'#E4F3DC',2],[160,40,'#E4F3DC',2],[208,32,'#FFE9B8',1]].map(([y,h,c,k],i)=>r(50,y,172,h,c,'rx="4"')+[...Array(k+1)].map((_,j)=>lig(`M${j?56:68} ${y+9+j*11}H${j===k?170:214}`,'#8A8496',2)).join('')+num(i+1,246,y+h/2)).join('')
    +lignes(266,40,['introduction'],11.5,B,'start')+lignes(266,92,['un exemple'],11,V,'start')+lignes(266,138,['un exemple'],11,V,'start')+lignes(266,184,['un exemple'],11,V,'start')+lignes(266,228,['conclusion'],11.5,O,'start')+[92,138,184].map(y=>tx(266,y+13,'+ une date',11,V,'start')).join(''),'Une copie avec introduction, trois paragraphes et conclusion');

  // ── Rattachement aux chapitres ──
  const f=(id,titre,avant,dessin,plus={})=>({id:'histoire-3e-'+id,titre,avant,svg:dessin,...plus});
  return {
    guerre14:[
      f('alliances-1914','Deux alliances face à face','Une guerre européenne',alliances,{legende:['Sarajevo, 28 juin 1914 : assassinat de François-Ferdinand'],note:AUJ+' En 1914, elles étaient différentes : par exemple, la Pologne actuelle était partagée entre trois empires. Les colonies ne sont pas coloriées.'}),
      f('frise-1914','La Grande Guerre en trois phases',"Les soldats",frise14,{legende:['Septembre 1914 : bataille de la Marne','Avril 1917 : entrée en guerre des États-Unis','Mars 1918 : la Russie sort de la guerre','11 novembre 1918 : armistice']}),
      f('guerre-totale','Toutes les ressources au service de la guerre','Le génocide',totale)],
    totalitarismes:[
      f('controle','Comment un régime totalitaire contrôle la société',"L'URSS",controle,{note:'Dans une démocratie, au contraire : élections libres, plusieurs partis, libertés.'}),
      f('trois-pays','Trois pays entre les deux guerres',"L'Allemagne nazie",troisPays,{legende:['Octobre 1917 : révolution bolchevique','1922 : naissance de l’URSS','1929 : début de la collectivisation forcée','1936-1938 : Grande Terreur','1929 : crise économique, chômage massif','30 janvier 1933 : Hitler chancelier','1935 : lois de Nuremberg','Novembre 1938 : Nuit de cristal','6 février 1934 : les ligues manifestent','1936-1938 : Front populaire (en vert)']}),
      f('front-populaire','Le Front populaire, de l’union aux réformes','La France',frontpop)],
    guerre39:[
      f('monde-en-guerre','Un conflit mondial : deux camps, sept lieux','Les grandes étapes',mondeGM,{legende:['Pologne, envahie le 1er septembre 1939','Pearl Harbor, 7 décembre 1941','Midway, juin 1942','El Alamein, 1942','Stalingrad, août 1942 à février 1943','Normandie, 6 juin 1944','Hiroshima et Nagasaki, 6 et 9 août 1945'],note:AUJ+' Seuls les principaux pays des deux camps sont coloriés ; l’URSS a rejoint les Alliés en 1941.'}),
      f('frise-1939','Trois phases de la guerre',"Une guerre d'anéantissement",frise39,{legende:['1er septembre 1939 : invasion de la Pologne','Juin 1940 : défaite de la France','22 juin 1941 : l’Allemagne attaque l’URSS','7 décembre 1941 : Pearl Harbor','Juin 1942 : Midway','Février 1943 : victoire soviétique à Stalingrad','6 juin 1944 : débarquement en Normandie','8 mai 1945 : capitulation de l’Allemagne','2 septembre 1945 : capitulation du Japon']}),
      f('centres','Les lieux du génocide','Le bilan',camps,{note:AUJ+' Auschwitz (carré avec un point blanc) était à la fois un camp de concentration et un centre de mise à mort. Tous les camps ne sont pas représentés.'})],
    vichy:[
      f('france-1940','La France coupée en deux en 1940','Le régime de Vichy',zones40,{note:'Tracé simplifié. La zone libre est occupée à son tour en novembre 1942.'}),
      f('deux-france','Collaborer ou résister : deux histoires en parallèle','La Résistance',deuxFrance,{legende:['10 juillet 1940 : pleins pouvoirs à Pétain','Octobre 1940 : statut des Juifs, rencontre de Montoire','16-17 juillet 1942 : rafle du Vél d’Hiv','Novembre 1942 : la zone libre est occupée','1943 : STO et Milice','18 juin 1940 : appel du général de Gaulle','27 mai 1943 : création du CNR','Mars 1944 : programme du CNR','6 juin 1944 : débarquement en Normandie','25 août 1944 : libération de Paris']}),
      f('cnr','Jean Moulin unifie la Résistance','La Libération',cnr)],
    decolonisation:[
      f('carte','Des indépendances négociées ou par la guerre','Les causes',indep,{legende:['Bandung, 1955 : 29 pays dénoncent le colonialisme'],note:AUJ+' Elle montre seulement les exemples du cours. Les dates sont celles de la fin de la domination coloniale.'}),
      f('partition','1947 : la partition de l’empire des Indes','Des indépendances par la guerre',partition,{note:'Flèches : environ 15 millions de déplacés, dans les deux sens. '+AUJ+' La partie est du Pakistan de 1947 est aujourd’hui le Bangladesh.'}),
      f('frise-decolonisation','La décolonisation dans le temps','Les nouveaux États',decolo,{legende:['Août 1947 : indépendance de l’Inde et du Pakistan','Mai 1954 : défaite française à Diên Biên Phu','1955 : conférence de Bandung','1960 : indépendances en Afrique subsaharienne française','1961 : mouvement des non-alignés','5 juillet 1962 : indépendance de l’Algérie']})],
    guerrefroide:[
      f('rideau-de-fer','L’Europe coupée par le rideau de fer','Les débuts',rideau,{note:'Situation en 1955. '+AUJ+' La limite entre RFA et RDA est simplifiée ; Berlin est au milieu de la RDA.'}),
      f('crises','Un affrontement dans le monde entier','Les crises et conflits',crises,{legende:['Berlin : blocus (1948-1949), mur (1961)','Budapest (1956) et Prague (1968) : révoltes écrasées','Guerre de Corée (1950-1953)','Crise de Cuba (octobre 1962)','Guerre du Vietnam (1964-1973)','Afghanistan (1979-1989)'],note:AUJ+' L’URSS est dessinée à partir des 15 États qui en sont issus.'}),
      f('berlin','Berlin en trois dates','La fin de la guerre froide',berlin3,{note:'Plans simplifiés. Berlin-Ouest est un îlot occidental au milieu de la RDA.'})],
    europe:[
      f('elargissements','D’une Europe à 6 à une Europe à 27','Réussites et difficultés',vagues,{note:'Chaque numéro donne la date d’entrée. '+AUJ+' En 1957, seule l’Allemagne de l’Ouest (RFA) est membre. Malte, entrée en 2004, est trop petite pour être dessinée.'}),
      f('marches','L’approfondissement, marche par marche','Approfondissement et élargissement',appro),
      f('membres','L’élargissement en chiffres','Approfondissement et élargissement',membres,{note:'Élargissements de 1973, 1981, 1986, 1995, 2004, 2007 et 2013 ; départ du Royaume-Uni en 2020.'})],
    apres1989:[
      f('ordres','D’un monde à deux pôles à un monde multipolaire','Un nouvel ordre mondial',ordres,{note:'La taille des cercles est un symbole, pas une mesure. Les points gris sont les autres États.'}),
      f('conflits','Des conflits après 1989','Le terrorisme islamiste',conflits,{legende:['Koweït : guerre du Golfe (1991)','Ex-Yougoslavie (1991-1995), Kosovo (1999)','Rwanda : génocide des Tutsi (1994)','New York et Washington : 11 septembre 2001','Afghanistan (à partir de 2001)','Irak (à partir de 2003), Syrie (à partir de 2011)','Paris : attentats du 13 novembre 2015','Ukraine : Crimée (2014), invasion (24 février 2022)']}),
      f('veto','Pourquoi l’ONU est souvent paralysée','Les nouveaux enjeux',veto)],
    refonder:[
      f('frise-1944','Refonder la République en quatre ans','Punir et reconstruire',frise44,{legende:['Mars 1944 : programme du CNR','21 avril 1944 : droit de vote des femmes','Avril 1945 : premier vote des femmes','Octobre 1945 : Sécurité sociale','Janvier 1946 : de Gaulle démissionne','Octobre 1946 : Constitution de la IVe République','1947 : les ministres communistes quittent le gouvernement']}),
      f('quatrieme','Qui a le pouvoir sous la IVe République ?','Pourquoi',quatre),
      f('democratie','Une démocratie à trois dimensions','Pourquoi',democ)],
    cinquieme:[
      f('institutions','Les pouvoirs sous la Ve République','La République gaullienne',instit,{note:'Le Parlement réunit l’Assemblée nationale et le Sénat. Il vote les lois et contrôle le gouvernement.'}),
      f('presidents','Présidents, alternance et cohabitations',"L'alternance",presidents,{legende:['Georges Pompidou (1969-1974)','Valéry Giscard d’Estaing (1974-1981)','10 mai 1981 : l’alternance'],note:'La frise s’arrête en 2002, comme le cours.'}),
      f('cohabitation','Comprendre la cohabitation','La cohabitation',cohab,{note:'En cohabitation, le président doit nommer un Premier ministre de l’autre camp.'})],
    societe:[
      f('croissance','Des villes qui grandissent',"L'émancipation",villes,{legende:['La campagne : de moins en moins d’agriculteurs','L’exode rural','L’arrivée de travailleurs immigrés','Les grands ensembles','Les usines','Les supermarchés']}),
      f('lois','Une revendication, une loi, une date','Autres évolutions',lois),
      f('frise-croissance','De la croissance à la crise','Autres évolutions',glorieuses,{legende:['1963 : premier hypermarché','Mai 1968 : la jeunesse conteste l’autorité','1973 : premier choc pétrolier','1974 : majorité à 18 ans','1983 : Marche pour l’égalité et contre le racisme','1985 : Restos du cœur']})],
    reperes:[
      f('siecle','Les grandes périodes sur une même frise','Les repères',siecle),
      f('date-periode','Date, période, siècle','Situer',situer),
      f('devoir','Le plan d’un développement construit',"L'épreuve",devoir,{legende:['Introduction : le contexte, les dates','Premier paragraphe','Deuxième paragraphe','Troisième paragraphe (si besoin)','Conclusion : la réponse à la question']})]
  };
})();
