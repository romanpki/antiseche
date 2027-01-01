// Illustrations des cours CE2 (français) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['francais-ce2']=(function(){
  const {svg,r,p,num,S,arbre,maison,fleche,emoji,perso,cases,etapes}=ILLU;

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

  // Petit panneau titré ; les textes de d (repère du panneau) sont replacés dans le repère du dessin.
  const panneau=(x,y,w,ht,f,d,a,b)=>{let tx='';const dd=d.replace(/<text x="([\d.]+)" y="([\d.]+)"([^]*?<\/text>)/g,(_,X,Y,z)=>{tx+=`<text x="${+X+x}" y="${+Y+y}"${z}`;return '';});
    return `<g transform="translate(${x} ${y})">${r(0,0,w,ht,f,'rx="8"')}${dd}</g>`+tx+T(x+w/2,y+ht-(b?19:8),a,12)+(b?T(x+w/2,y+ht-6,b,11,'#4A4658'):'');};
  const GRIS='#4A4658';
  // Fond de chambre ou de salle : mur et sol.
  const lit=(x,y)=>r(x,y-34,6,46,'#8A5E3A',S)+r(x+104,y-18,6,30,'#8A5E3A',S)+r(x+6,y-14,98,18,'#9CC3E6',S)+r(x+9,y-23,26,10,'#fff',S+' rx="4"');
  const porte=(x,y,ouverte)=>r(x,y-58,36,58,ouverte?'#4A4036':'#B98A3E',S)+(ouverte?p(`M${x} ${y-58}L${x-20} ${y-50}V${y+8}L${x} ${y}Z`,'#B98A3E',S)+`<circle cx="${x-15}" cy="${y-22}" r="2.5" fill="#4A4036"/>`:`<circle cx="${x+29}" cy="${y-28}" r="2.5" fill="#4A4036"/>`);
  // Petit chat assis, vu de face. k : échelle.
  const chat=(x,y,k=1,c='#3A3A45')=>grand(x,y,k,p('M9 -6Q24 -6 19 -22','none',`stroke="${c}" stroke-width="5" stroke-linecap="round"`)+p('M-12 0Q-14 -22 0 -24Q14 -22 12 0Z',c)+p('M-11 -28L-12 -44L-4 -38H4L12 -44L11 -28Q8 -20 0 -20Q-8 -20 -11 -28Z',c)+'<circle cx="-4.5" cy="-31" r="2" fill="#F2C230"/><circle cx="4.5" cy="-31" r="2" fill="#F2C230"/><circle cx="0" cy="-26.5" r="1.4" fill="#F2A7A0"/>');

  // ── 1. Phrase ──
  const ordre=(()=>{const m=['chat','le','lit','sur','dort'],xs=[40,104,160,222,290],an=[-9,7,-6,10,-8];
    const L=ligne(92,[['Le','circ'],['chat','nu'],['dort','nu'],['sur','nu'],['le','nu'],['lit','nu'],['.','circ']],{fs:17,ht:30,gap:3,pad:4}),b=L.b;
    return svg(252,fond(252)+carte(4,4,332,68,'#FDF1EF')+m.map((a,i)=>`<g transform="rotate(${an[i]} ${xs[i]} 30)">${ligne(18,[[a,'rien']],{cx:xs[i],fs:15}).s}</g>`).join('')+non(74,57)+T(90,61,'en désordre : pas de sens',12,ROUGE,'start')
      +carte(4,80,332,168,'#EFF8ED')+L.s+fleche(b[0].x,140,b[0].x,124,'#8A6205',0,2)+T(b[0].x+4,153,'majuscule',12,'#8A6205')+fleche(b[6].x,140,b[6].x,124,'#8A6205',0,2)+T(b[6].x,153,'point',12,'#8A6205')
      +lit(114,206)+chat(180,193,.9)+T(222,176,'z z',13,GRIS)+ok(100,233)+T(116,237,'dans l’ordre : on comprend',12,VERT,'start'),'Des mots en désordre, puis la phrase Le chat dort sur le lit');})();
  const types=svg(216,fond(216)+[['Tu fermes la porte.','Je raconte.','#E3EDFA','déclarative',0],['Est-ce que tu fermes la porte ?','Je pose une question.','#FFF1C9','interrogative',1],['Ferme la porte.','Je donne un ordre.','#E4F3DC','impérative',1]]
    .map(([a,b,c,n,o],i)=>{const y=4+i*70;return carte(4,y,332,66)+perso(26,y+58,'#6A7FB5')+bulle(56,y+7,218,28,c)+T(165,y+26,a,13)+T(56,y+54,n,13,ROUGE,'start')+T(146,y+54,b,12,GRIS,'start')+grand(o?300:298,y+56,.8,porte(0,0,o));}).join(''),'Trois phrases sur une porte : une déclarative, une interrogative, une impérative');
  const dialogue=(()=>{const L=ligne(92,[['Le loup demande','nu'],[':','circ'],['«','adj'],['Où vas-tu ?','nom'],['»','adj']],{fs:14,ht:28,gap:3,pad:6}),b=L.b;
    return svg(150,fond(150,'#EEF6E6')+grand(36,42,1.6,arbre(0,0))+grand(312,42,1.6,arbre(0,0))+emoji(96,66,'🐺',42)+bulle(136,18,112,32)+T(192,39,'Où vas-tu ?',14)+L.s+num(1,b[0].x+30,136)+num(2,b[1].x-3,136)+num(3,b[2].x+3,136)+num(4,b[3].x,136)+num(5,b[4].x,136),'Le loup parle dans une bulle ; la même phrase écrite avec deux-points et guillemets');})();

  // ── 2. Sujet, verbe, compléments ──
  const canape=(x,y)=>r(x,y-34,110,30,'#C77D6B',S+' rx="8"')+r(x-8,y-22,16,26,'#B3644F',S+' rx="6"')+r(x+102,y-22,16,26,'#B3644F',S+' rx="6"')+r(x+8,y-12,94,14,'#DB9A8A',S+' rx="4"');
  const parties=(()=>{const L=ligne(84,[['Mon petit chat','nom'],['dort','verbe','verbe'],['sur le canapé.','circ','complément']],{fs:14.5,ht:30,gap:6}),b=L.b;
    return svg(178,fond(178)+canape(115,70)+chat(170,57,.9,'#8A8A94')+T(212,30,'z z',13,GRIS)+L.s+accolade(b[0].g,b[0].d,138,C.nom[1])+T(b[0].x,162,'groupe sujet',13,C.nom[1])+accolade(b[1].g,b[2].d,138,ROUGE)+T((b[1].g+b[2].d)/2,162,'groupe verbal',13,ROUGE),'Mon petit chat est le groupe sujet, dort sur le canapé est le groupe verbal');})();
  const verbeChange=svg(192,fond(192)+[['Hier','saut'+h('ait'),'#E3E0EC'],['Aujourd’hui','saut'+h('e'),'#FFF1C9'],['Demain','saut'+h('era'),'#DDF0D8']].map(([a,b,c],i)=>{const x=4+i*112,X=x+54;return r(x,4,108,118,c,'rx="8"')+T(X,24,a+',',14)+`<path d="M${x+20} 90Q${X} 34 ${x+88} 90" fill="none" stroke="${GRIS}" stroke-width="1.5" stroke-dasharray="4 4"/>`+emoji(X,72,'🐕',28)+T(X,112,'le chien '+b+'.',12);}).join('')
    +fleche(58,128,128,146,ROUGE,0,2)+fleche(170,128,170,144,ROUGE,0,2)+fleche(282,128,212,146,ROUGE,0,2)+T(170,163,'Ce mot change : c’est le verbe.',14,ROUGE)+T(170,182,'« le chien » ne change pas',12,GRIS),'Hier le chien sautait, aujourd’hui il saute, demain il sautera');
  const jouerPhrase=(()=>{const o={fs:14,ht:26,gap:5,x:110},li=[['Départ',[['Je','nom'],['lis','verbe'],['le soir.','circ']]],['Déplacer',[['Le soir,','circ'],['je','nom'],['lis.','verbe']]],['Supprimer',[['Je','nom'],['lis.','verbe']]],['Ajouter',[['Je','nom'],['lis','verbe'],['un livre.','cod']]]];
    const Ls=li.map(([,l],i)=>ligne(12+i*48,l,{...o,x:i===1?132:110}));
    return svg(196,fond(196)+li.map(([a],i)=>carte(4,4+i*48,332,42,i?'#fff':'#EFEBFA')+T(14,30+i*48,a,13,i?ROUGE:GRIS,'start')).join('')+Ls.map(l=>l.s).join('')+emoji(308,34,'📖',24)+emoji(308,82,'🔀',20)+emoji(308,130,'✂️',20)+emoji(308,178,'➕',18),'La phrase Je lis le soir : on déplace, on supprime, on ajoute');})();

  // ── 3. Classes ──
  const classes=(()=>{const o={fs:16,ht:30,gap:10,pad:8},A=ligne(72,[['Elle','circ','pronom'],['range','verbe','verbe'],['très','inv','adverbe'],['vite','inv','adverbe']],o),B=ligne(130,[['sa','det','déterminant'],['grande','adj','adjectif'],['chambre.','nom','nom commun']],o);
    return svg(182,fond(182)+r(0,0,340,62,'#EAF4FB')+r(0,54,340,8,'#D9B27C')+lit(24,44)+perso(176,58,'#B3563B')+`<path d="M196 30h14M198 38h14M196 46h14" stroke="${GRIS}" stroke-width="2"/>`+r(246,8,52,46,'#C79A66',S)+`<path d="M246 23H298M246 38H298" stroke="#4A4036" stroke-width="1.5"/>`+[[252,'#B3563B'],[259,'#2F5E9E'],[266,'#3A7D44']].map(([x,c])=>r(x,11,6,12,c)+r(x+18,26,6,12,c)).join('')+A.s+B.s,'Elle range très vite sa grande chambre, avec la classe de chaque mot');})();
  const variable=(()=>{const A=ligne(44,[['Je m’','nu'],['amus'+h('e'),'verbe'],['bien.','inv']],{fs:16,ht:30,gap:4,x:104}),B=ligne(118,[['Nous nous','nu'],['amus'+h('ons'),'verbe'],['bien.','inv']],{fs:16,ht:30,gap:4,x:84});
    return svg(206,fond(206)+carte(4,26,332,64)+carte(4,98,332,66)+perso(46,84,'#6A7FB5')+perso(26,158,'#6A7FB5')+perso(54,158,'#B3563B')+A.s+B.s+T(A.b[1].x-6,18,'il change',12,ROUGE)+T(A.b[2].x+28,18,'il ne change pas',12,C.inv[1])
      +T(170,186,'verbe : mot variable',12.5,ROUGE,'end')+T(182,186,'« bien » : mot invariable',12.5,C.inv[1],'start'),'Je m’amuse bien, nous nous amusons bien : le verbe change, bien ne change pas');})();
  const ferme=svg(150,fond(150)+carte(4,4,163,142,'#EEF6E6')+carte(173,4,163,142,'#FFF8E3')+r(5,76,161,12,'#CFE3B4')+maison(34,46,60,38,'#C9584A','#8A4A3A')+r(54,62,20,22,'#8A5E3A',S)+emoji(126,82,'🐄',28)+T(85,112,`une ${h('ferme')}`,17)+T(85,134,'nom',13,C.nom[1])
    +porte(262,88,1)+perso(224,90,'#6A7FB5')+T(254,112,`il ${h('ferme')} la porte`,15)+T(254,134,'verbe',13,C.verbe[1]),'Une ferme est un nom, il ferme la porte contient un verbe');

  // ── 4. Groupe nominal ──
  const chaine=svg(218,fond(218)+T(86,18,'masculin',13,C.nom[1])+T(254,18,'féminin',13,'#9A4F0E')+[[4,26,1,'le petit chat noir','#EAF2FC'],[173,26,1,`l${h('a')} petit${h('e')} cha${h('tte')} noir${h('e')}`,'#FFF4E8'],[4,122,3,`l${h('es')} petit${h('s')} chat${h('s')} noir${h('s')}`,'#EAF2FC'],[173,122,3,`l${h('es')} petit${h('es')} cha${h('ttes')} noir${h('es')}`,'#FFF4E8']]
    .map(([x,y,n,a,f])=>carte(x,y,163,90,f)+Array.from({length:n},(_,i)=>chat(x+82+(i-(n-1)/2)*44,y+56,.9)).join('')+T(x+82,y+78,a,n>1?12:13)).join(''),'Le petit chat noir, la petite chatte noire, les petits chats noirs, les petites chattes noires');
  const pluriel=svg(206,fond(206)+[['📕','un livre','+ s','des livre'+h('s')],['⛵','un bateau','+ x','des bateau'+h('x')],['🐴','un chev'+h('al'),'al → aux','des chev'+h('aux')],['🐭','une souris','rien','des souris']].map(([e,a,b,c],i)=>{const y=4+i*50;return carte(4,y,332,46)+emoji(62,y+23,e,20)+T(62,y+40,a,13)+fleche(108,y+23,128,y+23,GRIS,0,2)+r(132,y+11,68,24,'#FFE7A3','rx="5" stroke="#A87B0A"')+T(166,y+28,b,13)+fleche(204,y+23,224,y+23,GRIS,0,2)+[252,280,308].map(x=>emoji(x,y+23,e,20)).join('')+T(280,y+40,c,13);}).join(''),'Le pluriel de livre, bateau, cheval et souris');
  const feminin=svg(190,fond(190)+[['grand','grand'+h('e')],['lég'+h('er'),'lég'+h('ère')],['joy'+h('eux'),'joy'+h('euse')],['dans'+h('eur'),'dans'+h('euse')],['lec'+h('teur'),'lec'+h('trice')],['neu'+h('f'),'neu'+h('ve')],['bo'+h('n'),'bo'+h('nne')],['b'+h('eau'),'b'+h('elle')]].map(([a,b],i)=>{const x=i%2?173:4,y=4+Math.floor(i/2)*46;return carte(x,y,163,42)+T(x+40,y+26,a,14,'#2B2B3A')+fleche(x+72,y+21,x+90,y+21,'#6A6480',0,2)+T(x+125,y+26,b,14);}).join(''),'Huit mots au masculin puis au féminin');

  // ── 5. Verbe ──
  const morceaux=svg(198,fond(198)+r(64,6,88,20,C.adj[0],'rx="5"')+T(108,20,'radical',12.5)+r(176,6,100,20,C.verbe[0],'rx="5"')+T(226,20,'terminaison',12.5)
    +[['nous','chant','ons'],['ils','chant','aient'],['nous','pren','ons'],['ils','voul','aient']].map(([a,b,c],i)=>{const y=36+i*40;return T(52,y+22,a,15,GRIS,'end')+p(`M64 ${y}H152V${y+10}A7 7 0 0 1 152 ${y+24}V${y+34}H64Z`,C.adj[0],S)+T(110,y+23,b,17)+p(`M162 ${y}H276V${y+34}H162V${y+24}A7 7 0 0 0 162 ${y+10}Z`,C.verbe[0],S)+T(222,y+23,c,17);}).join('')+emoji(308,110,'🧩',26),'Quatre verbes coupés en radical et terminaison');
  const temps=svg(176,fond(176)+[['Passé','Hier,','je jouais','j’ai joué','#E3E0EC'],['Présent','Aujourd’hui,','je joue','','#FFF1C9'],['Futur','Demain,','je jouerai','','#DDF0D8']].map(([a,b,c,d,f],i)=>{const x=4+i*112,X=x+54;return r(x,4,108,112,f,'rx="8"')+T(X,24,a,14,ROUGE)+T(X,50,b,12.5,GRIS)+T(X,74,c,15)+(d?T(X,96,d,15):emoji(X,102,'⚽',18));}).join('')+axe(138)+[58,170,282].map((x,i)=>`<circle cx="${x}" cy="138" r="${i===1?8:6}" fill="${i===1?ROUGE:GRIS}"/>`).join('')+T(58,164,'avant',12,GRIS)+T(170,164,'maintenant',12,ROUGE)+T(282,164,'plus tard',12,GRIS),'Axe du temps : passé, présent, futur du verbe jouer');
  const accordV=(()=>{const A=ligne(66,[['Les enfants','nom'],['jou…','verbe']],{fs:16,ht:30,gap:8}),B=ligne(124,[['Ils','circ'],['jou'+h('ent'),'verbe']],{fs:16,ht:30,gap:8,x:A.b[0].x-20}),D=ligne(182,[['Les enfants','nom'],['jou'+h('ent'),'verbe']],{fs:16,ht:30,gap:8});
    return svg(222,fond(222)+r(0,48,340,8,'#CFE3B4')+perso(110,54,'#6A7FB5')+perso(150,54,'#B3563B')+perso(232,54,'#4F8A45')+emoji(192,53,'⚽',16)+A.s+fleche(A.b[0].x-4,98,B.b[0].x,121,GRIS,0,2)+T(A.b[0].x-14,114,'je remplace',11.5,GRIS,'end')+B.s+fleche(B.b[1].x,156,D.b[1].x-8,179,ROUGE,0,2)+T(D.b[1].x+16,172,'j’écris -ent',12,ROUGE,'start')+D.s,'Les enfants devient ils, donc on écrit jouent');})();

  // ── 6. Présent ──
  const utilPresent=svg(152,fond(152)+carte(4,4,163,144,'#FFF8E3')+carte(173,4,163,144,'#2F3557')+grand(86,92,1.5,perso(0,0,'#6A7FB5'))+emoji(86,82,'📖',24)+T(86,116,'Je lis.',16)+T(86,136,'maintenant',12.5,ROUGE)
    +[[192,24],[222,16],[318,20],[196,84],[320,88]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join('')+emoji(254,74,'🌍',42)+fleche(222,76,286,76,'#F2C230',-15,3)+T(254,116,'La Terre tourne.',15,'#fff')+T(254,136,'toujours vrai',12.5,'#FFD98A'),'Je lis maintenant ; la Terre tourne, c’est toujours vrai');
  const COUL=['#6A7FB5','#4F8A45','#B3563B'];
  // Six personnes : une personne ou plusieurs, puis radical + terminaison.
  const six=(l,alt,o={})=>svg(206,fond(206)+T(86,16,'singulier',12,GRIS)+T(254,16,'pluriel',12,GRIS)+l.map(([pr,a,b],i)=>{const x=i<3?4:173,y=24+(i%3)*60,c=COUL[i%3],L=ligne(y+24,[[a,'adj'],[b,'verbe']],{x:x+(i<3?o.g??52:o.d??66),fs:o.fs||16,ht:27,gap:0,pad:5});
    return carte(x,y,163,56)+(i<3?perso(x+24,y+51,c):[18,33,48].map(d=>perso(x+d,y+51,c)).join(''))+T(L.b[0].g,y+18,pr,14,'#2B2B3A','start')+L.s;}).join(''),alt);
  const sixPresent=six([['je','jou','e'],['tu','jou','es'],['il, elle, on','jou','e'],['nous','jou','ons'],['vous','jou','ez'],['ils, elles','jou','ent']],'Le verbe jouer au présent, aux six personnes');
  const astuces=svg(176,fond(176)+[['tu','-s','tu viens'],['nous','-ons','nous venons'],['vous','-ez','vous venez'],['ils, elles','-nt','elles viennent']].map(([a,b,c],i)=>{const x=i%2?173:4,y=4+Math.floor(i/2)*86;return carte(x,y,163,80)+T(x+42,y+34,a,15,C.nom[1])+fleche(x+78,y+29,x+98,y+29,GRIS,0,2)+r(x+104,y+13,50,32,C.verbe[0],S+' rx="6"')+T(x+129,y+35,b,17)+T(x+82,y+67,c.replace(b.slice(1)==='s'?/s$/:new RegExp(b.slice(1)+'$'),h(b.slice(1))),14);}).join(''),'Avec tu : s ; avec nous : ons ; avec vous : ez ; avec ils ou elles : nt');

  // ── 7. Futur ──
  const axeFutur=svg(140,fond(140)+r(84,54,226,16,'#CDEBC9','rx="8"')+axe(62)+`<circle cx="76" cy="62" r="8" fill="${ROUGE}"/>`+T(76,40,'aujourd’hui',12.5,ROUGE)+[[148,'demain'],[254,'la semaine prochaine']].map(([x,a])=>`<circle cx="${x}" cy="62" r="6" fill="#3A7D44"/>`+T(x,90,a,12.5,VERT)).join('')+T(204,26,'plus tard : le futur',13.5,VERT)+emoji(56,126,'⚽',22)+T(76,125,`Demain, je joue${h('rai')}.`,17,'#2B2B3A','start'),'Axe du temps : aujourd’hui, demain, la semaine prochaine');
  const sixFutur=six([['je','jouer','ai'],['tu','jouer','as'],['il, elle, on','jouer','a'],['nous','jouer','ons'],['vous','jouer','ez'],['ils, elles','jouer','ont']],'Le verbe jouer au futur : infinitif entier et terminaison',{g:48,d:67,fs:15});
  const dixFutur=svg(204,fond(204)+[['être','ser'],['avoir','aur'],['aller','ir'],['faire','fer'],['dire','dir'],['venir','viendr'],['voir','verr'],['prendre','prendr'],['pouvoir','pourr'],['vouloir','voudr']].map(([v,a],i)=>{const x=i<5?4:173,y=4+(i%5)*40;const pr=v==='avoir'||v==='aller'?'j’':'je';return carte(x,y,163,36)+T(x+6,y+23,v,11.5,GRIS,'start')+T(x+73,y+23,pr,13,'#2B2B3A','end')+ligne(y+6,[[a,'adj'],['ai','verbe']],{x:x+76,fs:13.5,ht:24,gap:0,pad:4}).s;}).join(''),'Les dix verbes à savoir au futur avec je');

  // ── 8. Imparfait ──
  const utilImp=svg(166,fond(166)+[['décrire','La forêt était','sombre.'],['une habitude','Chaque été, nous','allions à la mer.'],['ça durait','Il dormait.','']].map(([a,b,c],i)=>{const x=4+i*112;return carte(x,4,108,158)+T(x+54,24,a,13,ROUGE)+T(x+54,136,b,12)+T(x+54,152,c,12);}).join('')
    +r(8,32,100,86,'#2F4A52')+[[24,72],[50,62],[80,70],[93,64],[36,92],[68,92]].map(([x,y])=>r(x-3,y,6,118-y,'#2A221C')+`<circle cx="${x}" cy="${y-6}" r="15" fill="#1F3A2C"/>`).join('')
    +r(120,32,100,86,'#DDEFFA')+'<circle cx="202" cy="48" r="9" fill="#F2C230"/>'+r(120,66,100,26,'#5A9CC8')+r(120,92,100,26,'#F0DCA8')+grand(150,114,.8,perso(0,0,'#6A7FB5'))+grand(172,114,.8,perso(0,0,'#B3563B'))+emoji(200,112,'⛱️',20)
    +r(232,32,100,86,'#3A4468')+`<path d="M314 40a10 10 0 1 0 8 15a9 9 0 0 1 -8 -15" fill="#FFE9A8"/>`+grand(238,104,.8,lit(0,0))+`<circle cx="258" cy="86" r="8" fill="#E8BE98" stroke="#4A4036"/><path d="M250 84Q258 72 266 84Z" fill="#5A3A22"/>`+T(284,70,'z z z',13,'#fff'),'Trois emplois de l’imparfait : décrire, une habitude, une action qui durait');
  const recette=(()=>{const o={gap:0,fs:17,ht:30},A=ligne(10,[['nous','nu'],['pren','adj'],['ons','verbe']],{...o,x:130}),b=A.b,B=ligne(74,[['pren-','adj']],{...o,x:b[1].g}),D=ligne(140,[['je','nu'],['pren','adj'],['ais','verbe']],{...o,x:b[1].g-30});
    return svg(182,fond(182)+A.s+`<path d="M${b[2].g} 4V46" stroke="#2B2B3A" stroke-width="2" stroke-dasharray="4 3"/>`+emoji(b[2].g+1,64,'✂️',20)+B.s+fleche(B.b[0].x,108,B.b[0].x,137,GRIS,0,2)+T(B.b[0].x+14,126,'+ ais',14,ROUGE,'start')+D.s+num(1,20,25)+num(2,20,89)+num(3,20,155)+T(36,29,'présent',13,GRIS,'start')+T(36,93,'j’enlève -ons',13,GRIS,'start')+T(36,159,'imparfait',13,GRIS,'start'),'Nous prenons, pren-, je prenais');})();
  const sixImp=six([['je','jou','ais'],['tu','jou','ais'],['il, elle, on','jou','ait'],['nous','jou','ions'],['vous','jou','iez'],['ils, elles','jou','aient']],'Le verbe jouer à l’imparfait, aux six personnes');

  // ── 9. Passé composé ──
  const roue=(x,y)=>`<circle cx="${x}" cy="${y}" r="8" fill="${GRIS}"/><circle cx="${x}" cy="${y}" r="3" fill="#fff"/>`;
  const wagons=svg(210,fond(210)+[['j’','ai','joué','avoir'],['elle','est','allée','être']].map(([s,a,b,x],i)=>{const y=34+i*104;return T(48,y+28,s,17)+r(70,y,106,44,C.circ[0],S+' rx="5"')+T(123,y+29,a,19)+r(176,y+26,18,5,GRIS)+r(194,y,128,44,C.verbe[0],S+' rx="5"')+T(258,y+29,b,19)+[92,154,216,300].map(X=>roue(X,y+48)).join('')+r(62,y+57,266,3,'#8A84A3')+T(123,y-8,x+' au présent',12,'#8A6205')+T(258,y-8,'participe passé',12,ROUGE);}).join(''),'Un train à deux wagons : l’auxiliaire, puis le participe passé');
  const testPrendre=svg(170,fond(170)+[['J’ai …','pris','joué',h('é'),'#EFF8ED'],['Il faut …','prendre','jouer',h('er'),'#E3EDFA']].map(([a,b,c,d,f],i)=>{const x=i?173:4,X=x+82;return carte(x,4,163,162,f)+T(X,30,a,17)+T(X,58,`J’essaie « ${b} »`,12.5,GRIS)+ok(X,78)+T(X,106,a.replace('…',b),15)+fleche(X,112,X,130,ROUGE,0,2.5)+T(X,154,a.replace('…',c.slice(0,3)+d),18);}).join(''),'J’ai pris donc j’ai joué ; il faut prendre donc il faut jouer');
  const longs=(x,y)=>p(`M${x-9} ${y-40}Q${x-14} ${y-22} ${x-8} ${y-20}H${x+8}Q${x+14} ${y-22} ${x+9} ${y-40}Z`,'#5A3A22');
  const accordEtre=svg(192,fond(192)+[['Il est venu.',1,'#6A7FB5',''],[`Elle est venu${h('e')}.`,1,'#B3563B','l'],[`Ils sont venu${h('s')}.`,2,'#6A7FB5',''],[`Elles sont venu${h('es')}.`,2,'#B3563B','l']].map(([a,n,c,l],i)=>{const x=i%2?173:4,y=4+Math.floor(i/2)*94;const un=X=>(l?longs(X,y+62):'')+perso(X,y+62,c);return carte(x,y,163,90)+(n===1?un(x+82):un(x+62)+un(x+102))+T(x+82,y+81,a,15);}).join(''),'Il est venu, elle est venue, ils sont venus, elles sont venues');

  // ── 10. Homophones ──
  const aA=svg(178,fond(178)+[[`Il ${h('a')} un vélo.`,'Il avait un vélo.',1,'J’écris a.','#EFF8ED','🚲'],[`Il va ${h('à')} l’école.`,'Il va avait l’école.',0,'J’écris à.','#E3EDFA','🏫']].map(([a,b,k,c,f,e],i)=>{const x=i?173:4,X=x+82;return carte(x,4,163,170,f)+emoji(X,40,e,30)+T(X,66,a,15)+T(X,92,'J’essaie « avait » :',11.5,GRIS)+T(X,111,b,13)+(k?ok(X-38,130):non(X-38,130))+T(X-22,134,k?'ça marche':'impossible',12.5,k?VERT:ROUGE,'start')+T(X,162,c,15,VERT);}).join(''),'On remplace par avait pour choisir entre a et à');
  const ouOu=svg(146,fond(146)+carte(4,4,163,138,'#FFF8E3')+carte(173,4,163,138,'#E3EDFA')+emoji(48,58,'🥛',34)+T(86,54,h('ou'),17)+emoji(124,58,'💧',34)+T(86,92,`Du lait ${h('ou')} de l’eau ?`,14)+T(86,122,'= ou bien',14,VERT)
    +`<path d="M254 66V48M254 48L214 28M254 48L294 28" fill="none" stroke="#D9B27C" stroke-width="12"/>`+perso(254,74,'#6A7FB5')+maison(190,28,22,14)+grand(306,26,1.2,arbre(0,0))+T(254,98,`${h('Où')} vas-tu ?`,15)+T(254,122,'= un lieu',14,VERT),'Ou veut dire ou bien ; où avec un accent indique un lieu');
  const mer=svg(150,fond(150)+panneau(4,34,106,112,'#E3EDFA',r(8,8,90,58,'#CFE9F7')+r(8,36,90,30,'#4F92C4')+p('M8 42q8 -6 15 0t15 0t15 0t15 0t15 0t15 0','none','stroke="#fff" stroke-width="2"')+p('M40 34H68L62 44H46Z','#8A5E3A',S)+p('M53 32V12L68 30Z','#fff',S),'la '+h('mer'),'l’eau salée')
    +panneau(117,34,106,112,'#FFF1C9',perso(42,66,'#B3563B')+grand(70,66,.65,perso(0,0,'#4F8A45'))+emoji(60,20,'❤️',13),'la '+h('mère'),'la maman')
    +panneau(230,34,106,112,'#E4F3DC',r(14,22,46,44,'#EBD9B4',S)+p('M10 22L37 6L64 22Z','#B98A3E',S)+r(32,46,10,20,'#6B4A2B')+r(18,29,8,10,'#8EC5E8',S)+r(48,29,8,10,'#8EC5E8',S)+perso(82,66,'#3F4A66')+p('M75 42L88 60L91 56L79 39Z','#fff')+p('M75 42L88 60L89.5 58L77 40Z','#2F5E9E'),'le '+h('maire'),'de la ville')+T(170,22,'🔊 on entend le même son',13.5),'La mer, la mère et le maire se prononcent pareil');

  // ── 11. Sons et lettres ──
  const mbp=svg(176,fond(176)+['m','b','p'].map((l,i)=>{const x=88+i*82;return r(x-25,8,50,40,['#CFE0F7','#CDEBC9','#FFE7A3'][i],S+' rx="8"')+T(x,37,l,26);}).join('')+T(170,70,'devant ces lettres, j’écris m',14,ROUGE)
    +[['🦵','ja','m','be'],['⏰','te','m','ps'],['🍬','bo','n','bon']].map(([e,a,b,c],i)=>{const x=4+i*113;return carte(x,82,106,90,i===2?'#FDF1EF':'#fff')+emoji(x+53,116,e,26)+T(x+53,144,a+h(b)+c,18)+T(x+53,163,i===2?'exception':`${b} devant ${c[0]}`,12,i===2?ROUGE:GRIS);}).join(''),'Devant m, b et p, on écrit m : jambe, temps ; exception : bonbon');
  const lettreC=svg(198,fond(198)+[['c + e, i, y','[s]',`${h('ce')}rise`,'🍒','#E3EDFA','son « s »'],['c + a, o, u','[k]',`${h('ca')}fé`,'☕','#FFF1C9','son « k »'],['ç + a, o, u','[s]',`le${h('ço')}n`,'📚','#E3EDFA','son « s »']].map(([a,,m,e,f,s],i)=>{const y=4+i*64;return carte(4,y,332,60,f)+T(66,y+36,a,17)+fleche(128,y+30,150,y+30,GRIS,0,2.5)+T(192,y+36,s,15,ROUGE)+emoji(252,y+39,e,24)+T(300,y+36,m,16);}).join(''),'La lettre c : cerise, café, leçon');
  const muettes=svg(196,fond(196)+[['gran'+h('d'),'gran'+h('d')+'e'],['peti'+h('t'),'peti'+h('t')+'e'],['un chan'+h('t'),'chan'+h('t')+'er'],['le bor'+h('d'),'bor'+h('d')+'er']].map(([a,b],i)=>{const y=4+i*48;return carte(4,y,332,44)+emoji(22,y+29,'🤫',18)+T(86,y+28,a,17)+fleche(206,y+24,138,y+24,'#3A7D44',0,2.5)+T(172,y+16,'m’aide',12,VERT)+T(252,y+28,b,17)+emoji(316,y+29,'🔊',18);}).join(''),'Quatre mots avec une lettre muette et le mot qui aide à la trouver');

  // ── 12. Dictionnaire et sens ──
  const alphabet=svg(190,fond(190)+r(6,140,328,10,'#8A5E3A',S)+['bag'+'|ue','bal'+'|le','ban'+'|c','bat'+'|eau','bol'].map((m,i)=>{const x=10+i*65,c=['#CFE0F7','#CDEBC9','#FFE7A3','#F9CFC8','#E2D0F5'][i],mot=m.replace('|','');const k=i<4?2:1;return r(x,24,60,116,c,S+' rx="3"')+r(x,34,60,4,'#4A4036','opacity=".35"')+r(x,126,60,4,'#4A4036','opacity=".35"')+T(x+30,72,mot.slice(0,k)+h(mot[k])+mot.slice(k+1),15)+T(x+30,110,mot[k],24,ROUGE);}).join('')+accolade(12,263,156,GRIS)+T(137,180,'3e lettre : g, l, n, t',13,GRIS)+accolade(272,328,156,GRIS)+T(299,180,'puis bo',13,GRIS),'Les mots bague, balle, banc, bateau, bol rangés comme des livres');
  const pieces=svg(234,fond(234)+T(170,18,'une feuille',14,ROUGE)+panneau(4,24,163,86,'#E4F3DC',p('M52 50Q52 14 106 10Q112 48 72 58Q60 60 52 50Z','#4F9A4A',S)+'<path d="M44 62Q70 40 98 18" fill="none" stroke="#2F6239" stroke-width="2.5"/>','d’arbre')
    +panneau(173,24,163,86,'#E3EDFA',p('M60 6H94L104 16V62H60Z','#fff',S)+'<path d="M67 22H97M67 30H97M67 38H97M67 46H88" stroke="#8EA6C8" stroke-width="2"/>','de papier')+T(170,130,'une pièce',14,ROUGE)
    +panneau(4,138,106,92,'#FFF8E3','<circle cx="53" cy="38" r="25" fill="#F2C230" stroke="#4A4036" stroke-width="1.5"/><circle cx="53" cy="38" r="19" fill="none" stroke="#A87B0A" stroke-width="1.5"/>'+T(53,46,'1',22,'#7A5A06'),'de monnaie')
    +panneau(117,138,106,92,'#EAF4FB',r(10,8,86,58,'#FBF3DF',S)+r(10,56,86,10,'#D9B27C',S)+r(18,16,20,18,'#8EC5E8',S)+grand(46,56,.44,lit(0,0))+r(20,42,16,4,'#8A5E3A')+r(22,46,3,12,'#8A5E3A')+r(31,46,3,12,'#8A5E3A'),'de la maison')
    +panneau(230,138,106,92,'#F8E1E1',r(10,8,86,58,'#5A3A4A',S)+r(10,56,86,10,'#C79A66',S)+p('M10 8H36Q34 38 16 56H10Z','#C5352B',S)+p('M96 8H70Q72 38 90 56H96Z','#C5352B',S)+grand(53,58,.72,perso(0,0,'#6A7FB5','couronne')),'de théâtre'),'Deux sens du mot feuille et trois sens du mot pièce');
  const inonde=(()=>{const piece=(x,s)=>r(x+10,30,143,86,'#F3E6CC',S)+s;
    return svg(184,fond(184)+carte(4,4,163,176,'#E3EDFA')+carte(173,4,163,176,'#FFF8E3')+T(86,22,'sens propre',13,ROUGE)+T(254,22,'sens figuré',13,ROUGE)
      +r(14,30,143,86,'#BDB6AA',S)+p('M14 30H62V42H50V54H38V66H26V78H14Z','#8E8E94',S)+r(14,84,143,32,'#4F92C4')+p('M14 84q9 -6 18 0t18 0t18 0t18 0t18 0t18 0t17 0t18 0','none','stroke="#fff" stroke-width="2"')+r(98,66,26,24,'#B98A3E',S)
      +r(183,30,143,86,'#FFF3C4',S)+p('M232 44H276L322 115H196Z','#FFE58A')+r(232,36,44,38,'#CFE9F7',S)+'<circle cx="254" cy="55" r="11" fill="#F2B530"/>'+'<path d="M254 36V74M232 55H242M266 55H276" stroke="#4A4036" stroke-width="1.5"/>'+r(290,88,26,5,'#8A5E3A')+r(292,93,4,20,'#8A5E3A')+r(310,93,4,20,'#8A5E3A')
      +T(86,136,'L’eau inonde la cave.',13)+T(86,162,'L’eau entre partout.',12,GRIS)+T(254,136,'Le soleil inonde la pièce.',12.5)+T(254,162,'La lumière entre partout.',12,GRIS),'L’eau inonde la cave, le soleil inonde la pièce');})();

  // ── 13. Familles de mots ──
  const dent=svg(206,fond(206,'#EAF4FB')+[[76,42],[264,42],[76,164],[264,164]].map(([x,y])=>`<path d="M170 100L${x} ${y}" stroke="#6A7FB5" stroke-width="4"/>`).join('')+p('M132 66Q140 50 170 60Q200 50 208 66Q216 92 202 118Q196 152 188 152Q180 150 178 128Q170 118 162 128Q160 150 152 152Q144 152 138 118Q124 92 132 66Z','#fff',S)+T(170,96,'dent',20,ROUGE)+T(170,112,'radical',11.5,GRIS)
    +[[70,42,h('dent')+'iste'],[270,42,h('dent')+'aire'],[70,164,h('dent')+'ifrice'],[270,164,'é'+h('dent')+'é']].map(([x,y,a])=>r(x-56,y-18,112,36,'#fff',S+' rx="10"')+T(x,y+6,a,18)).join(''),'Le mot dent au centre, et sa famille : dentiste, dentaire, dentifrice, édenté');
  const prefixes=svg(188,fond(188)+carte(4,4,106,180,'#E3EDFA')+carte(117,4,106,180,'#FFF1C9')+carte(230,4,106,180,'#F6E6DA')
    +[[22,20],[40,14],[58,22],[76,14],[92,20]].map(([x,y])=>`<path d="M${x} ${y}l-3 10" stroke="#2F5E9E" stroke-width="3" stroke-linecap="round"/>`).join('')+p('M20 74Q24 40 57 40Q90 40 94 74Q86 66 76 74Q66 66 57 74Q48 66 38 74Q28 66 20 74Z','#B3563B',S)+`<path d="M57 72V102Q57 110 65 106" fill="none" stroke="#4A4036" stroke-width="3"/>`
    +'<circle cx="170" cy="22" r="10" fill="#F2B530"/><path d="M152 22H144M196 22H188M157 33L151 38M183 33L189 38" stroke="#F2B530" stroke-width="3" stroke-linecap="round"/>'+p('M132 76Q138 46 170 46Q202 46 208 76Z','#4F8A45',S)+p('M156 76Q158 52 170 46Q182 52 184 76Z','#fff',S)+r(168.5,76,3,34,'#8A5E3A')+r(140,109,60,4,'#E0C98A')
    +'<g fill="none" stroke="#4A4036" stroke-width="2.5"><circle cx="258" cy="84" r="17"/><circle cx="308" cy="84" r="17"/><path d="M258 84L270 58H298L280 84H258M270 58L280 84M294 50L308 84M264 54H276M290 50H302"/></g>'+r(299,92,20,17,'#F2C230',S+' rx="3"')+'<path d="M303 92V86a6 6 0 0 1 12 0V92" fill="none" stroke="#4A4036" stroke-width="2.5"/>'
    +[[57,'para','pluie','protège','de la pluie'],[170,'para','sol','protège','du soleil'],[283,'anti','vol','contre','le vol']].map(([x,a,b,c,d])=>ligne(122,[[a,'circ'],[b,'adj']],{cx:x,fs:14,ht:26,gap:0,pad:4}).s+T(x,163,c,12,GRIS)+T(x,177,d,12,GRIS)).join(''),'Parapluie, parasol et antivol : le préfixe et le radical');
  const suffixes=svg(210,fond(210)+[['maison','maisonn'+h('ette'),'une petite maison'],['jardin','jardin'+h('ier'),'un métier'],['laver','lav'+h('able'),'on peut le laver']].map(([a,b,c],i)=>{const y=4+i*69;return carte(4,y,332,65)+T(104,y+39,a,16)+fleche(146,y+34,170,y+34,GRIS,0,2.5)+T(232,y+30,b,17)+T(232,y+52,c,12,GRIS);}).join('')
    +maison(22,34,40,28)+maison(306,40,15,11)+r(12,118,54,14,'#8A5E3A')+[18,30,42,54].map(x=>`<path d="M${x+2} 118V104M${x+2} 110q-6 -2 -6 -7q6 0 6 7q6 -1 6 -7" fill="#4F8A45" stroke="#4F8A45" stroke-width="2"/>`).join('')+grand(318,134,.95,perso(0,0,'#4F8A45','chapeau'))+emoji(40,186,'🧼',28)+emoji(312,186,'👕',28),'Maisonnette, jardinier et lavable : le suffixe change le mot');

  // ── 14. Relations ──
  const tasse=(x,n)=>p(`M${x-26} 70H${x+26}L${x+20} 108H${x-20}Z`,'#fff',S)+p(`M${x+25} 76Q${x+40} 80 ${x+23} 96`,'none','stroke="#4A4036" stroke-width="3"')+`<ellipse cx="${x}" cy="70" rx="26" ry="6" fill="#A3683A" stroke="#4A4036" stroke-width="1.5"/>`+Array.from({length:n},(_,i)=>`<path d="M${x+(i-(n-1)/2)*13} 58q-6 -8 0 -15t0 -15" fill="none" stroke="#8A84A3" stroke-width="3" stroke-linecap="round"/>`).join('');
  const intensite=svg(182,fond(182)+[[58,1,'tiède','#FFF1C9'],[170,2,'chaud','#FFD9A8'],[282,3,'brûlant','#F7B0A0']].map(([x,n,a,c])=>r(x-54,4,108,138,c,'rx="8"')+tasse(x-3,n)+T(x,132,a,17)).join('')+fleche(12,156,328,156,ROUGE,0,4)+T(58,176,'moins fort',12.5,GRIS)+T(282,176,'plus fort',12.5,ROUGE),'Trois tasses : tiède, chaud, brûlant');
  const boites=svg(206,fond(206)+r(6,6,328,194,'#E3EDFA',S+' rx="14"')+T(170,26,'animal',16,C.nom[1])+r(18,36,186,154,'#FFF1C9',S+' rx="12"')+T(111,56,'chien',16,'#8A6205')+[[64,'caniche','#F4F0E8',1],[157,'labrador','#E2B868',0]].map(([x,a,c,k])=>r(x-41,66,82,112,'#fff',S+' rx="8"')+T(x,170,a,15)
      +(k?[[-15,0,9],[-9,-12,8],[9,-12,8],[15,0,9],[0,-18,10]].map(([dx,dy,q])=>`<circle cx="${x+dx}" cy="${112+dy}" r="${q}" fill="${c}" stroke="#4A4036" stroke-width="1.5"/>`).join('')+`<circle cx="${x}" cy="114" r="15" fill="${c}" stroke="#4A4036" stroke-width="1.5"/>`:p(`M${x-16} 98Q${x-30} 98 ${x-24} 124Q${x-16} 126 ${x-14} 108ZM${x+16} 98Q${x+30} 98 ${x+24} 124Q${x+16} 126 ${x+14} 108Z`,'#B98A3E',S)+p(`M${x-18} 106Q${x-16} 90 ${x} 90Q${x+16} 90 ${x+18} 106Q${x+18} 134 ${x} 136Q${x-18} 134 ${x-18} 106Z`,c,S))
      +`<circle cx="${x-6}" cy="109" r="2.2" fill="#2B2B3A"/><circle cx="${x+6}" cy="109" r="2.2" fill="#2B2B3A"/><ellipse cx="${x}" cy="118" rx="4" ry="3" fill="#2B2B3A"/>`).join('')+emoji(268,92,'🐈',34)+emoji(268,138,'🐎',34)+T(268,170,'d’autres animaux',12.5,GRIS),'Le mot animal contient le mot chien, qui contient caniche et labrador');
  const niveaux=svg(216,fond(216)+[['familier','T’as vu ma bagnole ?','avec ses copains','#FFE7A3','#4F8A45',''],['courant','Est-ce que tu as vu ma voiture ?','en classe','#CFE0F7','#6A7FB5',''],['soutenu','Avez-vous vu mon automobile ?','dans certains livres','#E2D0F5','#3F4A66','chapeau']].map(([n,a,b,f,c,t],i)=>{const y=4+i*70;return carte(4,y,332,66)+grand(28,y+61,.95,perso(0,0,c,t))+bulle(60,y+7,268,28,f)+T(194,y+26,a,14)+T(60,y+54,n,14,ROUGE,'start')+T(136,y+54,b,12.5,GRIS,'start');}).join(''),'La même question en langage familier, courant et soutenu');

  // ── 15. Compréhension ──
  const reprises=(()=>{const o={fs:14,ht:26,gap:2,pad:5,x:78},A=ligne(10,[['Un renard','circ'],['arrive.','nu']],o),B=ligne(46,[['Il','circ'],['a faim.','nu']],o),D=ligne(82,[['L’animal','circ'],['voit','nu'],['une poule','nom']],o),E=ligne(118,[['et','nu'],['la','nom'],['suit.','nu']],o);
    return svg(156,fond(156,'#EEF6E6')+emoji(34,70,'🦊',38)+emoji(308,124,'🐔',36)+A.s+B.s+D.s+E.s+[A,B].map(l=>fleche(l===A?74:74,l.b[0].y+13,58,l===A?44:57,'#A87B0A',0,2)).join('')+fleche(74,95,56,74,'#A87B0A',0,2)+fleche(D.b[2].d+2,98,290,108,C.nom[1],0,2)+`<path d="M${E.b[1].x} 145V151H296" fill="none" stroke="${C.nom[1]}" stroke-width="2"/>`+fleche(296,151,304,136,C.nom[1],0,2),'Un renard, il, l’animal désignent le renard ; une poule et la désignent la poule');})();
  const inference=svg(214,fond(214)+carte(4,4,332,72,'#FFF8E3')+T(170,24,'« L’enfant enfila ses bottes',14)+T(170,42,'et prit son parapluie. »',14)+T(44,54,'👢',24)+emoji(296,54,'☂️',24)+T(170,66,'indices : bottes, parapluie',12,ROUGE)
    +T(170,92,'+',18,GRIS)+carte(4,98,332,34,'#E3EDFA')+emoji(26,122,'💭',18)+T(182,120,'Je sais : ils servent quand il pleut.',14)+fleche(170,136,170,152,ROUGE,0,3)
    +r(4,156,332,54,'#9DB2C4','rx="8"')+[[20,164],[44,182],[66,166],[276,182],[298,164],[322,178]].map(([x,y])=>`<path d="M${x} ${y}l-5 16" stroke="#2F5E9E" stroke-width="3" stroke-linecap="round"/>`).join('')+r(78,166,184,34,'#fff','rx="8"')+T(170,188,'Il pleut sûrement.',17),'Des indices et ce que je sais permettent de deviner qu’il pleut');
  const bateau=svg(196,r(0,0,340,196,'#DDEFFA')+r(0,150,340,46,'#4F92C4')+p('M272 150Q286 124 304 134Q322 120 340 132V150Z','#7FA35E')+p('M34 112H238L214 166H62Z','#8A5E3A',S)+r(34,106,206,8,'#B98A3E',S)+r(134,22,6,86,'#6B4A2B',S)+p('M142 32Q196 56 142 92Z','#fff',S)+emoji(137,24,'🐦',20)+p('M0 158q14 -8 28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0','none','stroke="#fff" stroke-width="2.5"')
    +grand(88,106,.9,perso(0,0,'#4F8A45','bonnet'))+[72.5,103.5].map(x=>`<circle cx="${x+(x<88?3.5:-3.5)}" cy="98" r="4.5" fill="#C5352B" stroke="#4A4036"/>`).join('')+perso(208,106,'#3F4A66','chapeau','#E8BE98','#D8D4E6')+p('M200 72Q208 88 216 72Q214 84 208 84Q202 84 200 72Z','#D8D4E6')+num(1,62,68)+num(2,232,84)+num(3,160,18)+num(4,304,112),'Un bateau avec le mousse, le capitaine, un oiseau sur le mât et la terre');

  // ── 16. Écriture ──
  const abri=(x,y,k=1)=>grand(x,y,k,'<ellipse cx="-16" cy="0" rx="6" ry="4" fill="#6FA35E"/><ellipse cx="14" cy="0" rx="6" ry="4" fill="#6FA35E"/>'+p('M-26 -3Q-24 -30 0 -30Q24 -30 26 -3Z','#A3783A',S)+'<path d="M-9 -29L-12 -3M9 -29L12 -3M-23 -16H23" stroke="#6B4A2B" stroke-width="1.5"/>');
  const tortue=(x,y,k=1)=>grand(x,y,k,p('M20 -8Q34 -24 42 -20Q50 -14 42 -8Q34 -4 22 -3Z','#8CC07A',S)+'<circle cx="42" cy="-15" r="1.8" fill="#2B2B3A"/>')+abri(x,y,k);
  const nuage=(x,y)=>p(`M${x-22} ${y}Q${x-30} ${y-14} ${x-14} ${y-15}Q${x-6} ${y-28} ${x+8} ${y-18}Q${x+28} ${y-18} ${x+22} ${y}Z`,'#8A93A3',S);
  const soleil=(x,y)=>`<circle cx="${x}" cy="${y}" r="10" fill="#F2B530"/>`+Array.from({length:8},(_,i)=>`<path d="M${x} ${y-13}V${y-18}" stroke="#F2B530" stroke-width="3" transform="rotate(${i*45} ${x} ${y})"/>`).join('');
  const recit=svg(250,fond(250)+[['le début','Un matin,','elle sort.','#EAF4FB'],['les actions','D’abord,','elle mange.','#EAF4FB'],['le problème','Soudain,','il pleut.','#C3CEDA'],['la fin','Enfin,','le soleil revient.','#EAF4FB']].map(([a,b,c,f],i)=>{const x=i%2?173:4,y=4+Math.floor(i/2)*124;return carte(x,y,163,118)+r(x+4,y+4,155,74,f)+r(x+4,y+66,155,12,'#B9D69A')+r(x+4,y+4,86,17,'#fff','rx="4"')+T(x+47,y+17,a,12,GRIS)+T(x+82,y+94,b,14,ROUGE)+T(x+82,y+110,c,13.5);}).join('')
    +maison(20,54,26,18)+tortue(96,76,.95)+tortue(226,76,.95)+emoji(286,74,'🥬',22)+nuage(124,156)+[[104,162],[118,164],[132,162],[146,164]].map(([x,y])=>`<path d="M${x} ${y}l-4 12" stroke="#2F5E9E" stroke-width="2.5" stroke-linecap="round"/>`).join('')+abri(84,200,.95)+soleil(304,160)+tortue(240,200,.95),'L’histoire de la tortue en quatre images : début, actions, problème, fin');
  const ecrireDialogue=svg(174,fond(174)+emoji(42,48,'🐭',32)+bulle(70,12,122,42)+T(131,30,'As-tu vu mon',12.5)+T(131,46,'fromage ?',12.5)+emoji(308,48,'🐱',32)+`<g transform="translate(340 0) scale(-1 1)">${bulle(68,18,44,28)}</g>`+T(250,37,'Non.',13)
    +r(8,66,324,104,'#FFFEF8',S)+`<path d="M8 96H332M8 128H332M8 160H332" stroke="#CFE0F7" stroke-width="1.5"/>`+T(62,91,`La souris demande ${h(':')} ${h('«')} As-tu vu`,14,'#2B2B3A','start')+T(62,123,'mon fromage ?',14,'#2B2B3A','start')+T(62,155,`${h('–')} Non, répond le chat. ${h('»')}`,14,'#2B2B3A','start')+num(1,182,110)+num(2,22,150)+num(3,46,150)+num(4,253,150),'Un dialogue entre la souris et le chat, écrit avec sa ponctuation');
  const lettre=svg(214,fond(214,'#EFEBFA')+r(22,8,262,198,'#FFFEF8',S)+T(272,32,'Samedi 5 juin',13,'#2B2B3A','end')+T(38,58,'Chère mamie,',14,'#2B2B3A','start')+T(38,86,'Je suis très heureux.',13.5,'#2B2B3A','start')+T(38,106,'J’ai appris à nager !',13.5,'#2B2B3A','start')+T(38,126,'Maintenant, je plonge.',13.5,'#2B2B3A','start')+T(38,154,'À bientôt.',14,'#2B2B3A','start')+T(272,186,'Ton petit-fils',14,'#2B2B3A','end')+emoji(226,122,'🏊',26)
    +[[28],[53],[102],[149],[181]].map(([y],i)=>`<path d="M${i===1?142:i===3?118:276} ${y}H302" stroke="#B3261E" stroke-width="1.5" stroke-dasharray="3 3"/>`+num(i+1,314,y)).join(''),'Une lettre avec la date, le bonjour, le message, la formule de fin et la signature');

  // ── 17. Types de textes ──
  const herisson=(x,y,k=1)=>grand(x,y,k,p('M-26 0L-30 -6L-25 -8L-29 -15L-22 -15L-24 -23L-16 -21L-15 -29L-8 -25L-4 -32L2 -26L8 -30L10 -22L17 -23L16 -15Q22 -8 20 0Z','#7A5A3A',S)+p('M12 -16Q24 -18 36 -4Q34 0 14 0Q8 -8 12 -16Z','#E8C79A',S)+'<circle cx="22" cy="-9" r="2" fill="#2B2B3A"/><circle cx="35" cy="-4" r="2.6" fill="#2B2B3A"/>'+r(-14,0,6,4,'#E8C79A')+r(8,0,6,4,'#E8C79A'));
  const troisTextes=svg(252,fond(252)+[['narratif','Il raconte une histoire.','Un soir, un petit hérisson','perdit son chemin.'],['informatif','Il donne des informations.','Le hérisson est','un mammifère.'],['prescriptif','Il dit quoi faire.','Posez un tas de feuilles','au fond du jardin.']].map(([a,b,c,d],i)=>{const y=4+i*82;return carte(4,y,332,78)+T(130,y+20,a,14.5,ROUGE,'start')+T(130,y+35,b,12,GRIS,'start')+T(130,y+55,c,12.5,'#2B2B3A','start')+T(130,y+70,d,12.5,'#2B2B3A','start');}).join('')
    +r(10,10,110,66,'#3A4468')+r(10,62,110,14,'#3F6A45')+'<path d="M100 16a9 9 0 1 0 8 14a8 8 0 0 1 -8 -14" fill="#FFE9A8"/>'+herisson(54,64,.85)+T(96,54,'?',20,'#fff')
    +r(10,92,110,66,'#FFFEF8',S)+herisson(56,150,.85)+'<path d="M50 126L68 108" stroke="#B3261E" stroke-width="1.5"/>'+T(84,106,'piquants',11.5,ROUGE)
    +r(10,174,110,66,'#DDF0D8')+r(10,228,110,12,'#B9D69A')+p('M18 230Q24 204 46 202Q70 204 74 230Z','#C77D3A',S)+'<path d="M28 222l8 -6M44 214l8 4M54 226l8 -6M38 226l6 -4" stroke="#7A4A1E" stroke-width="2.5" stroke-linecap="round"/>'+perso(98,232,'#4F8A45'),'Le hérisson dans un récit, dans un documentaire et dans un conseil');
  const poeme=svg(180,fond(180,'#FFFDF3')+[['La pluie danse sur le t',h('oit'),',',0],['Elle chante rien que pour m',h('oi'),'.',0],['Le vent frappe à la fen',h('être'),',',1],['Il veut entrer, peut-',h('être'),'.',1]].map(([a,b,c,k],i)=>{const y=34+i*32;return r(8,y-19,258,28,k?'#E3EDFA':'#FFE7A3','rx="6"')+T(18,y,a+b+c,14,'#2B2B3A','start');}).join('')+[[0,'#A87B0A'],[1,'#2F5E9E']].map(([k,c])=>`<path d="M270 ${29+k*64}H284V${61+k*64}H270" fill="none" stroke="${c}" stroke-width="3" ${k?'stroke-dasharray="5 3"':''}/>`+T(311,50+k*64,'rime',13,c)).join('')+T(137,166,'1 ligne = 1 vers · 4 vers = 1 strophe',13,GRIS),'Une strophe de quatre vers avec ses rimes');
  const theatre=svg(220,fond(220)+r(8,6,324,106,'#5A3A4A',S)+r(8,98,324,14,'#C79A66',S)+p('M8 6H74Q70 66 30 98H8Z','#C5352B',S)+p('M332 6H266Q270 66 310 98H332Z','#C5352B',S)+perso(112,106,'#6B3FA0','couronne')+longs(228,106)+perso(228,106,'#3A7D44','couronne')+emoji(170,104,'🍽️',20)+T(112,40,'😠',18)
    +r(8,120,324,94,'#FFFEF8',S)+T(42,146,h('LE ROI').replace(' text-decoration="underline"','')+' (en colère) :',14,'#2B2B3A','start')+T(42,166,'Qui a mangé mon gâteau ?',14,'#2B2B3A','start')+T(42,198,h('LA REINE').replace(' text-decoration="underline"','')+' : Ce n’est pas moi !',14,'#2B2B3A','start')+num(1,25,141)+num(2,196,141)+num(3,236,162),'Une scène de théâtre avec un roi et une reine, et le texte de la pièce');

  // ── 18. Culture littéraire ──
  const labyrinthe=(()=>{const mur=(x,y,w,ht,g)=>{const m=y+ht/2;return g?`M${x} ${m-12}V${y}H${x+w}V${y+ht}H${x}V${m+12}`:`M${x+w} ${m-12}V${y}H${x}V${y+ht}H${x+w}V${m+12}`;};
    return svg(216,fond(216,'#F6EBD3')+`<path d="${mur(70,10,240,172,1)}${mur(102,38,176,116,0)}${mur(134,66,112,60,1)}" fill="none" stroke="#8B6B4A" stroke-width="7" stroke-linecap="square"/>`+`<path d="M52 96H86V24H294V96H262V52H118V96H150" fill="none" stroke="${ROUGE}" stroke-width="2.5" stroke-dasharray="5 5"/>`+fleche(144,96,164,96,ROUGE,0,2.5)+emoji(196,104,'🐂',34)+perso(32,120,'#2F5E9E')+T(36,144,'Thésée',13,C.nom[1])+T(190,206,'Le Minotaure est dans le labyrinthe.',13.5),'Thésée entre dans le labyrinthe du Minotaure');})();
  const fins=(()=>{const loup=(x,y)=>emoji(x,y,'🐺',34);const fille=(x,y)=>p(`M${x-11} ${y-27}Q${x-13} ${y-52} ${x} ${y-53}Q${x+13} ${y-52} ${x+11} ${y-27}Z`,'#C5352B',S)+perso(x,y,'#C5352B')+p(`M${x-10} ${y-36}Q${x-9} ${y-50} ${x} ${y-50}Q${x+9} ${y-50} ${x+10} ${y-36}Q${x+5} ${y-44} ${x} ${y-44}Q${x-5} ${y-44} ${x-10} ${y-36}Z`,'#C5352B',S);
    return svg(222,fond(222)+fille(140,66)+loup(198,62)+T(170,86,'Le Petit Chaperon rouge',14,ROUGE)+fleche(120,92,90,110,GRIS,0,2.5)+fleche(220,92,250,110,GRIS,0,2.5)+carte(4,114,163,104,'#E3E0EC')+carte(173,114,163,104,'#E4F3DC')+T(86,133,'chez Perrault',13.5)+loup(86,174)+T(86,192,'Le loup la mange.',12.5)+T(86,208,'L’histoire s’arrête.',12.5)+T(254,133,'chez les Grimm',13.5)+grand(234,191,.85,fille(0,0))+grand(274,191,.85,perso(0,0,'#4F8A45','chapeau'))+T(254,208,'Un chasseur la sauve.',12.5),'Une même histoire, deux fins : Perrault et les frères Grimm');})();

  // ── 19. Mots par thème ──
  const foret=svg(206,r(0,0,340,206,'#DDEFFA')+r(0,70,340,136,'#CFE3B4')+p('M0 30Q60 14 130 30Q196 22 204 70V206H0Z','#B5D3A4')+Array.from({length:30},(_,i)=>{const c=i%6,l=Math.floor(i/6);return [18+c*30+(l%2)*12,52+l*30];}).filter(([x,y])=>x<190&&!(x>74&&x<116&&y>130)).map(([x,y])=>grand(x,y,1.35,arbre(0,0))).join('')
    +p('M340 168Q230 190 118 176Q92 170 94 146','none','stroke="#E2CFA3" stroke-width="14"')+`<path d="M204 62V200" stroke="#B3261E" stroke-width="3" stroke-dasharray="7 5"/>`+perso(146,190,'#6A7FB5')+fleche(128,166,104,158,ROUGE,0,2.5)
    +[[240,112],[270,104],[300,114]].map(([x,y])=>r(x-7,y-8,14,10,'#8A5E3A',S)+`<ellipse cx="${x}" cy="${y-8}" rx="7" ry="3" fill="#E0B98A" stroke="#4A4036"/>`).join('')+perso(318,152,'#B3563B')+emoji(298,142,'🪓',18)
    +num(1,48,98)+num(2,204,44)+num(3,116,136)+num(4,270,76),'Une forêt dense, sa lisière, un marcheur qui s’enfonce et un terrain défriché');
  const visage=(x,y,c,b,s='')=>`<circle cx="${x}" cy="${y}" r="27" fill="${c}" stroke="#4A4036" stroke-width="1.5"/>`+b(x,y)+s;
  const yeux=(x,y,q=3.5)=>`<circle cx="${x-10}" cy="${y-5}" r="${q}" fill="#2B2B3A"/><circle cx="${x+10}" cy="${y-5}" r="${q}" fill="#2B2B3A"/>`;
  const emotions=svg(190,fond(190)+[['la peur','une peur bleue','avoir très peur','#CFE0F7'],['la joie','être aux anges','être très heureux','#FFF1C9'],['la colère','voir rouge','se mettre en colère','#F9CFC8']].map(([a,b,c,f],i)=>{const x=4+i*112;return r(x,4,108,182,f,'rx="8"')+T(x+54,24,a,15,ROUGE)+r(x+3,106,102,70,'#fff','rx="6"')+T(x+54,126,b,12.5)+T(x+54,146,'=',13,GRIS)+T(x+54,165,c,10.5,GRIS);}).join('')
    +visage(58,66,'#A9CDEE',(x,y)=>`<circle cx="${x-10}" cy="${y-5}" r="7" fill="#fff" stroke="#4A4036"/><circle cx="${x+10}" cy="${y-5}" r="7" fill="#fff" stroke="#4A4036"/>`+yeux(x,y,2.5)+`<ellipse cx="${x}" cy="${y+14}" rx="6" ry="7" fill="#4A4036"/><path d="M${x-17} ${y-17}L${x-7} ${y-20}M${x+17} ${y-17}L${x+7} ${y-20}" stroke="#4A4036" stroke-width="2.5"/>`)
    +visage(170,66,'#FFD76A',(x,y)=>yeux(x,y)+`<path d="M${x-14} ${y+6}Q${x} ${y+24} ${x+14} ${y+6}Z" fill="#fff" stroke="#4A4036" stroke-width="2"/>`)
    +visage(282,66,'#EE8475',(x,y)=>yeux(x,y)+`<path d="M${x-18} ${y-17}L${x-5} ${y-10}M${x+18} ${y-17}L${x+5} ${y-10}M${x-11} ${y+16}Q${x} ${y+6} ${x+11} ${y+16}" fill="none" stroke="#2B2B3A" stroke-width="3" stroke-linecap="round"/>`),'Trois visages : la peur, la joie, la colère, avec une expression pour chacun');

  // ── 20. Copie, dictée, relecture ──
  const copier=(()=>{const L=ligne(10,[['Le petit renard','circ'],['traverse la forêt','nom'],['avant la nuit.','adj']],{fs:12.5,ht:28,gap:5,pad:5}),b=L.b;
    return svg(186,fond(186)+L.s+b.map((q,i)=>num(i+1,q.x,54)).join('')+[['👀','je lis','un groupe'],['🧠','je le garde','en tête'],['✏️','je l’écris',''],['🔍','je vérifie','']].map(([e,a,c],i)=>{const x=46+i*83;return `<circle cx="${x}" cy="102" r="24" fill="#fff" stroke="#6A7FB5" stroke-width="2.5"/>`+emoji(x,111,e,24)+T(x,144,a,12.5)+T(x,159,c,12.5)+(i<3?fleche(x+28,102,x+54,102,ROUGE,0,2.5):'');}).join('')+T(170,179,'et je recommence avec le groupe suivant',12.5,GRIS),'La phrase coupée en trois groupes, puis les gestes : lire, garder en tête, écrire, vérifier');})();
  const transformer=(()=>{const o={fs:14,ht:28,gap:4,pad:5},A=ligne(66,[['La','det'],['petite','adj'],['fille','nom'],['veut','verbe'],['boire…','nu']],o),B=ligne(190,[['L'+h('es'),'det'],['petit'+h('s'),'adj'],['garçon'+h('s'),'nom'],['veu'+h('lent'),'verbe'],['boire…','nu']],o);
    return svg(226,fond(226)+longs(150,58)+perso(150,58,'#B3563B')+emoji(190,54,'☕',24)+A.s+A.b.slice(0,4).map((q,i)=>fleche(q.x,98,B.b[i].x,187,i===2?C.nom[1]:GRIS,0,2)).join('')+perso(264,182,'#6A7FB5')+perso(294,182,'#4F8A45')+r(222,92,112,40,'#fff',S+' rx="6"')+T(278,109,'au masculin',12.5,ROUGE)+T(278,124,'pluriel',12.5,ROUGE)+B.s,'La petite fille veut devient les petits garçons veulent');})();

  const f=(id,titre,avant,svg,o={})=>({id:'francais-ce2-'+id,titre,avant,svg,...o});
  return {
    'phrase-ce2':[
      f('ordre','Des mots en désordre, puis une phrase','Qu\'est-ce qu\'une phrase',ordre),
      f('types','Trois phrases pour une porte','Les trois types de phrases',types),
      f('dialogue','Le loup parle','Le dialogue',dialogue,{legende:['Le verbe de parole : demande','Les deux-points annoncent les paroles','Les guillemets s’ouvrent','Les paroles du loup','Les guillemets se ferment']})],
    'sujet-verbe-ce2':[
      f('parties','Les deux parties de la phrase','Les parties de la phrase simple',parties),
      f('verbe-change','Le mot qui change est le verbe','Trouver le verbe',verbeChange),
      f('jouer-phrase','Je joue avec la phrase','Jouer avec la phrase',jouerPhrase,{note:'Le sujet « je » et le verbe « lis » restent toujours là.'})],
    'classes-mots-ce2':[
      f('classes','Chaque mot a sa classe','Ranger les mots par classe',classes),
      f('variable','Qui change ? Qui ne change pas ?','Mots variables et mots invariables',variable),
      f('ferme','Un même mot, deux classes','Pièges fréquents',ferme)],
    'groupe-nominal-ce2':[
      f('chaine','Le nom commande, les autres suivent','Genre et nombre',chaine,{note:'En haut : un seul, c’est le singulier. En bas : plusieurs, c’est le pluriel.'}),
      f('pluriel','Un seul, puis plusieurs','Le pluriel',pluriel),
      f('feminin','Du masculin au féminin','Le féminin',feminin,{note:'Ce qui change est en rouge et souligné.'})],
    'verbe-accord-ce2':[
      f('morceaux','Un verbe en deux morceaux','Le radical et la terminaison',morceaux),
      f('temps','Hier, aujourd’hui, demain','Passé, présent, futur',temps),
      f('accord','Le pronom m’aide à accorder','L\'accord du verbe avec le sujet',accordV)],
    'present-ce2':[
      f('present','Maintenant ou toujours','À quoi sert le présent',utilPresent),
      f('present-jouer','Jouer au présent','Les verbes du 1er groupe',sixPresent,{note:'Joue, joues, jouent : on entend la même chose, mais on ne l’écrit pas pareil.'}),
      f('astuces','Le pronom annonce la fin du verbe','Astuces pour retenir',astuces,{note:'Attention : je peux, tu peux, je veux, tu veux. Et aussi : nous sommes, vous êtes, vous faites, vous dites.'})],
    'futur-ce2':[
      f('futur','Ce qui se passera plus tard','À quoi sert le futur',axeFutur),
      f('futur-jouer','L’infinitif entier, puis la terminaison','Les verbes du 1er groupe',sixFutur),
      f('futur-dix','Dix verbes avec « je »','Les verbes à savoir par cœur',dixFutur,{note:'Il y a toujours un r juste avant la terminaison. Verrai et pourrai ont deux r.'})],
    'imparfait-ce2':[
      f('imparfait','Trois façons d’utiliser l’imparfait','À quoi sert l\'imparfait',utilImp),
      f('imparfait-jouer','Jouer à l’imparfait','Les terminaisons',sixImp),
      f('imparfait-recette','Je fabrique un imparfait','Trouver le radical',recette)],
    'passe-compose-ce2':[
      f('wagons','Deux mots pour un seul verbe','Comment le former',wagons),
      f('accord-etre','Avec être, le participe s’accorde','L\'accord avec être',accordEtre),
      f('test-prendre','-é ou -er ? J’essaie avec prendre','Pièges fréquents',testPrendre)],
    'homophones-ce2':[
      f('a-accent','« a » ou « à » ?','Les homophones à connaître',aA),
      f('ou-accent','« ou » ou « où » ?','Exemple résolu',ouOu),
      f('mer-mere-maire','Un son, trois mots','D\'autres homophones',mer)],
    'sons-lettres-ce2':[
      f('m-b-p','Devant m, b, p','La règle de m, b, p',mbp),
      f('lettre-c','La lettre c change de son','Les lettres s, c et g',lettreC,{note:'La cédille (ç) sert à garder le son « s » devant a, o, u.'}),
      f('muettes','Un autre mot fait parler la lettre','Les lettres muettes',muettes)],
    'sens-mots-ce2':[
      f('alphabet','Ranger dans l’ordre alphabétique','L\'ordre alphabétique',alphabet),
      f('feuille-piece','Un mot, plusieurs images','Un mot, plusieurs sens',pieces),
      f('inonder','Deux façons d’inonder','Sens propre et sens figuré',inonde)],
    'familles-mots-ce2':[
      f('dent','La famille du mot « dent »','La famille de mots',dent),
      f('prefixes','Le préfixe, devant le radical','Le préfixe',prefixes),
      f('suffixes','Le suffixe, après le radical','Le suffixe',suffixes)],
    'relations-mots-ce2':[
      f('intensite','De plus en plus chaud','Du plus faible au plus fort',intensite),
      f('boites','Des mots rangés dans des boîtes','Du général au précis',boites,{note:'Plus la boîte est petite, plus le mot est précis.'}),
      f('niveaux','La même question, trois façons de parler','Les niveaux de langue',niveaux)],
    'comprendre-texte-ce2':[
      f('reprises','Qui est qui ?','De qui parle-t-on',reprises),
      f('inference','Je devine avec des indices','Lire entre les lignes',inference),
      f('bateau','L’oiseau sur le mât','Exemple résolu',bateau,{legende:['Le mousse : il porte un bonnet et des gants, donc il fait froid','Le capitaine : « l’homme » et « le marin », c’est lui','L’oiseau sur le mât : un indice','La terre est proche']})],
    'ecrire-texte-ce2':[
      f('tortue','Une histoire en quatre images','Les connecteurs',recit),
      f('dialogue-ecrit','La souris et le chat','Écrire un dialogue',ecrireDialogue,{legende:['Deux-points, puis guillemets : la souris parle','Je vais à la ligne','Le tiret : le chat parle','Les guillemets se ferment à la fin']}),
      f('lettre','Les parties d’une lettre','Écrire un message ou une émotion',lettre,{legende:['La date','Le bonjour : à qui j’écris','Le message : ce qui se passe, ce que je ressens','La formule pour finir','La signature']})],
    'types-textes-ce2':[
      f('herisson','Un hérisson, trois textes','Un sujet, trois textes',troisTextes),
      f('poeme','Les vers et les rimes','Le poème',poeme),
      f('theatre','Une scène de théâtre','Le théâtre',theatre,{legende:['Le nom du personnage : on ne le dit pas','Entre parenthèses : comment jouer','La réplique : les paroles à dire']})],
    'culture-litteraire-ce2':[
      f('personnages','Six personnages-types','Les personnages-types',cases([['🐺','Le loup','méchant, il a faim','#E3E0EC'],['🦊','Le renard','rusé','#FFE3CC'],['👹','L’ogre','très grand, il mange les enfants','#F9CFC8'],['🧚','La fée','elle aide avec sa magie','#E4F3DC'],['🧙‍♀️','La sorcière','elle jette de mauvais sorts','#E2D0F5'],['🕵️','Le détective','il cherche des indices','#FFF1C9']])),
      f('labyrinthe','Thésée et le Minotaure','La mythologie',labyrinthe),
      f('deux-fins','Une histoire, deux fins','Relier deux lectures',fins)],
    'mots-themes-ce2':[
      f('foret','Les mots de la forêt','La forêt',foret,{legende:['Une forêt dense : les arbres sont très serrés','La lisière : le bord de la forêt','S’enfoncer : aller loin à l’intérieur','Défricher : enlever les arbres pour cultiver']}),
      f('emotions','Trois émotions, trois expressions','Les émotions',emotions),
      f('cuisine','Quatre verbes de cuisine','La cuisine',cases([['🥕','éplucher','enlever la peau','#FFE3CC'],['🥣','mélanger','','#FFF1C9'],['🥛','verser','','#E3EDFA'],['🍲','mijoter','cuire doucement','#E4F3DC']],2))],
    'relire-copier-ce2':[
      f('copier','Copier par groupes de mots','Bien copier',copier),
      f('relire','Cinq relectures, une à la fois','Relire son texte',etapes([['1. Le sens','🧠','Rien ne manque.'],['2. Les phrases','🔠','Majuscules et points.'],['3. Les verbes','🏃','Je cherche le sujet, puis j’accorde.'],['4. Les groupes nominaux','🔗','Genre et nombre.'],['5. Les mots','✏️','Accents, homophones, mots difficiles.','#2F7D3A']])),
      f('transformer','Un changement en entraîne d’autres','Transformer une phrase',transformer,{note:'Le nom change, alors le déterminant, l’adjectif et le verbe changent aussi.'})],
  };
})();
