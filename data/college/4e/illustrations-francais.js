// Illustrations des cours de français 4e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['francais-4e']=(function(){
  const {svg,r,p,num,S,fleche}=ILLU;

  // ── Outils du fichier ──
  const LG={};[[26,'i.,:!’'],[28,'j '],[30,'I'],[34,'l'],[38,'fJ'],[40,'t'],[42,'r'],[44,'-'],[46,'?'],[48,'cz'],[50,'s'],[52,'«»'],[54,'evy'],[56,'akxF'],[58,'ouL'],[60,'bdhnpqE'],[62,'gZ'],[64,'STY'],[66,'P'],[68,'CKX'],[70,'BR'],[72,'V'],[74,'GU'],[76,'AN'],[78,'DH…'],[80,'OQ'],[86,'w'],[88,'mMœ'],[112,'W']].forEach(([w,l])=>[...l].forEach(c=>LG[c]=w));
  const larg=(s,fs)=>[...s.replace(/<[^>]*>/g,'')].reduce((n,c)=>n+(LG[c]||LG[c.normalize('NFD')[0]]||56),0)*fs/100;
  const N='#2B2B3A',R='#B3261E',V='#2F6239',B='#1F4F7A',O='#7A5A08',L='#5B3E8C',G='#4A4658';
  const T=(x,y,s,fs=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${fs}" font-weight="800" fill="${c}">${s}</text>`;
  const TT=(x,y,l,fs=11,c=N,a)=>l.map((s,i)=>T(x,y+i*(fs+2.5),s,fs,c,a)).join('');
  const h=s=>`<tspan fill="${R}" text-decoration="underline">${s}</tspan>`;
  // Couleurs : [fond, bord]
  const C={verbe:['#F9CFC8',R],nom:['#CFE0F7',B],adj:['#CDEBC9',V],circ:['#FFE7A3',O],cod:['#E2D0F5',L],rien:['#fff','#C9C5D6'],nu:['none',G]};
  const ligne=(y,l,{fs=13,gap=5,pad=6,ht=25,cx=170}={})=>{
    const ws=l.map(([a,,e])=>Math.max(larg(a,fs)+2*pad,e?larg(e,10.5)+2:0));
    let X=cx-(ws.reduce((a,b)=>a+b,0)+gap*(l.length-1))/2;const b=[];let s='';
    l.forEach(([a,c='rien',e],i)=>{const w=ws[i],m=+(X+w/2).toFixed(1),[f,st]=C[c];
      s+=(c==='nu'?'':r(X.toFixed(1),y,w.toFixed(1),ht,f,`rx="5" stroke="${st}" stroke-width="1.5"`))+T(m,y+ht/2+fs*.35,a,fs)+(e?T(m,y+ht+13,e,10.5,c==='rien'?G:st):'');
      b.push({x:m,g:+X.toFixed(1),d:+(X+w).toFixed(1)});X+=w+gap;});
    return {s,b};};
  const arc=(x1,x2,y,ha=12,c=R)=>fleche(x1,y,x2,y,c,x2>x1?-ha:ha,2.2);
  const fond=(ht,c='#F6F4FC')=>r(0,0,340,ht,c);
  const carte=(x,y,w,ht,f='#fff',c='#D5D0E4')=>r(x,y,w,ht,f,`rx="8" stroke="${c}" stroke-width="1.5"`);
  const trait=(d,c='#4A4036',e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const gens=(x,y,c,k=1)=>rond(x,y-28*k,5.5*k,c)+p(`M${x-8*k} ${y}V${y-13*k}Q${x-8*k} ${y-20*k} ${x} ${y-20*k}Q${x+8*k} ${y-20*k} ${x+8*k} ${y-13*k}V${y}Z`,c);
  const puce=(x,y,s,c=G)=>r(x-larg(s,11)/2-6,y-12,larg(s,11)+12,17,c,'rx="8"')+T(x,y+1,s,11,'#fff');
  const suite=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const TI='stroke-dasharray="4 3"';

  // ═══ 1. Fiction et réel ═══
  const registres=(()=>{const H=70,q=(i,l,c,ti,ex,oui)=>{const y=6+i*H,m=y+24;return carte(4,y,148,48,'#FFF6DC','#4A4036')+TT(78,m-(l.length-1)*6.75+4,l,11)+fleche(152,m,206,m,oui?V:R,0,2.5)+puce(178,m-9,oui?'oui':'non',oui?V:R)
        +carte(208,y,128,48,C[c][0],C[c][1])+T(272,y+20,ti,12,C[c][1])+T(272,y+37,ex,10.5)+fleche(78,y+48,78,y+H-1,oui?R:V,0,2.5)+puce(104,y+62,oui?'non':'oui',oui?R:V);};
    return svg(276,fond(276)+q(0,['Un fait surnaturel','surgit-il ?'],'adj','réalisme','La Parure',0)+q(1,['Est-il accepté','sans surprise ?'],'circ','merveilleux','contes de fées',1)+q(2,['Est-il expliqué','par la science ?'],'nom','science-fiction','villes du futur',1)
      +carte(4,216,332,55,C.cod[0],L)+T(170,234,'fantastique : on hésite',12.5,L)+T(170,249,'explication rationnelle ou surnaturelle ?',11)+T(170,262,'Le Horla',10.5),
      'Arbre de questions : sans surnaturel, réalisme ; surnaturel accepté, merveilleux ; expliqué par la science, science-fiction ; sinon, fantastique');})();
  const pdv=(()=>{const oeil=(x,y,c)=>p(`M${x-13} ${y}Q${x} ${y-13} ${x+13} ${y}Q${x} ${y+13} ${x-13} ${y}Z`,'#fff',`stroke="${c}" stroke-width="2"`)+rond(x,y,4.5,c);
    const bulle=(x,y)=>p(`M${x-15} ${y}q0 -11 15 -11q15 0 15 11q0 10 -15 10q-15 0 -15 -10Z`,'#FFF6DC','stroke="#4A4036" stroke-width="1.5"')+rond(x-4,y+15,2.2,'#4A4036')+T(x,y+4,'…',13);
    return svg(212,fond(212)+['interne','externe','omniscient'].map((s,i)=>carte(4+i*112,4,108,204)+T(58+i*112,23,s,13,[B,O,L][i])).join('')
      // interne : on voit depuis le personnage A
      +p('M34 92L106 62V142Z','#CFE0F7')+gens(26,140,B,1.5)+gens(88,140,'#9A94AE',1.2)+bulle(28,62)
      // externe : caméra
      +p('M170 66L134 142H206Z','#FFE7A3')+r(154,40,26,18,'#4A4658','rx="3"')+p('M180 45L190 40V58L180 53Z','#4A4658')+p('M162 58h10l5 8h-20Z','#4A4658')+gens(154,140,'#7B7394',1.3)+gens(188,140,'#9A94AE',1.3)
      // omniscient
      +oeil(282,42,L)+p('M282 54L240 142H324Z','#E2D0F5')+gens(262,140,'#7B7394',1.3)+gens(302,140,'#9A94AE',1.3)+bulle(261,82)+bulle(303,82)
      +[['On voit par les','yeux d’un','personnage.'],['On voit de','l’extérieur, comme','une caméra.'],['Le narrateur sait','tout, même les','pensées.']].map((l,i)=>TT(58+i*112,164,l,11)).join(''),
      'Point de vue interne : par les yeux d’un personnage. Externe : comme une caméra. Omniscient : le narrateur connaît toutes les pensées');})();

  // ═══ 2. Dire l'amour ═══
  const sonnet=(()=>{let y=18,s='',k=0;const g=[];[[4,'quatrain',B],[4,'quatrain',B],[3,'tercet',O],[3,'tercet',O]].forEach(([n,nom,c])=>{const y0=y;for(let i=0;i<n;i++){k++;const d=k===14;s+=T(68,y+4,k,10.5,G,'end')+trait(`M80 ${y}H${[196,188,200,192][k%4]}`,d?R:c,d?5:3);y+=14;}
        s+=trait(`M212 ${y0-5}H219V${y-9}H212`,c,2)+T(228,(y0+y)/2-3,nom+' : '+n+' vers',12,c,'start');y+=12;});
    return svg(266,fond(266)+carte(38,4,170,238)+s+T(228,246,'chute : vers 14',12,R,'start')+T(123,259,'4 + 4 + 3 + 3 = 14 vers',12),'Silhouette d’un sonnet : deux quatrains puis deux tercets, 14 vers, le dernier est la chute');})();
  const octo=(()=>{const l=['Mi','gnonn’','a','llons','voir','si','la','ro'];const A=ligne(44,l.map((a,i)=>[a,'nom',''+(i+1)]),{fs:13,gap:3,pad:5}),b=A.b,e=b[7].d;
    const sh=-10;return svg(156,fond(156)+T(170,22,'« Mignonne, allons voir si la rose »',13.5)+`<g transform="translate(${sh} 0)">${A.s}${T(e+14,61,'(se)',12,R)}</g>`+T(170,104,'8 syllabes : un octosyllabe',14,B)+T(170,126,'« e » de Mignonne, devant une voyelle : muet',11.5,R)+T(170,144,'« e » de rose, en fin de vers : muet',11.5,R),
      'Le vers de Ronsard découpé en huit syllabes : Mi, gnonn’, a, llons, voir, si, la, ro. Les e muets ne comptent pas');})();
  const rimes=svg(168,fond(168)+[['plates','A A B B',[[0,1],[2,3]]],['croisées','A B A B',[[0,2],[1,3]]],['embrassées','A B B A',[[0,3],[1,2]]]].map(([a,m,l],i)=>{const x=4+i*112,q=m.split(' ');return carte(x,4,108,160)+T(x+54,23,a,13)+q.map((k,j)=>{const y=48+j*28;return trait(`M${x+8} ${y}H${x+[52,46,55,49][j]}`,'#A9A2BD',3)+rond(x+70,y,9,k==='A'?B:O)+T(x+70,y+4,k,12,'#fff');}).join('')+l.map(([u,v])=>{const d=v-u>2?24:12+(u%2)*7;return `<path d="M${x+80} ${48+u*28}C${x+80+d} ${48+u*28} ${x+80+d} ${48+v*28} ${x+80} ${48+v*28}" fill="none" stroke="${q[u]==='A'?B:O}" stroke-width="2.2"/>`;}).join('')+T(x+54,158,m.replace(/ /g,''),12,G);}).join(''),'Rimes plates AABB, croisées ABAB, embrassées ABBA');

  // ═══ 3. Individu et société ═══
  const dilemme=(()=>{const col=(x,c,t1,l1,t2,l2)=>carte(x,92,156,54,C[c][0],C[c][1])+T(x+78,110,t1,12.5,C[c][1])+TT(x+78,126,l1,11)+fleche(x+78,147,x+78,166,G,0,2.5)+carte(x,168,156,46,'#fff',C[c][1])+T(x+78,185,t2,11.5,R)+T(x+78,202,l2,11);
    return svg(244,fond(244)+gens(170,56,G,1.5)+T(170,76,'Rodrigue',13)+fleche(150,42,72,88,L,8,2.8)+fleche(190,42,268,88,B,-8,2.8)
      +T(64,34,'l’amour',15,L)+T(276,34,'l’honneur',15,B)+T(64,50,'pour Chimène',11,G)+T(276,50,'de sa famille',11,G)
      +col(6,'cod','Ne pas se battre',['Il épargne le père','de Chimène.'],'perte','son honneur')+col(178,'nom','Se battre',['Il tue le comte','et venge son père.'],'perte','celle qu’il aime')+T(170,234,'Chaque choix entraîne une perte.',13,R),
      'Rodrigue entre deux valeurs : s’il épargne le comte, il perd l’honneur ; s’il le tue, il perd Chimène');})();
  const scene=svg(222,r(0,0,340,222,'#F6F4FC')+r(40,6,260,116,'#FFF3D1',S)+p('M40 6H76Q72 70 50 122H40Z','#A8322B',S)+p('M300 6H264Q268 70 290 122H300Z','#A8322B',S)+r(30,118,280,10,'#8A5E3A',S)+gens(118,116,B,1.5)+gens(222,116,V,1.5)+fleche(136,78,204,78,R,0,2.8)+fleche(204,92,136,92,R,0,2.8)+num(1,170,62)+T(170,30,'les personnages',11.5,G)
      +[52,86,120,154,188,222,256,290].map(x=>gens(x,206,'#6A6480',.95)).join('')+T(170,219,'le public',11.5,G)
      +carte(2,138,56,22,'#E2D0F5',L)+T(30,153,'l’auteur',11,L)+fleche(60,149,166,168,L,-5,2.8)+num(2,120,146)+'','Sur scène les personnages se parlent ; en même temps l’auteur s’adresse aux spectateurs');

  // ═══ 4. Informer ═══
  const article=svg(262,fond(262)+r(34,6,272,250,'#fff',S)+num(1,18,22)+T(170,26,'Transports',11,R)
      +num(2,18,48)+T(170,54,'Un pont ferme six mois',19)
      +num(3,18,82)+r(46,66,248,32,'#EDEAF6')+[75,82,89].map((y,i)=>trait(`M54 ${y}H${[286,284,200][i]}`,N,3)).join('')
      +num(4,18,140)+[0,1].map(c=>suite(c?4:11,i=>trait(`M${46+c*132} ${112+i*8+(c?84:0)}H${46+c*132+(i%4===3?84:112)}`,'#A9A2BD',2.2))).join('')
      +num(5,18,210)+T(46,213,'Et les piétons ?',12,N,'start')+suite(4,i=>trait(`M46 ${223+i*8}H${i===3?130:158}`,'#A9A2BD',2.2))
      +r(178,108,116,62,'#CFE6F4',S)+r(178,148,116,22,'#8DB6D6')+trait('M178 140H294M196 140V152M276 140V152',"#6B5A48",4)+trait('M180 140Q236 104 292 140','#6B5A48',3)+num(6,322,138)+T(236,183,'Le pont, hier.',10.5,G)
      +num(7,322,244)+T(294,247,'signature',11.5,N,'end'),'Un article de presse : surtitre, titre, chapeau, corps, intertitre, photo avec légende, signature');
  const cadrage=(()=>{const foule=(x,y)=>[[0,0],[16,3],[32,-1]].map(([a,b],i)=>gens(x+a,y+b,[B,V,O][i],.85)).join('');
    const rue=r(14,28,312,66,'#DCE8F1')+r(14,80,312,14,'#CFC9BC')+[14,70,252,296].map((x,i)=>r(x,[38,32,36,42][i],i===3?30:44,80-[38,32,36,42][i]-0,'#C9C1D8','stroke="#9E95B3"')).join('')+foule(148,90);
    return svg(236,fond(236)+T(170,20,'Un même événement : 3 personnes dans une rue',12)+rue+r(138,54,56,40,'none',`stroke="${R}" stroke-width="2.5" ${TI}`)+r(16,30,308,62,'none',`stroke="${B}" stroke-width="2.5" ${TI}`)
      +fleche(120,97,90,110,R,0,2.2)+fleche(220,97,250,110,B,0,2.2)
      +r(20,114,136,72,'#DCE8F1',S)+r(20,170,136,16,'#CFC9BC')+gens(48,184,B,1.9)+gens(88,186,V,1.9)+gens(128,183,O,1.9)
      +r(184,114,136,72,'#DCE8F1',S)+r(184,166,136,20,'#CFC9BC')+[184,216,266,296].map((x,i)=>r(x,[134,130,132,138][i],24,166-[134,130,132,138][i],'#C9C1D8','stroke="#9E95B3"')).join('')+[238,246,254].map((x,i)=>gens(x,178,[B,V,O][i],.4)).join('')
      +T(88,204,'cadrage serré',12,R)+T(88,221,'« La rue envahie »',11.5)+T(252,204,'cadrage large',12,B)+T(252,221,'« Une rue presque vide »',11.5),
      'Trois personnes dans une rue : cadrées de près elles semblent une foule, cadrées de loin la rue paraît vide');})();

  // ═══ 5. La ville ═══
  const visages=(()=>{const im=(x,w,h,f,fe,o)=>r(x,122-h,w,h,f,S)+[...Array(Math.floor(h/16)-0)].map((_,j)=>[0,1].map(i=>r(x+6+i*(w-20),122-h+7+j*15,8,8,(i+j)%3===o?'#8A84A3':fe)).join('')).join('');
    return svg(196,r(0,0,168,196,'#E3EEF8')+r(172,0,168,196,'#D5CFDF')+r(0,122,168,8,'#CFC7B5')+r(172,122,168,8,'#8D8799')+T(84,20,'rêve, réussite, liberté',12.5,V)+T(256,20,'solitude, misère, danger',12.5,R)
      +im(8,40,76,'#F3E3C0','#FFD65C',9)+im(56,36,58,'#F7D9C8','#FFD65C',9)+r(100,62,62,60,'#F3E3C0',S)+r(106,86,22,28,'#FFE7A3',S)+r(134,86,22,28,'#FFE7A3',S)+r(100,70,62,11,R,S)+T(131,57,'grand magasin',10.5)+[[30,B],[50,V],[68,L],[88,O],[118,B],[140,V]].map(([x,c])=>gens(x,130,c,.72)).join('')
      +im(180,40,84,'#8F87A3','#4A4658',9)+im(226,34,66,'#7D7592','#4A4658',9)+im(294,38,88,'#8F87A3','#4A4658',9)+gens(276,130,'#2B2B3A',.95)
      +TT(84,150,['foule, lumières, vitrines','rencontres, travail'],11.5)+T(84,186,'Rastignac veut conquérir Paris',10.5,G)+TT(256,150,['quartiers ouvriers','isolement, pollution'],11.5)+T(256,186,'Zola, L’Assommoir',10.5,G),
      'Deux visages de la ville : la foule, les lumières et les vitrines d’un côté ; la solitude et la misère de l’autre');})();
  const pieuvre=(()=>{const tent=(d)=>trait(d,'#4A4036',13)+trait(d,'#8E7FA8',10);
    return svg(238,r(0,0,340,170,'#CFE3B4')+[[8,14],[262,10],[10,112],[266,112]].map(([x,y])=>r(x,y,66,46,'#E5D27E','stroke="#A8954A"')+trait(`M${x+12} ${y+4}V${y+42}M${x+24} ${y+4}V${y+42}M${x+36} ${y+4}V${y+42}M${x+48} ${y+4}V${y+42}`,'#A8954A',1.5)).join('')
      +tent('M140 88Q100 92 88 62T44 38')+tent('M200 88Q240 92 252 60T298 34')+tent('M140 112Q108 106 96 128T46 136')+tent('M200 112Q232 106 244 128T296 136')
      +rond(170,98,48,'#8E7FA8',S)+[[136,30,16],[154,46,18],[174,38,16],[192,26,14]].map(([x,ht,w])=>r(x-2,104-ht,w,ht,'#E4DDF0','stroke="#4A4036" stroke-width="1.2"')+r(x+2,110-ht,4,5,'#F2C230')+r(x+8,110-ht,4,5,'#F2C230')).join('')+T(170,124,'la ville',13,'#fff')
      +T(170,22,'les campagnes',13,V)+r(0,170,340,68,'#F6F4FC')+T(170,190,'Verhaeren, Les Villes tentaculaires (1895)',12.5)+T(170,209,'comparé : la ville ; image : la pieuvre',11.5,L)+T(170,228,'Effet : elle semble vivante et dévore les champs.',11.5,R),
      'Une ville dessinée comme une pieuvre dont les tentacules attrapent les champs');})();

  // ═══ 6. Phrase complexe ═══
  const liens=(()=>{const un=(y,t,c,l,note)=>{const A=ligne(y+26,l,{fs:13,gap:5,pad:7});return carte(4,y,332,76)+T(14,y+18,t,12.5,C[c][1],'start')+A.s+T(170,y+68,note,10.5,G);};
    return svg(246,fond(246)+un(4,'juxtaposées','nom',[['Il pleut','nom'],[h(','),'nu'],['je reste.','nom']],'un signe de ponctuation')+un(84,'coordonnées','adj',[['Il pleut','adj'],[h('donc'),'nu'],['je reste.','adj']],'une conjonction de coordination')+un(164,'subordonnée','cod',[['Je pense','rien'],[h('qu’')+'il viendra.','cod']],'principale + subordonnée, qui dépend d’elle'),
      'Trois façons de relier deux propositions : une virgule, une conjonction de coordination, un mot subordonnant');})();
  const relative=(()=>{const E=ligne(38,[['Le roman','nom','antécédent'],['que','cod','COD de « lis »'],['je lis','nu'],['est passionnant.','nu']],{fs:13,gap:9,pad:5}),b=E.b;
    return svg(126,fond(126)+E.s+r(b[1].g-5,32,b[2].d-b[1].g+6,54,'none',`rx="7" stroke="${L}" stroke-width="2" ${TI}`)+arc(b[1].x,b[0].x,35,10,R)+T(190,16,'relative : elle complète le nom',12,L)+T(170,112,'« que » remplace « le roman » : je lis le roman.',12),'Le roman que je lis est passionnant : la relative complète l’antécédent roman');})();
  const deuxQue=(()=>{const un=(y,l,c,t,l2,n)=>{const A=ligne(y+28,l,{fs:13.5,gap:5,pad:6});return carte(4,y,332,110)+T(14,y+19,t,12.5,C[c][1],'start')+A.s+fleche(170,y+55,170,y+70,G,0,2.2)+T(182,y+67,'je remplace',10.5,G,'start')+T(170,y+86,l2,13)+T(170,y+102,n,11,G);};
    return svg(232,fond(232)+un(4,[['Le livre','nom'],[h('que'),'cod'],['je lis','nu']],'cod','« que » pronom relatif',`Le livre ${h('lequel')} je lis`,'que = le livre (antécédent, un nom)')+un(118,[['Je crois','verbe'],[h('que'),'circ'],['tu as raison.','nu']],'circ','« que » conjonction',`Je crois ${h('cela')}.`,'après un verbe, sans antécédent'),'Que pronom relatif a un antécédent et se remplace par lequel ; que conjonction suit un verbe, et la complétive se remplace par cela');})();

  // ═══ 7. Circonstancielles ═══
  const logique=(()=>{const un=(y,c,a,na,b2,nb,m,mode,pt)=>carte(6,y+22,128,40,C[c][0],C[c][1])+T(70,y+47,a,12.5)+r(206,y+22,128,40,pt?'#fff':C[c][0],`rx="8" stroke="${C[c][1]}" stroke-width="${pt?2:1.5}" ${pt?TI:''}`)+T(270,y+47,b2,12.5)+fleche(138,y+42,202,y+42,C[c][1],0,2.6)+T(170,y+34,m,11.5,C[c][1])+T(70,y+15,na,11.5,G)+T(270,y+15,nb,11.5,G)+(mode?T(170,y+76,mode,11.5,C[c][1]):'');
    return svg(258,fond(258)+un(0,'nom','il est malade','cause (avant)','il reste chez lui','fait','','parce que + indicatif')+un(84,'adj','il a tant couru','fait','il est épuisé','conséquence (après)','qu’','tant… que + indicatif : résultat constaté')+un(168,'circ','je parle fort','fait','tu m’entendes','but (visé)','pour que','pour que + subjonctif : pas encore réalisé',1),
      'La cause vient avant le fait, la conséquence après. Le but est un résultat voulu, pas encore réalisé');})();
  const hypothese=(()=>{const un=(y,c,a,ta,b2,tb,n)=>carte(4,y,332,72)+T(14,y+17,n,11.5,C[c][1],'start')+r(12,y+24,144,26,C[c][0],`rx="5" stroke="${C[c][1]}" stroke-width="1.5"`)+r(184,y+24,144,26,C[c][0],`rx="5" stroke="${C[c][1]}" stroke-width="1.5"`)+T(84,y+42,a,13)+T(256,y+42,b2,tb.length>15?12:13)+fleche(158,y+37,182,y+37,C[c][1],0,2.4)+T(84,y+65,ta,11,G)+T(256,y+65,tb,11,G);
    return svg(256,fond(256)+un(4,'adj','Si tu viens,','présent','je serai content.','futur','possible')+un(80,'circ','Si tu venais,','imparfait','je serais content.','conditionnel présent','hypothèse')+un(156,'verbe','Si tu étais venu,','plus-que-parfait','j’aurais été content.','conditionnel passé','irréel du passé')+T(170,247,'Jamais de conditionnel après « si ».',12.5,R),
      'Si et présent, futur ; si et imparfait, conditionnel présent ; si et plus-que-parfait, conditionnel passé');})();

  // ═══ 8. Le verbe ═══
  const radicaux=(()=>{const un=(y,c,t,a,b2,re,n)=>{const wa=larg(a,16)+18,wb=larg(b2,16)+18;return T(12,y+12,t,12.5,C[c][1],'start')+r(12,y+20,wa,30,'#CFE0F7',`rx="5" stroke="${B}" stroke-width="1.5"`)+T(12+wa/2,y+41,a,16)+T(12+wa+10,y+41,'+',15,G)+r(12+wa+20,y+20,wb,30,C[c][0],`rx="5" stroke="${C[c][1]}" stroke-width="1.5"`)+T(12+wa+20+wb/2,y+41,b2,16,R)+T(186,y+41,'=',15,G)+T(200,y+41,re,14.5,N,'start')+T(12,y+66,n,11,G,'start');};
    const s=y=>trait(`M10 ${y}H330`,'#D5D0E4',1.5);
    return svg(232,fond(232)+un(4,'adj','Futur','chanter','ai','je chanterai','radical du futur + terminaison du futur')+s(78)+un(82,'circ','Conditionnel présent','chanter','ais','je chanterais','radical du futur + terminaison de l’imparfait')+s(156)+un(160,'cod','Subjonctif présent','finiss','e','que je finisse','radical de « ils finissent » + -e, -es, -e, -ions, -iez, -ent'),
      'Je chanterai : radical du futur et ai. Je chanterais : même radical et ais. Que je finisse : radical de ils finissent et e');})();
  const recit=(()=>svg(178,fond(178)+T(66,18,'plus-que-parfait',12,O)+T(66,34,'Il avait plu toute la nuit.',10.5)+r(8,44,112,26,C.circ[0],`rx="5" stroke="${O}"`)+T(64,61,'avant',11.5,O)
      +r(128,92,200,26,'#CFE0F7',`rx="5" stroke="${B}"`)+T(228,109,'imparfait : arrière-plan',11.5,B)+[170,230,290].map(x=>p(`M${x} 52L${x+8} 66L${x} 80L${x-8} 66Z`,R)+trait(`M${x} 78V91`,R,2)).join('')+T(230,42,'passé simple : premier plan',12,R)
      +fleche(8,130,332,130,G,0,2.5)+T(64,148,'antérieur',11,G)+T(230,148,'les actions se suivent, le récit avance',10.5,G)+T(170,169,'bande : ce qui dure ; losange : une action brève',11,G),'Sur l’axe du récit : le plus-que-parfait avant, l’imparfait en bande d’arrière-plan, le passé simple en actions successives'))();
  const concordance=(()=>{const un=(y,t,v,l,c)=>T(12,y+16,t,12.5,c,'start')+trait(`M20 ${y+58}H320`,G,2.5)+p(`M330 ${y+58}l-12 -6v12Z`,G)+l.map(([x,f,k,w])=>rond(x,y+58,6,k)+T(x,y+47,f,12.5,k)+T(x,y+80,w,10.5,G)).join('')+puce(170,y+30,v,c);
    return svg(190,fond(190)+un(2,'Principale au présent','Il dit qu’il…',[[60,'a été malade',O,'avant'],[170,'est fatigué',N,'en même temps'],[280,'viendra',V,'après']],B)+trait('M10 94H330','#D5D0E4',1.5)+un(98,'Principale au passé','Il a dit qu’il…',[[60,'avait été malade',O,'avant'],[170,'était fatigué',N,'en même temps'],[280,'viendrait',V,'après']],R),
      'Il dit qu’il a été malade, est fatigué, viendra. Il a dit qu’il avait été malade, était fatigué, viendrait');})();

  // ═══ 9. Accords ═══
  const voix=(()=>{const A=ligne(36,[['Le chat','nom'],['mange','verbe'],['la souris.','cod']],{fs:14,gap:16,ht:28}),D=ligne(140,[['La souris','cod','sujet'],['est mangée','verbe','être + participe'],['par le chat.','nom','compl. d’agent']],{fs:14,gap:10,ht:28}),a=A.b,b=D.b;
    return svg(216,fond(216)+T(12,16,'Voix active',12.5,G,'start')+['sujet','verbe','COD'].map((s,i)=>T(a[i].x,31,s,10.5,[B,R,L][i])).join('')+A.s+fleche(a[0].x,67,b[2].x,137,B,0,2.5)+fleche(a[2].x,67,b[0].x,137,L,0,2.5)+T(12,112,'Voix passive',12.5,G,'start')+D.s+T(170,205,'mange : présent ; « est » : présent aussi',11.5,R),'Le COD de la phrase active devient sujet du passif, le sujet devient complément d’agent');})();
  const avoir=(()=>{const A=ligne(44,[['Elle','nu'],['a mangé','verbe'],['les pommes.','cod','COD']],{fs:14,ht:28,gap:6}),D=ligne(152,[['Les pommes','nom'],['qu’','cod','COD'],['elle','nu'],[`a mangé${h('es')}`,'verbe']],{fs:14,ht:28,gap:6}),b=D.b;
    return svg(204,fond(204)+carte(4,4,332,94)+carte(4,104,332,96)+T(14,22,'COD après le verbe : pas d’accord',12,G,'start')+A.s+T(14,122,'COD avant le verbe : accord',12,V,'start')+arc(b[1].x,b[3].x,150,9,V)+fleche(b[1].x-4,150,b[0].x,150,B,7,2)+D.s,'Le participe passé employé avec avoir s’accorde seulement quand le COD est placé avant');})();

  // ═══ 10. Discours rapporté ═══
  const voixRap=svg(250,fond(250)+[['Discours direct','nom','la voix du personnage'],['Discours indirect','verbe','le narrateur rapporte'],['Discours indirect libre','cod','les pensées, de l’intérieur']].map(([a,c,b],i)=>{const y=4+i*82;return carte(4,y,332,78)+T(14,y+18,a,12.5,C[c][1],'start')+T(326,y+18,b,10.5,G,'end');}).join('')
      +T(44,58,'Il déclara :',12.5)+p('M102 32H320Q326 32 326 38V66Q326 72 320 72H102Q96 72 96 66V58L84 52L96 48V38Q96 32 102 32Z','#CFE0F7',S)+T(211,57,`${h('«')} Je partirai demain. ${h('»')}`,13)
      +r(18,114,304,40,'#F7E9C4',S)+T(170,139,`Il déclara ${h('qu’')}il partirait le lendemain.`,13)
      +r(18,196,304,40,'#F7E9C4',S)+r(108,202,206,28,'#E2D0F5','rx="12"')+T(63,221,'Il s’arrêta.',13)+T(211,221,'Partirait-il demain ? Non…',13),'Les paroles au discours direct, indirect et indirect libre');
  const transf=(()=>{const A=(y,l,f)=>ligne(y,l,{fs:13,gap:3,pad:4,...f});
    const a=A(38,[['«','nu'],['J’','nom'],['ai perdu','verbe'],['mon','cod'],['sac','nu'],['hier.','circ'],['»','nu']]),d=A(132,[['qu’','nu'],['elle','nom'],['avait perdu','verbe'],['son','cod'],['sac','nu'],['la veille.','circ']]);
    return svg(216,fond(216)+T(170,24,'Elle dit :',12,G)+a.s+d.s+T(170,122,'Elle dit…',12,G).replace('x="170"','x="28"')+[[1,1,'nom'],[2,2,'verbe'],[3,3,'cod'],[5,5,'circ']].map(([i,j,c])=>fleche(a.b[i].x,66,d.b[j].x,129,C[c][1],0,2.4)).join('')
      +[[46,'nom','pronom : je, elle'],[46,'verbe','temps : plus-que-parfait'],[46,'cod','possessif : mon, son'],[46,'circ','indicateur : hier, la veille']].map(([,c,s],i)=>{const x=i%2?150:12,y=172+Math.floor(i/2)*20;return r(x,y,12,12,C[c][0],`stroke="${C[c][1]}" stroke-width="1.5"`)+T(x+17,y+10,s,10.5,N,'start');}).join(''),
      '« J’ai perdu mon sac hier. » devient : qu’elle avait perdu son sac la veille. Le pronom, le temps, le possessif et l’indicateur de temps changent');})();

  // ═══ 11. Lexique et figures ═══
  const morceaux=(()=>{const f=(y,l,eq)=>{const tot=l.reduce((a,z)=>a+z[2]+4,-4);let x=170-tot/2;return l.map(([a,b,w,c,n])=>{const s=r(x,y,w,38,C[c][0],`rx="5" stroke="${C[c][1]}" stroke-width="2"`)+T(x+w/2,y+25,a,18)+T(x+w/2,y-7,n,10.5,C[c][1])+T(x+w/2,y+54,b,11,G);x+=w+4;return s;}).join('')+T(170,y+74,eq,12);};
    return svg(216,fond(216)+f(24,[['im','contraire',100,'circ','préfixe'],['prévis','prévoir',112,'nom','radical'],['ible','possibilité',100,'adj','suffixe']],'imprévisible : qu’on ne peut pas prévoir')+trait('M12 110H328','#D5D0E4',1.5)+f(132,[['chrono','temps',130,'circ','racine grecque'],['logie','science, parole',130,'nom','racine grecque (logos)']],'chronologie : science du temps'),'Les mots imprévisible et chronologie découpés en éléments');})();
  const figures=(()=>{const oeil=(x,y)=>p(`M${x-28} ${y}Q${x} ${y-28} ${x+28} ${y}Q${x} ${y+28} ${x-28} ${y}Z`,'#fff',S)+rond(x,y,11,'#3F8FD0',S)+rond(x,y,5,'#2B2B3A')+rond(x+3,y-3,2,'#fff'),
      et=(x,y)=>p([...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?9:21;return (i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1);}).join('')+'Z','#F2C230',S);
    const un=(y,t,c,ph,lien)=>carte(4,y,332,104)+T(14,y+18,t,12.5,c,'start')+oeil(56,y+52)+et(284,y+50)+trait(`M96 ${y+52}H252`,c,3)+lien+T(170,y+96,ph,12.5)+T(56,y+80,'comparé',10.5,G)+T(284,y+80,'comparant',10.5,G);
    return svg(220,fond(220)+un(4,'Comparaison : avec un outil',B,'Ses yeux brillent comme des étoiles.',puce(174,56,'comme',B))+un(112,'Métaphore : sans outil',L,'Ses yeux sont des étoiles.',''),'Des yeux rapprochés d’étoiles : avec comme c’est une comparaison, sans outil c’est une métaphore');})();
  const opposes=(()=>{const un=(x,t,c)=>carte(x,4,164,150)+T(x+82,23,t,13,c);
    return svg(160,fond(160)+un(4,'Antithèse',B)+un(172,'Oxymore',L)
      +r(14,44,62,34,C.adj[0],`rx="5" stroke="${V}" stroke-width="1.5"`)+r(96,44,62,34,C.verbe[0],`rx="5" stroke="${R}" stroke-width="1.5"`)+T(45,66,'Je vis,',13)+T(127,66,'je meurs.',12.5)+trait('M86 40V82',G,2,TI)+TT(86,106,['deux idées opposées,','l’une après l’autre'],11.5)+T(86,142,'(Louise Labé)',10.5,G)
      +r(182,44,58,34,C.nom[0],`stroke="${B}" stroke-width="1.5"`)+r(240,44,86,34,C.verbe[0],`stroke="${R}" stroke-width="1.5"`)+T(211,66,'silence',12.5)+T(283,66,'assourdissant',11.5)+TT(254,106,['deux mots contraires','accolés'],11.5)+T(254,142,'un silence assourdissant',10.5,G),
      'Antithèse : je vis, je meurs, deux idées opposées. Oxymore : silence assourdissant, deux mots contraires collés');})();

  // ═══ 12. Écrire et argumenter ═══
  const paragraphe=svg(268,fond(268)+[['Annoncer','verbe','Tout d’abord,',['la ville offre de nombreuses','possibilités de rencontres.']],['Expliquer','nom','En effet,',['des milliers de personnes y vivent','et s’y croisent chaque jour.']],['Illustrer','adj','Ainsi,',['Baudelaire, « À une passante » :','un regard dans la foule.']],['Conclure','circ','donc',['La ville peut être un lieu','de rencontres inattendues.']]].map(([a,c,k,l],i)=>{const y=4+i*66;return carte(4,y,332,56,C[c][0],C[c][1])+num(i+1,20,y+28)+T(36,y+24,a,13,C[c][1],'start')+T(36,y+42,k,11.5,N,'start')+trait(`M118 ${y+10}V${y+46}`,C[c][1],1.5)+TT(228,y+25,l,11.5)+(i<3?fleche(170,y+56,170,y+66,G,0,2):'');}).join(''),
      'Un paragraphe argumentatif en quatre étapes : annoncer, expliquer, illustrer, conclure');
  const convaincre=(()=>{const tete=(x)=>p(`M${x-22} 104V88Q${x-36} 78 ${x-32} 56Q${x-28} 32 ${x} 32Q${x+30} 32 ${x+30} 62L${x+38} 76L${x+30} 79V90Q${x+30} 96 ${x+12} 94V104Z`,'#fff',`stroke="${G}" stroke-width="2"`);
    return svg(204,fond(204)+carte(4,4,164,166,C.nom[0],B)+carte(172,4,164,166,C.verbe[0],R)+T(86,23,'Convaincre',14,B)+T(254,23,'Persuader',14,R)+tete(84)+tete(252)
      +[[72,52],[92,62]].map(([x,y],i)=>{const q=i?7:9;return [...Array(8)].map((_,k)=>{const a=k*Math.PI/4;return trait(`M${x} ${y}L${(x+Math.cos(a)*(q+4)).toFixed(1)} ${(y+Math.sin(a)*(q+4)).toFixed(1)}`,B,3.5);}).join('')+rond(x,y,q,B)+rond(x,y,3.5,'#fff');}).join('')
      +p('M250 80C226 64 232 46 243 46Q249 46 250 53Q251 46 257 46C268 46 274 64 250 80Z',R)
      +T(86,122,'la raison',13)+TT(86,140,['arguments logiques,','exemples, chiffres'],11)+T(254,122,'les émotions',13)+TT(254,140,['exclamations, hyperboles,','vocabulaire affectif'],11)+T(170,192,'Un bon texte combine souvent les deux.',12.5),
      'Convaincre s’adresse à la raison, persuader touche les émotions');})();

  const f=(id,titre,avant,s,x={})=>({id:'francais-4e-'+id,titre,avant,svg:s,...x});
  return {
    'fiction-reel':[f('registres','Réalisme, fantastique, merveilleux ou science-fiction ?','Le fantastique',registres),f('point-de-vue','Qui voit la scène ?','Notions de récit',pdv)],
    'dire-amour':[f('octosyllabe','Compter les syllabes d’un vers','Versification',octo,{note:'Ronsard, XVIe siècle.'}),f('sonnet','L’architecture d’un sonnet','Versification',sonnet),f('rimes','Trois façons de disposer les rimes','Versification',rimes)],
    'individu-societe':[f('dilemme','Le dilemme de Rodrigue','Le Cid de Corneille',dilemme),f('double-enonciation','La double énonciation','Le texte théâtral',scene,{legende:['Les personnages se parlent entre eux','L’auteur s’adresse aussi aux spectateurs']})],
    informer:[f('article','Les éléments d’un article','Lire un article',article,{legende:['Surtitre','Titre','Chapeau : il résume l’essentiel','Corps de l’article','Intertitre','Photo avec sa légende','Signature']}),f('cadrage','Le cadrage change le message','Information objective',cadrage)],
    ville:[f('visages','Deux visages de la grande ville','Le contexte',visages),f('pieuvre','La ville, une pieuvre','Procédés pour dire la ville',pieuvre)],
    'phrase-complexe':[f('liens','Trois façons de relier deux propositions','Phrase simple et phrase complexe',liens),f('relative','La relative complète un nom','La proposition subordonnée relative',relative),f('deux-que','Deux « que » à ne pas confondre','Distinguer',deuxQue)],
    circonstancielles:[f('si','Le système avec « si »','Le système hypothétique',hypothese),f('logique','Cause, conséquence ou but ?','Cause ou conséquence',logique)],
    'verbe-modes':[f('formation-modes','Futur, conditionnel, subjonctif : comment les former','Le subjonctif présent',radicaux),f('recit','Les temps du récit','Valeurs des temps',recit),f('concordance','Avant, pendant, après : la concordance','La concordance',concordance)],
    accords:[f('voix','De la voix active à la voix passive','Voix active',voix),f('avoir','Le COD est-il avant ou après ?','Accord du participe passé employé avec avoir',avoir,{note:'« qu’ » est mis pour « les pommes », féminin pluriel : le participe prend -es.'})],
    'discours-rapporte':[f('trois-discours','Qui entend-on dans le récit ?','Rapporter des paroles',voixRap),f('transformation','Du direct à l’indirect','Transformations',transf,{note:'« Elle dit » est ici au passé simple : le récit est au passé.'})],
    'lexique-figures':[f('formation','Démonter un mot pour le comprendre','Formation des mots',morceaux),f('analogie','Comparaison ou métaphore ?','Figures de style',figures),f('opposes','Antithèse ou oxymore ?','Figures de style',opposes)],
    'ecrire-argumenter':[f('paragraphe','Un paragraphe argumentatif en quatre temps','Construire un paragraphe',paragraphe),f('convaincre','Convaincre et persuader','Convaincre',convaincre)]
  };
})();
