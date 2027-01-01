// Illustrations du cours de 4e (anglais) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['anglais-4e']=(function(){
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
  const nuage=(x,y,k=1,c='#8792A3')=>grand(x,y,k,p('M-22 8Q-32 8 -30 -2Q-28 -10 -19 -9Q-14 -21 -1 -18Q9 -22 14 -11Q26 -12 27 -1Q27 8 18 8Z',c,S));

  // ── Prétérit ──
  const telephone=(()=>svg(198,fond(198)+axe(104)+r(40,94,126,20,'#CFE0F7',`rx="6" stroke="${BLEU}" stroke-width="1.5"`)+r(166,94,70,20,'#fff',`rx="6" stroke="${BLEU}" stroke-width="1.5" stroke-dasharray="4 3"`)+trait('M166 66V120',ROUGE,3.5)+trait('M308 88V120',NOIR,3.5)+T(308,80,'now',13)
      +T(90,64,`I ${h('was watching')} TV`,14)+T(90,82,'action en cours',11.5,BLEU)+emoji(20,112,'📺',22)+emoji(166,30,'📞',22)+T(212,48,`the phone ${h('rang')}`,14)+T(166,136,'action courte qui interrompt',11.5,ROUGE)+carte(4,148,332,44)+T(170,175,`I ${h('was watching')} TV when the phone ${h('rang')}.`,14),'Ligne du temps : une longue barre, I was watching TV, coupée par un trait, the phone rang'))();
  const did=(()=>{const a=ligne(10,[['She','nom'],[h('went'),'verbe'],['to school.']],{fs:15,ht:28,x:50}),b=ligne(80,[['She','nom'],[h('didn’t'),'jaune'],['go','verbe','base verbale'],['to school.']],{fs:15,ht:28,x:50}),c=ligne(150,[[h('Did'),'jaune'],['she','nom'],['go','verbe','base verbale'],['to school?']],{fs:15,ht:28,x:50});
    return svg(204,fond(204)+a.s+b.s+c.s+[['+',24],['−',94],['?',164]].map(([s,y])=>rond(24,y,14,'#fff',`stroke="${GRIS}" stroke-width="2"`)+T(24,y+6,s,17)).join('')+fleche(a.b[1].x,40,b.b[1].x,77)+fleche(b.b[1].x-8,110,c.b[0].x+4,147),'She went to school, She didn’t go to school, Did she go to school : la marque du passé passe du verbe à did');})();

  // ── Present perfect ──
  const film=(()=>{const f=(y,c,t,a,d)=>carte(4,y,332,104,'#fff',c)+T(14,y+22,a,14,NOIR,'start')+T(326,y+22,t,11.5,c,'end')+axe(y+70,16,326)+trait(`M288 ${y+56}V${y+84}`,NOIR,3.5)+T(288,y+98,'now',12)+d(y+70);
    return svg(218,fond(218)+f(4,BLEU,'prétérit',`I ${h('saw')} this film last Sunday.`,y=>repere(150,y,BLEU)+trait(`M150 ${y-24}V${y-6}`,BLEU,2)+T(150,y-29,'last Sunday',12,BLEU)+T(150,y+22,'moment précis et terminé',11.5,GRIS))
      +f(112,ROUGE,'present perfect',`I ${h('have seen')} this film.`,y=>r(40,y-9,248,18,C.verbe[0],`rx="6" stroke="${ROUGE}" stroke-width="1.5" stroke-dasharray="5 4"`)+T(164,y+5,'quand ? on ne le dit pas',11.5,ROUGE)+T(150,y+26,'ce qui compte : je le connais maintenant',11.5,GRIS)),'I saw this film last Sunday : un point précis dans le passé. I have seen this film : une zone sans date, reliée à maintenant');})();
  const beenGone=(()=>{const ville=(x,y,s,c)=>r(x-34,y-16,68,32,c,S+' rx="6"')+T(x,y+5,s,13),f=(y,a,b,d)=>carte(4,y,332,92)+T(170,y+21,a,14.5)+ville(52,y+50,'home','#CDEBC9')+ville(288,y+50,'Paris','#CFE0F7')+d(y+50)+T(170,y+84,b,11.5,GRIS);
    return svg(196,fond(196)+f(4,`He has ${h('gone')} to Paris.`,'il y est encore',y=>fleche(92,y,222,y,ROUGE,0,3)+rond(310,y-10,6,NOIR,'stroke="#fff" stroke-width="1.5"'))
      +f(100,`He has ${h('been')} to Paris.`,'il y est allé et il est revenu',y=>fleche(112,y-9,246,y-9,ROUGE,0,3)+fleche(246,y+9,114,y+9,BLEU,0,3)+rond(26,y-11,5.5,NOIR,'stroke="#fff" stroke-width="1.5"')),'He has gone to Paris : aller simple, il est à Paris. He has been to Paris : aller et retour, il est rentré');})();

  // ── Futur ──
  const indice=(()=>svg(182,fond(182)+carte(4,4,163,174,'#fff',C.jaune[1])+carte(173,4,163,174,'#fff',BLEU)+r(12,12,147,84,'#DCE6EE','rx="5"')+r(181,12,147,84,'#DCEBF7','rx="5"')
      +nuage(56,42,1.15,'#7C8798')+nuage(112,50,1.1,'#66717F')+grand(86,92,.95,perso(0,0,BLEU))+grand(254,92,.95,perso(0,0,BLEU))+rond(254+44,34,11,'#F2C230',S)+r(190,22,36,30,'#fff',S+' rx="3"')+r(190,22,36,8,ROUGE,S)+T(208,46,'?',14)
      +T(85,116,'j’ai un indice',11.5,C.jaune[1])+T(254,116,'je prédis sans preuve',11.5,BLEU)+T(85,140,`It’s ${h('going to')}`,15)+T(85,160,'rain.',15)+T(254,140,`It ${h('will')} rain`,15)+T(254,160,'tomorrow.',15),'À gauche des nuages noirs, un indice : It’s going to rain. À droite aucun indice : It will rain tomorrow'))();
  const projet=(()=>{const etoile=(x,y)=>grand(x,y,.7,p('M0 -18l6 12l13 2l-9.500 9l2 13l-11.500 -6l-11.500 6l2 -13l-9.500 -9l13 -2Z','#F2C230',S)),
      f=(y,a,b,d)=>carte(4,y,332,86)+T(14,y+20,a,13.5,NOIR,'start')+T(326,y+20,b,11.5,GRIS,'end')+axe(y+50,16,326)+trait(`M170 ${y+38}V${y+62}`,NOIR,3)+T(170,y+78,'now',12)+rond(280,y+50,7.5,VERT,'stroke="#fff" stroke-width="2"')+d(y+50);
    return svg(274,fond(274)+f(4,`I${h('’ll')} answer it!`,'je décide maintenant',y=>etoile(170,y))+f(94,`I’m ${h('going to')} visit them.`,'intention',y=>etoile(70,y)+T(70,y+24,'déjà décidé',11,C.jaune[1]))
      +f(184,`We’re ${h('leaving')} at 7.`,'c’est organisé',y=>etoile(70,y)+T(70,y+24,'déjà décidé',11,C.jaune[1])+r(226,y-12,34,24,'#fff',S+' rx="3"')+r(226,y-12,34,7,ROUGE,S)+T(243,y+8,'7:00',10.5)+T(262,y+26,'heure fixée',11,VERT)),'will : décision prise maintenant. going to : décision prise avant. Présent en be et ing : projet organisé avec une heure');})();

  // ── Modaux ──
  const regles=(()=>{const col=(x,c,a,b,f,d)=>carte(x,4,108,186,'#fff',c)+d(x+54)+(a.startsWith('<tspan')?T(x+54,106,'You',13)+T(x+54,121,a,14)+T(x+54,137,b,12):T(x+54,112,a,14)+T(x+54,130,b,12))+T(x+54,f[1]?158:166,f[0],11.5,c)+(f[1]?T(x+54,174,f[1],11.5,c):'');
    return svg(194,fond(194)+col(4,BLEU,`We ${h('have to')}`,'wear a uniform.',['obligatoire'],x=>rond(x,54,36,BLEU,S)+p(`M${x-17} 76V40L${x-7} 33L${x} 42L${x+7} 33L${x+17} 40V76Z`,'#fff',S)+p(`M${x-3.5} 43H${x+3.5}L${x+5} 62L${x} 69L${x-5} 62Z`,ROUGE))
      +col(116,ROUGE,`You ${h('mustn’t')}`,'smoke here.',['interdit'],x=>rond(x,54,33,'#fff',`stroke="${ROUGE}" stroke-width="7"`)+r(x-19,54,28,7,'#F4F1EA',S)+r(x+9,54,9,7,'#E5923A',S)+trait(`M${x+15} 48q-5 -5 0 -9t0 -9`,'#8A84A3',2)+trait(`M${x-22} 31L${x+22} 77`,ROUGE,6))
      +col(228,VERT,h('don’t have to'),'come.',['pas obligé :','oui ou non'],x=>r(x-16,22,32,62,'#6B4A2B',S)+p(`M${x-16} 22L${x+8} 30V90L${x-16} 84Z`,'#C9955C',S)+rond(x+3,60,2.5,'#F2C230')+trait(`M${x-40} 84H${x+40}`,GRIS,2)+ok(x-34,40)+non(x+34,40)),'Panneau bleu : we have to wear a uniform, obligatoire. Panneau rouge barré : you mustn’t smoke here, interdit. Porte ouverte : you don’t have to come, pas obligé');})();
  const proba=(()=>{const L=[['must','He must be tired.','quasi certain',92,'#2F7D3A'],['may','It may rain.','possible',50,'#D99A1C'],['might','It might rain.','possible, plus de doute',38,'#E0B85A'],['can’t','It can’t be true!','quasi impossible',6,ROUGE]];
    return svg(212,fond(212)+L.map(([m,e,f,v,c],i)=>{const y=8+i*50;return T(58,y+21,m,15,ROUGE,'end')+r(68,y+4,262,22,'#fff','rx="5" stroke="#B9B3CC" stroke-width="1.5"')+r(68,y+4,(262*v/100).toFixed(0),22,c,'rx="5"')+T(70,y+40,e,12.5,NOIR,'start')+T(330,y+40,f,11.5,GRIS,'end');}).join(''),'Jauge de certitude : must presque pleine, may à moitié, might un peu moins, can’t presque vide');})();

  // ── Comparatifs ──
  const escaliers=(()=>{const f=(y,l,c,sens)=>l.map(([a,b],i)=>{const ht=sens>0?26+i*22:70-i*22,x=10+i*108;return r(x,y+94-ht,104,ht,c[i],S)+T(x+52,y+94-ht-8,a,15)+T(x+52,y+94-7,b,11.5,NOIR);}).join('');
    return svg(226,fond(226)+f(14,[['good','bon'],[h('better'),'meilleur'],[h('the best'),'le meilleur']],['#DCEBD8','#B5D9AC','#8CC480'],1)+f(126,[['bad','mauvais'],[h('worse'),'pire'],[h('the worst'),'le pire']],['#F9DDD7','#F0B9AD','#E5917F'],-1),'Escalier qui monte : good, better, the best. Escalier qui descend : bad, worse, the worst');})();
  const difficile=(()=>{const b=(x,y,n,c)=>[0,1,2,3,4].map(i=>r(x+i*17,y,14,16,i<n?c:'#fff','rx="2" stroke="#8A84A3" stroke-width="1.2"')).join(''),f=(y,a,c,s,fr)=>carte(4,y,332,78)+T(24,y+28,'A',13,BLEU)+b(36,y+15,a,'#7FA6D6')+T(24,y+56,'B',13,C.jaune[1])+b(36,y+43,c,'#E8BE55')+T(234,y+32,s,14)+T(234,y+56,fr,11.5,GRIS);
    return svg(250,fond(250)+f(4,4,2,`${h('more')} difficult ${h('than')}`,'A est plus difficile que B')+f(86,3,3,`${h('as')} difficult ${h('as')}`,'A est aussi difficile que B')+f(168,2,4,`${h('less')} difficult ${h('than')}`,'A est moins difficile que B'),'Deux exercices A et B avec leur niveau de difficulté : 4 contre 2, more difficult than ; 3 contre 3, as difficult as ; 2 contre 4, less difficult than');})();

  // ── Questions ──
  const ordre=(()=>{const X=[[4,74,'Mot interrogatif','mauve'],[82,62,'Auxiliaire','jaune'],[148,62,'Sujet','nom'],[214,54,'Verbe','verbe'],[272,64,'Suite','rien']],L=[['Where','did','you','go','last year?'],['','Does','she','like','music?'],['How','do','you','go','to school?'],['','Can','you','swim?','']];
    return svg(212,fond(212)+X.map(([x,w,s,c],i)=>i?T(x+w/2,26,s,11.5,c==='rien'?GRIS:C[c][1]):T(x+w/2,17,'Mot',11.5,C[c][1])+T(x+w/2,31,'interrogatif',11.5,C[c][1])).join('')+L.map((l,j)=>l.map((m,i)=>{const [x,w,,c]=X[i],y=40+j*42;return m?r(x,y,w,32,C[c][0],`rx="5" stroke="${C[c][1]}" stroke-width="1.5"`)+T(x+w/2,y+21,m,i===4?12:14):i?'':r(x,y,w,32,'none','rx="5" stroke="#B9B3CC" stroke-width="1.5" stroke-dasharray="4 4"');}).join('')).join(''),'Quatre questions rangées en colonnes : mot interrogatif, auxiliaire, sujet, verbe, suite');})();
  const relatif=(()=>{const f=(y,a,b,l,e,c)=>carte(4,y,332,104)+T(14,y+22,a[0],13.5,NOIR,'start')+T(326,y+22,b,13.5,NOIR,'end')+fleche(a[1],y+29,a[2],y+50,GRIS,0,2)+fleche(a[3],y+29,a[4],y+50,GRIS,0,2)+ligne(y+54,l,{fs:13.5,ht:28,gap:4,pad:5}).s+T(170,y+97,e,11.5,c);
    return svg(218,fond(218)+f(4,['The girl is Irish.',60,60,210,128],`${h('She')} lives next door.`,[['The girl','nom'],['who','verbe'],['lives next door','jaune'],['is Irish.']],'who : une personne',ROUGE)
      +f(112,['The film was great.',60,60,250,150],`I saw ${h('it')}.`,[['The film','nom'],['which','verbe'],['I saw','jaune'],['was great.']],'which : une chose ou un animal',ROUGE),'The girl is Irish et She lives next door deviennent The girl who lives next door is Irish. The film was great et I saw it deviennent The film which I saw was great');})();

  // ── Rencontres ──
  const plan=(()=>{const bat=(x,y,w,ht,f,s)=>r(x,y,w,ht,f,S+' rx="3"')+(s?T(x+w/2,y+ht/2+4,s,12.5):'');
    return svg(250,r(0,0,340,250,'#E9E4D6')+r(206,0,36,250,'#fff')+r(0,96,340,34,'#fff')+bat(8,8,40,80,'#D5CFC0')+bat(56,30,66,58,'#CFE0F7','station')+bat(130,30,66,58,'#FFE7A3','bank')+bat(252,8,80,80,'#D5CFC0')+bat(8,140,188,100,'#D5CFC0')+bat(252,140,80,100,'#A9CF86','park')
      +rond(224,226,8,NOIR)+T(224,246,'you',11.5)+trait('M224 214V113H106',ROUGE,4,'stroke-dasharray="9 5"')+p('M108 105L92 113L108 121Z',ROUGE)+num(1,224,172)+num(2,224,113)+num(3,64,113)+num(4,126,20),'Plan : on part du bas, on va tout droit, on tourne à gauche ; la gare est à droite, à côté de la banque');})();
  const frequence=(()=>{const L=[['always','toujours',10],['usually','d’habitude',8],['often','souvent',6],['sometimes','parfois',3],['never','jamais',0]];
    return svg(206,fond(206)+L.map(([a,b,n],i)=>{const y=10+i*29;return T(84,y+15,a,14,NOIR,'end')+[...Array(10)].map((_,j)=>r(92+j*16,y+2,13,17,j<n?'#5A8FC8':'#fff','rx="2" stroke="#8A84A3" stroke-width="1.2"')).join('')+T(258,y+15,b,11.5,GRIS,'start');}).join('')+ligne(164,[['I','nom'],['often','jaune'],['go','verbe'],['swimming.']],{fs:15,ht:30}).s,'Échelle de fréquence, de always, toutes les cases pleines, à never, aucune. Exemple : I often go swimming');})();

  // ── Monde anglophone ──
  const pt=([x,y],s,dx=7,dy=4,a='start',c=NOIR)=>rond(x,y,3.5,ROUGE,'stroke="#fff" stroke-width="1.2"')+T(x+dx,y+dy,s,11,c,a,bl);
  const royaume=zone([-11,59.2,3,49.6],{'#F0C987':['United Kingdom'],'#B9DDB0':['Ireland']},pos=>{
    const l=a=>trait('M'+a.map(([x,y])=>pos(x,y).join(' ')).join('L'),'#7A4A10',2,'stroke-dasharray="4 3"'),n=(k,a,b)=>num(k,...pos(a,b)),[x0,y0]=xy(-11,59.2),k=340/(xy(3,49.6)[0]-x0);
    return `<g transform="scale(${k.toFixed(3)}) translate(${-x0} ${-y0})">${p(MONDE['United Kingdom'].split(/(?=M)/)[0],'#CDB8EA','stroke="#6B3FA0" stroke-width=".06"')}</g>`
      +l([[-3.6,54.95],[-2.5,55.25],[-2,55.75]])+l([[-3.05,53.25],[-2.95,52.8],[-3.1,52.2],[-2.7,51.65]])+n(1,-1.3,52.7)+n(2,-4.3,57.3)+n(3,-3.8,52.45)+n(4,-7.3,55.5)+n(5,-8.3,52.6)
      +pt(pos(-.13,51.5),'Londres',-7,4,'end')+pt(pos(-3.2,55.9),'Édimbourg',-4,-7,'end')+pt(pos(-3.2,51.5),'Cardiff',-6,14,'end')+pt(pos(-5.93,54.6),'Belfast',-8,4,'end')+pt(pos(-6.26,53.35),'Dublin',-8,4,'end')
      +r(206,12,128,66,'#fff','rx="7" opacity=".93"')+[['#F0C987','#7A4A10','Grande-Bretagne'],['#CDB8EA','#6B3FA0','Irlande du Nord'],['#B9DDB0','#2F6239','république d’Irlande']].map(([f,c,s],i)=>r(212,18+i*20,13,12,f,`stroke="${c}"`)+T(230,28+i*20,s,10.5,NOIR,'start')).join('');},'Carte : Angleterre, Écosse, pays de Galles et Irlande du Nord forment le Royaume-Uni ; la république d’Irlande est un autre pays');
  const mondeAng=monde({'#C8402E':['United Kingdom','Ireland','United States of America','Canada','Australia','New Zealand','India','South Africa','Nigeria']},
    [[1,-77,38.9,-16,14],[2,-75.7,45.4,14,-9],[3,-.1,51.5,-12,-8],[4,149,-35.3,0,-16],[5,174.8,-41.3,-16,6],[6,77.2,28.6,0,-14],[7,25,-29,-17,4],[8,8,9.5,-14,8]].map(([n,a,b,dx,dy])=>{const [x,y]=xy(a,b);return rond(x,y,2.2,'#fff','stroke="#2B2B3A" stroke-width="1"')+rond(x+dx,y+dy,8,'#fff',`stroke="${ROUGE}" stroke-width="2"`)+T(x+dx,(y+dy+4).toFixed(1),n,11,ROUGE);}).join(''),'Carte du monde des pays anglophones du cours');

  const ap=s=>s.replace(/’/g,"'");
  return {
    'preterit':[
      {id:'anglais-4e-did',titre:'La marque du passé passe sur did',avant:'Négation et question',svg:did,note:'went redevient go dès que did arrive : une seule marque du passé (soulignée) par phrase.'},
      {id:'anglais-4e-telephone',titre:'Une action en cours, interrompue',avant:'Le prétérit en be + -ing',svg:telephone,note:'Je regardais la télé (imparfait) quand le téléphone a sonné (passé composé).'}],
    'presperf':[
      {id:'anglais-4e-film',titre:'Avec ou sans date ?',avant:'Present perfect ou prétérit ?',svg:film},
      {id:'anglais-4e-been-gone',titre:'gone : parti ; been : revenu',avant:'Pièges fréquents',svg:beenGone,note:'Le point noir montre où il se trouve maintenant.'}],
    'futur':[
      {id:'anglais-4e-indice',titre:'Un indice sous les yeux, ou une simple prédiction',avant:'Be going to + base verbale',svg:indice},
      {id:'anglais-4e-projet',titre:'Quand ai-je décidé ?',avant:'Résumé pour choisir',svg:projet,note:'L’étoile est le moment de la décision, le rond vert le moment de l’action.'}],
    'modaux':[
      {id:'anglais-4e-regles',titre:'Obligatoire, interdit ou pas obligé ?',avant:ap('L’obligation'),svg:regles},
      {id:'anglais-4e-probabilite',titre:'À quel point est-ce sûr ?',avant:'La probabilité',svg:proba,note:'Plus la barre est longue, plus on est sûr. Les longueurs donnent une idée, pas une mesure.'}],
    'comparatifs':[
      {id:'anglais-4e-irreguliers',titre:'Du bon au meilleur, du mauvais au pire',avant:'Les irréguliers',svg:escaliers},
      {id:'anglais-4e-difficile',titre:'Plus, autant, moins',avant:'Égalité et infériorité',svg:difficile,note:'Une case colorée compte pour un niveau de difficulté. On compare toujours A à B.'}],
    'questions':[
      {id:'anglais-4e-ordre',titre:'Chaque mot dans sa colonne',avant:'Les questions ouvertes',svg:ordre,note:'Sans mot interrogatif, la question commence par l’auxiliaire et on répond par oui ou non.'},
      {id:'anglais-4e-relatif',titre:'Deux phrases en une',avant:'Les pronoms relatifs',svg:relatif,note:'Le pronom relatif remplace She et it : on ne les répète pas.'}],
    'rencontres':[
      {id:'anglais-4e-frequence',titre:'De always à never',avant:'Se présenter',svg:frequence,note:'L’adverbe de fréquence se place avant le verbe. Le nombre de cases donne un ordre, pas une mesure exacte.'},
      {id:'anglais-4e-plan',titre:'How can I get to the station?',avant:'Voyager',svg:plan,legende:['Go straight on.','Turn left.','It’s on your right.','It’s next to the bank.']}],
    'monde-anglophone':[
      {id:'anglais-4e-royaume-uni',titre:'Royaume-Uni, Grande-Bretagne, Irlande',avant:'Le Royaume-Uni',svg:royaume,legende:['Angleterre (Londres)','Écosse (Édimbourg)','Pays de Galles (Cardiff)','Irlande du Nord (Belfast)','République d’Irlande (Dublin), pays indépendant'],note:'1 + 2 + 3 : la Grande-Bretagne. 1 + 2 + 3 + 4 : le Royaume-Uni. Frontières intérieures simplifiées.'},
      {id:'anglais-4e-monde',titre:'Les pays anglophones du cours sur la carte',avant:'Autres pays anglophones',svg:mondeAng,legende:['États-Unis (Washington, D.C.)','Canada (Ottawa)','Royaume-Uni (Londres) et, juste à l’ouest, Irlande (Dublin)','Australie (Canberra)','Nouvelle-Zélande','Inde','Afrique du Sud','Nigeria'],note:'Ce sont les pays cités dans le cours : l’anglais est officiel dans beaucoup d’autres pays.'}]
  };
})();
