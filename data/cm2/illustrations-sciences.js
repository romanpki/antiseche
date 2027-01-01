// Illustrations des cours CM2 (sciences) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['sciences']=(function(){
  const {svg,r,p,num,S,arbre,maison,fleche,etiq,emoji,perso,cases,france}=ILLU;
  const N='#2B2B3A',ROUGE='#B3261E',VERT='#2F6B34',BLEU='#2C5F93',EAU='#A9D6EF',GRIS='#8B8790',J='#E0A21B';
  const T=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const L=(d,c='#4A4036',e=1.5,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" ${o}/>`;
  const O=(x,y,q,f,o='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`;
  const E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const G=(x,y,k,c,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${c}</g>`;
  const soleil=(x,y,q=12)=>L([0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);return `M${(x+c*(q+3)).toFixed(1)} ${(y+s*(q+3)).toFixed(1)}L${(x+c*(q+8)).toFixed(1)} ${(y+s*(q+8)).toFixed(1)}`;}).join(''),J,2.5)+O(x,y,q,'#F7CB45','stroke="#C98E12" stroke-width="1.5"');
  const nuit=(x,y)=>O(x,y,12,'#3A3F5C')+p(`M${x+2} ${y-8}a8 8 0 1 0 6 12a7 7 0 0 1 -6 -12Z`,'#E9E4C8');
  const goutte=(x,y,c='#3E8FC4',k=1)=>p(`M${x} ${y-9*k}Q${x+8*k} ${y+1*k} ${x+5*k} ${y+5*k}Q${x} ${y+9*k} ${x-5*k} ${y+5*k}Q${x-8*k} ${y+1*k} ${x} ${y-9*k}Z`,c,'stroke="#2C5F93" stroke-width="1"');
  const croix=(x,y,k=9)=>L(`M${x-k} ${y-k}L${x+k} ${y+k}M${x+k} ${y-k}L${x-k} ${y+k}`,ROUGE,3.5,'stroke-linecap="round"');
  const coche=(x,y)=>L(`M${x-8} ${y}L${x-2} ${y+7}L${x+9} ${y-8}`,VERT,4,'stroke-linecap="round" stroke-linejoin="round"');
  const feuille=(x,y,d,c)=>p(`M${x} ${y}q${d*.4} ${-Math.abs(d)*.6} ${d} ${-Math.abs(d)*.25}q${-d*.4} ${Math.abs(d)*.6} ${-d} ${Math.abs(d)*.25}Z`,c,'stroke="#3A5A30" stroke-width="1"');
  const pot=(x,y,f='#C9774A')=>p(`M${x-15} ${y}H${x+15}L${x+11} ${y+22}H${x-11}Z`,f,S)+r(x-17,y-4,34,7,f,S);
  const plante=(x,y,h,c='#5FA04E',n=3,f=16,tige='#4F8A45',e=3)=>L(`M${x} ${y-4}V${y-h}`,tige,e)+Array.from({length:n},(_,i)=>{const q=y-h+(h-8)*i/n;return feuille(x,q,f,c)+feuille(x,q,-f,c);}).join('')+pot(x,y);
  const verre=(x,y,w,h,niv,eau=EAU,dans='')=>r(x,y+h-niv,w,niv,eau)+dans+L(`M${x} ${y}V${y+h}H${x+w}V${y}`,'#4A5A6A',2.2,'stroke-linejoin="round"');
  const grains=(pts,c,q=2)=>pts.map(([x,y])=>O(x,y,q,c,'stroke="#6B4A2B" stroke-width=".4"')).join('');
  const cristaux=l=>l.map(([x,y])=>r(x-2,y-2,4,4,'#fff','stroke="#7F8FA0" stroke-width=".8"')).join('');
  const elec=(x,y,a)=>r(x-36,y,72,5,'#B8BCC4',S)+r(x-30,y+5,60,23,'#E4E6EA',S)+r(x-25,y+9,50,15,'#CFE3C0','stroke="#5A6B50"')+T(x,y+21,a,12);
  const flamme=(x,y,k=1)=>p(`M${x} ${y}q${-10*k} ${-4*k} ${-6*k} ${-13*k}q${3*k} ${3*k} ${3*k} ${1*k}q${-1*k} ${-8*k} ${5*k} ${-13*k}q${-1*k} ${7*k} ${4*k} ${10*k}q${6*k} ${8*k} ${-6*k} ${15*k}Z`,'#F2A33A','stroke="#C9571B" stroke-width="1.2"')+p(`M${x} ${y-1}q${-5*k} ${-3*k} ${-1*k} ${-10*k}q${6*k} ${5*k} ${1*k} ${10*k}Z`,'#FBE38A');
  const vig=(x,y,w,h,f='#F4F1E6')=>r(x,y,w,h,f,'stroke="#D5CDB8" rx="8"');
  const glacon=(x,y,c=24,o='')=>r(x-c/2,y-c,c,c,'#DDF1FB','stroke="#6FA9CC" stroke-width="2" rx="4" '+o)+L(`M${x-c*.28} ${y-c*.75}l${c*.25} 0`,'#fff',3);
  const nuage=(x,y,k=1,c='#fff')=>p(`M${x-26*k} ${y+10*k}a11 11 0 0 1 ${3*k} ${-20*k}a16 15 0 0 1 ${28*k} ${-5*k}a13 12 0 0 1 ${20*k} ${13*k}a9 8 0 0 1 ${-4*k} ${12*k}Z`,c,'stroke="#8C97A8" stroke-width="1.5"');

  // ── Démarche ──
  const assiette=(x,y,n)=>{const e=n*10/18;return p(`M${x-50-e} ${y-n}L${x-50} ${y}H${x+50}L${x+50+e} ${y-n}Z`,EAU)+L(`M${x-60} ${y-18}L${x-50} ${y}H${x+50}L${x+60} ${y-18}`,'#4A5A6A',2.5,'stroke-linejoin="round"');};
  const evapo=svg(250,r(0,0,340,98,'#EEF5FB')+r(0,104,340,98,'#FFF6DF')+r(0,208,340,42,'#E6F3E4')+T(8,18,'Au départ',12,BLEU,'start')+T(8,122,'Le lendemain',12,'#8A5A00','start')
    +assiette(100,72,15)+verre(237,16,26,56,50)+assiette(100,176,6)+verre(237,120,26,56,44)+L('M237 126H263','#3E8FC4',1.5,'stroke-dasharray="3 2"')
    +T(100,90,'50 mL',13)+T(250,90,'50 mL',13)+T(100,194,'il reste 20 mL',12)+T(250,194,'il reste 44 mL',12)
    +[[70,158],[100,158],[130,158]].map(([x,y])=>fleche(x,y,x,y-26,'#7FA6C4',0,2)).join('')
    +T(100,226,'50 - 20 = 30 mL perdus',11.5,VERT)+T(250,226,'50 - 44 = 6 mL perdus',11.5,VERT)+T(170,243,'L’assiette perd le plus d’eau.',11.5),'Au départ, 50 millilitres dans une assiette et dans un verre. Le lendemain, il reste 20 et 44 millilitres');
  const fm=(i)=>i<3?[4+i*112,4]:[60+(i-3)*112,112];
  const formes=svg(218,[0,1,2,3,4].map(i=>{const [x,y]=fm(i);return vig(x,y,108,102,'#fff');}).join('')
    +['croquis','schéma','tableau','graphique','modèle'].map((s,i)=>{const [x,y]=fm(i);return T(x+54,y+95,s,12);}).join('')
    +`<g fill="none" stroke="#4A4650" stroke-width="1.6" stroke-linecap="round"><path d="M34 70Q28 30 74 20Q88 62 42 72Q40 72 34 70ZM24 82Q46 56 70 28M44 60l-1 -16M54 48l0 -16M46 58l16 2M56 46l16 0"/><path d="M38 66l10 -1M40 62l12 -2M60 56l12 -3" opacity=".5"/></g>`
    +r(124,46,22,28,'#F7F7F2',S)+flamme(135,90-4,.5)+fleche(135,42,135,20,'#7FA6C4')+T(150,64,'eau',10,N,'start')+T(146,32,'vapeur',10,N,'start')+T(146,84,'chaleur',10,N,'start')+r(124,56,22,18,EAU,S)
    +r(238,20,80,58,'#fff',S)+r(238,20,80,16,'#DDE8F4',S)+L('M278 20V78M238 50H318M238 64H318',N,1.2)+T(258,32,'jour',10)+T(298,32,'mL',10)+T(258,47,'1',10)+T(298,47,'50',10)+T(258,61,'2',10)+T(298,61,'44',10)+T(258,75,'3',10)+T(298,75,'38',10)
    +L('M78 124V186H154',N,1.8)+L('M84 134L104 146L124 156L146 176',ROUGE,2.5)+[[84,134],[104,146],[124,156],[146,176]].map(a=>O(...a,3,ROUGE)).join('')
    +emoji(198,162,'💡',24)+O(246,142,10,'#5B9BD0',S)+p('M246 132A10 10 0 0 1 246 152Z','#274B69')+T(198,180,'le Soleil',10)+T(246,180,'la Terre',10),'Cinq façons de montrer ses résultats : croquis, schéma, tableau, graphique, modèle');
  const terreP=(x,y,q)=>O(x,y,q,'#3E8FC4',S)+p(`M${x-q*.5} ${y-q*.5}q${q*.5} ${-q*.3} ${q*.7} ${q*.1}q${-q*.2} ${q*.5} ${-q*.5} ${q*.4}ZM${x} ${y+q*.3}q${q*.4} 0 ${q*.4} ${q*.2}q${-q*.1} ${q*.3} ${-q*.3} ${q*.2}Z`,'#6FB267');
  const copernic=svg(202,r(0,0,166,202,'#2A2F4E')+r(174,0,166,202,'#1E3A4A')+[83,257].map(x=>O(x,104,54,'none','stroke="#A9B0D6" stroke-width="1.5" stroke-dasharray="4 4"')).join('')
    +T(83,18,'Idée ancienne',12,'#fff')+T(257,18,'Idée de Copernic (1543)',12,'#fff')+terreP(83,104,15)+O(83,50,11,'#F7CB45',S)+fleche(97,47,130,72,'#F7CB45',-4,2)+O(257,104,18,'#F7CB45',S)+terreP(257,50,9)+fleche(269,49,304,72,'#9CD0F2',-4,2)
    +T(83,134,'Terre',11,'#fff')+T(83,35,'Soleil',11,'#fff')+T(257,137,'Soleil',11,'#fff')+T(257,36,'Terre',11,'#fff')+T(83,180,'le Soleil tourne',11,'#fff')+T(83,193,'autour de la Terre',11,'#fff')+T(257,180,'la Terre tourne',11,'#fff')+T(257,193,'autour du Soleil',11,'#fff'),'À gauche, le Soleil tourne autour de la Terre. À droite, la Terre tourne autour du Soleil');

  // ── Matériaux ──
  const fabriques=svg(238,r(0,0,120,238,'#E6F3E4')+r(124,0,96,238,'#F4F2F8')+r(224,0,116,238,'#FBEBD9')+T(60,18,'au départ',12,VERT)+T(172,18,'on transforme',12)+T(282,18,'matériau fabriqué',11.5,'#8A4A00')
    +p('M26 72Q60 30 94 72Z','#E3C276',S)+grains([[44,64],[54,56],[62,66],[72,58],[80,67],[60,50]],'#A97F38',1.5)+T(60,88,'sable')+flamme(172,62,1.1)+fleche(138,72,208,72)+T(172,90,'chauffer très fort',10)+r(262,32,40,40,'#CDE8F5',S)+L('M270 58l14 -18M282 62l12 -16','#fff',3)+T(282,88,'verre')
    +r(28,116,56,22,'#8B5E3C',S)+E(84,127,8,11,'#E3BF8C',S)+E(84,127,4,6,'none','stroke="#8B5E3C"')+T(60,158,'bois')+L('M146 112q8 8 0 16M156 110q-6 10 4 18M166 112q8 8 0 16M178 110q-8 10 2 18M190 112q6 8 -2 16','#B98A56',2)+fleche(138,140,208,140)+T(172,158,'séparer les fibres',10)+p('M262 104H292L302 114V144H262Z','#fff',S)+L('M268 120H296M268 128H296M268 136H288','#A9A3B8',1.5)+T(282,160,'papier')
    +p('M34 212L38 186L56 176L78 182L88 204L80 214Z','#A65A3E',S)+grains([[50,196],[62,188],[72,202],[58,206]],'#5C3A30',3)+T(60,230,'minerai de fer')+flamme(172,202,1.1)+fleche(138,212,208,212)+T(172,230,'extraire le fer',10)+p('M254 180H300V187H282V205H300V212H254V205H272V187H254Z','#9AA3AE',S)+T(278,230,'acier'),'Le sable devient du verre, le bois devient du papier, le minerai de fer devient de l’acier');
  const mini=(x,y,obj,on)=>L(`M${x-24} ${y+14}V${y-8}H${x-16}M${x+16} ${y-8}H${x+24}V${y+14}`,'#4A4036',1.8)+L(`M${x-24} ${y+14}H${x+24}`,'#4A4036',1.8)+r(x-20,y+9,18,10,'#4A5A78',S)+r(x-2,y+11,4,6,'#C9A24A',S)+O(x+14,y+14,7,on?'#FBE38A':'#D8DADF',S)+(on?L(`M${x+14} ${y+4}v-4M${x+23} ${y+8}l4 -3M${x+23} ${y+20}l4 3`,J,2):'')+obj;
  const paire=(i,ti,a,la,b,lb)=>{const x=2+(i%2)*170,y=2+Math.floor(i/2)*100;return vig(x,y,166,96,'#fff')+T(x+83,y+16,ti,11.5,BLEU)+L(`M${x+83} ${y+24}V${y+90}`,'#DDD9E6',1.2)+a(x+42,y+46)+b(x+124,y+46)+T(x+42,y+88,la,10.5)+T(x+124,y+88,lb,10.5)+G(x+11,y+28,.5,coche(0,0))+G(x+158,y+28,.5,croix(0,0));};
  const tests=svg(302,
    paire(0,'Conduit l’électricité ?',(x,y)=>mini(x,y,r(x-16,y-11,32,6,'#C27A3E',S),1),'cuivre',(x,y)=>mini(x,y,r(x-16,y-11,32,6,'#7CC3A8',S),0),'plastique')
    +paire(1,'Conduit la chaleur ?',(x,y)=>r(x-20,y-4,40,8,'#C27A3E',S)+flamme(x-14,y+26,.7)+[-10,0,10].map(d=>L(`M${x+d} ${y-8}q4 -4 0 -8t0 -8`,ROUGE,1.8)).join(''),'cuivre',(x,y)=>r(x-20,y-10,40,16,'#E9DCC4',S+' rx="6"')+L(`M${x-16} ${y-4}q4 -5 8 0t8 0t8 0t8 0M${x-16} ${y+2}q4 -5 8 0t8 0t8 0t8 0`,'#A98F62',1.5)+flamme(x-14,y+28,.7),'laine')
    +paire(2,'Attiré par un aimant ?',(x,y)=>G(x-20,y+10,.95,p('M0 -12H12V-4H2A4 4 0 0 0 2 4H12V12H0A12 12 0 0 1 0 -12Z','#D9483B',S)+r(7,-12,6,8,'#DADDE2',S)+r(7,4,6,8,'#DADDE2',S))+r(x+4,y+7,24,5,'#8A929C',S)+r(x+27,y+4,3,11,'#8A929C',S)+fleche(x+24,y-4,x+4,y-4,ROUGE,0,2),'clou en fer',(x,y)=>G(x-22,y+10,.95,p('M0 -12H12V-4H2A4 4 0 0 0 2 4H12V12H0A12 12 0 0 1 0 -12Z','#D9483B',S)+r(7,-12,6,8,'#DADDE2',S)+r(7,4,6,8,'#DADDE2',S))+L(`M${x+8} ${y+20}q-6 -18 4 -18t4 16t6 -14t4 14`,'#C27A3E',3),'fil de cuivre')
    +paire(3,'Imperméable ?',(x,y)=>r(x-24,y+4,48,7,'#7CC3A8',S)+[-12,2,15].map(d=>goutte(x+d,y-5,'#3E8FC4',.7)).join(''),'plastique',(x,y)=>r(x-24,y+2,48,7,'#F3EEE2',S)+[-12,2,15].map(d=>goutte(x+d,y-7,'#3E8FC4',.7)).join('')+[-6,9].map(d=>goutte(x+d,y+20,'#3E8FC4',.7)).join(''),'coton')
    +paire(4,'Transparent ?',(x,y)=>r(x-22,y-14,44,36,'#DDF1FB',S)+emoji(x,y+12,'🌼',20),'vitre',(x,y)=>r(x-22,y-14,44,36,'#B98A56',S)+L(`M${x-22} ${y+4}H${x+22}`,'#8B5E3C',1),'carton')
    +paire(5,'Flotte sur l’eau ?',(x,y)=>verre(x-24,y-14,48,42,28,EAU)+r(x-15,y-6,30,12,'#B98A56',S),'bois',(x,y)=>verre(x-24,y-14,48,42,28,EAU)+p(`M${x-12} ${y+27}Q${x-14} ${y+15} ${x-3} ${y+13}Q${x+11} ${y+12} ${x+12} ${y+22}V${y+27}Z`,'#9AA0A6',S),'pierre'),'Six tests, chacun avec un matériau qui répond oui et un matériau qui répond non');
  const casserole=svg(216,r(0,0,340,142,'#F8F4EC')+r(0,148,340,68,'#EEF2F8')+r(34,54,128,44,EAU)+L('M32 34V100H164V34','#8A929C',7,'stroke-linejoin="round"')+r(166,44,20,9,'#8A929C',S)+r(184,41,104,15,'#7A4A2C',S+' rx="7"')+[62,98,134].map(x=>flamme(x,134,1)).join('')+[62,98,134].map(x=>fleche(x,94,x,68,ROUGE,0,2.5)).join('')
    +num(1,214,112)+L('M204 111L166 101',ROUGE,1.5)+num(2,236,74)+L('M236 64V56',ROUGE,1.5)
    +r(30,172,120,22,'#D9483B',S+' rx="4"')+r(150,177,46,12,'#C27A3E',S)+L('M150 181H196M150 185H196','#E8A66C',1.2)+num(3,232,183)+L('M222 183H197',ROUGE,1.5)+num(4,90,162-3)+T(292,187,'fil électrique',11),'Une casserole coupée : fond en métal, manche en plastique ou en bois. Un fil électrique : cuivre entouré de plastique');

  // ── États de l'eau ──
  const penche=(cx,cy,w,h,deg,yk,dans='')=>{const a=deg*Math.PI/180,R=(x,y)=>[cx+x*Math.cos(a)-y*Math.sin(a),cy+x*Math.sin(a)+y*Math.cos(a)],bl=R(-w/2,h/2),br=R(w/2,h/2),tl=R(-w/2,-h/2),tr=R(w/2,-h/2),f=q=>q.map(v=>v.toFixed(1)).join(' '),at=(A,B)=>{const k=(yk-A[1])/(B[1]-A[1]);return [A[0]+k*(B[0]-A[0]),yk];};
    return (yk?p(`M${f(bl)}L${f(br)}L${f(at(br,tr))}L${f(at(bl,tl))}Z`,EAU)+L(`M${f(at(bl,tl))}L${f(at(br,tr))}`,'#3E8FC4',2):'')+G(cx,cy,1,dans,deg)+L(`M${f(tl)}L${f(bl)}L${f(br)}L${f(tr)}`,'#4A5A6A',2.4,'stroke-linejoin="round"');};
  const pois=(x,y,w,h,n)=>{let s='';const c=Math.round(Math.sqrt(n*w/h)),l=Math.ceil(n/c);for(let i=0;i<n;i++)s+=O((x+w*((i%c)+.5+((Math.floor(i/c)%2)-.5)*.3)/c).toFixed(1),(y+h*(Math.floor(i/c)+.5)/l).toFixed(1),2.6,'#8E6BB8');return s;};
  const etats=svg(238,[0,1,2].map(i=>r(i*114,0,112,238,['#E8F3FA','#E2EEF9','#F1ECF8'][i])).join('')+T(56,20,'Solide',13)+T(170,20,'Liquide',13)+T(284,20,'Gaz',13)
    +verre(32,36,48,62,0)+glacon(56,97,28)+verre(146,36,48,62,36)+r(262,48,44,50,'#fff','stroke="#4A5A6A" stroke-width="2.4" rx="5"')+pois(264,50,40,46,12)
    +penche(56,154,48,62,24,0,glacon(6,30,28))+penche(170,154,48,62,24,150)+r(242,122,84,64,'#fff','stroke="#4A5A6A" stroke-width="2.4" rx="5"')+pois(244,124,80,60,12)
    +T(56,212,'il garde')+T(56,226,'sa forme')+T(170,212,'surface toujours')+T(170,226,'horizontale')+T(284,212,'il occupe toute')+T(284,226,'la place'),'Le glaçon garde sa forme, l’eau reste horizontale dans le verre penché, le gaz occupe toute la boîte');
  const change=svg(196,r(0,0,340,196,'#F6F8FC')+vig(4,66,72,66,'#E8F3FA')+vig(134,66,72,66,'#DCEBF7')+vig(264,66,72,66,'#F1ECF8')+glacon(40,112,28)+verre(150,76,40,36,24)+pois(270,70,60,42,12)+T(40,127,'solide')+T(170,127,'liquide')+T(300,127,'gaz')
    +fleche(44,60,162,60,ROUGE,-10,3)+fleche(178,60,296,60,ROUGE,-10,3)+T(103,32,'fusion',12,ROUGE)+T(237,32,'vaporisation',12,ROUGE)+T(170,16,'je chauffe 🔥',12,ROUGE)
    +fleche(296,138,178,138,BLEU,-10,3)+fleche(162,138,44,138,BLEU,-10,3)+T(103,172,'solidification',12,BLEU)+T(237,172,'liquéfaction',12,BLEU)+T(170,190,'je refroidis ❄️',12,BLEU),'En chauffant : fusion puis vaporisation. En refroidissant : liquéfaction puis solidification');
  const cycleEau=svg(234,r(0,0,340,234,'#D9ECF8')+p('M128 176L214 74L244 104L270 82L340 150V234H100Z','#A9B98A',S)+p('M196 95L214 74L244 104L270 82L286 96L274 104L262 98L246 116L228 102L212 108Z','#fff',S)+p('M0 168H130Q150 190 180 200V234H0Z','#6FB3DC')+p('M100 234Q160 196 340 206V234Z','#B08D5F')
    +L('M238 118Q226 140 200 148T150 176','#3E8FC4',5)+soleil(28,28,13)+nuage(122,48,1)+nuage(232,38,1.1,'#D5DCE6')
    +[28,56,84].map(x=>L(`M${x} 158q6 -7 0 -14t0 -14t0 -14`,'#6FA0C4',2)).join('')+fleche(66,98,90,68,'#6FA0C4',0,2.5)+fleche(154,42,192,38,GRIS,0,2)
    +[[220,58],[238,62],[256,58]].map(([x,y])=>goutte(x,y+4,'#3E8FC4',.6)).join('')+L('M292 128Q296 160 284 190','#3E8FC4',2,'stroke-dasharray="4 3"')+fleche(286,186,280,200,'#3E8FC4',0,2)+fleche(262,218,196,220,'#3E8FC4',0,2.5)
    +num(1,40,106)+num(2,122,50)+num(3,286,60)+num(4,182,168)+num(5,306,170)+num(6,70,206),'La mer s’évapore, des nuages se forment, il pleut ou il neige, l’eau ruisselle ou s’infiltre et retourne à la mer');

  // ── Masse, volume ──
  const plateaux=(x,y,d,g,dr,w=46)=>{const pl=(cx,cy,o)=>L(`M${cx} ${cy}L${cx-22} ${cy+40}M${cx} ${cy}L${cx+22} ${cy+40}`,'#6B6570',1.2)+o(cx,cy+40)+r(cx-26,cy+40,52,5,'#C9A24A',S);
    return r(x-3,y,6,84,'#8B6B4A',S)+r(x-28,y+82,56,8,'#8B6B4A',S)+pl(x-w,y+d,g)+pl(x+w,y-d,dr)+L(`M${x-w} ${y+d}L${x+w} ${y-d}`,'#4A4036',4)+O(x,y,4,'#C9A24A',S);};
  const billes=svg(160,r(0,0,340,160,'#F6F3EA')+plateaux(170,42,16,(x,y)=>O(x,y-13,13,'#9AA3AE',S)+O(x-4,y-17,3,'#fff'),(x,y)=>O(x,y-13,13,'#C79A62',S)+L(`M${x-9} ${y-18}q9 5 18 0M${x-11} ${y-11}q11 6 22 0`,'#8B5E3C',1.2),68)+T(52,62,'bille d’acier')+T(52,78,'plus grande',10.5,ROUGE)+T(52,91,'masse',10.5,ROUGE)+T(290,30,'bille de bois')+T(170,152,'Même volume, mais pas la même masse.',12),'Une bille d’acier et une bille de bois de même taille : le plateau de l’acier descend');
  // Éprouvette : 0 en bas (y0), k px par mL.
  const eprouv=(x,y0,w,max,k,v,pas,lab,dans='')=>r(x,y0-v*k,w,v*k+4,EAU)+dans+L(`M${x} ${y0-max*k-14}V${y0+5}H${x+w}V${y0-max*k-14}`,'#4A5A6A',2.4)+r(x-10,y0+5,w+20,6,'#8FA3B5',S)+Array.from({length:max/pas+1},(_,i)=>L(`M${x+w} ${y0-i*pas*k}h${(i*pas)%lab?-8:-14}`,N,1.2)+((i*pas)%lab?'':T(x+w+5,y0-i*pas*k+4,i*pas,10.5,N,'start'))).join('');
  const oeil=(x,y,o='')=>`<g ${o}>${p(`M${x-13} ${y}Q${x} ${y-11} ${x+13} ${y}Q${x} ${y+11} ${x-13} ${y}Z`,'#fff',S)+O(x-5,y,4.5,'#5A7A9A')+O(x-5,y,2,N)}</g>`;
  const lecture=svg(232,r(0,0,340,232,'#F1F6FA')+eprouv(40,200,60,50,3,35,5,10)+p('M41 88Q41 95 70 95T99 88V84H41Z','#F1F6FA')+L('M41 86Q44 95 70 95T99 86','#3E8FC4',2)
    +L('M70 95H236',VERT,1.8,'stroke-dasharray="5 4"')+oeil(252,95)+coche(284,92)+L('M124 79L214 44',ROUGE,1.5,'stroke-dasharray="5 4"')+oeil(230,38)+croix(262,36,7)+T(70,30,'mL',11)
    +T(238,72,'œil à la hauteur de l’eau',11,VERT)+T(222,18,'œil trop haut',11,ROUGE)+T(232,132,'De 0 à 50 : 10 intervalles',11.5)+T(232,152,'50 ÷ 10 = 5 mL',14,BLEU)+T(232,168,'par intervalle',11,BLEU)+T(232,198,'Je lis : 35 mL',14,ROUGE),'Éprouvette graduée de 0 à 50 millilitres, le bas du creux est à 35 millilitres, l’œil est à cette hauteur');
  const caill=(x,y)=>p(`M${x-20} ${y}Q${x-24} ${y-20} ${x-8} ${y-29}Q${x+14} ${y-34} ${x+20} ${y-14}Q${x+22} ${y} ${x+12} ${y}Z`,'#9AA0A6',S);
  const deplace=svg(222,r(0,0,340,222,'#F1F6FA')+eprouv(30,186,48,100,1.5,60,5,20)+eprouv(162,186,48,100,1.5,85,5,20,caill(186,190))+L('M30 96H78M98 96H210',BLEU,1.5,'stroke-dasharray="4 3"')+caill(126,90)+T(54,213,'60 mL',13)+T(186,213,'85 mL',13)+fleche(104,120,148,120)+T(126,112,'je plonge',10)+T(126,136,'le caillou',10)
    +L('M248 96H256V58.5H248',ROUGE,2)+T(292,75,'+ 25 mL',13,ROUGE)+T(284,130,'85 - 60',14)+T(284,150,'= 25 mL',15,ROUGE)+T(284,172,'le volume')+T(284,186,'du caillou'),'L’eau monte de 60 à 85 millilitres quand on plonge le caillou : son volume est de 25 millilitres');

  // ── Mélanges ──
  const fondre=svg(206,r(0,0,166,206,'#E2EFF9')+r(174,0,166,206,'#FBEBDD')+T(83,18,'Dissolution',13,BLEU)+T(257,18,'Fusion',13,ROUGE)
    +cristaux([[36,48],[46,46],[56,48],[41,42],[51,42],[46,37]])+T(46,66,'sucre')+T(80,52,'+',18)+verre(104,30,34,28,20)+T(121,74,'eau')+fleche(83,82,83,106)+verre(60,114,46,50,36)+T(83,182,'eau sucrée')+T(83,199,'2 matières',12,BLEU)
    +glacon(257,62,30)+T(257,77,'glaçon')+fleche(257,82,257,106)+flamme(284,104,.8)+T(222,98,'chaleur',10.5,ROUGE)+p('M222 160Q226 148 250 150T292 158Q290 168 256 167T222 160Z',EAU,'stroke="#3E8FC4" stroke-width="1.5"')+T(257,182,'eau liquide')+T(257,199,'1 seule matière',12,ROUGE),'Dissolution : du sucre et de l’eau, deux matières. Fusion : un glaçon chauffé devient liquide, une seule matière');
  const conserve=svg(150,r(0,0,340,150,'#F1F5F8')+verre(38,24,44,50,36)+elec(60,76,'200 g')+cristaux([[158,73],[164,73],[170,73],[176,73],[182,73],[161,68],[167,68],[173,68],[179,68],[166,63],[173,63],[170,58]])+elec(170,76,'15 g')+verre(258,24,44,50,39)+elec(280,76,'215 g')+T(115,96,'+',20)+T(225,96,'=',20)
    +T(60,122,'eau')+T(170,122,'sel')+T(280,122,'eau salée')+T(170,142,'200 + 15 = 215 g',14,ROUGE),'200 grammes d’eau plus 15 grammes de sel donnent 215 grammes d’eau salée');
  const filtre=(x,y,reste,liq)=>verre(x-24,y+74,48,40,20,EAU)+p(`M${x-36} ${y}L${x-5} ${y+44}V${y+66}H${x+5}V${y+44}L${x+36} ${y}Z`,'#DCE3EA',S)+p(`M${x-32} ${y-4}L${x} ${y+40}L${x+32} ${y-4}Z`,'#FFFDF5','stroke="#8B7A52" stroke-width="1.5" stroke-dasharray="3 2"')+p(`M${x-22} ${y+10}L${x} ${y+40}L${x+22} ${y+10}Z`,liq)+reste+goutte(x,y+76,'#3E8FC4',.5)+goutte(x,y+88,'#3E8FC4',.5);
  const separer=svg(204,[0,1,2].map(i=>r(i*114,0,112,204,['#F6EFE2','#E8F1F9','#FFF6DC'][i])).join('')+T(64,20,'tamiser',12)+T(178,20,'filtrer',12)+T(290,20,'évaporer',12)+num(1,16,16)+num(2,132,16)+num(3,244,16)
    +[[36,74],[56,72],[76,75],[46,62],[66,61]].map(([x,y])=>O(x,y,8,'#9A8A78',S)).join('')+L('M20 48V84M92 48V84','#8B5E3C',4)+L('M20 84H92','#4A4036',4,'stroke-dasharray="6 5"')+goutte(40,98,'#3E8FC4',.6)+goutte(56,102,'#3E8FC4',.6)+goutte(72,97,'#3E8FC4',.6)+grains([[48,106],[64,110]],'#D9B56A',2)+verre(32,112,48,40,26,EAU,grains([[40,146],[48,149],[56,146],[64,149],[72,146],[50,140],[62,138]],'#D9B56A',2.2))
    +filtre(170,38,p('M155 58L170 78L185 58Q170 50 155 58Z','#D9B56A')+grains([[164,60],[170,66],[176,60],[170,57]],'#A97F38',1.4),EAU)
    +soleil(284,48,10)+[262,284,306].map(x=>L(`M${x} 122q5 -6 0 -12t0 -12t0 -12`,'#7FA6C4',2)).join('')+G(284,148,.78,assiette(0,0,0))+cristaux([[258,145],[266,144],[274,145],[282,143],[290,145],[298,144],[306,145]])
    +T(56,172,'il reste')+T(56,188,'les graviers',12,ROUGE)+T(170,172,'il reste')+T(170,188,'le sable',12,ROUGE)+T(284,172,'il reste')+T(284,188,'le sel',12,ROUGE),'Le tamis garde les graviers, le filtre garde le sable, l’évaporation laisse le sel');

  // ── Mouvement ──
  const trainV=svg(214,r(0,0,340,214,'#DCEEF8')+r(0,118,340,10,'#8B7A6A')+r(0,128,340,86,'#E4DCCB')+L('M0 116H340','#6B6570',3)
    +r(26,22,210,84,'#5B8FC9',S+' rx="10"')+r(42,34,178,50,'#EEF7FC',S)+[62,112,158,204].map(x=>O(x,108,8,'#3C3A45','stroke="#AEB5BE" stroke-width="2"')).join('')
    +r(96,58,8,26,'#B3261E',S)+r(96,76,28,8,'#B3261E',S)+O(114,46,8,'#E8BE98',S)+p('M106 45Q106 36 114 37Q122 36 122 45Q114 40 106 45Z','#5A3A22')+r(106,54,14,22,'#E0A24A',S+' rx="4"')
    +fleche(246,66,312,66,ROUGE,0,5)+T(282,54,'le train roule',11,ROUGE)+r(0,198,340,16,'#CFC5AF')+G(286,198,1.25,perso(0,0,'#63A55C'))
    +num(1,76,62)+num(2,318,160)+T(118,145,'par rapport au siège :')+T(118,160,'immobile',13,VERT)+T(118,177,'par rapport au quai :')+T(118,192,'en mouvement',13,ROUGE)+T(286,210,'le quai',11),'Un voyageur assis dans un train qui roule et une personne sur le quai');
  const roue2=(x,y,q)=>O(x,y,q,'none','stroke="#6A7FB5" stroke-width="3"')+L([0,1,2,3].map(i=>{const a=i*Math.PI/4,c=(q*Math.cos(a)).toFixed(1),s=(q*Math.sin(a)).toFixed(1);return `M${x-c} ${y-s}L${x+ +c} ${y+ +s}`;}).join(''),'#A9B4D0',1.3)+L(`M${x} ${y}L${x-22} ${y+q+18}M${x} ${y}L${x+22} ${y+q+18}`,'#4A4036',3);
  const cible=[0,1,2,3,4,5,6].map(i=>{const t=i/6,x=240+78*t,y=128-64*t-170*t*(1-t)*.75;return [+x.toFixed(1),+y.toFixed(1)];});
  const traj=svg(196,[0,1,2].map(i=>r(i*114,0,112,196,['#F1F5EA','#EAF1F9','#FBF1E4'][i])).join('')
    +r(34,16,44,130,'#E2DED4',S)+L('M56 16V122','#4A4036',1.5)+r(40,112,32,30,'#8FB8DE',S)+L('M56 112V142','#4A4036',1)+[126,100,74,48].map(y=>O(56,y,4,ROUGE)).join('')+fleche(56,126,56,26,ROUGE,0,2)
    +roue2(170,80,42)+Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return O((170+42*Math.cos(a)).toFixed(1),(80+42*Math.sin(a)).toFixed(1),4.5,ROUGE);}).join('')+r(207,82,10,9,'#F2A33A',S)+fleche(192,24,216,46,ROUGE,-4,2.2)
    +L('M330 28V146','#4A4036',3)+r(324,30,5,26,'#fff',S)+L('M306 58H324',ROUGE,3)+L('M308 60L311 72H320L323 60','#8B8790',1.2)+L('M'+cible.slice(0,-1).map(a=>a.join(' ')).join('L'),ROUGE,1.5,'stroke-dasharray="3 3"')+cible.slice(0,-1).map(a=>O(...a,5.5,'#F2A33A',S)).join('')+perso(238,146,'#5E9A8A')
    +T(56,164,'rectiligne',12,BLEU)+T(170,164,'circulaire',12,BLEU)+T(284,164,'courbe',12,BLEU)+T(56,181,'cabine d’ascenseur',10.5)+T(170,181,'grande roue',10.5)+T(284,181,'ballon lancé',10.5),'Trois trajectoires : une ligne droite, un cercle, une courbe');
  const dx=m=>24+m*3.05;
  const dureeT=svg(146,r(0,0,340,146,'#EEF3FA')+emoji(24,32,'🚆',22)+L(`M${dx(0)} 84H${dx(95)}`,'#4A4036',2.5)+[[0,'9 h 45'],[15,'10 h'],[75,'11 h'],[95,'11 h 20']].map(([m,s],i)=>L(`M${dx(m)} 77V91`,i%3?'#4A4036':ROUGE,i%3?2:4)+T(dx(m)+(i===0?2:i===3?-2:0),107,s,12,i%3?N:ROUGE)).join('')
    +[[0,15,'15 min'],[15,75,'1 h'],[75,95,'20 min']].map(([a,b,s])=>L(`M${dx(a)+2} 74Q${dx((a+b)/2)} ${b-a>30?36:50} ${dx(b)-2} 74`,BLEU,2)+T(dx((a+b)/2),b-a>30?48:55,s,12,BLEU)).join('')+T(170,132,'15 min + 1 h + 20 min = 1 h 35 min',13,ROUGE),'De 9 h 45 à 11 h 20 : 15 minutes, puis 1 heure, puis 20 minutes');

  // ── Énergie ──
  const barre=(x,y,l)=>{let q=y;return r(x-15,y-80,30,80,'#fff',S)+l.map(([h,c,s])=>{q-=h;return h?r(x-15,q,30,h,c,S)+(s?T(x,q+h/2+4,s,11,'#fff'):''):'';}).join('');};
  const PES='#2C5F93',CIN='#B3261E',CHA='#8A5A00';
  const tobog=svg(268,r(0,0,340,160,'#E3F1F9')+r(0,142,340,18,'#B7D694')+r(0,160,340,108,'#F8F6FB')
    +L('M36 142V48M60 142V48','#8B6B4A',4)+L('M36 62H60M36 78H60M36 94H60M36 110H60M36 126H60','#8B6B4A',3)+r(30,42,40,7,'#8B6B4A',S)+L('M66 46Q92 48 120 74L186 118Q206 134 246 134H290','#E08A2E',9)+L('M66 42Q94 44 122 69L188 113Q208 129 246 129H290','#F7C37A',3)
    +G(50,42,.72,perso(0,0,'#6A7FB5'))+G(150,92,.72,perso(0,0,'#6A7FB5'),20)+G(266,129,.72,perso(0,0,'#6A7FB5'))+fleche(188,84,222,106,ROUGE,0,2.5)
    +num(1,92,24)+num(2,186,54)+num(3,300,104)
    +barre(66,246,[[80,PES,'P']])+barre(170,246,[[40,PES,'P'],[32,CIN,'C'],[8,CHA]])+barre(274,246,[[64,CIN,'C'],[16,CHA]])+L('M185 170L204 176',N,1)+T(228,180,'chaleur',10.5,CHA)+T(317,190,'chaleur',10.5,CHA)+L('M289 174L304 180',N,1)+T(66,262,'en haut')+T(170,262,'au milieu')+T(274,262,'en bas')+num(1,34,178)+num(2,138,178)+num(3,242,206),'Un enfant descend un toboggan : l’énergie de pesanteur diminue, l’énergie cinétique augmente, une petite partie devient de la chaleur');
  const barrage=svg(238,r(0,0,340,238,'#E3F1F9')+p('M0 44H112V238H0Z','#5BA3D0')+p('M112 30H140L172 196H112Z','#B8B4AC',S)+p('M0 196H340V238H0Z','#A08A66')+p('M0 44H112V196H0Z','#5BA3D0')+r(176,112,126,84,'#F4EFE2',S)+p('M168 112L239 92L310 112Z','#9A5A48',S)
    +p('M104 128L124 128L196 172V190L120 148H104Z','#7CC0E6',S)+O(212,178,17,'#DCE3EA',S)+[0,1,2,3,4,5].map(i=>G(212,178,1,p('M0 -3L14 -6L15 1Z','#4A6A8A'),i*60)).join('')+r(209,142,6,20,'#6B7079',S)+r(194,122,36,22,'#D98A3A',S+' rx="4"')
    +L('M230 132H270V76L332 60','#4A4036',2.5)+L('M270 76L262 196M270 76L278 196','#6B7079',0)+p('M316 74L306 90H314L308 104L324 86H315L322 74Z','#F7CB45','stroke="#C98E12"')+p('M228 190H340V210H228Z','#5BA3D0')+fleche(246,201,318,201,'#fff',0,2.5)+fleche(128,140,178,168,'#fff',0,2.5)
    +num(1,50,80)+num(2,150,172)+num(3,244,172)+num(4,212,133)+num(5,288,56)+fleche(20,186,20,50,N,0,1.8)+T(46,122,'hauteur',11,N,'middle'),'Coupe d’une centrale hydroélectrique : lac, conduite, turbine, alternateur, ligne électrique');
  const pales=(x,y,l,n,rot=0,c='#fff')=>Array.from({length:n},(_,i)=>G(x,y,1,p(`M0 0Q${l*.16} ${-l*.3} ${l*.05} ${-l}Q${-l*.1} ${-l*.5} 0 0Z`,c,S),rot+i*360/n)).join('')+O(x,y,4.5,'#6B7079',S);
  const ventL=(x,y)=>L(`M${x} ${y}q8 -7 16 0t16 0M${x} ${y+14}q8 -7 16 0t16 0M${x} ${y+28}q8 -7 16 0t16 0`,BLEU,2.5);
  const contraire=svg(262,r(0,0,340,128,'#E6F3E4')+r(0,134,340,128,'#FBEFE0')+T(8,18,'L’éolienne',13,VERT,'start')+T(8,152,'Le ventilateur',13,'#8A4A00','start')
    +ventL(26,44)+fleche(84,58,116,58)+p('M167 62L164 118H176L173 62Z','#F4F4F8',S)+pales(170,58,42,3,14)+fleche(222,58,254,58)+emoji(290,70,'⚡',32)+T(50,102,'vent : énergie',10.5)+T(50,116,'cinétique',12,ROUGE)+T(290,102,'énergie',10.5)+T(290,116,'électrique',12,BLEU)
    +emoji(50,206,'⚡',32)+fleche(84,194,116,194)+r(167,200,6,44,'#6B7079',S)+r(150,242,40,7,'#6B7079',S)+O(170,192,31,'none','stroke="#6B7079" stroke-width="3"')+pales(170,192,27,4,20,'#8FB8DE')+fleche(222,194,254,194)+ventL(274,180)+T(50,236,'énergie',10.5)+T(50,250,'électrique',12,BLEU)+T(290,236,'vent : énergie',10.5)+T(290,250,'cinétique',12,ROUGE),'L’éolienne convertit l’énergie cinétique du vent en énergie électrique. Le ventilateur fait le contraire');

  // ── Circuits ──
  const ampoule=(x,y,etat=2,k=1)=>{const c=['#DDE0E6','#FFF3C4','#FBD94A'][etat];return `<g transform="translate(${x} ${y}) scale(${k})">`+(etat?L([-150,-120,-90,-60,-30].map(a=>{const q=a*Math.PI/180,m=etat>1?27:23;return `M${(19*Math.cos(q)).toFixed(1)} ${(-18+19*Math.sin(q)).toFixed(1)}L${(m*Math.cos(q)).toFixed(1)} ${(-18+m*Math.sin(q)).toFixed(1)}`;}).join(''),J,etat>1?2.5:1.5):'')+p('M-6 -4Q-15 -10 -15 -19A15 15 0 0 1 15 -19Q15 -10 6 -4Z',c,S)+L('M-4 -4V-16L-2 -20L0 -16L2 -20L4 -16V-4','#6B4A2B',1.2)+r(-6,-4,12,10,'#AEB5BE',S)+r(-3,6,6,4,'#4A4036')+'</g>';};
  const pile=(x,y)=>r(x-26,y-10,46,20,'#3F5F8F',S+' rx="2"')+r(x+2,y-10,18,20,'#C9774A',S)+r(x+20,y-4,5,8,'#C9A24A',S)+T(x+11,y+5,'+',15,'#fff')+T(x-14,y+5,'-',17,'#fff');
  // Boucle : coin haut gauche (x,y), largeur w, hauteur h ; la pile est en bas, le + à droite.
  const boucle=(x,y,w,h)=>L(`M${x+w/2+25} ${y+h}H${x+w}V${y}H${x}V${y+h}H${x+w/2-26}`,'#2B2B3A',2.5);
  const inter=(x,y,ferme)=>r(x-20,y-5,40,10,'#F4F2F8')+(ferme?L(`M${x-15} ${y}L${x+15} ${y}`,VERT,4):L(`M${x-15} ${y}L${x+10} ${y-20}`,ROUGE,4))+O(x-15,y,4,'#fff',S)+O(x+15,y,4,'#fff',S);
  const circ=(x0,on)=>r(x0,0,166,212,'#F4F2F8')+boucle(x0+20,72,126,70)+inter(x0+50,72,on)+r(x0+107,68,12,8,'#F4F2F8')+ampoule(x0+113,68,on?2:0)+pile(x0+83,142)
    +(on?fleche(x0+155,136,x0+155,82,ROUGE,0,2.5)+fleche(x0+92,82,x0+66,82,ROUGE,0,2.5)+fleche(x0+11,82,x0+11,136,ROUGE,0,2.5):'')+T(x0+83,20,on?'Interrupteur fermé':'Interrupteur ouvert',13,on?VERT:ROUGE)+T(x0+83,116,'pile',11)+T(x0+83,182,on?'le courant circule':'la boucle est coupée',12)+T(x0+83,199,on?'la lampe brille':'la lampe est éteinte',12);
  const fermeOuvert=svg(212,circ(0,1)+circ(174,0),'Interrupteur fermé : le courant circule et la lampe brille. Interrupteur ouvert : la lampe est éteinte');
  const petit=(x0,l,coupe)=>r(x0,0,112,190,'#F4F2F8')+boucle(x0+14,68,84,62)+l.map(([dx,e])=>ampoule(x0+dx,66,e,.9)).join('')+(coupe?r(x0+67,62,22,12,'#F4F2F8')+O(x0+67,68,2.5,N)+O(x0+89,68,2.5,N)+G(x0+78,48,.9,'')+ampoule(x0+78,44,0,.9):'')+pile(x0+56,130);
  const deuxL=svg(190,petit(0,[[56,2]])+petit(114,[[34,1],[78,1]])+petit(228,[[34,0]],1)+T(56,160,'1 lampe',12)+T(170,160,'2 lampes',12)+T(284,160,'1 lampe dévissée',11.5)+T(56,178,'elle brille bien',10.5)+T(170,178,'elles brillent moins',10.5)+T(284,178,'l’autre s’éteint',10.5),'Une lampe brille bien, deux lampes brillent moins, et si l’on dévisse une lampe l’autre s’éteint');
  const culot=svg(214,r(0,0,340,214,'#F4F2F8')+p('M120 118Q82 92 82 64A48 48 0 0 1 178 64Q178 92 140 118Z','#FFF8DC',S)+L('M118 120V78M142 120V78','#8A929C',2)+L('M118 78L123 66L128 78L133 66L137 78L142 74','#C9571B',2.5)+r(112,116,36,42,'#AEB5BE',S)+L('M112 126L148 121M112 136L148 131M112 146L148 141','#6B7079',2)+p('M114 158H146L138 168H122Z','#3C3A45')+r(123,167,14,8,'#C9A24A',S)
    +num(1,246,60)+L('M236 60L178 60',ROUGE,1.5)+num(2,246,96)+L('M236 95L142 77',ROUGE,1.5)+num(3,246,136)+L('M236 136H149',ROUGE,1.5)+num(4,246,176)+L('M236 175L138 171',ROUGE,1.5)+T(262,141,'borne',12,N,'start')+T(262,181,'borne',12,N,'start')+T(130,202,'la lampe, vue en gros',11),'Une lampe à filament avec son verre, son filament, son culot et son plot');

  // ── Objets techniques ──
  const boite=(x,y,w,a,b,c,h=38)=>r(x-w/2,y,w,h,c,S+' rx="8"')+T(x,y+(b?15:h/2+4),a,10.5,'#5A5568')+(b?T(x,y+30,b,12):'');
  const freiner=svg(262,r(0,0,340,262,'#F7F8F4')+boite(170,8,230,'besoin','se déplacer','#DCE9F7')+fleche(170,47,170,61)+boite(170,63,230,'fonction d’usage','déplacer une personne','#E3F1DC')+fleche(170,102,170,116)+boite(170,118,230,'une fonction technique','freiner','#FFF0CC')+fleche(130,157,92,174)+fleche(210,157,248,174)
    +r(4,176,162,82,'#F8DDCB',S+' rx="8"')+r(174,176,162,82,'#F8DDCB',S+' rx="8"')
    +O(46,218,30,'none','stroke="#3C3A45" stroke-width="5"')+O(46,218,25,'none','stroke="#AEB5BE" stroke-width="3"')+r(30,185,32,0,N)+r(63,203,7,15,ROUGE,S)+r(76,203,0,15,ROUGE)+fleche(92,211,73,211,ROUGE,0,2)+T(118,206,'patins',12)+T(120,222,'qui serrent',10)+T(120,235,'la jante',10)
    +O(216,218,30,'none','stroke="#3C3A45" stroke-width="5"')+L('M216 190V246M188 218H244','#AEB5BE',1.2)+O(216,218,14,'#D5D8DE',S)+O(216,218,4,'#6B7079')+r(222,202,12,14,ROUGE,S+' rx="2"')+T(290,206,'frein',12)+T(290,222,'à disque',12),'Besoin : se déplacer. Fonction d’usage : déplacer une personne. Fonction technique : freiner. Deux solutions : patins ou frein à disque');
  const roue=(x,y)=>O(x,y,44,'none','stroke="#3C3A45" stroke-width="7"')+L([0,1,2,3,4,5].map(i=>{const a=i*Math.PI/6+.2,c=(40*Math.cos(a)).toFixed(1),s=(40*Math.sin(a)).toFixed(1);return `M${x-c} ${y-s}L${x+ +c} ${y+ +s}`;}).join(''),'#B9BCC4',1);
  const velo=svg(226,r(0,0,340,226,'#F2F6EE')+L('M0 202H340','#B7AE98',3)+roue(82,154)+roue(262,154)+L('M156 160L82 154L134 84ZM156 160L134 84L226 82ZM156 160L229 94','#5B8FC9',6,'stroke-linejoin="round"')+L('M134 84L129 64','#6B7079',5)+r(112,57,34,7,'#3C3A45',S+' rx="3"')+L('M222 62L230 96Q246 128 262 154','#8A929C',5)+L('M222 62H236','#8A929C',5)+L('M234 62H246Q254 64 248 74','#C97A12',7,'stroke-linecap="round"')
    +O(156,160,14,'none','stroke="#4A4036" stroke-width="3"')+O(82,154,7,'#4A4036')+L('M82 147L156 146M82 161L156 174','#4A4036',2.5,'stroke-dasharray="4 2"')+L('M156 160L166 182M158 182H176','#4A4036',4)
    +num(1,178,62)+L('M178 72V81',ROUGE,1.5)+num(2,318,98)+L('M309 103L297 126',ROUGE,1.5)+num(3,278,42)+L('M269 47L254 60',ROUGE,1.5)+num(4,116,190)+L('M116 180V169',ROUGE,1.5),'Un vélo : cadre, pneu, poignée et chaîne numérotés');
  const bureau=svg(282,r(0,0,340,196,'#fff')+r(0,202,340,80,'#EAF1F9')+T(12,20,'Croquis',13,ROUGE,'start')+T(12,216,'Schéma de fonctionnement',12,ROUGE,'start')
    +`<g fill="none" stroke="#4A4650" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M92 172Q124 160 156 172Q158 180 124 181T92 172ZM122 165L92 104L152 58M128 165L98 104L157 62M150 54L188 78L174 98Q158 98 142 72ZM156 172Q190 184 214 170T248 176M248 170h10v12h-10M258 173h6M258 179h6"/><circle cx="174" cy="96" r="9"/><circle cx="95" cy="104" r="5"/></g>`+r(118,168,12,6,'none','stroke="#4A4650" stroke-width="2"')
    +[['abat-jour',176,70,222,46],['ampoule',183,98,222,98],['bras',101,92,52,70],['interrupteur',118,171,76,146],['pied',96,177,60,186],['cordon',226,171,240,142]].map(([s,a,b,c,d])=>L(`M${a} ${b}L${c} ${d}`,N,1)+T(c+(c>200?4:-4),d+4,s,11.5,N,c>200?'start':'end')).join('')
    +[['prise','🔌',34],['cordon','',120],['interrupteur','',212],['ampoule','💡',304]].map(([s,e,x])=>(e?emoji(x,250,e,22):'')+T(x,270,s,10.5)).join('')+L('M100 244q10 -10 20 0t20 0','#4A4036',3)+r(198,236,28,14,'#fff',S+' rx="4"')+r(212,238,12,10,VERT)+fleche(56,244,92,244)+fleche(148,244,190,244)+fleche(234,244,284,244)+T(120,231,'transporter',10,BLEU)+T(212,231,'allumer, éteindre',10,BLEU)+T(304,231,'éclairer',10,BLEU),'Croquis légendé d’une lampe de bureau, puis schéma : prise, cordon, interrupteur, ampoule');

  // ── Évolution des objets ──
  const ev=[['torche'],['bougie'],['lampe à huile'],['lampe à gaz'],['ampoule à filament'],['lampe LED']];
  const ex=i=>57+(i%3)*113,ey=i=>i<3?0:112;
  const eclairage=svg(222,ev.map(([a],i)=>vig(ex(i)-54,ey(i)+3,108,104,i<4?'#3A3F5C':'#FFF8DF')+T(ex(i),ey(i)+98,a,11,i<4?'#fff':N)+num(i+1,ex(i)-42,ey(i)+16)).join('')
    +L('M50 84L58 46','#8B5E3C',8)+flamme(59,48,1.4)+r(160,44,20,36,'#F4EBDA',S)+L('M170 44V38',N,1.5)+flamme(170,42,.8)+E(170,82,22,5,'#C9A24A',S)
    +p('M258 66Q262 54 282 56L306 50L304 58L292 72Q276 82 262 76Z','#B8733A',S)+O(256,64,6,'none','stroke="#4A4036" stroke-width="3"')+flamme(304,52,.8)
    +p('M46 140H68L72 176H42Z','#F6E9B0',S)+p('M42 140L57 128L72 140Z','#4A4F58',S)+r(54,176,6,18,'#4A4F58',S)+flamme(57,172,1)+ampoule(170,184,2,1.1)+p('M270 166Q270 138 284 138T298 166Z','#FFFDF0',S)+p('M272 166H296L291 184H277Z','#DADDE2',S)+r(279,184,10,5,'#4A4036')+L('M262 152h-7M306 152h7M268 138l-5 -5M300 138l5 -5M284 132v-7',J,2.5),'Six façons de s’éclairer : torche, bougie, lampe à huile, lampe à gaz, ampoule à filament, lampe LED');
  const immeuble=(x,y,w,h,c)=>r(x,y-h,w,h,c,S)+Array.from({length:Math.floor((h-8)/14)*Math.floor((w-4)/11)},(_,i)=>{const n=Math.floor((w-4)/11);return r(x+5+(i%n)*11,y-h+6+Math.floor(i/n)*14,6,7,'#FBE9A2','stroke="#4A4036" stroke-width=".6"');}).join('');
  const lieux=svg(284,r(0,0,340,138,'#DCEAF6')+r(0,144,340,140,'#E6F3E4')+T(8,18,'En ville : trajets souvent courts',12,BLEU,'start')+T(8,162,'À la campagne : distances plus longues',12,VERT,'start')
    +immeuble(8,84,38,54,'#D8B59A')+immeuble(50,84,30,42,'#C9CFD9')+immeuble(226,84,40,58,'#C9CFD9')+immeuble(270,84,30,40,'#D8B59A')+immeuble(304,84,30,52,'#E3D5B0')+r(0,84,340,20,'#8B8790')+L('M0 94H340','#fff',1.5,'stroke-dasharray="8 6"')+T(56,54-22,'')+[['🚶','marche',30],['🚲','vélo',98],['🚌','bus',170],['🚋','tramway',242],['🚇','métro',308]].map(([e,s,x])=>emoji(x,101,e,24)+T(x,122,s)).join('')+fleche(92,66,212,66,ROUGE,0,2.5)+T(152,58,'maison → école',10.5,ROUGE)
    +p('M0 226Q80 200 170 218T340 210V250H0Z','#B7D694')+maison(16,204,24,16)+arbre(66,206)+arbre(262,200)+maison(304,196,24,16)+L('M30 224Q100 238 170 226T318 216','#8B8790',5)+fleche(60,188,284,182,ROUGE,0,2.5)+T(170,180,'maison → école',10.5,ROUGE)+[['🚗','voiture,',56],['🚌','car scolaire',170],['🚲','vélo électrique',282]].map(([e,s,x])=>emoji(x,252,e,24)+T(x,266,s)).join('')+T(56,279,'covoiturage'),'En ville : marche, vélo, bus, tramway, métro. À la campagne : voiture, covoiturage, car scolaire, vélo électrique');
  const pneu=(x,y,q)=>O(x,y,q,'none','stroke="#3C3A45" stroke-width="12"')+O(x,y,q,'none','stroke="#6B6873" stroke-width="2" stroke-dasharray="4 4"');
  const detourne=svg(232,r(0,0,340,112,'#EAF3E2')+r(0,118,340,114,'#F7EFE2')+pneu(62,50,26)+T(62,102,'vieux pneu')+fleche(112,52,158,52)+L('M190 12H312','#7A5230',8)+r(300,12,12,78,'#7A5230',S)+L('M244 14V34','#B98A56',3)+pneu(244,58,20)+L('M180 92H330','#7FA85C',3)+T(244,106,'balançoire')
    +[0,1,2,3].map(i=>r(24,142+i*13,76,8,'#D2A56C',S)).join('')+[26,57,88].map(x=>r(x,140,10,54,'#B98A56',S)).join('')+[0,1,2,3].map(i=>r(24,142+i*13,76,8,'#D2A56C',S)).join('')+T(62,218,'palette en bois')+fleche(112,168,158,168)
    +[0,1,2].map(i=>r(196,134+i*12,96,8,'#D2A56C',S)).join('')+r(190,170,108,9,'#D2A56C',S)+r(196,179,9,22,'#B98A56',S)+r(283,179,9,22,'#B98A56',S)+r(196,130,6,42,'#B98A56',S)+r(286,130,6,42,'#B98A56',S)+T(244,218,'banc'),'Un vieux pneu devient une balançoire, une palette en bois devient un banc');

  // ── Conception ──
  const jours=(x,y,n,c)=>[0,1,2,3,4,5].map(i=>r(x+i*22,y,20,16,i<n?c:'#fff',S)).join('');
  const arroser=svg(262,r(0,0,166,262,'#FBEFE0')+r(174,0,166,262,'#E6F3E4')+T(83,18,'Idée A',13)+T(257,18,'Idée B',13)
    +p('M100 92L96 82V66Q84 60 84 50V34H112V50Q112 60 108 74V82Z','#CDE8F5',S)+r(85.5,46,25,10,EAU)+G(66,122,1.15,plante(0,0,50,'#5FA04E',3,14))+goutte(100,102,'#3E8FC4',.6)
    +verre(188,70,46,60,42)+L('M210 118Q212 54 244 66T280 116','#C9A24A',3.5,'stroke-dasharray="5 2"')+G(290,122,1.15,plante(0,0,50,'#5FA04E',3,14))+L('M4 150H162M178 150H336','#8B6B4A',3)
    +T(83,168,'bouteille renversée',11)+T(83,181,'avec un petit trou',11)+T(257,168,'réserve d’eau',11)+T(257,181,'et ficelle de coton',11)
    +jours(18,192,1,'#6FA9D6')+jours(192,192,6,'#6FA9D6')+L('M127 188V214M301 188V214',ROUGE,3)+T(83,229,'vide en 1 jour',12)+T(257,229,'dure 6 jours',12)+T(83,250,'1 est plus petit que 5',11,ROUGE)+T(257,250,'6 est plus grand que 5',11,VERT),'Idée A, la bouteille, est vide en 1 jour. Idée B, la réserve avec ficelle, dure 6 jours. Il faut 5 jours');
  const cyc=[[170,38,'⛏️','extraction'],[286,106,'🏭','fabrication'],[244,210,'🚚','transport'],[96,210,'🏠','utilisation'],[54,106,'♻️','fin de vie']];
  const vieObjet=svg(262,r(0,0,340,262,'#EFF5EC')+cyc.map(([x,y,e,s],i)=>r(x-42,y-32,84,58,'#fff',S+' rx="10"')+emoji(x,y+2,e,24)+T(x,y+20,s,11)+num(i+1,x-40,y-28)).join('')
    +fleche(214,42,276,72,VERT,-6,3)+fleche(290,134,270,176,VERT,-4,3)+fleche(200,212,140,212,VERT,0,3)+fleche(78,176,58,134,VERT,-4,3)+fleche(98,98,240,98,ROUGE,0,2.5)+T(170,90,'recyclage',11.5,ROUGE)+fleche(92,134,122,176,BLEU,-4,2.5)+T(150,158,'réemploi',11.5,BLEU),'Les cinq étapes de la vie d’un objet, avec le réemploi et le recyclage');

  // ── Programmation ──
  const rue=svg(262,r(0,0,340,150,'#2A2F4E')+r(0,128,340,22,'#5A5866')+nuit(28,24)+[[70,18],[110,34],[296,20],[150,14]].map(([x,y])=>O(x,y,1.5,'#fff')).join('')
    +p('M236 44L180 130H312L254 44Z','#FBE9A2','opacity=".55"')+L('M300 128V34Q300 24 288 24H256','#C9CDD4',5)+p('M228 32H262V42H228Z','#F7CB45',S)+r(288,82,24,28,'#6A7FB5',S)+O(276,62,7,'#3EA06A',S)+L('M283 62H297','#C9CDD4',2)+perso(212,130,'#E0A24A')+L('M268 64L226 84',"#9FE0B8",2,'stroke-dasharray="4 3"')+fleche(140,120,186,120,'#fff',0,2)
    +num(1,262,78)+num(2,324,96)+num(3,218,26)
    +r(0,150,340,112,'#F4F3FA')+boite(58,162,96,'1. capteur','il informe','#DDF0E4')+boite(170,162,96,'2. boîtier','il traite','#DCE4F5')+boite(282,162,96,'3. lampe','elle agit','#FFF0C2')+fleche(107,181,121,181)+fleche(219,181,233,181)
    +L('M12 210V216H216V210',BLEU,2)+T(114,231,'chaîne d’information',11.5,BLEU)+T(114,246,'capter, traiter, transmettre',10.5)+L('M236 210V216H328V210',ROUGE,2)+T(282,231,'chaîne d’action',11.5,ROUGE)+T(282,246,'agir',10.5),'Un lampadaire automatique : le capteur informe, le boîtier traite, la lampe agit');
  const robot=(x,y,a=0,k=1,o=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})" opacity="${o}">${r(-13,-9,26,22,'#6A7FB5',S+' rx="5"')+p('M0 -19L9 -9H-9Z','#F2A33A',S)+O(-5,-2,3,'#fff')+O(5,-2,3,'#fff')+r(-16,-4,3,12,'#3C3A45')+r(13,-4,3,12,'#3C3A45')}</g>`;
  const bloc=(x,y,w,s,c,h=24)=>p(`M${x} ${y}h10l3 4h8l3 -4H${x+w}v${h}H${x+24}l-3 4h-8l-3 -4H${x}Z`,c,'stroke="#fff" stroke-width="1.2"')+T(x+8,y+17,s,11,'#fff','start');
  const carre=svg(190,r(0,0,340,190,'#F4F3FA')+r(8,26,12,98,'#9A5A10')+r(8,26,142,24,'#9A5A10','rx="3"')+T(18,42,'répéter 4 fois',11.5,'#fff','start')+bloc(20,52,130,'avancer de 20 cm',BLEU)+bloc(20,78,130,'tourner à droite','#6A4FA0')+r(8,108,142,16,'#9A5A10','rx="3"')+T(79,152,'4 × 20 = 80 cm',14,ROUGE)
    +r(206,44,96,96,'#fff','stroke="#6A7FB5" stroke-width="3" stroke-dasharray="7 4"')+fleche(206,120,206,78,ROUGE,0,3)+fleche(226,44,270,44,ROUGE,0,3)+fleche(302,64,302,108,ROUGE,0,3)+fleche(282,140,240,140,ROUGE,0,3)+robot(206,140,0,.9)+[[254,32,'2'],[316,96,'3'],[254,160,'4'],[191,96,'1']].map(([x,y,n])=>T(x,y+2,n,14,ROUGE)).join('')+T(254,96,'20 cm',12)+T(254,180,'chaque côté : 20 cm',11),'Le programme répète 4 fois avancer de 20 centimètres et tourner à droite : le robot trace un carré');
  // c : côté d'une case ; cases (col,lig) à partir du bas.
  const quad=(x,y,c,ch,coul,end)=>{const P=([a,b])=>[x+c*(a+.5),y+c*(3.5-b)];const q=ch.map(P);return r(x,y,4*c,4*c,'#fff',S)+L([1,2,3].map(i=>`M${x+i*c} ${y}v${4*c}M${x} ${y+i*c}h${4*c}`).join(''),'#A9A3B8',1)+emoji(x+c*2.5,y+c*2.5+8,'🧱',22)+L('M'+q.slice(0,-1).map(a=>a.join(' ')).join('L'),coul,4,'stroke-linejoin="round"')+fleche(...q[q.length-2],q[q.length-1][0]-(end==='d'?9:0),q[q.length-1][1]+(end==='h'?9:0),coul,0,4)+robot(...q[0],0,.75)+emoji(q[q.length-1][0]+(end==='d'?5:0),q[q.length-1][1]+(end==='d'?7:2),'🏁',16);};
  const trajets=svg(228,r(0,0,166,228,'#E6F3E4')+r(174,0,166,228,'#FBE9E6')+T(83,18,'Trajet A',13,VERT)+T(257,18,'Trajet B',13,ROUGE)+quad(15,26,34,[[0,0],[0,3],[3,3]],VERT,'d')+quad(189,26,34,[[0,0],[0,1],[1,1],[1,2],[3,2],[3,3]],ROUGE,'h')
    +T(83,180,'6 cases, 1 virage',11.5)+T(257,180,'6 cases, 4 virages',11.5)+T(83,198,'6 × 2 + 1 × 1',12)+T(257,198,'6 × 2 + 4 × 1',12)+T(83,218,'= 13 s',15,VERT)+T(257,218,'= 16 s',15,ROUGE),'Trajet A : 6 cases et 1 virage, 13 secondes. Trajet B : 6 cases et 4 virages, 16 secondes');

  // ── Classification ──
  const oiseau=(x,y,k,corps,aile,bec,ventre)=>`<g transform="translate(${x} ${y}) scale(${k})">${L('M-2 8V16M4 8V16','#8A5A10',2)+p('M-26 10L-10 -2Q-4 -12 6 -12Q10 -20 17 -16Q23 -12 19 -4Q16 10 0 10Q-8 10 -12 6L-24 14Z',corps,S)+(ventre?p('M17 -3Q14 9 0 9Q-5 9 -8 7Q6 4 10 -6Z',ventre):'')+p('M20 -13L29 -10L20 -7Z',bec)+O(16,-11,1.8,'#fff','stroke="#2B2B3A"')+p('M-12 1Q-2 -8 9 -2Q2 7 -12 1Z',aile)}</g>`;
  const merle=(x,y,k=1)=>oiseau(x,y,k,'#2E2C33','#55525C','#F2A31B');
  const tubeD=(x,y)=>E(x,y,15,10,'#F3C3B5',S)+L(`M${x-11} ${y}H${x+11}`,'#9A3A30',2)+L(`M${x} ${y+10}V${y+40}`,'#D98A78',7)+p(`M${x-4} ${y+38}Q${x+26} ${y+34} ${x+24} ${y+54}Q${x+20} ${y+72} ${x-4} ${y+66}Q${x-10} ${y+60} ${x+4} ${y+56}Q${x+6} ${y+48} ${x-4} ${y+46}Z`,'#E59A84',S)+L(`M${x-6} ${y+63}q-14 4 -14 12h34q8 8 0 12h-30q-8 8 0 12h22`,'#D98A78',7,'stroke-linejoin="round"');
  const zoom=svg(196,r(0,0,340,196,'#F3F6EE')+O(54,92,48,'#fff','stroke="#2F6B34" stroke-width="2.5"')+O(170,92,48+6,'#fff','stroke="#2C5F93" stroke-width="2.5"')+O(286,92,48,'#fff','stroke="#B3261E" stroke-width="2.5"')+emoji(54,112,'🐈',58)+G(166,50,.85,tubeD(0,0))+L('M102 76L118 72M102 108L118 112M224 74L240 72M224 110L240 112',GRIS,1.5)
    +G(262,58,1.9,p('M4 2Q32 -4 30 18Q26 38 -2 30Q-8 24 8 20Q12 12 4 8Z','#E59A84',S))+T(54,164,'organisme',12.5,VERT)+T(170,164,'appareil',12.5,BLEU)+T(286,164,'organe',12.5,ROUGE)+T(54,182,'le chat',11)+T(170,182,'appareil digestif',11)+T(286,182,'l’estomac',11),'Du plus grand au plus petit : le chat, son appareil digestif, son estomac');
  const boites=svg(266,r(4,4,332,258,'#DCEAF6','stroke="#2C5F93" stroke-width="2.5" rx="10"')+T(170,22,'vertébrés : squelette interne',12,BLEU)+r(74,34,256,222,'#E4F1D9','stroke="#2F6B34" stroke-width="2.5" rx="10"')+T(202,52,'tétrapodes : quatre membres',12,VERT)
    +r(182,64,140,184,'#FBE6CF','stroke="#9A5A10" stroke-width="2.5" rx="10"')+T(252,82,'mammifères :',12,'#7A4300')+T(252,96,'poils et mamelles',11,'#7A4300')+r(82,150,92,98,'#F0E4F6','stroke="#6A4FA0" stroke-width="2.5" rx="10"')+T(128,168,'oiseaux :',12,'#553C88')+T(128,182,'plumes',11,'#553C88')
    +emoji(39,138,'🐟',34)+T(39,158,'truite')+emoji(128,108,'🐸',34)+T(128,128,'grenouille')+merle(126,208)+T(128,241,'merle')+emoji(252,142,'🐈',36)+T(252,161,'chat')+emoji(252,216,'🦇',36)+T(252,236,'chauve-souris'),'Vertébrés : truite. Tétrapodes : grenouille. Oiseaux : merle. Mammifères : chat et chauve-souris');
  const patte=(x,y,a,b,c,d)=>`M${x} ${y}L${x+a} ${y+b}L${x+c} ${y+d}`;
  const arthro=svg(196,r(0,0,166,196,'#FFF3D2')+r(174,0,166,196,'#EAE6F5')+T(83,18,'Insecte',13)+T(257,18,'Araignée',13)
    +L([-1,1].map(s=>patte(83+s*8,80,s*24,-16,s*42,-4)+patte(83+s*8,88,s*26,0,s*44,14)+patte(83+s*8,96,s*22,16,s*38,38)).join(''),'#4A2A1E',3,'stroke-linejoin="round"')+L('M79 52Q70 40 62 42M87 52Q96 40 104 42','#4A2A1E',2)+E(83,60,11,10,'#A8522F',S)+E(83,87,9,15,'#A8522F',S)+E(83,120,15,20,'#A8522F',S)+O(77,57,2.5,N)+O(89,57,2.5,N)
    +L([-1,1].map(s=>patte(257+s*10,72,s*18,-26,s*34,-20)+patte(257+s*12,78,s*30,-14,s*50,2)+patte(257+s*12,86,s*30,6,s*48,30)+patte(257+s*9,92,s*18,24,s*28,52)).join(''),'#3A3148',3,'stroke-linejoin="round"')+E(257,80,14,15,'#6B5A86',S)+E(257,114,20,23,'#6B5A86',S)+O(252,70,2,'#fff')+O(262,70,2,'#fff')
    +T(83,166,'6 pattes, 2 antennes',12,ROUGE)+T(257,166,'8 pattes',12,ROUGE)+T(257,184,'ce n’est pas un insecte',11)+T(83,184,'comme la fourmi',11),'Un insecte avec six pattes et deux antennes, une araignée avec huit pattes');

  // ── Fossiles ──
  const ammo=(x,y,k=1,c='#D9A066',mou=0)=>G(x,y,k,(mou?p('M8 12Q26 20 34 12L40 16L34 18L41 22L32 22L36 28L24 24Q14 24 4 18Z','#E89AA0',S):'')+O(0,0,20,c,S)+L('M20 2Q14 18 0 13Q-13 8 -8 -4Q-2 -13 6 -6Q9 1 2 2','#7A4A20',2)+L('M0 -20V-12M14 -14L9 -8M-14 -14L-9 -8M-20 0H-12M-14 14L-9 8M0 20V14','#7A4A20',1.3));
  const fosV=i=>[2+(i%2)*170,2+Math.floor(i/2)*116];
  const fossile=svg(234,[0,1].map(i=>r(fosV(i)[0],2,166,112,'#8EC5E8')).join('')+r(2,82,166,32,'#C9A870')+ammo(78,70,.9,'#E3A866',1)+r(172,58,166,56,'#C9A870')+r(172,58,166,34,'#A98A5A')+ammo(252,88,.9,'#E3A866',1)+L('M190 30q6 8 0 14M230 24q6 8 0 14M300 28q6 8 0 14','#A98A5A',2,'stroke-dasharray="2 4"')+fleche(324,24,324,50,'#7A5A30',0,2.5)
    +r(2,118,166,112,'#8EC5E8')+r(2,140,166,90,'#8E8272')+r(2,140,166,16,'#A98A5A')+L('M2 172H168M2 214H168','#6E6458',1.5)+ammo(82,194,.9,'#CFC6B6')
    +r(172,118,166,112,'#DCEEF8')+p('M172 230V166Q200 146 226 160T290 140T338 150V230Z','#A59A88',S)+L('M172 192Q240 176 338 184M172 214Q240 204 338 210','#7E7362',1.5)+ammo(238,182,.8,'#CFC6B6')+G(306,148,.62,perso(0,0,'#63A55C'))
    +num(1,16,16)+num(2,186,16)+num(3,16,132)+num(4,186,132),'Quatre étapes : l’animal mort au fond de la mer, recouvert de boue, la boue devient roche, le fossile est découvert');
  const fx=m=>+(326-m*.58).toFixed(1);
  const frise=svg(232,r(0,0,340,232,'#FAF8F2')+fleche(10,146,334,146,N,0,2.5)+[500,400,300,200,100].map(m=>L(`M${fx(m)} 141V151`,N,1.5)+T(fx(m),165,m,11)).join('')+T(170,181,'millions d’années avant aujourd’hui',11)+T(330,165,'0',11)
    +r(fx(520),44,fx(252)-fx(520),26,'#8FB8DE',S)+T((fx(520)+fx(252))/2,61,'trilobites',13)+T(fx(520)+2,86,'520',12,ROUGE)+T(fx(252)-4,86,'252',12,ROUGE)
    +r(fx(230),94,fx(66)-fx(230),26,'#A9CF9C',S)+T((fx(230)+fx(66))/2,111,'dinosaures',12.5)+T(fx(230)+4,136,'230',12,ROUGE)+T(fx(66)-2,136,'66',12,ROUGE)
    +L(`M${fx(0)} 30V146`,ROUGE,1.2)+T(332,14,'notre espèce : 0,3',11,ROUGE,'end')+T(332,27,'(un trait très fin)',10,ROUGE,'end')
    +r(8,190,324,36,'#fff',S+' rx="8"')+T(170,205,'La Terre est née il y a 4 500 millions d’années :',11)+T(170,219,'il faudrait une frise presque 9 fois plus longue !',11),'Frise à l’échelle : trilobites de 520 à 252, dinosaures de 230 à 66 millions d’années, notre espèce tout à droite');

  // ── Cycles de vie ──
  const sol=(x,y,w=92)=>r(x-w/2,y,w,16,'#A67C50');
  const graine=(x,y,k=1)=>G(x,y,k,p('M-12 2Q-14 -9 -2 -9Q14 -10 13 1Q11 10 3 5Q-1 2 -5 6Q-11 9 -12 2Z','#C0603A',S)+E(2,2,3,1.5,'#FBE9D0'));
  const gousse=(x,y,k=1)=>G(x,y,k,p('M0 -4Q10 4 6 24Q4 34 -2 36Q-8 20 0 -4Z','#8FBF5A',S)+O(1,8,2.5,'#5E8F3A')+O(1,17,2.5,'#5E8F3A')+O(-1,26,2.2,'#5E8F3A'));
  const fleurH=(x,y)=>[0,1,2,3,4].map(i=>O(+(x+5*Math.cos(i*1.257)).toFixed(1),+(y+5*Math.sin(i*1.257)).toFixed(1),4,'#fff','stroke="#A84F78"')).join('')+O(x,y,3,'#F7CB45');
  const planteH=(x,y,h,n,f=15)=>L(`M${x} ${y}V${y-h}`,'#4F8A45',3)+Array.from({length:n},(_,i)=>{const q=y-h+(h-6)*i/n;return feuille(x,q,f,'#5FA04E')+feuille(x,q,-f,'#5FA04E');}).join('');
  const cx6=[57,170,283,283,170,57],cy6=[0,0,0,138,138,138];
  const haricot=svg(264,[0,1,2,3,4,5].map(i=>vig(cx6[i]-48,cy6[i]+4,96,116,'#EAF5FB')+sol(cx6[i],cy6[i]+78,94)+T(cx6[i],cy6[i]+111,['graine','germination','plantule','plante adulte','fleur','fruit'][i],12)+num(i+1,cx6[i]-37,cy6[i]+16)).join('')
    +graine(57,86)+graine(170,84)+L('M164 90q-2 8 2 9q2 4 6 2','#F4E6C8',3)+L('M274 90q6 -4 9 -12','#F4E6C8',3)+planteH(283,80,26,1,16)+L('M283 78v12M283 84l-7 5M283 84l7 5','#F4E6C8',2.2)
    +planteH(283,216,62,4)+L('M283 216v12M283 218l-10 8M283 218l10 8','#F4E6C8',2)+planteH(170,216,62,4)+fleurH(160,166)+fleurH(181,180)+fleurH(170,152)+planteH(57,216,62,4)+gousse(46,168,.9)+gousse(68,178,.9)
    +fleche(106,50,121,50)+fleche(219,50,234,50)+fleche(283,122,283,140)+fleche(234,190,219,190)+fleche(121,190,106,190)+fleche(57,140,57,122)+T(112,134,'nouvelles graines',11,ROUGE),'Le cycle du haricot : graine, germination, plantule, plante adulte, fleur, fruit, puis de nouvelles graines');
  const tetard=(x,y)=>p(`M${x-4} ${y-7}Q${x+12} ${y-10} ${x+14} ${y}Q${x+12} ${y+10} ${x-4} ${y+6}Q${x-14} ${y+2} ${x-26} ${y+6}Q${x-16} ${y-2} ${x-26} ${y-8}Q${x-14} ${y-4} ${x-4} ${y-7}Z`,'#4F5A3E',S)+O(x+8,y-3,2,'#fff');
  const oeufP=(x,y,emb)=>E(x,y,15,19,'#FFF8EA',S)+(emb?O(x,y+2,10,'#F2B632')+p(`M${x-5} ${y-2}q5 -7 10 -2q3 5 -2 7q-6 1 -8 -5Z`,'#B3261E'):'');
  const X4=[44,128,212,296];
  const dev=svg(286,r(0,0,340,92,'#FFF3D2')+r(0,98,340,188,'#E2EEF9')+T(8,16,'Direct : le jeune ressemble à l’adulte',12,'#7A4300','start')+T(8,114,'Indirect : la larve est très différente',12,BLEU,'start')
    +[42,140,232].map((y,j)=>[0,1,2].map(i=>j===2&&i===2?'':fleche(X4[i]+27,y+10,X4[i]+57,y+10)).join('')).join('')
    +oeufP(44,46)+oeufP(128,46,1)+emoji(212,60,'🐥',30)+emoji(296,62,'🐔',34)+['œuf fécondé','embryon','poussin','adulte'].map((s,i)=>T(X4[i],83,s)).join('')
    +feuille(28,158,34,'#7DB55E')+[[40,150],[46,148],[52,151]].map(([x,y])=>O(x,y,3,'#FFF8EA',S)).join('')+emoji(128,160,'🐛',30)+L('M200 126H224','#7A5230',4)+p('M212 128Q222 136 219 150Q216 164 212 168Q206 162 204 150Q203 136 212 128Z','#A9B86A',S)+L('M205 146q7 4 14 0M206 153q6 4 12 0','#6B7A3A',1.3)+emoji(296,160,'🦋',32)+['œuf','chenille (larve)','chrysalide','papillon adulte'].map((s,i)=>T(i===3?292:X4[i],184,s,10.5)).join('')
    +[[36,236],[48,232],[54,244],[42,248],[32,246]].map(([x,y])=>O(x,y,7,'#DCEFF6','stroke="#7FA6C4"')+O(x,y,2.5,N)).join('')+tetard(130,242)+emoji(212,254,'🐸',32)+['œufs','têtard (larve)','grenouille adulte'].map((s,i)=>T(X4[i],274,s,10.5)).join(''),'Poule : développement direct. Papillon et grenouille : développement indirect, avec une larve');

  // ── Puberté ──
  const P=(x,y,k,...a)=>G(x,y,k,perso(0,0,...a));
  const ages=svg(186,r(0,0,340,186,'#F1F5F0')+r(124,20,82,146,'#FFF0CC','rx="10"')+T(165,36,'puberté',13,ROUGE)+L('M8 140H332','#8B9A86',2.5)
    +E(30,128,15,11,'#F7DDA0',S)+O(30,110,10,'#E8BE98',S)+L('M28 101q3 -5 5 -1','#5A3A22',2)+O(26.5,110,1.3,N)+O(33.5,110,1.3,N)+P(98,140,1.35,'#E0A24A','','#B97F55','#2A1E18')+P(166,140,1.85,'#5E9A8A','','#B97F55','#2A1E18')+P(234,140,2.1,'#6A7FB5','','#B97F55','#2A1E18')+P(300,140,2,'#8E6BB8','','#B97F55','#D5D5DA')+L('M329 140V100Q329 94 323 95','#7A5230',3)
    +T(30,158,'bébé')+T(98,158,'enfant')+T(166,158,'adolescent')+T(234,158,'adulte')+T(300,158,'âgé')+fleche(14,172,326,172,VERT,0,2.5),'Cinq silhouettes habillées : bébé, enfant, adolescent, adulte, personne âgée. La puberté se situe entre l’enfance et l’âge adulte');
  const uterus=(x,y,k,c='#F2B8B0')=>G(x,y,k,L('M-16 -30Q-44 -44 -58 -22M16 -30Q44 -44 58 -22','#C96A6A',7,'stroke-linecap="round"')+L('M-16 -30Q-44 -44 -58 -22M16 -30Q44 -44 58 -22','#F2B8B0',4,'stroke-linecap="round"')+E(-48,-8,11,8,'#F7DDA0',S)+E(48,-8,11,8,'#F7DDA0',S)+p('M-20 -36Q0 -44 20 -36Q26 -12 8 8V16H-8V8Q-26 -12 -20 -36Z',c,S)+p('M-10 -28Q0 -31 10 -28Q10 -14 0 4Q-10 -14 -10 -28Z','#D9777A')+p('M-8 16H8L9 48H-9Z','#F7D3CC',S));
  const organes=svg(250,r(0,0,166,250,'#FBF1EE')+r(174,0,166,250,'#EEF3FA')+T(83,18,'Chez la femme',12.5)+T(257,18,'Chez l’homme',12.5)
    +uterus(83,118,1.15)+p('M74 173H92Q98 184 83 190Q68 184 74 173Z','#E7A9A0',S)
    +num(1,16,140)+L('M21 131L28 113',ROUGE,1.3)+num(2,34,62)+L('M39 71L46 81',ROUGE,1.3)+num(3,120,52)+L('M113 59L96 82',ROUGE,1.3)+num(4,128,156)+L('M118 156H92',ROUGE,1.3)+num(5,128,190)+L('M118 189L92 184',ROUGE,1.3)
    +L('M232 158Q216 120 234 92Q246 76 257 90M282 158Q298 120 280 92Q268 76 257 90','#6F93C4',4)+L('M257 88V150','#6F93C4',4)+p('M240 148Q218 150 220 174Q224 192 244 186L257 178L270 186Q290 192 294 174Q296 150 274 148Z','#F3D9C6',S)+E(236,168,10,13,'#F7DDA0',S)+E(278,168,10,13,'#F7DDA0',S)+p('M247 128H267V178Q266 190 257 190Q248 190 247 178Z','#EBC4AC',S)+L('M257 130V186','#6F93C4',3)
    +num(6,206,200)+L('M212 192L228 176',ROUGE,1.3)+num(7,202,104)+L('M212 104H225',ROUGE,1.3)+num(8,316,194)+L('M306 193L267 184',ROUGE,1.3)
    +T(83,226,'à l’intérieur du corps,',10.5)+T(83,240,'sauf la vulve (5)',10.5)+T(257,226,'conduits à l’intérieur ;',10.5)+T(257,240,'le reste est à l’extérieur',10.5),'Schéma simplifié des organes reproducteurs de la femme et de l’homme, avec des numéros');
  const sperm=(x,y,k=1)=>G(x,y,k,L('M-5 0q-6 -5 -11 0t-11 0','#4A5A78',1.6)+E(0,0,6,4,'#6C7FA3',S));
  const lien=svg(262,r(0,0,340,112,'#FDF6EC')+r(0,118,340,144,'#FBEFEF')+T(8,18,'Après la puberté',12,ROUGE,'start')+sperm(52,58,1.2)+T(46,88,'spermatozoïde',11)+T(46,102,'(testicules)',10.5)+T(98,64,'+',20)+O(142,58,18,'#F8D5A8',S)+O(142,58,6,'#E0894A')+T(142,88,'ovule',11)+T(142,102,'(ovaires)',10.5)+fleche(172,58,224,58)+T(198,48,'fécondation',10.5,ROUGE)+O(272,58,19,'#F8D5A8','stroke="#B3261E" stroke-width="2.5"')+O(272,58,7,ROUGE)+T(272,92,'œuf fécondé',11)
    +fleche(272,100,258,138,ROUGE,-4)+p('M168 140Q216 122 254 140Q276 170 254 212Q240 232 224 236V252H202V236Q184 230 170 210Q148 172 168 140Z','#F2B8B0',S)+p('M176 150Q214 134 246 150Q262 174 244 204Q228 222 212 224Q194 220 180 204Q162 174 176 150Z','#DCEEF6','stroke="#C96A6A" stroke-width="1.5"')
    +G(212,180,1,p('M-18 8Q-26 -14 -8 -22Q12 -26 18 -8Q22 10 8 18Q-8 24 -18 8Z','#E8BE98',S)+O(-8,20,13,'#E8BE98',S)+L('M8 2Q-6 0 -8 8M14 -6Q2 -12 -8 -6','#4A4036',1.5)+L('M-14 22q3 2 5 0','#4A4036',1.3))+L('M228 172Q244 168 246 154','#C96A6A',3)
    +T(74,168,'le futur bébé',12)+T(74,184,'grandit dans',12)+T(74,200,'l’utérus',12)+T(306,186,'environ',11)+T(306,204,'9 mois',14,ROUGE)+L('M112 180H166',N,1.2),'Un spermatozoïde et un ovule s’unissent : c’est la fécondation. Le futur bébé grandit ensuite dans l’utérus pendant environ 9 mois');

  // ── Nutrition ──
  const digest=svg(318,r(0,0,340,318,'#EEF3F8')+p('M128 62Q128 20 170 20T212 62Q212 86 194 96V108Q246 112 254 146L262 318H78L86 146Q94 112 146 108V96Q128 86 128 62Z','#F6E3D2','stroke="#C9A98E" stroke-width="2"')+O(156,52,2.5,N)+O(184,52,2.5,N)
    +E(170,76,14,6,'#B3261E',S)+L('M170 82V160','#4A4036',11)+L('M170 82V162','#E8A08E',8)
    +p('M166 158Q176 154 182 160Q212 150 214 176Q212 204 176 202Q158 200 156 210L148 204Q152 190 170 190Q184 188 180 176Q174 166 166 166Z','#E2836E',S)
    +L('M128 272V222Q128 216 134 216H208Q214 216 214 222V268Q214 280 196 282T172 300','#4A4036',17,'stroke-linejoin="round"')+L('M128 272V222Q128 216 134 216H208Q214 216 214 222V268Q214 280 196 282T172 300','#C98A5A',14,'stroke-linejoin="round"')
    +L('M152 206Q146 232 150 236H190Q198 244 190 248H152Q144 254 152 260H190Q196 266 186 270H140','#4A4036',9,'stroke-linejoin="round"')+L('M152 206Q146 232 150 236H190Q198 244 190 248H152Q144 254 152 260H190Q196 266 186 270H140','#F4B8A8',6.5,'stroke-linejoin="round"')+O(171,305,4,'#4A4036')
    +num(1,284,62)+L('M274 63L185 75',ROUGE,1.3)+num(2,50,128)+L('M60 128H164',ROUGE,1.3)+num(3,298,176)+L('M288 176H208',ROUGE,1.3)+num(4,40,248)+L('M50 248H152',ROUGE,1.3)+num(5,300,238)+L('M290 238H220',ROUGE,1.3)+num(6,300,300)+L('M290 301L176 305',ROUGE,1.3),'L’appareil digestif vu de face : bouche, œsophage, estomac, intestin grêle, gros intestin, anus');
  const coeur=(x,y,k=1)=>G(x,y,k,p('M0 24Q-28 2 -24 -12Q-18 -26 0 -12Q18 -26 24 -12Q28 2 0 24Z','#D9483B',S));
  const sang=svg(236,r(0,0,340,236,'#FDF3F2')+coeur(170,112,1.25)+T(170,116,'cœur',12,'#fff')
    +p('M52 22Q34 30 32 62Q34 74 54 66ZM66 22Q84 30 86 62Q84 74 64 66Z','#F0A9B4',S)+L('M59 12V28M59 28L50 38M59 28L68 38','#8A929C',3.5)+T(59,90,'poumons',12)
    +L('M34 166H84Q92 172 84 178H38Q30 184 38 190H84','#4A4036',11)+L('M34 166H84Q92 172 84 178H38Q30 184 38 190H84','#F4B8A8',8)+T(59,216,'intestin grêle',12)
    +emoji(284,60,'🧠',38)+T(284,86,'cerveau',12)+emoji(284,196,'💪',38)+T(284,218,'muscles',12)
    +fleche(94,58,140,86,BLEU,0,4)+T(128,60,'oxygène',11.5,BLEU)+fleche(94,172,142,142,VERT,0,4)+T(140,184,'nutriments',11.5,VERT)+fleche(202,96,252,62,ROUGE,0,4)+fleche(202,134,252,172,ROUGE,0,4)+T(284,118,'le sang apporte',10.5,ROUGE)+T(284,132,'oxygène',10.5,ROUGE)+T(284,145,'et nutriments',10.5,ROUGE),'Le sang prend l’oxygène dans les poumons et les nutriments dans l’intestin, puis le cœur le pousse vers le cerveau et les muscles');
  const kcal=svg(154,r(0,0,340,154,'#F6F8F2')+emoji(32,50,'🪑',28)+emoji(32,112,'🏃',28)+r(62,28,52,30,'#8FB8DE',S)+T(88,47,'80',13)+[0,1,2,3,4].map(i=>r(62+i*52,90,52,30,'#F2B06A',S)+T(88+i*52,109,'80',13)).join('')+T(62,20,'1 heure assis : 80 kilocalories',11.5,N,'start')+T(62,82,'1 heure de course : 400 kilocalories',11.5,N,'start')+T(192,142,'5 × 80 = 400 : cinq fois plus',13,ROUGE),'Une heure assis : 80 kilocalories. Une heure de course : 400 kilocalories, cinq fois plus');

  // ── Production des aliments ──
  const o6=(e,a,b,ani)=>[e,a,(ani?'animal':'végétal')+'<br>'+b,ani?'#FBE3DC':'#E4F1D9'];
  const bett=`<svg viewBox="0 0 30 30" style="width:31px;display:inline-block;vertical-align:-4px">${L('M15 11Q9 8 9 1M15 11V0M15 11Q21 8 21 1','#4F8A45',3)}${p('M15 29Q13 24 8 20Q4 11 15 10T22 20Q17 24 15 29Z','#F1E6D0',S)}</svg>`;
  const origines=cases([o6('🌾','blé','→ farine'),o6('🌻','tournesol','→ huile'),o6(bett,'betterave','→ sucre'),o6('🍎','pomme','→ compote'),o6('🥛','lait','→ fromage',1),['🧂','sel','il ne vient pas d’un être vivant','#EDEFF3']]);
  const saladier=(x,y,h,bul)=>p(`M${x-32} ${y-30}Q${x-32} ${y-30-h} ${x} ${y-30-h}T${x+32} ${y-30}Z`,'#F3DFB4',S)+(bul?[[-14,-36],[-2,-44],[12,-38],[4,-52],[-10,-50],[18,-46]].map(([a,b])=>O(x+a,y+b,3,'#FFF8E4','stroke="#B98A56"')).join(''):'')+p(`M${x-38} ${y-30}H${x+38}Q${x+32} ${y} ${x+12} ${y}H${x-12}Q${x-32} ${y} ${x-38} ${y-30}Z`,'#8FB8DE',S);
  const pain=svg(296,r(0,0,340,84,'#FFF6DF')+r(0,90,340,100,'#E6F3E4')+r(0,196,340,100,'#FBE9E6')+emoji(40,50,'🌾',34)+T(40,72,'blé',12)+p('M108 54Q128 18 148 54Z','#FBFAF4',S)+T(128,72,'farine',12)+E(216,42,24,14,'#F3DFB4',S)+T(216,72,'pâte',12)+emoji(302,52,'🍞',34)+T(302,72,'pain',12)+fleche(66,40,98,40)+fleche(156,40,188,40)+fleche(246,40,278,40)
    +T(8,108,'Avec levure',12.5,VERT,'start')+T(8,214,'Sans levure',12.5,ROUGE,'start')+saladier(90,176,12)+saladier(262,176,36,1)+saladier(90,282,12)+saladier(262,282,12)+[142,248].map(y=>fleche(140,y,212,y)+T(176,y-10,'1 heure',11)+T(176,y+18,'au tiède',11)).join('')+T(318,124,'',11)+T(40,0,'',11)+L('M310 148V112',VERT,0)+fleche(316,146,316,112,VERT,0,3),'Du blé au pain. Avec de la levure, la pâte gonfle en une heure ; sans levure, elle ne gonfle pas');
  const potY=(x,y)=>r(x-11,y-22,22,22,'#F4FAFD',S+' rx="3"')+r(x-9,y-16,18,14,'#FFFDF2')+r(x-12,y-25,24,5,'#8FB8DE',S);
  const yaourt=svg(232,[0,1,2,3].map(i=>vig(2+(i%2)*170,2+Math.floor(i/2)*116,166,112,['#FBEBDD','#EEF3FA','#FFF3D2','#E2EFF9'][i])+num(i+1,18+(i%2)*170,18+Math.floor(i/2)*116)).join('')
    +r(50,42,60,32,'#FFFDF2')+L('M48 32V76H112V32','#8A929C',4)+r(113,38,34,7,'#4A4036',S)+flamme(68,98,.75)+flamme(92,98,.75)+T(80,108,'chauffer, laisser tiédir',10.5)
    +r(228,48,50,42,'#FFFDF2')+L('M226 34V92H280V34','#4A5A6A',2.4)+G(276,34,.9,potY(0,12),-50)+[[254,44],[250,54],[258,62],[246,68],[264,74],[240,80]].map(([x,y])=>G(x,y,1,r(-4,-1.8,8,3.6,'#6FAE6A','rx="1.8"'),30)).join('')+T(256,108,'ajouter les ferments',10.5)
    +r(34,150,102,46,'#F7C37A',S+' rx="8"')+potY(60,192)+potY(85,192)+potY(110,192)+G(146,136,1,'')+chronoP(146,142)+T(85,210,'au chaud,',10.5)+T(85,223,'plusieurs heures',10.5)
    +r(224,126,62,82,'#F4F8FB',S+' rx="5"')+L('M224 168H286','#8A929C',2)+potY(242,166)+potY(268,166)+potY(242,204)+potY(268,204)+emoji(310,166,'❄️',24)+T(256,223,'au réfrigérateur',10.5),'Quatre étapes du yaourt : chauffer le lait, ajouter les ferments, garder au chaud, mettre au réfrigérateur');
  function chronoP(x,y){return O(x,y,12,'#fff',S)+L(`M${x} ${y-7}V${y}H${x+6}`,ROUGE,2);}

  // ── Ombres ──
  const tang=(sx,sy,cx,cy,q,ec)=>{const a=Math.atan2(cy-sy,cx-sx),b=Math.asin(q/Math.hypot(cx-sx,cy-sy));return [a-b,a+b].map(t=>+(sy+(ec-sx)*Math.tan(t)).toFixed(1));};
  const ombre=(()=>{const [y1,y2]=tang(40,96,150,96,28,284);return svg(208,r(0,0,340,208,'#F2F0F7')+p(`M150 68L284 ${y1}V${y2}L150 124Z`,'#CFCADB')+L(`M40 96L284 ${y1}M40 96L284 ${y2}`,J,2)+O(150,96,28,'#F0746A')+p('M150 68A28 28 0 0 1 150 124Z','#8C2F2A')+O(150,96,28,'none',S)+r(284,16,9,160,'#fff',S)+r(284,y1,9,y2-y1,'#3C3A45')+emoji(34,106,'💡',30)
    +num(1,34,62)+num(2,112,50)+L('M118 58L130 76',ROUGE,1.3)+num(3,186,50)+L('M180 58L168 78',ROUGE,1.3)+num(4,318,96)+L('M308 96H294',ROUGE,1.3)+num(5,318,28)+L('M308 28H294',ROUGE,1.3)+T(140,196,'L’ombre portée est du côté opposé à la source.',11.5),'Une lampe éclaire une balle depuis la gauche ; l’ombre portée est sur l’écran à droite');})();
  const rang=(y0,la,ob,ti,f,c)=>{const ec=300,h=9,y=y0+50,d=h*(ec-la)/(ob-la);return r(0,y0,340,92,f)+p(`M${ob} ${y-h}L${ec} ${y-d}V${y+d}L${ob} ${y+h}Z`,'#CFCADB')+L(`M${la} ${y}L${ec} ${y-d}M${la} ${y}L${ec} ${y+d}`,J,1.8)+r(ob-4,y-h,8,2*h,'#7A5230',S)+r(ec,y-36,8,72,'#fff',S)+r(ec,y-d,8,2*d,'#3C3A45')+emoji(la-8,y+8,'💡',22)+T(8,y0+16,ti,11.5,c,'start');};
  const tailles=svg(290,rang(0,40,160,'Au départ','#F2F0F7',N)+rang(98,100,160,'La lampe se rapproche : ombre plus grande','#FBF3E2',ROUGE)+rang(196,40,240,'L’objet va vers l’écran : ombre plus petite','#E8F1F9',BLEU)+fleche(40,172,82,172,ROUGE,0,2.5)+fleche(170,272,230,272,BLEU,0,2.5),'L’ombre grandit si la lampe se rapproche de l’objet, elle rapetisse si l’objet se rapproche de l’écran');
  const baton=svg(250,r(0,0,340,112,'#CFE8F8')+r(0,112,340,138,'#E3DCCB')+L('M36 90Q170 -50 304 90',J,2,'stroke-dasharray="5 5"')+soleil(36,88,11)+soleil(170,24,11)+soleil(304,88,11)
    +L('M170 160L312 178','#5A5568',6)+L('M170 160L170 192','#5A5568',6)+L('M170 160L28 178','#5A5568',6)+L('M170 161V92','#8B5E3C',6,'stroke-linecap="round"')
    +T(24,124,'EST',11,BLEU)+T(312,124,'OUEST',11,BLEU)+T(200,124,'SUD',11,BLEU)+T(170,242,'NORD',11,BLEU)+T(74,92,'matin')+T(170,54,'milieu de la journée')+T(268,92,'soir')+T(262,196,'ombre du matin')+T(78,196,'ombre du soir')+T(170,208,'la plus courte'),'Le matin, l’ombre va vers l’ouest. Au milieu de la journée, elle est courte et va vers le nord. Le soir, elle va vers l’est');

  // ── Système solaire ──
  const PL=[['Mercure',50,4,'#B5AFA6'],['Vénus',76,7,'#E8C27A'],['Terre',104,7.5,'#3E8FC4'],['Mars',131,5,'#D0603A'],['Jupiter',170,24,'#DDB48A'],['Saturne',229,18,'#EBD08E'],['Uranus',280,11,'#9ADBE0'],['Neptune',311,11,'#4A6FD0']];
  const planetes=svg(206,r(0,0,340,206,'#1E2340')+O(-36,100,62,'#F7CB45','stroke="#E0A21B" stroke-width="3"')+PL.map(([n,x,q,c],i)=>{const h=i%2===0;return (n==='Saturne'?E(x,100,30,7,'none','stroke="#CDB98A" stroke-width="4" transform="rotate(-14 229 100)"'):'')+O(x,100,q,c,'stroke="#fff" stroke-width=".8"')+(n==='Jupiter'?L('M148 92H192M147 102H193M150 111H190','#A8714A',2.5):'')+(n==='Terre'?p('M100 96q5 -3 7 1q-2 5 -6 3Z','#6FB267'):'')+L(`M${x} ${h?100-q-3:100+q+3}V${h?62:138}`,'#8A90B8',1)+T(x,h?56:150,n,11.5,'#fff')+T(x,h?42:165,i+1,13,'#F7CB45');}).join('')
    +T(14,20,'Soleil',11.5,'#F7CB45','start')+L('M40 176V182H140V176','#C9CDE8',1.8)+L('M148 176V182H332V176','#C9CDE8',1.8)+T(90,198,'4 rocheuses',11.5,'#fff')+T(240,198,'4 géantes',11.5,'#fff'),'Les huit planètes dans l’ordre : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune');
  const mouv=svg(206,r(0,0,166,206,'#1E2340')+r(174,0,166,206,'#242A4A')+T(83,18,'Rotation',13,'#fff')+T(257,18,'Révolution',13,'#fff')+p('M0 50Q26 96 0 142Z','#F7CB45')+[66,84,102,120].map(y=>fleche(22,y,46,y,'#F7CB45',0,2)).join('')
    +terreP(96,96,34)+p('M96 62A34 34 0 0 1 96 130Z','#0E1428','opacity=".78"')+L('M107 48L85 144','#fff',1.5,'stroke-dasharray="3 3"')+fleche(78,46,116,48,'#9CD0F2',-5,2.5)+T(78,100,'jour',12,'#fff')+T(114,100,'nuit',12,'#fff')+T(83,176,'un tour sur elle-même',11,'#fff')+T(83,194,'environ 24 heures',12,'#F7CB45')
    +E(257,94,66,44,'none','stroke="#A9B0D6" stroke-width="1.5" stroke-dasharray="4 4"')+O(257,94,17,'#F7CB45','stroke="#E0A21B" stroke-width="2"')+terreP(317,112,9)+fleche(330,98,318,68,'#9CD0F2',5,2.5)+T(257,98,'Soleil',10)+T(322,136,'Terre',11,'#fff')+T(257,176,'un tour autour du Soleil',11,'#fff')+T(257,194,'environ 365 jours et un quart',10.5,'#F7CB45'),'La Terre tourne sur elle-même en 24 heures environ et autour du Soleil en 365 jours et un quart environ');
  const lune=(x,y,q,k)=>{const C='#F7EBB8',N0='#474C69',fond=O(x,y,q,N0,'stroke="#8A8FB0" stroke-width="1"'),dr=(rx,s)=>`M${x} ${y-q}A${q} ${q} 0 0 1 ${x} ${y+q}A${rx} ${q} 0 0 ${s} ${x} ${y-q}Z`,m=c=>`<g transform="translate(${2*x} 0) scale(-1 1)">${c}</g>`;
    const f={1:'',2:p(dr(q*.66,0),C),3:p(`M${x} ${y-q}A${q} ${q} 0 0 1 ${x} ${y+q}Z`,C),4:p(dr(q*.6,1),C),5:O(x,y,q,C)};return fond+(k<=5?f[k]:m(f[10-k]));};
  const noms=[['Nouvelle','lune'],['Premier','croissant'],['Premier','quartier'],['Gibbeuse','croissante'],['Pleine','lune'],['Gibbeuse','décroissante'],['Dernier','quartier'],['Dernier','croissant']];
  const phases=svg(216,r(0,0,340,216,'#1E2340')+noms.map(([a,b],i)=>{const x=44+(i%4)*84,y=42+Math.floor(i/4)*106;return lune(x,y,24,i+1)+T(x,y+42,a,11,'#fff')+T(x,y+55,b,11,'#fff')+T(x-34,y-18,i+1,12,'#F7CB45');}).join(''),'Les huit phases de la Lune dans l’ordre, éclairées à droite puis à gauche');
  const astuce=svg(150,r(0,0,166,150,'#1E2340')+r(174,0,166,150,'#1E2340')+lune(83,46,28,3)+lune(257,46,28,7)+L('M83 16V108','#F06A5E',5)+L('M257 -6V76','#F06A5E',0)+L('M257 4V76','#F06A5E',5)+T(83,126,'un « p »',12,'#F7CB45')+T(83,142,'premier quartier',12,'#fff')+T(257,126,'un « d »',12,'#F7CB45')+T(257,142,'dernier quartier',12,'#fff'),'Une barre le long du bord plat forme un p pour le premier quartier et un d pour le dernier quartier');

  // ── Météo ──
  const pluie=svg(190,r(0,0,166,190,'#E4F1FA')+r(174,0,166,190,'#EEF5E6')+T(83,18,'1 mm de pluie',12.5,BLEU)+T(257,18,'Un vent du nord',12.5,VERT)
    +p('M20 104L62 76H142L100 104Z',EAU,S)+p('M20 104H100V109H20Z','#6FB3DC',S)+p('M100 104L142 76V81L100 109Z','#5BA3D0',S)+T(60,123,'1 m',11)+T(138,104,'1 m',11)+[[52,48],[78,38],[104,48],[70,62],[98,64],[124,58]].map(([x,y])=>goutte(x,y,'#3E8FC4',.6)).join('')+r(20,136,18,40,'#CDE8F5',S+' rx="3"')+r(24,130,10,7,BLEU,S)+T(44,154,'1 litre d’eau',12,ROUGE,'start')+T(44,170,'sur 1 mètre carré',11,N,'start')
    +L('M257 158V100','#4A4036',4)+T(257,40,'N',13,BLEU)+T(257,178,'S',13,BLEU)+T(202,104,'O',13,BLEU)+T(312,104,'E',13,BLEU)+L('M214 100H300','#4A4036',1.5)+L('M257 128V76',ROUGE,5)+p('M257 54L246 78H268Z',ROUGE,S)+p('M257 118L246 132V142L257 130L268 142V132Z',ROUGE,S)+fleche(226,38,226,84,BLEU,0,3)+fleche(288,38,288,84,BLEU,0,3)+T(206,58,'vent',11,BLEU),'1 millimètre de pluie, c’est 1 litre sur 1 mètre carré. Le vent du nord vient du nord');
  const jx=[72,130,188,246,304],yt=v=>112-v*5,yp=v=>232-v*5,tt=[12,10,9,13,16],pp=[0,6,11,0,1];
  const graphe=svg(262,r(0,0,340,262,'#FCFCFE')+T(8,15,'Température à 10 h (°C)',11.5,ROUGE,'start')+[0,5,10,15].map(v=>L(`M40 ${yt(v)}H330`,'#DDD9E6',1)+T(28,yt(v)+4,v,10)).join('')+L('M40 24V112H330',N,1.8)+L(`M40 ${yt(12)}H330`,BLEU,1.8,'stroke-dasharray="6 4"')+T(200,yt(12)-6,'moyenne : 12',10.5,BLEU)
    +L('M'+tt.map((v,i)=>`${jx[i]} ${yt(v)}`).join('L'),ROUGE,2.5)+tt.map((v,i)=>O(jx[i],yt(v),4.5,ROUGE)+T(jx[i],yt(v)+([1,2].includes(i)?17:-9),v,12)).join('')
    +T(8,140,'Pluie (mm)',11.5,BLEU,'start')+[0,5,10].map(v=>L(`M40 ${yp(v)}H330`,'#DDD9E6',1)+T(28,yp(v)+4,v,10)).join('')+pp.map((v,i)=>(v?r(jx[i]-14,yp(v),28,v*5,'#6FA9D6',S):'')+T(jx[i],yp(v)-5,v,12)).join('')+L('M40 156V232H330',N,1.8)+['lundi','mardi','mercredi','jeudi','vendredi'].map((j,i)=>T(jx[i],250,j,10.5)).join(''),'Courbe des températures : 12, 10, 9, 13 et 16 degrés. Barres de pluie : 0, 6, 11, 0 et 1 millimètres');
  const climats=france(pos=>{const q=(a,b,n,e)=>{const [x,y]=pos(a,b);return num(n,x,y)+emoji(x+22,y+8,e,18);};return q(-.6,47.4,1,'🌧️')+q(4.6,44,2,'☀️')+q(5.4,48.6,3,'❄️')+q(6.3,45.6,4,'🏔️')+q(-.2,43.1,4,'🏔️')+r(4,150,66,66,'#fff',S+' rx="6"')+num(5,20,166)+emoji(48,174,'🌴',20)+T(37,193,'Antilles,',10)+T(37,207,'La Réunion',10);},'Carte de France : climat océanique à l’ouest, méditerranéen au sud-est, continental à l’est, de montagne dans les Alpes et les Pyrénées, tropical outre-mer');

  // ── Terre active ──
  const volcan=svg(246,r(0,0,340,246,'#DCEAF3')+p('M0 170L90 158L142 76H198L250 158L340 170V246H0Z','#A58A6C',S)+p('M90 158L142 76H198L250 158Q170 174 90 158Z','#8A7460')+L('M112 128Q170 150 228 128M100 146Q170 166 240 146','#6E5A48',1.8)+E(170,222,78,20,'#E2572E','stroke="#8C2F1A" stroke-width="2"')+p('M160 206Q166 140 162 78H178Q174 140 180 206Z','#E2572E')+p('M146 76H194Q186 88 170 88T146 76Z','#8C2F1A')
    +p('M166 82Q160 52 170 46Q180 52 176 82Z','#F2A33A')+[[148,62],[192,60],[130,48],[216,52]].map(([x,y])=>O(x,y,4,'#5A4A40')).join('')+p('M194 76Q206 92 212 108Q224 126 238 148L226 152Q210 130 202 112Q194 96 186 80Z','#F2702E','stroke="#8C2F1A" stroke-width="1.2"')
    +nuage(172,32,.95,'#A9A5A8')+nuage(208,28,.7,'#BDB9BC')+fleche(170,196,170,120,'#FBE38A',0,3)
    +num(1,64,222)+L('M74 222H92',ROUGE,1.3)+num(2,118,186)+L('M128 184L162 172',ROUGE,1.3)+num(3,92,88)+L('M102 87L144 80',ROUGE,1.3)+num(4,276,112)+L('M266 113L220 116',ROUGE,1.3)+num(5,272,40)+L('M262 38L222 31',ROUGE,1.3),'Coupe d’un volcan : réservoir de magma, cheminée, cratère, coulée de lave, gaz et cendres');
  const secousse=(x,y)=>p(`M${x} ${y-9}L${x+3} ${y-3}L${x+9} ${y-3}L${x+4} ${y+1}L${x+6} ${y+8}L${x} ${y+4}L${x-6} ${y+8}L${x-4} ${y+1}L${x-9} ${y-3}L${x-3} ${y-3}Z`,'#F7CB45',S)+[18,30].map(q=>L(`M${x-q} ${y-6}Q${x-q-5} ${y} ${x-q} ${y+6}M${x+q} ${y-6}Q${x+q+5} ${y} ${x+q} ${y+6}`,ROUGE,2.5)).join('');
  const alea=svg(208,r(0,0,166,118,'#DCEEF8')+r(174,0,166,118,'#DCEEF8')+r(0,118,166,90,'#F6EFE0')+r(174,118,166,90,'#FBE9E6')+T(83,18,'Désert sans habitants',12)+T(257,18,'Près d’une ville',12)+p('M0 92Q40 66 84 88T166 80V152H0Z','#E3C276',S)+r(174,92,166,60,'#B59A72')+emoji(34,84,'🌵',24)+soleil(134,44,9)
    +G(190,92,1,immeuble(0,0,30,42,'#D8B59A'),-4)+G(226,92,1,immeuble(0,0,30,56,'#C9CFD9'),4)+G(272,92,1,maison(0,-16,24,16),-4)+perso(318,94,'#6A7FB5')+L('M232 92l5 10l-6 8l6 10','#4A4036',2.5)+L('M80 88l5 8l-6 8l6 8','#8B6B3A',2.5)+secousse(83,132)+secousse(257,132)
    +T(83,172,'le même aléa : un séisme',11)+T(257,172,'le même aléa : un séisme',11)+T(83,194,'risque plus faible',13,VERT)+T(257,194,'risque fort',13,ROUGE),'Le même séisme dans un désert, risque plus faible, et près d’une ville, risque fort');
  const gestes=svg(194,[0,1,2].map(i=>r(i*114,0,112,194,['#E8F1F9','#FFF0CC','#E6F3E4'][i])+T(56+i*114,18,['Avant','Pendant','Après'][i],13,[BLEU,ROUGE,VERT][i])).join('')+L('M0 128H112M114 128H226M228 128H340','#8B6B4A',3)
    +r(8,30,6,98,'#C9BFA9',S)+r(20,48,40,80,'#B98A56',S)+L('M20 74H60M20 100H60','#7A5230',2)+r(25,58,5,16,'#D9483B')+r(32,56,5,18,'#5B8FC9')+r(41,84,12,16,'#63A55C')+L('M10 54H26',ROUGE,4)+O(26,54,3,ROUGE)+perso(88,127,'#6A7FB5')
    +r(128,62,84,8,'#8B5E3C',S)+r(132,70,7,58,'#8B5E3C',S)+r(201,70,7,58,'#8B5E3C',S)+E(174,116,17,12,'#E0A24A',S)+O(158,104,9,'#E8BE98',S)+p('M149 103Q150 93 158 94Q166 94 167 101Q158 98 149 103Z','#5A3A22')+L('M178 108Q164 88 152 96','#E0A24A',6,'stroke-linecap="round"')+[[140,50],[172,46],[200,52]].map(([x,y])=>p(`M${x} ${y}l6 -5l5 6l-5 6Z`,'#B9B2A6',S)).join('')+L('M118 36q-4 4 0 8t0 8M222 36q4 4 0 8t0 8',ROUGE,2.5)
    +r(238,54,40,74,'#D5D8DE',S)+L('M258 54V128','#6B7079',1.5)+T(258,48,'ascenseur',10)+croix(258,92,17)+r(290,64,0,0,N)+G(300,126,.95,perso(0,0,'#63A55C'))+fleche(314,100,334,100,VERT,0,3)
    +T(56,148,'fixer les meubles,')+T(56,162,'s’entraîner')+T(170,148,'sous une table,')+T(170,162,'protéger sa tête')+T(170,176,'loin des fenêtres',10.5)+T(284,148,'sortir calmement')+T(284,162,'sans prendre')+T(284,176,'l’ascenseur'),'Avant : fixer les meubles. Pendant : s’abriter sous une table. Après : sortir calmement, sans ascenseur');

  // ── Écosystèmes ──
  const cloporte=(x,y,k=.55,a=0)=>G(x,y,k,L([0,1,2,3,4,5,6].map(i=>`M${-13+i*4.3} -9V9`).join(''),'#4A4650',1.8)+E(0,0,18,7,'#8A8794',S)+L([0,1,2,3,4,5].map(i=>`M${-11+i*4.3} -5V5`).join(''),'#4A4650',1)+L('M17 -2l7 -5M17 2l7 5','#4A4650',1.6),a);
  const thermo=(x,y,h,v,max=30)=>{const k=(h-8)*v/max;return r(x-4,y,8,h,'#fff',S+' rx="4"')+r(x-2,y+h-k,4,k+4,'#D9483B')+O(x,y+h+5,8,'#D9483B',S);};
  const pos14=[[22,150],[46,146],[70,152],[94,147],[118,152],[142,147],[30,164],[56,166],[82,165],[108,166],[134,163],[40,180],[74,181],[112,180]];
  const clop=svg(238,r(0,0,166,238,'#FBEDC8')+r(174,0,166,238,'#D9E8D2')+T(83,18,'Au pied d’un mur',12)+T(257,18,'Sous une haie',12)
    +r(64,30,92,106,'#C98B6B',S)+L('M64 48H156M64 66H156M64 84H156M64 102H156M64 120H156M90 30V48M126 30V48M76 48V66M108 48V66M140 48V66M90 66V84M126 66V84M76 84V102M108 84V102M140 84V102M90 102V120M126 102V120M76 120V136M108 120V136M140 120V136','#9A5A48',1)+soleil(26,48,11)+thermo(46,78,42,27)+T(20,104,'27 °C',12)+r(0,136,166,54,'#D2B98A')+L('M30 150l10 6l-4 10M120 148l-8 8l6 10','#A98A5A',1.5)+cloporte(84,164)
    +[[200,98],[228,80],[262,86],[296,78],[322,98],[214,120],[246,116],[280,118],[310,120]].map(([x,y])=>O(Math.min(x,317),y,23,'#4F8A45','stroke="#3A6A33"')).join('')+thermo(192,30,26,19)+T(222,46,'19 °C',12)+r(174,136,166,54,'#7A5A3C')+pos14.map(([x,y],i)=>cloporte(174+x,y,.55,(i*37)%50-25)).join('')+goutte(324,40,'#3E8FC4',.9)+goutte(308,44,'#3E8FC4',.7)
    +T(83,207,'sol sec')+T(257,207,'sol humide')+T(83,227,'1 cloporte',14,ROUGE)+T(257,227,'14 cloportes',14,VERT),'Au pied du mur, 27 degrés, sol sec, 1 cloporte. Sous la haie, 19 degrés, sol humide, 14 cloportes');
  const gland=(x,y)=>p(`M${x-9} ${y-8}H${x+9}Q${x+9} ${y+8} ${x} ${y+15}Q${x-9} ${y+8} ${x-9} ${y-8}Z`,'#C9954A',S)+p(`M${x-12} ${y-6}Q${x-11} ${y-18} ${x} ${y-18}T${x+12} ${y-6}Z`,'#7A5A30',S)+L(`M${x} ${y-18}v-6`,'#7A5A30',3);
  const feuilleC=(x,y)=>p(`M${x} ${y+16}Q${x-10} ${y+14} ${x-8} ${y+7}Q${x-17} ${y+4} ${x-11} ${y-3}Q${x-15} ${y-11} ${x-6} ${y-11}Q${x-4} ${y-20} ${x} ${y-20}Q${x+4} ${y-20} ${x+6} ${y-11}Q${x+15} ${y-11} ${x+11} ${y-3}Q${x+17} ${y+4} ${x+8} ${y+7}Q${x+10} ${y+14} ${x} ${y+16}Z`,'#63A55C','stroke="#3A6A33" stroke-width="1.5"')+L(`M${x} ${y-14}V${y+22}`,'#3A6A33',1.5);
  const reseau=svg(330,r(0,0,340,252,'#FFF6E3')+r(0,252,340,78,'#DDEFD2')+emoji(118,46,'🦅',36)+T(118,62,'épervier',12)+emoji(290,46,'🦉',36)+T(290,62,'chouette',12)+oiseau(48,120,1.05,'#7FA9C9','#3E6A96','#4A4036','#F2D24A')+T(48,152,'mésange',12)+oiseau(178,154,1.15,'#D9A58A','#3E8FD0','#3C3A45')+T(178,188,'geai',12)+emoji(290,168,'🐁',34)+T(290,188,'mulot',12)+emoji(48,224,'🐛',30)+T(48,240,'chenille',12)
    +feuilleC(48,284)+T(48,321,'feuille de chêne',11.5)+gland(234,290)+T(234,321,'gland',12)+T(140,300,'producteurs',11,VERT)
    +fleche(48,262,48,246)+fleche(48,198,48,158)+fleche(62,100,96,70)+fleche(224,264,188,196)+fleche(244,264,282,196)+fleche(172,132,134,70)+fleche(290,134,290,70)+T(214,108,'est mangé par',10.5,ROUGE),'Réseau autour d’un chêne : feuille, chenille, mésange, épervier ; gland, mulot, chouette ; gland, geai, épervier');
  const potExp=(i,nom,d,eau,lum,a,b)=>{const x=3+i*113;return r(x,3,108,150,lum?'#FFF8DF':'#5A5F7A','rx="8"')+(lum?soleil(x+22,26,8):nuit(x+22,25))+goutte(x+86,25)+(eau?'':croix(x+86,25))+d(x+54,126)+T(x+54,172,nom,13,BLEU)+T(x+54,188,a)+T(x+54,202,b);};
  const pots=svg(210,potExp(0,'A (témoin)',(x,y)=>plante(x,y,74,'#5FA04E',4,20),1,1,'verte,','elle grandit')+potExp(1,'B',(x,y)=>plante(x,y,68,'#E6E3A0',3,10,'#DAD9A0',1.8),1,0,'pâle','et fragile')
    +potExp(2,'C',(x,y)=>L(`M${x} ${y}V${y-34}Q${x} ${y-54} ${x+14} ${y-46}T${x+20} ${y-26}`,'#9A8A3A',3)+p(`M${x} ${y-26}q-10 2 -13 18q12 -2 13 -18ZM${x+16} ${y-44}q12 4 11 20q-12 -5 -11 -20ZM${x+2} ${y-44}q-12 0 -17 16q14 0 17 -16Z`,'#B59A45','stroke="#6B5A20"')+pot(x,y),0,1,'fanée',''),'Pot A avec lumière et eau : plante verte. Pot B sans lumière : pâle. Pot C sans eau : fanée');

  // ── Actions humaines ──
  const solv=svg(206,r(0,0,166,206,'#DCE6EE')+r(174,0,166,206,'#DCEEF8')+T(83,18,'Sol goudronné',12.5,ROUGE)+T(257,18,'Sol perméable',12.5,VERT)+nuage(83,44,1)+nuage(257,44,1)+[46,70,94,118].map(x=>goutte(x,68,'#3E8FC4',.6)+goutte(x+174,68,'#3E8FC4',.6)+goutte(x+8,82,'#3E8FC4',.6)+goutte(x+182,82,'#3E8FC4',.6)).join('')
    +r(0,112,166,58,'#A67C50')+r(0,112,166,13,'#4A4A52')+p('M0 106H166V112H0Z','#7CC0E6')+fleche(40,100,8,100,BLEU,0,3)+fleche(126,100,158,100,BLEU,0,3)+r(174,112,166,58,'#A67C50')+r(174,108,166,7,'#7DB55E')+[200,300].map(x=>planteH(x,110,22,2,9)+fleurH(x,86)).join('')+[[222,122],[250,122],[278,122],[310,122]].map(([x,y])=>fleche(x,y,x,y+34,'#BFE3F7',0,3)).join('')+emoji(196,160,'🪱',16)
    +T(83,186,'l’eau ruisselle',12)+T(83,200,'elle ne s’infiltre plus',10.5)+T(257,186,'l’eau s’infiltre',12)+T(257,200,'les plantes poussent',10.5),'Sur le goudron, l’eau ruisselle. Dans un sol perméable, elle s’infiltre');
  const passe=svg(200,r(0,0,340,200,'#E3F1F9')+r(0,40,128,144,'#6FB3DC')+r(286,148,54,36,'#6FB3DC')+p('M122 24H150V184H122Z','#B8B4AC',S)
    +[0,1,2,3].map(i=>{const x=150+i*34,y=58+i*22;return r(x,y,34,30,'#8EC9EA')+r(x,y+30,34,154-y,'#C9C4BA')+L(`M${x} ${y+30}H${x+34}`,'#4A4036',1.5)+r(x+30,y+2,5,i===3?182-y:52,'#8B8376',S);}).join('')+r(122,46,28,20,'#8EC9EA')+L('M122 46H150M122 66H150','#4A4036',1.5)+r(0,184,340,16,'#B59A72')
    +[0,1,2,3,4].map(i=>{const x=i?167+i*34-(i===4?0:0):142,y=58+i*22;return i?fleche(x,y-6,x-34,y-28,ROUGE,8,2.5):'';}).join('')+emoji(318,174,'🐟',22)+emoji(64,96,'🐟',22)+T(136,17,'barrage',12)+T(258,40,'passe à poissons',12.5,ROUGE)+T(60,130,'rivière, en haut',11)+T(312,196,'en bas',11),'Une passe à poissons : des bassins en escalier permettent au poisson de remonter de l’autre côté du barrage');
  const compte=svg(212,r(4,24,158,142,'#CFE6B4',S)+r(178,24,158,142,'#9CC878',S)+L(Array.from({length:30},(_,i)=>`M${10+(i%10)*16} ${60+Math.floor(i/10)*46}v-6`).join(''),'#6FA04E',2)+L(Array.from({length:36},(_,i)=>`M${184+(i%12)*13} ${66+Math.floor(i/12)*46}q-3 -14 2 -28`).join(''),'#5A8F3E',2)
    +T(83,16,'Pelouse rase, 1 m²',12)+T(257,16,'Herbes hautes, 1 m²',12)+[['🌱',44,70],['🐜',122,74],['🍀',48,138],['🌼',120,136]].map(([e,x,y])=>emoji(x,y,e,24)).join('')+[['🌾',200,58],['🌼',238,58],['🦋',276,58],['🌸',314,58],['🐝',200,102],['🐞',238,102],['🐌',276,102],['🍀',314,102],['🐜',212,146],['🐛',257,146],['🦗',302,146]].map(([e,x,y])=>emoji(x,y,e,22)).join('')+T(83,184,'4 espèces',14,ROUGE)+T(257,184,'11 espèces',14,VERT)+T(170,206,'11 - 4 = 7 espèces de plus',13),'4 espèces dans la pelouse rase et 11 espèces dans les herbes hautes');

  const F=(id,titre,avant,dessin,legende,note)=>({id:'sciences-cm2-'+id,titre,avant,svg:dessin,...(legende?{legende}:{}),...(note?{note}:{})});
  return {
    'demarche-scientifique':[
      F('evaporation','Assiette ou verre : 50 mL au départ','Chercher comme un scientifique',evapo,null,'Seul le récipient change. La quantité d’eau, le lieu et la durée sont les mêmes.'),
      F('formes','Cinq façons de montrer ses résultats','Montrer ses résultats',formes,null,'Le tableau et le graphique sont des exemples inventés.'),
      F('copernic','Un savoir qui a changé','Savoir, croyance ou opinion ?',copernic,null,'Galilée a ensuite observé le ciel avec une lunette et apporté des arguments. Dessin sans échelle.')],
    materiaux:[
      F('fabriques','De la matière de départ au matériau','Naturel ou fabriqué ?',fabriques),
      F('tests','Six tests pour six propriétés','Les propriétés',tests,null,'Coche : oui. Croix : non. La lampe brille seulement si le courant passe.'),
      F('casserole','Le bon matériau au bon endroit','Choisir un matériau',casserole,['Le fond en métal conduit la chaleur','Le manche en bois ou en plastique évite de se brûler','Le cuivre laisse passer le courant','Le plastique entoure le cuivre : il ne laisse pas passer le courant'])],
    'etats-eau':[
      F('etats','Solide, liquide ou gaz ?','Trois états',etats,null,'Les points violets représentent le gaz : la même quantité de gaz remplit la petite boîte ou la grande. En vrai, l’air et la vapeur d’eau sont invisibles.'),
      F('changements','Chauffer ou refroidir','Les changements d\'état',change,null,'L’eau pure fond et gèle à 0 °C. Elle bout à 100 °C au niveau de la mer.'),
      F('cycle','Le cycle de l’eau','L\'eau dans la nature',cycleEau,['L’eau des mers et des sols s’évapore','La vapeur se refroidit : des nuages se forment','L’eau tombe en pluie ou en neige','Elle ruisselle','Ou elle s’infiltre dans le sol','Elle retourne à la mer'],'La vapeur d’eau est invisible : les traits ondulés servent seulement à la représenter.')],
    'masse-volume':[
      F('billes','Même taille, masses différentes','Deux grandeurs différentes',billes),
      F('eprouvette','Lire une éprouvette graduée','Mesurer le volume d\'un liquide',lecture,null,'On lit au bas du petit creux formé par l’eau.'),
      F('caillou','Le volume d’un caillou','Mesurer le volume d\'un solide',deplace,null,'25 mL, c’est aussi 25 cm<sup>3</sup>. Ici, une petite graduation vaut 5 mL.')],
    melanges:[
      F('dissoudre','Dissoudre ou fondre ?','Dissoudre n\'est pas fondre',fondre),
      F('masse','Le sel n’a pas disparu','La masse se conserve',conserve,null,'La balance indique seulement la masse du contenu : on a fait la tare avec le récipient vide.'),
      F('separer','Eau, sel, sable et graviers','Résoudre un problème de séparation',separer,['Le tamis retient les graviers','On laisse décanter, puis le filtre retient le sable','L’eau s’évapore : il reste le sel'])],
    mouvement:[
      F('train','Immobile ou en mouvement ?','Par rapport à quoi ?',trainV,['Le voyageur ne change pas de place par rapport à son siège','La personne sur le quai voit le voyageur passer'],'Les deux réponses sont justes : tout dépend du point de vue.'),
      F('trajectoires','Trois trajectoires','La trajectoire',traj,null,'Les points rouges et les ballons montrent les positions successives.'),
      F('duree','Calculer la durée du trajet','Mesurer une durée',dureeT)],
    energie:[
      F('toboggan','L’énergie change de forme','Passer d\'une forme',tobog,['En haut : énergie de pesanteur (P)','Pendant la descente : une partie est devenue de l’énergie cinétique (C)','En bas : énergie cinétique, et un peu de chaleur à cause du frottement'],'Barres simplifiées : la quantité totale d’énergie reste la même.'),
      F('barrage','Dans une centrale hydroélectrique','La centrale hydroélectrique',barrage,['L’eau est retenue en hauteur : énergie de pesanteur','Elle descend dans un tuyau : énergie cinétique','Elle fait tourner la turbine','La turbine entraîne l’alternateur','L’énergie électrique part par les câbles']),
      F('eolienne','L’éolienne et le ventilateur','L\'éolienne',contraire,null,'Ces deux machines font le contraire l’une de l’autre.')],
    circuits:[
      F('lampe','Les deux bornes d’une lampe','Le matériel',culot,['Le verre','Le filament, qui brille','Le culot, sur le côté','Le plot, en dessous']),
      F('boucle','Boucle fermée, boucle ouverte','La règle du circuit fermé',fermeOuvert,null,'Flèches rouges : le courant va de la borne + à la borne - de la pile, à l’extérieur de la pile.'),
      F('deux-lampes','Et avec deux lampes ?','Avec deux lampes',deuxL,null,'La pile est la même dans les trois montages. Lampe grise : éteinte.')],
    'objets-techniques':[
      F('freiner','Du besoin à la solution','Du besoin à la solution',freiner,null,'Une même fonction peut avoir plusieurs solutions.'),
      F('velo','Chaque partie a son matériau','Les matériaux et leurs propriétés',velo,['Cadre en aluminium ou en acier : solide','Pneu en caoutchouc : souple, il adhère au sol','Poignée en plastique ou en caoutchouc : ne glisse pas','Chaîne en acier : très résistante']),
      F('lampe-bureau','Croquis et schéma','Croquis et schéma d\'une lampe',bureau,null,'Le croquis montre l’objet. Le schéma explique comment il fonctionne.')],
    'evolution-objets':[
      F('eclairage','Un même besoin : s’éclairer','Des besoins qui restent',eclairage,null,'La lampe LED consomme beaucoup moins d’électricité que l’ampoule à filament.'),
      F('lieux','Aller à l’école, en ville et à la campagne','Un même besoin en ville',lieux),
      F('detournement','Une deuxième vie','Détourner un objet',detourne,null,'Il faut vérifier que le nouvel usage est sans danger.')],
    conception:[
      F('arroser','Arroser une plante pendant 5 jours','Un exemple complet',arroser,null,'Une case représente un jour. Le trait rouge marque les 5 jours d’absence. On choisit l’idée B.'),
      F('cycle-objet','La vie d’un objet','Le cycle de vie d\'un objet',vieObjet,['Extraction des matières premières','Fabrication','Transport','Utilisation','Fin de vie : réemploi, recyclage ou déchet'])],
    'signaux-programmation':[
      F('rue','La lampe qui s’allume toute seule','L\'objet programmable',rue,['Le capteur détecte la nuit et le passant','Le boîtier traite l’information et envoie un ordre','La lampe s’allume']),
      F('carre','Une boucle pour tracer un carré','Algorithme et programme',carre,null,'Le robot répète 4 fois les mêmes instructions : une fois pour chaque côté.'),
      F('trajets','Deux trajets à comparer','Comparer deux programmes',trajets,null,'Avancer d’une case : 2 s. Tourner : 1 s. Les deux robots évitent l’obstacle.')],
    'organisation-classification':[
      F('zoom','Organisme, appareil, organe','De l\'organisme à l\'organe',zoom,null,'Dessins simplifiés.'),
      F('boites','Des boîtes emboîtées','Construire des groupes emboîtés',boites,null,'Le chat et la chauve-souris sont dans les mêmes boîtes : ils sont les plus proches parents.'),
      F('arthropodes','Compter les pattes','Un autre groupe : les arthropodes',arthro,null,'Les deux ont un squelette externe et des pattes articulées : ce sont des arthropodes.')],
    'fossiles-temps':[
      F('fossile','Comment se forme un fossile ?','Qu\'est-ce qu\'un fossile ?',fossile,['Une ammonite, un animal marin, meurt et tombe au fond','Elle est vite recouverte par de la boue','Les parties molles ont disparu. La coquille est conservée et la boue devient lentement de la roche','Très longtemps après, on trouve le fossile dans la roche'],'La mer a disparu : les milieux changent au cours du temps.'),
      F('frise','Une frise à l’échelle','Construire une frise à l\'échelle',frise,null,'Les oiseaux sont les seuls dinosaures à ne pas avoir disparu il y a 66 millions d’années.')],
    'cycles-vie':[
      F('haricot','Le cycle de vie du haricot','Une plante à fleurs : le haricot',haricot,['La graine contient l’embryon et des réserves','Elle germe : la racine sort en premier','La jeune plante a sa tige et ses premières feuilles','La plante verte grandit à la lumière','La fleur sert à la reproduction','Le fruit contient de nouvelles graines'],'Dessins sans échelle.'),
      F('developpement','Développement direct ou indirect','Les animaux',dev,null,'La transformation de la larve en adulte s’appelle la métamorphose. Dessins sans échelle.')],
    puberte:[
      F('etapes','Les étapes de la vie','Les étapes de la vie',ages,null,'Chacun a son rythme : la puberté dure plusieurs années.'),
      F('organes','Les organes reproducteurs','Les organes reproducteurs',organes,['Les ovaires (il y en a deux)','Les trompes (il y en a deux)','L’utérus','Le vagin','La vulve','Les testicules (il y en a deux)','Les conduits qui transportent les spermatozoïdes','Le pénis'],'Schémas simplifiés, vus de face.'),
      F('fecondation','De la fécondation au futur bébé','Le lien entre puberté et reproduction',lien,null,'Dessins sans échelle : en vrai, un ovule et un spermatozoïde sont minuscules.')],
    nutrition:[
      F('kilocalories','Plus d’activité, plus d’énergie','Des besoins qui changent',kcal,null,'Nombres simplifiés, pour un même enfant.'),
      F('digestion','Le trajet des aliments','Le trajet des aliments',digest,['Bouche','Œsophage','Estomac','Intestin grêle : les nutriments passent dans le sang','Gros intestin','Anus'],'Dessin simplifié. En vrai, l’intestin grêle est beaucoup plus long et très replié.'),
      F('sang','Le sang, un transporteur','Le sang approvisionne les organes',sang,null,'Schéma très simplifié. Le sang emporte aussi des déchets.')],
    'production-aliments':[
      F('origines','Végétale ou animale ?','D\'où viennent nos aliments ?',origines),
      F('pain','La levure fait gonfler la pâte','Le pain et les levures',pain,null,'Les levures produisent un gaz. Ses bulles font gonfler la pâte.'),
      F('yaourt','Du lait au yaourt','Le yaourt et les ferments lactiques',yaourt,['Chauffer le lait, puis le laisser tiédir','Ajouter des ferments lactiques, par exemple avec un yaourt nature','Garder au chaud plusieurs heures, sans bouger','Mettre au réfrigérateur'],'Les petits bâtonnets verts représentent les bactéries. En vrai, elles sont invisibles à l’œil nu.')],
    ombres:[
      F('ombre','Ombre propre et ombre portée','Comment se forme une ombre ?',ombre,['La source de lumière','Le côté éclairé de la balle','L’ombre propre, sur la balle','L’ombre portée','L’écran'],'Les deux droites partent de la source et touchent les bords de la balle.'),
      F('taille','Agrandir ou réduire une ombre','La place et la taille de l\'ombre',tailles),
      F('baton','L’ombre d’un bâton au soleil','Les ombres au soleil',baton,null,'Tu regardes vers le sud. L’ombre est toujours à l’opposé du Soleil.')],
    'systeme-solaire':[
      F('planetes','Les huit planètes dans l’ordre','Notre place dans l\'espace',planetes,null,'Les tailles et les distances ne sont pas à l’échelle.'),
      F('mouvements','Deux mouvements de la Terre','Les mouvements de la Terre',mouv,null,'Dessins sans échelle.'),
      F('phases','Les huit phases de la Lune','Les phases dans l\'ordre',phases+'<div style="height:8px"></div>'+astuce,null,'Vue depuis la France métropolitaine. En réalité, la partie sombre se voit peu ou pas du tout. En bas : l’astuce du « p » et du « d ».')],
    'meteo-climat':[
      F('pluie-vent','Comprendre la pluie et le vent','Mesurer le temps qu\'il fait',pluie,null,'La flèche rouge de la girouette montre d’où vient le vent. L’épaisseur de l’eau est agrandie.'),
      F('graphique','Du tableau au graphique','Exploiter un tableau',graphe,null,'Pluie totale : 18 mm. Température moyenne : 60 ÷ 5 = 12 °C.'),
      F('climats','Des climats en France','Quelques climats de France',climats,['Océanique : hivers doux, étés frais, pluie fréquente','Méditerranéen : hivers doux, étés chauds et secs','Plus continental : hivers froids, étés chauds','De montagne : plus froid en altitude, neige fréquente en hiver','Tropical : chaud toute l’année, avec une saison plus humide'])],
    'terre-active':[
      F('volcan','Un volcan coupé','Les volcans',volcan,['Le magma, en profondeur','Il remonte vers la surface','Il sort en haut du volcan','La lave coule','Des gaz et des cendres']),
      F('risque','Même aléa, risques différents','Aléa et risque',alea),
      F('seisme','Les bons gestes face à un séisme','Un exemple de prévention',gestes)],
    ecosystemes:[
      F('cloportes','Où vivent les cloportes ?','Le milieu influence',clop,null,'Chaque petite bête dessinée représente un cloporte trouvé.'),
      F('reseau','Un réseau autour d’un chêne','La chaîne alimentaire',reseau,null,'Chaque flèche veut dire « est mangé par ». L’épervier relie deux chaînes.'),
      F('pots','Trois pots à comparer','De quoi une plante verte',pots,null,'Goutte barrée : pas d’eau. Lune : pas de lumière.')],
    'actions-humaines':[
      F('sol','Goudron ou sol perméable ?','Les actions humaines',solv),
      F('passe','Une passe à poissons','La biodiversité',passe,null,'Les bassins en escalier aident les poissons à franchir le barrage.'),
      F('compter','Compter les espèces','Enquêter près de l\'école',compte,null,'Chaque dessin représente une espèce différente.')]
  };
})();
