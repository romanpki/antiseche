// Illustrations des cours de géographie CE2 : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['geo-ce2']=(function(){
  const {svg,r,p,num,S,arbre,maison,eglise,fleche,etiq,emoji,perso,monde,zone,france,xy,terre}=ILLU;

  // ── Outils du fichier ──
  const R='#B3261E',V='#2F6239',B='#1F5C85',N='#2B2B3A';
  const tx=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const et=(x,y,s,f='#fff',c)=>etiq(x,y,s,Math.round(s.length*6.4+10),f,c);
  const n7=(n,x,y)=>`<circle cx="${x}" cy="${y}" r="7.5" fill="#fff" stroke="${R}" stroke-width="1.6"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${R}">${n}</text>`;
  const lig=(d,c,e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const cles=l=>`<div class="illu-cles">${l.map(([c,s])=>`<span><i style="background:${c}"></i>${s}</span>`).join('')}</div>`;
  const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  // Fenêtre sur un dessin (vb) posée en (x,y), taille w x h : ce qui dépasse est coupé.
  const vue=(x,y,w,h,vb,c)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" style="width:${w}px;height:${h}px;max-width:none;margin:0;border-radius:0">${c}</svg>`;
  const tuile=(x,y,w,h,c)=>vue(x,y,w,h,`0 0 ${w} ${h}`,c)+r(x,y,w,h,'none',S);
  const soleil=(x,y,a)=>range(10,i=>{const b=i*Math.PI/5;return lig(`M${(x+(a+3)*Math.cos(b)).toFixed(1)} ${(y+(a+3)*Math.sin(b)).toFixed(1)}L${(x+(a+8)*Math.cos(b)).toFixed(1)} ${(y+(a+8)*Math.sin(b)).toFixed(1)}`,'#E0A92E',2.5);})+rond(x,y,a,'#F7CF55','stroke="#C48F1C" stroke-width="1.5"');
  const sapin=(x,y,s=1)=>r(x-1.5*s,y-4*s,3*s,4*s,'#7A5230')+p(`M${x} ${y-26*s}L${x+9*s} ${y-4*s}H${x-9*s}Z`,'#2F6B45');
  const pic=(x,y,l,h,c='#8C93A3')=>p(`M${x-l} ${y}L${x} ${y-h}L${x+l} ${y}Z`,c)+p(`M${x-l*.3} ${y-h*.7}L${x} ${y-h}L${x+l*.3} ${y-h*.7}L${x+l*.1} ${y-h*.6}L${x-l*.06} ${y-h*.7}L${x-l*.18} ${y-h*.6}Z`,'#fff');
  const immeuble=(x,y,w,h,c='#D9CBB2')=>r(x,y-h,w,h,c,S)+range(Math.floor((h-12)/12),i=>range(Math.floor((w-4)/10),j=>r(x+4+j*10,y-h+5+i*12,6,7,'#6A9CC4')))+r(x+w/2-3,y-9,6,9,'#4A4036');
  // Enfant : vu de face (visage) ou de dos (cheveux). k : taille.
  const gars=(x,y,c,dos,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${perso(0,0,c)}${dos?`<circle cx="0" cy="-37" r="8" fill="#5A3A22"/>`:`<circle cx="-3" cy="-36" r="1.2" fill="#222"/><circle cx="3" cy="-36" r="1.2" fill="#222"/><path d="M-3 -32.5q3 3 6 0" fill="none" stroke="#5A2A20" stroke-width="1.2"/>`}</g>`;

  // ── Groupes de pays ──
  const OCEANIE=['Australia','New Zealand','Papua New Guinea','Fiji','Solomon Is.','Vanuatu','New Caledonia'];
  const AFRIQUE=['Kenya','Tanzania','Uganda','Malawi','Zambia','Zimbabwe','Mozambique','South Africa','Lesotho','eSwatini','Botswana','Ethiopia','Rwanda','Burundi','Dem. Rep. Congo','Somalia','Chad','Namibia','Senegal','Mali','Mauritania','Benin','Niger','Nigeria','Cameroon','Togo','Ghana',"Côte d'Ivoire",'Guinea','Guinea-Bissau','Liberia','Sierra Leone','Burkina Faso','Central African Rep.','Congo','Gabon','Eq. Guinea','Angola','Madagascar','Gambia','Eritrea','Djibouti','Somaliland','S. Sudan','Morocco','Algeria','Tunisia','W. Sahara','Libya','Egypt','Sudan'];
  const AMERIQUE=['Argentina','Chile','Uruguay','Brazil','Bolivia','Peru','Colombia','Venezuela','Guyana','Suriname','Ecuador','Paraguay','Falkland Is.','Canada','United States of America','Mexico','Greenland','Haiti','Dominican Rep.','Bahamas','Panama','Costa Rica','Nicaragua','Honduras','El Salvador','Guatemala','Belize','Puerto Rico','Jamaica','Cuba','Trinidad and Tobago'];
  const EUROPE=['Norway','Sweden','Belarus','Ukraine','Poland','Austria','Hungary','Moldova','Romania','Lithuania','Latvia','Estonia','Germany','Bulgaria','Greece','Albania','Croatia','Switzerland','Luxembourg','Belgium','Netherlands','Portugal','Spain','Ireland','Italy','Denmark','United Kingdom','Iceland','Slovenia','Finland','Slovakia','Czechia','Bosnia and Herz.','Macedonia','Serbia','Montenegro','Kosovo'];
  const ASIE=Object.keys(MONDE).filter(n=>n!=='France'&&n!=='Fr. S. Antarctic Lands'&&![AFRIQUE,AMERIQUE,EUROPE,OCEANIE].some(l=>l.includes(n)));
  // Le tracé « France » contient la Guyane (premier morceau), puis l'hexagone et la Corse.
  const bouts=MONDE.France.split('M').slice(1),HEXA='M'+bouts.slice(1).join('M'),GUYANE='M'+bouts[0];
  const pays=(d,c)=>p(d,c,'stroke="#fff" stroke-width=".3"');
  const P=(a,b)=>xy(a,b);

  // ── Globe : vraie projection d'un côté de la Terre, centré sur (lon0, lat0) ──
  const rad=Math.PI/180;
  const ortho=(lon0,lat0,a)=>(lon,lat)=>{
    const l=(lon-lon0)*rad,f=lat*rad,f0=lat0*rad,c=Math.sin(f0)*Math.sin(f)+Math.cos(f0)*Math.cos(f)*Math.cos(l);
    let x=Math.cos(f)*Math.sin(l),y=-(Math.cos(f0)*Math.sin(f)-Math.sin(f0)*Math.cos(f)*Math.cos(l));
    if(c<0){const h=Math.hypot(x,y)||1;x/=h;y/=h;}
    return [x*a,y*a,c];};
  const globe=(x,y,a,lon0,lat0,col='#8DBB6B')=>{
    const O=ortho(lon0,lat0,a);let d='';
    const anneau=pts=>{if(!pts.some(q=>q[2]>0)) return '';let s='',u=null;pts.forEach(q=>{if(!u||Math.hypot(q[0]-u[0],q[1]-u[1])>.9){s+=(s?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1);u=q;}});return s+'Z';};
    Object.values(MONDE).forEach(m=>m.split('M').slice(1).forEach(b=>{d+=anneau(b.replace('Z','').split('L').map(q=>{const [u,v]=q.trim().split(' ').map(Number);return O(u/340*360-180,84-v/160.48*144);}));}));
    const pole=anneau(Array.from({length:37},(_,i)=>O(i*10,-70+3*Math.sin(i*1.7))));
    return `<g transform="translate(${x} ${y})">${rond(0,0,a,'#8EC5E8')}${p(d,col,`stroke="${col}" stroke-width=".5"`)}${pole?p(pole,'#fff'):''}${rond(0,0,a,'none','stroke="#4A4036" stroke-width="1.5"')}</g>`;};

  // ═══ 1. Se repérer ═══
  const main=(x,y,l,c)=>rond(x,y,11,c,'stroke="#fff" stroke-width="2"')+tx(x,y+4.5,l,13,'#fff');
  const miroir=svg(226,r(0,0,340,226,'#F3F6EA')
    +gars(170,98,'#D98A3A',false,1.7)+main(126,76,'D',R)+main(214,76,'G',B)+tx(276,40,'Lui, en face')+tx(276,54,'de toi')
    +gars(170,212,'#4C7FB0',true,1.7)+main(126,190,'G',B)+main(214,190,'D',R)+tx(276,172,'Toi,')+tx(276,186,'vu de dos')
    +lig('M126 91V176M214 91V176','#8A8496',2,'stroke-dasharray="4 5"')+tx(62,130,'même côté,')+tx(62,144,'autre main'),'Deux enfants face à face : la main droite de l’un est du côté de la main gauche de l’autre');

  const trajet=svg(236,r(0,0,340,236,'#DCEBC8')+r(0,100,340,40,'#9AA0AA')+r(0,86,340,14,'#E6DDCB')+r(0,140,340,14,'#E6DDCB')+lig('M8 120H56M108 120H332','#fff',2,'stroke-dasharray="12 9"')
    +range(4,i=>r(66,103+i*9,30,5,'#fff'))
    +r(118,34,84,52,'#F3DFC0',S)+range(7,i=>r(114+i*13,44,13,10,i%2?'#fff':'#C5352B',S))+r(124,60,28,18,'#CFE6F4',S)+r(170,60,18,26,'#6B4A2B',S)+emoji(138,76,'🥖',16)+tx(160,30,'boulangerie')
    +r(222,164,100,27,'#C77B50',S)+r(222,191,100,27,'#E0A27C',S)+r(261,158,22,8,'#6B4A2B',S)+tx(272,209,'école',12)
    +r(38,128,4,34,'#4A4036')+r(33,104,14,30,'#2B2B3A','rx="3"')+rond(40,110,3.5,'#E0453A')+rond(40,119,3.5,'#6B5A2A')+rond(40,128,3.5,'#3A5A3A')+tx(40,174,'feu')
    +lig('M272 160V147H81V82','#B3261E',3.5)+fleche(81,90,81,68,R,0,3.5)+fleche(83,70,112,70,R,0,3)+fleche(226,147,190,147,R,0,3.5)
    +num(1,298,160)+num(2,256,130)+num(3,148,160)+num(4,112,118)+num(5,96,52),'Plan d’un trajet de l’école à la boulangerie, avec un feu et un passage piéton');

  const card=(x,y,l,s,c)=>rond(x,y,13,c,'stroke="#fff" stroke-width="2"')+tx(x,y+5,l,14,'#fff');
  const cardinaux=svg(262,r(0,0,340,262,'#F3F6EA')+rond(170,132,72,'#CFE3B4','stroke="#8DB26F" stroke-width="2"')
    +lig('M170 54V210M92 132H248','#fff',4)
    +gars(170,158,'#C5352B',true,1.25)+fleche(170,92,170,70,R,0,4)
    +card(170,48,'N','',R)+card(170,216,'S','',B)+card(260,132,'E','',B)+card(80,132,'O','',B)
    +tx(170,24,'nord : devant moi',12)+tx(170,250,'sud : dans mon dos',12)
    +soleil(306,104,13)+tx(302,144,'est :')+tx(302,158,'à ma droite')+tx(302,176,'le Soleil',10.5,'#8A5A00')+tx(302,189,'se lève',10.5,'#8A5A00')
    +soleil(36,104,13)+tx(38,144,'ouest :')+tx(38,158,'à ma gauche')+tx(38,176,'le Soleil',10.5,'#8A5A00')+tx(38,189,'se couche',10.5,'#8A5A00')
    +soleil(244,216,10)+tx(290,213,'à midi,',10.5,'#8A5A00')+tx(290,226,'vers le sud',10.5,'#8A5A00'),'Un enfant vu de dos regarde vers le nord : sud dans son dos, est à droite, ouest à gauche');

  // ═══ 2. Plans et cartes ═══
  const vol=(x,y)=>r(x,y,46,24,'#F3DFC0',S)+p(`M${x+46} ${y}L${x+66} ${y-13}V${y+11}L${x+46} ${y+24}Z`,'#D9C39A',S)+p(`M${x+46} ${y}L${x+66} ${y-13}L${x+56} ${y-24}Z`,'#D9C39A',S)+p(`M${x-4} ${y+2}L${x+10} ${y-24}H${x+56}L${x+44} ${y+2}Z`,'#B3574A',S)+r(x+18,y+10,9,14,'#6B4A2B',S)+r(x+5,y+8,8,8,'#6A9CC4',S)+r(x+32,y+8,8,8,'#6A9CC4',S);
  const cadre=(x,y,c,s)=>tuile(x,y,158,92,c)+tx(x+79,y+107,s,12);
  const vues=svg(232,cadre(8,8,r(0,0,158,92,'#F6EEE0')+r(20,66,118,7,'#B98A5A',S)+lig('M30 74V92M128 74V92','#8B6A48',5)+p('M30 66L50 50H128L110 66Z','#BFDDA4',S)+`<g transform="translate(18 14) scale(.82)">${vol(44,34)}</g>`+arbre(110,52)+emoji(146,60,'✋',18),'la maquette')
    +cadre(174,8,r(0,0,158,92,'#BFDDA4')+p('M0 92L70 92L92 66H80Z','#E3CFA6')+vol(54,46)+arbre(26,44)+arbre(142,62)+arbre(138,26),'la photo oblique')
    +cadre(8,122,r(0,0,158,92,'#BFDDA4')+r(72,62,10,30,'#E3CFA6')+r(46,22,66,20,'#B3574A',S)+r(46,42,66,20,'#9A4A3E',S)+[[22,30],[136,20],[138,66]].map(([x,y])=>rond(x,y,12,'#4F8A45')+rond(x-3,y-3,6,'#6BA65E')).join(''),'la photo verticale')
    +cadre(174,122,r(0,0,158,92,'#fff')+lig('M77 62V92','#8B8376',8)+r(46,22,66,40,'#F2B84B','stroke="#2B2B3A" stroke-width="2.5"')+tx(79,46,'école')+[[22,30],[136,20],[138,66]].map(([x,y])=>rond(x,y,11,'#DDEED3','stroke="#2F6239" stroke-width="2"')+rond(x,y,2,V)).join(''),'le plan'),'Le même lieu : maquette, photo oblique, photo verticale et plan');

  const plan4=svg(262,r(0,0,340,262,'#fff',S)+tx(170,20,'PLAN DU QUARTIER',13)+num(1,82,16)
    +r(10,30,320,138,'#F4EFE2',S)+p('M10 44Q90 34 170 46T330 40V62Q250 68 170 66T10 64Z','#8EC5E8')+r(110,118,92,40,'#A9D08E')+r(10,88,320,12,'#fff','stroke="#B9B2A2"')
    +r(50,70,20,16,'#F2B84B',S)+rond(60,94,3.5,R)+tx(60,115,'école')+`<ellipse cx="240" cy="78" rx="26" ry="8" fill="#E8875A" stroke="#4A4036" stroke-width="1.5"/>`+rond(240,94,3.5,R)+tx(240,115,'stade')
    +lig('M60 94H240','#B3261E',2.5,'stroke-dasharray="6 5"')
    +fleche(304,156,304,126,N,0,3)+tx(304,121,'N',13)+num(3,282,144)
    +r(60,172,180,14,'#F7E2B0',S)+range(5,i=>lig(`M${60+i*45} 172V180`,N,1.5)+tx(60+i*45,199,i,11))+tx(266,199,'cm')
    +num(4,18,181)+tx(296,181,'4 cm',12,R)
    +num(2,18,220)+r(36,213,16,13,'#8EC5E8',S)+tx(57,224,'eau',11,N,'start')+r(92,213,16,13,'#A9D08E',S)+tx(113,224,'parc',11,N,'start')+r(152,213,16,13,'#F2B84B',S)+tx(173,224,'école',11,N,'start')+r(216,213,16,13,'#E8875A',S)+tx(237,224,'stade',11,N,'start')
    +tx(170,249,'1 cm sur le plan = 100 m en vrai',12,R),'Plan d’un quartier avec titre, légende, orientation et échelle');

  const gx=i=>46+i*56,gy=j=>34+j*44;
  const quadri=svg(226,r(0,0,340,226,'#FBFAFF')+r(gx(0),gy(0),280,176,'#EDF3E2')+r(gx(2),gy(0),56,176,'#FFE9A8')+r(gx(0),gy(2),280,44,'#FFE9A8')+r(gx(2),gy(2),56,44,'#F7C23C')
    +range(6,i=>lig(`M${gx(i)} ${gy(0)}V${gy(4)}`,'#8B8376',1.3))+range(5,j=>lig(`M${gx(0)} ${gy(j)}H${gx(5)}`,'#8B8376',1.3))
    +['A','B','C','D','E'].map((s,i)=>tx(gx(i)+28,26,s,i===2?17:13,i===2?R:N)).join('')+[1,2,3,4].map((s,j)=>tx(30,gy(j)+28,s,j===2?17:13,j===2?R:N)).join('')
    +r(gx(2),gy(2),56,44,'none',`stroke="${R}" stroke-width="3"`)
    +fleche(gx(2)+28,gy(0)+6,gx(2)+28,gy(2)-3,R,0,3)+fleche(gx(0)+6,gy(2)+22,gx(2)-3,gy(2)+22,R,0,3)
    +maison(gx(2)+14,gy(2)+17,28,14,'#F3DFC0','#4C7FB0')+tx(gx(2)+28,gy(2)+41,'mairie',10.5)
    +emoji(gx(1)+28,gy(0)+30,'🏫',24)+emoji(gx(4)+28,gy(1)+31,'🌳',24)+emoji(gx(0)+28,gy(3)+31,'🚂',24)+emoji(gx(3)+28,gy(3)+31,'🏥',24),'Un quadrillage : la mairie est dans la case C3');

  // ═══ 3. Globe, continents ═══
  const AMC='#F0C987',EUC='#9CC3E6',AFC='#F3A98A',ASC='#BFD98F',OCC='#D3B2E0';
  const clip=(x,w,h,c)=>`<svg x="${x}" y="0" width="${w}" height="${h}" viewBox="${x} 0 ${w} ${h}" style="width:${w}px;height:${h}px;max-width:none;margin:0;border-radius:0">${c}</svg>`;
  const ANTARC=p('M0 187Q40 178 92 184L112 175L120 177L124 185Q170 181 200 179T300 179Q325 180 340 184V200H0Z','#fff','stroke="#9FB4C4" stroke-width="1"');
  const continents=noms=>{
    const C=[['Amérique',78,58],['Europe',187,50],['Afrique',188,90],['Asie',262,58],['Océanie',297,132],['Antarctique',170,193]],
      O=[['Pacifique',36,136],['Atlantique',129,76],['Indien',243,128],['Arctique',218,11],['Austral',222,169]];
    return svg(200,r(0,0,340,200,'#CFE6F4')+`<g transform="translate(0 10)">${terre({[AMC]:AMERIQUE,[AFC]:AFRIQUE,[ASC]:ASIE,[OCC]:OCEANIE,[EUC]:EUROPE})+pays(GUYANE,AMC)+pays(HEXA,EUC)+clip(150,76.7,160,pays(MONDE.Russia,EUC))}</g>`
      +ANTARC+lig('M0 103.6H340',R,1.5,'stroke-dasharray="5 4"')+(noms?tx(27,100,'équateur',10,R):'')
      +(noms?C.map(([s,x,y])=>tx(x,y,s,s==='Europe'?10:12)).join('')+O.map(([s,x,y])=>tx(x,y,s,11,B)).join('')
        :C.map(([,x,y],i)=>n7(i+1,x,y-4)).join('')),
      noms?'Planisphère avec le nom des six continents et des cinq océans':'Planisphère : les continents sont numérotés de 1 à 6');};

  const gl=ortho(15,0,84);
  const globeEq=svg(222,r(0,0,340,222,'#EEF0FA')+lig('M170 8V214','#6D7688',3)+globe(170,111,84,15,0)
    +lig('M86 111H254',R,3)
    +fleche(232,24,178,24,N,0,2)+tx(276,28,'pôle Nord',12)+fleche(232,200,178,200,N,0,2)+tx(276,204,'pôle Sud',12)
    +tx(296,108,'équateur',13,R)+tx(44,70,'hémisphère',12,B)+tx(44,85,'Nord',13,B)+tx(44,148,'hémisphère',12,B)+tx(44,163,'Sud',13,B)
    +rond(170+gl(2.5,46.5)[0],111+gl(2.5,46.5)[1],3.5,R,'stroke="#fff"')+et(155,40,'France'),'Un globe avec l’équateur, les deux pôles et les deux hémisphères');

  const pas=(i,c,s)=>{const x=6+(i%3)*112,y=10+Math.floor(i/3)*112;return tuile(x,y,104,78,c)+tx(x+52,y+93,s,11.5)+n7(i+1,x+10,y+10);};
  const zooms=svg(226,r(0,0,340,226,'#FBFAFF')
    +pas(0,r(0,0,104,78,'#DCEBC8')+r(0,34,104,12,'#C9CCD6')+r(46,0,12,78,'#C9CCD6')+maison(20,18,18,12)+maison(70,16,20,13,'#F3DFC0','#9A5A48')+maison(70,64,20,13)+arbre(18,62)+arbre(34,66)+rond(80,57,0,'#fff'),'mon quartier')
    +pas(1,r(0,0,104,78,'#CFE3B4')+p('M18 20Q40 6 66 12T94 34Q92 62 62 68T18 56Q6 38 18 20Z','#F4EFE2','stroke="#8B8376" stroke-width="2" stroke-dasharray="5 3"')+range(16,i=>r(28+(i%5)*11+(i%2)*3,24+Math.floor(i/5)*10,6,5,'#9A5A48'))+r(60,42,16,12,'none',`stroke="${R}" stroke-width="2.5"`),'ma commune')
    +pas(2,r(0,0,104,78,'#E9E6DA')+p('M14 26L36 10L70 14L92 30L86 60L54 70L20 58Z','#D3E4B8','stroke="#4A4036" stroke-width="2"')+lig('M36 10L46 36L20 58M46 36L86 60M46 36L70 14','#8B8376',1.3)+[[30,30],[54,24],[72,36],[40,56],[60,58],[74,26]].map(([x,y])=>rond(x,y,2,'#6D7688')).join('')+rond(56,44,3,'#6D7688')+rond(56,44,6.5,'none',`stroke="${R}" stroke-width="2.5"`),'ma région')
    +pas(3,r(0,0,104,78,'#CFE6F4')+vue(0,0,104,78,'-30 -2 310 228',p(FRANCE,'#F2DC9A','stroke="#8B8376" stroke-width="3"')+`<ellipse cx="150" cy="95" rx="28" ry="22" fill="none" stroke="${R}" stroke-width="7"/>`),'la France')
    +pas(4,r(0,0,104,78,'#CFE6F4')+vue(0,0,104,78,'155 15.5 53 39.7',terre({[EUC]:EUROPE})+clip(150,76.7,160,pays(MONDE.Russia,EUC))+pays(HEXA,R)),'l’Europe')
    +pas(5,r(0,0,104,78,'#CFE6F4')+vue(0,15,104,49,'0 0 340 160',terre({[EUC]:EUROPE})+pays(HEXA,EUC)+clip(150,76.7,160,pays(MONDE.Russia,EUC))+r(157,12,72,46,'none',`stroke="${R}" stroke-width="5"`)),'le monde')
    +[0,1].map(j=>[0,1].map(i=>tx(114+i*112,54+j*112,'›',17,R)).join('')).join(''),'Six images, du quartier au monde entier');

  // ═══ 4. Terre, Soleil, Lune ═══
  const nuitG=(x,y,a,cote)=>p(`M${x} ${y-a}A${a} ${a} 0 0 ${cote} ${x} ${y+a}Z`,'#16213F','opacity=".68"');
  const mk=ortho(88,0,66),fr=mk(2.5,46.5),nz=mk(174,-41),XT=216,YT=104;
  const qui=(q,c)=>{const a=Math.atan2(q[1],q[0])*180/Math.PI+90;return `<g transform="translate(${(XT+q[0]).toFixed(1)} ${(YT+q[1]).toFixed(1)}) rotate(${a.toFixed(0)}) scale(.55)">${perso(0,0,c)}</g>`;};
  const jourNuit=svg(216,r(0,0,340,216,'#26304F')+[[150,20],[300,30],[320,90],[136,190],[262,16]].map(([x,y])=>rond(x,y,1.3,'#fff')).join('')
    +rond(0,104,52,'#F7CF55','stroke="#F2B035" stroke-width="5"')+tx(25,108,'Soleil',12.5)
    +[76,104,132].map(y=>fleche(64,y,136,y,'#F7CF55',0,2.5)).join('')
    +globe(XT,YT,66,88,0)+nuitG(XT,YT,66,1)+qui(fr,'#C5352B')+qui(nz,'#D98A3A')
    +tx(112,34,'France : midi',11.5,'#fff')+tx(294,186,'Nouvelle-',11.5,'#fff')+tx(294,200,'Zélande : nuit',11.5,'#fff')
    +tx(192,110,'jour',13)+tx(246,110,'nuit',13,'#fff')
    +fleche(172,182,238,182,'#fff',-7,3)+tx(160,206,'la Terre tourne sur elle-même',10.5,'#fff'),'Le Soleil éclaire la moitié gauche de la Terre : il fait jour en France et nuit en Nouvelle-Zélande');

  const terreP=(x,y,nuit)=>{const q=ortho(10,0,40)(2.5,46.5);return `<g transform="translate(${x} ${y}) rotate(23.5)">${lig('M0 -56V56','#C9CCD6',2.5)}${globe(0,0,40,10,0)}${lig('M-40 0H40',R,2)}</g>${nuitG(x,y,40,nuit)}<g transform="translate(${x} ${y}) rotate(23.5)">${rond(q[0],q[1],4,R,'stroke="#fff" stroke-width="1.3"')}</g>`;};
  const saisons=svg(222,r(0,0,340,222,'#26304F')+`<ellipse cx="170" cy="100" rx="112" ry="30" fill="none" stroke="#7C88B5" stroke-width="1.5" stroke-dasharray="5 5"/>`
    +rond(170,100,25,'#F7CF55','stroke="#F2B035" stroke-width="4"')+tx(170,104,'Soleil',11.5)
    +terreP(62,100,0)+terreP(278,100,1)+fleche(138,100,108,100,'#F7CF55',0,2.5)+fleche(202,100,232,100,'#F7CF55',0,2.5)
    +tx(62,26,'Été en France',12.5,'#fff')+tx(278,26,'Hiver en France',12.5,'#fff')
    +tx(64,172,'le Nord penche',11,'#F7E3A0')+tx(64,186,'vers le Soleil',11,'#F7E3A0')+tx(276,172,'le Nord penche',11,'#F7E3A0')+tx(276,186,'de l’autre côté',11,'#F7E3A0')
    +tx(170,210,'La Terre reste penchée du même côté.',11.5,'#fff'),'La Terre penchée à deux moments de l’année : été en France à gauche, hiver à droite');

  const lune=(x,y,a,f)=>rond(x,y,a,f===4?'#F5EFD5':'#3A4568','stroke="#9AA5CC" stroke-width="1.2"')
    +(f===2?p(`M${x} ${y-a}A${a} ${a} 0 0 1 ${x} ${y+a}A${a*.62} ${a} 0 0 0 ${x} ${y-a}Z`,'#F5EFD5'):f===3?p(`M${x} ${y-a}A${a} ${a} 0 0 1 ${x} ${y+a}Z`,'#F5EFD5'):f===5?p(`M${x} ${y-a}A${a} ${a} 0 0 0 ${x} ${y+a}Z`,'#F5EFD5'):'');
  const phases=svg(150,r(0,0,340,150,'#1E2745')+[[20,16],[92,24],[318,20],[250,14],[158,18]].map(([x,y])=>rond(x,y,1.2,'#fff')).join('')
    +[1,2,3,4,5].map((f,i)=>lune(36+i*67,62,24,f)+(i<4?fleche(36+i*67+27,62,36+i*67+40,62,'#F7CF55',0,2):'')).join('')
    +[['nouvelle','lune'],['croissant'],['premier','quartier'],['pleine','lune'],['dernier','quartier']].map((l,i)=>l.map((s,j)=>tx(36+i*67,104+j*14,s,11,'#fff')).join('')).join('')+tx(170,142,'puis tout recommence : environ 29 jours et demi',11,'#F7E3A0'),'Cinq formes de la Lune, de la nouvelle lune au dernier quartier');

  // ═══ 5. France ═══
  const VS=['Belgium','Luxembourg','Germany','Switzerland','Italy','Spain'];
  const voisins=zone([-11.5,55,15.5,38.8],{'#F0C987':['Belgium','Italy'],'#BFD98F':['Germany'],'#D3B2E0':['Spain','Luxembourg'],'#F3A98A':['Switzerland']},pos=>{
    const k=340/(P(15.5,0)[0]-P(-11.5,0)[0]),o=P(-11.5,55),T=(a,b,l,f=10.5)=>{const q=pos(a,b);return l.map((s,i)=>tx(q[0],q[1]+i*12,s,f,B)).join('');},n=(i,a,b)=>n7(i,...pos(a,b)),L=(a,b,c,d)=>lig(`M${pos(a,b).join(' ')}L${pos(c,d).join(' ')}`,N,1.2);
    return `<g transform="scale(${k}) translate(${-o[0]} ${-o[1]})">${pays(HEXA,'#4C7FB0')}</g>`
      +tx(...pos(2.2,46.3),'FRANCE',14,'#fff')+rond(...pos(2.35,48.86),3.5,'#fff',`stroke="${R}" stroke-width="2"`)+tx(pos(2.35,48.86)[0],pos(2.35,48.86)[1]+14,'Paris',10.5,'#fff')
      +T(4,54,['mer du Nord'])+T(-3.6,49.75,['Manche'],10)+T(-8,47,['océan','Atlantique'])+T(5.6,40.6,['mer','Méditerranée'])
      
      +n(1,4.6,50.75)+L(6.1,49.75,8.2,50.9)+n(2,8.2,50.9)+n(3,10.5,51.5)+n(4,8,46.9)+n(5,10,44.7)+L(7.42,43.75,7.2,42.7)+rond(...pos(7.42,43.75),2,R)+n(6,7.2,42.6)
      +n(7,-4,40.5)+L(1.55,42.55,2.9,41.7)+rond(...pos(1.55,42.55),2,R)+n(8,3.1,41.55);},'Carte de la France métropolitaine, de ses mers et de ses huit voisins numérotés');

  const FL=[['Seine',[[4.7,47.5],[4.08,48.3],[3.4,48.5],[2.35,48.86],[1.1,49.35],[.15,49.45]]],['Loire',[[4.2,44.85],[3.95,45.3],[4.07,46],[3.15,47],[1.9,47.9],[.7,47.4],[-1.55,47.2],[-2.2,47.27]]],['Garonne',[[.75,42.8],[1.44,43.6],[.62,44.2],[-.57,44.84],[-1.05,45.5]]],['Rhône',[[8.3,46.5],[7.1,46.15],[6.15,46.2],[5.7,45.7],[4.85,45.75],[4.89,44.9],[4.8,43.95],[4.8,43.35]]],['Rhin',[[7.6,47.55],[7.8,48.58],[8.2,48.97],[8.35,49.6],[7.9,50.1],[7.2,50.7],[6.7,51.4]]]];
  const cours=(pos,l)=>{const q=l.map(a=>pos(...a));let d='M'+q[0].join(' ');for(let i=1;i<q.length-1;i++) d+=`Q${q[i].join(' ')} ${((q[i][0]+q[i+1][0])/2).toFixed(1)} ${((q[i][1]+q[i+1][1])/2).toFixed(1)}`;return lig(d+'L'+q[q.length-1].join(' '),'#2F7DB8',2.6);};
  const monts=(pos,a,b,nb,l,h,c)=>{const [x,y]=pos(a,b);return range(nb,i=>p(`M${x-(nb-1)*l/2+i*l-l*.75} ${y+h/2}L${x-(nb-1)*l/2+i*l} ${y-h/2}L${x-(nb-1)*l/2+i*l+l*.75} ${y+h/2}Z`,c,'stroke="#5A4630" stroke-width="1"'));};
  const relief=france(pos=>monts(pos,6.75,45.35,2,12,20,'#8A5A3C')+monts(pos,6.6,44.4,2,12,20,'#8A5A3C')+monts(pos,.1,42.95,5,12,17,'#8A5A3C')+monts(pos,2.9,45.1,3,13,11,'#CDA878')+monts(pos,6,46.75,2,10,10,'#CDA878')+monts(pos,7.05,48.1,2,9,11,'#CDA878')
    +FL.map(f=>cours(pos,f[1])).join('')
    +rond(...pos(2.35,48.86),3.5,R,'stroke="#fff"')+tx(pos(2.35,48.86)[0]+19,pos(2.35,48.86)[1]-4,'Paris',10)
    +[['Seine',.5,48.72],['Loire',.2,46.85],['Garonne',-3.1,44.2]].map(([s,a,b])=>tx(...pos(a,b),s,10.5,B)).join('')+tx(pos(4.15,44.3)[0]-4,pos(0,44.05)[1],'Rhône',10.5,B)+tx(pos(8.3,48.3)[0]+12,pos(0,48.5)[1],'Rhin',10.5,B)
    +n7(1,...pos(7.95,44.95))+n7(2,...pos(-1.95,42.75))+n7(3,...pos(1.75,45.35))+n7(4,...pos(7.2,46.95))+n7(5,...pos(6.05,48.3))
    +tx(26,128,'océan',10.5,B)+tx(30,141,'Atlantique',10.5,B)+tx(112,28,'Manche',10.5,B)+tx(206,217,'Méditerranée',10.5,B),'Carte des montagnes et des cinq grands fleuves de France');

  const VI=[['Paris',2.35,48.86,2090,0,-28],['Marseille',5.37,43.3,891,0,28],['Toulouse',1.44,43.6,524,0,-16],['Lyon',4.85,45.75,519,0,-16],['Nice',7.26,43.7,361,2,-14]];
  const rv=n=>+(Math.sqrt(n)*.5).toFixed(1);
  const villes=france(pos=>VI.map(([s,a,b,n,dx,dy])=>{const [x,y]=pos(a,b);return rond(x,y,rv(n),'#E8743B','fill-opacity=".75" stroke="#8C3A10" stroke-width="1.5"')+rond(x,y,1.5,N)+tx(x+dx,y+dy,s,12);}).join('')
    +r(4,138,98,82,'#fff','rx="6" stroke="#8B8376"')+tx(53,153,'Légende',11)+rond(28,182,rv(2000),'none','stroke="#8C3A10" stroke-width="1.5"')+rond(28,182+rv(2000)-rv(500),rv(500),'#E8743B','fill-opacity=".6" stroke="#8C3A10"')+lig('M28 160H52M28 182H52','#8B8376',1)+tx(76,166,'2 millions',10)+tx(76,186,'500 000',10)+tx(56,216,'habitants',10),'Carte de cinq grandes villes : plus le rond est gros, plus la ville est peuplée');

  // ═══ 6. Paysages de France ═══
  const ciel=(w,h)=>r(0,0,w,h,'#CFE9F7');
  const sil=(x,y,w,h,c='#E9CF6A')=>r(x,y,w,h,c,'stroke="#B99A3A" stroke-width="1"')+range(Math.floor(w/8),i=>lig(`M${x+4+i*8} ${y+1}V${y+h-1}`,'#B99A3A',1));
  const quatreP=svg(238,cadre(8,8,ciel(158,92)+r(0,74,158,18,'#9AA0AA')+lig('M4 83H154','#fff',1.5,'stroke-dasharray="10 7"')+immeuble(6,74,26,56)+immeuble(34,74,34,40,'#E7D3B0')+immeuble(96,74,26,62,'#C9D3DA')+immeuble(124,74,30,46,'#E3C6A8')+arbre(82,66)+emoji(50,90,'🚌',17),'la ville')
    +cadre(174,8,ciel(158,92)+r(0,44,158,48,'#BFDDA4')+sil(4,54,54,32)+sil(64,58,36,28,'#C9DB7C')+maison(76,36,22,12)+maison(104,38,20,12,'#F3DFC0','#9A5A48')+`<g transform="translate(118 47) scale(.48)">${eglise(0,0)}</g>`+emoji(122,82,'🐄',18)+emoji(144,76,'🐄',15),'la campagne')
    +cadre(8,124,ciel(158,92)+pic(44,80,46,66)+pic(106,80,54,74,'#7D8596')+p('M0 70Q40 58 78 76T158 66V92H0Z','#9CC47A')+[14,26,38,130,142].map(x=>sapin(x,82,.9)).join('')+maison(78,76,18,10,'#D9B27C','#6B4A2B'),'la montagne')
    +cadre(174,124,ciel(158,92)+r(0,46,158,46,'#5FA8D6')+p('M0 92V26H40L46 50L58 62V92Z','#F4F1E6',S)+lig('M4 40H42M6 54H48M6 68H54','#CFC8B2',1.5)+r(0,20,42,8,'#9CC47A')+p('M58 92Q90 68 158 72V92Z','#F0DDA0')+emoji(88,64,'⛵',20)+r(122,52,36,5,'#9A6B3F',S)+emoji(140,50,'🚢',22)+emoji(106,88,'⛱️',18),'le littoral'),'Quatre paysages : ville, campagne, montagne, littoral');

  const reliefs=svg(182,r(0,0,340,182,'#DDEFFA')+p('M0 92L14 70L30 78L54 24L74 56L84 48L108 104H150L160 142H176L186 104H218L226 142Q252 96 280 142L340 144V182H0Z','#B7C98A',S)
    +p('M43 49L54 24L65 42L58 40L54 46L50 41Z','#fff')+p('M158 136L161 145H175L178 136Z','#4C9BD0')+r(0,160,340,22,'#A98A5E')
    +[112,122,134,196,208].map(x=>sapin(x,104,.5)).join('')+maison(296,132,16,10)+arbre(326,135)
    +tx(56,112,'montagne',12)+tx(128,98-16,'plateau',12)+tx(168,97,'vallée',12,B)+fleche(168,102,168,132,B,0,1.8)+tx(252,112,'colline',12)+tx(308,112,'plaine',12)+lig('M128 86V102M252 116V119M308 116V122','#4A4036',1.2),'Un relief en coupe : montagne, plateau, vallée, colline et plaine');

  const plans=svg(212,r(0,0,340,212,'#CFE9F7')+r(0,88,340,30,'#9BA3B3')+pic(60,92,74,74)+pic(168,92,86,62,'#9BA3B3')+pic(282,92,84,78)
    +p('M0 92Q90 76 180 90T340 86V156H0Z','#B6D58F')+`<g transform="translate(150 126) scale(.8)">${eglise(0,0)}</g>`+maison(112,112,24,14)+maison(200,114,24,14,'#F3DFC0','#9A5A48')+maison(232,118,20,12)+sil(20,104,70,26)+arbre(276,112)+arbre(300,116)
    +p('M0 156Q100 142 200 152T340 148V212H0Z','#7FB25C')+lig('M0 176H340M0 190H340','#8A5A34',5)+range(9,i=>r(10+i*40,164,8,38,'#A06B40',S))+range(8,i=>rond(32+i*40,206,4,i%2?'#F7E36A':'#fff','stroke="#8B8376"'))
    +num(1,322,168)+num(2,322,124)+num(3,322,56),'Un paysage de montagne avec trois plans numérotés');

  // ═══ 7. Paysages du monde ═══
  const ya=l=>+((84-l)*1.11444+10).toFixed(1);
  const bande=(a,b,c)=>r(0,a,340,+(b-a).toFixed(1),c,'fill-opacity=".55"');
  const zones=svg(200,r(0,0,340,200,'#E8F1F7')+`<g transform="translate(0 10)">${terre({},'#A9A293')}</g>`+ANTARC
    +bande(0,ya(66.5),'#8FB8EA')+bande(ya(66.5),ya(23.5),'#A8D98A')+bande(ya(23.5),ya(-23.5),'#F58E4C')+bande(ya(-23.5),ya(-66.5),'#A8D98A')+bande(ya(-66.5),200,'#8FB8EA')
    +lig(`M0 ${ya(0)}H340`,R,2,'stroke-dasharray="6 4"')+et(36,99,'équateur','#fff',R)
    +et(124,18,'❄ très froid')+et(88,62,'tempéré : quatre saisons')+et(124,126,'chaud toute l’année')+et(124,156,'tempéré')+et(124,196,'❄ très froid')
    +rond(...[P(2.5,46.5)[0],P(2.5,46.5)[1]+10],3.5,R,'stroke="#fff"')+et(206,36,'France'),'Planisphère avec cinq bandes : très froid près des pôles, tempéré entre les deux, chaud autour de l’équateur');

  const cactus=(x,y)=>lig(`M${x} ${y}V${y-18}M${x} ${y-6}H${x-6}V${y-12}M${x} ${y-9}H${x+6}V${y-15}`,'#4F8A45',4);
  const tuileP=(i,c,l)=>{const x=6+(i%3)*112,y=8+Math.floor(i/3)*122;return tuile(x,y,104,80,c)+l.map((s,j)=>tx(x+52,y+94+j*13,s,11)).join('')+num(i+1,x+12,y+12);};
  const acacia=(x,y)=>lig(`M${x} ${y}V${y-20}M${x} ${y-14}L${x-9} ${y-24}M${x} ${y-14}L${x+9} ${y-24}`,'#6B4A2B',2.5)+`<ellipse cx="${x}" cy="${y-27}" rx="20" ry="6" fill="#6E8F3A"/>`;
  const sixP=svg(246,r(0,0,340,246,'#FBFAFF')
    +tuileP(0,r(0,0,104,80,'#FBE7B8')+soleil(82,18,9)+p('M0 50Q28 30 56 50T104 44V80H0Z','#E9BE6E')+p('M0 64Q40 48 70 62T104 60V80H0Z','#DDA950')+`<ellipse cx="74" cy="70" rx="15" ry="4" fill="#4FA8D0"/>`+emoji(64,68,'🌴',18)+emoji(28,62,'🐪',18),['désert chaud'])
    +tuileP(1,r(0,0,104,80,'#BFE0C6')+[8,26,44,62,80,98].map((x,i)=>r(x-3,22,6,50,'#6B4A2B')+rond(x,18+(i%2)*6,15,i%2?'#2F7D3A':'#3F9448')).join('')+lig('M26 30Q36 50 44 28M62 30Q72 54 80 30','#1F5A2B',2)+p('M0 66Q40 58 104 68V80H0Z','#4C9BD0')+emoji(40,62,'🦜',13),['forêt tropicale','humide'])
    +tuileP(2,r(0,0,104,80,'#FBE3A8')+r(0,48,104,32,'#D9B54A')+acacia(74,56)+range(20,i=>lig(`M${3+i*5.2} 80L${4+i*5.2} ${66+(i%3)*3}`,'#A57F22',1.6))+emoji(34,66,'🦒',26),['savane'])
    +tuileP(3,r(0,0,104,80,'#DCEBF7')+p('M50 52L64 26L74 38L84 20L104 50V54H50Z','#fff',S)+r(0,52,104,28,'#3F7FB5')+p('M4 58L46 56L54 64L34 72L8 68Z','#fff','stroke="#9FB4C4"')+p('M64 70L90 66L100 74L74 78Z','#fff','stroke="#9FB4C4"')+emoji(28,64,'🐧',17),['région polaire'])
    +tuileP(4,r(0,0,104,80,'#CFE0F2')+pic(26,80,34,50,'#7D8596')+pic(80,80,36,54,'#7D8596')+pic(54,80,42,70,'#6A7284')+p('M50 52Q54 62 46 80H62Q62 62 58 50Z','#EAF5FC'),['très haute','montagne'])
    +tuileP(5,r(0,0,104,80,'#CFE9F7')+immeuble(6,62,16,44,'#C9D3DA')+immeuble(24,62,18,56,'#D9CBB2')+immeuble(44,62,16,36,'#E3C6A8')+immeuble(62,62,18,50,'#B9C6D6')+immeuble(82,62,18,38,'#D9CBB2')+r(0,62,104,18,'#4C9BD0')+lig('M0 66H104','#4A4036',2.5)+lig('M6 66Q28 52 50 66T98 66','#B3261E',1.8),['très grande','ville']),'Six paysages : désert chaud, forêt tropicale humide, savane, région polaire, très haute montagne, très grande ville');

  const ouMonde=svg(200,r(0,0,340,200,'#CFE6F4')+`<g transform="translate(0 10)">${terre({'#E9BE6E':['Algeria','Libya','Egypt','Niger','Mauritania','Mali','Chad','W. Sahara'],'#4F9A5B':['Brazil'],'#D9B54A':['Kenya'],'#F7FBFF':['Greenland'],'#B58A5E':['Nepal','Bhutan']})}</g>`+ANTARC
    +lig('M0 103.6H340',R,1.3,'stroke-dasharray="5 4"')
    +[[1,9,24],[2,-62,-5],[3,38,1],[4,-42,73],[5,85,29],[6,139.7,35.7],[6,-74,40.7]].map(([n,a,b])=>n7(n,P(a,b)[0],P(a,b)[1]+10)).join('')+n7(4,250,190),'Planisphère avec les lieux numérotés');

  // ═══ 8. La ville ═══
  const toit=(x,y,w,h,c='#B3574A')=>r(x,y,w,h/2,c,'stroke="#5A2F28" stroke-width=".8"')+r(x,y+h/2,w,h/2,c,'stroke="#5A2F28" stroke-width=".8" fill-opacity=".8"');
  const plat=(x,y,w,h,c='#C9CCD6')=>r(x+3,y+3,w,h,'#000','opacity=".18"')+r(x,y,w,h,c,S);
  const feuille=(x,y,a=7)=>rond(x,y,a,'#4F8A45')+rond(x-a*.25,y-a*.25,a*.5,'#6BA65E');
  const ville=svg(250,r(0,0,340,250,'#D5E6BD')
    +r(0,206,340,18,'#8B8C94')+lig('M4 215H336','#fff',1.8,'stroke-dasharray="12 8"')
    +rond(122,98,50,'#EFE3CB')+lig('M0 98H252V206M122 0V206M84 98L62 206','#B9BCC4',8)+lig('M0 42Q150 8 340 62','#6D7688',4)+lig('M0 42Q150 8 340 62','#fff',2,'stroke-dasharray="2 6"')
    +[[78,80],[92,64],[92,82],[106,56],[106,70],[106,84],[132,56],[132,70],[146,64],[146,82],[78,106],[92,106],[92,120],[106,106],[106,122],[106,136],[146,106],[146,120],[158,106]].map(([x,y],i)=>toit(x,y,11,10,i%3?'#B3574A':'#C77B50')).join('')
    +rond(133,112,7,'#F7F2E4',S)+lig('M133 105V119M126 112H140','#4A4036',1)
    +[[10,64],[32,70],[10,112],[32,118],[10,138],[36,146],[14,166],[40,172],[184,104+6],[206,110],[184,132],[206,136],[184,66],[206,62],[76,176],[98,180],[138,166],[160,172]].map(([x,y])=>toit(x,y,13,12)+feuille(x+17,y+4,3.5)).join('')
    +plat(184,154,32,12)+plat(184,176,32,12)+plat(140,186,30,11)
    +plat(268,116,62,26,'#9FB0C0')+plat(268,152,62,20,'#E7B04A')+r(262,178,70,18,'#B9BCC4')+[268,284,300,316].map((x,i)=>r(x,181,11,6,['#C5352B','#fff','#4C7FB0','#F2C230'][i],S)).join('')+lig('M252 190H262','#B9BCC4',6)
    +num(1,122,76)+num(2,206,92)+num(3,299,129)+num(4,299,162)+toit(18,188,13,12)+feuille(35,192,3.5)+num(5,288,215)+num(6,262,34),'Plan d’une ville : centre, banlieue, zone industrielle, centre commercial, route, voie ferrée');

  const aer=r(0,0,340,104,'#BBD79C')+p('M0 84Q90 72 180 88T340 80V104H0Z','#5FA8D6')+lig('M0 62H340M176 0V62','#B9BCC4',7)
    +[[10,8],[34,8],[58,8],[82,8],[10,30],[34,30],[58,30],[82,30]].map(([x,y])=>toit(x,y,14,12)).join('')+plat(112,8,48,10)+plat(112,30,48,10)
    +plat(194,8,38,40,'#E7B04A')+r(236,8,16,42,'#9AA0AA')+range(4,i=>r(239,11+i*10,10,6,['#C5352B','#fff','#4C7FB0','#F2C230'][i],S))+plat(266,8,62,18,'#9FB0C0')+plat(266,33,62,18,'#9FB0C0')
    +[[20,76],[36,72],[54,76],[72,72]].map(([x,y])=>feuille(x,y,6)).join('')+lig('M90 76Q120 68 150 78','#E3CFA6',3);
  const ZC=[['#F2C14E','habiter'],['#E8743B','acheter'],['#8A63B5','fabriquer'],['#3F9448','se détendre']];
  const zn=(x,y,w,h,i)=>r(x,y,w,h,ZC[i][0],`fill-opacity=".62" rx="6" stroke="${ZC[i][0]}" stroke-width="3"`)+num(i+1,x+w/2,y+h/2);
  const aerienne=svg(252,tx(170,13,'La photo, vue du ciel',12)+`<g transform="translate(0 20)">${aer}</g>`+tx(170,142,'Je colorie chaque zone.',12)+`<g transform="translate(0 148)">${aer}${zn(4,3,162,42,0)}${zn(188,3,68,50,1)}${zn(260,3,76,52,2)}${zn(8,66,150,20,3)}</g>`,'Une photo aérienne, puis la même avec quatre zones colorées');

  const fen=(x,y)=>r(x,y,18,22,'#CFE6F4',S)+lig(`M${x+9} ${y}V${y+22}`,'#4A4036',1);
  const mixte=svg(212,r(0,0,340,212,'#DDEFFA')+r(0,190,340,22,'#C9CCD6')+p('M100 44L112 22H228L240 44Z','#7D8596',S)+r(104,44,132,146,'#F3DFC0',S)+lig('M104 88H236M104 132H236','#B98A5A',2)
    +[116,148,180,208].map(x=>fen(x,56)+fen(x,100)).join('')+`<circle cx="157" cy="74" r="4" fill="#E8BE98"/>`+r(112,119,26,6,'#8B6A48')+emoji(125,120,'🌼',11)
    +r(104,134,132,56,'#8C3F3A',S)+range(11,i=>r(104+i*12,134,12,12,i%2?'#fff':'#E8743B',S))+r(112,152,66,30,'#EAF5FC',S)+emoji(130,176,'🥐',18)+emoji(158,176,'🥖',18)+r(192,152,28,38,'#6B4A2B',S)
    +lig('M246 46H254V130H246M246 136H254V188H246',R,2.5)+tx(296,84,'on habite',13)+tx(296,100,'(logements)')+tx(296,158,'on achète',13)+tx(296,174,'(magasin)'),'Un immeuble avec un magasin en bas et des logements au-dessus');

  // ═══ 9. Acteurs, environnement ═══
  const bac=(x,y,c)=>p(`M${x} ${y-24}H${x+18}L${x+16} ${y}H${x+2}Z`,c,S)+r(x-2,y-28,22,5,'#4A4036','rx="2"');
  const camion=(x,y,c='#4F8A45')=>r(x,y-30,40,25,c,S)+p(`M${x+41} ${y-22}H${x+53}L${x+59} ${y-13}V${y-5}H${x+41}Z`,'#F2C14E',S)+p(`M${x+45} ${y-19}H${x+52}L${x+56} ${y-13}H${x+45}Z`,'#DDEFFA')+rond(x+11,y-3,5,'#333')+rond(x+48,y-3,5,'#333');
  const rue=svg(216,r(0,0,340,216,'#DDEFFA')+immeuble(0,112,40,78)+immeuble(42,112,46,62,'#E7D3B0')+immeuble(238,112,46,70,'#C9D3DA')+immeuble(286,112,54,56,'#E3C6A8')
    +r(0,108,340,22,'#E6DDCB')+[104,136,168,200].map(x=>`<g transform="translate(${x} 96) scale(1.5)">${arbre(0,0)}</g>`).join('')+r(96,108,120,8,'#9CC47A')
    +bac(12,126,'#F2C230')+bac(36,126,'#4F8A45')+bac(60,126,'#4C7FB0')
    +r(0,130,340,42,'#9AA0AA')+lig('M0 160H340M0 166H340','#4A4036',1.8)+r(118,122,150,38,'#F7F2E4','rx="8" stroke="#4A4036" stroke-width="1.5"')+r(118,146,150,6,'#3F9448')+range(6,i=>r(126+i*23.5,127,18,15,'#8EC5E8',S))+[140,246].map(x=>rond(x,160,4,'#333')).join('')
    +r(0,176,340,26,'#C7746A')+lig('M4 189H336','#fff',1.8,'stroke-dasharray="10 8"')+emoji(76,198,'🚲',28)+emoji(214,198,'🚲',28)+r(0,202,340,14,'#E6DDCB')
    +num(1,92,118)+num(2,152,56)+num(3,284,142)+num(4,146,190),'Une rue avec des bacs de tri, des arbres, un tramway et une piste cyclable');

  const usine=(x,y)=>r(x,y-26,46,26,'#E4DCCB',S)+p(`M${x} ${y-26}V${y-36}L${x+15} ${y-26}V${y-36}L${x+30} ${y-26}V${y-36}L${x+46} ${y-26}Z`,'#9A5A48',S)+r(x+36,y-46,6,18,'#B5A78F',S);
  const cs=(x,y)=>r(x,y,96,80,'#F1F0F8','rx="10"');
  const tri=svg(232,[[4,10],[122,10],[240,10],[240,118],[122,118]].map(a=>cs(...a)).join('')
    +gars(32,72,'#4C7FB0')+bac(62,72,'#F2C230')+emoji(52,40,'📦',15)+tx(52,86,'je trie')
    +camion(140,70)+tx(170,86,'on ramasse')
    +r(246,54,84,7,'#4A4036','rx="3"')+rond(252,64,4,'#8B8376')+rond(324,64,4,'#8B8376')+emoji(260,53,'📦',16)+emoji(286,53,'🥫',15)+emoji(314,53,'📰',16)+tx(288,86,'centre de tri')
    +usine(265,176)+tx(288,192,'usine')
    +emoji(150,166,'📦',26)+emoji(192,166,'📓',26)+tx(170,192,'nouveaux objets',10.5)
    +fleche(101,48,121,48)+fleche(219,48,239,48)+fleche(288,91,288,117)+fleche(239,156,219,156)+fleche(121,156,62,94,V,16,2.5)
    +tx(52,150,'♻',34,V)+tx(52,168,'recyclage',12,V)
    +num(1,14,18)+num(2,132,18)+num(3,250,18)+num(4,250,126)+num(5,132,126)+tx(170,222,'Non trié : souvent brûlé ou enterré.',11.5,R),'Le trajet d’un emballage trié, du bac jusqu’au nouvel objet');

  const auto=(x,y,i)=>r(x,y,11,18,['#C5352B','#4C7FB0','#F2C230','#F7F2E4','#8A63B5','#D98A3A'][i%6],S)+r(x+2,y+4,7,4,'#CFE6F4');
  const place=svg(206,r(0,0,340,206,'#F6F5FB')+tx(78,18,'Avant',13)+tx(262,18,'Après',13)
    +r(6,26,144,144,'#B9BCC4',S)+range(4,j=>range(8,i=>lig(`M${13+i*16.5} ${33+j*34}v24`,'#fff',1)+auto(15.5+i*16.5,36+j*34,i*2+j)))
    +fleche(154,92,186,92,V,0,3.5)+tx(170,66,'on',11,V)+tx(170,79,'vote',11,V)
    +r(190,26,144,144,'#CFE3B4',S)+r(190,136,144,34,'#B9BCC4',S)+range(6,i=>lig(`M${198+i*22} 140v26`,'#fff',1)+auto(203+i*22,144,i))+lig('M192 80H332M262 28V134','#E9DCBC',7)
    +range(20,i=>{const q=i%10,c=q%5,l=Math.floor(q/5);return feuille((i<10?200:272)+c*12.7+(c>2?0:0),(l?100:42)+(i%2)*14,6);})
    +tx(78,190,'32 voitures')+tx(262,190,'20 arbres, 6 voitures'),'Une place pleine de voitures devient une place avec vingt arbres et quelques places de stationnement');

  // ═══ 10. Vivre ailleurs ═══
  const troisL=monde({'#F2DC9A':['Algeria','Libya','Egypt','Niger','Mauritania','Mali','Chad','W. Sahara'],'#9CC3E6':['Greenland'],'#F08A4B':['Japan']},pays(HEXA,'#4C7FB0')
    +lig(`M${P(2.5,47).join(' ')}L158 34`,N,1)+et(140,34,'France')+n7(1,...P(8,24))+n7(2,...P(-42,72))+lig(`M${P(138,37).join(' ')}L318 40`,N,1)+n7(3,319,38),'Planisphère : Sahara, Groenland, Japon et France');
  const palmier=(x,y)=>lig(`M${x} ${y}Q${x+3} ${y-20} ${x} ${y-36}`,'#8A5A34',4)+[[-16,-34],[-13,-44],[0,-50],[13,-44],[16,-34]].map(([a,b])=>lig(`M${x} ${y-36}Q${x+a*.5} ${y+b-6} ${x+a} ${y+b+4}`,'#3F8A45',4)).join('');
  const flocons=l=>l.map(([x,y])=>tx(x,y,'❄',12,'#7FA8C9')).join('');
  const colo=(x,c,s1,s2)=>vue(x,0,110,130,'0 0 110 130',c)+tx(x+55,146,s1,12)+s2.map((s,i)=>tx(x+55,162+i*13,s,10.5,'#4A4A58')).join('');
  const maisons=svg(192,r(0,0,340,192,'#FBFAFF')
    +colo(0,r(0,0,110,130,'#FBE7B8')+soleil(90,22,10)+r(0,100,110,30,'#E3B866')+r(28,56,62,48,'#C98F55',S)+r(24,50,70,9,'#B87D45',S)+r(50,80,16,24,'#5A3A22',S)+r(36,68,5,7,'#3A2A20')+r(76,68,5,7,'#3A2A20')+palmier(14,106)+emoji(92,124,'🐪',20),'Sahara',['murs épais en terre,','petites fenêtres'])
    +colo(115,r(0,0,110,130,'#DCEBF7')+flocons([[14,24],[40,16],[86,20],[100,46]])+pic(86,92,44,36,'#9BA3B3')+r(0,90,110,40,'#fff')+r(24,60,56,38,'#C5352B',S)+range(3,i=>lig(`M25 ${69+i*9}H79`,'#96251D',1))+p('M18 60L52 34L86 60Z','#fff',S)+r(44,76,14,22,'#F7F2E4',S)+r(30,70,10,11,'#F7E38A',S)+r(64,70,10,11,'#F7E38A',S)+p('M78 120Q84 108 104 112L108 120ZM74 123H110','#4C7FB0',S),'Groenland',['maison en bois colorée,','bien isolée'])
    +colo(230,r(0,0,110,130,'#CFE9F7')+immeuble(4,104,30,74,'#C9D3DA')+immeuble(36,104,26,92,'#E7D3B0')+immeuble(64,104,18,66,'#B9C6D6')+maison(86,88,18,16,'#F7F2E4','#5A6478')+r(0,104,110,26,'#9AA0AA')+emoji(52,125,'🚆',20),'Japon',['immeuble ou','petite maison']),'Trois habitations : maison en terre, maison en bois colorée, immeubles');

  const riz=(x,y)=>lig(`M${x} ${y}v-6M${x} ${y}l-3 -5M${x} ${y}l3 -5`,'#3F8A45',1.5);
  const adapt=svg(246,cadre(8,8,r(0,0,158,92,'#FBE7B8')+soleil(20,20,9)+r(0,80,158,12,'#E3B866')+r(54,26,70,54,'#C98F55',S)+r(66,38,46,42,'#F7F2E4',S)+tx(89,64,'frais',13,B)+fleche(34,28,50,42,'#D9731E',0,3)+lig('M54 80H66M112 80H124','#4A4036',2),'murs épais')
    +cadre(174,8,r(0,0,158,92,'#C4D3DF')+lig('M20 8l-5 12M50 6l-5 12M134 8l-5 12M148 26l-5 12M28 30l-5 12M14 46l-5 12','#3F7FB5',2)+r(0,70,158,22,'#5B93BC')+lig('M4 78q6 -5 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0','#DDEFFA',1.6)+[58,76,94,112].map(x=>r(x,46,4,36,'#7A5230')).join('')+maison(56,28,62,18,'#D9B27C','#A98A4A'),'pilotis')
    +cadre(8,128,r(0,0,158,92,'#DCEBF7')+flocons([[16,22],[140,24],[30,44],[126,14]])+r(0,80,158,12,'#fff')+p('M28 80Q36 66 50 80ZM104 80Q118 66 128 80Z','#fff','stroke="#B9C9D6"')+r(56,54,44,26,'#B98A5A',S)+p('M44 56L78 12L112 56Z','#7A4A34',S)+p('M78 12L64 30L70 31L78 21L86 31L92 30Z','#fff','stroke="#B9C9D6"')+r(72,64,12,16,'#5A3A22',S)+fleche(56,28,42,46,B,0,3)+fleche(100,28,114,46,B,0,3),'toit en pente')
    +cadre(174,128,r(0,0,158,92,'#CFE9F7')+p('M0 92V80H38V66H70V52H100V38H128V24H158V92Z','#A9824F',S)+[[0,80,38],[38,66,32],[70,52,30],[100,38,28],[128,24,30]].map(([x,y,w])=>r(x,y-4,w,4,'#6FB3DC')+range(Math.floor(w/9),i=>riz(x+6+i*9,y-4))).join('')+soleil(22,20,9),'terrasses de riz'),'Quatre adaptations : murs épais, pilotis, toit en pente, terrasses');

  return {
    'reperer-ce2':[
      {id:'geo-ce2-miroir',titre:'Face à face, gauche et droite s’inversent',avant:'Décrire un trajet',svg:miroir,note:'G : main gauche. D : main droite. Sa main droite est du côté de ta main gauche.'},
      {id:'geo-ce2-trajet',titre:'Suis le trajet',avant:'Les points cardinaux',svg:trajet,legende:['Je sors de l’école.','Je tourne à gauche.','Je vais tout droit jusqu’au feu.','Je traverse la rue.','La boulangerie est à droite.']},
      {id:'geo-ce2-cardinaux',titre:'Je regarde vers le nord',avant:'La boussole et la rose',svg:cardinaux}],
    'plans-ce2':[
      {id:'geo-ce2-vues',titre:'Un même lieu, quatre façons de le montrer',avant:'Les 4 éléments à chercher',svg:vues,note:'Dans la réalité, un plan a aussi un titre et une légende.'},
      {id:'geo-ce2-plan-echelle',titre:'Lire un plan et mesurer',avant:'Utiliser un quadrillage',svg:plan4,legende:['Le titre','La légende','L’orientation : la flèche montre le nord','L’échelle : 4 cm sur le plan, donc 4 × 100 = 400 m en vrai'],note:'Les centimètres de la règle sont dessinés plus ou moins grands selon ton écran.'},
      {id:'geo-ce2-quadrillage',titre:'La mairie est en C3',avant:'Dessiner un plan',svg:quadri,note:'À toi : dans quelle case est l’école 🏫 ? Et la gare 🚂 ? (Réponses : B1 et A4.)'}],
    'cartes-ce2':[
      {id:'geo-ce2-globe',titre:'Les lignes et les points du globe',avant:'Les 6 continents',svg:globeEq,note:'L’équateur est une ligne imaginaire : elle n’est pas tracée sur le sol.'},
      {id:'geo-ce2-planisphere',titre:'Six continents et cinq océans',avant:'Des pays sur chaque continent',svg:continents(true),quiz:continents(false),note:'L’océan Pacifique est coupé en deux par les bords de la carte.'},
      {id:'geo-ce2-zooms',titre:'Je dézoome',avant:'Situer un lieu',svg:zooms,note:'Le rouge montre l’endroit de l’image d’avant. Le quartier, la commune et la région sont inventés.'}],
    'terre-univers-ce2':[
      {id:'geo-ce2-jour-nuit',titre:'Pourquoi fait-il jour ou nuit ?',avant:"L'année et les saisons",svg:jourNuit,note:'Dessin sans échelle : le Soleil est en réalité beaucoup plus gros et plus loin.'},
      {id:'geo-ce2-saisons',titre:'Pourquoi y a-t-il des saisons ?',avant:'Les formes de la Lune',svg:saisons,note:'Point rouge : la France. Trait rouge : l’équateur. Le côté sombre est dans la nuit. Dessin sans échelle.'},
      {id:'geo-ce2-lune',titre:'La Lune change de forme',avant:'Refaire le jour',svg:phases,note:'Formes vues depuis la France. Le côté clair est éclairé par le Soleil.'}],
    'france-ce2':[
      {id:'geo-ce2-voisins',titre:'La France, ses mers et ses voisins',avant:"La France d'outre-mer",svg:voisins,legende:['La Belgique','Le Luxembourg','L’Allemagne','La Suisse','L’Italie','Monaco','L’Espagne','Andorre'],note:'En bleu foncé : la France métropolitaine, avec l’île de la Corse.'},
      {id:'geo-ce2-relief-fleuves',titre:'Montagnes et fleuves de France',avant:'Les grandes villes',svg:relief,legende:['Les Alpes','Les Pyrénées','Le Massif central','Le Jura','Les Vosges'],note:'Grands triangles foncés : hautes montagnes. Petits triangles clairs : montagnes moins hautes. Carte simplifiée.'},
      {id:'geo-ce2-villes',titre:'Une carte thématique : cinq grandes villes',avant:'Le piège',svg:villes}],
    'paysages-ce2':[
      {id:'geo-ce2-quatre-paysages',titre:'Quatre grands paysages',avant:'Des lieux de vie en France',svg:quatreP},
      {id:'geo-ce2-relief',titre:'Les mots du relief',avant:'Les paysages changent',svg:reliefs,note:'Le relief est coupé, comme une part de gâteau. Au fond de la vallée coule un cours d’eau.'},
      {id:'geo-ce2-plans-photo',titre:'Du plus près au plus loin',avant:'Le piège',svg:plans,legende:['Le premier plan : la barrière et les fleurs','Le second plan : le village, son église et un champ','L’arrière-plan : les montagnes'],note:'Construit par les humains : la barrière, les maisons, l’église. Naturel : les montagnes.'}],
    'paysages-monde-ce2':[
      {id:'geo-ce2-climats',titre:'Chaud ou froid ?',avant:'Quelques grands paysages',svg:zones,note:'Carte très simplifiée. En montagne, il fait plus froid, même près de l’équateur.'},
      {id:'geo-ce2-six-paysages',titre:'Six paysages de la planète',avant:'Et les humains',svg:sixP},
      {id:'geo-ce2-ou-paysages',titre:'Où sont-ils ?',avant:'Et les humains',svg:ouMonde,legende:['Le Sahara, en Afrique','L’Amazonie, en Amérique du Sud','Le Kenya, en Afrique','Le Groenland et l’Antarctique','L’Himalaya, en Asie','Tokyo, au Japon, et New York, aux États-Unis'],note:'Les numéros sont ceux des images du dessus. Trait rouge : l’équateur.'}],
    'ville-ce2':[
      {id:'geo-ce2-ville',titre:'Une ville vue du dessus',avant:'Se déplacer',svg:ville,legende:['Le centre-ville : rues étroites, bâtiments serrés','La banlieue : maisons et immeubles','La zone industrielle : usines et entrepôts','Le centre commercial','La grande route','La voie ferrée']},
      {id:'geo-ce2-photo-aerienne',titre:'De la photo à la légende',avant:'Le piège',svg:aerienne,legende:['Habiter : petites maisons et immeubles','Acheter : grand magasin et parking','Fabriquer : grands hangars','Se détendre : parc']},
      {id:'geo-ce2-immeuble',titre:'Un bâtiment, deux fonctions',avant:'Ce que tu dois savoir faire',svg:mixte}],
    'acteurs-ville-ce2':[
      {id:'geo-ce2-rue-verte',titre:'Une rue qui protège l’environnement',avant:'Que deviennent les déchets',svg:rue,legende:['Trier les déchets dans les bacs','Planter des arbres : ombre et abri pour les oiseaux','Prendre le tramway','Rouler à vélo sur la piste cyclable']},
      {id:'geo-ce2-dechet',titre:'Le voyage d’un emballage trié',avant:'Un projet, pas à pas',svg:tri},
      {id:'geo-ce2-place',titre:'Une place change',avant:"Mener l'enquête",svg:place,note:'Les habitants voulaient des arbres, les commerçants voulaient des places pour leurs clients : chacun a gagné quelque chose. Le nombre de voitures est un exemple.'}],
    'vivre-monde-ce2':[
      {id:'geo-ce2-trois-lieux',titre:'Trois lieux dans le monde',avant:'Trois façons de vivre',svg:troisL,legende:['Le désert du Sahara, en Afrique','Le Groenland','Le Japon, en Asie']},
      {id:'geo-ce2-maisons',titre:'Trois façons d’habiter',avant:'Expliquer un lien avec le milieu',svg:maisons,note:'Une oasis du Sahara, un village du Groenland et une grande ville du Japon.'},
      {id:'geo-ce2-adaptations',titre:'Pourquoi construire ainsi ?',avant:'Les humains agissent sur leur milieu',svg:adapt,note:'Les murs épais gardent la fraîcheur. Les pilotis protègent de l’eau qui monte. La neige glisse sur le toit en pente. Les terrasses permettent de cultiver sur une pente forte.'}],
  };
})();
