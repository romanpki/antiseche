// Illustrations du cours de 5e (allemand) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['allemand-5e']=(function(){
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

  // ── Présent ──
  const forts=(()=>{const P=[['ich','fahr','e',0],['du','f<Ä>hr','st',1],['er / sie / es','f<Ä>hr','t',1],['wir','fahr','en',0],['ihr','fahr','t',0],['sie / Sie','fahr','en',0]];
    return svg(252,fond(252)+T(170,18,'fahren',15)+P.map(([a,b,c,k],i)=>{const x=i<3?4:174,y=28+(i%3)*40;return r(x,y,162,35,k?'#FFE7A3':'#fff',`rx="7" stroke="${k?C.jaune[1]:'#B9B3CC'}" stroke-width="${k?2.5:1.2}"`)+T(x+10,y+23,a,12.5,BLEU,'start')+T(x+94,y+24,b.replace('<Ä>',`<tspan fill="${ROUGE}" font-size="19">ä</tspan>`)+c,15,NOIR,'start');}).join('')
      +T(170,166,'Trois changements possibles, avec du et er / sie / es',11.5,GRIS)+[['a → ä','schlafen','er schl','ä','ft'],['e → i','sprechen','er spr','i','cht'],['e → ie','lesen','er l','ie','st']].map(([a,b,c,d,e],i)=>{const x=4+i*112;return carte(x,174,108,74)+T(x+54,193,a,14,ROUGE)+T(x+54,215,b,12.5,GRIS)+T(x+54,237,c+h(d)+e,14);}).join(''),'fahren : la voyelle devient ä seulement avec du et er, sie, es. schlafen donne er schläft, sprechen donne er spricht, lesen donne er liest');})();
  const voyelles=(()=>{const f=(x,t,a,w,l,c)=>carte(x,4,164,152,'#fff',c)+T(x+82,24,t,13,c)+r(x+82-w/2,34,w,16,c,'rx="8"')+T(x+82,68,a,11.5,GRIS)+l.map((s,i)=>T(x+82,92+i*24,s,16)).join('');
    return svg(160,fond(160)+f(4,'voyelle brève','devant une consonne double',18,[`K${h('a')}sse`,`S${h('o')}nne`,`k${h('o')}mmen`],BLEU)+f(172,'voyelle longue','devant ß ou h',110,[`F${h('u')}ß`,`f${h('a')}hren`,`g${h('e')}hen`],C.jaune[1]),'Voyelle brève dans Kasse, Sonne, kommen ; voyelle longue dans Fuß, fahren, gehen');})();

  // ── Accusatif ──
  const DER=['#CFE0F7','#2F5E9E'];
  const cas=(()=>{const a=ligne(22,[['Der Hund','nom','sujet : nominatif'],['schläft.','verbe']],{fs:16,ht:30,x:16}),b=ligne(110,[['Ich','nom','sujet'],['sehe','verbe'],[`d${h('en')} Hund.`,'jaune','COD : accusatif']],{fs:16,ht:30,x:16});
    return svg(176,fond(176)+a.s+b.s+emoji(296,58,'🐕',34)+T(322,28,'z z',12,GRIS)+perso(246,166)+emoji(310,162,'🐕',34)+fleche(258,134,292,148,ROUGE,0,2.5,'stroke-dasharray="4 3"')+fleche(a.b[0].x,70,b.b[2].x-8,107,ROUGE),'Der Hund schläft : der Hund est sujet. Ich sehe den Hund : le chien est complément, der devient den');})();
  const pronAcc=(()=>{const l=[['ich','mich',1],['du','dich',1],['er','ihn',1],['wir','uns',1],['ihr','euch',1],['sie','sie',0],['es','es',0],['sie / Sie','sie / Sie',0]];
    return svg(196,fond(196)+T(8,16,'Ces pronoms changent',12,ROUGE,'start')+T(8,112,'Ces pronoms ne changent pas',12,VERT,'start')+l.map(([a,b,k],i)=>{const w=k?64:108,x=k?4+i*67:4+(i-5)*112,y=k?24:120,m=x+w/2;return carte(x,y,w,70,k?'#FDEBE7':'#E6F4E3',k?ROUGE:VERT)+T(m,y+19,a,15,BLEU)+fleche(m,y+25,m,y+43,GRIS,0,2)+T(m,y+61,b,15,k?ROUGE:VERT);}).join(''),'ich mich, du dich, er ihn, wir uns, ihr euch ; sie, es et sie ou Sie restent pareils');})();

  // ── Modalité ──
  const regles=(()=>{const row=(y,c,a,b,o1,o2,d1,d2)=>carte(4,y,332,86)+T(14,y+20,a,13.5,NOIR,'start')+T(326,y+20,b,11.5,c,'end')+rond(24,y+55,7,NOIR)
        +[[y+41,o1,d1],[y+69,o2,d2]].map(([Y,o,d])=>fleche(33,y+55+(Y-y-55)*.3,128,Y,o?'#2F7D3A':'#A9A4B8',0,o?3:2,o?'':'stroke-dasharray="4 4"')+(o?ok(144,Y):non(144,Y))+T(160,Y+4,d,12,o?NOIR:GRIS,'start')).join('');
    return svg(282,fond(282)+row(4,BLEU,`Man ${h('muss')} pünktlich sein.`,'obligation',1,0,'être à l’heure','être en retard')+row(96,ROUGE,`Man ${h('darf')} das Handy ${h('nicht')} benutzen.`,'interdiction',0,1,'utiliser le portable','ne pas l’utiliser')+row(188,VERT,`Ich ${h('muss nicht')} kommen.`,'pas obligé',1,1,'venir','ne pas venir'),'muss : un seul chemin permis, le faire. darf nicht : un seul chemin permis, ne pas le faire. muss nicht : les deux chemins sont permis');})();
  const colle=(()=>{const a=ligne(40,[['Ich'],['stehe','verbe','2e position'],['um 6 Uhr'],['auf.','jaune','fin']],{fs:15,ht:30,gap:8}),b=ligne(144,[['Ich'],['muss','mauve','2e position'],['um 6 Uhr'],[`<tspan fill="${C.jaune[1]}">auf</tspan>stehen.`,'verbe','infinitif, fin']],{fs:15,ht:30,gap:8});
    const pont=(l,y)=>trait(`M${l[1].x} ${y}v-11H${l[3].x}v11`,ROUGE,2.5);
    return svg(198,fond(198)+T(8,16,'Sans modal : la particule se détache',12,GRIS,'start')+T(8,120,'Avec un modal : elle reste collée',12,GRIS,'start')+pont(a.b,37)+pont(b.b,141)+a.s+b.s,'Ich stehe um 6 Uhr auf : la particule est à la fin. Ich muss um 6 Uhr aufstehen : l’infinitif entier est à la fin');})();

  // ── Place du verbe ──
  const inversion=(()=>{const b=(x,w,y,s,c)=>r(x,y,w,30,C[c][0],`rx="5" stroke="${C[c][1]}" stroke-width="1.5"`)+T(x+w/2,y+20,s,14);
    return svg(166,fond(166)+r(108,4,76,158,'#FDEBE7',`rx="8" stroke="${ROUGE}" stroke-width="1.5" stroke-dasharray="5 4"`)+T(53,20,'1',14,ROUGE)+T(146,20,'2',14,ROUGE)+T(235,20,'suite',11.5,GRIS)+b(6,94,30,'Ich','nom')+b(114,64,30,'spiele','verbe')+b(192,88,30,'am Samstag','jaune')+T(311,50,'Fußball.',13)
      +b(6,94,112,'Am Samstag','jaune')+b(114,64,112,'spiele','verbe')+b(192,88,112,'ich','nom')+T(311,132,'Fußball.',13)+fleche(53,62,232,109,BLEU)+fleche(232,62,57,109,C.jaune[1])+T(146,158,'ne bouge pas',11,ROUGE),'Ich spiele am Samstag Fußball devient Am Samstag spiele ich Fußball : le verbe reste en deuxième position, le sujet passe après');})();
  const troisPlaces=(()=>{const f=(y,t,l,n)=>carte(4,y,332,68)+T(14,y+18,t,12,ROUGE,'start')+ligne(y+28,l,{fs:15,ht:30,gap:8,x:14}).s;
    return svg(222,fond(222)+f(4,'1re place : question oui / non',[['Hast','verbe'],['du','nom'],['Geschwister?']])+f(77,'2e place : phrase simple',[['Heute'],['gehe','verbe'],['ich','nom'],['ins Kino.']])+f(150,'à la fin : après weil, dass, wenn',[['…, weil','jaune'],['ich','nom'],['müde'],['bin.','verbe']]),'Verbe en première place : Hast du Geschwister. En deuxième place : Heute gehe ich ins Kino. À la fin : weil ich müde bin');})();

  // ── Prépositions ──
  const woWohin=(()=>{const bat=(x,s,c)=>r(x+14,40,78,58,c,S)+r(x+20,46,66,16,'#fff',S)+T(x+53,58,s,11.5);
    const col=(i,q,fr,d,e1,e2)=>{const x=4+i*112;return carte(x,4,108,162)+T(x+54,24,q,16,ROUGE)+d(x)+T(x+54,122,fr,11,GRIS)+T(x+54,142,e1,12.5)+T(x+54,158,e2,12.5);};
    return svg(170,fond(170)+col(0,'Wo?','on y est',x=>bat(x,'Kino','#CFE0F7')+rond(x+53,80,8,ROUGE,S),'Ich bin',`${h('im')} Kino.`)+col(1,'Wohin?','on y va',x=>bat(x+12,'Kino','#CFE0F7')+rond(x+14,80,7,ROUGE,S)+fleche(x+24,80,x+66,80),'Ich gehe',`${h('ins')} Kino.`)+col(2,'Woher?','on en vient',x=>r(x+6,40,72,58,'#CDEBC9',S)+T(x+42,58,'Frankreich',11.5)+rond(x+30,80,7,ROUGE,S)+fleche(x+40,80,x+100,80),'Ich komme',`${h('aus')} Frankreich.`),'Wo : on est dans le cinéma. Wohin : on va vers le cinéma. Woher : on vient de France');})();
  const fudgo=(()=>{const D={'für':['pour',x=>emoji(x-14,66,'🎁',22)+fleche(x-1,60,x+10,60,ROUGE,0,2)+rond(x+20,50,5,'#E8BE98',S)+p(`M${x+12} 72Q${x+12} 57 ${x+20} 57Q${x+28} 57 ${x+28} 72Z`,BLEU,S)],'um':['autour de',x=>r(x-8,48,16,16,'#8A84A3',S)+trait(`M${x+20} 60A21 21 0 1 1 ${x+10} 38`,ROUGE,2.5)+p(`M${x+17} 44L${x+5} 40L${x+13} 31Z`,ROUGE)],
      'durch':['à travers',x=>r(x-12,36,24,13,'#8A84A3',S)+r(x-12,63,24,13,'#8A84A3',S)+fleche(x-26,56,x+27,56)],'gegen':['contre',x=>r(x+4,36,9,40,'#8A84A3',S)+fleche(x-26,56,x+3,56,ROUGE)],'ohne':['sans',x=>emoji(x,66,'☂️',26)+trait(`M${x-18} 74L${x+18} 38`,ROUGE,4)]};
    return svg(152,fond(152)+Object.entries({'für':'F','um':'U','durch':'D','gegen':'G','ohne':'O'}).map(([k,l],i)=>{const x=3+i*67,m=x+33;return carte(x,4,65,144)+T(m,25,l,18,BLEU)+D[k][1](m)+T(m,102,k,15,ROUGE)+T(m,120,D[k][0],11.5,GRIS)+T(m,138,'+ acc.',11);}).join(''),'für, pour ; um, autour de ; durch, à travers ; gegen, contre ; ohne, sans : toujours suivis de l’accusatif');})();

  // ── Prétérit ──
  const hierAuj=(()=>{const q=(x,y,a,b,c,w=142)=>r(x,y,w,34,C[c][0],`rx="7" stroke="${C[c][1]}" stroke-width="1.5"`)+T(x+w/2,y+23,a.replace('*',h(b)),14.5);
    return svg(190,fond(190)+axe(150)+repere(86,150,BLEU)+trait('M254 138V162',ROUGE,3.5)+T(86,176,'gestern (hier)',12.5,BLEU)+T(254,176,'heute (aujourd’hui)',12.5,ROUGE)+trait('M86 124V144',BLEU,2)+trait('M254 124V138',ROUGE,2)+T(86,18,'prétérit',12,BLEU)+T(254,18,'présent',12,ROUGE)
      +q(15,28,'Ich * müde.','war','nom')+q(183,28,'Ich * müde.','bin','verbe')+q(15,84,'Wir * Hunger.','hatten','nom')+q(183,84,'Wir * Hunger.','haben','verbe')+fleche(181,45,159,45,GRIS,0,2.5)+fleche(181,101,159,101,GRIS,0,2.5),'Aujourd’hui Ich bin müde, hier Ich war müde. Aujourd’hui Wir haben Hunger, hier Wir hatten Hunger');})();
  const marqueurs=(()=>{const l=[[30,'als Kind','enfant',0],[92,'vor zwei Jahren','il y a 2 ans',1],[142,'letztes Jahr','l’année dernière',0],[198,'letzte Woche','la semaine dernière',1],[242,'vorgestern','avant-hier',0],[278,'gestern','hier',1]];
    return svg(162,fond(162)+r(8,76,304,12,'#F9CFC8')+axe(82)+l.map(([x,a,b,k])=>trait(k?`M${x} 86V112`:`M${x} 78V52`,ROUGE,1.5)+repere(x,82)+T(x,k?127:28,a,12.5)+T(x,k?143:44,b,10.5,GRIS)).join('')+trait('M312 68V96',NOIR,3.5)+T(312,60,'heute',12.5),'Ligne du temps : als Kind, vor zwei Jahren, letztes Jahr, letzte Woche, vorgestern, gestern, heute');})();

  // ── Heure, journée ──
  const heures=svg(178,fond(178)+[[60,15,'Viertel nach','acht','8 h 15'],[170,30,'halb','neun','8 h 30'],[280,45,'Viertel vor','neun','8 h 45']].map(([x,m,a,b,c],i)=>horloge(x,56,48,8,m)+T(x,124,h(a),14)+T(x,142,b,14,i?BLEU:C.jaune[1])+T(x,164,c,13,GRIS)).join(''),'Trois horloges : Viertel nach acht, 8 h 15 ; halb neun, 8 h 30 ; Viertel vor neun, 8 h 45');
  const journee=(()=>{const pos=[[30,118],[84,66],[150,42],[216,66],[268,118]],n=[['der Morgen','le matin',46,138],['der Vormittag','la matinée',66,30],['der Mittag','midi',150,78],['der Nachmittag','l’après-midi',232,30],['der Abend','le soir',238,138]];
    return svg(170,r(0,0,286,170,'#DCEBF7')+r(286,0,54,170,'#3F4A78')+trait('M30 118Q46 42 150 42Q252 42 268 118','#D9861A',2,'stroke-dasharray="5 5"')+r(0,118,340,52,'#CFE3B8')+pos.map(([x,y],i)=>i===0||i===4?p(`M${x-12} 118A12 12 0 0 1 ${x+12} 118Z`,'#F2A230',S):rond(x,y,12,'#F2C230',S)).join('')+p('M318 50A15 15 0 1 0 318 80A19 19 0 0 1 318 50Z','#F4E9B0')
      +n.map(([a,b,x,y])=>T(x,y-10*(y===30),a,12.5)+T(x,y+15-10*(y===30),b,11,GRIS)).join('')+T(312,138,'die Nacht',11.5)+T(312,153,'la nuit',11,GRIS),'La course du soleil : der Morgen, der Vormittag, der Mittag, der Nachmittag, der Abend, puis die Nacht');})();

  // ── École ──
  const parcours=(()=>{const b=(x,y,w,a,c,ht=34)=>r(x,y,w,ht,C[c][0],`rx="7" stroke="${C[c][1]}" stroke-width="1.5"`)+T(x+w/2,y+ht/2+5,a,13);
    return svg(232,fond(232)+p('M30 48L74 48L52 124Z','#2F5E9E',S)+p('M36.500 70L67.500 70L61.700 90L42.300 90Z','#F2C230')+rond(40,42,8,ROUGE,S)+rond(54,38,9,'#4F8A45',S)+rond(67,43,7,'#F2A230',S)+p('M28 46Q52 60 76 46L74 54Q52 64 30 54Z','#CFE0F7',S)+T(52,142,'die Schultüte',12,ROUGE)+T(52,158,'le premier jour',11,GRIS)+T(52,172,'d’école',11,GRIS)
      +fleche(84,80,112,80,GRIS)+b(118,58,118,'Grundschule','jaune',44)+T(177,118,'4 ans (école primaire)',11.5,GRIS)+fleche(150,124,78,186,GRIS,0,2)+fleche(177,124,168,186,GRIS,0,2)+fleche(204,124,272,186,GRIS,0,2)
      +b(14,190,96,'Gymnasium','nom')+b(120,190,96,'Realschule','adj')+b(226,190,108,'Gesamtschule','mauve'),'Le premier jour, la Schultüte. Puis quatre ans de Grundschule, et ensuite Gymnasium, Realschule ou Gesamtschule');})();
  const horaires=(()=>{const X=v=>20+(v-7)*30;
    return svg(150,fond(150)+[7,8,9,10,11,12,13,14,15,16,17].map(v=>trait(`M${X(v)} 84V92`,GRIS,1.5)+T(X(v),106,v+' h',10.5,GRIS)).join('')+r(X(7.75),44,X(13)-X(7.75),38,C.nom[0],`stroke="${BLEU}" stroke-width="2"`)+r(X(13),44,30,38,'#E7EFFB',`stroke="${BLEU}" stroke-width="1.5" stroke-dasharray="4 3"`)+fleche(X(14)+6,63,X(17)+4,63,C.jaune[1],0,3,'stroke-dasharray="6 4"')+trait(`M14 84H328`,GRIS,2)
      +T((X(7.75)+X(13))/2,68,'cours',14,BLEU)+T(X(7.75),32,'début tôt : 7 h 45 ou 8 h',11.5,BLEU,'start')+T(326,16,'fin souvent vers 13 h ou 14 h',11.5,BLEU,'end')+T(326,52,'Ganztagsschule',11.5,C.jaune[1],'end')+T(326,134,'Ganztagsschule : école à journée complète',11.5,C.jaune[1],'end'),'Les cours vont de 7 h 45 ou 8 h jusqu’à 13 h ou 14 h ; la Ganztagsschule continue l’après-midi');})();

  // ── Portrait ──
  const portraits=svg(168,fond(168)+[0,1,2].map(i=>carte(4+i*112,4,108,160)).join('')+tete(58,48,'#B5482A','boucle',{lunettes:1,yeux:'#3E8A4A'})+tete(170,48,'#E3BC5A','raide',{yeux:'#3E7FBF'})+tete(282,48,'#6B4423','court',{barbe:1,yeux:'#6B4423'})
    +[[58,'rote, lockige','Haare','eine Brille'],[170,'lange, blonde','Haare','blaue Augen'],[282,'kurze, braune','Haare','einen Bart']].map(([x,a,b,c])=>T(x,112,a,12.5)+T(x,128,b,12.5)+T(x,151,c,12.5,ROUGE)).join(''),'Trois portraits : cheveux roux bouclés et lunettes ; cheveux longs et blonds, yeux bleus ; cheveux courts et bruns, barbe');
  const taille=(()=>{const Y=v=>190-v*100;
    return svg(206,fond(206)+r(20,Y(1.8),14,180,'#F7E3A1',S)+[...Array(19)].map((_,i)=>trait(`M34 ${Y(i/10)}h${i%5?-5:-9}`,'#4A4036',1)).join('')+T(40,Y(1)+4,'1 m',11,GRIS,'start')+T(40,Y(1.5)+4+6,'1,50 m',11,GRIS,'start')+grand(104,190,155/43.5,perso(0,0,'#3F6FA8'))+trait(`M34 ${Y(1.55)}H136`,ROUGE,2,'stroke-dasharray="5 3"')+trait('M14 190H150',GRIS,2)
      +T(240,40,'1,55 m',22,ROUGE)+T(240,64,'ein Meter',14)+ligne(76,[['fünf','jaune','5'],['und','rien'],['fünfzig','nom','50']],{fs:14,ht:30,gap:0,cx:240,pad:7}).s+T(240,144,'On dit l’unité',12,GRIS)+T(240,160,'avant la dizaine.',12,GRIS)+T(240,188,'Ich bin 1,55 m groß.',13.5),'Une toise indique 1,55 mètre : ein Meter fünfundfünfzig, le 5 se dit avant le 50');})();

  // ── Allemagne ──
  const Z=[5,55.3,16,47],bl='stroke="#fff" stroke-width="3" paint-order="stroke"';
  const carteDE=zone(Z,{'#F2DFA6':['Germany']},pos=>{const v=(a,b,s,dx,dy,an,e)=>{const [x,y]=pos(a,b);return (e?r(x-4,y-4,8,8,ROUGE,'stroke="#fff" stroke-width="1.2"'):rond(x,y,4,BLEU,'stroke="#fff" stroke-width="1.2"'))+T(x+dx,y+dy,s,12,e?ROUGE:NOIR,an,bl);},[zx,zy]=pos(10.98,47.42);
    return v(13.4,52.52,'Berlin',0,-9,'middle',1)+v(10,53.55,'Hamburg',9,4,'start',1)+v(8.8,53.08,'Bremen',-2,17,'middle',1)+v(11.58,48.14,'München',0,-9,'middle')+v(9.18,48.78,'Stuttgart',0,-9,'middle')+v(6.78,51.23,'Düsseldorf',8,4,'start')+v(8.24,50.08,'Wiesbaden',8,4,'start')+v(9.73,52.37,'Hannover',8,4,'start')+v(13.74,51.05,'Dresden',-8,4,'end')+v(10.13,54.32,'Kiel',8,5,'start')
      +p(`M${zx-11} ${zy+8}L${zx} ${zy-9}L${zx+11} ${zy+8}Z`,'#7D7668','stroke="#fff" stroke-width="1"')+T(zx-14,zy+6,'Zugspitze',11,NOIR,'end',bl)+T(...pos(6.5,54.6),'Nordsee',12.5,'#1F4E80','middle',bl)+T(...pos(13.3,54.85),'Ostsee',12.5,'#1F4E80','middle',bl);},'Carte d’Allemagne : trois villes-États, Berlin, Hamburg et Bremen, et sept capitales de Länder');
  const division=(()=>{const [lonO,latN,lonE,latS]=[5,55.3,16,47],[x0,y0]=xy(lonO,latN),k=240/(xy(lonE,latS)[0]-x0),pos=(a,b)=>{const q=[(a+180)/360*340,(84-b)/144*160.48];return [+((q[0]-x0)*k-20).toFixed(1),+((q[1]-y0)*k+2).toFixed(1)];};
    const L=[[10.95,54.1],[10.8,53.6],[10.6,53.4],[11.2,53.1],[11.6,53],[11,52.8],[11,52.1],[10.6,51.9],[10.6,51.6],[10,51.4],[10.05,51],[10.1,50.6],[10.5,50.4],[11.2,50.35],[11.6,50.45],[11.95,50.4],[12.15,50.2]],li=L.map(([a,b])=>pos(a,b).join(' ')).join('L'),tr=`transform="translate(-20 2) scale(${k.toFixed(3)}) translate(${-x0} ${-y0})"`,[bx,by]=pos(13.4,52.52);
    return svg(222,fond(222,'#EAF1F6')+`<clipPath id="allemand-5e-pays"><path ${tr} d="${MONDE.Germany}"/></clipPath><g ${tr}>${p(MONDE.Germany,'#CFE0F7')}</g><g clip-path="url(#allemand-5e-pays)">${p(`M${li}L${pos(16,50).join(' ')}L${pos(16,55.3).join(' ')}L${pos(11,55.3).join(' ')}Z`,'#F2C9A8')}${trait('M'+li,ROUGE,3,'stroke-dasharray="6 4"')}</g>`
      +T(...pos(9,50.9),'RFA',16,BLEU)+T(pos(12.4,51.4)[0],pos(12.4,51.4)[1],'RDA',16,'#8A4310')+rond(bx,by,4.5,ROUGE,'stroke="#fff" stroke-width="1.5"')+T(bx,by-9,'Berlin',11.5,ROUGE,'middle',bl)
      +trait('M226 24V198',GRIS,2.5)+[[24,'1949','deux États'],[82,'1961','mur de Berlin'],[140,'9 nov. 1989','chute du mur'],[198,'3 oct. 1990','réunification']].map(([y,a,b])=>repere(226,y)+T(238,y+1,a,13,ROUGE,'start')+T(238,y+16,b,12,NOIR,'start')).join(''),'De 1949 à 1990, la RFA à l’ouest et la RDA à l’est. Frise : 1949 deux États, 1961 mur de Berlin, 9 novembre 1989 chute du mur, 3 octobre 1990 réunification');})();

  const ap=s=>s.replace(/’/g,"'");
  return {
    'present':[
      {id:'allemand-5e-forts',titre:'Verbes forts : seuls du et er / sie / es changent',avant:'Les verbes forts',svg:forts,note:'ich, wir, ihr et sie / Sie gardent la voyelle de l’infinitif.'},
      {id:'allemand-5e-voyelles',titre:'Voyelle brève ou longue ?',avant:'Prononciation',svg:voyelles,note:'La longueur de la barre représente la durée du son.'}],
    'accusatif':[
      {id:'allemand-5e-cas',titre:'Le même chien, deux fonctions',avant:'Les cas en allemand',svg:cas,note:'Quand le nom masculin devient COD, der devient den.'},
      {id:'allemand-5e-pronoms',titre:'Les pronoms : du nominatif à l’accusatif',avant:ap('Les pronoms personnels à l’accusatif'),svg:pronAcc,note:'En haut de chaque case, le sujet ; en bas, le COD. Exemple : Ich liebe dich.'}],
    'modaux':[
      {id:'allemand-5e-modal-fin',titre:'La particule : détachée ou collée ?',avant:ap('La construction : l’infinitif à la fin'),svg:colle},
      {id:'allemand-5e-regles',titre:'nicht dürfen et nicht müssen',avant:'Le règlement intérieur',svg:regles,note:'Coche verte : c’est permis. Croix rouge : ce n’est pas permis.'}],
    'place-verbe':[
      {id:'allemand-5e-inversion',titre:'L’inversion tourne autour du verbe',avant:ap('Règle d’or'),svg:inversion},
      {id:'allemand-5e-trois-places',titre:'Trois phrases, trois places du verbe',avant:'La subordonnée',svg:troisPlaces,note:'En rouge, le verbe conjugué. Après weil, dass ou wenn, il part à la fin de la subordonnée.'}],
    'prepositions':[
      {id:'allemand-5e-wo-wohin',titre:'Wo? Wohin? Woher?',avant:'Où ? ou Où vas-tu',svg:woWohin,note:'im = in dem ; ins = in das.'},
      {id:'allemand-5e-fudgo',titre:'FUDGO : cinq prépositions suivies de l’accusatif',avant:'Les prépositions + accusatif',svg:fudgo,note:'Devant une heure, um veut dire « à » : um 8 Uhr.'}],
    'preterit':[
      {id:'allemand-5e-hier',titre:'D’aujourd’hui à hier',avant:'La conjugaison',svg:hierAuj},
      {id:'allemand-5e-marqueurs',titre:'Les marqueurs du passé',avant:'Les marqueurs du passé',svg:marqueurs,note:'L’ordre compte, les distances ne sont pas à l’échelle.'}],
    'heure-quotidien':[
      {id:'allemand-5e-heures',titre:'halb neun : 8 h 30',avant:ap('L’heure courante'),svg:heures,note:'Dès la demi-heure, on nomme déjà l’heure qui vient : neun.'},
      {id:'allemand-5e-journee',titre:'Les moments de la journée',avant:'Les moments de la journée',svg:journee}],
    'ecole-loisirs':[
      {id:'allemand-5e-horaires',titre:'Une matinée de cours en Allemagne',avant:ap('L’école en Allemagne'),svg:horaires},
      {id:'allemand-5e-parcours',titre:'De la Grundschule aux trois écoles',avant:'Les fournitures',svg:parcours}],
    'portrait':[
      {id:'allemand-5e-portraits',titre:'Er / Sie hat…',avant:'Décrire le physique',svg:portraits,note:'rote, lockige : roux et bouclés ; eine Brille : des lunettes ; einen Bart : une barbe (accusatif masculin). On dit aussi : Sie trägt eine Brille.'},
      {id:'allemand-5e-taille',titre:'Wie groß bist du?',avant:'Les données chiffrées',svg:taille}],
    'allemagne':[
      {id:'allemand-5e-laender',titre:'Villes-États et capitales de Länder',avant:'Quelques Länder',svg:carteDE,note:'Carré rouge : ville-État (Berlin est aussi la capitale fédérale). Rond bleu : capitale d’un Land. La carte montre 10 des 16 Länder ; les noms des autres sont sous le tableau.'},
      {id:'allemand-5e-division',titre:'L’Allemagne divisée, puis réunie',avant:ap('Repères d’histoire'),svg:division,note:'RFA à l’ouest, RDA à l’est, de 1949 à 1990. Tracé de la frontière simplifié.'}]
  };
})();
