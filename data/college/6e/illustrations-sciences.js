// Illustrations des cours de 6e (sciences et technologie) : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['sciences-6e']=(function(){
  const {svg,r,p,num,S,maison,fleche,emoji,cases}=ILLU;
  const N='#2B2B3A',ROUGE='#B3261E',VERT='#2F6B34',BLEU='#2C5F93',BRUN='#7A4300',VIOLET='#553C88',EAU='#A9D6EF',GRIS='#6B6875',J='#E0A21B';
  const T=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const L=(d,c='#4A4036',e=1.5,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" ${o}/>`;
  const O=(x,y,q,f,o='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`;
  const E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const G=(x,y,k,c,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${c}</g>`;
  const soleil=(x,y,q=12)=>L([0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);return `M${(x+c*(q+3)).toFixed(1)} ${(y+s*(q+3)).toFixed(1)}L${(x+c*(q+8)).toFixed(1)} ${(y+s*(q+8)).toFixed(1)}`;}).join(''),J,2.5)+O(x,y,q,'#F7CB45','stroke="#C98E12" stroke-width="1.5"');
  const goutte=(x,y,k=1,c='#3E8FC4')=>p(`M${x} ${y-9*k}Q${x+8*k} ${y+1*k} ${x+5*k} ${y+5*k}Q${x} ${y+9*k} ${x-5*k} ${y+5*k}Q${x-8*k} ${y+1*k} ${x} ${y-9*k}Z`,c,'stroke="#2C5F93" stroke-width="1"');
  const croix=(x,y,k=9)=>L(`M${x-k} ${y-k}L${x+k} ${y+k}M${x+k} ${y-k}L${x-k} ${y+k}`,ROUGE,3.5,'stroke-linecap="round"');
  const verre=(x,y,w,h,niv,eau=EAU,dans='')=>r(x,y+h-niv,w,niv,eau)+dans+L(`M${x} ${y}V${y+h}H${x+w}V${y}`,'#4A5A6A',2.2,'stroke-linejoin="round"');
  const grains=(pts,c,q=2)=>pts.map(([x,y])=>O(x,y,q,c,'stroke="#6B4A2B" stroke-width=".4"')).join('');
  const cristaux=l=>l.map(([x,y])=>r(x-2,y-2,4,4,'#fff','stroke="#7F8FA0" stroke-width=".8"')).join('');
  const elec=(x,y,a)=>r(x-36,y,72,5,'#B8BCC4',S)+r(x-30,y+5,60,23,'#E4E6EA',S)+r(x-25,y+9,50,15,'#CFE3C0','stroke="#5A6B50"')+T(x,y+21,a,12);
  const boite=(x,y,w,h,f,c,o='')=>r(x,y,w,h,f,`stroke="${c}" stroke-width="2" rx="8" ${o}`);
  const cols=(h,f)=>f.map((c,i)=>r(i*114,0,112,h,c)).join('');
  const ampoule=(x,y,on,k=1)=>G(x,y,k,(on?L('M-17 -17l-5 -5M17 -17l5 -5M0 -25v-6M-23 -3h-6M23 -3h6',J,2.5):'')+O(0,-4,15,on?'#FFD94A':'#DDE0E6',S)+L('M-4 9V-3l4 -5l4 5V9','#7A5230',1.3)+r(-6,10,12,10,'#A9B0B8',S));

  // ── États de la matière ──
  const penche=(cx,cy,w,h,deg,yk,dans='')=>{const a=deg*Math.PI/180,R=(x,y)=>[cx+x*Math.cos(a)-y*Math.sin(a),cy+x*Math.sin(a)+y*Math.cos(a)],bl=R(-w/2,h/2),br=R(w/2,h/2),tl=R(-w/2,-h/2),tr=R(w/2,-h/2),f=q=>q.map(v=>v.toFixed(1)).join(' '),at=(A,B)=>{const k=(yk-A[1])/(B[1]-A[1]);return [A[0]+k*(B[0]-A[0]),yk];};
    return (yk?p(`M${f(bl)}L${f(br)}L${f(at(br,tr))}L${f(at(bl,tl))}Z`,EAU)+L(`M${f(at(bl,tl))}L${f(at(br,tr))}`,'#3E8FC4',2):'')+G(cx,cy,1,dans,deg)+L(`M${f(tl)}L${f(bl)}L${f(br)}L${f(tr)}`,'#4A5A6A',2.4,'stroke-linejoin="round"');};
  const etats=svg(238,cols(238,['#E8F3FA','#E2EEF9','#F1ECF8'])+T(56,19,'Solide',13)+T(170,19,'Liquide',13)+T(284,19,'Gaz',13)
    +penche(56,62,46,58,24,0,r(-5,0,28,28,'#DDF1FB','stroke="#6FA9CC" stroke-width="2" rx="3"'))+penche(170,62,46,58,24,58)+r(252,34,64,56,'#CDBBE6','stroke="#4A5A6A" stroke-width="2.4" rx="4"')
    +T(56,112,'garde sa forme')+T(170,112,'surface plane')+T(170,125,'et horizontale')+T(284,112,'occupe tout')+T(284,125,'l’espace')
    +T(170,145,'on chauffe',11,ROUGE)+fleche(56,167,164,167,ROUGE,0,3)+fleche(176,167,284,167,ROUGE,0,3)+T(110,161,'fusion',12,ROUGE)+T(230,161,'vaporisation',12,ROUGE)
    +fleche(164,190,56,190,BLEU,0,3)+fleche(284,190,176,190,BLEU,0,3)+T(110,207,'solidification',12,BLEU)+T(230,207,'liquéfaction',12,BLEU)+T(170,229,'on refroidit',11,BLEU),'Solide, liquide, gaz. En chauffant : fusion puis vaporisation. En refroidissant : liquéfaction puis solidification');
  const palier=svg(240,r(0,0,340,240,'#F6F8FC')+r(54,34,46,166,'#DCEBF7')+r(100,34,120,166,'#FFF0CF')+r(220,34,88,166,'#CDE6F6')
    +[[70,'20'],[100,'10'],[130,'0'],[160,'-10'],[190,'-20']].map(([y,s])=>L(`M50 ${y}H308`,'#B9BFCC',.8)+T(46,y+4,s,11,N,'end')).join('')
    +L('M100 34V200M220 34V200',GRIS,1.2,'stroke-dasharray="4 3"')+fleche(54,200,54,24,N,0,1.8)+fleche(54,200,326,200,N,0,1.8)
    +L('M54 190L100 130',BLEU,3.5)+L('M100 130H220',ROUGE,4.5)+L('M220 130L300 70',BLEU,3.5)+T(62,18,'température (°C)',11,N,'start')+T(304,217,'temps',11)
    +T(77,52,'solide',11.5)+T(160,52,'solide + liquide',11.5)+T(264,52,'liquide',11.5)+T(160,118,'palier à 0 °C',13,ROUGE)+T(160,150,'la glace fond',11)+T(160,232,'la fusion dure tout le temps du palier',11),'Température de la glace que l’on chauffe : elle monte jusqu’à 0 degré, reste à 0 pendant la fusion, puis remonte');
  const conserve=svg(196,r(0,0,340,196,'#F1F5F8')+T(84,20,'glace',13)+T(256,20,'eau liquide',13)+verre(59,38,50,74,65,'#DDF1FB',L('M66 74l10 -14M84 92l14 -18M68 102l8 -10','#8FC3E0',2))+elec(84,114,'100 g')+verre(231,38,50,74,60)+elec(256,114,'100 g')
    +L('M109 47H290',ROUGE,1.5,'stroke-dasharray="4 3"')+L('M281 52H290',ROUGE,1.5)+fleche(128,86,212,86)+T(170,79,'fusion',12,ROUGE)+T(170,136,'=',22,VERT)+T(170,164,'même masse : 100 g',13,VERT)+T(170,184,'mais la glace occupe plus de volume',12,ROUGE),'100 grammes de glace donnent 100 grammes d’eau liquide. La glace occupe un volume un peu plus grand');

  // ── Masse, volume, mélanges ──
  const eprouv=(x,y0,w,max,k,v,pas,lab,dans='')=>{const y=y0-v*k;return p(`M${x} ${y-5}Q${x+2} ${y} ${x+14} ${y}H${x+w-14}Q${x+w-2} ${y} ${x+w} ${y-5}V${y0+4}H${x}Z`,EAU)+dans+L(`M${x} ${y0-max*k-14}V${y0+5}H${x+w}V${y0-max*k-14}`,'#4A5A6A',2.4)+r(x-10,y0+5,w+20,6,'#8FA3B5',S)+Array.from({length:max/pas+1},(_,i)=>L(`M${x+w} ${y0-i*pas*k}h${(i*pas)%lab?-8:-14}`,N,1.2)+((i*pas)%lab?'':T(x+w+5,y0-i*pas*k+4,i*pas,10.5,N,'start'))).join('');};
  const caill=(x,y)=>p(`M${x-18} ${y}Q${x-21} ${y-16} ${x-7} ${y-24}Q${x+12} ${y-28} ${x+17} ${y-11}Q${x+19} ${y} ${x+10} ${y}Z`,'#9AA0A6',S);
  const oeil=(x,y)=>p(`M${x-14} ${y}Q${x} ${y-12} ${x+14} ${y}Q${x} ${y+12} ${x-14} ${y}Z`,'#fff',S)+O(x-4,y,5,'#5A7A9A')+O(x-4,y,2.2,N);
  const volume=svg(226,r(0,0,340,226,'#F1F6FA')+eprouv(24,186,48,100,1.5,50,10,20)+eprouv(150,186,48,100,1.5,70,10,20,caill(174,190))+T(103,26,'mL',11)+T(229,26,'mL',11)+caill(118,92)+fleche(104,122,140,122)+T(118,58,'caillou',11)
    +L('M198 81H286',VERT,1.8,'stroke-dasharray="5 4"')+oeil(304,81)+T(290,53,'œil à hauteur',11,VERT)+T(290,66,'du ménisque',11,VERT)
    +T(48,215,'50 mL',13)+T(174,215,'70 mL',13)+T(285,128,'volume du caillou',11)+T(285,149,'70 - 50',14)+T(285,168,'= 20 mL',14,ROUGE)+T(285,187,'= 20 cm³',14,ROUGE),'L’eau passe de 50 à 70 millilitres quand on plonge le caillou : son volume est de 20 millilitres, soit 20 centimètres cubes');
  const melanges=svg(176,r(0,0,168,176,'#E6F1FA')+r(172,0,168,176,'#FBF0DD')+T(84,20,'Mélanges homogènes',12.5,BLEU)+T(256,20,'Mélanges hétérogènes',12.5,BRUN)
    +verre(22,38,44,70,52)+verre(102,38,44,70,52,'#F0A3AE')+verre(194,38,44,70,52,EAU,p('M194 108V98Q205 92 216 95T238 97V108Z','#D9B56A')+grains([[200,90],[212,84],[224,89],[232,80],[206,76],[203,102],[214,101],[226,103]],'#A97F38',1.6))+verre(274,38,44,70,52,EAU,r(274,56,44,18,'#F2CF4A')+L('M274 74H318','#8A6A10',1.5))
    +T(296,69,'huile',10.5)+T(296,94,'eau',10.5)+T(44,128,'eau + sel')+T(124,128,'eau + sirop')+T(216,128,'eau + sable')+T(296,128,'eau + huile')
    +T(44,146,'sel soluble',11,BLEU)+T(124,146,'miscibles',11,BLEU)+T(213,146,'insoluble',11,BRUN)+T(296,146,'non miscibles',11,BRUN)+T(84,166,'constituants invisibles',11)+T(256,166,'constituants visibles',11),'Mélanges homogènes : eau et sel, eau et sirop. Mélanges hétérogènes : eau et sable, eau et huile au-dessus');
  const separer=svg(214,cols(214,['#F6EFE2','#E8F1F9','#FFF6DC'])+T(56,20,'Décantation',12)+T(170,20,'Filtration',12)+T(284,20,'Évaporation',12)
    +verre(30,60,52,92,78,'#CFE3E6',p('M30 152V132Q43 126 56 130T82 131V152Z','#9A7447')+grains([[40,92],[54,104],[70,96],[48,116],[66,118]],'#7A5230',2))+[[44,80],[68,80]].map(([x,y])=>fleche(x,y+2,x,y+40,BRUN,0,1.8)).join('')
    +T(170,40,'filtre',10.5)+p('M134 50L165 94V112H175V94L206 50Z','#DCE3EA',S)+p('M138 46L170 90L202 46Z','#FFFDF5','stroke="#8B7A52" stroke-width="1.5" stroke-dasharray="3 2"')+p('M155 68L170 89L185 68Q170 60 155 68Z','#9A7447')+goutte(170,119,.5)+verre(146,112,48,40,20)+goutte(170,129,.4)
    +soleil(284,50,10)+[262,284,306].map(x=>L(`M${x} 128q5 -7 0 -14t0 -14t0 -14`,'#6FA0C4',2)).join('')+L('M240 136L248 152H320L328 136','#4A5A6A',2.5,'stroke-linejoin="round"')+cristaux([[258,149],[266,148],[274,149],[282,147],[290,149],[298,148],[306,149]])
    +T(56,174,'les particules')+T(56,188,'lourdes tombent')+T(56,202,'au fond')+T(170,174,'le filtre retient')+T(170,188,'les particules')+T(170,202,'filtrat en bas',11,BLEU)+T(284,174,'l’eau s’évapore')+T(284,188,'le sel reste',11,ROUGE),'Décantation : dépôt au fond. Filtration : le filtre retient les particules. Évaporation : le sel reste');

  // ── Mouvement ──
  const wagon=(x,y)=>r(x,y,132,58,'#5B8BC9',S+' rx="8"')+r(x+12,y+10,108,30,'#EAF5FC',S)+[26,106].map(d=>O(x+d,y+60,8,'#3A3A45','stroke="#A9B0B8" stroke-width="2"')).join('')+L(`M${x+42} ${y+18}V${y+39}H${x+60}`,ROUGE,5)+O(x+54,y+17,5.5,'#E8BE98',S)+L(`M${x+53} ${y+24}V${y+34}H${x+64}`,N,6,'stroke-linejoin="round"');
  const instant=(y,x,s)=>r(0,y,340,104,'#E3F1F9')+r(0,y+74,340,30,'#DCD3BE')+L(`M0 ${y+74}H340`,'#7A6A55',3)+T(332,y+16,s,11.5,BLEU,'end')+L(`M24 ${y+74}V${y+26}`,N,3)+r(10,y+14,28,14,'#fff',S)+T(24,y+25,'quai',10)+wagon(x,y+20-14)+L(`M24 ${y+80}V${y+92}M${x+54} ${y+80}V${y+92}`,ROUGE,1.5)+fleche(60,y+86,26,y+86,ROUGE,0,2)+fleche(50,y+86,x+53,y+86,ROUGE,0,2);
  const observ=svg(264,instant(0,50,'')+instant(108,180,'')+T(262,24,'instant 1',12,BLEU)+T(110,132,'instant 2',12,BLEU)+fleche(200,46,260,46,BLEU,0,3)+T(230,62,'le train roule',11,BLEU)+r(0,212,168,52,'#E4F1D9')+r(172,212,168,52,'#FBE9E6')+T(84,232,'par rapport au siège')+T(84,252,'immobile',13,VERT)+T(256,232,'par rapport au quai')+T(256,252,'en mouvement',13,ROUGE),'À deux instants, le voyageur reste sur son siège mais s’éloigne du panneau du quai');
  const dots=(l,c=ROUGE,q=3.5)=>l.map(([x,y])=>O(x.toFixed(1),y.toFixed(1),q,c)).join('');
  const cer=[0,1,2,3,4,5,6,7].map(i=>[170+30*Math.cos(i*Math.PI/4),82+30*Math.sin(i*Math.PI/4)]),par=[-3,-2,-1,0,1,2,3].map(i=>[284+i*14,48+i*i*8]);
  const traj=svg(182,cols(182,['#EEF5E8','#E8F0F9','#FCF1E4'])+r(36,22,40,116,'#DAD5CA',S)+r(42,106,28,30,'#8FB8E0',S)+L('M56 121V34',ROUGE,1.8,'stroke-dasharray="4 3"')+dots([121,99,77,55,34].map(y=>[56,y]))
    +O(170,82,40,'none','stroke="#3A3A45" stroke-width="6"')+[0,1,2,3].map(i=>{const a=i*Math.PI/4+.39,c=36*Math.cos(a),s=36*Math.sin(a);return L(`M${170-c} ${82-s}L${170+c} ${82+s}`,'#A9B0B8',1);}).join('')+O(170,82,4,N)+O(170,82,30,'none',`stroke="${ROUGE}" stroke-width="1.8" stroke-dasharray="4 3"`)+dots(cer)+fleche(196,34,214,58,BLEU,-3,2)
    +L('M242 120Q284 -24 326 120',ROUGE,1.8,'stroke-dasharray="4 3"')+r(230,130,108,5,'#B7D694')+dots(par,'#E08A2E',5.5)
    +T(56,156,'rectiligne',12.5,BLEU)+T(170,156,'circulaire',12.5,BLEU)+T(284,156,'curviligne',12.5,BLEU)+T(56,172,'un ascenseur')+T(170,172,'valve d’une roue')+T(284,172,'un ballon lancé'),'Trajectoire rectiligne d’un ascenseur, circulaire de la valve d’une roue, curviligne d’un ballon lancé');
  const ligne=(y,ti,ex,g,f,c)=>{let x=44;const X=[x,...g.map(d=>x+=d)];return r(0,y,340,76,f)+T(12,y+18,ti,13,c,'start')+T(328,y+18,ex,11,N,'end')+L(`M30 ${y+48}H310`,'#8F8A99',1.5)+X.map(a=>L(`M${a} ${y+42}V${y+62}`,'#8F8A99',1)+O(a,y+38,5.5,c,'stroke="#fff" stroke-width="1"')).join('')+fleche(312,y+48,334,y+48,N,0,2);};
  const chrono=svg(236,ligne(0,'Uniforme','espaces égaux',[42,42,42,42,42,42],'#E8F0F9',BLEU)+ligne(80,'Accéléré','espaces de plus en plus grands',[12,24,36,48,60,72],'#FBE9E6',ROUGE)+ligne(160,'Ralenti','espaces de plus en plus petits',[72,60,48,36,24,12],'#EEF5E8',VERT),'Trois chronophotographies : points régulièrement espacés, de plus en plus espacés, de plus en plus serrés');

  // ── Énergie, circuits, signaux ──
  const forme=(x,y,a,f,c)=>boite(x,y,94,36,f,c)+T(x+47,y+15,'énergie',10.5)+T(x+47,y+29,a,11.5,c);
  const pales=(x,y,k)=>G(x,y,k,[10,130,250].map(a=>`<g transform="rotate(${a})">${p('M-2 0Q-8 -16 0 -36Q5 -16 2 0Z','#fff',S)}</g>`).join('')+O(0,0,4,GRIS));
  const rang=(y,f,ti,src,dessin,a,b)=>r(0,y,340,88,f)+T(170,y+16,ti,12)+T(51,y+24,src,11,GRIS)+a+b+fleche(102,y+50,132,y+50)+fleche(206,y+50,236,y+50)+dessin;
  const JA=['#FFF3C4','#7A5A00'],BL=['#DCEBF7',BLEU],VE=['#E4F1D9',VERT],RO=['#FBE3DD',ROUGE];
  const chaines=svg(284,rang(0,'#FBF8EE','panneau solaire','source : Soleil',p('M146 70L156 32H200L190 70Z','#35568C',S)+L('M161 70L171 32M176 70L186 32M151 51H195','#BFD0E8',1.2)+L('M168 70V80M158 80H178',N,2),forme(4,32,'lumineuse',...JA),forme(242,32,'électrique',...BL))
    +rang(92,'#F0F5FA','éolienne','source : vent',p('M168 136L166 176H174L172 136Z','#E4E6EA',S)+pales(170,138,.72),forme(4,124,'de mouvement',...VE),forme(242,124,'électrique',...BL))
    +r(0,270,340,14,'#F8F3F9')+rang(184,'#F8F3F9','lampe','source : pile',ampoule(170,236,1,.95),forme(4,216,'électrique',...BL),'')+forme(242,189,'lumineuse',...JA)+forme(242,232,'thermique',...RO),'Le panneau solaire convertit l’énergie lumineuse en énergie électrique, l’éolienne l’énergie de mouvement en électrique, la lampe l’énergie électrique en lumineuse et thermique');
  const circuit=(x,y,k,l1,l2,on)=>boite(x,y,166,138,on?'#FFFBEA':'#F2F2F6',on?J:'#A9A3B8')
    +L(`M${x+30} ${y+50}H${x+22}V${y+96}H${x+62}M${x+104} ${y+96}H${x+144}V${y+50}H${x+112}M${x+104} ${y+50}H${x+64}`,N,2.5)+ampoule(x+108,y+34,on,.85)
    +r(x+60,y+87,30,18,'#35568C',S)+r(x+90,y+87,16,18,'#D9793F',S)+r(x+106,y+92,4,8,'#C9A24A',S)+T(x+74,y+100,'-',14,'#fff')+T(x+98,y+100,'+',13,'#fff')
    +({f:L(`M${x+30} ${y+50}H${x+64}`,VERT,4),o:L(`M${x+30} ${y+50}L${x+58} ${y+30}`,ROUGE,4),c:r(x+30,y+45,34,10,'#C27A3E',S),p:r(x+30,y+45,34,10,'#7CC3A8',S)}[k])+O(x+30,y+50,3.5,'#fff',S)+O(x+64,y+50,3.5,'#fff',S)
    +T(x+83,y+120,l1)+T(x+83,y+133,l2,11,on?VERT:ROUGE);
  const circuits=svg(284,circuit(2,2,'f','interrupteur fermé','lampe allumée',1)+circuit(172,2,'o','interrupteur ouvert','lampe éteinte',0)+circuit(2,144,'c','cuivre : conducteur','lampe allumée',1)+circuit(172,144,'p','plastique : isolant','lampe éteinte',0),'Quatre circuits : la lampe s’allume avec l’interrupteur fermé ou du cuivre, pas avec l’interrupteur ouvert ou du plastique');
  const sig=(y,f,ti,g,m,d,a,b)=>r(0,y,340,66,f)+T(170,y+18,ti,12,BLEU)+g+d+m+T(44,y+60,a)+T(296,y+60,b);
  const onde=y=>[0,1,2].map(i=>L(`M${100+i*38} ${y-9}Q${110+i*38} ${y} ${100+i*38} ${y+9}`,BLEU,2.5)).join('');
  const ordi=(x,y)=>r(x-19,y-16,38,25,'#4A5568',S)+r(x-16,y-13,32,19,'#CFE6F4')+L(`M${x} ${y+9}V${y+14}M${x-10} ${y+15}H${x+10}`,N,3);
  const signaux=svg(232,r(0,0,340,26,'#2C5F93')+T(44,18,'émetteur',12,'#fff')+T(170,18,'information',12,'#fff')+T(296,18,'récepteur',12,'#fff')
    +sig(28,'#FFF8E3','signal lumineux',r(36,32,16,42,'#3A3A45','rx="4"')+O(44,40,5,'#F0473A')+O(44,53,5,'#6B6875')+O(44,66,5,'#6B6875'),fleche(70,58,264,58,J,0,3),oeil(296,56),'feu rouge','œil')+T(170,82,'« Arrête-toi »',11)
    +sig(96,'#EAF2FA','signal sonore',p('M30 128L38 128L56 116V142L38 134H30Z','#B8BCC4',S)+r(34,134,6,10,'#8A929C',S),fleche(70,126,264,126,BLEU,0,2)+onde(126),emoji(296,137,'👂',24),'sirène','oreille')+T(170,150,'« Alerte »',11)
    +sig(164,'#F2EEF8','signal électrique',ordi(44,192),L('M64 201C120 222 220 170 277 201',N,3),ordi(296,192),'ordinateur','ordinateur')+T(170,222,'message dans un câble',11),'Un feu rouge envoie un signal lumineux à l’œil, une sirène un signal sonore à l’oreille, un ordinateur un signal électrique par un câble');

  // ── Classification, cellule ──
  const groupes=svg(304,boite(4,4,332,238,'#DCEAF6',BLEU)+T(170,22,'vertébrés : squelette interne',12,BLEU)+boite(78,32,250,202,'#E4F1D9',VERT)+T(203,50,'animaux à 4 membres',12,VERT)+boite(188,62,132,164,'#FBE6CF','#9A5A10')+T(254,80,'mammifères',12,BRUN)+T(254,94,'poils et mamelles',11,BRUN)+boite(86,140,94,86,'#F0E4F6','#6A4FA0')+T(133,157,'plumes',12,VIOLET)
    +emoji(41,136,'🐟',34)+T(41,156,'truite')+emoji(133,104,'🐸',34)+T(133,124,'grenouille')+emoji(133,197,'🐦',32)+T(133,216,'oiseau')+emoji(254,136,'🐈',34)+T(254,152,'chat')+emoji(254,196,'🦇',34)+T(254,214,'chauve-souris')
    +boite(4,252,332,48,'#FFF3D2','#9A7A10')+emoji(46,287,'🐝',28)+T(76,272,'insectes : 6 pattes articulées',12,'#6B5200','start')+T(76,289,'abeille',11,N,'start'),'Groupes emboîtés : les mammifères sont dans les animaux à 4 membres, eux-mêmes dans les vertébrés. Les insectes forment un autre groupe');
  const trait=(n,x,y,a,b)=>L(`M${x} ${y}L${a} ${b}`,ROUGE,1.5)+O(a,b,2,ROUGE)+num(n,x,y);
  const chloro=(x,y,a=0)=>G(x,y,1,E(0,0,10,5.5,'#4F9A45','stroke="#2F6B34" stroke-width="1.5"'),a);
  const cellules=svg(214,r(0,0,168,214,'#FBF0EE')+r(172,0,168,214,'#EEF5E8')+T(84,20,'Cellule animale',13)+T(256,20,'Cellule végétale',13)
    +p('M36 106Q32 62 78 58Q128 50 136 98Q144 148 98 158Q44 164 36 106Z','#F7CFC6','stroke="#B5523F" stroke-width="3"')+O(88,112,17,'#9A6BB0','stroke="#553C88" stroke-width="2"')
    +r(204,46,104,122,'#F3F7E4','stroke="#5E7D33" stroke-width="7" rx="6"')+r(210,52,92,110,'#DFF0CF','stroke="#B5523F" stroke-width="2.5" rx="6"')+O(270,122,16,'#9A6BB0','stroke="#553C88" stroke-width="2"')+chloro(228,70,20)+chloro(258,66)+chloro(286,80,70)+chloro(226,106,80)+chloro(228,144,-30)+chloro(262,150)
    +trait(1,20,66,41,80)+trait(2,24,178,60,138)+trait(3,136,184,95,120)+trait(1,186,188,210,154)+trait(2,256,196,250,106)+trait(3,326,186,277,128)+trait(4,186,60,204,72)+trait(5,327,40,291,72),'Cellule animale : membrane, cytoplasme, noyau. Cellule végétale : en plus une paroi et des chloroplastes');
  const micro=svg(226,r(0,0,340,226,'#F1F4F9')+L('M104 74Q166 74 160 140Q158 180 128 194','#5A6475',13)+r(52,194,112,14,'#3F4858',S+' rx="5"')+r(80,40,24,70,'#8A95A8',S)+r(78,20,28,22,'#3F4858',S+' rx="3"')+r(75,108,34,8,'#5A6475',S)+r(85,116,14,24,'#C9CFDA',S)+r(50,152,112,7,'#3F4858',S)+r(66,148,52,4,'#CFE8F5',S)+p('M84 182L88 170H98L102 182Z','#FFD94A',S)+r(78,182,30,12,'#8A95A8',S)+O(148,120,8,'#3F4858',S)
    +L('M108 31H178M101 128L178 84M119 150L178 134',ROUGE,1.5)+T(184,35,'oculaire ×10',12.5,BLEU,'start')+T(184,87,'objectif ×40',12.5,BLEU,'start')+T(184,138,'objet à observer',12,N,'start')+T(252,176,'10 × 40 = 400',16,ROUGE)+T(252,196,'grossissement total',11.5),'Microscope : oculaire grossissant 10 fois, objectif grossissant 40 fois, grossissement total 400');

  // ── Nutrition ──
  const feuille=(x,y,d,c)=>p(`M${x} ${y}q${d*.4} ${-Math.abs(d)*.6} ${d} ${-Math.abs(d)*.25}q${-d*.4} ${Math.abs(d)*.6} ${-d} ${Math.abs(d)*.25}Z`,c,'stroke="#3A5A30" stroke-width="1"');
  const besoins=svg(250,r(0,0,340,160,'#E3F1F9')+r(0,160,340,90,'#C9A57A')+soleil(36,34,15)+L('M170 162V62','#4F8A45',6)+[[142,46],[116,52],[90,46],[66,30]].map(([y,d])=>feuille(170,y,d,'#5FA04E')+feuille(170,y-4,-d,'#5FA04E')).join('')
    +L('M170 160V212M170 172Q150 178 140 200M170 180Q192 186 204 208M170 196Q160 204 156 222M170 190Q182 200 184 222','#F3E6CE',3.5)
    +fleche(62,46,128,72,J,0,4)+T(74,24,'lumière',12.5,'#7A5A00','start')+fleche(80,118,118,118,BLEU,0,3.5)+T(44,112,'dioxyde de',11.5,BLEU)+T(44,125,'carbone',11.5,BLEU)+fleche(226,92,276,72,VERT,0,3.5)+T(290,50,'dioxygène',12,VERT)+T(290,64,'rejeté',11,VERT)
    +T(284,120,'matière',12,BRUN)+T(284,134,'organique',12,BRUN)+T(284,148,'fabriquée',11,BRUN)+L('M252 124L214 118',BRUN,1.5,'stroke-dasharray="3 2"')
    +fleche(92,214,138,204,BLEU,0,3.5)+goutte(20,204,.9)+T(58,204,'eau',12.5)+T(50,220,'sels minéraux',11.5)+T(264,206,'racines',12)+L('M240 202L205 204',N,1.3),'La plante reçoit lumière, dioxyde de carbone, eau et sels minéraux. Elle fabrique sa matière organique et rejette du dioxygène');
  const nuit=(x,y)=>O(x,y,13,'#3A3F5C')+p(`M${x+2} ${y-8}a8 8 0 1 0 6 12a7 7 0 0 1 -6 -12Z`,'#E9E4C8');
  const pot=(x,y)=>p(`M${x-16} ${y}H${x+16}L${x+12} ${y+22}H${x-12}Z`,'#C9774A',S)+r(x-18,y-4,36,7,'#C9774A',S);
  const plant=(x,c)=>L(`M${x} 130V74`,'#4F8A45',3.5)+[[120,20],[104,22],[88,18]].map(([y,d])=>feuille(x,y,d,c)+feuille(x,y-3,-d,c)).join('')+feuille(x,76,13,c)+pot(x,134);
  const fane=x=>L(`M${x} 130Q${x-2} 96 ${x+10} 92Q${x+20} 92 ${x+22} 108`,'#8A7340',3)+G(x+22,106,1,feuille(0,0,18,'#A98A4A'),75)+G(x+8,94,1,feuille(0,0,18,'#A98A4A'),95)+G(x-1,112,1,feuille(0,0,18,'#A98A4A'),110)+pot(x,134);
  const exper=svg(206,cols(206,['#EEF7E8','#E4E3EC','#FBF3E0'])+[56,170,284].map(x=>goutte(x-20,36,1.2)).join('')+soleil(78,34,10)+nuit(192,34)+soleil(306,34,10)+croix(264,35,11)
    +plant(56,'#5FA04E')+plant(170,'#E3D27A')+fane(284)+T(56,176,'eau et lumière')+T(170,176,'sans lumière')+T(284,176,'sans eau')+T(56,194,'elle grandit',12,VERT)+T(170,194,'elle jaunit',12,ROUGE)+T(284,194,'elle se fane',12,ROUGE),'Trois plantes : avec eau et lumière elle grandit, sans lumière elle jaunit, sans eau elle se fane');
  const heron=(x,y)=>G(x,y,1,L('M-4 6V26M3 6V26','#8A7A4A',2)+p('M-20 8Q-10 -12 8 -6Q12 2 2 8Q-8 11 -20 8Z','#9AA9BC',S)+L('M6 -2Q16 -8 9 -16Q4 -22 10 -27','#DDE3EA',5)+O(11,-28,4.5,'#DDE3EA',S)+p('M15 -30L31 -26L15 -25Z','#E0A21B',S)+O(12,-29,1.2,N)+L('M9 -32L-2 -30',N,2));
  const herbe=(x,y)=>[-16,-9,-3,3,9,16].map((d,i)=>p(`M${x+d*.7-3} ${y}Q${x+d*.8} ${y-18} ${x+d*1.2} ${y-26-(i%2)*8}Q${x+d+3} ${y-14} ${x+d*.7+3} ${y}Z`,i%2?'#5FA04E':'#7DB95F','stroke="#3A5A30" stroke-width="1"')).join('');
  const chaine=svg(242,r(0,0,340,242,'#F4F8EE')+[83,169,255].map(x=>T(x,16,'est mangé par',10.5,ROUGE)+fleche(x-15,56,x+17,56,ROUGE,0,3.5)).join('')+herbe(36,76)+emoji(126,70,'🦗',32)+emoji(212,70,'🐸',32)+heron(302,50)
    +T(36,94,'herbe')+T(126,94,'criquet')+T(212,94,'grenouille')+T(302,94,'héron')+T(36,109,'producteur',11,VERT)+T(212,109,'consommateurs',11,BRUN)+L('M100 116H326','#8A5A10',2)+fleche(220,116,220,152,'#8A5A10',0,3)+T(226,138,'restes, cadavres',11,BRUN,'start')
    +boite(134,156,196,70,'#F1E2CC','#8A5A10')+T(232,174,'décomposeurs',12.5,BRUN)+emoji(168,206,'🍄',22)+L('M208 204q8 -10 16 0t16 0t14 -4','#C97C6A',5,'stroke-linecap="round"')+T(167,220,'champignons',10)+T(236,220,'vers de terre',10)+T(298,220,'bactéries',10)+[[286,196,20],[300,202,-30],[310,192,60]].map(([x,y,a])=>G(x,y,1,r(-6,-2.5,12,5,'#6A8F5A','rx="2.5" stroke="#3A5A30"'),a)).join('')
    +boite(4,166,92,50,'#DCEBF7',BLEU)+T(50,187,'matière',12,BLEU)+T(50,203,'minérale',12,BLEU)+fleche(132,191,99,191,'#8A5A10',0,3)+fleche(36,163,36,116,BLEU,0,3)+T(44,138,'réutilisée',11,BLEU,'start')+T(44,151,'par l’herbe',11,BLEU,'start'),'Herbe, criquet, grenouille, héron. Les décomposeurs transforment les restes en matière minérale réutilisée par l’herbe');

  // ── Alimentation ──
  const bact=(x,y,a,c='#4F8A45')=>G(x,y,1,r(-7,-3,14,6,c,'rx="3" stroke="#2F4F2A" stroke-width="1"'),a);
  const ferment=svg(262,r(0,0,340,129,'#FFF5DF')+r(0,133,340,129,'#E8F1FA')+T(170,18,'La pâte à pain',13,BRUN)+T(170,151,'Le yaourt',13,BLEU)
    +p('M30 88Q34 66 66 66T102 88Z','#EBCF9A',S)+p('M14 78H118Q112 108 66 108T14 78Z','#9FB4C9',S)+T(66,122,'pâte + levure')
    +fleche(136,84,204,84)+T(170,62,'la levure')+T(170,76,'produit du CO₂',11,ROUGE)
    +p('M228 86Q220 34 274 32T320 86Z','#EBCF9A',S)+[[246,62,6],[262,46,5],[266,68,8],[286,54,7],[300,70,5],[284,74,4],[248,78,3],[304,54,3]].map(a=>O(...a,'#FFF9EC','stroke="#B98A3E" stroke-width="1.2"')).join('')+p('M222 78H326Q320 108 274 108T222 78Z','#9FB4C9',S)+T(274,122,'la pâte a gonflé')
    +r(36,168,60,66,'#fff',S+' rx="5"')+[[54,186,20],[76,194,-40],[56,212,70],[78,218,10]].map(a=>bact(...a)).join('')+T(66,252,'lait + bactéries')+fleche(136,204,204,204)+T(170,178,'température')+T(170,194,'37 à 45 °C',12,ROUGE)+T(170,222,'les bactéries')+T(170,235,'agissent')
    +p('M244 176H304L298 234H250Z','#fff',S)+p('M246 190Q260 182 274 189T302 190L298 234H250Z','#F3EBD6',S)+T(274,252,'yaourt épais, acide'),'La levure produit du dioxyde de carbone qui fait gonfler la pâte. Les bactéries lactiques transforment le lait en yaourt entre 37 et 45 degrés');
  const ty=t=>206-t*2;
  const froid=svg(256,r(0,0,340,256,'#F8F7FB')+[[20,60,'#FBE3DD'],[116,133,'#FFF0CF'],[182,210,'#DCEBF7'],[222,252,'#C9DBF2']].map(([a,b,c])=>r(84,a,252,b-a,c,'rx="6"')).join('')
    +r(44,16,16,226,'#fff',S+' rx="8"')+r(49,ty(40),6,242-ty(40)-8,'#D9483B')+O(52,242,11,'#D9483B',S)+[80,60,40,20,0,-20].filter(t=>t>-20).map(t=>L(`M44 ${ty(t)}h-6`,N,1.5)+T(34,ty(t)+4,t,11,N,'end')).join('')+T(22,24,'°C',11)
    +L(`M60 ${ty(4)}L84 196M60 ${ty(-18)}L84 237M60 40H84`,N,1.3)+L(`M64 ${ty(45)}V${ty(37)}H60M60 ${ty(45)}H64V${ty(41)}H84`,N,1.3)
    +T(92,36,'forte chaleur',12,ROUGE,'start')+T(92,52,'ils meurent : conserves',11,N,'start')+T(92,106,'ils se développent bien',12,'#7A5A00','start')+T(92,129,'37 à 45 °C',12,'#7A5A00','start')+T(92,194,'réfrigérateur : 4 °C',12,BLEU,'start')+T(92,206,'développement ralenti',10.5,N,'start')+T(92,236,'congélateur : -18 °C',12,BLEU,'start')+T(92,248,'bloqués, mais pas tués',10.5,N,'start')
    +[[190,124,10],[208,126,60],[226,123,-20],[244,126,40],[262,123,0],[280,126,70],[298,123,-30],[318,125,20]].map(a=>bact(...a)).join('')+bact(268,196,20)+bact(300,194,-30)+bact(268,237,20,'#A9B8C9')+bact(300,237,-30,'#A9B8C9')+[268,300].map(x=>G(x,40,1.7,bact(0,0,0,'#C9C4BA'))+croix(x,40,6)).join(''),'Thermomètre : les micro-organismes meurent à forte chaleur, se développent vers 37 à 45 degrés, sont ralentis à 4 degrés et bloqués à moins 18 degrés');
  const repas=cases([['🍞 🍯','Énergie','sucres, graisses','#FFF0CF'],['🥚 🥛','Matériaux pour grandir','protéines','#FBE3DD'],['🍎 🥕','Vitamines et sels minéraux','fruits et légumes','#E4F1D9']]);

  // ── Développement, reproduction ──
  const rg=(y,h,f,ti,c)=>r(0,y,340,h,f)+T(10,y+18,ti,12.5,c,'start');
  const metam=svg(276,rg(0,86,'#EEF5E8','Développement direct',VERT)+rg(90,186,'#FFF3DC','Développement avec métamorphose',BRUN)+emoji(56,64,'🐈',18)+emoji(170,64,'🐈',28)+emoji(284,64,'🐈',42)+fleche(86,56,138,56)+fleche(200,56,248,56)+T(56,80,'jeune')+T(284,80,'adulte')
    +G(56,140,1,L('M10 0Q24 -8 34 2T52 0','#5A6450',5)+E(0,0,14,10,'#5A6450',S)+O(-6,-3,2,'#fff'))+fleche(126,140,238,140)+T(182,131,'métamorphose',11,ROUGE)+emoji(284,152,'🐸',34)+T(64,170,'têtard (larve)')+T(284,170,'grenouille')
    +emoji(56,234,'🐛',32)+fleche(86,224,138,224)+L('M150 196H190','#7A5230',4)+p('M170 198Q184 210 180 228Q176 242 170 248Q164 242 160 228Q156 210 170 198Z','#9DB36A',S)+L('M160 216Q170 221 180 216M160 226Q170 231 180 226M163 236Q170 240 177 236','#5E7D33',1.3)+fleche(200,224,248,224)+emoji(284,234,'🦋',34)+T(56,264,'chenille (larve)')+T(170,264,'chrysalide')+T(284,264,'papillon adulte'),'Le chaton grandit et ressemble à l’adulte. Le têtard devient grenouille, la chenille devient chrysalide puis papillon');
  const et=(x,y,a,b)=>L(`M${x} ${y}Q${a} ${(y+b)/2+10} ${a} ${b}`,'#8FB35F',2.5)+E(a,b-5,5,8,'#F2C230',S)+O(a-4,b-13,1.6,'#C98E12')+O(a+4,b-12,1.6,'#C98E12');
  const ov6=[[-8,-8],[8,-8],[-8,2],[8,2],[-7,12],[7,12]];
  const fleur=svg(232,r(0,0,206,232,'#EEF6F2')+r(210,0,130,232,'#FDF0EA')+T(103,18,'Fleur coupée en deux',12.5)+T(275,18,'Fruit coupé',12.5)
    +p('M88 166Q20 156 18 74Q62 84 88 166Z','#F3B6CB',S)+p('M118 166Q186 156 188 74Q144 84 118 166Z','#F3B6CB',S)+p('M90 168H116L108 184V222H98V184Z','#7DB95F',S)
    +et(90,166,58,92)+et(94,166,76,78)+et(112,166,130,78)+et(116,166,148,92)
    +p('M103 62Q112 62 111 69Q106 72 106 84V112Q124 118 124 142Q122 168 103 168Q84 168 82 142Q82 118 100 112V84Q100 72 95 69Q94 62 103 62Z','#C7DE9A',S)+ov6.map(([a,b])=>O(103+a,139+b,4,'#fff',S)).join('')
    +trait(1,20,54,54,84)+trait(2,40,34,72,65)+trait(3,132,38,107,68)+trait(4,186,186,111,151)
    +T(274,40,'après la',11,ROUGE)+T(274,53,'fécondation',11,ROUGE)+fleche(212,122,232,122,ROUGE,0,3.5)
    +E(282,122,42,44,'#D9483B',S)+E(282,122,33,35,'#F4907F')+ov6.map(([a,b])=>G(282+a*1.7,120+b*1.7,1,E(0,0,4,6,'#F7E3A8',S))).join('')+L('M282 78V68','#5E7D33',4)+trait(5,252,186,262,158)+trait(6,312,186,293,142),'Fleur : étamine, pollen, pistil, ovules. Après la fécondation, le pistil devient le fruit et les ovules les graines');
  const fraise=(x,y,k)=>G(x,y,k,L('M0 0V-16M0 -4L-12 -18M0 -4L12 -18','#4F8A45',2.5)+[[0,-22],[-15,-22],[15,-22]].map(([a,b])=>E(a,b,8,7,'#5FA04E','stroke="#3A5A30"')).join('')+L('M0 0v12M-2 2l-7 9M2 2l7 9','#8A5A10',1.8));
  const asex=svg(196,cols(150,['#E8F3E4','#E3F1F9','#EEF5E8'])+[0,1,2].map(i=>r(i*114,92,112,58,'#C9A57A')+r(i*114,150,112,46,'#FBFAF5')).join('')
    +L('M56 128V40','#4F8A45',4)+feuille(56,66,22,'#5FA04E')+feuille(56,60,-22,'#5FA04E')+feuille(56,44,18,'#5FA04E')+feuille(56,42,-18,'#5FA04E')+L('M56 110l-16 10M56 116l16 10M56 124l-12 14M56 126l10 14','#F7EBD3',2.5)+T(86,112,'racines',10)
    +fraise(146,92,1.05)+L('M150 90Q174 62 196 91','#B3503F',2.5)+fraise(197,92,.65)+T(174,54,'stolon',10.5,ROUGE)+T(140,122,'mère',10.5)+T(195,122,'nouvelle',10.5)
    +E(284,122,24,15,'#D9B56A',S)+O(274,119,1.5,BRUN)+O(294,126,1.5,BRUN)+L('M284 108V58','#4F8A45',3.5)+feuille(284,80,20,'#5FA04E')+feuille(284,76,-20,'#5FA04E')+feuille(284,62,15,'#5FA04E')+feuille(284,60,-15,'#5FA04E')
    +T(56,168,'bouturage',12.5,VERT)+T(170,168,'stolon',12.5,VERT)+T(284,168,'tubercule',12.5,VERT)+T(56,185,'tige plantée')+T(170,185,'fraisier')+T(284,185,'pomme de terre'),'Bouturage : une tige plantée fait des racines. Stolon du fraisier. Tubercule de la pomme de terre');

  // ── Terre et système solaire ──
  const pl=[[62,4.5,'#A79C8E','Mercure'],[90,7,'#E3BF7A','Vénus'],[120,7.5,'#3E8FC4','Terre'],[148,5.5,'#C9573A','Mars'],[190,22,'#D9A878','Jupiter'],[244,18,'#E8D09A','Saturne'],[287,12,'#9AD3DB','Uranus'],[320,11.5,'#4468C4','Neptune']];
  const planetes=svg(190,r(0,0,340,190,'#1E2440')+O(-44,92,76,'#F7CB45')+T(16,96,'Soleil',10.5)
    +pl.map(([x,q,c,n],i)=>(n==='Saturne'?L('M215 100A31 7 -14 0 1 273 84','#C9B27A',3):'')+O(x,92,q,c)+(n==='Jupiter'?L('M169 86H211M169 98H211','#A8714A',3):'')+(n==='Saturne'?L('M215 100A31 7 -14 0 0 273 84','#F3E3B8',3):'')+T(x,i%2?(i>3?132:120):(i>3?62:72),`${i+1}`,12,'#FFD94A')+T(i===7?314:x,(i%2?(i>3?132:120):(i>3?62:72))+(i%2?14:-14),n,11,'#fff')).join('')
    +L('M50 30V24H158V30M166 30V24H332V30','#C9D0EA',1.5)+T(104,17,'rocheuses',11.5,'#fff')+T(249,17,'gazeuses, géantes',11.5,'#fff')+T(170,178,'de la plus proche à la plus éloignée du Soleil',11,'#fff'),'Mercure, Vénus, Terre, Mars, puis Jupiter, Saturne, Uranus, Neptune');
  const jn=svg(210,r(0,0,340,210,'#1E2440')+O(-30,108,70,'#F7CB45')+T(18,112,'Soleil',10.5)+[68,108,148].map(y=>fleche(52,y,124,y,'#FFD94A',0,3)).join('')+T(88,58,'lumière',11,'#FFE58A')
    +L('M180 192L252 24','#fff',2,'stroke-dasharray="5 3"')+p('M216 50A58 58 0 0 0 216 166Z','#5FB0E3')+p('M216 50A58 58 0 0 1 216 166Z','#16263F','stroke="#7A8AB0" stroke-width="1"')+L('M180 192L193 162M239 54L252 24','#fff',2.5)
    +T(187,84,'jour',13)+T(246,84,'nuit',13,'#fff')+fleche(170,112,266,124,'#FF8A70',-9,3.5)+T(292,24,'pôle Nord',11,'#fff')+T(214,202,'pôle Sud',11,'#fff')+T(292,182,'rotation :',11,'#FFB3A3')+T(292,196,'24 heures',11,'#FFB3A3')+T(143,128+50,'ouest',11,'#fff')+T(298,136,'est',11,'#fff'),'Le Soleil éclaire la moitié de la Terre : c’est le jour. L’autre moitié est dans l’ombre : c’est la nuit. La Terre tourne d’ouest en est');
  // côté éclairé : angle de la direction du Soleil
  const terre=(x,y,a)=>O(x,y,17,'#16263F','stroke="#fff" stroke-width="1"')+`<g transform="translate(${x} ${y}) rotate(${a})">${p('M0 -17A17 17 0 0 1 0 17Z','#6CBCEB')}</g>`+`<g transform="translate(${x} ${y}) rotate(23)">${L('M0 -28V-17M0 17V28','#fff',2.5)+L('M-17 0H17','#FFD94A',2)}</g>`;
  const pe=a=>[170+118*Math.cos(a*Math.PI/180),128+66*Math.sin(a*Math.PI/180)];
  const saisons=svg(276,r(0,0,340,276,'#1E2440')+E(170,128,118,66,'none','stroke="#9AA6CC" stroke-width="1.5" stroke-dasharray="4 4"')+[112,68,-45,-135].map(a=>fleche(...pe(a+7).map(v=>+v.toFixed(1)),...pe(a-7).map(v=>+v.toFixed(1)),'#FF8A70',0,3)).join('')
    +soleil(170,128,17)+T(170,166,'Soleil',11,'#FFE58A')+terre(52,128,0)+terre(288,128,180)+terre(170,62,90)+terre(170,194,-90)
    +T(52,176,'21 juin',12,'#FFD94A')+T(52,191,'nord : été',11,'#fff')+T(52,205,'sud : hiver',11,'#fff')+T(299,176,'21 décembre',11.5,'#FFD94A')+T(288,191,'nord : hiver',11,'#fff')+T(288,205,'sud : été',11,'#fff')+T(170,22,'21 mars : équinoxe',12,'#FFD94A')+T(170,242,'23 septembre : équinoxe',12,'#FFD94A')+T(170,265,'l’axe garde toujours la même direction',11.5,'#fff'),'La Terre à quatre dates autour du Soleil, son axe incliné garde la même direction. Le 21 juin, le nord est en été ; le 21 décembre, en hiver');

  // ── Planète active ──
  const fumee=(x,y,k)=>G(x,y,k,[[0,0,13],[-15,-10,13],[13,-12,15],[-3,-24,16],[20,-28,11],[-20,-28,10]].map(([a,b,q])=>O(a,b,q,'#8B8790')).join(''));
  const volcan=svg(264,r(0,0,340,264,'#E3F1F9')+r(0,172,340,92,'#B08D5F')+p('M30 172L142 72Q160 82 178 72L302 172Z','#8A7460',S)+L('M66 172L146 96M96 172L150 112M274 172L176 96M244 172L172 112','#6B5848',1.5)+fumee(160,58,.95)
    +p('M152 220Q156 130 146 76Q160 84 174 76Q166 130 170 220Z','#E5532D')+E(161,228,72,26,'#E5532D','stroke="#8A2A12" stroke-width="2"')+p('M166 76L180 72Q206 100 222 122Q240 150 262 164Q246 166 224 142Q200 112 176 90Z','#F2802E','stroke="#8A2A12" stroke-width="1.2"')+fleche(160,206,160,150,'#fff',0,3)
    +trait(1,54,228,100,228)+trait(2,76,118,154,136)+trait(3,106,56,150,78)+trait(4,272,112,226,130)+trait(5,236,30,182,38),'Volcan en coupe : chambre magmatique, cheminée, cratère, coulée de lave, gaz et cendres');
  const seisme=svg(264,r(0,0,340,80,'#E3F1F9')+r(0,80,340,184,'#C7AE86')+L('M0 130H340M0 190H340','#B29466',1.5)+[26,50,74].map(q=>O(168,180,q,'none',`stroke="${ROUGE}" stroke-width="2" stroke-dasharray="5 4"`)).join('')+L('M110 252L251 76','#5C3A1E',4)+maison(40,64)+maison(280,64)+maison(196,64,20,16)
    +L('M168 180V82',N,2,'stroke-dasharray="4 3"')+p('M168 165L172 175L183 175L174 182L178 193L168 186L158 193L162 182L153 175L164 175Z','#F7CB45',`stroke="${ROUGE}" stroke-width="2"`)+O(168,80,6,ROUGE,'stroke="#fff" stroke-width="2"')
    +T(140,52,'épicentre',13,ROUGE)+T(140,65,'(en surface)',10.5)+L('M146 69L163 78',ROUGE,1.5)+T(48,176,'foyer',13,ROUGE)+T(48,191,'(en profondeur)',10.5)+L('M70 173L152 178',ROUGE,1.5)+T(290,106,'cassure',11.5)+T(290,119,'des roches',11.5)+L('M262 108L232 101',N,1.3)+T(282,232,'secousses',11.5,ROUGE)+L('M252 226L228 214',ROUGE,1.5),'Coupe du sol : le foyer est en profondeur, sur la cassure des roches. L’épicentre est en surface, juste au-dessus');
  const mv=(x,y)=>fumee(x,y-62,.5)+p(`M${x-38} ${y}L${x-8} ${y-56}H${x+8}L${x+38} ${y}Z`,'#8A7460',S)+p(`M${x-8} ${y-56}H${x+8}L${x+13} ${y-42}L${x+5} ${y-46}L${x} ${y-34}L${x-5} ${y-46}L${x-12} ${y-44}Z`,'#F2802E');
  const risque=svg(212,cols(212,['#EEF5E8','#FBE9E6','#FFF6DC'])+[0,1,2].map(i=>r(i*114,106,112,40,'#B7D694')).join('')+mv(56,108)+mv(154,108)+mv(267,108)+maison(188,112,20,14)+maison(176,130,20,13)+maison(202,130-1,18,13)
    +maison(292,126,20,14)+L('M312 108V62M304 108L312 92L320 108',N,2.2)+O(312,60,4,ROUGE)+L('M303 53Q299 60 303 67M321 53Q325 60 321 67',ROUGE,2)+r(234,118,40,16,'#2F7A3E','rx="3"')+fleche(268,126,240,126,'#fff',0,2.5)+L('M254 134V144',N,2.5)
    +T(56,20,'aléa seul',12.5)+T(170,20,'aléa + enjeux',12.5)+T(284,20,'avec prévention',12.5)+T(56,166,'personne ne vit')+T(56,180,'à côté')+T(170,166,'habitants')+T(170,180,'et maisons')+T(284,166,'surveillance,')+T(284,180,'évacuation')+T(56,202,'pas de risque',12,VERT)+T(170,202,'risque',12,ROUGE)+T(284,202,'risque réduit',12,'#7A5A00'),'Aléa seul : pas de risque. Aléa et enjeux : risque. Avec surveillance et évacuation : risque réduit');

  // ── Objets techniques ──
  const roue=(x,y,q,bois)=>O(x,y,q,'none',`stroke="${bois?'#8B5E3C':'#3A3A45'}" stroke-width="${bois?4:3}"`)+[0,1,2,3].map(i=>{const a=i*Math.PI/4,c=(q-1)*Math.cos(a),s=(q-1)*Math.sin(a);return L(`M${(x-c).toFixed(1)} ${(y-s).toFixed(1)}L${(x+c).toFixed(1)} ${(y+s).toFixed(1)}`,bois?'#8B5E3C':'#A9B0B8',bois?1.8:.8);}).join('')+O(x,y,2.5,N);
  const selle=(x,y)=>p(`M${x-9} ${y}Q${x-9} ${y-5} ${x} ${y-4}L${x+10} ${y-2}V${y+1}H${x-4}Z`,'#3A2A20');
  const velo=(elecT)=>roue(-34,0,21)+roue(34,0,21)+L('M-34 0L-10 -26L20 -26L-5 2ZM-10 -26L-5 2M-13 -36L-10 -26','#C23B30',3.2,'stroke-linejoin="round"')+L('M34 0L21 -36L17 -41H29','#4A5568',3)+selle(-13,-36)
    +L('M-5 -4L-34 -3M-5 8L-34 3',N,1.5)+O(-5,2,6,'#C9CFDA',S)+O(-34,0,3.5,'#C9CFDA',S)+L('M-5 2L1 13M-3 14H6M-5 2L-11 -9M-15 -10H-7',N,2)+r(25,-25,7,5,'#E0A21B',S)+(elecT?G(3,-13,1,r(-5,-10,10,18,'#3E8FC4',S+' rx="2"'),22)+p('M5 -21L-1 -12H3L0 -4L8 -14H4L7 -21Z','#FFE04A','stroke="#7A5A00" stroke-width=".7"'):'');
  const vdraw=svg(246,r(0,0,340,246,'#F1F5F9')+r(0,196,340,50,'#E0DCCF')+G(160,150,2.1,velo())
    +trait(1,250,64,221,103)+trait(2,118,222,108,157)+T(50,24,'fonction d’usage :',11.5,BLEU,'start')+T(50,40,'se déplacer',13,N,'start')+T(266,58,'freins',12,ROUGE,'start')+T(134,226,'chaîne',12,ROUGE,'start'),'Un vélo sert à se déplacer. Deux solutions techniques : les freins et la chaîne');
  const draisi=roue(-34,0,21,1)+roue(34,0,21,1)+L('M-38 -23H32','#8B5E3C',6,'stroke-linecap="round"')+L('M-34 0V-22M34 0L30 -38L20 -40','#8B5E3C',3.5)+p('M-20 -27Q-4 -36 12 -27Z','#3A2A20');
  const veloci=roue(-34,3,18,1)+roue(30,-3,24,1)+L('M-34 3Q-26 -26 24 -31','#4A4036',4)+L('M30 -3L24 -40L15 -43','#4A4036',3)+selle(-8,-32)+L('M30 -3L36 8M32 9H41M30 -3L24 -14M19 -15H28',ROUGE,3);
  const pan=(x,y,n,a,d,f)=>boite(x,y,166,118,f,'#A9A3B8')+d+num(n,x+15,y+16)+T(x+83,y+110,a,11.5);
  const evol=svg(244,pan(2,2,1,'draisienne (1817)',G(88,74,.95,draisi),'#FBF3E4')+pan(172,2,2,'vélocipède',G(258,72,.95,veloci),'#FBF3E4')+pan(2,124,3,'bicyclette à chaîne',G(88,196,.95,velo()),'#EAF2FA')+pan(172,124,4,'vélo électrique',G(258,196,.95,velo(1)),'#EAF2FA'),'Draisienne sans pédales, vélocipède à pédales sur la roue avant, bicyclette à chaîne, vélo électrique');
  const bloc=(x,y,w,s,f)=>r(x,y,w,22,f,'rx="4" stroke="#fff"')+T(x+10,y+15,s,11.5,'#fff','start');
  const info=svg(252,r(0,0,340,130,'#F1F5F9')+r(0,134,340,118,'#FBF7EC')+[[4,'#E4F1D9',VERT,'acquérir','capteur'],[122,'#DCEBF7',BLEU,'traiter','carte programmée'],[240,'#FFF0CF','#9A5A10','agir','lampe']].map(([x,f,c,a,b])=>boite(x,26,96,78,f,c)+T(x+48,18,a,12.5,c)+T(x+48,121,b,b.length>9?10.5:11.5)).join('')+fleche(102,65,120,65)+fleche(220,65,238,65)
    +r(22,52,20,26,'#fff',S+' rx="4"')+O(38,65,5,'#B3261E',S)+[10,18,26].map(d=>L(`M${44+d} ${65-d*.6}Q${44+d+5} 65 ${44+d} ${65+d*.6}`,VERT,2)).join('')
    +r(142,44,56,42,'#3F8A5A',S)+r(158,54,24,22,'#2B2B3A')+L('M150 50V80M190 50V80','#D9E8C0',2,'stroke-dasharray="3 3"')+L('M158 59H150M158 71H150M182 59H190M182 71H190','#D9E8C0',1.5)+ampoule(288,68,1,.95)
    +T(12,152,'Le programme de la carte :',11.5,N,'start')+bloc(12,160,210,'si un mouvement est détecté','#9A5A10')+bloc(34,183,188,'alors allumer la lampe','#35568C')+bloc(12,206,60,'sinon','#9A5A10')+bloc(34,229,188,'éteindre la lampe','#35568C')+ampoule(262,190,1,.55)+ampoule(262,234,0,.55),'Le capteur détecte un mouvement, la carte programmée traite l’information, la lampe s’allume. Si un mouvement est détecté, alors allumer la lampe, sinon l’éteindre');

  const F=(id,titre,avant,svg,legende,note)=>({id:'sciences-6e-'+id,titre,avant,svg,legende,note});
  return {
    'etats-matiere':[
      F('etats','Trois états, quatre changements d’état','Les changements d\'état',etats,null,'Le glaçon et l’eau sont dans des verres penchés. Le gaz est coloré pour qu’on le voie.'),
      F('palier','Lire un palier','Températures et conservation',palier,null,'On chauffe de la glace. Tant qu’il reste de la glace à fondre, la température reste à 0 °C.'),
      F('conserve','La masse se conserve, pas le volume','Températures et conservation',conserve,null,'Les balances sont réglées sur zéro avec le récipient vide (tare). Les deux récipients sont identiques.')],
    'masse-volume-melanges':[
      F('volume','Mesurer le volume d’un caillou','Mesurer un volume',volume,null,'On lit la graduation au bas du ménisque, la surface courbée de l’eau.'),
      F('melanges','Homogène ou hétérogène ?','Les mélanges',melanges),
      F('separer','Trois façons de séparer','Séparer les constituants',separer,null,'Un filtre ne retient pas le sel dissous : pour le récupérer, il faut évaporer l’eau.')],
    mouvement:[
      F('observateur','Immobile ou en mouvement ?','Le mouvement dépend',observ,null,'Flèches rouges : la distance entre le panneau du quai et le voyageur augmente. Le voyageur, lui, reste sur son siège.'),
      F('trajectoires','Trois trajectoires','La trajectoire',traj,null,'Les points montrent les positions successives. Pour la roue, on observe la valve par rapport au cadre du vélo.'),
      F('chrono','Lire une chronophotographie','Les types de mouvement',chrono,null,'Chaque point est une position de l’objet. La durée entre deux points est toujours la même. L’objet va de gauche à droite.')],
    'energie-signaux':[
      F('chaines','Convertir l’énergie','Qu\'est-ce que l\'énergie',chaines,null,'Le nom de l’objet qui convertit l’énergie est écrit au-dessus de chaque dessin.'),
      F('circuits','La lampe s’allume-t-elle ?','Le circuit électrique',circuits,null,'Le courant circule seulement si la boucle est complète et faite de conducteurs.'),
      F('signaux','De l’émetteur au récepteur','Les signaux',signaux,null,'Le son a besoin d’un milieu matériel, comme l’air ou l’eau : il ne se propage pas dans le vide.')],
    'classification-cellule':[
      F('groupes','Des groupes emboîtés','Classer les êtres vivants',groupes,null,'Chaque boîte correspond à un attribut que tous les êtres vivants placés dedans possèdent.'),
      F('cellules','Deux cellules à comparer','La cellule, unité',cellules,['Membrane','Cytoplasme','Noyau','Paroi (cellule végétale seulement)','Chloroplaste (vert, contient la chlorophylle)'],'Schémas simplifiés : en vrai, les cellules sont microscopiques.'),
      F('microscope','Calculer le grossissement','La cellule, unité',micro,null,'On commence toujours par le plus faible grossissement.')],
    nutrition:[
      F('besoins','De quoi vit une plante verte ?','Les besoins des végétaux',besoins,null,'Les flèches qui arrivent montrent ce que la plante prélève. La flèche verte montre ce qu’elle rejette à la lumière.'),
      F('experience','Trois plantes à comparer','Les besoins des végétaux',exper,null,'Lune : plante à l’obscurité. Goutte barrée : plante sans eau. Si l’expérience dure, ces deux plantes finissent par mourir.'),
      F('chaine','La matière circule','Les chaînes et réseaux',chaine,null,'Les restes de l’herbe sont eux aussi transformés par les décomposeurs.')],
    'alimentation-humaine':[
      F('fermentation','Deux fermentations','Le rôle des micro-organismes',ferment,null,'CO₂ : dioxyde de carbone. Les micro-organismes sont dessinés très agrandis.'),
      F('temperature','Température et micro-organismes','Conserver les aliments',froid,null,'Les petits bâtonnets représentent les micro-organismes.'),
      F('repas','Ce que les aliments apportent','Une alimentation équilibrée',repas)],
    'developpement-reproduction':[
      F('metamorphose','Avec ou sans métamorphose','Le développement des animaux',metam),
      F('fleur','De la fleur au fruit','La reproduction des plantes',fleur,['Étamine','Grains de pollen','Pistil','Ovules','Fruit : c’est le pistil transformé','Graines : ce sont les ovules transformés'],'Ici, 6 ovules dans le pistil donnent 6 graines dans le fruit.'),
      F('asexuee','Une nouvelle plante sans graine','La reproduction asexuée',asex,null,'Chaque nouvelle plante est identique à la plante mère.')],
    'terre-systeme-solaire':[
      F('planetes','Les huit planètes dans l’ordre','Le système solaire',planetes,null,'Les tailles et les distances ne sont pas à l’échelle.'),
      F('jour-nuit','Le jour et la nuit','La rotation',jn,null,'La flèche rouge montre le sens de la rotation, d’ouest en est. Dessin sans échelle.'),
      F('saisons','Pourquoi il y a des saisons','La révolution',saisons,null,'Trait blanc : l’axe incliné d’environ 23°. Trait jaune : l’équateur. Flèches : la révolution en une année. Dessin sans échelle.')],
    'terre-environnement':[
      F('volcan','Un volcan en coupe','Les phénomènes géologiques',volcan,['Chambre magmatique','Cheminée','Cratère','Coulée de lave','Gaz et cendres']),
      F('seisme','Foyer et épicentre','Les phénomènes géologiques',seisme,null,'L’épicentre est le point de la surface situé juste au-dessus du foyer.'),
      F('risque','De l’aléa au risque','Risques et prévention',risque)],
    'objets-techniques':[
      F('velo','Les solutions techniques d’un vélo','Qu\'est-ce qu\'un objet technique',vdraw,['Les freins permettent de ralentir','La chaîne transmet le mouvement des pédales à la roue']),
      F('evolution','Du bois à l’électricité','L\'évolution des objets',evol,['Sans pédales : on pousse avec les pieds','Pédales sur la roue avant','La chaîne entraîne la roue arrière','Une batterie apporte de l’énergie électrique']),
      F('information','La chaîne d’information','Fonctionnement, information',info)]
  };
})();
