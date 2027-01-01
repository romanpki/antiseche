// Illustrations du cours de 6e (allemand) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['allemand-6e']=(function(){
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
  const DER=['#CFE0F7','#2F5E9E'],DIE=['#F9CFC8','#B3261E'],DAS=['#CDEBC9','#2F6239'],PL=['#FFE7A3','#7A5A05'];
  const lune=(x,y,k=1)=>grand(x,y,k,r(-22,-20,44,40,'#3F4A78','rx="6"')+p('M6 -14A14 14 0 1 0 6 14A18 18 0 0 1 6 -14Z','#F4E9B0')),soleil=(x,y,k=1)=>grand(x,y,k,rond(0,0,10,'#F2A230',S)+[...Array(8)].map((_,i)=>{const a=polar(0,0,14,i*45),b=polar(0,0,20,i*45);return trait(`M${a}L${b}`.replace(/,/g,' '),'#D9861A',3);}).join(''));

  // ── Se présenter ──
  const duSie=(()=>{const b=(x,s)=>r(x,10,150,28,'#fff',S+' rx="10"')+p(`M${x+28} 37L${x+30} 50L${x+42} 37Z`,'#fff',S)+r(x+29,34,12,4,'#fff')+T(x+75,29,s,14);
    return svg(178,fond(178)+r(4,4,163,170,DAS[0],'rx="8"')+r(173,4,163,170,DER[0],'rx="8"')+b(10,`Wie heißt ${h('du')}?`)+b(180,`Wie heißen ${h('Sie')}?`)+grand(36,108,1.1,perso(0,0,'#4F8A45'))+grand(122,108,1.1,fille(0,0,'#B4631A'))+fleche(58,86,98,86,GRIS)
      +grand(206,108,1.1,perso(0,0,'#4F8A45'))+grand(296,108,1.5,perso(0,0,'#3F4A66'))+fleche(228,86,270,86,GRIS)+T(85,128,'tu',14,VERT)+T(254,128,'vous de politesse',14,BLEU)+T(85,147,'camarade, enfant,',11.5)+T(85,163,'famille',11.5)+T(254,147,'adulte inconnu,',11.5)+T(254,163,'professeur',11.5),'du pour un camarade, un enfant, la famille ; Sie pour un adulte inconnu ou un professeur');})();
  const sons=(()=>{const l=[['ei','aï',`dr${h('ei')}`,'3'],['ie','i',`v${h('ie')}r`,'4'],['eu','oï',`n${h('eu')}n`,'9'],['ü','u',`f${h('ü')}nf`,'5'],['z','ts',`${h('z')}ehn`,'10'],['au','aou',`H${h('au')}s`,'🏠'],['sch','ch',`${h('Sch')}ule`,'🏫'],['v','f',`${h('V')}ater`,'👨'],['ß','ss',`Stra${h('ß')}e`,'🛣️']];
    return svg(262,fond(262)+l.map(([a,b,c,d],i)=>{const x=4+i%3*112,y=4+Math.floor(i/3)*86;return carte(x,y,108,82)+T(x+8,y+26,a,19,ROUGE,'start')+fleche(x+(a.length>2?46:34),y+19,x+(a.length>2?60:52),y+19,GRIS,0,2)+T(x+(a.length>2?64:57),y+24,`« ${b} »`,11.5,NOIR,'start')+(/\d/.test(d)?T(x+26,y+65,d,24,BLEU):emoji(x+26,y+66,d,24))+T(x+72,y+64,c,14);}).join(''),'Neuf groupes de lettres avec leur son et un mot exemple : ei se dit aï comme dans drei');})();

  // ── Nombres ──
  const envers=(()=>{const a=ligne(62,[['fünf','jaune','unité'],['und','rien','et'],['vierzig','nom','dizaine']],{fs:19,ht:34,gap:0,pad:8});
    const c=(x,s,k,e)=>r(x,142,46,48,C[k][0],`rx="6" stroke="${C[k][1]}" stroke-width="2"`)+T(x+23,177,s,30)+T(x+23,206,e,11,C[k][1]);
    return svg(214,fond(214)+T(170,18,'On entend, dans cet ordre :',12,GRIS)+a.s+a.b.map((b,i)=>i===1?'':num(i?2:1,b.x,44)).join('')+c(122,'4','nom','dizaine')+c(172,'5','jaune','unité')+fleche(a.b[0].x,113,190,139,C.jaune[1])+fleche(a.b[2].x,113,150,139,BLEU)+T(20,172,'On écrit :',12,GRIS,'start'),'fünfundvierzig : on entend cinq puis quarante, on écrit 45');})();
  const pieges=(()=>{const b=s=>`<tspan fill="${ROUGE}" text-decoration="line-through">${s}</tspan>`,f=(y,n,m,a,c,d)=>carte(4,y,332,64)+T(30,y+40,n,24,BLEU)+T(88,y+39,m,17)+fleche(126,y+27,160,y+19,GRIS,0,2)+fleche(126,y+37,160,y+46,GRIS,0,2)+T(168,y+25,a,16,NOIR,'start')+T(168,y+51,c,16,NOIR,'start')+T(314,y+25,d[0],15,GRIS)+T(314,y+51,d[1],15,GRIS);
    return svg(210,fond(210)+f(4,6,`sech${b('s')}`,'sechzehn','sechzig',['16','60'])+f(73,7,`sieb${b('en')}`,'siebzehn','siebzig',['17','70'])+f(142,3,'drei','dreizehn',`drei${h('ß')}ig`,['13','30']),'sechs perd son s, sieben perd en, dreißig s’écrit avec ß');})();

  // ── Verbes ──
  const terminaisons=(()=>{const l=[['ich','e'],['du','st'],['er / sie / es','t'],['wir','en'],['ihr','t'],['sie / Sie','en']];
    return svg(224,fond(224)+T(170,20,`infinitif : wohn<tspan fill="${ROUGE}" text-decoration="line-through">en</tspan>`,14)+l.map(([a,b],i)=>{const y=32+i*31;return T(130,y+18,a,14,BLEU,'end')+p(`M142 ${y}H206V${y+8}H213V${y+18}H206V${y+26}H142Z`,C.nom[0],`stroke="${BLEU}" stroke-width="1.5"`)+T(174,y+18,'wohn',14)+p(`M219 ${y}H262V${y+26}H219V${y+18}H226V${y+8}H219Z`,C.verbe[0],`stroke="${ROUGE}" stroke-width="1.5"`)+T(243,y+18,b,14,ROUGE);}).join(''),'Le radical wohn reste le même, la terminaison change : e, st, t, en, t, en');})();
  const sie3=svg(182,fond(182)+[0,1,2].map(i=>carte(4+i*112,4,108,174)).join('')+fille(57,82)+fille(145,82,'#B4631A')+perso(170,82,'#4F8A45')+perso(195,82,'#3F6FA8')+grand(283,82,1.35,perso(0,0,'#3F4A66'))
    +[['sie ist','elle','singulier',57],['sie sind','ils, elles','pluriel',170],['Sie sind','vous','politesse',283]].map(([a,b,c,x])=>{const [u,v]=a.split(' ');return T(x,112,`${u} ${h(v)}`,16)+T(x,136,b,13)+T(x,156,c,11.5,GRIS);}).join(''),'sie ist : elle. sie sind : ils ou elles. Sie sind : vous de politesse');

  // ── Famille ──
  const arbreFam=(()=>{const P=[[34,70,'der Opa',0],[94,70,'die Oma',1],[246,70,'der Opa',0],[306,70,'die Oma',1],[64,160,'der Vater',0],[276,160,'die Mutter',1],[80,258,'der Bruder',0],[170,258,'ich',2],[260,258,'die Schwester',1]];
    return svg(310,fond(310)+trait('M34 50H94M246 50H306M64 50V112M276 50V112M64 140H276M170 140V196M80 212V196H260V212M170 196V212',GRIS,2)
      +P.map(([x,y,s,g])=>(g===1?fille(x,y,ROUGE):perso(x,y,g?'#6A6480':BLEU))+T(x,y+15,s,11.5,g===1?ROUGE:g?NOIR:BLEU)).join('')
      +T(170,24,'die Großeltern',12.5)+T(170,40,'grands-parents',11,GRIS)+T(170,110,'die Eltern',12.5)+T(170,126,'parents',11,GRIS)+T(170,294,'die Geschwister : frères et sœurs',12),'Arbre : les grands-parents Opa et Oma, les parents Vater et Mutter, puis ich entre der Bruder et die Schwester');})();
  const seinIhr=(()=>{const f=(y,l,fig,q,e)=>{const a=ligne(y+36,l,{fs:15,ht:28,cx:198});return carte(4,y,332,112)+fig+T(34,y+92,q,11,GRIS)+a.s+arc(a.b[2].x-8,a.b[0].x,y+33,11,BLEU)+arc(a.b[3].x,a.b[2].x+12,y+67,-10,ROUGE)+T(206,y+100,e,11.5,ROUGE);};
    return svg(236,fond(236)+f(4,[['Tim','nom'],['und','nu'],[`sein${h('e')}`,'jaune'],['Schwester']],perso(34,82,BLEU),'garçon','nom féminin : on ajoute -e')+f(120,[['Lisa','nom'],['und','nu'],['ihr','jaune'],['Bruder']],fille(34,198),'fille','nom masculin : pas de -e'),'Tim und seine Schwester, Lisa und ihr Bruder : le possesseur choisit sein ou ihr, le nom possédé choisit la terminaison');})();

  // ── Articles ──
  const genres=(()=>{const c=[['masculin',DER,'der','ein','kein',lune,'Mond'],['féminin',DIE,'die','eine','keine',soleil,'Sonne'],['neutre',DAS,'das','ein','kein',(x,y)=>livre(x,y),'Buch'],['pluriel',PL,'die','Ø','keine',(x,y)=>livre(x-9,y-2,'#4F8A45',.85)+livre(x+9,y+2,'#2F5E9E',.85),'Bücher']];
    return svg(232,fond(232)+c.map(([g,[f,k],a,b,d,o,n],i)=>{const x=4+i*84,m=x+40;return r(x,4,80,224,f,`rx="8" stroke="${k}" stroke-width="1.5"`)+T(m,22,g,12,k)+o(m,54)+T(m,92,n,13)+[[a,124],[b,166],[d,208]].map(([s,y])=>r(x+8,y-18,64,26,'#fff','rx="6"')+T(m,y,s,16,k)).join('');}).join(''),'Quatre colonnes : der Mond, die Sonne, das Buch, et au pluriel die Bücher, avec les articles ein et kein');})();
  const accusatif=(()=>{const f=(i,[k1,k],g,a,b,n,e,ch)=>{const y=34+i*58;return carte(4,y,332,52)+T(12,y+31,g,11,k,'start')+r(74,y+12,50,28,k1,`rx="5" stroke="${k}" stroke-width="1.5"`)+T(99,y+31,a,14)+fleche(130,y+26,156,y+26,ch?ROUGE:GRIS,0,2.5)+r(160,y+12,60,28,ch?'#fff':k1,`rx="5" stroke="${ch?ROUGE:k}" stroke-width="${ch?3:1.5}"`)+T(190,y+31,b,14)+T(228,y+31,n,13,NOIR,'start')+(e==='f'?fille(312,y+50):e==='g'?perso(312,y+50):emoji(312,y+36,e,26));};
    return svg(212,fond(212)+T(99,22,'sujet',12,GRIS)+T(220,22,'Ich habe …',13,ROUGE)+f(0,DER,'masculin','ein',`ein${h('en')}`,'Bruder','g',1)+f(1,DIE,'féminin','eine','eine','Schwester','f')+f(2,DAS,'neutre','ein','ein','Pferd','🐎'),'Après ich habe, seul le masculin change : einen Bruder, mais eine Schwester et ein Pferd');})();

  // ── Place du verbe ──
  const deuxieme=(()=>{const L=[['Ich','spiele','heute Fußball.'],['Heute','spiele','ich Fußball.'],['Am Samstag','fahre','ich nach Berlin.'],['Mein kleiner Bruder','hat','einen Hund.']];
    return svg(196,fond(196)+r(146,4,66,188,C.verbe[0],'rx="8"')+num(1,74,18)+num(2,179,18)+num(3,276,18)+L.map(([a,b,c],i)=>{const y=38+i*38;return r(6,y,134,28,'#fff',`rx="5" stroke="${BLEU}" stroke-width="1.5"`)+T(73,y+19,a,13)+r(150,y,58,28,'#fff',`rx="5" stroke="${ROUGE}" stroke-width="2.5"`)+T(179,y+19,b,14,ROUGE)+r(218,y,116,28,'#fff','rx="5" stroke="#8A84A3" stroke-width="1.5"')+T(276,y+19,c.replace('ich',`<tspan fill="${BLEU}" text-decoration="underline">ich</tspan>`),13);}).join(''),'Quatre phrases : le verbe conjugué est toujours dans la deuxième case');})();
  const finPhrase=(()=>{const a=ligne(54,[['Ich'],['kann','verbe','modal (2)'],['gut'],['schwimmen.','verbe','infinitif']],{fs:15,ht:28,gap:8}),b=ligne(198,[['Ich'],['stehe','verbe','verbe (2)'],['um 7 Uhr'],['auf.','jaune','particule']],{fs:15,ht:28,gap:8}),c=ligne(138,[['auf','jaune'],['stehen','verbe']],{fs:15,ht:26,gap:0});
    const pont=(l,y)=>trait(`M${l[1].x} ${y}v-12H${l[3].x}v12`,ROUGE,2.5);
    return svg(248,fond(248)+T(8,20,'Avec un modal',12.5,GRIS,'start')+T(8,128,'Avec une particule séparable',12.5,GRIS,'start')+carte(4,28,332,76)+a.s+pont(a.b,51)+c.s+b.s+fleche(c.b[1].x,166,b.b[1].x+4,195,ROUGE)+fleche(c.b[0].x,166,b.b[3].x,195,C.jaune[1]),'Ich kann gut schwimmen : l’infinitif va à la fin. Ich stehe um 7 Uhr auf : la particule auf va à la fin');})();

  // ── École ──
  const mappchen=svg(214,fond(214)+[['stylo','Kuli',0],['crayon','Bleistift',0],['gomme','Radiergummi',0],['colle','Kleber',0],['taille','Spitzer',0],['ciseaux','Schere',1],['regle','Lineal',2],['cahier','Heft',2]].map(([o,n,g],i)=>{const x=4+i%4*84,y=4+Math.floor(i/4)*105,[f,k]=[DER,DIE,DAS][g];return r(x,y,80,101,f,`rx="8" stroke="${k}" stroke-width="1.5"`)+r(x+5,y+5,70,50,'#fff','rx="6"')+obj(o,x+40,y+30,.95)+T(x+40,y+74,['der','die','das'][g],15,k)+T(x+40,y+92,n,12);}).join(''),'Huit fournitures avec leur article : der Kuli, der Bleistift, der Radiergummi, der Kleber, der Spitzer, die Schere, das Lineal, das Heft');
  const notes=svg(138,fond(138)+[0,1,2,3,4,5].map(i=>{const H=72-i*8,x=10+i*54;return r(x,90-H,50,H,['#2F7D3A','#5E9A3C','#A9B83A','#E8C13A','#E08A2E','#C8402E'][i],S+' rx="4"')+T(x+25,82,i+1,20,[0,5].includes(i)?'#fff':NOIR);}).join('')+T(10,108,'sehr gut',13,VERT,'start')+T(10,125,'la meilleure note',11.5,GRIS,'start')+T(330,108,'ungenügend',13,ROUGE,'end')+T(330,125,'la pire note',11.5,GRIS,'end'),'Les notes allemandes de 1, la meilleure, à 6, la pire');

  // ── Loisirs ──
  const gern=(()=>{const a=ligne(18,[['J’'],['aime','jaune'],['nager.','verbe']],{fs:17,ht:30,gap:8,cx:140}),b=ligne(100,[['Ich'],['schwimme','verbe','verbe conjugué'],['gern.','jaune','volontiers']],{fs:17,ht:30,gap:8,cx:140});
    return svg(188,fond(188)+a.s+b.s+fleche(a.b[1].x,50,b.b[2].x,97,C.jaune[1])+fleche(a.b[2].x,50,b.b[1].x,97,ROUGE)+emoji(298,92,'🏊',34)+non(60,170)+T(76,175,'Ich mag schwimmen.',13.5,NOIR,'start'),'J’aime nager se dit Ich schwimme gern : le verbe de l’activité est conjugué, aime devient gern');})();
  const podium=svg(184,fond(184)+[['gern','Ich lese gern.','J’aime lire.',34],['lieber','Ich lese lieber.','Je préfère lire.',64],['am liebsten','Am liebsten lese ich.','Ce que je préfère : lire.',94]].map(([a,b,c,H],i)=>{const x=4+i*112;return r(x,138-H,108,H,['#DCE8F8','#FFE7A3','#F9CFC8'][i],S)+T(x+54,138-H+22,a,15,ROUGE)+T(x+54,128-H,Array(i+1).fill('♥').join(' '),16,ROUGE)+T(x+54,156,b,i===2?10.5:12)+T(x+54,173,c,i===2?10:11,GRIS);}).join(''),'Trois marches : gern, lieber, am liebsten');

  // ── Animaux ──
  const pronoms=svg(206,fond(206)+[['der','Hund',DER,'🐕','er','Er heißt Bello.'],['die','Katze',DIE,'🐈','sie','Sie ist klein.'],['das','Pferd',DAS,'🐎','es','Es ist groß.']].map(([a,n,[f,k],e,pr,ex],i)=>{const y=4+i*67;return r(4,y,332,63,f,`rx="8" stroke="${k}" stroke-width="1.5"`)+emoji(34,y+42,e,30)+T(64,y+38,`<tspan fill="${k}" font-size="18">${a}</tspan> ${n}`,15,NOIR,'start')+fleche(152,y+32,180,y+32,k)+r(186,y+15,40,34,'#fff','rx="6"')+T(206,y+38,pr,17,k)+T(236,y+37,ex,13,NOIR,'start');}).join(''),'der Hund devient er, die Katze devient sie, das Pferd devient es');
  const corps=(()=>{const c='#B98A5E',m='#9A6E46';
    return svg(204,r(0,0,340,204,'#DCEBF4')+r(0,166,340,38,'#A9CF86')
      +rond(78,128,15,'#F3EADD',S)+r(104,146,16,30,m,S+' rx="6"')+r(172,140,14,36,m,S+' rx="6"')+oval(140,126,62,34,c,S)+p('M206 62Q192 26 200 10Q214 20 216 60Z',m,S)+p('M222 60Q222 18 238 8Q246 28 234 64Z',c,S)+p('M225 54Q226 28 236 18Q239 32 231 56Z','#E9B9A8')+r(90,154,22,24,c,S+' rx="8"')+r(190,138,15,40,c,S+' rx="6"')+oval(216,84,34,28,c,S)+rond(226,78,4.5,NOIR)+rond(227.5,76.5,1.5,'#fff')+oval(248,86,4,3,'#C0675A')+trait('M240 94l20 -2M240 97l19 5','#4A4036',1)
      +fleche(286,122,226,100)+num(1,296,126)+fleche(292,66,232,76)+num(2,302,64)+fleche(276,26,246,30)+num(3,287,26)+fleche(34,106,62,122)+num(4,26,98)+fleche(148,188,118,172,ROUGE)+fleche(168,188,188,176,ROUGE)+num(5,158,190),'Un lapin de profil avec cinq numéros : tête, œil, oreilles, queue, pattes');})();

  // ── Heure ──
  const cadran=svg(262,fond(262)+horloge(170,128,72,3,0,['#FFE7A3','#CFE0F7'])+T(196,108,'nach',14,C.jaune[1])+T(145,108,'vor',14,BLEU)+T(170,46,'drei Uhr',12.5)+T(238,88,'zehn nach drei',12.5,C.jaune[1],'start')+T(248,133,'Viertel',12.5,C.jaune[1],'start')+T(248,148,'nach drei',12.5,C.jaune[1],'start')+T(170,219,'halb vier',13.5,ROUGE)+T(102,176,'zwanzig vor vier',12,BLEU,'end')+T(92,126,'Viertel',12.5,BLEU,'end')+T(92,141,'vor vier',12.5,BLEU,'end')
    +T(8,18,'vor : avant 4 h',11.5,BLEU,'start')+T(332,18,'nach : après 3 h',11.5,C.jaune[1],'end')+T(170,246,'On lit la place de la grande aiguille.',11.5,GRIS),'Cadran : nach à droite pour après trois heures, vor à gauche pour avant quatre heures, halb vier en bas');
  const halb=svg(178,fond(178)+horloge(62,76,50,3,30)+T(62,150,'3 h 30',16)+T(226,24,'De 3 h à 4 h, la moitié est faite :',11.5,GRIS)+r(140,58,176,30,'#fff',S)+r(140,58,88,30,'#F2A230',S)+T(140,106,'drei',13)+T(316,106,'vier',13,ROUGE)+trait('M228 50V96',ROUGE,3)+T(228,45,'halb',13,ROUGE)+arc(236,312,54,7)+T(228,134,`halb ${h('vier')}`,20)+T(228,156,'« la moitié vers quatre »',12,GRIS),'À 3 h 30, on a fait la moitié du chemin vers quatre heures : halb vier');

  // ── Pays germanophones ──
  const Z=[2,55.6,18,45.2],bl='stroke="#fff" stroke-width="3" paint-order="stroke"',tx=(q,s,f=12,c=NOIR,dy=0,a='middle')=>T(q[0],q[1]+dy,s,f,c,a,bl),cap=(q,s,dx=0,dy=-7,a='middle')=>rond(q[0],q[1],3.5,ROUGE,'stroke="#fff" stroke-width="1.2"')+T(q[0]+dx,q[1]+dy,s,11,ROUGE,a,bl);
  const pays=zone(Z,{'#F0C05A':['Germany','Austria','Switzerland'],'#F7E6B8':['Belgium','Luxembourg']},pos=>{const v=pos(9.53,47.15);return tx(pos(9.6,51.4),'Deutschland',14)+tx(pos(14.3,47.3),'Österreich',12)+tx(pos(7.6,46.55),'die Schweiz',10.5,NOIR,8)+cap(pos(13.4,52.52),'Berlin')+cap(pos(16.37,48.2),'Wien',-6,0,'end')+cap(pos(7.45,46.95),'Bern',0,-6)+rond(v[0],v[1],4.5,'#6B3FA0','stroke="#fff" stroke-width="1.2"')+num(1,v[0]+18,v[1]+22)+trait(`M${v[0]+3} ${v[1]+4}L${v[0]+12} ${v[1]+14}`,ROUGE,1.5)+trait('M'+pos(6.1,49.75).join(' ')+'L'+pos(5.2,48.9).join(' '),ROUGE,1.5)+num(2,...pos(5.1,48.8))+num(3,...pos(4.4,50.65));},'Carte : Allemagne, Autriche et Suisse avec leurs capitales Berlin, Vienne et Berne ; Liechtenstein, Luxembourg et Belgique numérotés');
  const paysages=zone(Z,{'#F2E6BE':['Germany','Austria','Switzerland']},pos=>{
    const fl=l=>trait('M'+l.map(([a,b])=>pos(a,b).join(' ')).join('L'),'#1F6FB5',3.2),mt=(a,b,k,c='#8C8577')=>{const [x,y]=pos(a,b);return p(`M${x-9*k} ${y+6*k}L${x} ${y-8*k}L${x+9*k} ${y+6*k}Z`,c,'stroke="#4A4036" stroke-width="1"')+p(`M${x-3.2*k} ${y-3*k}L${x} ${y-8*k}L${x+3.2*k} ${y-3*k}Z`,'#fff');};
    return [[6.9,46.3],[8.3,46.35],[9.9,46.55],[11.4,46.9],[12.5,47.05],[13.6,47.1],[14.7,47.4]].map(([a,b])=>mt(a,b,1)).join('')
      +fl([[8.7,46.65],[9.45,46.9],[9.55,47.5],[8.6,47.7],[7.6,47.57],[7.6,48.1],[7.85,48.65],[8.45,49.5],[8.2,50],[7.6,50.35],[6.95,50.95],[6.7,51.45],[6,51.88],[4.2,51.95]])+fl([[8.5,47.98],[10,48.4],[11.4,48.75],[12.1,49],[13.45,48.57],[14.3,48.3],[15.5,48.35],[16.4,48.2],[17.1,48.12],[18,47.75]])
      +mt(10.98,47.42,1.3,ROUGE)+mt(7.66,45.98,1.3,ROUGE)+num(1,...pos(6.35,50.6))+num(2,...pos(14.9,48.95))+num(3,...pos(13.2,46.35))+num(4,...pos(11,48.05))+num(5,...pos(6.2,45.75))+tx(pos(5.2,54.5),'die Nordsee',12.5,'#1F4E80')+tx(pos(14.6,54.9),'die Ostsee',12.5,'#1F4E80');},'Carte des paysages : le Rhin va des Alpes suisses à la mer du Nord, le Danube traverse Vienne, les Alpes sont au sud, deux mers au nord');

  return {
    'se-presenter':[
      {id:'allemand-6e-du-sie',titre:'du ou Sie ?',avant:'Se présenter',svg:duSie},
      {id:'allemand-6e-sons',titre:'Des lettres, un autre son',avant:'Les règles de prononciation',svg:sons,note:'Entre guillemets, le son écrit à la française (le « i » de vier est long). drei 3, vier 4, neun 9, fünf 5, zehn 10, Haus maison, Schule école, Vater père, Straße rue.'}],
    'nombres':[
      {id:'allemand-6e-pieges',titre:'Les lettres qui disparaissent',avant:'De 13 à 19',svg:pieges,note:'En rouge barré, les lettres perdues. dreißig est la seule dizaine en -ßig.'},
      {id:'allemand-6e-envers',titre:'45 : on dit l’unité d’abord',avant:'Les nombres composés',svg:envers,legende:['d’abord l’unité : fünf, 5','ensuite la dizaine : vierzig, 40']}],
    'sein-haben-verbes':[
      {id:'allemand-6e-sie',titre:'sie ou Sie ? Regarde le verbe',avant:'Les pronoms personnels',svg:sie3,note:'Le verbe distingue « elle » de « ils, elles ». La majuscule signale la politesse.'},
      {id:'allemand-6e-terminaisons',titre:'Un radical, six personnes',avant:'Les verbes réguliers',svg:terminaisons,note:'En bleu, le radical ; en rouge, la terminaison. spielen se conjugue de la même façon.'}],
    'famille':[
      {id:'allemand-6e-arbre',titre:'L’arbre de la famille',avant:'Le vocabulaire de la famille',svg:arbreFam,note:'der pour les hommes, die pour les femmes. die Großeltern, die Eltern et die Geschwister sont des pluriels.'},
      {id:'allemand-6e-sein-ihr',titre:'sein ou ihr ? Deux questions à se poser',avant:'Les déterminants possessifs',svg:seinIhr,note:'1. Qui possède ? Un garçon : sein ; une fille : ihr (flèche bleue). 2. Quel nom suit ? Féminin ou pluriel : on ajoute -e (flèche rouge).'}],
    'articles-pluriel':[
      {id:'allemand-6e-genres',titre:'Trois genres et un seul pluriel',avant:'Trois genres',svg:genres,note:'der Mond : la lune ; die Sonne : le soleil ; das Buch : le livre. Première ligne : le, la, les. Deuxième : un, une (Ø : pas d’article). Troisième : pas de.'},
      {id:'allemand-6e-einen',titre:'Après haben, seul le masculin change',avant:'Le complément de haben',svg:accusatif,note:'Même règle pour kein, qui devient keinen, et der, qui devient den.'}],
    'place-verbe':[
      {id:'allemand-6e-verbe-2',titre:'Le verbe conjugué garde la place 2',avant:'La règle d',svg:deuxieme,legende:['le premier élément (un ou plusieurs mots)','le verbe conjugué, toujours ici','la suite : si le sujet n’est pas en 1, il vient juste après le verbe']},
      {id:'allemand-6e-fin-phrase',titre:'Un morceau du verbe part à la fin',avant:'Le verbe en fin de phrase',svg:finPhrase,note:'Je sais bien nager. Je me lève à 7 heures (aufstehen).'}],
    'ecole':[
      {id:'allemand-6e-fournitures',titre:'Les fournitures et leur article',avant:'Les fournitures scolaires',svg:mappchen,note:'Stylo bille, crayon à papier, gomme, colle, taille-crayon, ciseaux, règle, cahier. Après « ich habe » : einen Kuli, eine Schere, ein Heft.'},
      {id:'allemand-6e-notes',titre:'Les notes allemandes : 1 est la meilleure',avant:'L\'école en Allemagne',svg:notes}],
    'loisirs':[
      {id:'allemand-6e-gern',titre:'« J’aime nager » en allemand',avant:'Exprimer ses goûts',svg:gern,note:'Il n’y a pas de verbe « aimer faire » : on conjugue le verbe de l’activité, puis on ajoute gern.'},
      {id:'allemand-6e-liebsten',titre:'gern, lieber, am liebsten',avant:'Dire ce qu',svg:podium,note:'Avec « Am liebsten » en tête de phrase, le verbe reste en 2e position : le sujet passe après.'}],
    'animaux':[
      {id:'allemand-6e-pronoms',titre:'Quel pronom pour quel animal ?',avant:'Parler de son animal',svg:pronoms,note:'On suit le genre du mot allemand, pas celui du mot français.'},
      {id:'allemand-6e-corps',titre:'Le corps du lapin (das Kaninchen)',avant:'Décrire',svg:corps,legende:['der Kopf : la tête','die Augen : les yeux (un seul se voit de profil)','die Ohren : les oreilles','der Schwanz : la queue','die Beine : les pattes'],note:'Mein Kaninchen hat lange Ohren.'}],
    'heure-jours':[
      {id:'allemand-6e-cadran',titre:'nach à droite, vor à gauche',avant:'Demander l',svg:cadran},
      {id:'allemand-6e-halb',titre:'halb vier : 3 h 30, pas 4 h 30 !',avant:'Les jours de la semaine',svg:halb}],
    'pays-germanophones':[
      {id:'allemand-6e-pays',titre:'Où parle-t-on allemand ?',avant:'Où parle-t-on allemand',svg:pays,legende:['Liechtenstein (point violet), capitale Vaduz','Luxembourg : l’allemand est l’une des langues officielles','Belgique : allemand dans l’est du pays'],note:'Wien : Vienne ; Bern : Berne. En Suisse, l’allemand est l’une des quatre langues nationales. On le parle aussi dans le Tyrol du Sud, en Italie.'},
      {id:'allemand-6e-paysages',titre:'Montagnes, fleuves et mers',avant:'Paysages',svg:paysages,legende:['der Rhein : le Rhin, des Alpes suisses à la mer du Nord','die Donau : le Danube, qui traverse Vienne','die Alpen : les Alpes','la Zugspitze, 2 962 m (en rouge)','das Matterhorn : le Cervin, 4 478 m (en rouge)'],note:'die Nordsee : la mer du Nord ; die Ostsee : la mer Baltique. Tracé des fleuves simplifié.'}]
  };
})();
