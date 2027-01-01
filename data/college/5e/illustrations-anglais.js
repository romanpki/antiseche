// Illustrations du cours de 5e (anglais) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['anglais-5e']=(function(){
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

  // ── Présents ──
  const semaine=(()=>{let s='';['Mon','Tue','Wed','Thu','Fri'].forEach((j,i)=>{const x=6+i*66,a=i===4;s+=r(x,8,62,76,a?'#FFE7A3':'#DCE8F8',`rx="7" stroke="${a?C.jaune[1]:BLEU}" stroke-width="${a?2.5:1.2}"`)+T(x+31,25,j,12,a?C.jaune[1]:BLEU)+emoji(x+31,62,a?'🚲':'🚶',28)+(a?T(x+31,79,'today',11,C.jaune[1]):'');});
    const a=ligne(106,[['He','nom'],['usually'],[`walk${h('s')}`,'verbe','présent simple'],['to school.']],{fs:14}),b=ligne(160,[['Today'],['he','nom'],[`${h('is')} cycl${h('ing')}.`,'verbe','be + -ing']],{fs:14});
    return svg(206,fond(206)+s+trait('M8 90H264','#2F5E9E',3)+trait('M272 90H332',C.jaune[1],3)+a.s+b.s,'Du lundi au jeudi il va au collège à pied : présent simple. Aujourd’hui vendredi il est à vélo : be et verbe en ing');})();
  const projet=(()=>{return svg(178,fond(178)+axe(92)+[[90,'now'],[250,'tomorrow']].map(([x,s],i)=>trait(`M${x} 80V104`,i?VERT:ROUGE,3)+T(x,120,s,13,i?VERT:ROUGE)).join('')+r(56,85,68,14,'#F2A230',S+' rx="6"')+rond(250,92,8,VERT,'stroke="#fff" stroke-width="2"')
      +T(90,30,`I${h('’m')} read${h('ing')}.`,14)+T(90,50,'en cours',11.5,GRIS)+T(250,30,`I${h('’m')} visit${h('ing')}`,14)+T(250,48,'my grandparents.',13)+T(250,66,'déjà prévu',11.5,GRIS)+T(90,136,'maintenant',11.5,GRIS)+T(250,136,'demain',11.5,GRIS)+T(170,164,'La forme est la même : le moment change le sens.',11.5),'Sur une ligne du temps : I’m reading se passe maintenant, I’m visiting my grandparents est prévu pour demain');})();

  // ── Prétérit ──
  const passe=(()=>{const l=[[30,'in 2020','en 2020',0],[88,'last year','l’année dernière',1],[142,'last month','le mois dernier',0],[192,'last week','la semaine dernière',1],[238,'two days ago','il y a 2 jours',0],[272,'yesterday','hier',1]];
    return svg(178,fond(178)+r(8,82,300,12,'#F9CFC8')+axe(88)+l.map(([x,a,b,k])=>trait(k?`M${x} 92V118`:`M${x} 84V58`,ROUGE,1.5)+repere(x,88)+T(x,k?133:34,a,12.5)+T(x,k?148:50,b,10.5,GRIS)).join('')+trait('M308 74V102',NOIR,3.5)+T(308,66,'now',13)+T(150,170,'action terminée : prétérit',12,ROUGE),'Ligne du temps : in 2020, last year, last month, last week, two days ago, yesterday, puis maintenant');})();
  const did=(()=>{const a=ligne(12,[['You','nom'],[h('saw'),'verbe'],['the match.']],{fs:15,ht:28,x:56}),b=ligne(82,[['You','nom'],[h('didn’t'),'jaune'],['see','verbe','base verbale'],['the match.']],{fs:15,ht:28,x:56}),c=ligne(152,[[h('Did'),'jaune'],['you','nom'],['see','verbe','base verbale'],['the match?']],{fs:15,ht:28,x:56});
    return svg(208,fond(208)+a.s+b.s+c.s+[['+',26],['−',96],['?',166]].map(([s,y])=>rond(27,y,14,'#fff',`stroke="${GRIS}" stroke-width="2"`)+T(27,y+6,s,17)).join('')+fleche(a.b[1].x-16,42,b.b[1].x-4,79)+fleche(b.b[1].x-10,112,c.b[0].x+4,149),'You saw the match ; You didn’t see the match ; Did you see the match : la marque du passé passe sur did');})();

  // ── Futur ──
  const etoile=(x,y)=>grand(x,y,.75,p('M0 -18l6 12l13 2l-9.500 9l2 13l-11.500 -6l-11.500 6l2 -13l-9.500 -9l13 -2Z','#F2C230',S));
  const decision=(()=>{const f=(y,a,b,fr)=>carte(4,y,332,104)+axe(y+72,16,326)+trait(`M150 ${y+60}V${y+84}`,NOIR,3)+T(150,y+98,'now',12)+a+b+fr;
    return svg(222,fond(222)
      +f(4,etoile(60,76)+T(60,94+10,'décidé avant',11,C.jaune[1]),rond(270,76,8,VERT,'stroke="#fff" stroke-width="2"')+T(270,102,'in July',12,VERT),T(170,26,`I’m ${h('going to')} visit Edinburgh in July.`,14)+fleche(74,66,258,68,C.jaune[1],-7,2,'stroke-dasharray="5 4"'))
      +f(114,etoile(150,186)+T(78,178,'décidé maintenant',11,C.jaune[1]),rond(196,186,8,VERT,'stroke="#fff" stroke-width="2"')+T(200,212,'juste après',12,VERT,'start')+emoji(300,172,'📞',24),T(150,136,`The phone is ringing. I${h('’ll')} answer it.`,13.5)),'Avec going to, la décision est prise avant le moment présent. Avec will, elle est prise à l’instant');})();
  const casesFutur=(()=>{const W=[[6,62,'sujet','nom'],[74,52,'be','jaune'],[132,82,'','jaune'],[220,110,'base verbale','verbe']],b=(i,y,s,w)=>r(W[i][0],y,w||W[i][1],28,C[W[i][3]][0],`rx="5" stroke="${C[W[i][3]][1]}" stroke-width="1.5"`)+T(W[i][0]+(w||W[i][1])/2,y+19,s,14.5);
    return svg(232,fond(232)+T(37,18,'sujet',11.5,BLEU)+T(100,18,'be',11.5,C.jaune[1])+T(173,18,'going to',11.5,C.jaune[1])+T(275,18,'base verbale',11.5,ROUGE)+b(0,26,'He')+b(1,26,'is')+b(2,26,'going to')+b(3,26,'play')+b(0,60,'We')+b(1,60,'aren’t')+b(2,60,'going to')+b(3,60,'travel')
      +T(37,114,'sujet',11.5,BLEU)+T(144,114,'will, toujours pareil',11.5,C.jaune[1])+T(275,114,'base verbale',11.5,ROUGE)+b(0,122,'I')+b(1,122,`will <tspan font-size="11" fill="${GRIS}">(’ll)</tspan>`,140)+b(3,122,'help')+b(0,156,'She')+b(1,156,`won’t <tspan font-size="11" fill="${GRIS}">(= will not)</tspan>`,140)+b(3,156,'come')
      +non(14,212)+T(28,216,`I will ${h('to')} go`,13,NOIR,'start')+non(116,212)+T(130,216,`She will win${h('s')}`,13,NOIR,'start')+non(240,212)+T(254,216,'He going to…',12,NOIR,'start'),'Deux constructions : sujet, be, going to, base verbale ; sujet, will, base verbale');})();

  // ── Modaux ──
  const obligation=(()=>{const row=(y,c,a,b,o1,o2,d1,d2)=>carte(4,y,332,86)+T(14,y+20,a,13.5,c,'start')+T(326,y+20,b,11.5,GRIS,'end')+rond(24,y+55,7,NOIR)
        +[[y+41,o1,d1,-8],[y+69,o2,d2,8]].map(([Y,o,d])=>fleche(33,y+55+(Y-y-55)*.3,128,Y,o?'#2F7D3A':'#A9A4B8',0,o?3:2,o?'':'stroke-dasharray="4 4"')+(o?ok(144,Y):non(144,Y))+T(160,Y+4,d,12,o?NOIR:GRIS,'start')).join('');
    return svg(282,fond(282)+row(4,BLEU,`You ${h('must')} wear a helmet.`,'obligation',1,0,'avec casque','sans casque')+row(96,ROUGE,`You ${h('mustn’t')} use your phone.`,'interdiction',0,1,'utiliser le téléphone','ne pas l’utiliser')+row(188,VERT,`You ${h('don’t have to')} come.`,'pas obligatoire',1,1,'venir','ne pas venir'),'Must : un seul chemin ouvert, le faire. Mustn’t : un seul chemin ouvert, ne pas le faire. Don’t have to : les deux chemins sont ouverts');})();
  const could=svg(168,fond(168)+axe(100)+trait('M262 88V112',ROUGE,3.5)+T(262,128,'now',13,ROUGE)+repere(80,100,BLEU)+T(80,120,'when I was five',12.5,BLEU)+T(80,136,'quand j’avais cinq ans',11,GRIS)+[[80,'could','capacité passée',BLEU],[262,'can','capacité présente',ROUGE]].map(([x,a,b,c])=>carte(x-70,10,140,66,'#fff',c)+T(x,36,`I <tspan fill="${c}" font-size="19">${a}</tspan> swim.`,15)+T(x,60,b,11.5,GRIS)+trait(`M${x} 76V90`,c,2)).join('')+T(170,158,'jamais de « to » après, jamais de -s',11.5),'Ligne du temps : I could swim quand j’avais cinq ans, I can swim maintenant');

  // ── Comparer ──
  const tailles=(()=>{const P=[['Lily',70,1.7,1],['Sam',140,1.7,0],['Tom',210,2.05,0],['Ben',280,2.5,0]];
    return svg(238,fond(238)+trait('M30 150H326',GRIS,2)+P.map(([n,x,k,g],i)=>grand(x,150,k,g?fille(0,0):perso(0,0,['','#4F8A45','#3F6FA8','#B4631A'][i]))+T(x,168,n,13)).join('')+trait(`M36 ${150-46*1.7}H166`,ROUGE,1.5,'stroke-dasharray="4 3"')+trait(`M184 ${150-46*2.05}H240`,ROUGE,1.5,'stroke-dasharray="4 3"')+trait(`M254 ${150-46*2.5}H312`,ROUGE,1.5,'stroke-dasharray="4 3"')
      +T(105,58,'même taille',11,ROUGE)+T(8,190,`Lily is ${h('as')} tall ${h('as')} Sam.`,13,NOIR,'start')+T(8,209,`Tom is tall${h('er than')} Sam.`,13,NOIR,'start')+T(8,228,`Ben is ${h('the')} tall${h('est')}.`,13,NOIR,'start')+T(332,190,'égalité',11.5,GRIS,'end')+T(332,209,'supériorité',11.5,GRIS,'end')+T(332,228,'superlatif',11.5,GRIS,'end'),'Lily et Sam ont la même taille, Tom est plus grand, Ben est le plus grand');})();
  const courtLong=(()=>{const col=(x,t,a,c,l)=>carte(x,4,164,210,'#fff',c)+T(x+82,24,t,12.5,c)+T(x+82,42,a,11,GRIS)+l;
    const q=(x,y,parts,lab)=>ligne(y,parts,{fs:13,ht:28,gap:0,pad:5,cx:x+82}).s+T(x+82,y-7,lab,11,GRIS);
    return svg(218,fond(218)+col(4,'adjectif court','1 syllabe, ou 2 en -y',BLEU,q(4,70,[['tall','nom'],['er','verbe'],['than','jaune']],'comparatif')+q(4,124,[['the','jaune'],['tall','nom'],['est','verbe']],'superlatif'))+col(172,'adjectif long','les autres',VERT,q(172,70,[['more','verbe'],['beautiful','adj'],['than','jaune']],'comparatif')+q(172,124,[['the most','verbe'],['beautiful','adj']],'superlatif'))
      +T(86,176,`big → bi${h('gg')}er`,12.5)+T(86,196,`happy → happ${h('i')}er`,12.5)+non(194,182)+T(208,187,'more bigger',12.5,NOIR,'start'),'Adjectif court : taller than, the tallest. Adjectif long : more beautiful than, the most beautiful');})();

  // ── Noms et pronoms ──
  const quantites=(()=>{const po=(x,y)=>grand(x,y,.62,p('M0 -10Q-16 -16 -15 1Q-12 16 0 12Q12 16 15 1Q16 -16 0 -10Z','#CF3B2E',S)+trait('M0 -10q0 -6 4 -9','#6B4A2B',2.5)),ve=(x,y,n)=>p(`M${x-22+(70-n)*.1} ${y+70-n}L${x-15} ${y+70}H${x+15}L${x+22-(70-n)*.1} ${y+70-n}Z`,'#8FC3E6')+trait(`M${x-22} ${y}L${x-15} ${y+70}H${x+15}L${x+22} ${y}`,'#4A5A6A',2.5);
    const neuf=[...Array(9)].map((_,i)=>po(65+i%3*30,58+Math.floor(i/3)*25)).join(''),trois=[0,1,2].map(i=>po(245+i*30,108)).join('');
    return svg(290,fond(290)+T(95,16,'beaucoup',12.5,GRIS)+T(275,16,'peu',12.5,GRIS)+carte(4,26,332,126)+carte(4,158,332,126)+T(185,45,'on compte',11.5,VERT)+T(185,178,'on ne compte pas',11.5,BLEU)
      +neuf+trois+T(95,142,`${h('many')} apples`,14)+T(275,142,`${h('a few')} apples`,14)+ve(95,176,62)+ve(275,176,14)+T(95,272,`${h('much')} water`,14)+T(275,272,`${h('a little')} water`,14),'Neuf pommes : many apples. Trois pommes : a few apples. Un verre plein : much water. Un fond de verre : a little water');})();
  const reflechi=svg(182,fond(182)+carte(4,4,163,174)+carte(173,4,163,174)+T(85,24,'quelqu’un d’autre',12,GRIS)+T(254,24,'la même personne',12,GRIS)+fille(44,112)+perso(126,112,'#4F8A45')+fleche(62,88,108,88)+T(44,130,'she',13,BLEU)+T(126,130,'him',13,ROUGE)+T(85,162,`She helps ${h('him')}.`,14)
    +fille(254,112)+trait('M268 76C306 60 312 110 276 100',ROUGE,2.5)+p('M268 97L279 93L278 106Z',ROUGE)+T(254,130,'she',13,BLEU)+T(254,162,`She hurt ${h('herself')}.`,14),'She helps him : l’action va vers un autre. She hurt herself : l’action revient sur elle-même');

  // ── Se situer ──
  const plan=(()=>{const bat=(x,y,w,ht,f,s)=>r(x,y,w,ht,f,S+' rx="3"')+(s?T(x+w/2,y+ht/2+4,s,12.5):'');
    return svg(284,r(0,0,340,284,'#E9E4D6')+r(84,0,36,284,'#fff')+r(84,188,256,28,'#fff')+r(84,88,256,28,'#fff')
      +bat(6,10,68,64,'#D5CFC0')+bat(6,90,68,84,'#D5CFC0')+bat(6,192,68,80,'#D5CFC0')+bat(130,226,200,48,'#D5CFC0')+bat(130,30,62,48,'#CFE0F7','cinema')+bat(200,30,62,48,'#FFE7A3','bank')+bat(270,30,62,48,'#D5CFC0')+r(130,126,202,52,'#A9CF86',S+' rx="3"')+arbre(150,164)+arbre(312,164)+T(231,157,'park',13)
      +rond(102,254,8,NOIR)+trait('M102 244V102H222',ROUGE,4,'stroke-dasharray="9 5"')+p('M222 94L238 102L222 110Z',ROUGE)+T(290,206,'1st street',11.5,GRIS)+T(290,106,'2nd street',11.5,ROUGE)+num(1,102,202)+num(2,148,102)+num(3,231,20)+T(102,277,'you',12),'Plan : on part du bas, on va tout droit, on prend la deuxième rue à droite ; la banque est à côté du cinéma, en face du parc');})();
  const heures=svg(210,fond(210)+[[60,15,'quarter past','seven','7 h 15'],[170,30,'half past','seven','7 h 30'],[280,45,'quarter to','eight','7 h 45']].map(([x,m,a,b,c],i)=>horloge(x,56,48,7,m)+T(x,122,`${h(a)}`,13)+T(x,138,b,13)+T(x,154,c,11.5,GRIS)).join('')
    +r(20,174,150,16,'#FFE7A3',S)+r(170,174,150,16,'#CFE0F7',S)+T(95,187,'a.m.',12.5,C.jaune[1])+T(262,187,'p.m.',12.5,BLEU)+[[20,'0 h'],[170,'12 h'],[320,'24 h']].map(([x,s])=>T(x,204,s,10.5,GRIS)).join('')+trait('M207.5 170V194',ROUGE,3)+T(222,168,'3 p.m. = 15 h',11.5,ROUGE),'Trois horloges : 7 h 15, 7 h 30, 7 h 45. Dessous, a.m. de minuit à midi, p.m. de midi à minuit ; 3 p.m. est 15 h');

  // ── Opinion ──
  const gouts=(()=>{const l=[['I love','j’adore'],['I really like','j’aime vraiment'],['I like','j’aime'],['I don’t mind','ça m’est égal'],['I don’t like','je n’aime pas'],['I hate','je déteste']],c=['#2F7D3A','#6FA556','#B5CF8A','#DAD7E2','#EBA58F','#C8402E'];
    return svg(214,fond(214)+trait('M170 8V206','#8A84A3',1.5,'stroke-dasharray="4 4"')+l.map(([a,b],i)=>{const y=8+i*34,v=[90,60,30,0,-45,-90][i];return (v?r(v>0?170:170+v,y+4,Math.abs(v),20,c[i],S):rond(170,y+14,7,c[i],S))+T(v>=0?160:180,y+19,a,13.5,NOIR,v>=0?'end':'start')+T(v>0?170+v+8:v<0?170+v-8:184,y+18,b,11,GRIS,v<0?'end':'start');}).join(''),'Échelle des goûts, de love, le plus positif, à hate, le plus négatif ; don’t mind est au milieu');})();
  const causes=(()=>{const f=(y,a,c1,l,b,c2,e1,e2)=>{const q=(x,w,s,c,e)=>r(x,y+26,w,40,C[c][0],`rx="7" stroke="${C[c][1]}" stroke-width="2"`)+T(x+w/2,y+51,s,13)+T(x+w/2,y+82,e,11.5,C[c][1]);return carte(4,y,332,94)+q(12,116,a,c1,e1)+q(212,116,b,c2,e2)+T(170,y+34,l,15,ROUGE)+fleche(134,y+50,206,y+50,GRIS);};
    return svg(202,fond(202)+f(4,'I like English','nom','because','it’s useful.','jaune','mon avis','la raison')+f(104,'It’s useful,','jaune','so','I like English.','nom','la raison','la conséquence'),'Because introduit la raison, so introduit la conséquence');})();

  // ── Portrait, maison ──
  const portraits=svg(236,fond(236)+[0,1,2].map(i=>carte(4+i*112,4,108,138)).join('')+tete(58,48,'#B5482A','boucle',{taches:1,yeux:'#3E8A4A'})+tete(170,48,'#E3BC5A','raide',{yeux:'#3E7FBF'})+tete(282,48,'#3A2A20','court',{lunettes:1,barbe:1,yeux:'#6B4423'})
    +[[58,'long curly','red hair','freckles'],[170,'long straight','fair hair','blue eyes'],[282,'short dark hair','glasses','a beard']].map(([x,a,b,c])=>T(x,106,a,11.5)+T(x,120,b,11.5)+T(x,135,c,11.5,ROUGE)).join('')
    +ligne(168,[['long','nom','1. taille'],['curly','adj','2. forme'],['red','verbe','3. couleur'],['hair','rien','nom']],{fs:15,ht:30,gap:12}).s,'Trois portraits : cheveux longs bouclés roux et taches de rousseur ; cheveux longs raides blonds et yeux bleus ; cheveux courts foncés, lunettes et barbe');
  const maisonCoupe=(()=>{const mur='stroke="#4A4036" stroke-width="2.5"';
    return svg(246,r(0,0,340,246,'#DCEBF7')+r(0,212,340,34,'#A9CF86')+p('M18 62L134 12L250 62Z','#B4573F',mur)+r(28,62,105,72,'#E8E0F5',mur)+r(133,62,107,72,'#D6ECF4',mur)+r(28,134,105,78,'#FFF0C4',mur)+r(133,134,107,78,'#F7DDD5',mur)
      +r(40,116,52,12,'#fff',S)+r(40,108,16,9,'#CFE0F7',S)+r(38,98,4,32,'#8A5E3A')+r(90,112,4,18,'#8A5E3A')
      +p('M150 112H212V120Q212 130 200 130H162Q150 130 150 120Z','#fff',S)+trait('M206 112V98H196','#7D8794',3)
      +r(38,182,70,28,'#C9955C',S)+r(38,178,70,5,'#6B6875',S)+r(46,189,24,17,'#3A3F4A',S)+r(76,166,20,12,'#9AA0A6',S)
      +r(152,188,60,18,'#3F6FA8',S+' rx="4"')+r(152,172,60,18,'#5A8FC8',S+' rx="5"')+r(146,182,10,26,'#3F6FA8',S+' rx="4"')+r(208,182,10,26,'#3F6FA8',S+' rx="4"')
      +T(81,80,'the bedroom',12)+T(187,80,'the bathroom',12)+T(81,152,'the kitchen',12)+T(187,152,'the living room',12)+grand(294,198,2,arbre(0,0))+T(294,232,'the garden',12)+fleche(262,100,262,72,ROUGE,0,3)+T(270,90,'upstairs',12.5,ROUGE,'start')+T(270,105,'en haut',11,GRIS,'start')+fleche(262,124,262,150,BLEU,0,3)+T(270,134,'downstairs',12,BLEU,'start')+T(270,149,'en bas',11,GRIS,'start'),'Maison en coupe : à l’étage la chambre et la salle de bains, en bas la cuisine et le salon, dehors le jardin');})();

  // ── Royaume-Uni ──
  const pt=([x,y],s,dx=7,dy=4,a='start',c=NOIR)=>rond(x,y,3.5,ROUGE,'stroke="#fff" stroke-width="1.2"')+T(x+dx,y+dy,s,11,c,a,'stroke="#fff" stroke-width="3" paint-order="stroke"');
  const nations=zone([-11,59.2,3,49.6],{'#F0C987':['United Kingdom']},pos=>{
    const l=a=>trait('M'+a.map(([x,y])=>pos(x,y).join(' ')).join('L'),'#7A4A10',2,'stroke-dasharray="4 3"'),n=(k,a,b)=>num(k,...pos(a,b)),[x0,y0]=xy(-11,59.2),k=340/(xy(3,49.6)[0]-x0);
    return `<g transform="scale(${k.toFixed(3)}) translate(${-x0} ${-y0})">${p(MONDE['United Kingdom'].split(/(?=M)/)[0],'#CDB8EA','stroke="#6B3FA0" stroke-width=".06"')}</g>`
      +l([[-3.6,54.95],[-2.5,55.25],[-2,55.75]])+l([[-3.05,53.25],[-2.95,52.8],[-3.1,52.2],[-2.7,51.65]])+n(1,-1.3,52.7)+n(2,-4.3,57.3)+n(3,-3.8,52.45)+n(4,-7.3,55.5)
      +pt(pos(-.13,51.5),'London',-7,4,'end')+pt(pos(-3.2,55.9),'Edinburgh',-4,-7,'end')+pt(pos(-3.2,51.5),'Cardiff',-6,14,'end')+pt(pos(-5.93,54.6),'Belfast',-8,4,'end')
      +r(214,14,120,46,'#fff','rx="7" opacity=".93"')+r(222,21,14,12,'#F0C987','stroke="#7A4A10"')+T(242,31,'Great Britain',12,NOIR,'start')+r(222,41,14,12,'#CDB8EA','stroke="#6B3FA0"')+T(242,51,'Irlande du Nord',11,NOIR,'start');},'Carte des quatre nations du Royaume-Uni et de leurs capitales : London, Edinburgh, Cardiff, Belfast');
  const union=(()=>{const B='#1F3A7A',R='#C8202A',dr=(x,y,w,d)=>{const k=w/60;return `<g transform="translate(${x} ${y}) scale(${k})">${d}</g>`+r(x,y,w,w/2,'none',S);},dec=(id,d)=>`<clipPath id="anglais-5e-${id}"><path d="${d}"/></clipPath>`,bord='M0 0H60V30H0Z',cl=(id,d)=>`<g clip-path="url(#anglais-5e-${id})">${d}</g>`;
    const dg=(c,e,o='')=>`<path d="M0 0L60 30M60 0L0 30" stroke="${c}" stroke-width="${e}" ${o}/>`,cr=(c,e)=>`<path d="M30 0V30M0 15H60" stroke="${c}" stroke-width="${e}"/>`;
    return svg(226,dec('cadre',bord)+dec('quart','M30 15H60V30ZM30 15V30H0ZM30 15H0V0ZM30 15V0H60Z')+fond(226)
      +dr(8,10,92,cl('cadre',r(0,0,60,30,'#fff')+cr(R,6)))+dr(124,10,92,cl('cadre',r(0,0,60,30,B)+dg('#fff',6)))+dr(240,10,92,cl('cadre',r(0,0,60,30,'#fff')+dg(R,5)))
      +T(112,38,'+',20)+T(228,38,'+',20)+T(54,73,'saint Georges',12)+T(54,88,'Angleterre',11,GRIS)+T(170,73,'saint André',12)+T(170,88,'Écosse',11,GRIS)+T(286,73,'saint Patrick',12)+T(286,88,'Irlande du Nord',11,GRIS)+fleche(170,94,170,114,ROUGE,0,3)
      +dr(85,118,170,cl('cadre',r(0,0,60,30,B)+dg('#fff',6)+cl('quart',dg(R,4))+cr('#fff',10)+cr(R,6)))+T(170,220,'Union Jack',13.5),'La croix rouge de saint Georges, la croix blanche de saint André et la croix rouge de saint Patrick se superposent pour former l’Union Jack');})();

  const ap=s=>s.replace(/’/g,"'");
  return {
    'presents':[
      {id:'anglais-5e-semaine',titre:'D’habitude à pied, aujourd’hui à vélo',avant:'Comparer',svg:semaine,note:'Ce qui se répète : présent simple. Ce qui se passe aujourd’hui, en ce moment : be + -ing.'},
      {id:'anglais-5e-projet',titre:'Be + -ing : maintenant ou déjà prévu',avant:'Be + -ing pour un projet proche',svg:projet}],
    'preterit':[
      {id:'anglais-5e-marqueurs',titre:'Les marqueurs du passé sur la ligne du temps',avant:ap('Quand l’utiliser'),svg:passe,note:'L’ordre est exact, mais les distances ne sont pas à l’échelle.'},
      {id:'anglais-5e-did',titre:'C’est did qui porte le passé',avant:'Négation et question : did',svg:did,note:'La marque du passé (soulignée) n’apparaît qu’une fois : dès que did arrive, saw redevient see.'}],
    'futur':[
      {id:'anglais-5e-decision',titre:'Quand la décision est-elle prise ?',avant:'Be going to + base verbale',svg:decision,note:'L’étoile montre le moment de la décision, le rond vert le moment de l’action. Will sert aussi aux prédictions et aux promesses.'},
      {id:'anglais-5e-futur-cases',titre:'Une case pour chaque mot',avant:'Pièges',svg:casesFutur}],
    'modaux':[
      {id:'anglais-5e-could',titre:'could hier, can aujourd’hui',avant:ap('Could / couldn’t'),svg:could},
      {id:'anglais-5e-mustnt',titre:'Interdit ou pas obligatoire ?',avant:ap('Must / mustn’t'),svg:obligation,note:'Coche verte : c’est permis. Croix rouge : ce n’est pas permis.'}],
    'comparer':[
      {id:'anglais-5e-tailles',titre:'Égal, plus grand, le plus grand',avant:'Le comparatif de supériorité',svg:tailles},
      {id:'anglais-5e-court-long',titre:'Adjectif court ou adjectif long ?',avant:'Le superlatif',svg:courtLong}],
    'noms-pronoms':[
      {id:'anglais-5e-quantites',titre:'many, much, a few, a little',avant:'Les quantifieurs',svg:quantites,note:'a lot of marche dans les deux cas : a lot of apples, a lot of water.'},
      {id:'anglais-5e-reflechi',titre:'him ou herself ?',avant:'Les pronoms',svg:reflechi,note:'Avec un pronom réfléchi, le sujet et le complément sont la même personne.'}],
    'situer':[
      {id:'anglais-5e-plan',titre:'Excuse me, is there a bank near here?',avant:'Demander et indiquer son chemin',svg:plan,legende:['Go straight on.','Take the second street on the right.','The bank is next to the cinema, opposite the park.']},
      {id:'anglais-5e-heures',titre:'quarter past, half past, quarter to',avant:ap('Dire l’heure'),svg:heures}],
    'opinion-connecteurs':[
      {id:'anglais-5e-gouts',titre:'Du plus positif au plus négatif',avant:'Exprimer ses goûts',svg:gouts},
      {id:'anglais-5e-because-so',titre:'because ou so ?',avant:'Justifier',svg:causes}],
    'portrait-quotidien':[
      {id:'anglais-5e-portraits',titre:'L’ordre des adjectifs : taille, forme, couleur',avant:ap('Se décrire et décrire quelqu’un'),svg:portraits,note:'fair : blond ; straight : raides ; curly : bouclés ; freckles : taches de rousseur.'},
      {id:'anglais-5e-maison',titre:'Upstairs, downstairs',avant:'La maison',svg:maisonCoupe}],
    'royaume-uni':[
      {id:'anglais-5e-nations',titre:'Quatre nations, une grande île et un morceau d’Irlande',avant:'Un royaume, quatre nations',svg:nations,legende:['England : Angleterre (London)','Scotland : Écosse (Edinburgh)','Wales : pays de Galles (Cardiff)','Northern Ireland : Irlande du Nord (Belfast)'],note:'1 + 2 + 3 = Great Britain. 1 + 2 + 3 + 4 = the United Kingdom. Frontières intérieures simplifiées.'},
      {id:'anglais-5e-union-jack',titre:'L’Union Jack : trois croix superposées',avant:'Les institutions',svg:union,note:'Le pays de Galles n’a pas de croix sur ce drapeau : son symbole est le dragon rouge.'}]
  };
})();
