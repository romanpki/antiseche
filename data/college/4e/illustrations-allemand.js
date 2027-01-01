// Illustrations du cours de 4e (allemand) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['allemand-4e']=(function(){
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
  // Portrait : tête de face centrée en (x,y), rayon 24. c : couleur des cheveux ; coupe : 'court', 'raide' ou 'boucle'.
  const tete=(x,y,c,coupe,{lunettes,barbe,taches,yeux='#3E7FBF'}={})=>{let s='';
    if(coupe==='raide') s+=p(`M${x-29} ${y+42}V${y-6}Q${x-28} ${y-32} ${x} ${y-32}Q${x+28} ${y-32} ${x+29} ${y-6}V${y+42}Z`,c,S);
    if(coupe==='boucle') s+=[[-26,-8],[-31,6],[-28,20],[-32,33],[26,-8],[31,6],[28,20],[32,33],[-16,-24],[0,-29],[16,-24]].map(([a,b])=>rond(x+a,y+b,10,c,S)).join('');
    s+=oval(x,y,21,25,'#EBC4A0',S);
    if(barbe) s+=p(`M${x-21} ${y+2}Q${x-20} ${y+32} ${x} ${y+33}Q${x+20} ${y+32} ${x+21} ${y+2}Q${x+13} ${y+9} ${x} ${y+8}Q${x-13} ${y+9} ${x-21} ${y+2}Z`,c,S);
    if(coupe==='court') s+=p(`M${x-22} ${y-2}Q${x-25} ${y-31} ${x} ${y-31}Q${x+25} ${y-31} ${x+22} ${y-2}Q${x+15} ${y-14} ${x} ${y-15}Q${x-15} ${y-14} ${x-22} ${y-2}Z`,c,S);
    else s+=p(`M${x-21} ${y-4}Q${x-20} ${y-27} ${x} ${y-27}Q${x+20} ${y-27} ${x+21} ${y-4}Q${x+8} ${y-10} ${x+2} ${y-19}Q${x-8} ${y-9} ${x-21} ${y-4}Z`,c);
    s+=[-8,8].map(d=>oval(x+d,y-1,4,3,'#fff','stroke="#4A4036" stroke-width=".8"')+rond(x+d,y-1,2.3,yeux)).join('')+trait(`M${x-5} ${y+14}Q${x} ${y+18} ${x+5} ${y+14}`,'#8A3A30',2);
    if(lunettes) s+=trait(`M${x-2} ${y-1}h4`,NOIR,2)+rond(x-9,y-1,7.5,'none',`stroke="${NOIR}" stroke-width="2"`)+rond(x+9,y-1,7.5,'none',`stroke="${NOIR}" stroke-width="2"`);
    if(taches) s+=[[-13,7],[-10,10],[-7,7],[13,7],[10,10],[7,7]].map(([a,b])=>rond(x+a,y+b,1.1,'#B4631A')).join('');
    return s;};
  const axe=(y,x1=12,x2=330)=>fleche(x1,y,x2,y,GRIS,0,2.5);
  const repere=(x,y,c=ROUGE)=>rond(x,y,5,c,'stroke="#fff" stroke-width="1.5"');

  const bl='stroke="#fff" stroke-width="3" paint-order="stroke"';
  // Mot fait de pièces collées : [[texte, couleur]]
  const pieces=(x,y,l,fs=14)=>{let X=x;return l.map(([a,c])=>{const w=larg(a,fs)+10,s=r(X.toFixed(1),y,w.toFixed(1),26,C[c][0],`rx="4" stroke="${C[c][1]}" stroke-width="1.5"`)+T((X+w/2).toFixed(1),y+18,a,fs);X+=w;return s;}).join('');};

  // ── Parfait ──
  const participes=(()=>{const L=[['faible','spielen',[['ge','jaune'],['spiel','nom'],['t','verbe']]],['fort','sehen',[['ge','jaune'],['seh','nom'],['en','verbe']]],['séparable','einkaufen',[['ein','mauve'],['ge','jaune'],['kauf','nom'],['t','verbe']]],['en -ieren','telefonieren',[['telefonier','nom'],['t','verbe']]],['préfixe be-','besuchen',[['be','mauve'],['such','nom'],['t','verbe']]]];
    return svg(244,fond(244)+r(4,166,332,76,'#F1EEF7','rx="8"')+T(326,181,'pas de ge-',11.5,C.jaune[1],'end')+L.map(([n,a,l],i)=>{const y=i<3?10+i*50:182+(i-3)*30-2;return i<3?T(12,y+10,n,11.5,GRIS,'start')+T(12,y+28,a,14,NOIR,'start')+fleche(112,y+16,142,y+16,GRIS,0,2)+pieces(152,y+3,l,15):T(12,y+15,a,13.5,NOIR,'start')+fleche(112,y+12,142,y+12,GRIS,0,2)+pieces(152,y-1,l,14);}).join(''),'spielen gespielt, sehen gesehen, einkaufen eingekauft ; sans ge : telefoniert, besucht');})();
  const habenSein=(()=>svg(232,fond(232)+carte(4,4,332,138,'#FFFBEF',C.jaune[1])+T(170,24,'sein',17,C.jaune[1])+T(86,42,'aller d’un lieu à un autre',11.5,GRIS)+T(254,42,'changer d’état',11.5,GRIS)+trait('M170 34V134','#E4D7A8',1.5)
      +rond(22,86,7,'#fff',S)+rond(150,86,7,'#fff',S)+fleche(32,86,140,86,ROUGE,0,3)+emoji(86,76,'🚆',26)+T(86,112,'Wir sind nach Berlin',12)+T(86,128,'gefahren.',12)
      +r(182,74,48,12,'#CFE0F7',S+' rx="3"')+r(182,62,5,34,'#8A5E3A',S)+r(228,74,4,22,'#8A5E3A',S)+rond(196,69,7,'#E8BE98',S)+fleche(240,78,274,78,ROUGE,0,3)+grand(298,98,1,perso(0,0,BLEU))+T(254,120,'Ich bin aufgestanden.',12)
      +carte(4,148,332,80,'#F1F6FD',BLEU)+T(170,168,'haben',17,BLEU)+emoji(40,212,'⚽',26)+emoji(300,212,'🍕',26)+T(170,192,'Ich habe Fußball gespielt.',13)+T(170,214,'Ich habe Pizza gegessen.',13),'sein : déplacement, Wir sind nach Berlin gefahren, et changement d’état, Ich bin aufgestanden. haben : Ich habe Fußball gespielt, Ich habe Pizza gegessen'))();

  // ── Prétérit ──
  const trema=(()=>{const P=[['können','konn',C.verbe[1]],['müssen','muss'],['dürfen','durf'],['wollen','woll'],['sollen','soll'],['mögen','moch']];
    return svg(232,fond(232)+T(62,18,'infinitif',11.5,GRIS)+T(238,18,'ich / er, au prétérit',11.5,GRIS)+P.map(([a,b],i)=>{const y=26+i*34,u=/[öüä]/.test(a);return T(62,y+19,a.replace(/[öüä]/,m=>`<tspan fill="${ROUGE}" font-size="18">${m}</tspan>`),15)+fleche(112,y+14,178,y+14,u?ROUGE:GRIS,0,2)+(u?T(143,y+9,'tréma',10.5,ROUGE)+trait(`M124 ${y+5}H163`,ROUGE,1.5):'')+pieces(194,y,[[b,'nom'],['te','verbe']],15);}).join(''),'können konnte, müssen musste, dürfen durfte, wollen wollte, sollen sollte, mögen mochte : le tréma disparaît et on ajoute te');})();
  const souvenir=(()=>{const hl=(s,c)=>`<tspan fill="${c}" text-decoration="underline">${s}</tspan>`;
    return svg(244,r(0,0,340,126,'#DCEBF7')+p('M0 126V92L52 38L96 84L146 22L206 90L252 50L340 112V126Z','#9FB3A4',S)+p('M146 22L128 44L140 41L148 50L156 41L164 43Z','#fff',S)+p('M52 38L40 51L50 49L56 54L63 50Z','#fff',S)+p('M0 126Q80 96 170 114T340 108V126Z','#7FAE6E')+grand(98,122,.75,perso(0,0,ROUGE))+grand(124,122,.65,perso(0,0,BLEU))+emoji(298,44,'⛈️',32)
      +r(0,126,340,118,'#F6F4FC')+T(170,148,`Wir ${hl('waren',BLEU)} in Österreich.`,14)+T(170,169,`Wir ${hl('sind',ROUGE)} in den Bergen ${hl('gewandert',ROUGE)}.`,14)+T(170,190,`Ich ${hl('hatte',BLEU)} Angst vor dem Gewitter.`,14)
      +r(14,208,150,26,C.nom[0],`rx="6" stroke="${BLEU}"`)+T(89,225,'prétérit : sein, haben',12,BLEU)+r(176,208,150,26,C.verbe[0],`rx="6" stroke="${ROUGE}"`)+T(251,225,'parfait : les autres',12,ROUGE),'Randonnée en montagne sous l’orage. Wir waren in Österreich et Ich hatte Angst au prétérit, Wir sind gewandert au parfait');})();

  // ── Subordonnées ──
  const wennVirgule=(()=>svg(170,fond(170)+T(99,20,'1er élément : toute la subordonnée',11.5,C.jaune[1])+r(6,30,186,38,C.jaune[0],`rx="7" stroke="${C.jaune[1]}" stroke-width="1.5"`)+T(96,54,`Wenn ich Zeit <tspan fill="${ROUGE}" text-decoration="underline">habe</tspan>`,15)+T(200,60,',',26,ROUGE)+r(210,30,54,38,C.verbe[0],`rx="7" stroke="${ROUGE}" stroke-width="2.5"`)+T(237,54,'lese',15,ROUGE)+r(270,30,42,38,C.nom[0],`rx="7" stroke="${BLEU}" stroke-width="1.5"`)+T(291,54,'ich.',15)
      +T(237,20,'2',14,ROUGE)+fleche(190,104,166,74,ROUGE,0,2.5)+fleche(212,104,234,74,ROUGE,0,2.5)+T(200,120,'verbe , verbe',14,ROUGE)+T(170,150,'Quand j’ai le temps, je lis.',12.5,GRIS),'Wenn ich Zeit habe, lese ich : les deux verbes se touchent de chaque côté de la virgule'))();
  const dennWeil=(()=>{const a=ligne(30,[['…, denn','mauve'],['ich','nom'],['bin','verbe'],['müde.']],{fs:15,ht:30,gap:8}),b=ligne(104,[['…, weil','jaune'],['ich','nom'],['müde'],['bin.','verbe']],{fs:15,ht:30,gap:8});
    return svg(164,fond(164)+T(10,18,'car : l’ordre ne change pas',12,C.mauve[1],'start')+a.s+b.s+fleche(a.b[2].x,63,b.b[3].x,101,ROUGE,0,2.8)+T(10,154,'parce que : le verbe part à la fin',12,C.jaune[1],'start'),'denn ich bin müde : ordre normal. weil ich müde bin : le verbe conjugué va à la fin');})();

  // ── Cas ──
  const cadeau=(()=>{const a=ligne(122,[['Ich','nom','nominatif'],['schenke','rien','verbe'],['meiner Mutter','jaune','datif'],['ein Buch.','verbe','accusatif']],{fs:13.5,ht:28,gap:6}),li=(x,y)=>r(x-13,y-17,26,34,VERT,S+' rx="2"')+r(x-13,y-17,5,34,'#00000033')+r(x-4,y-10,13,7,'#fff');
    return svg(204,fond(204)+T(50,18,'qui donne ?',11.5,BLEU)+T(170,18,'quoi ?',11.5,ROUGE)+T(290,18,'à qui ?',11.5,C.jaune[1])+grand(50,104,1.5,perso(0,0,BLEU))+li(170,58)+grand(290,104,1.6,fille(0,0))+fleche(78,62,148,58,GRIS,0,2.5)+fleche(190,58,262,62,GRIS,0,2.5)+a.s+[['Wer?',0,BLEU],['Wem?',2,C.jaune[1]],['Was?',3,ROUGE]].map(([s,i,c])=>T(a.b[i].x,184,s,14,c)).join('')+T(a.b[0].x,198,'qui ?',10.5,GRIS)+T(a.b[2].x,198,'à qui ?',10.5,GRIS)+T(a.b[3].x,198,'quoi ?',10.5,GRIS),'Ich schenke meiner Mutter ein Buch : ich nominatif, meiner Mutter datif, ein Buch accusatif');})();
  const derder=(()=>{const a=ligne(44,[[`${h('Der')} Vater`,'nom','sujet'],['hilft'],[`${h('der')} Mutter.`,'jaune','à qui ?']],{fs:16,ht:32,gap:12});
    return svg(168,fond(168)+a.s+T(a.b[0].x,30,'masculin',12,BLEU)+T(a.b[2].x,30,'féminin',12,C.jaune[1])+fleche(a.b[0].x,98,a.b[0].x,118,BLEU,0,2)+fleche(a.b[2].x,98,a.b[2].x,118,C.jaune[1],0,2)+T(a.b[0].x,136,'nominatif',14,BLEU)+T(a.b[2].x,136,'datif',14,C.jaune[1])+T(170,160,'(die Mutter, au nominatif)',11.5,GRIS),'Der Vater hilft der Mutter : le premier der est un nominatif masculin, le second un datif féminin');})();

  // ── Prépositions ──
  const livre=(()=>{const tb=x=>r(x,92,110,8,'#A87838',S)+r(x+8,100,8,28,'#8A5E3A',S)+r(x+94,100,8,28,'#8A5E3A',S),li=(x,y)=>r(x-22,y-10,44,10,VERT,S+' rx="2"')+r(x-20,y-3,42,3,'#fff');
    return svg(220,fond(220)+carte(4,4,163,212,'#FFFBEF',C.jaune[1])+carte(173,4,163,212,'#FDF3F1',ROUGE)+T(85,26,'Wo?',18,C.jaune[1])+T(254,26,'Wohin?',18,ROUGE)+T(85,43,'le livre y est déjà',11.5,GRIS)+T(254,43,'le livre change de lieu',11.5,GRIS)+tb(30)+li(85,92)+tb(206)+li(290,92)+r(188,54,44,10,'#fff',`rx="2" stroke="${VERT}" stroke-width="1.5" stroke-dasharray="3 3"`)+fleche(236,59,290,79,ROUGE,-8,3)
      +T(85,150,'Das Buch liegt',13.5)+T(85,169,`auf ${h('dem')} Tisch.`,15)+T(254,150,'Ich lege das Buch',13.5)+T(254,169,`auf ${h('den')} Tisch.`,15)+r(45,182,80,26,C.jaune[0],'rx="6"')+T(85,200,'datif',14,C.jaune[1])+r(209,182,90,26,C.verbe[0],'rx="6"')+T(254,200,'accusatif',14,ROUGE),'Das Buch liegt auf dem Tisch : lieu où l’on est, datif. Ich lege das Buch auf den Tisch : changement de lieu, accusatif');})();
  const aller=(()=>{const c=(i,j,t,d,fr)=>{const x=4+i*168,y=4+j*112;return carte(x,y,164,106)+d(x,y)+T(x+82,y+80,t,15)+T(x+82,y+97,fr,11.5,GRIS);},moi=(x,y)=>rond(x,y,7,ROUGE,S),va=(x,y)=>moi(x+18,y+46)+fleche(x+30,y+46,x+74,y+46);
    return svg(230,fond(230)+c(0,0,`${h('nach')} Berlin`,(x,y)=>va(x,y)+r(x+84,y+20,66,38,'#CFE0F7',S+' rx="5"')+T(x+117,y+44,'Berlin',13),'ville ou pays sans article')
      +c(1,0,`${h('zum')} Bahnhof`,(x,y)=>va(x,y)+r(x+84,y+28,66,30,'#EBD9B4',S)+r(x+84,y+18,66,12,'#B98A3E',S)+[92,112,132].map(d=>r(x+d,y+40,10,18,'#6B4A2B')).join(''),'bâtiment ou personne')
      +c(0,1,`${h('nach')} Hause`,(x,y)=>va(x,y)+maison(x+92,y+28,46,30),'on y va')+c(1,1,`${h('zu')} Hause`,(x,y)=>maison(x+50,y+28,64,30).replace(/<rect[^>]*fill="#6B4A2B"[^>]*>/,'')+moi(x+82,y+44),'on y est'),'nach Berlin, zum Bahnhof, nach Hause : on y va. zu Hause : on y est');})();

  // ── Modalité ──
  const sens=(()=>{const c=(i,m,s,fr,d)=>{const x=4+i%3*112,y=4+Math.floor(i/3)*126;return carte(x,y,108,120)+d(x+54,y+42)+T(x+54,y+86,m,16,ROUGE)+T(x+54,y+101,s,11,NOIR)+T(x+54,y+114,fr,10.5,GRIS);},bulle=(x,y,w,ht)=>p(`M${x} ${y}H${x+w}V${y+ht}H${x+12}L${x+4} ${y+ht+8}V${y+ht}H${x}Z`,'#fff',S);
    return svg(256,fond(256)+c(0,'kann','pouvoir, savoir','capacité',(x,y)=>emoji(x,y+14,'🏊',36))+c(1,'muss','devoir','obligation',(x,y)=>rond(x,y,26,BLEU,S)+T(x,y+12,'!',34,'#fff'))+c(2,'darf','avoir le droit','permission',(x,y)=>r(x-12,y-28,24,56,'#3C3A45',S+' rx="6"')+rond(x,y-17,6,'#6B6875')+rond(x,y,6,'#6B6875')+rond(x,y+17,7,'#4FC064'))
      +c(3,'will','vouloir','volonté ferme',(x,y)=>fleche(x-32,y,x+6,y,ROUGE,0,4)+rond(x+22,y,16,'#fff',S)+rond(x+22,y,10,ROUGE)+rond(x+22,y,4,'#fff'))+c(4,'soll','devoir','un autre le demande',(x,y)=>grand(x-26,y+26,1,perso(0,0,'#F4F4F8'))+bulle(x-10,y-26,46,24)+T(x+13,y-9,'Schlaf!',11)+grand(x+30,y+26,.75,perso(0,0,BLEU)))+c(5,'möchte','voudrais','souhait poli',(x,y)=>bulle(x-30,y-26,60,44)+emoji(x,y+8,'🍨',28)),'Six verbes : kann, capacité ; muss, obligation ; darf, permission ; will, volonté ; soll, demande d’une autre personne ; möchte, souhait');})();
  const interdit=(()=>svg(196,fond(196)+carte(4,4,163,188,'#fff',ROUGE)+carte(173,4,163,188,'#fff',VERT)+rond(85,56,36,'#fff',`stroke="${ROUGE}" stroke-width="8"`)+r(65,53,30,7,'#F4F1EA',S)+r(95,53,9,7,'#E5923A',S)+trait('M101 47q-5 -5 0 -9t0 -9','#8A84A3',2)+trait('M61 31L109 81',ROUGE,6)
      +r(238,20,32,70,'#6B4A2B',S)+p('M238 20L262 28V96L238 90Z','#C9955C',S)+rond(257,62,2.5,'#F2C230')+trait('M196 90H312',GRIS,2)+ok(212,50)+non(296,50)+T(85,122,'nicht dürfen',15,ROUGE)+T(85,141,'Hier darf man nicht',12)+T(85,156,'rauchen.',12)+T(85,180,'interdit',13,ROUGE)+T(254,122,'nicht müssen',15,VERT)+T(254,148,'Du musst nicht kommen.',12)+T(254,180,'pas obligé',13,VERT),'Panneau barré : Hier darf man nicht rauchen, interdit. Porte ouverte : Du musst nicht kommen, pas obligé'))();

  // ── Comparatif ──
  const gern=(()=>{const b=(x,ht,e,m,s,c)=>r(x,168-ht,104,ht,c,S)+emoji(x+52,168-ht-10,e,34)+T(x+52,190,s,13.5)+T(x+52,164-ht/2+6,m,15);
    return svg(200,fond(200)+b(10,34,'🎾',h('gern'),'Tennis','#DCEBD8')+b(118,62,'⚽',h('lieber'),'Fußball','#B5D9AC')+b(226,92,'🏀',h('am liebsten'),'Basketball','#8CC480'),'Escalier : gern Tennis, lieber Fußball, am liebsten Basketball');})();
  const tailles=(()=>{const f=(y,a,b,na,nb,s,fr)=>carte(4,y,332,88)+trait(`M14 ${y+70}H126`,'#B9B3CC',1.5)+grand(42,y+70,a[0],a[1])+grand(98,y+70,b[0],b[1])+T(42,y+83,na,11.5)+T(98,y+83,nb,11.5)+T(234,y+38,s,13)+T(234,y+60,fr,11.5,GRIS),P=c=>perso(0,0,c);
    return svg(188,fond(188)+f(4,[1,P('#4F8A45')],[1.35,P(BLEU)],'Bruder','ich',`Mein Bruder ist klein${h('er')}`,'').replace('</text>','</text>')+T(234,62,`${h('als')} ich.`,13)+T(234,82,'plus petit que',11.5,GRIS)
      +f(96,[1.3,fille(0,0,'#8A5FA8')],[1.3,fille(0,0,'#3E8A8A')],'Anna','Lisa',`Anna ist ${h('so')} groß ${h('wie')} Lisa.`,'aussi grande que'),'Mein Bruder ist kleiner als ich : deux tailles différentes. Anna ist so groß wie Lisa : même taille');})();

  // ── Pays ──
  const carteDACH=zone([1.5,55.3,17.8,45.3],{'#F2DFA6':['Germany'],'#F0B9AD':['Austria'],'#CDB8EA':['Switzerland'],'#B9DDB0':['Luxembourg']},pos=>{
    const cap=(a,b,s,dx,dy,an)=>{const [x,y]=pos(a,b);return r(x-4,y-4,8,8,ROUGE,'stroke="#fff" stroke-width="1.2"')+T(x+dx,y+dy,s,11.5,ROUGE,an,bl);};
    return cap(13.4,52.52,'Berlin',0,-9,'middle')+cap(16.37,48.21,'Wien',-4,-9,'middle')+cap(7.45,46.95,'Bern',0,17,'middle')+num(1,...pos(9.6,51))+num(2,...pos(14.2,47.5))+num(3,...pos(9,46.75))+rond(...pos(9.55,47.15),3.5,VERT,'stroke="#fff" stroke-width="1"')+num(4,...pos(10.3,48))+trait(`M${pos(10,47.75).join(' ')}L${pos(9.6,47.2).join(' ')}`,ROUGE,1.5)+num(5,...pos(5.2,49.9))
      +r(pos(6.1,50.35)[0]-5,pos(6.1,50.35)[1]-5,10,10,'#8A84A3','rx="5" stroke="#fff" stroke-width="1.2"')+num(6,...pos(5.1,51))+r(pos(11.35,46.6)[0]-5,pos(11.35,46.6)[1]-5,10,10,'#8A84A3','rx="5" stroke="#fff" stroke-width="1.2"')+num(7,...pos(11.6,45.9));},'Carte : Allemagne, Autriche, Suisse, Liechtenstein, Luxembourg, est de la Belgique et Tyrol du Sud');
  const frise=(()=>{const Y=a=>20+(a-1945)*3.2,L=[[1945,'1945','fin de la guerre, puis division RFA / RDA',0],[1961,'1961','construction du mur de Berlin',0],[1963,'22 janv. 1963','traité de l’Élysée',14],[1989,'9 nov. 1989','chute du mur',-8],[1990,'3 oct. 1990','réunification',8],[2019,'2019','traité d’Aix-la-Chapelle',0]];
    return svg(282,fond(282)+r(18,Y(1945),14,(1990-1945)*3.2,'#F0B9AD',S)+r(18,Y(1990),14,(2022-1990)*3.2,'#CDEBC9',S)+T(70,Y(1976),'1945 à 1990 : Allemagne divisée',11.5,'#8A4310','start')+T(70,Y(2005)+4,'depuis 1990 : Allemagne réunifiée',11.5,VERT,'start')+L.map(([a,d,s,dy])=>{const y=Y(a),z=y+dy+(a===1961?-6:0),c=/traité/.test(s)?BLEU:ROUGE;return trait(`M32 ${y}H44L58 ${z}`,c,2)+(c===BLEU?r(54,z-5,10,10,c):rond(59,z,5,c))+T(72,z+5,d,13,c,'start')+T(d.length>5?160:112,z+5,s,a===1945?10.5:12,NOIR,'start');}).join(''),'Frise à l’échelle : 1945, 1961 mur de Berlin, 1963 traité de l’Élysée, 1989 chute du mur, 1990 réunification, 2019 traité d’Aix-la-Chapelle');})();

  const ap=s=>s.replace(/’/g,"'");
  return {
    'parfait':[
      {id:'allemand-4e-participes',titre:'Le participe passé, pièce par pièce',avant:'Le participe passé',svg:participes,note:'En jaune : ge-. En bleu : le radical. En rouge : la terminaison -t ou -en.'},
      {id:'allemand-4e-haben-sein',titre:'sein pour bouger ou changer, haben pour le reste',avant:'haben ou sein ?',svg:habenSein,note:'À retenir en plus avec sein : sein, bleiben et passieren.'}],
    'praeteritum':[
      {id:'allemand-4e-trema',titre:'Le tréma tombe, -te arrive',avant:'Les verbes de modalité au prétérit',svg:trema,note:'wollen et sollen n’ont pas de tréma à perdre. mögen change aussi de consonne : mochte.'},
      {id:'allemand-4e-souvenir',titre:'Un souvenir, deux temps',avant:'Raconter un souvenir',svg:souvenir}],
    'subordonnees':[
      {id:'allemand-4e-virgule',titre:'Deux verbes autour de la virgule',avant:'Subordonnée en tête',svg:wennVirgule},
      {id:'allemand-4e-denn-weil',titre:'denn ou weil : où va le verbe ?',avant:'Coordination',svg:dennWeil}],
    'datif':[
      {id:'allemand-4e-cadeau',titre:'Trois rôles, trois cas',avant:'Le datif',svg:cadeau,note:ap('J’offre un livre à ma mère.').replace("'",'’')},
      {id:'allemand-4e-der-der',titre:'Le même mot, deux fonctions',avant:'Pièges fréquents',svg:derder,note:'Le père aide la mère. Le verbe helfen est suivi du datif.'}],
    'prepositions':[
      {id:'allemand-4e-livre',titre:'Wo? datif. Wohin? accusatif.',avant:'Les prépositions mixtes',svg:livre},
      {id:'allemand-4e-aller',titre:'nach ou zu ?',avant:'Aller quelque part',svg:aller,note:'zum = zu + dem.'}],
    'modaux':[
      {id:'allemand-4e-sens',titre:'Six verbes, six intentions (forme ich)',avant:'La construction',svg:sens},
      {id:'allemand-4e-interdit',titre:'Interdit, ou simplement pas obligé ?',avant:ap('Interdiction ou absence d’obligation'),svg:interdit}],
    'comparatif':[
      {id:'allemand-4e-tailles',titre:'als après -er, wie après so',avant:'Égalité et infériorité',svg:tailles},
      {id:'allemand-4e-gern',titre:'gern, lieber, am liebsten',avant:'Exprimer ses préférences',svg:gern,note:'Plus la marche est haute, plus on aime.'}],
    'pays':[
      {id:'allemand-4e-carte',titre:'Où parle-t-on allemand ?',avant:'Où parle-t-on allemand ?',svg:carteDACH,legende:['Allemagne (Berlin)','Autriche (Vienne)','Suisse (Berne), une partie du pays','Liechtenstein','Luxembourg','Est de la Belgique','Tyrol du Sud, en Italie'],note:'Carrés rouges : les capitales. Ronds gris : petites régions de langue allemande.'},
      {id:'allemand-4e-frise',titre:'De la division à l’amitié',avant:'Repères historiques',svg:frise,note:'Frise à l’échelle. Ronds rouges : histoire de l’Allemagne. Carrés bleus : amitié franco-allemande.'}]
  };
})();
