// Illustrations du cours de 3e (anglais) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['anglais-3e']=(function(){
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

  // ── Présents ──
  const presents=(()=>{const c=(y,s,f,e)=>carte(4,y,332,98)+T(170,y+21,s,15)+axe(y+66)+f(y+66)+T(170,y+91,e,11.5,GRIS);
    return svg(208,fond(208)+c(4,`I usually ${h('wear')} jeans.`,y=>[40,75,110,145,215,250,285].map(x=>rond(x,y,7,BLEU)).join('')+repere(180,y),'se répète : une habitude')
      +c(106,`Today I${h('’m')} wear${h('ing')} a uniform.`,y=>r(125,y-8,110,16,'#F2A230',S+' rx="7"')+repere(180,y),'en cours ou temporaire : un début et une fin'),'Présent simple : des points répétés sur la frise. Be et ing : une barre autour de maintenant');})();
  const unSeulS=(()=>{const a=ligne(12,[['He','nom'],[`play${h('s')}`,'verbe'],['football.']],{fs:15,ht:28,x:56}),b=ligne(76,[['He','nom'],[`doe${h('s')}n’t`,'jaune'],['play','verbe'],['tennis.']],{fs:15,ht:28,x:56}),c=ligne(140,[[`Doe${h('s')}`,'jaune'],['he','nom'],['play','verbe'],['the guitar?']],{fs:15,ht:28,x:56});
    return svg(182,fond(182)+a.s+b.s+c.s+[['+',26],['-',90]].map(([s,y])=>signe(28,y,s)).join('')+rond(28,154,9,'#fff',`stroke="${BLEU}" stroke-width="2"`)+T(28,159,'?',14,BLEU)+fleche(a.b[1].x+14,42,b.b[1].x,73)+fleche(b.b[1].x-4,106,c.b[0].x+12,137),'Le s de plays passe sur does dans la négation et la question');})();

  // ── Prétérits ──
  const pluie=(x,y)=>p(`M${x-16} ${y}a8 8 0 0 1 2 -15a11 11 0 0 1 21 -2a9 9 0 0 1 8 17Z`,'#8A93A6',S)+trait(`M${x-9} ${y+5}l-3 8M${x} ${y+5}l-3 8M${x+9} ${y+5}l-3 8`,BLEU,2.2);
  const interrompu=(()=>{const a=ligne(154,[['I was walking home','jaune','action longue'],['when'],['it started to rain.','verbe','action courte']],{fs:12.5,ht:28,gap:5,pad:6});
    return svg(208,fond(208)+T(132,24,'was + -ing : le décor',12,C.jaune[1])+axe(96)+r(40,86,184,20,'#F2A230',S+' rx="8"')+r(224,86,50,20,'#FCEBCB','rx="8" stroke="#8A7A5A" stroke-dasharray="4 3"')+[60,98,136,174].map(x=>perso(x,84,'#3F6FA8')).join('')+fleche(224,62,224,84,ROUGE,0,3.2)+pluie(224,44)+T(248,50,'prétérit :',12,ROUGE,'start')+T(248,65,'l’événement',12,ROUGE,'start')+T(318,120,'now',11.5,GRIS)+T(132,122,'I was walking…',12)+T(224,136,'it started…',12,ROUGE)+a.s,'Une longue barre, was walking, coupée par une flèche, started to rain');})();
  const usedTo=svg(150,fond(150)+T(170,24,`I ${h('used to live')} in Lyon.`,16)+axe(96)+r(20,86,176,20,BLEU,'rx="8"')+T(108,101,'Lyon',13,'#fff')+maison(96,58,26,18)+r(206,88,106,16,'#fff','rx="6" stroke="#8A84A3" stroke-width="1.5" stroke-dasharray="4 3"')+trait('M201 76V116',ROUGE,3)+non(201,66)+repere(290,96)+T(108,128,'avant : état ou habitude',12,BLEU)+T(262,128,'plus maintenant',12,ROUGE),'La barre Lyon s’arrête avant maintenant : ce n’est plus vrai aujourd’hui');

  // ── Present perfect ──
  const forSince=(()=>{const X=a=>50+(a-2022)*60;
    return svg(196,fond(196)+T(170,22,`She ${h('has studied')} English…`,15)+axe(112)+[2022,2023,2024,2025,2026].map(a=>trait(`M${X(a)} 104V120`,GRIS,2)+T(X(a),134,a,11.5,GRIS)).join('')+r(50,105,240,14,'#F2A230',S+' rx="6"')+trait('M50 104V58',VERT,2.5)+p('M50 58H72L66 65L72 72H50Z',VERT)+T(78,70,'since 2022',14,VERT,'start')+repere(290,112,'now',30)
      +trait('M50 146V154H290V146',BLEU,2.5)+T(170,172,'for four years',14,BLEU)+T(170,188,'la durée',11.5,GRIS)+T(78,86,'le point de départ',11.5,GRIS,'start'),'De 2022 à 2026 : since 2022 donne le point de départ, for four years donne la durée');})();
  const cle=(x,y,k=1,c='#C9952B')=>grand(x,y,k,rond(-10,0,7,'none',`stroke="${c}" stroke-width="4"`)+trait('M-3 0H16M10 0V6M15 0V6',c,4));
  const cles=(()=>{return svg(232,fond(232)+carte(4,4,332,110)+T(170,25,`I ${h('have lost')} my keys.`,15)+axe(78)+rond(90,78,13,'#fff',`stroke="${ROUGE}" stroke-width="2" stroke-dasharray="3 3"`)+T(90,83,'?',14,ROUGE)+fleche(104,68,268,64,ROUGE,-10,2.5)+repere(286,78)+T(90,106,'quand ? peu importe',11.5,GRIS)+T(250,106,'résultat : toujours pas de clés',11.5,ROUGE)
      +carte(4,118,332,110)+T(170,139,`I ${h('lost')} my keys yesterday.`,15)+axe(192)+r(60,182,76,20,BLEU,'rx="6"')+T(98,196,'yesterday',12,'#fff')+cle(98,168,.9)+trait('M200 180L194 192L204 192L198 204',GRIS,2.5)+repere(286,192,'now',20,GRIS)+T(98,220,'moment précis',11.5,BLEU)+T(246,220,'passé terminé, coupé',11.5,GRIS),'Have lost : pas de date, un résultat maintenant. Lost yesterday : une date, un passé terminé');})();

  // ── Futur ──
  const nuage=(x,y)=>p(`M${x-20} ${y}a10 10 0 0 1 2 -19a14 14 0 0 1 27 -2a11 11 0 0 1 9 21Z`,'#4A4F5E',S);
  const quatreFuturs=(()=>{const L=[['will',`I${h('’ll')} close the window.`,'décidé à l’instant',y=>r(18,y+10,38,44,'#CFE6F4',S)+trait(`M37 ${y+10}v44M18 ${y+32}h38`,'#fff',3)+r(18,y+10,38,44,'none',S)+p(`M56 ${y+10}L72 ${y+18}V${y+62}L56 ${y+54}Z`,'#E4F1F8',S)],
      ['be going to',`It${h('’s going to')} rain.`,'on voit l’indice : les nuages',y=>nuage(46,y+42)],
      ['be + -ing',`We${h('’re')} fly${h('ing')} to Dublin next Monday.`,'programmé : c’est dans l’agenda',y=>r(20,y+10,52,46,'#fff',S)+r(20,y+10,52,15,ROUGE,S)+T(46,y+22,'Monday',10.5,'#fff')+emoji(46,y+49,'✈️',19)],
      ['présent simple',`The train ${h('leaves')} at 7.15.`,'horaire officiel',y=>r(16,y+16,60,34,'#2B2B3A','rx="4"')+T(46,y+39,'7.15',18,'#FFD84A')]];
    return svg(304,fond(304)+L.map(([a,b,c,d],i)=>{const y=4+i*75;return carte(4,y,332,71)+d(y)+T(92,y+20,a,12.5,BLEU,'start')+T(92,y+41,b,13,NOIR,'start')+T(92,y+60,c,11.5,GRIS,'start');}).join(''),'Quatre situations : fenêtre, nuages noirs, agenda, panneau d’horaires');})();
  const whenPresent=(()=>{const f=(y,l)=>{const X=[64,174,272],W=[112,56,108];return l.map(([a,c,e],i)=>r(X[i]-W[i]/2,y,W[i],30,C[c][0],`rx="5" stroke="${C[c][1]}" stroke-width="1.5"`)+T(X[i],y+20,a,13.5)+(e?T(X[i],y+45,e,11.5,C[c][1]):'')).join('');};
    return svg(182,fond(182)+T(8,20,'français',11.5,GRIS,'start')+f(28,[['Je t’appellerai','jaune','futur'],['quand','rien'],['j’arriverai.','jaune','futur']])+T(8,112,'anglais',11.5,GRIS,'start')+f(122,[['I’ll call you','jaune','will'],['when','rien'],['I arrive.','verbe','présent']])+fleche(64,80,64,119,C.jaune[1])+fleche(272,80,272,119),'Je t’appellerai quand j’arriverai : deux futurs. I’ll call you when I arrive : will, puis présent');})();

  // ── Modaux ──
  const obligation=(()=>{const L=[['must / have to','Pupils have to wear a uniform.','obligation : une seule voie',y=>rond(40,y+37,25,BLEU)+fleche(40,y+54,40,y+18,'#fff',0,5)],
      ['mustn’t','You mustn’t cheat.','interdiction : voie fermée',y=>rond(40,y+37,25,ROUGE)+r(23,y+32,34,10,'#fff','rx="2"')],
      ['don’t have to','You don’t have to come.','pas obligé : tu choisis',y=>trait(`M40 ${y+64}V${y+46}`,VERT,5)+fleche(40,y+48,20,y+16,VERT,0,4)+fleche(40,y+48,60,y+16,VERT,0,4)]];
    return svg(238,fond(238)+L.map(([a,b,c,d],i)=>{const y=4+i*78;return carte(4,y,332,74)+d(y)+T(82,y+24,a,16,[BLEU,ROUGE,VERT][i],'start')+T(82,y+44,b,13,NOIR,'start')+T(82,y+63,c,11.5,GRIS,'start');}).join(''),'Flèche obligatoire : must et have to. Flèche barrée : mustn’t. Deux chemins possibles : don’t have to');})();
  const probabilite=(()=>{const L=[['must',95,'He must be asleep.','quasi certain'],['may',50,'It may rain this afternoon.','possible'],['might / could',30,'She might come, I’m not sure.','moins sûr'],['can’t',0,'That can’t be true!','impossible']];
    return svg(246,fond(246)+T(118,17,'0 %',11,GRIS)+T(218,17,'50 %',11,GRIS)+T(312,17,'100 %',11,GRIS)+trait('M118 22V238M218 22V238M318 22V238','#B9B3CC',1,'stroke-dasharray="3 4"')+L.map(([a,n,b,c],i)=>{const y=28+i*54;return T(8,y+15,a,14.5,ROUGE,'start')+r(118,y+2,200,18,'#fff','rx="5" stroke="#8A84A3" stroke-width="1.5"')+(n?r(118,y+2,n*2,18,BLEU,'rx="5"'):'')+`<rect x="116" y="${y+25}" width="206" height="17" fill="#F6F4FC"/>`+T(118,y+38,b,12.5,NOIR,'start')+T(8,y+38,c,11.5,GRIS,'start');}).join(''),'Quatre jauges : must presque pleine, may à moitié, might et could moins, can’t vide');})();

  // ── Comparatifs ──
  const sommets=(()=>{const m=(x,H,l,c)=>p(`M${x-l} 134L${x} ${134-H}L${x+l} 134Z`,c,S)+p(`M${x-l*.24} ${134-H*.76}L${x} ${134-H}L${x+l*.24} ${134-H*.76}L${x+l*.08} ${134-H*.82}L${x-l*.08} ${134-H*.72}Z`,'#fff',S);
    const X=[58,168,280];return svg(244,r(0,0,340,136,'#DCEBF4')+r(0,134,340,110,'#F6F4FC')+m(58,46,44,'#A9A294')+m(168,76,50,'#8C8577')+m(280,114,54,'#6E675C')+trait('M8 134H332','#4A4036',2)+['','+','max'].map((s,i)=>s?T(X[i],[0,50,13][i],s,i===1?16:11.5,ROUGE):'').join('')
      +T(8,154,'adjectif court',11,GRIS,'start')+T(X[0],174,'high',14)+T(X[1],174,`high${h('er than')}`,14)+T(X[2],174,`${h('the')} high${h('est')}`,14)+trait('M8 186H332','#D5D0E4',1.5)+T(8,204,'adjectif long',11,GRIS,'start')+T(X[0],224,'beautiful',12)+T(X[1],224,`${h('more')} beautiful ${h('than')}`,11.5)+T(X[2],224,`${h('the most')} beautiful`,11.5),'Trois montagnes : high, higher than, the highest');})();
  const prix=(()=>{const pile=(x,n,c)=>[...Array(n)].map((_,i)=>oval(x,52-i*8,17,6,c,S)).join('');
    const L=[[6,3,'>',`${h('more')} expensive ${h('than')}`,''],[4,4,'=',`${h('as')} expensive ${h('as')}`,''],[3,6,'<',`${h('less')} expensive ${h('than')}`,`${h('not as')} expensive ${h('as')}`]];
    return svg(246,fond(246)+L.map(([a,b,s,t1,t2],i)=>{const y=4+i*80;return carte(4,y,332,76)+`<g transform="translate(0 ${y})">${pile(34,a,'#F2C230')+pile(104,b,'#F2C230')}</g>`+T(69,y+51,s,20,ROUGE)+T(34,y+72,'A',11.5)+T(104,y+72,'B',11.5)+T(234,y+(t2?24:43),'A is '+t1+' B.',12.5)+(t2?T(234,y+42,'ou',11,GRIS)+T(234,y+60,'A is '+t2+' B.',12.5):'');}).join(''),'Piles de pièces : six contre trois, quatre contre quatre, trois contre six');})();

  // ── Passif ──
  const passif=(()=>{const a=ligne(30,[['Someone','nom','sujet'],['stole','verbe','prétérit'],['my bike.','adj','COD']],{fs:15,ht:30,gap:14}),b=ligne(132,[['My bike','adj','sujet'],[`was stolen`,'verbe','be + participe'],['by someone.','nom','agent']],{fs:15,ht:30,gap:10});
    return svg(186,fond(186)+T(8,20,'voix active',12,GRIS,'start')+T(8,112,'voix passive',12,GRIS,'start')+a.s+b.s+fleche(a.b[0].x,77,b.b[2].x,128,BLEU)+fleche(a.b[2].x,77,b.b[0].x,128,VERT)+fleche(a.b[1].x,77,b.b[1].x,128),'Le complément my bike devient sujet, le verbe devient was stolen, l’ancien sujet passe après by');})();
  const beTemps=(()=>{const L=[['présent','is'],['prétérit','was'],['present perfect','has been'],['be + -ing','is being'],['futur','will be'],['modal','must be']];
    return svg(232,fond(232)+r(248,28,86,200,C.adj[0],'rx="8"')+T(146,18,'sujet',11.5,GRIS)+T(207,18,'be change',11.5,ROUGE)+T(291,18,'participe fixe',11.5,VERT)+L.map(([a,b],i)=>{const y=33+i*32;return T(8,y+18,a,12,GRIS,'start')+T(146,y+18,'Plastic',13)+r(174,y,68,26,C.verbe[0],`rx="5" stroke="${ROUGE}" stroke-width="1.5"`)+T(208,y+18,b,13,ROUGE)+r(254,y,74,26,'#fff',`rx="5" stroke="${VERT}" stroke-width="1.5"`)+T(291,y+18,'recycled.',13);}).join(''),'Six temps : is, was, has been, is being, will be, must be, toujours suivis de recycled');})();

  // ── If ──
  const types=(()=>{const L=[['0','If you heat ice, it melts.','présent','présent','toujours vrai',y=>r(24,y+22,26,24,'#CFE6F4',S+' rx="3"')+trait(`M29 ${y+40}L40 ${y+27}`,'#fff',3)+p(`M18 ${y+52}Q36 ${y+45} 58 ${y+52}Q60 ${y+58} 38 ${y+58}Q16 ${y+58} 18 ${y+52}Z`,'#8FC0E0',S)],['1','If you work hard, you will pass.','présent','will + base','possible, réaliste',y=>livre(38,y+40,'#2F7D3A')],['2','If I had money, I would travel.','prétérit','would + base','imaginaire',y=>p(`M20 ${y+46}a11 11 0 0 1 3 -21a15 15 0 0 1 28 1a10 10 0 0 1 3 20Z`,'#fff',`stroke="${C.mauve[1]}" stroke-width="2" stroke-dasharray="4 3"`)+rond(28,y+54,3.5,'#fff',`stroke="${C.mauve[1]}" stroke-width="1.5"`)+rond(21,y+62,2.2,'#fff',`stroke="${C.mauve[1]}" stroke-width="1.5"`)+emoji(38,y+43,'🌍',16)]];
    return svg(262,fond(262)+L.map(([n,s,a,b,e,d],i)=>{const y=4+i*86,k=[VERT,C.jaune[1],C.mauve[1]][i];return carte(4,y,332,82,'#fff',k)+d(y)+T(38,y+76,'type '+n,11.5,k)+T(74,y+20,s,13.5,NOIR,'start')+r(74,y+29,92,24,C.nom[0],`rx="5" stroke="${BLEU}" stroke-width="1.5"`)+T(120,y+45,'if + '+a,12)+fleche(170,y+41,194,y+41,GRIS,0,2)+r(198,y+29,100,24,C.jaune[0],`rx="5" stroke="${C.jaune[1]}" stroke-width="1.5"`)+T(248,y+45,b,12)+T(74,y+72,e,12,k,'start');}).join(''),'Type 0 : la glace fond. Type 1 : réussir en travaillant. Type 2 : rêve de voyage');})();
  const siJavais=(()=>{const f=(y,l)=>{const X=[88,252];return l.map(([a,c,e],i)=>r(X[i]-78,y,156,30,C[c][0],`rx="5" stroke="${C[c][1]}" stroke-width="1.5"`)+T(X[i],y+20,a,14)+T(X[i],y+45,e,11.5,C[c][1])).join('');};
    return svg(206,fond(206)+f(10,[['Si j’avais de l’argent,','nom','imparfait'],['je voyagerais.','jaune','conditionnel']])+f(104,[['If I had money,','nom','prétérit'],['I would travel.','jaune','would + base verbale']])+fleche(88,62,88,101,BLEU)+fleche(252,62,252,101,C.jaune[1])+trait('M8 164H332','#D5D0E4',1.5)+non(38,185)+T(54,190,'If I would have money…',13.5,NOIR,'start')+T(214,190,'pas de would après if',11,ROUGE,'start'),'Si plus imparfait devient if plus prétérit ; le conditionnel devient would');})();

  // ── Discours indirect ──
  const recul=(()=>{const X=[60,170,280],b=(i,y,s,c)=>r(X[i]-52,y,104,28,C[c][0],`rx="5" stroke="${C[c][1]}" stroke-width="1.5"`)+T(X[i],y+19,s,12);
    return svg(262,fond(262)+['past perfect','prétérit','présent'].map((s,i)=>T(X[i],20,s,12.5,GRIS)).join('')+axe(32)+X.map(x=>rond(x,32,4,GRIS)).join('')+trait('M115 42V136M225 42V136','#D5D0E4',1.5,'stroke-dasharray="4 4"')
      +b(2,48,'“I am happy.”','rien')+b(1,48,'She was happy.','verbe')+arc(276,180,46-4,7)+b(1,100,'“I saw it.”','rien')+b(0,100,'He had seen it.','verbe')+arc(166,70,97,8)
      +T(170,160,'Les modaux reculent aussi',12,GRIS)+[['will','would'],['can','could'],['must','had to']].map(([a,c],i)=>{const x=6+i*112;return carte(x,170,104,86)+T(x+52,192,`“${a}”`,15)+fleche(x+52,200,x+52,222)+T(x+52,244,c,16,ROUGE);}).join(''),'Le présent recule au prétérit, le prétérit recule au past perfect ; will devient would, can could, must had to');})();
  const reperes=(()=>{const X=[58,170,282],b=(x,y,s,f,k,u)=>r(x-52,y,104,44,f,`rx="6" stroke="${k}" stroke-width="1.5"`)+r(x-52,y,104,9,k,'rx="4"')+T(x,y+(u?24:31),s,13.5)+(u?T(x,y+38,u,11):'');
    return svg(214,fond(214)+T(8,16,'paroles exactes',11.5,GRIS,'start')+b(X[0],24,'yesterday','#fff',BLEU)+b(X[1],24,'today','#fff',BLEU)+b(X[2],24,'tomorrow','#fff',BLEU)+X.map(x=>fleche(x,71,x,104)).join('')+T(74,92,'rapportées',11.5,GRIS,'start')+b(X[0],108,'the day before','#FFF6DC',C.jaune[1])+b(X[1],108,'that day','#FFF6DC',C.jaune[1])+b(X[2],108,'the next day','#FFF6DC',C.jaune[1])
      +[['now','then'],['here','there'],['this','that']].map(([a,c],i)=>{const x=6+i*112;return carte(x,168,104,36)+T(x+26,191,a,13)+fleche(x+42,186,x+58,186,ROUGE,0,2)+T(x+80,191,c,13,ROUGE);}).join(''),'yesterday devient the day before, today that day, tomorrow the next day');})();

  // ── Questions ──
  const inconnu=(x,y)=>p(`M${x-11} ${y}L${x-6} ${y-26}Q${x} ${y-31} ${x+6} ${y-26}L${x+11} ${y}Z`,'#DAD6E6',S)+rond(x,y-36,8,'#DAD6E6','stroke="#4A4036" stroke-width="1.5"')+T(x,y-8,'?',15,ROUGE);
  const tel=(x,y)=>r(x-6,y-10,12,20,'#33313D','rx="2"')+r(x-4,y-7,8,12,'#BFE0F4');
  const whoCalled=(()=>{const f=(y,l,fr,sens,e)=>{const a=ligne(y+76,l,{fs:15,ht:28});return carte(4,y,332,126)+inconnu(90,y+56)+perso(250,y+56,'#3F6FA8')+T(56,y+36,'who',12.5,ROUGE)+T(284,y+36,'you',12.5,BLEU)+(sens?fleche(110,y+34,230,y+34,ROUGE,0,3):fleche(230,y+34,110,y+34,BLEU,0,3))+tel(170,y+20)+T(170,y+56,e,11.5,GRIS)+T(170,y+70,fr,11.5)+a.s;};
    return svg(264,fond(264)+f(4,[['Who','verbe','sujet'],['called'],['you?','nom']],'Qui t’a appelé ?',1,'who agit : sujet')+f(134,[['Who','verbe'],['did','jaune','auxiliaire'],['you','nom','sujet'],['call?']],'Qui as-tu appelé ?',0,'you agit : sujet'),'Who called you : la flèche part de who. Who did you call : la flèche part de you');})();
  const tags=(()=>{const f=(y,l,i1,i2,s1,s2)=>{const a=ligne(y+30,l,{fs:13.5,ht:28,gap:5,pad:6});return carte(4,y,332,70)+a.s+arc(a.b[i1].x+12,a.b[i2].x-12,y+18,6)+signe(a.b[i1].x,y+17,s1)+signe(a.b[i2].x,y+17,s2);};
    return svg(226,fond(226)+f(4,[['You','nom'],['’re','verbe'],['French,'],['aren’t','verbe'],['you?','nom']],1,3,'+','-')+f(78,[['She','nom'],['can’t','verbe'],['swim,'],['can','verbe'],['she?','nom']],1,3,'-','+')+f(152,[['Tom','nom'],['likes','verbe'],['rugby,'],['doesn’t','verbe'],['he?','nom']],1,3,'+','-'),'Phrase positive, tag négatif ; phrase négative, tag positif');})();

  // ── Voyager ──
  const chemin=svg(226,r(0,0,340,226,'#DDE8CF')+r(206,0,44,226,'#BFBBC8')+r(0,78,250,44,'#BFBBC8')+trait('M228 6V74M228 126V222M10 100H200','#fff',2,'stroke-dasharray="8 7"')
    +[[264,20],[300,20],[264,140],[300,140],[264,188],[300,188],[40,160],[90,160],[140,160]].map(([x,y])=>maison(x,y,24,16)).join('')+[[168,200],[20,206],[116,206],[318,86],[274,92]].map(([x,y])=>arbre(x,y)).join('')
    +r(50,22,92,44,'#EBD9B4',S)+r(50,14,92,10,'#9A5A48',S)+r(86,42,20,24,'#6B4A2B',S)+T(96,37,'Station',12.5)+[60,118].map(x=>r(x,46,14,12,'#8FC0E0',S)).join('')
    +rond(228,212,7,BLEU,'stroke="#fff" stroke-width="2"')+trait('M228 204V100H124',ROUGE,4)+fleche(128,100,98,100,ROUGE,0,4)+fleche(97,92,97,72,ROUGE,0,3)+num(1,228,160)+num(2,228,100)+num(3,118,82),'Plan : on monte tout droit, on tourne à gauche, la gare est du côté droit de la rue');
  const migrations=zone([-100,64,14,20],{'#F0C987':['United States of America'],'#BFD98F':['Ireland'],'#CDB6E3':['United Kingdom']},pos=>{const a=pos(-4.1,50.4),b=pos(-70.6,41.9),c=pos(-8.5,52),d=pos(-74,40.7);
    return fleche(c[0]-2,c[1]-3,b[0]+3,b[1]-5,VERT,16,3)+fleche(a[0],a[1],b[0]+6,b[1]+3,'#6B3FA0',-18,3)+rond(d[0],d[1],4.5,ROUGE,'stroke="#fff" stroke-width="1.2"')+num(1,196,80)+num(2,186,39)+num(3,d[0]-2,d[1]+17)+T(38,76,'USA',14);},'Carte de l’Atlantique : deux flèches vont des îles Britanniques vers l’Amérique');

  // ── École ──
  const ages=(()=>{const X=a=>18+(a-5)*23.2,b=(a,c,y,s,f,k,o='')=>r(X(a),y,X(c)-X(a),34,f,`stroke="${k}" stroke-width="1.5" ${o}`)+T((X(a)+X(c))/2,y+22,s,12);
    return svg(220,fond(220)+[5,11,14,16,18].map(a=>trait(`M${X(a)} 26V206`,'#C9C3DA',1.2,'stroke-dasharray="3 4"')+T(X(a),18,a+(a===18?' ans':''),12)).join('')
      +T(18,44,'Angleterre',12.5,BLEU,'start')+b(5,11,52,'primary school','#CFE0F7',BLEU)+b(11,16,52,'secondary school','#FFE7A3',C.jaune[1])+b(16,18,52,'','#FFF6DC',C.jaune[1],'stroke-dasharray="4 3"')+fleche(X(16),104,X(16),89)+T(X(16)-8,117,'GCSEs',12,ROUGE)+fleche(X(18),104,X(18),89)+T(337,117,'A-levels',12,ROUGE,'end')
      +T(18,142,'États-Unis',12.5,BLEU,'start')+b(5,14,150,'','#CFE0F7',BLEU)+T(X(7.4),172,'elementary school',12)+T(X(12.2),172,'middle school',11.5)+trait(`M${X(10.25)} 150V184`,BLEU,1.5,'stroke-dasharray="4 3"')+b(14,18,150,'high school','#CDEBC9',VERT)+fleche(X(18),200,X(18),187)+T(X(18)+4,212,'diploma, prom',12,ROUGE,'end'),'Frise des âges de 5 à 18 ans : primary puis secondary school ; elementary, middle puis high school');})();
  const examen=(()=>{const feuille=(x,y)=>r(x-18,y-22,36,44,'#fff',S)+trait(`M${x-11} ${y-12}h22M${x-11} ${y-4}h22M${x-11} ${y+4}h22M${x-11} ${y+12}h12`,'#8A84A3',2);
    return svg(190,fond(190)+feuille(44,70)+T(44,112,'to take',14,BLEU)+T(44,128,'to sit',14,BLEU)+T(44,145,'passer',11.5,GRIS)+fleche(72,62,148,40,VERT,0,3)+fleche(72,80,148,108,ROUGE,0,3)+carte(154,12,178,56,'#EAF6E8',VERT)+ok(174,40)+T(190,36,'to pass',15,VERT,'start')+T(190,54,'réussir',12,GRIS,'start')+carte(154,82,178,56,'#FDECE9',ROUGE)+non(174,110)+T(190,106,'to fail',15,ROUGE,'start')+T(190,124,'échouer',12,GRIS,'start')+T(170,174,`passer un examen ${h('≠')} to pass an exam`,13),'On passe l’examen, to take ; ensuite on réussit, to pass, ou on échoue, to fail');})();

  // ── Environnement ──
  const problemes=svg(216,r(0,0,340,150,'#DCEBF4')+r(0,126,226,90,'#C9B97E')
    +r(226,138,114,78,'#5A9BC8')+trait('M226 146q9 -7 18 0t18 0t18 0t18 0t18 0t18 0t18 0','#fff',2)+p('M250 138L262 104L280 112L290 92L312 108L322 138Z','#fff',S)+p('M250 138L262 104L270 138Z','#DCEBF4')+[[268,120],[300,122]].map(([x,y])=>p(`M${x} ${y}q-5 8 0 11q5 -3 0 -11Z`,'#5A9BC8')).join('')
    +r(14,96,58,34,'#9A96A6',S)+r(20,62,11,34,'#7D7988',S)+r(42,56,11,40,'#7D7988',S)+[[30,48,10],[44,40,13],[62,32,15],[82,26,13]].map(([x,y,q])=>oval(x,y,q*1.3,q,'#6E6B78')).join('')
    +[[110,134],[134,140],[158,134]].map(([x,y])=>r(x-5,y-12,10,12,'#8A5E3A',S)+oval(x,y-12,5,2,'#E0B98A',S)).join('')+arbre(190,120)+arbre(206,128)
    +`<g>${r(20,178,12,22,'#8FC0E0',S+' rx="3"')}${r(23,172,6,6,ROUGE,S)}${r(42,186,16,13,'#C8402E',S)}${p('M68 200L72 178H84L88 200Z','#E8E4DA',S)}</g>`
    +trait('M120 186l16 6l10 -8l18 8l14 -9M136 192l-4 14M164 192l4 13M146 184l2 -12','#6E5A2C',2.2)
    +fleche(330,206,330,150,BLEU,0,3.2)
    +num(1,100,54)+num(2,134,112)+num(3,188,196)+num(4,54,164)+num(5,290,76)+num(6,312,180),'Paysage : usine et fumée, souches, sol craquelé, déchets, glace qui fond, mer qui monte');
  const pr=(x,y,n)=>rond(x,y,8,'#fff',`stroke="${ROUGE}" stroke-width="1.6"`)+T(x,y+4,n,11,ROUGE);
  const mondeEco=ILLU.monde({'#CFE3B4':['United States of America','Sweden','France','Australia']},(()=>{const P=(a,b)=>xy(a,b),l=(a,b,x,y,n)=>{const q=P(a,b);return trait(`M${q[0]} ${q[1]}L${x} ${y}`,ROUGE,1.2)+rond(q[0],q[1],2.4,ROUGE)+pr(x,y,n);},f=(a,b)=>{const [x,y]=P(a,b);return p(`M${x} ${y+4}q-7 -3 -3 -9q1 2 2 2q0 -5 3 -8q0 5 3 7q3 5 -5 8Z`,'#E0701E','stroke="#8A3A10" stroke-width=".8"');},g=P(-145,34);
    return l(-110.5,44.6,92,26,1)+l(18,59.3,190,10,2)+oval(g[0],g[1],13,6,'#8A84A3','stroke="#4A4658" stroke-width="1" stroke-dasharray="2 2"')+pr(g[0]-3,g[1]+17,3)+l(2.3,48.9,150,44,4)+f(-120,37)+f(147,-35)+pr(60,72,5)+trait('M60 64V58',ROUGE,1.2)+pr(330,128,5)+trait('M322 128H315',ROUGE,1.2);})(),'Carte du monde : Yellowstone, Suède, zone de déchets du Pacifique, Paris, feux en Californie et en Australie');

  // ── Monde anglophone ──
  const pt=(q,s,dx,dy,a='start')=>rond(q[0],q[1],3.5,ROUGE,'stroke="#fff" stroke-width="1.2"')+T(q[0]+dx,q[1]+dy,s,12,NOIR,a,'stroke="#fff" stroke-width="3" paint-order="stroke"');
  const uk=zone([-11,59.2,3,49.6],{'#F0C987':['United Kingdom'],'#BFD98F':['Ireland']},pos=>{
    const l=a=>trait('M'+a.map(([x,y])=>pos(x,y).join(' ')).join('L'),'#7A4A10',2,'stroke-dasharray="4 3"'),n=(k,a,b)=>num(k,...pos(a,b));
    return l([[-3.6,54.95],[-2.5,55.25],[-2,55.75]])+l([[-3.05,53.25],[-2.95,52.8],[-3.1,52.2],[-2.7,51.65]])+n(1,-1.3,52.9)+n(2,-4.3,57.1)+n(3,-3.8,52.45)+n(4,-7,54.75)+n(5,-8.2,52.9)
      +pt(pos(-.13,51.5),'London',-7,4,'end')+pt(pos(-3.2,55.9),'Edinburgh',-4,-7,'end')+pt(pos(-3.2,51.5),'Cardiff',-6,14,'end')+pt(pos(-5.93,54.6),'Belfast',9,2)+pt(pos(-6.26,53.35),'Dublin',8,4);},'Carte du Royaume-Uni et de la République d’Irlande, avec cinq capitales')
    +svg(112,fond(112)+r(4,6,234,100,'#F0C987','rx="10" stroke="#7A4A10" stroke-width="2"')+T(121,24,'the United Kingdom',13)+r(12,34,136,64,'#FBE6C2','rx="8" stroke="#7A4A10" stroke-width="1.5"')+T(80,51,'Great Britain',12.5)+num(1,40,78)+num(2,80,78)+num(3,120,78)+T(194,56,'Northern',11.5)+T(194,70,'Ireland',11.5)+num(4,194,87)+r(246,6,90,100,'#BFD98F','rx="10" stroke="#4F7A2A" stroke-width="2"')+T(291,36,'Republic',12)+T(291,51,'of Ireland',12)+num(5,291,78),'Le Royaume-Uni contient la Grande-Bretagne et l’Irlande du Nord ; la République d’Irlande est à part').replace('<svg ','<svg style="margin-top:6px" ');
  const mondeAnglo=(()=>{const A=[[-100,40],[-105,61],[134,-25],[172,-42,311,149],[24,-29,168,126],[79,22]];
    return monde({'#F0A24A':['Canada','United States of America','India','South Africa','Australia','New Zealand'],'#BFD98F':['United Kingdom','Ireland']},A.map(([a,b,x,y],i)=>{const q=xy(a,b);return (x?trait(`M${q[0]} ${q[1]}L${x} ${y}`,ROUGE,1.2):'')+pr(x||q[0],y||q[1],i+1);}).join(''),'Carte du monde : six pays anglophones numérotés');})();

  return {
    'present':[
      {id:'anglais-3e-un-s',titre:'Le -s passe sur does',avant:'1. Le présent simple',svg:unSeulS,note:'Quand does arrive, il prend le -s et le verbe revient à la base verbale.'},
      {id:'anglais-3e-presents',titre:'Habitude ou action en cours ?',avant:'3. Comment choisir ?',svg:presents,note:'usually, every day, always : présent simple. now, at the moment, look! : be + -ing.'}],
    'preterit':[
      {id:'anglais-3e-interrompu',titre:'Une action longue, coupée par une action courte',avant:'2. Le prétérit en be + -ing',svg:interrompu,note:'Je rentrais à pied quand il a commencé à pleuvoir.'},
      {id:'anglais-3e-used-to',titre:'used to : avant, mais plus maintenant',avant:'3. Parler d\'une habitude passée',svg:usedTo,note:'J’habitais à Lyon (avant, plus maintenant).'}],
    'presperf':[
      {id:'anglais-3e-for-since',titre:'for mesure la durée, since donne le départ',avant:'3. Situation qui dure',svg:forSince,note:'Exemple en 2026. L’action dure encore : present perfect en anglais, présent en français (elle étudie l’anglais depuis…).'},
      {id:'anglais-3e-cles',titre:'Lien avec maintenant, ou passé terminé ?',avant:'4. Present perfect ou prétérit ?',svg:cles,note:'Un repère daté (yesterday, ago, last week, in 2015) impose le prétérit.'}],
    'futur':[
      {id:'anglais-3e-quatre-futurs',titre:'Quatre façons de parler du futur',avant:'4. Tableau récapitulatif',svg:quatreFuturs,note:'will sert aussi pour une prédiction ou une promesse.'},
      {id:'anglais-3e-when',titre:'Après when : présent, pas will',avant:'5. Après when, as soon as, if',svg:whenPresent,note:'Même règle après as soon as, before, after, until et if.'}],
    'modaux':[
      {id:'anglais-3e-obligation',titre:'mustn’t n’est pas don’t have to',avant:'4. Obligation et absence d\'obligation',svg:obligation,note:'must : obligation ressentie par celui qui parle. have to : obligation extérieure, comme un règlement.'},
      {id:'anglais-3e-probabilite',titre:'Du certain à l’impossible',avant:'6. Probabilité',svg:probabilite,note:'Il doit dormir. Il se peut qu’il pleuve. Elle viendra peut-être. Ce n’est pas possible ! Les jauges donnent un ordre de grandeur.'}],
    'comparatifs':[
      {id:'anglais-3e-sommets',titre:'-er, -est ou more, the most',avant:'1. Adjectifs courts',svg:sommets,note:'Un seul procédé à la fois : higher ou more beautiful, jamais « more higher ».'},
      {id:'anglais-3e-prix',titre:'Plus cher, aussi cher, moins cher',avant:'4. Égalité et infériorité',svg:prix,note:'La pile de pièces montre le prix de A et de B.'}],
    'passif':[
      {id:'anglais-3e-be-temps',titre:'Seul be change de temps',avant:'2. Le passif à tous les temps',svg:beTemps,note:'Le temps de la phrase est porté par be. Le participe ne bouge jamais.'},
      {id:'anglais-3e-passif',titre:'De l’actif au passif : on croise',avant:'3. Transformer une phrase active',svg:passif,note:'On m’a volé mon vélo. Ici, « by someone » n’apporte rien : on le supprime. My bike was stolen.'}],
    'ifclauses':[
      {id:'anglais-3e-si-javais',titre:'« si j’avais » devient if I had',avant:'4. Type 2',svg:siJavais},
      {id:'anglais-3e-types-if',titre:'Du toujours vrai à l’imaginaire',avant:'5. Tableau récapitulatif',svg:types}],
    'discours':[
      {id:'anglais-3e-recul',titre:'said : on recule d’un temps',avant:'2. La concordance des temps',svg:recul,note:'“I’ve seen it” donne aussi he had seen it. Avec He says… au présent, rien ne change.'},
      {id:'anglais-3e-reperes',titre:'Les jours changent de nom',avant:'3. Les repères de temps et de lieu',svg:reperes,note:'“I’ll come back tomorrow.” devient She said she would come back the next day.'}],
    'relatifs-questions':[
      {id:'anglais-3e-who',titre:'Qui appelle qui ?',avant:'2. Poser des questions',svg:whoCalled,note:'who sujet : pas de did. who complément : on ajoute did, et le verbe reste à la base verbale.'},
      {id:'anglais-3e-tags',titre:'Le tag inverse le signe',avant:'3. Les question tags',svg:tags,note:'likes n’a pas d’auxiliaire : on prend does. Le sujet devient un pronom : Tom, he.'}],
    'voyager':[
      {id:'anglais-3e-chemin',titre:'How can I get to the station?',avant:'2. Phrases utiles en situation',svg:chemin,legende:['Go straight on. (tout droit)','Turn left. (à gauche)','It’s on your right. (sur votre droite)'],note:'Le départ est le point bleu.'},
      {id:'anglais-3e-migrations',titre:'Vers l’Amérique',avant:'4. Migrations et échanges',svg:migrations,legende:['1620 : les Pilgrim Fathers, sur le Mayflower','1845-1852 : la Grande Famine pousse environ un million d’Irlandais à émigrer','Ellis Island (New York) : environ 12 millions d’immigrants entre 1892 et 1954'],note:'Trajets simplifiés.'}],
    'ecole-travail':[
      {id:'anglais-3e-examen',titre:'to pass : le faux ami',avant:'1. L\'école : vocabulaire',svg:examen},
      {id:'anglais-3e-ages',titre:'Deux systèmes scolaires, de 5 à 18 ans',avant:'2. Le système scolaire',svg:ages,note:'En pointillé : la secondary school s’arrête à 16 ou à 18 ans ; la limite entre elementary et middle school est indicative.'}],
    'environnement':[
      {id:'anglais-3e-problemes',titre:'What’s wrong in this picture?',avant:'1. Vocabulaire des problèmes',svg:problemes,legende:['greenhouse gases : gaz à effet de serre','deforestation : on a coupé des arbres','drought : sécheresse','litter : détritus','the ice caps are melting : la glace fond','sea levels are rising : la mer monte']},
      {id:'anglais-3e-monde-eco',titre:'L’environnement sur la carte',avant:'5. Repères culturels',svg:mondeEco,legende:['Yellowstone : premier parc national du monde, 1872','Suède : Greta Thunberg, grève de l’école, 2018','the Great Pacific Garbage Patch','Paris : accord sur le climat, 2015','wildfires : feux en Californie et en Australie'],note:'La position et la taille de la zone de déchets sont approximatives.'}],
    'monde-anglophone':[
      {id:'anglais-3e-royaume-uni',titre:'Great Britain n’est pas the United Kingdom',avant:'1. Le Royaume-Uni',svg:uk,legende:['England','Scotland','Wales','Northern Ireland','the Republic of Ireland : un autre pays, membre de l’Union européenne'],note:'Frontières intérieures simplifiées.'},
      {id:'anglais-3e-monde',titre:'Le monde anglophone hors d’Europe',avant:'4. Le Canada',svg:mondeAnglo,legende:['États-Unis : Washington, D.C.','Canada : Ottawa','Australie : Canberra','Nouvelle-Zélande : Wellington','Afrique du Sud : Nelson Mandela président en 1994','Inde : indépendance en 1947'],note:'En vert : le Royaume-Uni et l’Irlande.'}]
  };
})();
