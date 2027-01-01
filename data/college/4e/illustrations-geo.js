// Illustrations des cours de géographie 4e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['geo-4e']=(function(){
  const {svg,r,p,num,S,arbre,maison,fleche,emoji}=ILLU;

  // ── Outils du fichier ──
  const N='#2B2B3A',R='#B3261E',V='#2F6239',B='#1F4F7A',O='#7A5A08',L='#5B3E8C';
  const rose='#FBE9E4',vert='#E6F2E1',bleu='#E3EEF8',jaune='#FFF3D1',lilas='#EEEAF7',gris='#F6F5FB';
  const tx=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const txh=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  const lignes=(x,y,l,f=11,c=N,a='middle')=>l.map((s,i)=>tx(x,y+i*(f+2.5),s,f,c,a)).join('');
  const lig=(d,c=N,e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const pil=(x,y,w,h,f,c)=>r(x,y,w,h,f,`rx="9"${c?` stroke="${c}" stroke-width="1.5"`:''}`);
  const boite=(x,y,w,l,f='#fff',c='#8B8376',ct=N,t=11)=>pil(x,y,w,l.length*(t+2.5)+11,f,c)+lignes(x+w/2,y+t+5,l,t,ct);
  const gens=(x,y,c,k=1)=>rond(x,y-28*k,5.5*k,c)+p(`M${x-8*k} ${y}V${y-13*k}Q${x-8*k} ${y-20*k} ${x} ${y-20*k}Q${x+8*k} ${y-20*k} ${x+8*k} ${y-13*k}V${y}Z`,c);
  const croix=(x,y,a=7,c=R)=>lig(`M${x-a} ${y-a}L${x+a} ${y+a}M${x+a} ${y-a}L${x-a} ${y+a}`,c,3.5);
  const coche=(x,y,c='#2F7D3A')=>lig(`M${x-6} ${y}l4 5l9 -11`,c,3.5);
  const cles=l=>`<div class="illu-cles">${l.map(([c,s])=>`<span><i style="background:${c}"></i>${s}</span>`).join('')}</div>`;
  const zone=(...a)=>ILLU.zone(...a).replace(/stroke-width="\.3"/g,'stroke-width=".08"');
  const n7=(n,x,y)=>`<circle cx="${x}" cy="${y}" r="7.5" fill="#fff" stroke="${R}" stroke-width="1.6"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${R}">${n}</text>`;
  const pt=([x,y],c=N)=>rond(x,y,3.2,c,'stroke="#fff"');
  const nl=(n,q,dx,dy,c)=>(dx||dy?lig(`M${q.join(' ')}l${dx} ${dy}`,N,1)+pt(q,c):'')+n7(n,q[0]+dx,q[1]+dy);
  const trace=(pos,l)=>'M'+l.map(q=>pos(...q).join(' ')).join('L');
  const usine=(x,y)=>r(x,y-18,46,18,'#C9C4BA',S)+p(`M${x} ${y-18}V${y-27}L${x+15} ${y-18}V${y-27}L${x+30} ${y-18}V${y-27}L${x+46} ${y-18}Z`,'#8B95A3',S)+r(x+36,y-44,7,26,'#9A5A48',S);
  const immeuble=(x,y,w,h,c='#9FB0C8')=>r(x,y-h,w,h,c,S)+[...Array(Math.max(1,Math.floor(h/11)-1))].map((_,i)=>lig(`M${x+4} ${y-h+9+i*11}H${x+w-4}`,'#F7E9B4',3)).join('');
  const avion=(x,y,c=B,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})">${p('M-15 -2H8Q15 -2 15 0Q15 2 8 2H-15Z',c)}${p('M-2 0L-9 -12H-5L6 0L-5 12H-9Z',c)}${p('M-15 -6H-12L-9 0L-12 6H-15Z',c)}</g>`;
  const bus=(x,y,c='#C5532B')=>r(x,y-15,30,13,c,`${S} `)+[3,11,19].map(d=>r(x+d,y-12,6,5,'#CFE6F4')).join('')+rond(x+7,y-2,3,'#3A3A40')+rond(x+23,y-2,3,'#3A3A40');
  const auto=(x,y,c='#4C7FBF')=>p(`M${x} ${y-3}V${y-8}H${x+4}L${x+7} ${y-13}H${x+15}L${x+18} ${y-8}H${x+22}V${y-3}Z`,c,S)+rond(x+6,y-3,2.8,'#3A3A40')+rond(x+17,y-3,2.8,'#3A3A40');
  const palmier=(x,y,h=26)=>lig(`M${x} ${y}Q${x+3} ${y-h/2} ${x} ${y-h}`,'#8B5E3C',3)+[[-13,2],[-9,-8],[9,-8],[13,2]].map(([a,b])=>lig(`M${x} ${y-h}Q${x+a*.6} ${y-h+b-4} ${x+a} ${y-h+b+3}`,'#3F8A45',3)).join('');
  const bidon=(x,y)=>[[0,0],[14,0],[28,0],[42,0],[7,-11],[21,-11],[35,-11],[14,-22],[28,-22]].map(([a,b],i)=>r(x+a,y+b-11,13,11,['#C98B6B','#B9A27A','#A8B0B8'][i%3],S)+lig(`M${x+a-1} ${y+b-11}l15 -2.500`,'#6B6459',2)).join('');
  const conteneurs=(x,y,n,m)=>[...Array(m)].map((_,j)=>[...Array(n)].map((_,i)=>r(x+i*11,y-8-j*8,11,8,['#C5532B','#3F7FBD','#D99A2B','#4F8A55'][(i+j*3)%4],'stroke="#2B2B3A" stroke-width=".8"')).join('')).join('');
  const porteC=(x,y)=>p(`M${x} ${y}H${x+78}L${x+70} ${y+13}H${x+8}Z`,'#33455A',S)+conteneurs(x+6,y,5,3)+r(x+63,y-24,9,24,'#fff',S);

  // ═══ 1. Urbanisation ═══
  const cent=(x,u,d)=>[...Array(100)].map((_,i)=>{const a=x+(i%10)*14.6,b=44+Math.floor(i/10)*13.6;return i<u?r(a,b,12,11,'#5C7FA8','rx="2"')+lig(`M${a+3} ${b+4}h6`,'#F7E9B4',2):r(a,b,12,11,d?'#F3DFA0':'#B9D6A0','rx="2"');}).join('');
  const urbains=svg(206,pil(2,2,166,202,bleu)+pil(172,2,166,202,lilas)+tx(85,20,'Aujourd’hui',12.5,B)+tx(255,20,'En 2050 (prévision ONU)',11.5,L)+lignes(85,36,['sur 100 humains'],11)+lignes(255,36,['sur 100 humains'],11)+cent(12,57)+cent(182,70)+tx(85,194,'57 en ville, 43 ailleurs',11.5,B)+tx(255,194,'près de 70 en ville',11.5,L),
    'Sur cent humains, cinquante-sept vivent en ville aujourd’hui, près de soixante-dix en 2050');
  const coupe=svg(228,r(0,0,340,228,gris)+r(0,0,340,118,'#DDEFFA')+r(0,118,340,12,'#8B8790')+lig('M4 124H336','#fff',1.5,'stroke-dasharray="7 6"')
    +[[12,70],[30,96],[49,84],[68,58]].map(([x,h],i)=>immeuble(x,118,i==1?18:16,h,i%2?'#8FA6C6':'#AFC0D8')).join('')+[[94,40],[114,46],[134,34]].map(([x,h])=>immeuble(x,118,17,h,'#D9C7A3')).join('')
    +[166,190,214].map((x,i)=>i==1?immeuble(x,118,18,42,'#C4C0CC'):maison(x,104,18,14)).join('')+maison(252,104,20,14)+arbre(284,110)+maison(304,104,20,14)+arbre(334,110)
    +lig('M88 20V136M158 20V136M240 20V136','#8B8376',1.5,'stroke-dasharray="5 4"')+lignes(44,146,['quartier des','affaires (CBD)'],10.8,B)+tx(123,146,'centre ancien',10.8,O)+tx(199,146,'banlieue',11.5,V)+tx(290,146,'périurbain',11.5,V)+tx(79,181,'CENTRE',12.5,B)+lig('M6 166H154',B,3)+lig('M162 166H334',V,3)+tx(248,181,'PÉRIPHÉRIES',12.5,V)
    +fleche(300,194,70,194,'#8A4A00',0,3)+fleche(70,207,300,207,'#8A4A00',0,3)+txh(185,221,'mobilités pendulaires : chaque jour',11,'#8A4A00')+fleche(166,40,330,40,R,0,3)+txh(248,32,'étalement urbain',11.5,R),
    'Coupe d’une ville : quartier des affaires, centre ancien, banlieue, périurbain, avec l’étalement urbain et les mobilités pendulaires');
  const mega=svg(190,pil(2,2,140,186,jaune)+pil(146,2,192,186,bleu)+tx(72,22,'MÉGAPOLE',13,O)+tx(242,22,'MÉGALOPOLE',13,B)+rond(72,84,40,'#E8B06A','stroke="#7A5A08" stroke-width="2"')+[[50,96,12,22],[63,96,14,40],[78,96,12,28]].map(a=>immeuble(...a)).join('')+lignes(72,146,['une seule ville','plus de 10 millions','d’habitants'],11)
    +lig('M170 124L196 104L236 84L270 66L312 44','#8A4A00',5)+[[170,124,10],[196,104,8],[236,84,17],[270,66,8],[312,44,11]].map(([x,y,a])=>rond(x,y,a,'#E8B06A','stroke="#7A5A08" stroke-width="2"')).join('')+lignes(242,146,['un chapelet de grandes','villes reliées (nord-est','des États-Unis)'],11),
    'Une mégapole est une seule ville géante ; une mégalopole est un chapelet de grandes villes reliées');

  // ═══ 2. Villes mondiales ═══
  const MV=[[1,-74,40.7,-12,14],[2,-.1,51.5,-16,-5],[3,2.4,48.9,-10,16],[4,139.7,35.7,15,3]],AV=[[121.5,31.2],[114.2,22.3],[103.8,1.4],[55.3,25.2]];
  const archipel=zone([-130,68,165,-38],{},pos=>{const P=([a,b])=>pos(a,b),ny=P([-74,40.7]),lo=P([0,50.3]),to=P([139.7,35.7]),sh=P(AV[0]),hk=P(AV[1]),si=P(AV[2]),du=P(AV[3]);
    return [[-88,40,42,19],[5,49,24,17],[122,33,34,28]].map(([a,b,w,h])=>{const q=pos(a,b);return `<ellipse cx="${q[0]}" cy="${q[1]}" rx="${w}" ry="${h}" fill="#F0B94A" fill-opacity=".45" stroke="#7A5A08" stroke-width="1.5" stroke-dasharray="4 3"/>`;}).join('')
      +[[ny,lo,-10,3],[lo,to,-22,3],[lo,du,-5,2],[du,si,-4,2],[si,hk,0,2],[hk,sh,0,2],[sh,to,0,2]].map(([a,b,c,e])=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2+c*1.6;return lig(`M${a.join(' ')}Q${mx} ${my} ${b.join(' ')}`,'#2F5F95',e);}).join('')
      +AV.map(P).map(q=>pt(q,'#3F7FBD')).join('')+MV.map(([n,a,b,x,y])=>{const q=pos(a,b);return lig(`M${q.join(' ')}l${x} ${y}`,N,1)+rond(...q,5,R,'stroke="#fff" stroke-width="1.5"')+n7(n,q[0]+x,q[1]+y);}).join('')
      +txh(du[0]-6,du[1]+11,'Dubaï',10.5,N,'end')+txh(si[0]-2,si[1]+14,'Singapour',10.5)+txh(sh[0]-6,sh[1]-5,'Shanghai',10.5,N,'end')+txh(hk[0]-6,hk[1]+6,'Hong Kong',10.5,N,'end');},
    'Planisphère de l’archipel métropolitain mondial : New York, Londres, Paris, Tokyo et d’autres villes reliées');
  const reseau=(()=>{const n=[[54,60],[120,36],[184,64],[96,112],[164,122]];return svg(200,r(0,0,340,200,gris)+n.map((a,i)=>n.slice(i+1).map(b=>lig(`M${a.join(' ')}L${b.join(' ')}`,'#2F5F95',4)).join('')).join('')+lig('M184 64L270 50M164 122L268 118',"#8B8790",1.5,'stroke-dasharray="5 5"')
      +n.map(([x,y])=>rond(x,y,17,'#F0B94A','stroke="#7A5A08" stroke-width="2"')+immeuble(x-9,y+9,8,16)+immeuble(x+1,y+9,8,20)).join('')+rond(292,46,24,'#DDD8D0','stroke="#5A5560" stroke-width="2"')+rond(292,116,26,'#DDD8D0','stroke="#5A5560" stroke-width="2"')+[[280,54],[292,54],[304,54],[278,124],[290,124],[302,124],[284,138],[297,138]].map(([x,y])=>gens(x,y,'#5A5560',.5)).join('')
      +tx(120,164,'VILLES MONDIALES',12,B)+lignes(120,179,['très reliées entre elles,','pouvoir de commandement'],11)+tx(282,164,'VILLES EN MARGE',12,'#5A5560')+lignes(282,179,['très peuplées,','peu reliées'],11)+lignes(292,14,['Kinshasa, Dacca…'],10.5),
    'Des villes mondiales très reliées entre elles, et des villes très peuplées mais peu reliées');})();
  const fracture=svg(206,r(0,0,340,206,'#E3EEF8')+r(0,112,340,94,'#DDD6C6')+[[14,80],[34,98],[56,86]].map(([x,h])=>immeuble(x,112,18,h)).join('')+immeuble(84,112,26,46,'#E4D2A8')+immeuble(112,112,26,40,'#E4D2A8')+arbre(148,104)+bidon(168,112)+maison(262,98,20,14)+maison(298,98,20,14)
    +gens(40,148,B,.9)+gens(58,148,B,.9)+[182,198,214].map(x=>gens(x,148,'#8C6B3F',.9)).join('')+fleche(174,136,78,136,R,0,3)+gens(118,188,V,.85)+gens(134,188,V,.85)+fleche(150,180,276,180,V,0,3.5)+gens(296,188,V,.85)
    +num(1,126,136)+num(2,212,180)+lignes(54,166,['quartier d’affaires,','quartiers aisés'],10.6,B)+tx(200,164,'quartiers pauvres',10.8,'#6B4A1F')+tx(290,128,'périphéries',11,V),
    'Dans une ville mondiale, des travailleurs pauvres servent les quartiers riches et les classes moyennes partent vers les périphéries');

  // ═══ 3. Migrants ═══
  const migrant=svg(208,r(0,0,340,92,gris)+pil(4,6,120,80,jaune,O)+pil(216,6,120,80,vert,V)+tx(64,24,'PAYS DE DÉPART',11.5,O)+tx(276,24,'PAYS D’ARRIVÉE',11.5,V)+tx(64,78,'émigration',12,O)+tx(276,78,'immigration',12,V)+maison(34,46,20,14)+maison(286,46,20,14)+lig('M170 8V84',R,3,'stroke-dasharray="7 5"')+fleche(66,56,274,56,N,0,4)+gens(98,54,B,.8)+txh(170,40,'frontière',11,R)
    +tx(170,112,'Sur 200 personnes dans le monde, 7 sont des migrants.',11.5)+[...Array(200)].map((_,i)=>rond(14+(i%40)*8,128+Math.floor(i/40)*11,i<7?4.3:3.2,i<7?R:'#A9B6C8',i<7?'stroke="#2B2B3A" stroke-width="1"':'')).join('')+tx(170,198,'environ 3,5 % : la grande majorité ne migre pas',11,R),
    'Un migrant quitte un pays, traverse une frontière et s’installe dans un autre ; environ 3,5 pour cent des humains sont migrants');
  const flux=zone([-130,70,155,-40],{'#F0D9A0':['United States of America','Germany','Saudi Arabia','United Kingdom','France']},pos=>{const F=(a,b,c,k,e=3.5)=>fleche(...pos(...a),...pos(...b),c,k,e);const SN='#B3261E',SS='#2F6239',NN='#1F4F7A';
    return F([-72,0],[-88,31],SN,-4)+F([5,16],[6,42],SN,-4)+F([70,36],[24,48],SN,-5)+F([82,20],[54,24],SS,4)+F([6,9],[25,-25],SS,-4,3)+F([-8,50],[-68,43],NN,8,3)+F([22,53],[8,54],NN,4,2.5)
      +n7(1,pos(-92,11)[0],pos(-92,13)[1])+n7(1,pos(14,29)[0],pos(14,29)[1])+n7(1,pos(50,49)[0],pos(50,49)[1])+n7(2,pos(68,11)[0],pos(68,11)[1])+n7(2,pos(7,-12)[0],pos(7,-12)[1])+n7(3,pos(-38,57)[0],pos(-38,57)[1])+n7(3,pos(16,62)[0],pos(16,63)[1])
      +txh(pos(-100,41)[0],pos(-100,41)[1],'États-Unis',11)+txh(pos(40,0)[0],pos(0,11)[1],'Golfe',10.5);},
    'Planisphère des grands types de flux migratoires : Sud-Nord, Sud-Sud, Nord-Nord');
  const remises=svg(196,r(0,0,340,196,gris)+pil(4,8,124,180,jaune,O)+pil(212,8,124,180,vert,V)+lignes(66,26,['PAYS DE DÉPART'],12,O)+lignes(274,26,['PAYS D’ACCUEIL'],12,V)+maison(36,58,26,18)+gens(82,76,'#8C6B3F',.9)+gens(98,76,'#8C6B3F',.65)+usine(236,76)+gens(300,76,B,.9)
    +fleche(104,58,234,58,B,-8,4)+tx(170,36,'travailleurs',11.5,B)+fleche(234,92,104,92,'#8A6A12',-8,4)+tx(170,122,'remises',12,O)+[158,170,182].map(x=>rond(x,134,6,'#F2C230','stroke="#7A5A08" stroke-width="1.5"')).join('')
    +coche(18,112)+lignes(30,112,['argent pour','les familles'],11,N,'start')+croix(18,148,5)+lignes(30,150,['départ de','personnes','qualifiées'],11,N,'start')+coche(226,112)+lignes(238,112,['main-d’œuvre,','diversité'],11,N,'start')+lignes(274,150,['débats politiques','sur l’intégration'],11),
    'Les travailleurs vont vers le pays d’accueil, l’argent des remises revient vers le pays de départ');

  // ═══ 4. Tourisme ═══
  const podium=svg(212,r(0,0,340,212,gris)+tx(170,18,'Nombre de touristes internationaux',12)+[[132,46,'1','France','#4C7FBF'],[52,64,'2','Espagne','#A9BFD8'],[212,78,'3','États-Unis','#A9BFD8']].map(([x,y,n,s,c])=>r(x,y,76,100-y,c,S)+tx(x+38,y+17,n,15,n=='1'?'#fff':N)+tx(x+38,y-6,s,11.5)).join('')
    +tx(170,120,'Recettes touristiques : 1er les États-Unis',12,O)+lig('M8 132H332','#D0CCDC',1.5)+tx(170,150,'Arrivées dans le monde',12)+r(12,158,316,22,'#E4E1DA',S)+r(12,158,166,22,'#F0B94A',S)+tx(95,173,'Europe : plus de la moitié',11.5)+tx(253,173,'autres régions',11.5)+lig('M170 154V184',R,2)+tx(170,198,'moitié',11,R),
    'Podium des pays visités : France, Espagne, États-Unis ; les États-Unis sont premiers en recettes ; l’Europe reçoit plus de la moitié des arrivées');
  const espaces=svg(212,r(0,0,340,212,'#DDEFFA')+p('M0 96L44 30L78 78L106 40L150 100Z','#8E97A6',S)+p('M30 51L44 30L58 50L50 46L44 54L37 46Z','#fff')+p('M95 55L106 40L116 54L108 50L102 56Z','#fff')+lig('M60 92L112 48','#3A3A40',1.5)+r(80,76,8,7,'#C5352B',S)
    +r(0,94,340,118,'#CFE0AE')+[[160,40],[182,56],[204,36]].map(([x,h])=>immeuble(x,104,18,h,'#D9C7A3')).join('')+p('M228 104V72H258V104Z','#E9DFC9',S)+p('M224 72L243 58L262 72Z','#B98A5A',S)+[233,240,247].map(x=>lig(`M${x+1.500} 102V76`,'#8B8376',3)).join('')
    +rond(300,70,26,'none','stroke="#8A4A7A" stroke-width="3"')+[0,1,2,3].map(i=>{const g=i*Math.PI/4;return lig(`M${(300-26*Math.cos(g)).toFixed(1)} ${(70-26*Math.sin(g)).toFixed(1)}L${(300+26*Math.cos(g)).toFixed(1)} ${(70+26*Math.sin(g)).toFixed(1)}`,'#8A4A7A',1.5);}).join('')+lig('M300 70L286 106M300 70L314 106',N,2.5)
    +p('M0 150H340V130Q260 128 200 138T0 134Z','#F2DFA8')+p('M0 212V166Q90 150 180 162T340 152V212Z','#5FA9D6')+palmier(30,150)+r(56,128,30,18,'#F7F3E6',S)+r(90,120,26,26,'#F7F3E6',S)+p('M134 142Q146 126 158 142Z','#C5352B',S)+lig('M146 142V154',N,2)
    +p('M206 184H290L280 199H216Z','#fff',S)+r(220,170,54,14,'#E3EEF8',S)+r(232,160,30,10,'#E3EEF8',S)+r(246,150,8,10,'#C5352B',S)+lig('M224 177H270',B,2.5,'stroke-dasharray="3 4"')
    +[260,282].map(x=>arbre(x,122)).join('')+emoji(316,136,'🦒',20)
    +num(1,112,166)+num(2,76,24)+num(3,194,30)+num(4,240,120)+num(5,328,34)+num(6,186,186),
    'Paysage avec les espaces touristiques : littoral, montagne, ville, espace naturel, parc d’attractions, croisière');
  const effets=svg(200,lig('M170 26V176',N,5)+p('M138 184Q170 166 202 184Z','#8B8376',S)+lig('M60 46H280',N,5)+rond(170,46,6,'#D9A441',S)+[60,280].map(x=>lig(`M${x} 46L${x-50} 72M${x} 46L${x+50} 72`,'#8B8376',1.5)).join('')+pil(4,72,132,92,vert,V)+pil(204,72,132,92,rose,R)+tx(70,90,'POSITIFS',12,V)+tx(270,90,'NÉGATIFS',12,R)
    +lignes(70,106,['emplois, devises','aéroports, routes','patrimoine mis','en valeur'],11)+lignes(270,106,['surtourisme','loyers en hausse','pollution, eau','emplois précaires'],11)+tx(170,16,'Le tourisme durable cherche l’équilibre.',11.5,B),
    'Balance des effets positifs et négatifs du tourisme');

  // ═══ 5. Maritimisation ═══
  const routes=zone([-130,62,155,-22],{},pos=>{const T=(l,c='#1F4F7A',e=3)=>lig(trace(pos,l),c,e);
    return T([[139,34],[130,31],[122,29],[117,21],[110,10],[104.5,1.5],[98,6],[80,5],[58,13],[45,11.8],[42.8,13],[38,21],[33,28.5],[32.4,31.5],[22,34.5],[11,37.5],[3,38],[-5.6,35.9],[-10,38],[-9.5,44],[-5,49],[1.3,50.8],[4,52.5]])+T([[-5,49],[-40,47],[-70,41]])+T([[-70,39],[-74,20],[-79.7,9]])+T([[-80,8],[-95,13],[-112,23],[-120,33],[-130,38]])+T([[142,36],[155,40]])+T([[58,13],[60,22],[56.5,26.5],[51,28]],'#1F4F7A',2)
      +[[1,103.5,1.5,-6,14],[2,32.5,30,7,-14],[3,43.3,12.6,-10,12],[4,56.5,26.5,10,-9],[5,-79.7,9,-14,6],[6,-5.6,35.9,-11,9],[7,1.5,51,14,-7]].map(([n,a,b,x,y])=>nl(n,pos(a,b),x,y,R)).join('');},
    'Planisphère de la principale route maritime et des sept passages stratégiques');
  const interf=svg(200,r(0,0,340,200,'#E6F0F8')+p('M0 104H142V200H0Z','#4F9CCB')+r(142,98,198,102,'#D9D2C0')+r(138,96,8,104,'#8B8376')+porteC(44,98)+fleche(6,128,40,128,'#fff',0,3)
    +lig('M152 98V46H112M152 46H176M152 98H172V46M118 46V62','#D99A2B',4)+r(112,62,12,8,'#C5532B',S)+conteneurs(182,98,4,3)+usine(232,98)+r(284,78,14,20,'#C9C4BA',S)+`<ellipse cx="291" cy="78" rx="7" ry="2.500" fill="#E4E1DA" stroke="#4A4036"/>`
    +lig('M190 128H336','#555',4,'stroke-dasharray="2 5"')+lig('M190 126H336','#3A3A40',1.5)+conteneurs(204,125,3,1)+conteneurs(242,125,3,1)+r(282,113,16,12,'#8C2F39',S)+r(170,146,170,13,'#6B6872')+r(206,140,22,10,'#D99A2B',S)+r(228,143,9,7,'#3F7FBD',S)+rond(212,151,3,N)+rond(231,151,3,N)+fleche(300,140,336,140,R,0,3)
    +num(1,26,84)+num(2,134,32)+num(3,322,84)+num(4,258,168)+tx(70,186,'MER',13,'#fff')+tx(256,193,'TERRE',13,'#5A4A2C'),
    'Un port, interface entre la mer et la terre : porte-conteneurs, grue, zone industrialo-portuaire, arrière-pays');
  const zee=svg(190,r(0,0,340,104,'#DDEFFA')+r(56,70,12.7,120,'#1F5F8F')+r(68.7,70,199.3,120,'#3F86BD')+r(268,70,72,120,'#8FC4E4')+p('M0 190V56Q34 56 56 70Q62 120 104 134T210 168T340 178V190Z','#C9AE7C',S)+p('M0 104V56Q34 56 56 70V104Z','#B9D08A')+maison(12,40,18,14)+lig('M56 14V70M268 14V172M68.7 40V96',N,1.8,'stroke-dasharray="5 4"')
    +fleche(162,20,58,20,N,0,2)+fleche(162,20,266,20,N,0,2)+txh(162,16,'200 milles (environ 370 km)',11)+lig('M57 46H67.7',R,4)+tx(76,50,'12 milles : eaux territoriales',11,R,'start')+tx(170,92,'ZEE',14,'#fff')+lignes(176,110,['l’État côtier exploite','seul les ressources'],11,'#fff')+lignes(304,92,['HAUTE','MER'],12)+tx(26,90,'côte',11.5),
    'Coupe à l’échelle : 12 milles d’eaux territoriales, zone économique exclusive jusqu’à 200 milles, puis haute mer');

  // ═══ 6. États-Unis ═══
  const usa=zone([-127,51,-61.5,22.5],{'#EFE6D0':['United States of America']},pos=>{const poly=(l,c)=>p(trace(pos,l)+'Z',c,'opacity=".62"');const ville=(a,b,s,x,y,k='middle')=>{const q=pos(a,b);return pt(q)+txh(q[0]+x,q[1]+y,s,10.3,N,k);};
    return poly([[-122.2,38],[-120.5,34.7],[-117.2,32.7],[-111,31.5],[-106.5,31.8],[-103,29.3],[-99.5,27.5],[-97.3,26.2],[-97,28.2],[-94,29.7],[-90,29.6],[-85,30],[-82.8,28.6],[-81.5,25.4],[-80.3,26],[-81.2,31],[-78.5,34],[-86,34.5],[-100,35.5],[-114,36.5]],'#F0A23C')
      +poly([[-90,43],[-87.8,41.5],[-83.5,41.5],[-79.5,39.8],[-77.8,41.2],[-79,42.7],[-82.7,43.3],[-84,45],[-87.5,45]],'#8B8790')+lig(trace(pos,[[-71.1,42.3],[-74,40.7],[-75.3,39.9],[-77,38.9]]),R,11,'opacity=".75"')+lig(trace(pos,[[-123.3,47.5],[-124.6,43],[-123.3,38.5],[-121,35],[-118.5,33.2]]),'#1F4F7A',4)+lig(trace(pos,[[-117.1,32.4],[-111,31.2],[-106.5,31.6],[-103,28.9],[-99.5,27.3],[-97.3,25.8]]),'#7A2F8C',4,'stroke-dasharray="7 5"')
      +ville(-122.3,47.6,'Seattle',8,4,'start')+ville(-122.4,37.8,'San Francisco',6,-5,'start')+ville(-118.2,34.05,'Los Angeles',7,-3,'start')+ville(-95.4,29.8,'Houston',-2,-7)+ville(-80.2,25.8,'Miami',-7,4,'end')+ville(-87.6,41.9,'Chicago',-6,0,'end')+ville(-74,40.7,'New York',8,8,'start')+ville(-77,38.9,'Washington',6,13,'start')
      +num(1,pos(-69,44.5)[0],pos(-69,44)[1])+num(2,pos(-83,43)[0],pos(-83,43)[1])+num(3,pos(-102,33)[0],pos(-102,33)[1])+num(4,pos(-125.5,42.5)[0]+4,pos(-125,42.5)[1])+num(5,pos(-106,28.5)[0],pos(-106,28.6)[1]);},
    'Croquis des États-Unis : Mégalopolis, Rust Belt, Sun Belt, façade pacifique, frontière mexicaine')+cles([['#D9685C','1'],['#B0ABA9','2'],['#F0BC74','3'],['#1F4F7A','4'],['#7A2F8C','5 (pointillé)']]);
  const maq=svg(190,r(0,0,340,96,'#E3EEF8')+r(0,98,340,92,'#FBEBCB')+tx(10,18,'ÉTATS-UNIS',12.5,B,'start')+tx(10,182,'MEXIQUE',12.5,O,'start')+r(0,90,340,12,'#8B8790',S)+[...Array(17)].map((_,i)=>lig(`M${10+i*20} 91V101`,'#4A4650',1.5)).join('')+r(92,86,32,20,'#F7F4EA',S)+r(212,86,32,20,'#F7F4EA',S)
    +immeuble(150,80,16,40)+immeuble(168,80,16,54)+immeuble(186,80,14,34)+usine(144,160)+tx(168,176,'maquiladoras',11.5,O)
    +fleche(108,58,108,134,'#8A4A00',0,4)+lignes(54,54,['pièces à','assembler'],11,'#8A4A00')+fleche(228,136,228,58,V,0,4)+lignes(284,40,['produits','assemblés'],11,V)+fleche(290,164,290,112,R,0,3,'stroke-dasharray="6 4"')+gens(266,160,'#8C6B3F',.9)+tx(282,180,'migrants',11.5,R)+txh(40,84,'mur, contrôles',10.5,R),
    'À la frontière, les pièces partent vers les maquiladoras mexicaines, les produits assemblés reviennent aux États-Unis, les migrants sont contrôlés');
  const aceum=svg(190,r(0,0,340,190,gris)+pil(4,4,150,182,vert,V)+tx(79,22,'ACEUM (2020)',12.5,V)+boite(24,32,110,['CANADA'],'#fff',V)+boite(24,84,110,['ÉTATS-UNIS'],'#D5E4F4',B,B,12)+boite(24,138,110,['MEXIQUE'],'#fff',V)+[[58,80],[110,134]].map(([a,b])=>fleche(68,a+1,68,b+2,V,0,2.5)+fleche(90,b+2,90,a+1,V,0,2.5)).join('')
    +pil(246,70,90,52,rose,R)+lignes(291,88,['CHINE'],12.5,R)+lignes(291,106,['concurrent'],11)+r(184,20,14,126,'#8B8790',S)+[...Array(6)].map((_,i)=>lig(`M184 ${41+i*21}H198`,'#4A4650',1.5)).join('')+fleche(244,96,202,96,'#8A4A00',0,5)+txh(238,58,'marchandises',11,'#8A4A00')+lignes(246,164,['droits de douane','(protectionnisme)'],11.5),
    'Les États-Unis échangent avec le Canada et le Mexique dans l’ACEUM et taxent des marchandises venues de Chine');
  // ═══ 7. Afrique de l’Ouest ═══
  const SA=['Mali','Niger','Burkina Faso'],CO=['Senegal','Gambia','Guinea-Bissau','Guinea','Sierra Leone','Liberia',"Côte d'Ivoire",'Ghana','Togo','Benin','Nigeria'],ZA=[-19,25.5,17,1];
  const aouest=zone(ZA,{'#EBCB8C':SA,'#B7D3A2':CO},pos=>{const v=(a,b,s,x,y,k='middle')=>{const q=pos(a,b);return rond(...q,4,N,'stroke="#fff"')+txh(q[0]+x,q[1]+y,s,11.5,N,k);};
    return lig(trace(pos,[[-4,5.5],[-.2,5.7],[1.2,6.3],[3.3,6.6]]),R,8,'opacity=".7"')+v(-4,5.35,'Abidjan',-2,18)+v(3.4,6.5,'Lagos',8,15,'start')+v(-17.4,14.7,'Dakar',8,4,'start')+v(-.2,5.6,'Accra',4,17)
      +txh(...pos(8.5,9.5),'NIGERIA',11.5,V)+txh(...pos(-3,18.5),'MALI',11.5,O)+txh(...pos(9.5,17),'NIGER',11.5,O)+txh(...pos(-6,7.8),'CÔTE D’IVOIRE',10,V)+txh(...pos(2.5,15.6),'Sahel',12.5,'#8A4A00')+txh(...pos(4,2.2),'golfe de Guinée',11.5,B)+num(1,pos(1.5,8.2)[0],pos(1.5,8.4)[1]);},
    'Carte de l’Afrique de l’Ouest : Sahel au nord, golfe de Guinée au sud, villes et corridor urbain d’Abidjan à Lagos')+cles([['#EBCB8C','pays du Sahel'],['#B7D3A2','pays côtiers']]);
  const exporte=zone(ZA,{'#E3EBCF':[...SA,...CO]},pos=>{const b=(a,c,e,n)=>{const q=pos(a,c);return rond(q[0],q[1],12,'#fff',S)+emoji(q[0],q[1]+5,e,14)+n7(n,q[0]+13,q[1]-10);};const s=pos(-1,3.6);
    return b(6.5,5.6,'🛢️',1)+b(-6.3,7.6,'🍫',2)+b(-11,11,'🪨',3)+b(8,18,'☢️',4)+b(-1.3,8,'🍫',2)+fleche(pos(-7,0)[0],pos(0,3)[1],pos(-15,0)[0],pos(0,3)[1],'#8A4A00',0,4.5)+txh(pos(-14,0)[0],pos(0,4)[1],'exportations',11,'#8A4A00')+fleche(pos(-17.5,0)[0],pos(0,20)[1],pos(-11,0)[0],pos(0,15.5)[1],L,0,3.5)+txh(pos(-18,0)[0]-4,pos(0,22)[1],'Chine, Inde, Turquie, Europe',11,L,'start')+n7(5,pos(-15.5,0)[0]+14,pos(0,19)[1]);},
    'Carte des matières premières exportées par l’Afrique de l’Ouest et des partenaires étrangers');
  const transect=svg(200,r(0,0,340,200,'#E9F2F8')+p('M0 110Q60 104 130 110T246 116L262 124H340V200H0Z','#E6CD94')+p('M118 110Q190 106 246 116L262 124V200H118Z','#B9D08A')+p('M262 124H340V200H262Z','#5FA3D0')+emoji(60,42,'☀️',24)+maison(22,92,16,12)+maison(50,92,16,12)+lig('M92 108v-12M92 101l-6 -5M92 99l6 -5','#8A6A3A',2.5)+gens(78,128,'#8C6B3F',.7)
    +arbre(138,100)+arbre(154,100)+immeuble(180,112,14,40)+immeuble(196,113,16,58)+immeuble(214,114,14,46)+r(236,92,4,26,'#8B8376')+lig('M238 92H262M258 92V104','#D99A2B',3.5)+p('M268 124H330L322 136H276Z','#33455A',S)+conteneurs(276,124,4,2)
    +lig('M60 140H246','#3A3A40',5)+lig('M60 140H246','#fff',1.2,'stroke-dasharray="6 5"')+fleche(116,152,240,152,'#8A4A00',0,3)+tx(180,168,'corridor vers les ports',11.5,'#6B3A00')+lignes(56,162,['INTÉRIEUR (Sahel)'],11.5,O)+lignes(56,178,['pauvre, rural,','enclavé'],10.8)+tx(192,190,'LITTORAL urbanisé, ouvert',10.3,V)+tx(301,160,'océan',11.5,'#fff')+tx(16,14,'nord',11,N,'start')+tx(326,14,'sud',11,N,'end'),
    'Coupe du nord au sud : intérieur sahélien pauvre et enclavé, littoral urbanisé et ouvert sur le monde, reliés par un corridor');

  const f=(id,titre,avant,svg,legende,note)=>({id:'geo-4e-'+id,titre,avant,svg,...(legende&&{legende}),...(note&&{note})});
  return {
    urbanisation:[f('urbains','Plus de la moitié de l’humanité vit en ville','Un monde de plus en plus urbain',urbains),f('coupe','Du centre aux périphéries','Les périphéries',coupe),f('megapole','Mégapole ou mégalopole ?','À retenir pour le contrôle',mega)],
    villesmonde:[f('archipel','L’archipel métropolitain mondial','Les villes mondiales',archipel,['New York','Londres','Paris','Tokyo'],'Ovales : Amérique du Nord, Europe occidentale, Asie orientale. Liaisons simplifiées.'),f('marge','Peuplée ne veut pas dire connectée','Des villes en marge',reseau),
      f('inegalites','Des contrastes dans une même ville','Inégalités à l\'intérieur',fracture,['Des travailleurs peu payés : nettoyage, livraison, restauration','Le prix des logements pousse les classes moyennes vers les périphéries'])],
    migrants:[f('definition','Émigrer, immigrer','Qu\'est-ce qu\'un migrant ?',migrant),f('flux','Trois types de flux migratoires','Les grands flux migratoires',flux,['Sud-Nord : Amérique latine vers États-Unis, Afrique et Asie vers Europe','Sud-Sud : Asie du Sud vers le Golfe, entre pays d’Afrique','Nord-Nord : Europe vers Amérique du Nord, entre pays européens'],'Flèches simplifiées : leur épaisseur ne donne pas les nombres. En jaune : les cinq principaux pays d’accueil.'),
      f('effets','Des personnes partent, de l’argent revient','Les effets des migrations',remises)],
    tourisme:[f('podium','Premier en touristes, premier en recettes','Qui voyage, et où ?',podium,null,'La hauteur des marches montre le classement, pas les nombres exacts.'),f('espaces','Les espaces touristiques','Les espaces touristiques',espaces,['Littoral : tourisme balnéaire','Montagne : sports d’hiver, randonnée','Ville : culture et patrimoine','Espaces naturels : parcs, safaris','Parcs d’attractions','Croisières'],'Paysage imaginaire qui rassemble tous les espaces.'),f('balance','Un bilan à équilibrer','Des effets positifs et négatifs',effets)],
    maritimisation:[f('routes','La grande route maritime et ses passages','Des routes maritimes et des passages stratégiques',routes,['Détroit de Malacca','Canal de Suez','Détroit de Bab el-Mandeb','Détroit d’Ormuz','Canal de Panama','Détroit de Gibraltar','Pas-de-Calais'],'Trajets simplifiés.'),
      f('port','Le port, une interface','Les ports et les façades maritimes',interf,['Porte-conteneurs','Grue : du bateau au train ou au camion','Zone industrialo-portuaire (ZIP)','Vers l’arrière-pays (hinterland)']),f('zee','À qui appartient la mer ?','Des espaces convoités',zee,null,'Distances à l’échelle, profondeur non.')],
    etatsunis:[f('territoire','Un territoire réorganisé','Un territoire qui s\'adapte',usa,['Mégalopolis : cœur politique et financier','Rust Belt : ancien cœur industriel, en reconversion','Sun Belt : le plus dynamique','Façade pacifique : échanges avec l’Asie','Frontière mexicaine : interface très active'],'Limites simplifiées.'),
      f('accords','Partenaires et concurrent','Les échanges et les accords commerciaux',aceum,null,'Les droits de douane servent à protéger les industries américaines.'),f('frontiere','Une frontière active et surveillée','Des inégalités et des défis',maq)],
    afrique:[f('ensemble','L’Afrique de l’Ouest','Un ensemble régional',aouest,['Corridor urbain d’Abidjan à Lagos']),f('exportations','Une insertion par les matières premières','Une insertion croissante',exporte,['Pétrole : Nigeria','Cacao : Côte d’Ivoire et Ghana','Bauxite : Guinée','Uranium : Niger','Partenaires étrangers : commerce, routes, ports']),f('contrastes','Intérieur enclavé, littoral ouvert','Des contrastes territoriaux',transect)]
  };
})();
