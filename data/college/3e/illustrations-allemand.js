// Illustrations du cours de 3e (allemand) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['allemand-3e']=(function(){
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
  const axe=(y,x1=14,x2=326)=>fleche(x1,y,x2,y,GRIS,0,2);
  const repere=(x,y,s='now',haut=20,coul=ROUGE)=>trait(`M${x} ${y-haut}V${y+8}`,coul,2.5)+T(x,y-haut-4,s,11.5,coul);
  const livre=(x,y,c='#2F5E9E',k=1)=>grand(x,y,k,r(-13,-18,26,36,c,S+' rx="2"')+r(-13,-18,5,36,'#00000033')+r(-4,-11,13,7,'#fff'));
  const signe=(x,y,s,c=s==='+'?VERT:ROUGE)=>rond(x,y,9,'#fff',`stroke="${c}" stroke-width="2"`)+T(x,y+5,s==='-'?'−':s,15,c);
  const DER=['#CFE0F7','#2F5E9E'],DIE=['#F9CFC8','#B3261E'],DAS=['#CDEBC9','#2F6239'],PL=['#FFE7A3','#7A5A05'];
  const os=(x,y,k=1)=>grand(x,y,k,[[-12,-4],[-12,4],[12,-4],[12,4]].map(([a,b])=>rond(a,b,5,'#fff',S)).join('')+r(-12,-4,24,8,'#fff',S)+r(-13,-3.2,26,6.4,'#fff'));
  const pont=(a,b,y)=>trait(`M${a} ${y}v-13H${b}v13`,ROUGE,2.5);

  // ── Cas ──
  const roles=(()=>{const a=ligne(126,[['Ich','nom','nominatif'],['gebe'],['dem Hund','jaune','datif'],['einen Knochen.','verbe','accusatif']],{fs:14.5,ht:28,gap:7});
    return svg(214,fond(214)+grand(50,104,1.5,perso(0,0,'#3F6FA8'))+trait('M84 104H330','#B9B3CC',1.5)+os(160,58,1.15)+grand(0,0,1,emoji(284,102,'🐕',50))+fleche(78,62,136,58,GRIS,0,2.5)+fleche(184,58,246,72,GRIS,0,2.5)
      +T(50,22,'celui qui donne',11.5,BLEU)+T(160,36,'ce qui est donné',11.5,ROUGE)+T(284,42,'celui qui reçoit',11.5,C.jaune[1])+a.s+[['wer?',0,BLEU],['wem?',2,C.jaune[1]],['was?',3,ROUGE]].map(([s,i,c])=>T(a.b[i].x,186,s,14,c)).join('')+[['qui ?',0],['à qui ?',2],['quoi ?',3]].map(([s,i])=>T(a.b[i].x,203,s,11.5,GRIS)).join(''),'Ich donne, nominatif ; l’os est donné, accusatif ; le chien reçoit, datif');})();
  const tableau=(()=>{const X=[98,162,226,290],L=[['Nominatif',['der','die','das','die'],[0,0,0,0]],['Accusatif',['den','die','das','die'],[1,0,0,0]],['Datif',['dem','der','dem','den'],[1,1,1,1]]];
    return svg(196,fond(196)+[['masc.',DER],['fém.',DIE],['neutre',DAS],['pluriel',PL]].map(([s,[f,k]],i)=>r(X[i]-29,6,58,184,f,'rx="7"')+T(X[i],24,s,12,k)).join('')+L.map(([n,m,c],j)=>{const y=34+j*52;return T(6,y+27,n,11.5,NOIR,'start')+m.map((a,i)=>r(X[i]-25,y+2,50,40,c[i]?'#fff':'none',c[i]?`rx="6" stroke="${ROUGE}" stroke-width="3"`:'')+T(X[i],y+28,a,c[i]?18:15,c[i]?ROUGE:GRIS)).join('');}).join(''),'Accusatif : seul der devient den. Datif : dem, der, dem, den, tout change');})();

  // ── Prépositions ──
  const neuf=(()=>{const boite=(x,y,w=34,ht=30)=>r(x,y-ht,w,ht,'#D9A766',S)+trait(`M${x+w/2} ${y-ht}v${ht}`,'#A87838',3),bal=(x,y)=>rond(x,y,9,ROUGE,S),table=(x,y)=>r(x,y-32,56,6,'#A87838',S)+r(x+4,y-26,5,26,'#8A5E3A',S)+r(x+47,y-26,5,26,'#8A5E3A',S);
    const l=[['an','contre, au bord de',r(60,8,12,50,'#B9A99A',S)+trait('M60 20h12M60 33h12M60 46h12','#8A7A6C',1.2)+bal(50.5,34)],['auf','sur',table(26,58)+bal(54,17)],['hinter','derrière',bal(67,24)+boite(37,58,34,32)],['in','dans',r(37,24,34,10,'#8A5E3A',S)+bal(54,26)+r(37,32,34,26,'#D9A766',S)],['neben','à côté de',boite(26,58)+bal(76,49)],['über','au-dessus de',table(26,58)+bal(54,10)],['unter','sous',table(26,58)+bal(54,49)],['vor','devant',boite(37,56,34,32)+bal(54,53)],['zwischen','entre',boite(8,58,30)+bal(54,49)+boite(70,58,30)]];
    return svg(300,fond(300)+l.map(([a,b,d],i)=>{const x=5+i%3*112,y=4+Math.floor(i/3)*99;return carte(x,y,106,94)+`<g transform="translate(${x-1} ${y+2})">${trait('M10 58H98','#B9B3CC',1.5)}${d}</g>`+T(x+53,y+75,a,14,ROUGE)+T(x+53,y+89,b,11,GRIS);}).join(''),'Neuf dessins : la place de la balle pour an, auf, hinter, in, neben, über, unter, vor, zwischen');})();
  const woWohin=(()=>{const tb=x=>r(x,92,110,8,'#A87838',S)+r(x+8,100,8,32,'#8A5E3A',S)+r(x+94,100,8,32,'#8A5E3A',S),plat=(x,y,o='')=>r(x-22,y-10,44,10,BLEU,S+' rx="2" '+o)+r(x-20,y-3,42,3,'#fff');
    return svg(232,fond(232)+carte(4,4,163,224,'#FFFBEF',C.jaune[1])+carte(173,4,163,224,'#FDF3F1',ROUGE)+T(85,26,'Wo?',18,C.jaune[1])+T(254,26,'Wohin?',18,ROUGE)+T(85,43,'où ? pas de mouvement',11,GRIS)+T(254,43,'vers où ? déplacement',11,GRIS)
      +tb(30)+plat(85,92)+tb(206)+plat(290,92)+r(190,52,44,10,'#fff',`rx="2" stroke="${BLEU}" stroke-width="1.5" stroke-dasharray="3 3"`)+fleche(240,57,290,79,ROUGE,-8,3)
      +T(85,154,'Das Buch liegt',13.5)+T(85,173,`auf ${h('dem')} Tisch.`,15)+T(254,154,'Ich lege das Buch',13.5)+T(254,173,`auf ${h('den')} Tisch.`,15)+r(45,188,80,28,C.jaune[0],'rx="6"')+T(85,207,'datif',14,C.jaune[1])+r(209,188,90,28,C.verbe[0],'rx="6"')+T(254,207,'accusatif',14,ROUGE),'Le livre est posé sur la table : datif. On le pose sur la table : accusatif');})();

  // ── Parfait ──
  const pince=(()=>{const f=(y,l,i)=>{const a=ligne(y+32,l,{fs:13.5,ht:28,gap:5,pad:6});return carte(4,y,332,82)+a.s+pont(a.b[1].x,a.b[i].x,y+29);};
    return svg(184,fond(184)+f(6,[['Ich'],['habe','verbe','auxiliaire (2)'],['gestern'],['Fußball'],['gespielt.','verbe','participe (fin)']],4)+f(96,[['Wir'],['sind','verbe','auxiliaire (2)'],['nach Wien'],['gefahren.','verbe','participe (fin)']],3),'L’auxiliaire en deuxième position et le participe à la fin encadrent la phrase');})();
  const habenSein=(()=>{const mur=(x,l)=>r(x,132,104,36,C[l][0],'rx="6"');
    return svg(236,fond(236)+carte(4,4,220,228,'#FFFBEF',C.jaune[1])+carte(230,4,106,228,'#F1F6FD',BLEU)+T(114,26,'sein',19,C.jaune[1])+T(283,26,'haben',19,BLEU)+trait('M114 38V166','#E4D7A8',1.5)
      +T(59,48,'aller de A à B',11.5)+rond(24,112,8,'#fff',S)+T(24,116,'A',11)+rond(94,112,8,'#fff',S)+T(94,116,'B',11)+fleche(34,112,84,112,ROUGE,0,3)+emoji(59,98,'🚲',28)+T(59,146,'gehen, fahren',12)+T(59,162,'kommen, fliegen',12)
      +T(169,48,'changer d’état',11.5)+r(122,90,40,14,'#CFE0F7',S+' rx="3"')+r(122,76,5,38,'#8A5E3A',S)+r(162,90,4,24,'#8A5E3A',S)+rond(135,84,7,'#E8BE98',S)+fleche(170,92,190,92,ROUGE,0,3)+grand(206,116,1,perso(0,0,'#3F6FA8'))+T(169,146,'aufstehen',12)+T(169,162,'einschlafen',12)
      +trait('M14 174H214','#E4D7A8',1.5)+T(114,193,'et aussi :',11.5,GRIS)+T(114,214,'sein, bleiben, passieren',13)
      +T(283,48,'le reste, et les',11.5)+T(283,63,'verbes avec COD',11.5)+livre(264,98,VERT)+emoji(304,106,'⚽',24)+T(283,146,'lesen',12)+T(283,162,'spielen',12)+T(283,178,'essen',12)+T(283,194,'kaufen',12),'sein : déplacement, changement d’état, et sein, bleiben, passieren. haben : tous les autres');})();

  // ── Prétérit ──
  const deuxPasses=(()=>{const b=(x,w,s,f,k)=>r(x,0,w,26,f,`rx="5" stroke="${k}" stroke-width="1.5"`)+T(x+w/2,18,s,12.5);
    return svg(238,fond(238)+T(170,18,'À l’oral, quel passé choisir ?',12.5,GRIS)+carte(4,28,200,118,'#F1F6FD',BLEU)+carte(210,28,126,118,'#FDF3F1',ROUGE)+T(104,47,'Präteritum',15,BLEU)+T(273,47,'Perfekt',15,ROUGE)
      +[['sein','war'],['haben','hatte'],['es gibt','es gab'],['können…','konnte…']].map(([a,c],i)=>{const y=68+i*21;return T(84,y,a,13,NOIR,'end')+fleche(92,y-4,116,y-4,GRIS,0,2)+T(124,y,c,13,BLEU,'start');}).join('')+T(273,76,'les autres verbes',12)+T(273,102,'fahren',13)+fleche(273,107,273,122,GRIS,0,2)+T(273,138,'ist gefahren',13,ROUGE)
      +T(170,170,`Wir <tspan fill="${ROUGE}" text-decoration="underline">sind</tspan> nach Berlin <tspan fill="${ROUGE}" text-decoration="underline">gefahren</tspan>.`,14)+T(170,194,`Es <tspan fill="${BLEU}" text-decoration="underline">war</tspan> toll, aber wir <tspan fill="${BLEU}" text-decoration="underline">hatten</tspan> nur zwei Tage.`,13)+T(170,220,'Un même récit mélange les deux.',11.5,GRIS),'sein, haben, es gibt et les verbes de modalité au prétérit ; les autres verbes au parfait');})();
  const konnte=(()=>{const L=[['ich',''],['du','st'],['er / sie / es',''],['wir','n'],['ihr','t'],['sie / Sie','n']],P=(x,w,y,s,[f,k])=>r(x,y,w,26,f,`rx="4" stroke="${k}" stroke-width="1.5"`)+T(x+w/2,y+18,s,14);
    return svg(262,fond(262)+T(104,31,'können',18)+fleche(146,26,178,26,GRIS)+T(212,31,'konn',18)+T(290,24,'sans Umlaut,',11.5,ROUGE)+T(290,39,'sans -en',11.5,ROUGE)+[['radical',154,BLEU],['-te-',213,ROUGE],['terminaison',282,C.jaune[1]]].map(([s,x,c])=>T(x,62,s,11.5,c)).join('')
      +L.map(([a,e],i)=>{const y=70+i*31;return T(112,y+18,a,13.5,NOIR,'end')+P(126,56,y,'konn',DER)+P(186,54,y,'te',DIE)+(e?P(244,40,y,e,PL):r(244,y,40,26,'none',`rx="4" stroke="#8A84A3" stroke-width="1.5" stroke-dasharray="3 3"`)+T(264,y+18,'∅',13,GRIS));}).join(''),'konn plus te, puis rien, st, rien, n, t, n');})();

  // ── Subordonnées ──
  const verbeFin=(()=>{const a=ligne(26,[['Ich','nom'],['bin','verbe','verbe en 2'],['krank.']],{fs:15,ht:28,x:96}),b=ligne(98,[['…, weil','jaune'],['ich','nom'],['krank'],['bin.','verbe','verbe à la fin']],{fs:15,ht:28,x:54});
    const y=184;return svg(260,fond(260)+T(8,17,'principale',11.5,GRIS,'start')+T(8,88,'subordonnée',11.5,GRIS,'start')+a.s+b.s+fleche(a.b[1].x+30,64,b.b[3].x,95,ROUGE,-4,2.8)+trait('M8 152H332','#D5D0E4',1.5)+T(8,170,'subordonnée en tête : elle compte pour la place 1',11.5,GRIS,'start')
      +r(6,y,154,30,C.jaune[0],`rx="5" stroke="${C.jaune[1]}" stroke-width="1.5"`)+T(83,y+20,`Wenn ich Zeit <tspan fill="${ROUGE}" text-decoration="underline">habe</tspan>,`,13)+r(166,y,54,30,C.verbe[0],`rx="5" stroke="${ROUGE}" stroke-width="2.5"`)+T(193,y+20,'spiele',13.5,ROUGE)+r(226,y,32,30,C.nom[0],`rx="5" stroke="${BLEU}" stroke-width="1.5"`)+T(242,y+20,'ich',13.5)+r(264,y,70,30,'#fff','rx="5" stroke="#8A84A3" stroke-width="1.5"')+T(299,y+20,'Gitarre.',13.5)+num(1,83,230)+num(2,193,230)+T(138,250,'verbe, verbe',12,ROUGE)+trait('M128 217L134 238M186 217L150 238',ROUGE,1.5),'bin est en deuxième place dans la principale et à la fin après weil. Après une subordonnée en tête, le verbe vient tout de suite');})();
  const alsWenn=(()=>{const c=(y,m,s,e)=>carte(4,y,332,80)+T(14,y+25,m,18,ROUGE,'start')+T(74,y+24,s,13,NOIR,'start')+e(y+52);
    return svg(256,fond(256)+c(4,'als','Als ich zehn war, …',y=>axe(y)+r(70,y-8,54,16,'#F2A230',S+' rx="6"')+repere(210,y,'heute',11,GRIS)+T(97,y+23,'une seule période du passé',11.5,GRIS))
      +c(88,'wenn','Wenn es regnet, lese ich.',y=>axe(y)+[40,85,130,175,245,290].map(x=>rond(x,y,6.5,BLEU)).join('')+repere(210,y,'heute',11,GRIS)+T(120,y+23,'chaque fois, ou « si » de condition',11.5,GRIS))
      +c(172,'ob','Ich weiß nicht, ob er kommt.',y=>fleche(120,y-2,160,y-9,GRIS,0,2)+fleche(120,y+4,160,y+13,GRIS,0,2)+T(96,y+6,'?',20,ROUGE)+T(168,y-4,'ja : oui',13,VERT,'start')+T(168,y+19,'nein : non',13,ROUGE,'start')),'als : une barre unique dans le passé. wenn : des points répétés. ob : une question, oui ou non');})();

  // ── Comparatif ──
  const grandeurs=(()=>{const L=[[1.35,1,`A ist größ${h('er als')} B.`,'plus grand que'],[1.2,1.2,`A ist ${h('so')} groß ${h('wie')} B.`,'aussi grand que'],[1,1.35,`A ist ${h('nicht so')} groß ${h('wie')} B.`,'pas aussi grand que']];
    return svg(256,fond(256)+L.map(([a,b,s,f],i)=>{const y=4+i*84;return carte(4,y,332,80)+trait(`M14 ${y+66}H122`,'#B9B3CC',1.5)+grand(40,y+66,a,perso(0,0,BLEU))+grand(94,y+66,b,perso(0,0,'#4F8A45'))+T(40,y+77,'A',11)+T(94,y+77,'B',11)+T(230,y+38,s,14)+T(230,y+58,f,11.5,GRIS);}).join(''),'A plus grand que B : größer als. Même taille : so groß wie. A plus petit : nicht so groß wie');})();
  const thermo=(()=>{const th=(x,t)=>{const Y=v=>72-v*2.4;return r(x-7,30,14,90,'#fff',S+' rx="7"')+rond(x,126,13,BLEU,S)+r(x-3.5,Y(t),7,122-Y(t),BLEU)+[10,0,-10].map(v=>trait(`M${x+8} ${Y(v)}h6`,'#4A4036',1.5)+T(x+18,Y(v)+4,v<0?'−10':v,10.5,GRIS,'start')).join('');};
    return svg(208,fond(208)+[[5,'kalt','froid'],[0,`k${h('ä')}lt${h('er')}`,'plus froid'],[-10,`${h('am')} k${h('ä')}lt${h('esten')}`,'le plus froid']].map(([t,s,f],i)=>{const x=58+i*112;return carte(x-53,4,107,200)+T(x,23,(t<0?'−10':t)+' °C',13,BLEU)+th(x-6,t)+T(x,166,s,15)+T(x,188,f,11.5,GRIS);}).join(''),'Trois thermomètres à 5, 0 et moins 10 degrés : kalt, kälter, am kältesten');})();

  // ── Futur ──
  const werden=(()=>{const f=(y,l,t,c,e)=>{const a=ligne(y+36,l,{fs:13.5,ht:28,gap:6});return carte(4,y,332,88)+T(14,y+20,t,13,c,'start')+a.s+(e?pont(a.b[1].x,a.b[e].x,y+34).replace('v-13','v-7').replace('v13','v7'):'');};
    return svg(276,fond(276)+f(4,[['Es'],['wird','verbe','werden'],['morgen'],['regnen.','verbe','infinitif']],'futur : il pleuvra demain',ROUGE,3)+f(95,[['Ich'],['will','jaune','wollen'],['in Deutschland'],['studieren.','verbe','infinitif']],'volonté : je veux étudier',C.jaune[1],0)+f(186,[['Ich'],['werde','verbe','werden'],['Arzt.','nom','nom de métier']],'devenir : je deviendrai médecin',BLEU,0),'werden plus infinitif : futur. will : je veux. werden plus un nom : devenir');})();
  const marqueurs=(()=>{const l=[['heute','aujourd’hui'],['morgen','demain'],['übermorgen','après-demain'],['nächste Woche','la semaine prochaine'],['nächsten Sommer','l’été prochain'],['in zehn Jahren','dans dix ans']];
    const a=ligne(212,[['Morgen','jaune'],['fahre','verbe','présent'],['ich'],['nach München.']],{fs:13.5,ht:28});
    return svg(264,fond(264)+fleche(34,14,34,202,GRIS,0,3)+l.map(([a,b],i)=>{const y=24+i*30;return rond(34,y,7,i?'#F2A230':'#fff',S)+T(54,y+5,a,14.5,i?NOIR:GRIS,'start')+T(326,y+4,b,11.5,GRIS,'end');}).join('')+a.s,'De haut en bas, du plus proche au plus lointain : heute, morgen, übermorgen, nächste Woche, nächsten Sommer, in zehn Jahren');})();

  // ── Quotidien ──
  const ville=(()=>{const et=(x,y,a,n,[f,k])=>{const w=larg(a+' '+n,11.5)+12;return r(x-w/2,y-12,w,17,f,`rx="5" stroke="${k}" stroke-width="1.2"`)+T(x,y+1,a+' '+n,11.5,k);};
    const fen=(x,y,n,m,dx=14,dy=14)=>[...Array(n*m)].map((_,i)=>r(x+i%n*dx,y+Math.floor(i/n)*dy,7,8,'#8FC0E0','stroke="#4A4036" stroke-width=".8"')).join('');
    return svg(268,r(0,0,340,268,'#DDE8CF')+r(0,118,340,18,'#BFBBC8')+trait('M6 127H334','#fff',1.5,'stroke-dasharray="8 7"')
      +r(14,40,74,46,'#EBD9B4',S)+p('M10 40L51 20L92 40Z','#9A5A48',S)+r(45,8,12,20,'#D8CFBC',S)+rond(51,17,4,'#fff',S)+fen(22,48,5,2,13,16)+r(45,70,12,16,'#6B4A2B',S)+et(53,106,'das','Rathaus',DAS)
      +r(118,42,98,46,'#E3D6B4','rx="4"')+[[126,BLEU],[158,ROUGE],[190,'#4F8A45']].map(([x,c])=>r(x,62,20,18,'#D9A766',S)+p(`M${x-3} 62L${x+2} 52H${x+18}L${x+23} 62Z`,c,S)).join('')+et(167,106,'der','Marktplatz',DER)
      +`<g transform="translate(252 88) scale(.9)">${ILLU.eglise(0,0)}</g>`+et(283,106,'die','Kirche',DIE)
      +r(12,166,92,40,'#C9D6E3',S)+r(12,160,92,10,BLEU,S)+[20,40,60,80].map(x=>r(x,178,16,18,'#EAF4FB',S)).join('')+et(64,228,'das','Einkaufszentrum',DAS)
      +r(126,160,86,46,'#9CC57E','rx="8" stroke="#4F7A2A"')+arbre(146,194)+arbre(190,194)+arbre(168,184)+oval(168,199,13,4,'#8FC0E0',S)+et(168,228,'der','Park',DER)
      +oval(280,184,46,24,'#C9C4BA',S)+oval(280,184,32,14,'#6FA65A','stroke="#fff" stroke-width="2"')+trait('M280 170v28','#fff',1.5)+rond(280,184,4,'none','stroke="#fff" stroke-width="1.5"')+et(280,228,'das','Stadion',DAS)
      +r(0,240,340,28,'#F6F4FC')+T(170,258,'Es gibt einen Park, eine Kirche, ein Stadion.',12.5),'Plan d’une ville : Rathaus, Marktplatz, Kirche, Einkaufszentrum, Park, Stadion, avec leurs articles');})();
  const heures=svg(262,fond(262)+[[7,0,'um sieben Uhr','7 h 00'],[7,15,'um Viertel nach sieben','7 h 15'],[7,30,'um halb acht','7 h 30'],[7,45,'um Viertel vor acht','7 h 45']].map(([a,b,s,f],i)=>{const x=4+i%2*169,y=4+Math.floor(i/2)*129;return carte(x,y,163,125,i===2?'#FFF6DC':'#fff',i===2?ROUGE:'#D5D0E4')+horloge(x+56,y+48,41,a,b)+T(x+130,y+53,f,14,BLEU)+T(x+81,y+113,s,13,i===2?ROUGE:NOIR);}).join(''),'Quatre horloges : 7 h, 7 h 15, 7 h 30 halb acht, 7 h 45');

  // ── Culture ──
  const bl='stroke="#fff" stroke-width="3" paint-order="stroke"',tx=(q,s,f=12,c=NOIR,dy=0,a='middle')=>T(q[0],q[1]+dy,s,f,c,a,bl),cap=(q,s,dx=0,dy=-7,a='middle')=>rond(q[0],q[1],3.5,ROUGE,'stroke="#fff" stroke-width="1.2"')+T(q[0]+dx,q[1]+dy,s,11,ROUGE,a,bl),vil=(q,s,dx=0,dy=-6,a='middle')=>rond(q[0],q[1],2.8,NOIR,'stroke="#fff" stroke-width="1"')+T(q[0]+dx,q[1]+dy,s,10.5,NOIR,a,bl);
  const pays=zone([3.5,55.6,18,45.4],{'#F0C05A':['Germany'],'#F6D99A':['Austria'],'#E9B58A':['Switzerland'],'#F7E6B8':['Belgium','Luxembourg']},pos=>{
    const fl=l=>trait('M'+l.map(([a,b])=>pos(a,b).join(' ')).join('L'),'#1F6FB5',2.6),v=pos(9.53,47.15);
    return fl([[8.7,46.65],[9.45,46.9],[9.55,47.5],[8.6,47.7],[7.6,47.57],[7.6,48.1],[7.85,48.65],[8.45,49.5],[8.2,50],[7.6,50.35],[6.95,50.95],[6.7,51.45],[6,51.88],[4.2,51.95]])+fl([[8.5,47.98],[10,48.4],[11.4,48.75],[12.1,49],[13.45,48.57],[14.3,48.3],[15.5,48.35],[16.4,48.2],[17.1,48.12],[18,47.75]])+fl([[15.7,50.7],[15.2,50.1],[14.4,50.4],[13.75,51.05],[12.7,51.8],[11.7,52.1],[11.6,52.8],[10.5,53.35],[9.95,53.55],[8.9,53.9]])
      +tx(pos(9.7,51.65),'Deutschland',14)+tx(pos(14.1,47.1),'Österreich',12)+tx(pos(7.9,46.3),'die Schweiz',11)+cap(pos(13.4,52.52),'Berlin')+cap(pos(16.37,48.2),'Wien',2,16)+cap(pos(7.45,46.95),'Bern',-7,3,'end')
      +vil(pos(9.99,53.55),'Hamburg',7,0,'start')+vil(pos(11.58,48.14),'München',0,15)+vil(pos(6.96,50.94),'Köln',8,5,'start')+vil(pos(8.68,50.11),'Frankfurt',7,3,'start')
      +num(1,...pos(7.3,49.0))+num(2,...pos(12.6,49.4))+num(3,...pos(12.65,51.25))+rond(v[0],v[1],4,'#6B3FA0','stroke="#fff" stroke-width="1.2"')+trait(`M${v[0]+3} ${v[1]+3}L${v[0]+12} ${v[1]+22}`,ROUGE,1.5)+num(4,v[0]+15,v[1]+30)+trait(`M${pos(6.1,49.75).join(' ')}L${pos(5.2,48.8).join(' ')}`,ROUGE,1.5)+num(5,...pos(5.1,48.7))+num(6,...pos(4.7,50.6));},'Carte de l’Allemagne, de l’Autriche et de la Suisse : capitales, grandes villes et trois fleuves');
  const histoire=(()=>{const X=a=>20+(a-1945)*6,Y=a=>X(a).toFixed(1);
    return svg(236,fond(236)+r(X(1949),58,X(1990.75)-X(1949),38,DER[0],`stroke="${BLEU}" stroke-width="1.5"`)+r(X(1949),110,X(1990.75)-X(1949),38,DIE[0],`stroke="${ROUGE}" stroke-width="1.5"`)+r(X(1990.75),58,334-X(1990.75),90,'#F6D99A',`stroke="${C.jaune[1]}" stroke-width="1.5"`)
      +T(X(1963.3),75,'RFA (ouest)',13,BLEU,'start')+T(X(1963.3),90,'démocratie',11.5,NOIR,'start')+T(X(1963.3),127,'RDA (est)',13,ROUGE,'start')+T(X(1963.3),142,'régime communiste',11.5,NOIR,'start')+T((X(1990.75)+334)/2,100,'un',11)+T((X(1990.75)+334)/2,113,'État',11)
      +r(X(1961.6),98,X(1989.85)-X(1961.6),10,'#7D7988',S)+[...Array(14)].map((_,i)=>trait(`M${(X(1961.6)+12+i*12).toFixed(1)} 98v10`,'#4A4036',1)).join('')
      +trait(`M${Y(1961.6)} 50V108M${Y(1949)} 50V58M${Y(1989.85)} 50V98`,GRIS,1.5)+T(X(1949),45,'1949',13)+T(X(1961.6),45,'1961',13)+T(X(1961.6),29,'mur construit',11.5,GRIS)+T(X(1989.85)-3,45,'1989',13)+T(X(1989.85)-3,29,'chute du mur',11.5,GRIS)+trait(`M${Y(1990.75)} 148V168`,GRIS,1.5)+T(X(1990.75),182,'1990',13)+T(334,198,'réunification',11.5,GRIS,'end')
      +trait(`M${Y(1963.06)} 148V168`,VERT,1.5)+T(X(1963.06),182,'1963',13,VERT)+T(X(1963.06),198,'traité de l’Élysée',11.5,GRIS)+T(X(1963.06),213,'(France et RFA)',11.5,GRIS),'Frise de 1949 à 1990 : deux États allemands, le mur de 1961 à 1989, puis la réunification');})();

  return {
    'cas':[
      {id:'allemand-3e-roles',titre:'Trois rôles, trois cas',avant:'1. À quoi sert chaque cas',svg:roles,note:'Je donne un os au chien. Pour une personne COD, la question est wen?'},
      {id:'allemand-3e-tableau',titre:'Ce qui change par rapport au nominatif',avant:'2. Tableau de l\'article défini',svg:tableau,note:'Encadré en rouge : l’article a changé. Au datif pluriel, le nom prend en plus un -n.'}],
    'prepositions':[
      {id:'allemand-3e-neuf',titre:'Les neuf prépositions mixtes',avant:'3. Les prépositions mixtes',svg:neuf},
      {id:'allemand-3e-wo-wohin',titre:'Wo? datif. Wohin? accusatif.',avant:'3. Les prépositions mixtes',svg:woWohin,note:'liegen : être posé à plat. legen : poser à plat.'}],
    'perfekt':[
      {id:'allemand-3e-pince',titre:'La phrase est prise en pince',avant:'1. Formation',svg:pince,note:'J’ai joué au foot hier. Nous sommes allés à Vienne.'},
      {id:'allemand-3e-haben-sein',titre:'Ça bouge ou ça change : sein',avant:'2. Haben ou sein',svg:habenSein}],
    'praeteritum':[
      {id:'allemand-3e-deux-passes',titre:'Präteritum ou Perfekt ?',avant:'1. sein et haben',svg:deuxPasses,note:'À l’écrit, dans les contes et les romans, le Präteritum sert pour tous les verbes.'},
      {id:'allemand-3e-konnte',titre:'Construire konnte, pièce par pièce',avant:'2. Les verbes de modalité',svg:konnte,note:'ich et er ont la même forme. Même montage pour musste, durfte, wollte, sollte ; attention à mochte, où le g devient ch.'}],
    'subordonnees':[
      {id:'allemand-3e-als-wenn-ob',titre:'als, wenn ou ob ?',avant:'2. Wenn, als ou ob',svg:alsWenn,note:'Quand j’avais dix ans… Quand il pleut, je lis. Je ne sais pas s’il vient.'},
      {id:'allemand-3e-verbe-fin',titre:'Le verbe saute à la fin',avant:'3. Où se place le verbe',svg:verbeFin,legende:['la subordonnée entière, avec son verbe à la fin','le verbe de la principale, juste après la virgule']}],
    'comparatif':[
      {id:'allemand-3e-grandeurs',titre:'als après -er, wie après so',avant:'2. Le comparatif d\'égalité',svg:grandeurs},
      {id:'allemand-3e-kalt',titre:'kalt, kälter, am kältesten',avant:'4. L\'Umlaut des adjectifs courts',svg:thermo,note:'Trois repères en rouge : l’Umlaut, -er au comparatif, am … -(e)sten au superlatif.'}],
    'futur':[
      {id:'allemand-3e-marqueurs',titre:'Le présent suffit, avec un marqueur de temps',avant:'2. Le présent à valeur de futur',svg:marqueurs,note:'Les écarts entre les points ne sont pas à l’échelle. Demain, je vais à Munich.'},
      {id:'allemand-3e-werden',titre:'ich werde n’est pas ich will',avant:'3. Exprimer un souhait',svg:werden}],
    'quotidien':[
      {id:'allemand-3e-ville',titre:'Meine Stadt',avant:'1. Décrire sa ville',svg:ville,note:'Mairie, place du marché, église, centre commercial, parc, stade. Après es gibt, der devient (k)einen.'},
      {id:'allemand-3e-heures',titre:'halb acht, c’est 7 h 30',avant:'2. Raconter son quotidien',svg:heures,note:'Avec halb, on annonce l’heure qui vient : on est à mi-chemin de huit heures.'}],
    'culture':[
      {id:'allemand-3e-pays',titre:'Pays, villes et fleuves',avant:'1. Les pays germanophones',svg:pays,legende:['der Rhein : le Rhin','die Donau : le Danube','l’Elbe','Liechtenstein (point violet) : Vaduz','Luxembourg','Belgique : germanophone autour d’Eupen'],note:'En rouge, les capitales (Berne est « ville fédérale »). Tracé des fleuves simplifié.'},
      {id:'allemand-3e-histoire',titre:'Deux Allemagnes, puis une seule',avant:'2. Repères historiques',svg:histoire,note:'Frise à l’échelle. Le mur tombe le 9 novembre 1989 ; la réunification a lieu le 3 octobre 1990.'}]
  };
})();
