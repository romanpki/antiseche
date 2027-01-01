// Illustrations des cours de géographie 3e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['geo-3e']=(function(){
  const {svg,r,p,num,S,fleche,monde,xy,terre,maison,arbre}=ILLU;

  // ── Outils du fichier ──
  const N='#2B2B3A',R='#B3261E',V='#2F6239',B='#1F4F7A',O='#7A5A08',M='#5B2C83',G='#5A5A66';
  const tx=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const txh=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  const lignes=(x,y,l,f=11,c=N,a)=>l.map((s,i)=>tx(x,y+i*(f+2.5),s,f,c,a)).join('');
  const n7=(n,x,y)=>`<circle cx="${x}" cy="${y}" r="7.5" fill="#fff" stroke="${R}" stroke-width="1.6"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${R}">${n}</text>`;
  const lig=(d,c,e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const pil=(x,y,w,h,f,c)=>r(x,y,w,h,f,`rx="8"${c?` stroke="${c}" stroke-width="1.5"`:''}`);
  // Boîte de schéma : titre en gras coloré puis lignes, centrés.
  const boite=(x,y,w,h,f,c,l,t1=12,t2=10.5)=>{const H=t1+(l.length-1)*(t2+2.5),y0=y+(h-H)/2+t1-1.5;return pil(x,y,w,h,f,c)+l.map((s,i)=>tx(x+w/2,+(y0+i*(t2+2.5)).toFixed(1),s,i?t2:t1,i?N:c)).join('');};
  const gens=(x,y,c,k=1)=>rond(x,y-28*k,5.5*k,c)+p(`M${x-8*k} ${y}V${y-13*k}Q${x-8*k} ${y-20*k} ${x} ${y-20*k}Q${x+8*k} ${y-20*k} ${x+8*k} ${y-13*k}V${y}Z`,c);
  const cles=l=>`<div class="illu-cles">${l.map(([c,s])=>`<span><i style="background:${c}"></i>${s}</span>`).join('')}</div>`;
  // ── Cartes ──
  const zone=(...a)=>ILLU.zone(...a).replace(/stroke-width="\.3"/g,'stroke-width=".08"');
  const bouts=MONDE.France.split('M').slice(1),HEXA='M'+bouts.slice(1).join('M'),GUYANE='M'+bouts[0];
  const dansZone=([lonO,latN,lonE],c)=>{const [a,b]=xy(lonO,latN),k=340/(xy(lonE,latN)[0]-a);return `<g transform="scale(${k.toFixed(3)}) translate(${-a} ${-b})">${c}</g>`;};
  const pays=(d,c)=>p(d,c,'stroke="#fff" stroke-width=".08"');
  const trace=(l,pos)=>'M'+l.map(q=>pos(...q).join(' ')).join('L');
  const point=(q,a=4,c=N)=>rond(...q,a,c,'stroke="#fff" stroke-width="1.3"');
  // Nom posé sur une carte, décalé de (dx,dy) ; avec n, un numéro relié au lieu.
  const nom=(pos,s,lon,lat,f=11,c=N,dx=0,dy=0,a)=>{const q=pos(lon,lat);return txh(q[0]+dx,q[1]+dy+4,s,f,c,a);};
  const rep=(pos,n,lon,lat,dx,dy)=>{const q=pos(lon,lat);return lig(`M${q[0]} ${q[1]}L${q[0]+dx} ${q[1]+dy}`,R,1.4)+rond(...q,2.8,R,'stroke="#fff" stroke-width="1"')+n7(n,q[0]+dx,q[1]+dy);};
  // France métropolitaine en grand, 340 x 296.
  const KF=1.32,carteF=(dessus,alt,fond='#EFE8D2',h=296)=>{const pos=(a,b)=>[+(((a+5.6)*14.455+8)*KF+2).toFixed(1),+(((51.4-b)*21+6)*KF).toFixed(1)];
    return svg(h,r(0,0,340,h,'#CFE6F4')+`<g transform="translate(2 0) scale(${KF})">${p(FRANCE,fond,'stroke="#8B8376" stroke-width=".8"')}</g>`+dessus(pos),alt);};
  const masqueF=`<path transform="translate(2 0) scale(${KF})" fill-rule="evenodd" fill="#CFE6F4" d="M-60 -10H300V240H-60Z${FRANCE}"/><path transform="translate(2 0) scale(${KF})" d="${FRANCE}" fill="none" stroke="#8B8376" stroke-width=".8"/>`;
  const ell=(q,a,b,c,o='')=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="${a}" ry="${b}" fill="${c}" ${o}/>`;
  const mont=(q,n,c='#8A6A4C')=>[...Array(n)].map((_,i)=>p(`M${(q[0]-7+i*9-n*4).toFixed(1)} ${q[1]+5+(i%2)*4}l7 -12l7 12Z`,c,'stroke="#fff" stroke-width=".8"')).join('');
  const carre=(q,a=5,c=N)=>r(q[0]-a,q[1]-a,2*a,2*a,c,'stroke="#fff" stroke-width="1.3"');
  const etoile=(q,a,c)=>p('M'+[...Array(10)].map((_,i)=>{const g=i*Math.PI/5-Math.PI/2,k=i%2?a*.42:a;return `${(q[0]+k*Math.cos(g)).toFixed(1)} ${(q[1]+k*Math.sin(g)).toFixed(1)}`;}).join('L')+'Z',c,'stroke="#fff" stroke-width="1"');
  const haies=(x,y,w,h,c,pas=7)=>{let d='';for(let k=pas;k<w+h;k+=pas){const x1=Math.max(0,k-h),y1=Math.min(h,k),x2=Math.min(w,k),y2=Math.max(0,k-w);d+=`M${x+x1} ${y+y1}L${x+x2} ${y+y2}`;}return lig(d,c,1.6);};
  const gratte=(x,y,w,h,c='#9FB0C8')=>r(x,y-h,w,h,c,S)+[...Array(Math.max(1,Math.floor(h/10)-1))].map((_,i)=>lig(`M${x+3} ${y-h+8+i*10}H${x+w-3}`,'#F7E9B4',2.5)).join('');
  const usine=(x,y)=>r(x,y-18,46,18,'#C9C4BA',S)+p(`M${x} ${y-18}V${y-27}L${x+15} ${y-18}V${y-27}L${x+30} ${y-18}V${y-27}L${x+46} ${y-18}Z`,'#8B95A3',S)+r(x+36,y-42,6,22,'#9A5A48',S);

  // ═══ 1. Aires urbaines ═══
  const villages=[[56,66],[92,38],[240,34],[284,72],[50,160],[92,196],[236,202],[288,156],[140,22],[184,212],[296,100]].map(([x,y])=>[[0,0],[8,3],[3,8]].map(([a,b])=>r(x+a,y+b,6,6,'#9A5A48')).join('')).join('');
  const aire=svg(244,r(0,0,340,244,'#CFE0B8')+`<ellipse cx="170" cy="122" rx="160" ry="114" fill="#F7E7B8" stroke="#B89A3E" stroke-width="2" stroke-dasharray="6 4"/>`+villages+rond(170,122,62,'#EBAF74',S)+rond(170,122,28,'#C0583C',S)
    +lig('M0 122H340M170 0V244','#fff',6)+lig('M0 122H340M170 0V244','#77757F',2.2)
    +[[-.77,-.64],[.77,-.64],[.77,.64],[-.77,.64]].map(([a,b])=>fleche(170+a*66,122+b*66,170+a*94,122+b*94,'#8A4A00',0,3)).join('')+fleche(52,112,136,112,M,0,3)+fleche(136,132,52,132,M,0,3)
    +num(1,170,122)+num(2,206,92)+num(3,262,88)+num(4,36,122)+num(5,254,182),'Plan d’une aire d’attraction : ville-centre, banlieue, couronne périurbaine, mobilités pendulaires, étalement urbain');

  const dix=svg(140,r(0,0,340,140,'#FBFAFF')+[...Array(10)].map((_,i)=>gens(26+i*32,80,i<8?B:i<9?'#C27A1E':'#A9A6B3',1.35)).join('')+lig('M14 92H262V86M14 92V86',B,2)+tx(138,108,'8 sur 10 vivent en ville',12.5,B)+lig('M14 122H294V116M14 122V116',O,2)+tx(154,137,'plus de 9 sur 10 sous l’influence d’une ville',12,O)+tx(170,20,'Sur 10 habitants de la France',12.5),'Dix silhouettes : huit vivent en ville, neuf sous l’influence d’une ville');

  const metro=carteF(pos=>ell(pos(-.2,45.6),62,100,'#F3C77A',`opacity=".55" transform="rotate(8 ${pos(-.2,45.6).join(' ')})"`)+ell(pos(4.6,43.6),96,22,'#F3C77A','opacity=".55"')+masqueF
    +lig(trace([[2.35,48.86],[4.85,45.75],[4.9,44],[5.37,43.3]],pos)+trace([[2.35,48.86],[.7,47.3],[-.57,44.84]],pos)+trace([[2.35,48.86],[3.06,50.63]],pos)+trace([[2.35,48.86],[.2,48],[-1.55,47.2]],pos),'#77757F',2.2)
    +rond(...pos(2.35,48.86),17,R,'stroke="#fff" stroke-width="2"')+nom(pos,'Paris',2.35,48.86,14,N,42,-6)+nom(pos,'plus de 13 millions',2.35,48.86,10.5,N,70,8)
    +[['Lyon',4.85,45.75,32,0],['Marseille-Aix',5.4,43.4,8,-17],['Lille',3.06,50.63,28,2],['Toulouse',1.44,43.6,0,18],['Bordeaux',-.57,44.84,-6,-17],['Nantes',-1.55,47.2,-34,4]].map(([s,a,b,dx,dy])=>rond(...pos(a,b),8,B,'stroke="#fff" stroke-width="1.5"')+nom(pos,s,a,b,12,N,dx,dy)).join(''),'Carte de Paris et de six autres grandes aires urbaines, reliées par de grands axes')+cles([[R,'ville mondiale'],[B,'autre métropole'],['#F3C77A','Sud et Ouest attractifs'],['#77757F','grands axes']]);

  // ═══ 2. Espaces productifs ═══
  const secteurs=svg(150,r(0,0,340,150,'#FBFAFF')+[0,1,2,3].map(i=>gens(48+i*81,76,i?B:'#C27A1E',2)).join('')+pil(4,88,88,56,'#FFF0CC',O)+lignes(48,104,['primaire','et secondaire'],11.5,O)+tx(48,136,'1 sur 4',12,N)+pil(98,88,238,56,'#E3EEF8',B)+tx(217,106,'tertiaire : 3 emplois sur 4',13,B)+lignes(217,122,['commerce, transport, tourisme,','santé, éducation'],11),'Quatre emplois : trois dans le tertiaire, un dans le primaire ou le secondaire');

  const prod=carteF(pos=>ell(pos(1.7,48.2),52,34,'#E9CF62')+ell(pos(-3.1,48.2),44,22,'#9CC57C')+ell(pos(3.2,50.35),34,13,'#B9B3C2')+ell(pos(6.5,49),26,22,'#B9B3C2')+ell(pos(6.7,45.1),15,40,'#CDE4F2',`stroke="${B}"`)+masqueF
    +[[4.1,49.1],[4.8,47.1],[-.5,45]].map(([a,b])=>ell(pos(a,b),9,13,'#8A3F7A','stroke="#fff" stroke-width="1.2"')).join('')
    +[['Dunkerque',2.4,51,-38,0],['Le Havre',.15,49.5,-34,-6],['Fos-sur-Mer',4.95,43.42,10,16]].map(([s,a,b,dx,dy])=>carre(pos(a,b),5.5)+nom(pos,s,a,b,11,N,dx,dy)).join('')
    +[['Toulouse',1.44,43.6,0,17],['Sophia Antipolis',7.05,43.6,-18,-15]].map(([s,a,b,dx,dy])=>etoile(pos(a,b),8,R)+nom(pos,s,a,b,11,N,dx,dy)).join('')+rond(...pos(2.35,48.86),7,B,'stroke="#fff" stroke-width="1.5"')+nom(pos,'Paris',2.35,48.86,11.5,N,0,16)
    +n7(1,...pos(1.3,47.75))+n7(2,...pos(-3.2,48.2))+n7(3,pos(4.1,49.1)[0]+16,pos(4.1,49.1)[1])+n7(3,pos(4.8,47.1)[0]+17,pos(4.8,47.1)[1])+n7(3,pos(-.5,45)[0]+17,pos(-.5,45)[1])+n7(4,pos(3.7,50.3)[0],pos(3.7,50.3)[1])+n7(4,...pos(6.7,48.9))+n7(5,...pos(6.6,45.3)),'Croquis des espaces productifs de la France')
    +`<div class="illu-cles"><span><i style="background:${N};border-radius:0"></i>zone industrialo-portuaire</span><span style="color:${R}">★ <span style="color:#333">industrie de pointe, technopôle</span></span><span><i style="background:${B};border-radius:50%"></i>services très qualifiés</span></div>`;

  const bateau=(x,y)=>p(`M${x} ${y}H${x+66}L${x+78} ${y+9}L${x+66} ${y+18}H${x}Z`,'#8C3B33',S)+r(x+3,y+3,8,12,'#fff',S)+[18,32,46].map(a=>r(x+a,y+4,11,10,'#4A4036')).join('');
  const zip=svg(236,r(0,0,340,236,'#E4E8D4')+r(0,0,128,236,'#7DB4D8')+r(128,0,16,236,'#B9B3A8',S)+bateau(36,34)+bateau(36,112)+tx(56,20,'mer du Nord',11.5,B)
    +r(152,20,80,52,'#F3F0E6',S)+usine(170,66)+r(152,96,80,52,'#F3F0E6',S)+[[176,122],[206,122]].map(([x,y])=>rond(x,y,13,'#D5D9DE',S)).join('')+r(152,172,80,52,'#F3F0E6',S)+[0,1,2].map(i=>r(164+i*20,190,14,24,'#6FA86B',S)+r(168+i*20,186,6,4,N)).join('')
    +fleche(118,43,150,43,N,0,3)+fleche(118,121,150,121,N,0,3)
    +lig('M262 0V236','#fff',9)+lig('M262 0V236','#C0504D',4)+lig('M276 0V236','#4A4036',2)+[46,122,198].map(y=>fleche(234,y,256,y,N,0,2.5)).join('')+lignes(312,112,['vers la','France','et l’Europe'],10.5)
    +num(1,22,43)+num(2,240,22)+num(3,240,98)+num(4,240,174)+num(5,269,222),'Schéma de la zone industrialo-portuaire de Dunkerque : navires, aciérie, terminal méthanier, usine de batteries, axes de transport');

  // ═══ 3. Faible densité ═══
  const vign=(x,y,w,h,[lonO,latN,lonE],c)=>{const [a,b]=xy(lonO,latN),l=xy(lonE,latN)[0]-a;return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${a} ${b} ${l.toFixed(2)} ${(l*h/w).toFixed(2)}" style="width:${w}px;height:${h}px;max-width:none;margin:0;border-radius:0">${r(a-5,b-5,l+10,l+10,'#CFE6F4')}${terre({})}${c}</svg>`+r(x,y,w,h,'none',S);};
  const diago=carteF(pos=>lig(trace([[5.6,50.2],[4.9,48.5],[3.6,46.9],[2.7,45.2],[1,44.5],[-1.5,44]],pos),'#E8A23B',46,'opacity=".8" stroke-linecap="butt"')+masqueF
    +mont(pos(6.6,45.2),3)+mont(pos(6.5,44.4),2)+mont(pos(.6,42.85),6)+mont(pos(2.9,45.1),4)+mont(pos(6.1,46.7),2)+mont(pos(7,48.1),2)
    +nom(pos,'Alpes',6.5,45.2,11.5,N,0,-20)+nom(pos,'Pyrénées',.9,42.8,11.5,N,0,-16)+nom(pos,'Massif central',2.8,45.1,11.5,N,0,-18)+nom(pos,'Jura',6,46.7,11.5,N,0,-17)+nom(pos,'Vosges',6.9,48.1,11.5,N,-4,-18)+nom(pos,'Landes',-.3,44.2,11.5)+nom(pos,'Meuse, Ardennes',4.9,49.2,11.5)
    +rond(...pos(2.35,48.86),4,N)+nom(pos,'Paris',2.35,48.86,11,N,-20,2)+vign(6,196,78,76,[-57,8,-49],pays(GUYANE,'#E8A23B'))+tx(45,287,'Guyane',11.5)+txh(40,232,'forêt',10.5)+txh(40,244,'amazonienne',10),'Carte des espaces de faible densité : diagonale du nord-est au sud-ouest, montagnes, Guyane')
    +`<div class="illu-cles"><span><i style="background:#E8A23B"></i>faible densité</span><span style="color:#8A6A4C">▲ <span style="color:#333">montagne</span></span></div>`;

  const alea=n=>((Math.sin(n*127.1)*43758.5453)%1+1)%1;
  const semis=(x,y,c,l,g)=>r(x,y,100,100,'#FFF0CC',S)+[...Array(c*l)].map((_,i)=>{const w=100/c,h=100/l;return rond((x+w*(i%c+.5)+(alea(i+g)-.5)*w*.35).toFixed(1),(y+h*(Math.floor(i/c)+.5)+(alea(i+g+400)-.5)*h*.45).toFixed(1),2.1,R);}).join('');
  const densite=svg(206,r(0,0,340,206,'#FBFAFF')+[['moyenne','française',60,105],['limite de la','faible densité',170,30],['l’exemple','du cours',280,20]].map(([a,b,x,n])=>tx(x,14,a,11.5)+tx(x,28,b,11.5)+tx(x,152,`${n} hab./km²`,12.5,R)).join('')+semis(10,36,15,7,1)+semis(120,36,6,5,200)+semis(230,36,5,4,300)+pil(6,164,328,38,'#EEEAF7')+tx(170,180,'densité = population ÷ superficie',12)+tx(170,196,'120 000 ÷ 6 000 = 20 hab./km²',12),'Trois carrés d’un kilomètre carré avec cent cinq, trente et vingt points');

  const village=svg(232,r(0,0,340,232,'#DDEFFA')+p('M0 128L58 40L96 88L160 14L232 100L282 50L340 112V232H0Z','#9AA9B5',S)+p('M160 14L136 42L148 40L158 52L170 40L184 43Z','#fff')+p('M58 40L44 61L54 58L62 66L72 58Z','#fff')+p('M0 140Q90 112 180 138T340 130V232H0Z','#9CC57C',S)
    +lig('M172 44Q186 70 176 92T196 128','#fff',7)+lig('M214 130L172 36','#4A4036',1.5)+[[204,108],[190,76]].map(([x,y])=>lig(`M${x} ${y}v8`,'#4A4036',1.5)+r(x-5,y+8,10,6,R)).join('')
    +lig('M96 138Q70 120 84 104T72 82','#7A5230',2.5,'stroke-dasharray="5 4"')
    +[[10,182],[26,188],[300,150],[320,158]].map(a=>arbre(...a)).join('')+maison(118,166,28,20)+maison(156,160,24,18)+maison(190,170,26,18)+r(232,160,42,28,'#F3DFC0',S)+p('M228 160L253 144L278 160Z','#8A5A44',S)+r(248,174,10,14,'#6B4A2B')
    +[[56,192],[80,202],[44,210]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="10" ry="6" fill="#F4EFE4" ${S}/>`+rond(x+11,y-4,4,'#8A5F36',S)+lig(`M${x-5} ${y+6}v6M${x+5} ${y+6}v6`,'#4A4036',2)).join('')
    +lig('M0 222H340','#8B8C94',10)+lig('M4 222H336','#fff',1.5,'stroke-dasharray="9 8"')
    +num(1,218,82)+num(2,58,112)+num(3,104,194)+num(4,132,142)+num(5,290,178)+num(6,200,212),'Un village de montagne : station de ski, sentier, élevage, maisons, école, route');

  // ═══ 4. Aménager ═══
  const MINI=(x,y)=>`<g transform="translate(${x} ${y}) scale(.4)">${p(FRANCE,'#EFE8D2','stroke="#8B8376" stroke-width="2"')}</g>`,pm=(x,y,a,b)=>[+(x+((a+5.6)*14.455+8)*.4).toFixed(1),+(y+((51.4-b)*21+6)*.4).toFixed(1)];
  const echelles=svg(194,[['nationale',2],['régionale',116],['locale',230]].map(([s,x])=>pil(x,2,108,190,'#F3F6FB')+tx(x+54,19,'échelle '+s,11.3,R)).join('')
    +MINI(5,32)+[[2.35,48.86,6],[4.85,45.75,4.5],[1.44,43.6,4.5]].map(([a,b,k])=>rond(...pm(5,32,a,b),k,V,'stroke="#fff"')).join('')+[[3.4,50.1],[6.2,48.7],[2.9,45.4],[3.5,47.2]].map(([a,b])=>{const q=pm(5,32,a,b);return r(q[0]-5,q[1]-4,10,8,'#E0A08A',`stroke="${R}"`);}).join('')
    +r(122,30,96,94,'#DCE6C6',S)+lig('M170 76L136 46M170 76L206 54M170 76L142 110M170 76L204 108','#8B8C94',2)+rond(170,76,17,V,'stroke="#fff" stroke-width="2"')+[[136,46],[206,54],[142,110],[204,108]].map(([x,y])=>rond(x,y,5,'#E0A08A',`stroke="${R}"`)).join('')
    +r(236,30,96,94,'#E9E4DA',S)+lig('M284 30V124','#fff',5)+maison(244,62,26,20,'#F3DFC0','#2F6239')+arbre(278,72)+maison(244,104,26,16,'#F3DFC0','#2F6239')+[[292,56],[312,56],[292,112],[312,112]].map(([x,y])=>r(x,y-22,15,26,'#E0A08A',`stroke="${R}"`)+[0,1,2].map(j=>lig(`M${x+3} ${y-17+j*7}h9`,'#fff',2)).join('')).join('')
    +lignes(56,144,['métropoles','dynamiques'],10.8,V)+lignes(56,172,['territoires','en difficulté'],10.8,R)+lignes(170,144,['une','métropole'],10.8,V)+lignes(170,172,['des petites','villes'],10.8,R)+lignes(284,144,['quartiers','riches'],10.8,V)+lignes(284,172,['quartiers','prioritaires'],10.8,R),'Trois échelles d’inégalités : nationale, régionale, locale');

  const acteurs=svg(262,[['Union européenne','fonds FEDER','#DCE7F4',B],['État','LGV, autoroutes, ANCT','#F1E6F5',M],['Région','transports régionaux, lycées','#E4F3DC',V],['Département','collèges, routes, aides sociales','#FFF0CC',O],['Communes et intercommunalités','urbanisme, écoles primaires','#F7E3DC','#8A3A2A']].map(([a,b,f,c],i)=>pil(3+i*11,3+i*42,334-i*22,256-i*50,f,c)+tx(170,21+i*42,a,13,c)+tx(170,35+i*42,b,11)).join(''),'Cinq acteurs publics emboîtés : Union européenne, État, région, département, communes');

  const lgv=svg(246,r(0,0,340,118,'#E4E8D4')+lig('M40 46H300','#fff',8)+lig('M40 46H300',R,4)+rond(40,46,13,N,'stroke="#fff" stroke-width="2"')+rond(300,46,13,V,'stroke="#fff" stroke-width="2"')+tx(44,24,'Paris',12.5)+tx(296,24,'Bordeaux',12.5)+txh(170,34,'LGV : un peu plus de 2 heures',12,R)
      +[[110,86],[190,92]].map(([x,y])=>rond(x,y,6,'#A9A6B3',S)).join('')+lig('M190 92L292 56','#4A4036',2,'stroke-dasharray="5 4"')+tx(150,112,'villes non desservies',11.5,G)+txh(252,86,'TER',11.5)
      +r(0,118,340,128,'#FBFAFF')+boite(4,126,162,112,'#E4F3DC',V,['La métropole desservie','devient plus attractive :','habitants, entreprises,','quartier d’affaires','autour de la gare'],12.3,11)+boite(174,126,162,112,'#FBE3E0',R,['Les autres villes','peuvent se sentir oubliées.','Les régions financent','les TER et les','petites lignes.'],12.3,11),'Une ligne à grande vitesse relie Paris et Bordeaux ; deux villes ne sont pas desservies');

  // ═══ 5. Outre-mer ═══
  const D='#B3261E',C2='#1F4F7A';
  const pt=(a,b,c)=>c===D?rond(...xy(a,b),3.6,D,'stroke="#fff"'):r(xy(a,b)[0]-3,xy(a,b)[1]-3,6,6,c,'stroke="#fff"');
  const ultra=svg(256,r(0,0,340,160,'#CFE6F4')+terre({})+`<path d="${GUYANE}" fill="${D}"/><path d="${HEXA}" fill="${N}"/>`+[[-53.2,4],[55.5,-21.1],[45.2,-12.8]].map(([a,b])=>pt(a,b,D)).join('')+[[-149.5,-17.6],[-56.3,46.9],[-176.2,-13.3]].map(([a,b])=>pt(a,b,C2)).join('')+pt(165.5,-21.3,O)+pt(69.5,-49.3,G)
    +nom(xy,'métropole',28,52.5,10.5)+nom(xy,'Guyane',-46,5.5,10.5,N,0,0,'start')+nom(xy,'Saint-Pierre-et-Miquelon',-50,38,10.5,N,-8,0,'start')+nom(xy,'La Réunion',60,-21,10.5,N,0,0,'start')+nom(xy,'Mayotte',49,-10,10.5,N,0,0,'start')+nom(xy,'Polynésie fr.',-143,-27,10.5)+nom(xy,'Wallis-et-Futuna',-178,-4,10.5,N,0,0,'start')+nom(xy,'Nouvelle-',150,-29,10.5)+nom(xy,'Calédonie',150,-39,10.5)+nom(xy,'TAAF',90,-49,10.5)
    +r(...xy(-66,20),11.4,7.4,'none',`stroke="${R}" stroke-width="1.5"`)+nom(xy,'Antilles',-71,17,10.5,R,0,0,'end')
    +r(0,160,340,96,'#FCFBFF')+lig(`M${xy(-66,20)[0]} ${xy(-66,20)[1]+7.4}L120 168M${xy(-66,20)[0]+11.4} ${xy(-66,20)[1]+7.4}L332 168`,R,1,'stroke-dasharray="3 3"')+lignes(58,204,['Zoom sur','les Antilles'],12,R)
    +vign(120,168,212,82,[-70,19.6,-52],'')+[['Guadeloupe',16.2,-61.5,D],['Martinique',14.6,-61,D],['Saint-Martin',18.1,-63.1,C2],['Saint-Barthélemy',17.8,-62.5,C2]].map(([s,la,lo,c])=>{const x=120+(lo+70)*11.78,y=168+(19.6-la)*13.9;return (c===D?rond(x.toFixed(1),y.toFixed(1),4,D,'stroke="#fff"'):r((x-3).toFixed(1),(y-3).toFixed(1),6,6,c,'stroke="#fff"'))+txh(+(x+(s==='Saint-Martin'?-7:8)).toFixed(1),+(y+4).toFixed(1),s,10.8,N,s==='Saint-Martin'?'end':'start');}).join(''),'Planisphère des territoires ultramarins français, avec un zoom sur les Antilles')
    +`<div class="illu-cles"><span><i style="background:${D};border-radius:50%"></i>5 DROM</span><span><i style="background:${C2};border-radius:0"></i>COM</span><span><i style="background:${O};border-radius:0"></i>Nouvelle-Calédonie (statut particulier)</span><span><i style="background:${G};border-radius:0"></i>TAAF (sans habitants permanents)</span></div>`;

  const ile=svg(226,r(0,0,340,226,'#DDEFFA')+r(0,150,340,76,'#5FA3D3')+p('M64 156Q104 142 136 66L144 58H166L176 68Q206 140 262 156Z','#6FA86B',S)+p('M136 66L144 58H166L176 68Q166 76 156 70T136 66Z','#5A4A44',S)+p('M150 62Q148 88 158 108Q164 90 161 62Z','#E8743B')+[[150,46,9],[160,36,12],[150,24,10]].map(([x,y,a])=>rond(x,y,a,'#B5B2BC')).join('')
    +lig('M296 46a14 14 0 1 0 -14 14M296 46q4 18 -16 24M268 46q-6 -18 16 -24',B,4)+rond(282,46,4,B)
    +p('M84 156Q160 176 244 156V162Q160 184 84 162Z','#F5E0A6',S)+[[88,190],[108,196],[130,199],[154,200],[178,199],[202,196],[224,190]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="4" fill="#E8917A" ${S}/>`).join('')
    +maison(200,140,18,12)+maison(224,142,18,12)+arbre(102,134)+arbre(116,128)+arbre(92,142)
    +p('M4 186H52L60 194L52 202H4Z','#8C3B33',S)+[12,24,36].map(x=>r(x,176,10,10,'#D99A2B',S)).join('')+fleche(62,182,92,170,N,0,2.5)
    +num(1,186,48)+num(2,310,70)+num(3,30,162)+num(4,116,106)+num(5,274,196)+num(6,274,170),'Une île volcanique : volcan et cyclone, cargo, forêt, récifs coralliens, plage');

  const zee=svg(238,r(0,0,340,112,'#DDEFFA')+p('M0 112V34Q40 34 62 56V112Z','#D9BE86',S)+r(62,56,278,56,'#5FA3D3')+r(62,56,188,56,'#2F7FB8')+p('M62 56Q90 92 130 98T340 102V112H62Z','#B89A6A',S)+lig('M250 22V104',R,2,'stroke-dasharray="6 4"')+fleche(154,38,66,38,N,0,2)+fleche(154,38,246,38,N,0,2)+tx(156,18,'ZEE : 200 milles marins',12.5,B)+tx(156,31,'(environ 370 km)',10.5)+tx(28,80,'côte',11.5)+tx(296,42,'au-delà :',11)+tx(296,80,'haute mer',11.5,'#fff')+lignes(150,72,['pêche, énergie, minerais'],11.5,'#fff')
    +r(0,112,340,126,'#FBFAFF')+tx(170,134,'La ZEE française : environ 10 millions de km²',12.3)+[...Array(10)].map((_,i)=>r(12+i*32,146,28,34,i?'#2F7FB8':'#E0A93A',S)).join('')+lig('M12 188H40',O,2)+tx(12,204,'métropole :',11,O,'start')+tx(12,218,'moins de 10 %',11,O,'start')+lig('M44 188H328',B,2)+tx(200,204,'autour des outre-mer : plus de 90 %',12,B),'En haut, coupe d’une zone économique exclusive de 200 milles marins ; en bas, dix cases dont neuf pour les outre-mer');

  // ═══ 6. Union européenne ═══
  const ZU=[-25,70,36,33.5],E1=['Germany','Italy','Belgium','Netherlands','Luxembourg','Spain','Portugal','Austria','Finland','Greece','Slovenia','Slovakia','Estonia','Latvia','Lithuania','Croatia','Bulgaria'],E2=['Sweden','Denmark','Poland','Czechia','Hungary','Romania'],E3=['Ireland','Cyprus'],E4=['Norway','Iceland','Switzerland'];
  const CU=['#2F5F95','#8FB3DB','#E0A93A','#B7D3A0'];
  const ue=zone(ZU,{[CU[0]]:E1,[CU[1]]:E2,[CU[2]]:E3,[CU[3]]:E4},pos=>dansZone(ZU,pays(HEXA,CU[0]))
    +[[1,2.4,46.7],[1,10.2,51.2],[1,12.6,42.6],[1,-3.7,40],[1,26,62.5],[1,22,39.4],[2,15,61],[2,19.3,52],[2,25,45.9],[2,9.3,56.1],[2,15.3,49.8],[2,19.4,47],[1,25.3,42.7],[1,14,47.5],[1,25.5,57.5],[3,-11,53.6],[3,33.1,35.1],[4,9,61.5],[4,-18.7,65],[4,8.2,46.8]].map(([n,a,b])=>n7(n,...pos(a,b))).join(''),'Carte : pays de l’Union européenne, de l’espace Schengen et de la zone euro');

  const ens=svg(252,r(0,0,340,252,'#FBFAFF')+r(6,30,238,216,'#DCE7F4',`rx="14" stroke="${B}" stroke-width="2.5"`)+r(92,46,242,192,'#B7D3A0',`rx="14" stroke="${V}" stroke-width="2.5" fill-opacity=".55"`)+r(14,136,222,94,'#F3D37A',`rx="14" stroke="${O}" stroke-width="2.5" fill-opacity=".75"`)
    +tx(14,22,'Union européenne : 27',12.5,B,'start')+tx(334,22,'Schengen',12.5,V,'end')+tx(54,154,'zone euro',12,O)+tx(54,168,'21 pays',12,O)
    +lignes(168,66,['6 pays','Suède, Danemark,','Pologne, Tchéquie,','Hongrie, Roumanie'],11.3)+lignes(168,166,['19 pays','France, Allemagne,','Espagne, Italie…'],11.5)+lignes(52,194,['2 pays','Irlande,','Chypre'],11.3)+lignes(289,104,['hors UE','Suisse,','Norvège,','Islande,','Liechtenstein'],11),'Trois ensembles qui se recoupent : Union européenne, espace Schengen, zone euro');

  const ZM=[-8,56,19,42.5];
  const megalo=zone(ZM,{'#E9E1CB':['United Kingdom','Ireland','Belgium','Netherlands','Luxembourg','Germany','Switzerland','Italy','Austria','Spain','Denmark','Czechia','Poland','Slovenia','Croatia','Slovakia','Hungary']},pos=>dansZone(ZM,pays(HEXA,'#E9E1CB'))+lig(trace([[-.5,51.9],[1.5,51.5],[4.3,51.3],[6.8,50.6],[8.2,49.4],[8,47.8],[8.8,46.4],[9.2,45.4]],pos),'#E8743B',36,'opacity=".5"')
    +[['Londres',-.1,51.5,-26,-10,0],['Rotterdam',4.5,51.9,4,-14,1],['Bruxelles',4.35,50.85,-34,10,2],['Luxembourg',6.1,49.6,-20,33,2],['Francfort',8.7,50.1,36,-2,2],['Strasbourg',7.75,48.58,40,4,2],['Milan',9.2,45.5,26,6,0],['Paris',2.35,48.86,-22,6,0]].map(([s,a,b,dx,dy,k])=>(k===1?carre(pos(a,b),5):k===2?etoile(pos(a,b),7.5,B):rond(...pos(a,b),5,N,'stroke="#fff" stroke-width="1.3"'))+nom(pos,s,a,b,11,N,dx,dy)).join('')
    +lig(`M${pos(6.1,49.6)[0]} ${pos(6.1,49.6)[1]+7}l-8 16`,N,1)+nom(pos,'mer du Nord',3.2,54.6,11,B)+fleche(...pos(14,51.6),...pos(18,51.6),G,0,2.5)+nom(pos,'périphérie est',15.6,52.5,11,G)+fleche(...pos(-.5,45),...pos(-2.5,43.3),G,0,2.5)+nom(pos,'périphérie sud',-.5,45.6,11,G),'Carte de la mégalopole européenne de Londres à Milan, avec les villes des institutions et Rotterdam')
    +`<div class="illu-cles"><span><i style="background:#F0B08F"></i>mégalopole européenne</span><span><i style="background:${N};border-radius:50%"></i>métropole</span><span style="color:${B}">★ <span style="color:#333">siège d’institutions</span></span><span><i style="background:${N};border-radius:0"></i>premier port d’Europe</span></div>`;

  // ═══ 7. France et Europe dans le monde ═══
  const puissance=svg(250,r(0,0,340,250,'#FBFAFF')+[['Économique','#FFF0CC',O,['vers le 7e rang mondial','grandes firmes, luxe,','aéronautique'],4,4],['Diplomatique','#E3EEF8',B,['membre permanent','du Conseil de sécurité,','droit de veto, G7, G20'],176,4],['Militaire','#E9E7EC','#4A4650',['arme nucléaire,','opérations extérieures,','bases dans le monde'],4,124],['Culturelle','#F1E6F5',M,['plus de 300 millions','de francophones,','tourisme, gastronomie'],176,124]].map(([a,f,c,l,x,y])=>boite(x,y,160,74,f,c,[a,...l],13,11)).join('')
    +rond(170,101,30,N,'stroke="#fff" stroke-width="3"')+tx(170,106,'France',13,'#fff')+pil(4,208,332,38,'#FBE3E0',R)+tx(170,224,'Des limites : population modeste, dette,',11.5,R)+tx(170,239,'déficit commercial, influence en recul en Afrique',11.5,R),'Quatre formes de la puissance française autour de la France, et ses limites');

  const piece=(x,y,f,c,o='')=>r(x,y,150,86,f,`stroke="${c}" stroke-width="2" ${o}`);
  const puzzle=svg(216,r(0,0,340,216,'#FBFAFF')+piece(18,8,'#FFF0CC',O)+piece(172,8,'#E3EEF8',B)+piece(18,98,'#E4F3DC',V)+r(172,98,150,86,'#fff',`stroke="${R}" stroke-width="2" stroke-dasharray="7 5"`)
    +rond(170,50,11,'#FFF0CC',`stroke="${O}" stroke-width="2"`)+r(158,38,9.5,24,'#FFF0CC')+rond(92,96,11,'#E4F3DC',`stroke="${V}" stroke-width="2"`)+r(80,98.5,24,10,'#E4F3DC')
    +lignes(88,30,['Économie','450 millions de','consommateurs,','2e monnaie mondiale'],11.5)+lignes(250,30,['Normes','données (RGPD),','environnement,','chargeur universel'],11.5)+lignes(92,128,['Aide','premier donateur','d’aide au','développement'],11.5)+lignes(247,122,['Défense : il manque','une véritable armée','commune. Rôle','de l’OTAN'],11.5,R)+tx(170,206,'une puissance incomplète',13.5),'Puzzle de la puissance européenne : économie, normes, aide, et une pièce manquante, la défense commune');

  const flux=monde({'#2F5F95':[...E1,...E2,...E3]},`<path d="${HEXA}" fill="${R}"/>`+[[-4,49,-70,42,-10],[10,38,18,12,0],[22,48,100,38,-9],[-8,40,-44,-4,-6]].map(([a,b,c,d,k])=>{const q=xy(a,b),s=xy(c,d);return fleche(...q,...s,M,k,2.5)+fleche(s[0]+2,s[1]+7,q[0]+2,q[1]+7,O,-k,2.5);}).join('')
    +nom(xy,'Amérique',-98,42,11)+nom(xy,'Asie',104,50,12)+nom(xy,'Afrique',23,3,11)+nom(xy,'Amérique du Sud',-58,-14,10.5)+nom(xy,'Europe',16,61,11.5),'Planisphère : échanges dans les deux sens entre l’Europe et les autres continents')+cles([[M,'vers le monde'],[O,'vers l’Europe'],[R,'France'],['#2F5F95','autres pays de l’UE']]);

  // ═══ 8. Repères ═══
  const reperes=carteF(pos=>{const f=l=>lig(trace(l,pos),'#2F7FC0',3.5);
    return mont(pos(6.6,45.1),3)+mont(pos(6.5,44.3),2)+mont(pos(.7,42.85),6)+mont(pos(2.75,45),3)+mont(pos(6.2,46.75),2)+mont(pos(7,48.05),2)
      +f([[4.7,47.5],[4.1,48.3],[3.4,48.5],[2.8,48.4],[2.35,48.86],[1.7,49],[1.1,49.4],[.2,49.45]])+f([[4.2,44.85],[4,45.7],[3.9,46.3],[3.1,47],[2.9,47.5],[1.9,47.9],[.7,47.4],[-.5,47.35],[-1.55,47.2],[-2.1,47.28]])+f([[.7,42.85],[.6,43.1],[1.44,43.6],[.6,44.2],[-.57,44.84],[-1.05,45.55]])+f([[6.15,46.2],[5.7,45.7],[4.85,45.75],[4.8,44.9],[4.65,43.7],[4.8,43.35]])+f([[7.6,47.6],[7.6,48.1],[7.8,48.6],[8.2,48.97]])
      +[['Dunkerque',2.4,51.02,-36,2],['Le Havre',.15,49.5,-22,-14]].map(([s,a,b,dx,dy])=>carre(pos(a,b),4.5)+nom(pos,s,a,b,11,N,dx,dy)).join('')+carre(pos(4.95,43.42),4.5)
      +[['Paris',2.35,48.86,-22,8],['Lyon',4.85,45.75,-20,-7],['Marseille',5.37,43.3,14,13],['Toulouse',1.44,43.6,22,-13],['Bordeaux',-.57,44.84,-34,0],['Nantes',-1.55,47.2,-28,8],['Lille',3.06,50.63,22,2],['Strasbourg',7.75,48.58,-6,-12],['Nice',7.27,43.7,2,-13],['Rennes',-1.68,48.11,0,-13],['Montpellier',3.88,43.61,-14,14],['Grenoble',5.72,45.19,8,13]].map(([s,a,b,dx,dy])=>rond(...pos(a,b),s==='Paris'?6:4.2,s==='Paris'?R:N,'stroke="#fff" stroke-width="1.3"')+nom(pos,s,a,b,11,N,dx,dy)).join('')
      +[['Manche',-3.2,49.6],['mer du Nord',4.5,51.35],['océan',-4.2,46.1],['Atlantique',-4.2,45.55],['mer Méditerranée',5.2,42.35]].map(([s,a,b])=>nom(pos,s,a,b,11,B)).join('')
      +[[1,1.25,49.4],[2,.9,47.45],[3,.15,44.5],[4,4.7,44.5],[5,7.95,48.05],[6,7.35,45.5],[7,-.35,43],[8,2.75,45.55],[9,6.45,47.15],[10,6.65,48.45]].map(([n,a,b])=>n7(n,...pos(a,b))).join('');},'Carte de France : douze villes, cinq fleuves, cinq massifs, mers et ports')
    +`<div class="illu-cles"><span><i style="background:${N};border-radius:50%"></i>grande aire urbaine</span><span><i style="background:${N};border-radius:0"></i>grand port</span><span><i style="background:#2F7FC0"></i>fleuve</span><span style="color:#8A6A4C">▲ <span style="color:#333">massif</span></span></div>`;

  const figures=svg(186,[['De surface','des zones',2],['Ponctuels','des lieux',116],['Linéaires','axes et flux',230]].map(([a,b,x])=>pil(x,2,108,182,'#F3F6FB')+tx(x+54,20,a,12.5,R)+tx(x+54,35,b,11)).join('')
    +p('M14 50Q50 40 92 52Q104 76 80 92Q40 98 16 84Z','#C0583C',S)+r(18,110,76,38,'#F7E7B8',S)+haies(18,110,76,38,'#8C7A3C')+tx(56,172,'couleurs, hachures',10.8)
    +rond(146,64,11,N)+rond(192,64,6,N)+etoile([146,106],13,R)+r(182,96,20,20,B)+p('M136 148L146 130L156 148Z',V)+p('M192 128L203 139L192 150L181 139Z',M)+tx(170,172,'points, symboles',10.8)
    +lig('M244 58H324','#C0504D',5)+lig('M244 78H324',N,2,'stroke-dasharray="6 5"')+fleche(244,104,324,104,M,0,3)+fleche(244,136,324,136,M,0,7)+tx(284,172,'traits, flèches',10.8),'Trois familles de figurés : de surface, ponctuels, linéaires');

  const croquis=svg(372,r(0,0,340,372,'#fff')+tx(170,17,'Une aire urbaine qui s’étend',13.5)+r(4,26,332,156,'#E4ECD6',S)+`<ellipse cx="170" cy="104" rx="140" ry="70" fill="#F3D9A4" ${S}/><ellipse cx="170" cy="104" rx="62" ry="38" fill="#C0583C" ${S}/>`
    +lig('M5 92L335 120','#fff',6)+lig('M5 92L335 120',N,3)+lig('M170 27V181','#8B8790',3,'stroke-dasharray="7 4"')+[[-.75,-.5],[.75,-.5],[.75,.55],[-.75,.55]].map(([a,b])=>fleche(170+a*112,104+b*84,170+a*158,104+b*122,'#8A4A00',0,4)).join('')+etoile([186,92],9,'#FFE067')+r(122,128,12,12,'#4A4650','stroke="#fff"')+r(206,124,12,12,'#4A4650','stroke="#fff"')+fleche(44,122,112,122,M,0,3)+fleche(112,132,44,132,M,0,3)
    +[['1. Une ville qui s’étend',200],['2. Des activités',272],['3. Une ville connectée',326]].map(([s,y])=>tx(8,y,s,12.5,R,'start')).join('')
    +r(12,208,24,13,'#C0583C',S)+tx(44,219,'pôle urbain',11.3,N,'start')+r(168,208,24,13,'#F3D9A4',S)+tx(200,219,'couronne périurbaine',11.3,N,'start')+fleche(11,240,37,240,'#8A4A00',0,4)+tx(44,244,'front d’urbanisation',11.3,N,'start')
    +r(14,280,20,16,'#C0583C')+etoile([24,288],8,'#FFE067')+tx(44,292,'centre d’affaires',11.3,N,'start')+r(174,282,12,12,'#4A4650')+tx(200,292,'zone d’activités',11.3,N,'start')
    +lig('M12 340H36',N,3)+tx(44,344,'autoroute',11.3,N,'start')+lig('M168 340H192','#8B8790',3,'stroke-dasharray="7 4"')+tx(200,344,'voie ferrée',11.3,N,'start')+fleche(11,360,37,360,M,0,3)+tx(44,364,'mobilités pendulaires',11.3,N,'start'),'Croquis d’une aire urbaine avec titre et légende organisée en trois parties');

  // ── Rattachement aux chapitres ──
  const f=(id,titre,avant,dessin,plus={})=>({id:'geo-3e-'+id,titre,avant,svg:dessin,...plus});
  return {
    urbain:[
      f('dix-habitants','Une population très urbaine','Le vocabulaire',dix),
      f('aire','Une aire d’attraction vue du dessus','Pourquoi la ville',aire,{legende:['La ville-centre','La banlieue : avec la ville-centre, elle forme le pôle','La couronne : l’espace périurbain','Les mobilités pendulaires, le long des axes','L’étalement urbain sur les campagnes'],note:'Schéma simplifié.'}),
      f('metropoles','Paris et les grandes métropoles','Des inégalités',metro,{note:'Carte simplifiée. Cercles : deux catégories seulement, sans proportion exacte.'})],
    productifs:[
      f('secteurs','Trois emplois sur quatre dans les services','Les espaces agricoles',secteurs),
      f('espaces-productifs','Les espaces productifs de la France','Des espaces productifs ouverts',prod,{legende:['Grandes cultures de céréales (Bassin parisien)','Élevage intensif (Bretagne)','Grands vignobles : Champagne, Bourgogne, Bordelais','Anciennes régions industrielles','Tourisme de montagne (Alpes)'],note:'Croquis simplifié : les limites des zones sont approximatives.'}),
      f('zip','Une zone industrialo-portuaire : Dunkerque','Un exemple : la zone',zip,{legende:['Navires : matières premières importées','Aciérie','Terminal méthanier','Usine de batteries électriques','Axes vers l’intérieur'],note:'Schéma simplifié, sans échelle.'})],
    faibledensite:[
      f('carte','Où sont les espaces de faible densité ?','Des difficultés',diago,{note:'Carte simplifiée. La Guyane n’est pas à la même échelle.'}),
      f('village','Un village de montagne entre atouts et besoins','Un exemple : un village',village,{legende:['Station de ski, menacée par le manque de neige','Randonnée l’été','Élevage et fromage','Logements : habitants, télétravailleurs, résidences secondaires','École : un service à maintenir','Une seule route : l’enclavement']}),
      f('densites','Voir une densité','Calculer une densité',densite,{note:'Chaque carré représente 1 km² et chaque point 1 habitant.'})],
    amenager:[
      f('echelles','Des inégalités à trois échelles','Les acteurs',echelles,{note:'En vert et en grand : les espaces favorisés. En rouge : les espaces en difficulté. Exemples schématiques.'}),
      f('acteurs','Qui aménage ? Des acteurs emboîtés','Des exemples',acteurs,{note:'S’y ajoutent les entreprises, les citoyens et les associations.'}),
      f('lgv','Une ligne à grande vitesse, deux effets','Les mots-clés',lgv,{note:'Schéma simplifié : les deux villes non desservies ne sont pas des villes réelles.'})],
    outremer:[
      f('ultramarins','Les territoires ultramarins dans le monde','Des contraintes',ultra,{note:'Les points sont beaucoup plus gros que les îles. Une partie des îles des Antilles n’est pas dessinée.'}),
      f('ile','Une île entre contraintes et atouts','Des atouts',ile,{legende:['Contrainte : le volcan','Contrainte : le cyclone','Contrainte : l’éloignement, les produits importés chers','Atout : la biodiversité des forêts','Atout : les récifs coralliens','Atout : le tourisme'],note:'Île imaginaire, inspirée des Antilles et de La Réunion.'}),
      f('zee','Une immense zone économique exclusive','Des aménagements',zee)],
    ue:[
      f('ensembles','UE, Schengen, zone euro : trois ensembles différents','Un territoire de référence',ens,{note:'19 + 6 + 2 = 27 pays dans l’UE ; 19 + 2 = 21 pays dans la zone euro. Situation en 2026.'}),
      f('carte-ue','Qui est dans quoi ?','Un territoire de référence',ue+cles([[CU[0],'1&nbsp;: UE, Schengen et euro'],[CU[1],'2&nbsp;: UE et Schengen, sans l’euro'],[CU[2],'3&nbsp;: UE et euro, sans Schengen'],[CU[3],'4&nbsp;: Schengen, hors UE']]),{note:'Situation en 2026. Malte (UE, Schengen et euro) et le Liechtenstein (Schengen) sont trop petits pour être dessinés.'}),
      f('megalopole','Un centre et des périphéries','Un territoire inégal',megalo,{note:'Tracé simplifié.'})],
    francemonde:[
      f('puissance','Les quatre visages de la puissance française','Des limites',puissance),
      f('puzzle','L’Union européenne, un puzzle incomplet','La France et l',puzzle),
      f('flux','Des échanges dans les deux sens','La France et l',flux,{note:'Marchandises, informations, touristes, étudiants, migrants. Flèches schématiques, sans proportion.'})],
    reperesgeo:[
      f('france','Les repères en France','Les repères en Europe',reperes,{legende:['La Seine','La Loire','La Garonne','Le Rhône','Le Rhin','Les Alpes','Les Pyrénées','Le Massif central','Le Jura','Les Vosges'],note:'Le carré près de Marseille est le port de Marseille-Fos.'}),
      f('figures','Trois familles de figurés','Exemple de légende',figures),
      f('croquis','Un croquis avec sa légende organisée','Exemple de légende',croquis)]
  };
})();
