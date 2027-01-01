// Illustrations des cours d'histoire 5e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['histoire-5e']=(function(){
  const {svg,r,p,num,S,arbre,maison,eglise,creneaux,tour,sillons,fleche,xy,terre}=ILLU;

  // ── Outils du fichier ──
  const N='#2B2B3A',R='#B3261E',V='#2F6239',B='#1F4F7A',O='#7A5A08',L='#5B3E8C';
  const rose='#FBE9E4',vert='#E6F2E1',bleu='#E3EEF8',jaune='#FFF3D1',lilas='#EEEAF7',gris='#F6F5FB';
  const tx=(x,y,s,f=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}">${s}</text>`;
  const txh=(x,y,s,f=10.5,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${c}" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  const lignes=(x,y,l,f=11,c=N,a)=>l.map((s,i)=>tx(x,y+i*(f+2.5),s,f,c,a)).join('');
  const lig=(d,c,e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const pil=(x,y,w,h,f,c)=>r(x,y,w,h,f,`rx="9"${c?` stroke="${c}" stroke-width="1.5"`:''}`);
  const boite=(x,y,w,l,f='#fff',c='#8B8376',ct=N,t=11)=>pil(x,y,w,l.length*(t+2.5)+11,f,c)+lignes(x+w/2,y+t+5,l,t,ct);
  const n7=(n,x,y)=>`<circle cx="${x}" cy="${y}" r="7.5" fill="#fff" stroke="${R}" stroke-width="1.6"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${R}">${n}</text>`;
  const gens=(x,y,c,k=1)=>rond(x,y-28*k,5.5*k,c)+p(`M${x-8*k} ${y}V${y-13*k}Q${x-8*k} ${y-20*k} ${x} ${y-20*k}Q${x+8*k} ${y-20*k} ${x+8*k} ${y-13*k}V${y}Z`,c);
  const cles=l=>`<div class="illu-cles">${l.map(([c,s])=>`<span><i style="background:${c}"></i>${s}</span>`).join('')}</div>`;

  // Carte sans frontières actuelles : chaque région [couleur, points] est découpée par les côtes.
  const carte=(id,[lonO,latN,lonE,latS],regs,dessus,alt,zones={})=>{
    const [x0,y0]=xy(lonO,latN),[x1,y1]=xy(lonE,latS),k=340/(x1-x0),h=Math.round((y1-y0)*k);
    const pos=(a,b)=>{const q=xy(a,b);return [+((q[0]-x0)*k).toFixed(1),+((q[1]-y0)*k).toFixed(1)];};
    const reg=([c,pts,o=''])=>p('M'+pts.map(a=>xy(...a).join(' ')).join('L')+'Z',c,o);
    return svg(h,`<defs><clipPath id="histoire-5e-${id}"><use href="#carte-terre"/></clipPath></defs>`+r(0,0,340,h,'#CFE6F4')+`<g transform="scale(${k.toFixed(3)}) translate(${-x0} ${-y0})">${terre(zones,'#E9E4D6').replace(/stroke-width="\.3"/g,`stroke-width="${(.5/k).toFixed(3)}"`)}<g clip-path="url(#histoire-5e-${id})">${regs.map(reg).join('')}</g></g>`+dessus(pos),alt);};
  const fr=(id,regs,dessus,alt)=>ILLU.france(pos=>`<defs><clipPath id="histoire-5e-${id}"><path d="${FRANCE}" transform="translate(50 0)"/></clipPath></defs><g clip-path="url(#histoire-5e-${id})">${regs.map(([c,pts,o=''])=>p('M'+pts.map(a=>pos(...a).join(' ')).join('L')+'Z',c,o)).join('')}</g>`+dessus(pos),alt,'#EFEADB');
  const pt=([x,y],c=N)=>rond(x,y,3.2,c,'stroke="#fff"');
  const ville=(q,s,dx,dy,a='start',f=10.5,c=N)=>pt(q)+txh(q[0]+dx,q[1]+dy,s,f,c,a);
  // Numéro relié par un trait au point exact.
  const nl=(n,q,dx,dy)=>lig(`M${q.join(' ')}l${dx} ${dy}`,N,1)+pt(q)+n7(n,q[0]+dx,q[1]+dy);
  const trait=(pts,pos,c,e=2.5,o='')=>{const q=pts.map(a=>pos(...a)),n=q.length;return lig('M'+q.slice(0,-1).map(a=>a.join(' ')).join('L'),c,e,o)+fleche(...q[n-2],...q[n-1],c,0,e,o);};
  const hach=(pos,pts)=>'M'+pts.map(a=>pos(...a).join(' ')).join('L')+'Z';

  // ═══ 1. Byzance et Carolingiens ═══
  const X1=a=>+(14+(a-300)/1200*312).toFixed(1);
  const frise1=svg(168,r(0,0,340,168,gris)
    +r(X1(300),46,X1(395)-X1(300),76,'#D9A7A0')+r(X1(395),46,X1(1453)-X1(395),34,'#C9B3E0')+r(X1(395),88,X1(476)-X1(395),34,'#F0C98A')+r(X1(751),88,X1(843)-X1(751),34,'#9CC3E6')
    +tx(124,67,'Empire d’Orient (byzantin)',12)+tx(64,108,'Occident',11,N,'start')+tx(162,104,'Empire de',11,B,'start')+tx(162,117,'Charlemagne',11,B,'start')
    +[[395,46,122],[476,88,122],[800,80,122],[843,88,122],[1054,46,80],[1204,46,80],[1453,46,80]].map(([a,b,c])=>lig(`M${X1(a)} ${b}V${c}`,R,2)).join('')
    +lig('M14 132H326',N,2)+[400,600,800,1000,1200,1400].map(a=>lig(`M${X1(a)} 129V135`,N,2)+tx(X1(a),148,a,11)).join('')+tx(170,163,'(années)',10)
    +[[1,395,34],[5,1054,34],[6,1204,34],[7,1453,34],[2,476,80],[3,800,86],[4,843,126]].map(([n,a,y])=>n7(n,X1(a),y)).join(''),
    'Frise de 300 à 1500 : l’Empire d’Occident s’arrête en 476, l’Empire byzantin en 1453');

  const deuxEmpires=carte('byz',[-12,58,46,31],[
    ['#9CC3E6',[[-2,43.4],[-.5,42.5],[.8,41.4],[3.5,41],[7,42.8],[10,42.6],[12,41.2],[14.3,42],[13.8,43.9],[12.6,45],[14,45.4],[16,46.5],[16.5,48],[13.5,49],[12,50.5],[11.5,52],[11,53.8],[9.5,54.8],[7,55],[2,52],[-2.4,50.2],[-1.7,48.5],[-1.6,47.3],[-4,46.5]]],
    ['#C9B3E0',[[22,34.5],[20.5,38.5],[20,40],[22,40.5],[24,41.2],[27,42.4],[29,43],[42,42],[41,40],[39,38.3],[36,36.6],[34,35.8],[27,34]]],
    ['#C9B3E0',[[12,39],[12,36],[15.5,36],[17.6,39],[16.4,40.1],[15.4,39.6]]]],
    pos=>ville(pos(6.1,50.8),'Aix-la-Chapelle',6,-4)+ville(pos(12.5,41.9),'Rome',-6,11,'end')+ville(pos(29,41),'Constantinople',-3,-8,'middle')
      +txh(...pos(3.5,46.6),'Empire',11.5,B)+txh(pos(3.5,46.6)[0],pos(3.5,46.6)[1]+13,'carolingien',11.5,B)+txh(...pos(33,38.7),'Empire',11.5,L)+txh(pos(33,38.7)[0],pos(33,38.7)[1]+13,'byzantin',11.5,L)+txh(...pos(20.5,34),'mer Méditerranée',10.5,B),
    'Carte : l’Empire carolingien autour d’Aix-la-Chapelle et l’Empire byzantin autour de Constantinople');

  const missi=svg(206,r(0,0,340,206,gris)
    +boite(90,8,160,['Charlemagne','à Aix-la-Chapelle'],'#F3CE73',O,N,12)
    +boite(6,140,118,['Les comtes','gouvernent','les comtés'],'#DCEBC8',V)+boite(196,112,138,['Les missi dominici','« envoyés du maître »'],bleu,B)
    +gens(242,190,B)+gens(284,190,'#5A5560')+tx(242,203,'un laïc',10.5)+tx(284,203,'un clerc',10.5)
    +fleche(126,48,70,138,V,0,3)+fleche(214,48,264,110,B,0,3)+fleche(194,164,127,164,R,0,3)
    +lignes(88,84,['capitulaires','(ses décisions)'],10.5,V,'end')+tx(248,76,'il envoie',11,B,'start')+tx(162,156,'contrôlent',11,R),
    'Charlemagne envoie ses capitulaires aux comtes et fait contrôler les comtes par les missi dominici');

  // ═══ 2. Islam ═══
  const piliers=svg(184,r(0,0,340,184,gris)+p('M6 50L170 8L334 50Z','#E9D5A0',S)+tx(170,40,'croire en un Dieu unique',12)+r(6,50,328,12,'#D9BF7E',S)
    +[['profession','de foi'],['prière'],['aumône'],['jeûne'],['pèlerinage']].map((l,i)=>{const x=10+i*65;return r(x+2,70,56,84,'#F5EBCF',S)+r(x,62,60,8,'#E2CB91',S)+r(x,154,60,8,'#E2CB91',S)+n7(i+1,x+30,88)+lignes(x+30,l.length>1?114:120,l,10);}).join('')
    +r(2,162,336,12,'#D9BF7E',S),'Les cinq piliers de l’islam dessinés comme cinq colonnes');

  const conquetes=carte('isl',[-20,53,76,9],[
    ['#A9D19B',[[-12,36],[-10,41.8],[-5,42.7],[0,42.7],[3,43.8],[5,41],[0,37.5],[3,38.5],[11,38.5],[12,34.5],[20,33.5],[30,33],[33.5,32.5],[35,36.5],[37,37],[42,38.5],[44,42],[49,42],[50,38],[54,37.2],[56,41],[62,43],[70,42],[71,37],[67,34],[68,23],[60,24],[57,26.5],[48,30],[44,30],[38,31],[34.5,29.5],[35,25],[33,23.5],[25,27],[12,29],[0,30],[-12,28]]],
    ['#4F9A5B',[[34.5,29.5],[38,31],[44,30],[48,30],[52,27],[57,26.5],[61,22.5],[52,11],[42.5,12],[38,20]]]],
    pos=>trait([[39,31.5],[41,36.5]],pos,R,2.5)+trait([[31,31.3],[17,31.4]],pos,R,2.5)+trait([[11,33.5],[-3,33.5]],pos,R,2.5)+trait([[-6,34.6],[-5.5,40]],pos,R,2.5)+trait([[47,32],[59,35]],pos,R,2.5)
      +[[1,39.8,21.4,-13,6],[2,39.6,24.5,13,-3],[3,36.3,33.5,-13,-6],[4,44.4,33.3,10,-11],[5,-4.8,37.9,13,2],[6,.3,46.6,13,-6]].map(([n,a,b,c,d])=>nl(n,pos(a,b),c,d)).join('')
      +txh(...pos(48,20.5),'Arabie',11.5)+txh(...pos(58,31.3),'Perse',10.5)+txh(...pos(29,26.6),'Égypte',10.5),
    'Carte des conquêtes musulmanes, de l’Arabie jusqu’à l’Espagne et à la Perse');

  const contacts=carte('ctc',[-11,53,42,29],[],
    pos=>trait([[3.1,45.8],[13,46.3],[20,44],[29,41],[36,37],[35.3,32.6]],pos,R,3)+trait([[-4.5,42.8],[-4.1,40.6]],pos,R,3)+trait([[-3.9,39.3],[-3.6,37.8]],pos,R,3)
      +lig('M'+[[9,44],[10.5,41],[11.5,38.3],[15.5,35.8],[24,34],[33.5,33]].map(a=>pos(...a).join(' ')).join('L'),B,2.5,'stroke-dasharray="6 4"')+lig('M'+[[12.6,45],[17,42],[19,39],[22,35.2]].map(a=>pos(...a).join(' ')).join('L'),B,2.5,'stroke-dasharray="6 4"')
      +[[1,3.1,45.8,-4,-14],[2,35.2,31.8,12,8],[3,-4,39.9,-15,-3],[4,-3.6,37.2,14,8],[5,12.3,45.4,-2,-16],[5,8.9,44.4,-12,7],[6,14,37.5,-15,3]].map(([n,a,b,c,d])=>nl(n,pos(a,b),c,d)).join('')+txh(...pos(25,31.8),'mer Méditerranée',10.5,B),
    'Carte de la Méditerranée : croisades, Reconquista, commerce et traductions')+cles([[R,'trait plein : guerres (croisades, Reconquista)'],[B,'tirets : commerce maritime']]);

  // ═══ 3. Seigneurie ═══
  const moulin=(x,y)=>maison(x,y,26,20,'#D8CFBC','#7C6A58')+rond(x+33,y+10,11,'none','stroke="#6B4A2B" stroke-width="3"')+lig(`M${x+33} ${y-1}v22M${x+22} ${y+10}h22`,'#6B4A2B',2);
  const seigneurie=svg(244,r(0,0,340,244,'#DCEBC8')+p('M0 0H108Q96 44 50 52T0 66Z','#A9CC8E')+[[14,20],[36,30],[58,18],[80,26],[98,14],[16,46],[44,48]].map(a=>arbre(...a)).join('')
    +p('M302 0C282 60 300 110 286 150S300 210 290 244H340V0Z','#8EC5E8')
    +p('M158 82Q200 30 252 82Z','#A98F63',S)+r(166,38,50,24,'#C9C4BA',S)+creneaux(166,38,50,'#C9C4BA')+tour(182,48,18,34,'#B4AD9F')+lig('M162 80Q204 68 248 80','#8B6B43',3,'stroke-dasharray="2 4"')
    +sillons(14,80,84,48,'#F0DC8C')+p('M0 136H290V146H0Z','#E2CFA3')+p('M190 82H202V146H190Z','#E2CFA3')
    +moulin(246,100)+eglise(112,132)
    +maison(20,166,22,15)+maison(54,164,22,15)+maison(88,166,22,15)
    +p('M126 180v-14a13 13 0 0 1 26 0v14Z','#C98B6B',S)+p('M133 180v-8a6 6 0 0 1 12 0v8Z','#3A2A20')
    +r(176,164,26,16,'#8B5E3C',S)+lig('M189 164V148M179 148h20','#5A3A22',3)
    +[0,1,2,3,4,5].map(i=>sillons(14+i*44,194,38,42,['#E9D27A','#C9DC8A','#D8B56A'][i%3])).join('')
    +num(1,230,46)+num(2,56,104)+num(3,120,214)+num(4,228,112)+num(5,164,158)+num(6,212,172)+num(7,175,118)+num(8,80,44),
    'Plan d’une seigneurie avec huit éléments numérotés');

  const rang=(y,f,a,b,h,bs,ca,cb)=>pil(4,y,332,98,f)+gens(44,y+62,ca,1.35)+gens(296,y+62,cb,1.35)+lignes(44,y+78,a,11.5,ca)+lignes(296,y+78,b,11.5,cb)+fleche(78,y+38,262,y+38,ca,0,3.5)+fleche(262,y+68,78,y+68,cb,0,3.5)+tx(170,y+29,h,11.5,ca)+tx(170,y+60,bs[0],11.5,cb)+(bs[1]?tx(170,y+84,bs[1],11.5,cb):'');
  const liens=svg(250,tx(170,15,'ENTRE SEIGNEURS : la vassalité',12)+rang(22,lilas,['suzerain'],['vassal'],'un fief et sa protection',['fidélité, aide militaire, conseil'],L,B)
    +tx(170,142,'ENTRE SEIGNEUR ET PAYSANS',12)+rang(149,jaune,['seigneur'],['paysan'],'une tenure et sa protection',['redevances, corvées, taille','et banalités'],O,V),
    'Le suzerain donne un fief au vassal ; le seigneur confie une tenure au paysan');

  const jach=(x,y)=>r(x,y,72,38,'#E3D6BC','stroke="#8C7A3C"')+[[12,24],[30,30],[48,22],[62,31]].map(([a,b])=>lig(`M${x+a} ${y+b}l-3 -6M${x+a} ${y+b}l3 -6`,'#8A8A4A',1.5)).join('');
  const c1=(x,y)=>sillons(x,y,72,38,'#F0CE62'),c2=(x,y)=>r(x,y,72,38,'#BFD98A','stroke="#6E8B3A"')+[0,1,2].map(j=>[0,1,2,3,4,5].map(i=>rond(x+9+i*11,y+8+j*11,2.6,'#5F8A35')).join('')).join('');
  const assol=svg(226,r(0,0,340,226,gris)+['champ A','champ B','champ C'].map((s,i)=>tx(128+i*84,18,s,12)).join('')
    +[[c1,c2,jach],[c2,jach,c1],[jach,c1,c2]].map((l,j)=>tx(44,52+j*62,`${j+1}${j?'e':'re'} année`,12,R)+l.map((f,i)=>f(92+i*84,27+j*62)+tx(128+i*84,78+j*62,f===c1?'culture 1':f===c2?'culture 2':'jachère',11,f===jach?O:N)).join('')).join('')
    +tx(170,219,'la 4e année, on recommence comme la 1re',11),
    'Assolement triennal : chaque champ porte deux cultures puis se repose une année sur trois');

  // ═══ 4. Villes ═══
  const mm=(x,y,w=18,h=24,m='#F0E2C0')=>r(x,y-h,w,h,m,S)+p(`M${x-2} ${y-h}L${x+w/2} ${y-h-13}L${x+w+2} ${y-h}Z`,'#A65B45',S)+lig(`M${x} ${y-h/2}H${x+w}`,'#7A5230',1.5)+r(x+w/2-3,y-9,6,9,'#6B4A2B');
  const cite=svg(246,r(0,0,340,246,'#DDEFFA')+r(0,104,340,142,'#DCEBC8')
    +p('M38 190V92H300V190Z','#E8DCC2')+r(30,86,278,14,'#CFC9BE',S)+creneaux(30,86,278,'#CFC9BE')
    +r(82,40,62,64,'#DAD3C4',S)+r(82,18,16,86,'#CFC7B5',S)+r(128,18,16,86,'#CFC7B5',S)+p('M80 18L90 2L100 18ZM126 18L136 2L146 18Z','#7C8796',S)+rond(113,58,8,'#6A9CC4',S)+p('M106 104v-17a7 7 0 0 1 14 0v17Z','#6B4A2B')
    +r(218,46,20,74,'#D8C7A6',S)+creneaux(218,46,20,'#D8C7A6')+p('M220 41L228 22L236 41Z','#7C8796',S)+rond(228,62,5.5,'#fff',S)+r(238,86,44,34,'#EFE3C6',S)+p('M236 86L246 70H276L284 86Z','#9A5A48',S)+[246,258,270].map(x=>r(x,94,6,9,'#6A9CC4',S)).join('')
    +[[46,134],[68,136],[46,176],[72,178],[256,172],[278,174]].map(([x,y],i)=>mm(x,y,18,24,i%2?'#E6CFA0':'#F0E2C0')).join('')
    +[[128,134,'#B3261E'],[158,128,'#3F6FA8'],[188,138,'#4F8A45'],[146,156,'#C98A2B'],[182,160,'#8A5BA0']].map(([x,y,c])=>r(x,y,24,5,c)+r(x+2,y+5,20,11,'#D9B27C',S)).join('')
    +r(26,182,118,26,'#CFC9BE',S)+r(192,182,120,26,'#CFC9BE',S)+creneaux(26,182,118,'#CFC9BE')+creneaux(192,182,120,'#CFC9BE')+tour(18,212,20,46)+tour(300,212,20,46)+tour(138,212,18,48)+tour(182,212,18,48)+r(156,176,26,14,'#CFC9BE',S)+p('M156 212v-10a13 13 0 0 1 26 0v10Z','#F3E8CF',S)
    +p('M0 226H340V246H0Z','#8EC5E8')+r(156,210,26,36,'#D8C39A',S)+mm(232,224,16,13)+mm(256,224,16,13)+mm(280,224,16,13)+mm(84,224,16,13)
    +num(1,60,197)+num(2,113,80)+num(3,228,98)+num(4,262,112)+num(5,168,146)+num(6,212,222)+num(7,30,236),
    'Dessin d’une ville médiévale avec sept éléments numérotés');

  const commerce=carte('com',[-5,57,23,40.5],[],
    pos=>{const a=(l,c,o)=>lig('M'+l.map(q=>pos(...q).join(' ')).join('L'),c,3,o);
      return a([[11.25,43.8],[8.9,44.4],[4.1,48.3],[3.4,51]],R)+a([[12.3,45.4],[4.1,48.3]],R)+a([[3.4,51],[4.5,53.3],[7.5,54],[9.9,53.6],[10.7,53.9]],B,'stroke-dasharray="6 4"')+a([[10.9,54.1],[13,54.6],[18,55],[22.5,55.6]],B,'stroke-dasharray="6 4"')
      +[[1,4.1,48.3,-8,16],[2,3.4,51,-14,-6],[3,12.3,45.4,14,-8],[4,8.9,44.4,-15,8],[5,11.25,43.8,8,14],[6,10.7,53.9,8,14],[7,2.35,48.9,-16,5]].map(([n,x,y,c,d])=>nl(n,pos(x,y),c,d)).join('')
      +txh(...pos(3.3,55.4),'mer du Nord',10.5,B)+txh(...pos(19,56.1),'mer Baltique',10.5,B)+txh(...pos(5.5,42),'mer Méditerranée',10.5,B);},
    'Carte du grand commerce : foires de Champagne, Flandre, villes italiennes et Lübeck')+cles([[R,'trait plein : entre Italie et Flandre, par les foires'],[B,'tirets : commerce de la Hanse']]);

  const coupes=svg(250,pil(2,2,164,246,jaune)+pil(174,2,164,246,bleu)+tx(84,20,'ROMAN',13,O)+tx(256,20,'GOTHIQUE',13,B)+r(6,226,156,4,'#8B8376')+r(178,226,156,4,'#8B8376')
    // roman : murs épais, voûte en berceau (demi-cercle)
    +p('M30 120L84 88L138 120Z','#A65B45',S)+p('M36 226V164A48 48 0 0 1 132 164V226H108V164A24 24 0 0 0 60 164V226Z','#D9C69C',S)+r(40,178,16,20,'#9CCBEA',S)+r(112,178,16,20,'#9CCBEA',S)
    // gothique : murs minces, voûte brisée, arcs-boutants
    +p('M226 74L256 40L286 74Z','#7C8796',S)+p('M230 226V108Q232 86 256 72Q280 86 282 108V226H274V110Q272 94 256 84Q240 94 238 110V226Z','#CFCDC6',S)
    +r(190,136,12,90,'#CFCDC6',S)+r(310,136,12,90,'#CFCDC6',S)+p('M188 136L196 118L204 136ZM308 136L316 118L324 136Z','#7C8796',S)+lig('M202 142Q208 112 230 106M310 142Q304 112 282 106','#4A4036',8)+lig('M202 142Q208 112 230 106M310 142Q304 112 282 106','#CFCDC6',5)
    +r(228.5,122,11,72,'#6AA8DA',S)+r(272.5,122,11,72,'#6AA8DA',S)+[136,150,164,178].map(y=>lig(`M229 ${y}H239M273 ${y}H283`,'#E9C04B',2)).join('')
    +n7(1,120,214)+n7(2,84,129)+lig('M28 188H44',R,1.5)+n7(3,22,188)+n7(4,256,98)+n7(5,210,104)+n7(6,256,158)+lig('M248 158H241M264 158H271',R,1.5)+tx(84,243,'coupe de l’église',10.5)+tx(256,243,'coupe de l’église',10.5),
    'Coupes comparées d’une église romane et d’une église gothique');

  // ═══ 5. Capétiens ═══
  const domaine=fr('dom',[['#F0C46A',[[-2,49.75],[-1.5,48.55],[0,48.4],[1.1,48.75],[1.55,49.1],[1.7,49.5],[1.3,50.05],[-.5,50.2]],S],['#7FA8D8',[[1.7,49.2],[2.6,49.3],[2.8,48.8],[2.5,48.3],[2.75,47.85],[1.9,47.65],[1.6,48.1],[2,48.55]],S]],
    pos=>nl(1,pos(2.35,48.86),38,16)+pt(pos(1.9,47.9))+txh(pos(1.9,47.9)[0]-5,pos(1.9,47.9)[1]+13,'Orléans',10.5)+nl(2,pos(-.3,49),-40,-10)+nl(3,pos(4.03,49.25),42,-10)+nl(4,pos(3.2,50.58),42,-4)+txh(...pos(2.6,45.2),'terres des grands seigneurs',10.5,'#5A5560'),
    'Carte : le petit domaine royal de 987 autour de Paris et d’Orléans, puis la Normandie');

  const succession=svg(232,r(0,0,340,232,gris)
    +boite(40,8,150,['Philippe IV le Bel','roi de 1285 à 1314'],'#F3CE73',O)+boite(232,8,100,['son frère','(Valois)'],'#fff')
    +lig('M190 27H232',N,2)+lig('M115 46V66M58 66H172M58 66V82M172 66V82M282 46V150',N,2)
    +boite(6,82,104,['ses fils,','rois de France'],'#F3CE73',O)+boite(122,82,104,['sa fille'],'#fff')+lig('M172 106V150',N,2)
    +lignes(58,136,['Le dernier meurt','en 1328 sans','héritier mâle.'],10.5,R)
    +boite(112,150,112,['Édouard III','roi d’Angleterre'],'#F2B5AC',R)+boite(232,150,102,['Philippe VI','de Valois'],'#9CC3E6',B)
    +tx(168,204,'petit-fils',11,R)+tx(283,204,'cousin du dernier roi',10,B)+tx(168,219,'réclame le trône',11,R)+tx(283,219,'devient roi',11,B),
    'Arbre familial : Édouard III et Philippe VI de Valois, deux prétendants au trône en 1328');

  const centans=fr('cent',[],pos=>nl(1,pos(1.88,50.25),-44,0)+nl(2,pos(2.13,50.46),50,-2)+nl(3,pos(1.9,47.9),30,8)+nl(4,pos(4.03,49.25),34,-6)+nl(5,pos(1.1,49.44),-52,0)+nl(6,pos(0,44.85),-50,6)+nl(7,pos(1.86,50.95),-44,-4)
      +ville(pos(2.35,48.86),'Paris',5,12),'Carte des lieux de la guerre de Cent Ans, numérotés');

  // ═══ 6. Charles Quint et Soliman ═══
  const CQ='#F0C46A',OT='#9CCB93',SE='#F8E6BE';
  const empires=carte('cqs',[-11,58,46,27],[['#F0C46A',[[13.2,42],[14.9,42.6],[19.5,40.5],[17.5,37.8],[15.5,36],[12,36],[12,38.8]]],[CQ,[[7.5,41.35],[10,41.35],[10,38.5],[7.5,38.5]]],[CQ,[[8.6,46],[10.2,46],[10.2,44.9],[8.6,44.9]]],[CQ,[[5.5,47.8],[6.9,47.5],[6,46.4],[5.4,46.9]]]],
    pos=>[['Espagne',-3.8,40.3],['Autriche',11.2,46.9],['Pays-Bas',4.9,52.9],['Anatolie',33.5,38.8],['Égypte',29.5,28.6]].map(([s,a,b])=>txh(...pos(a,b),s,10.5)).join('')+txh(...pos(1.2,46.3),'France',10.5,B)+txh(pos(1.2,46.3)[0],pos(1.2,46.3)[1]+12,'François Ier',10,B)+txh(...pos(10.6,51),'Saint-Empire',10.5,O)
      +[[1,29,41,8,-14],[2,18.7,46,14,6],[3,16.4,48.2,10,-13],[4,9.15,45.2,-12,10],[5,21.3,38.3,-16,8]].map(([n,a,b,c,d])=>nl(n,pos(a,b),c,d)).join(''),
    'Carte des terres de Charles Quint et de l’Empire ottoman en Europe et en Méditerranée',
    {[SE]:['Germany','Czechia'],[CQ]:['Spain','Netherlands','Belgium','Luxembourg','Austria'],[OT]:['Turkey','Greece','Bulgaria','Albania','Macedonia','Serbia','Kosovo','Bosnia and Herz.','Montenegro','Hungary','Syria','Lebanon','Israel','Palestine','Egypt','Iraq'],'#C5D5EE':['France']})+cles([[CQ,'possessions de Charles Quint'],[SE,'Saint-Empire, dont il est l’empereur élu'],[OT,'Empire ottoman']]);

  const q=(l,c,o='')=>lig('M'+l.map(a=>xy(...a).join(' ')).join('L'),c,2.2,o), ff=(a,b,c)=>fleche(...xy(...a),...xy(...b),c,0,2.2);
  const voyages=svg(160,r(0,0,340,160,'#CFE6F4')+terre()
    +q([[-7,37],[-16,28],[-40,26]],R)+ff([-40,26],[-72,24],R)
    +q([[-9,38],[-20,15],[-22,-8],[-8,-30],[16,-37],[36,-28],[42,-10],[48,2]],V,'stroke-dasharray="6 3"')+ff([48,2],[74,12],V)
    +q([[-6,36],[-26,18],[-31,-6],[-42,-26],[-60,-48],[-70,-54],[-80,-44],[-110,-22],[-150,-6],[-180,4]],L,'stroke-dasharray="1.5 4"')+q([[180,4],[150,12],[125,10],[122,-4],[126,-9],[100,-22],[60,-36],[20,-41],[-2,-20],[-25,8]],L,'stroke-dasharray="1.5 4"')+ff([-25,8],[-11,33],L)
    +lig(`M${xy(-46.6,0)[0]} 2V158`,N,1.5,'stroke-dasharray="8 3"')+n7(1,...xy(-58,33))+n7(2,...xy(58,-10))+n7(3,...xy(-128,-24))+n7(4,xy(-46.6,0)[0],148)+txh(54,152,'Espagne',10.5)+txh(190,152,'Portugal',10.5),
    'Planisphère des voyages de Colomb, Vasco de Gama et Magellan');

  const atlantique=carte('atl',[-112,62,42,-36],[],
    pos=>fleche(...pos(-70,24),...pos(-12,45),O,-16,5)+fleche(...pos(-4,3),...pos(-50,-2),'#6B1F1F',-10,5)+fleche(...pos(-14,40),...pos(-62,10),B,6,4)
      +n7(1,...pos(-45,47))+n7(2,...pos(-27,8.5))+n7(3,...pos(-30,24))+txh(...pos(14,49),'Europe',11.5)+txh(...pos(20,10),'Afrique',11.5)+txh(...pos(-94,45),'Amérique',11.5)+[[4,-99,19.4,-12,-10],[5,-72,-13.5,-14,-4],[6,-65.7,-19.6,14,8]].map(([n,a,b,c,d])=>nl(n,pos(a,b),c,d)).join(''),
    'Carte de l’Atlantique : échanges entre l’Europe, l’Afrique et l’Amérique après la conquête');

  // ═══ 7. Humanisme, réformes ═══
  const car=(x,y,s)=>r(x,y+8,18,26,'#9AA3B0',S)+r(x+2,y,14,9,'#C5CCD6',S)+tx(x+9,y+8.2,s,9.5);
  const imprimerie=svg(178,[0,1,2].map(i=>pil(3+i*113,4,108,170,[jaune,lilas,bleu][i])+num(i+1,16+i*113,18)).join('')
    +[['B',22],['I',48],['L',74]].map(([s,x],i)=>r(x,64,18,34,'#9AA3B0',S)+r(x+2,50,14,14,'#C5CCD6',S)+`<g transform="translate(${2*(x+9)} 0) scale(-1 1)">${tx(x+9,61.5,s,12)}</g>`).join('')
    +r(134,104,72,10,'#8B5E3C',S)+r(138,40,8,64,'#8B5E3C',S)+r(194,40,8,64,'#8B5E3C',S)+r(134,34,72,9,'#8B5E3C',S)+r(166,43,8,26,'#6B6459',S)+lig('M158 54H194','#4A4036',4)+r(150,69,40,8,'#6B4A2B',S)+r(150,90,40,6,'#FFF8E6',S)+r(150,96,40,8,'#9AA3B0',S)+fleche(212,48,212,84,R,0,2.5)
    +[0,1,2,3,4].map(i=>{const x=242+i*10,y=40+i*9;return r(x,y,40,32,'#FFF8E6',S)+[7,13,19,25].map(d=>lig(`M${x+5} ${y+d}H${x+35}`,'#8A7B5A',1.5)).join('');}).join('')
    +lignes(57,128,['lettres en métal,','séparées :','on les réutilise'],11)+lignes(170,128,['on encre la page,','puis on presse','le papier'],11)+lignes(283,128,['la même page,','en grand nombre','et plus vite'],11),
    'Trois étapes de l’imprimerie : caractères mobiles, presse, nombreuses pages identiques');

  const soleil=(x,y,a)=>[...Array(12)].map((_,i)=>{const g=i*Math.PI/6;return lig(`M${(x+(a+3)*Math.cos(g)).toFixed(1)} ${(y+(a+3)*Math.sin(g)).toFixed(1)}L${(x+(a+8)*Math.cos(g)).toFixed(1)} ${(y+(a+8)*Math.sin(g)).toFixed(1)}`,'#E0A92E',2.5);}).join('')+rond(x,y,a,'#F7CF55','stroke="#C48F1C"');
  const globe=(x,y,a)=>rond(x,y,a,'#5E9CC4','stroke="#2F5F86"')+p(`M${x-a*.6} ${y-a*.3}q${a*.5} ${-a*.5} ${a*.8} 0q${-a*.1} ${a*.5} ${-a*.5} ${a*.5}Z`,'#6FA35A');
  const helio=svg(186,pil(2,2,164,182,'#2E3350')+pil(174,2,164,182,'#2E3350')+lignes(84,20,['Avant Copernic'],12,'#fff')+lignes(256,20,['Copernic (1543)'],12,'#fff')
    +rond(84,92,52,'none','stroke="#AEB4D6" stroke-width="1.5" stroke-dasharray="4 4"')+rond(256,92,52,'none','stroke="#AEB4D6" stroke-width="1.5" stroke-dasharray="4 4"')
    +globe(84,92,13)+soleil(84,40,9)+soleil(256,92,13)+globe(308,92,9)+fleche(128,64,135,82,'#F2C230',-2,2.5)+fleche(304,73,292,55,'#F2C230',3,2.5)+tx(84,118,'Terre',11,'#fff')+tx(64,42,'Soleil',11,'#fff','end')+tx(256,126,'Soleil',11,'#fff')+tx(299,114,'Terre',11,'#fff')
    +tx(84,162,'on croit que le Soleil',11,'#fff')+tx(84,175,'tourne autour de la Terre',11,'#fff')+tx(256,162,'la Terre tourne',11,'#fff')+tx(256,175,'autour du Soleil',11,'#fff'),
    'À gauche le Soleil tourne autour de la Terre, à droite la Terre tourne autour du Soleil');

  const reformes=svg(262,pil(2,2,166,258,bleu)+pil(172,2,166,258,jaune)+tx(85,20,'PROTESTANTS',12.5,B)+tx(255,20,'CATHOLIQUES',12.5,O)
    // temple dépouillé
    +r(25,52,120,62,'#F7F4EA',S)+p('M21 52L85 30L149 52Z','#8B95A3',S)+[36,120].map(x=>r(x,64,13,24,'#DDEFFA',S)).join('')+r(74,82,22,20,'#9A6B3F',S)+p('M71 82L85 76L99 82Z','#fff',S)
    // église décorée
    +r(195,52,120,62,'#F3DFAE',S)+p('M191 52L255 30L319 52Z','#9A5A48',S)+[204,294].map(x=>r(x,62,13,28,'#D95F4B',S)+r(x+2,64,4,11,'#6A9CC4')+r(x+7,76,4,11,'#E9C04B')).join('')+[226,278].map(x=>r(x,58,7,56,'#E0B040',S)).join('')+r(240,92,30,20,'#E0B040',S)+lig('M255 88V66M248 73H262','#8C5A12',3.5)+rond(246,59,3,'#E0A92E')+rond(264,59,3,'#E0A92E')
    +[['le temple est dépouillé','les églises sont décorées'],['2 sacrements','7 sacrements'],['pas d’autorité du pape','autorité du pape'],['pas de culte des saints','culte des saints'],['les pasteurs peuvent','les prêtres sont formés']].map(([a,b],i)=>lig(`M12 ${123+i*24}H328`,'#B8B4C6',1)+tx(85,139+i*24,a,11)+tx(255,139+i*24,b,11)).join('')+tx(85,250,'se marier',11)+tx(255,250,'dans des séminaires',11),
    'Comparaison des protestants et des catholiques : lieu de culte, sacrements, pape, saints, clergé');

  // ═══ 8. Roi absolu ═══
  const X8=a=>+(12+(a-1500)/220*316).toFixed(1);
  const regnes=svg(160,r(0,0,340,160,gris)+[[1515,1547,'#9CCB93',['François Ier'],0],[1589,1610,'#F3CE73',['Henri IV'],0],[1610,1643,'#DDD9CF',['Louis XIII'],0],[1643,1715,'#E6A23C',['Louis XIV'],0]].map(([a,b,c,l])=>r(X8(a),66,X8(b)-X8(a),30,c,'stroke="#fff" stroke-width="1.5"')).join('')
    +tx((X8(1515)+X8(1547))/2,42,'François Ier',11.5,V)+tx((X8(1515)+X8(1547))/2,56,'1515-1547',10.5,V)+tx(X8(1597),42,'Henri IV',11.5,O)+tx(X8(1597),56,'1589-1610',10.5,O)+tx(X8(1626.5),85,'Louis XIII',10)+tx(X8(1679),42,'Louis XIV',11.5,R)+tx(X8(1679),56,'1643-1715',10.5,R)
    +lig(`M${X8(1562)} 81H${X8(1589)}`,'#8C2F39',6)
    +[[1,1515],[2,1539],[3,1562],[4,1598],[5,1661],[6,1682]].map(([n,a])=>lig(`M${X8(a)} 66V106`,R,1.5)+n7(n,X8(a),112)).join('')+lig(`M${X8(1685)} 66V100L${X8(1695)} 106`,R,1.5)+n7(7,X8(1697),112)
    +lig('M12 130H328',N,2)+[1500,1550,1600,1650,1700].map(a=>lig(`M${X8(a)} 127V133`,N,2)+tx(X8(a)+(a===1500?6:0),147,a,11)).join('')+lig('M14 20H312','#8A8496',2.5)+p('M326 20L312 13V27Z','#8A8496')+tx(170,14,'le pouvoir du roi se renforce',11,'#5A5560'),
    'Frise des règnes de François Ier à Louis XIV avec sept dates');

  const absolu=svg(238,r(0,0,340,238,gris)+boite(128,6,84,['Dieu'],'#fff',O,O,12)+fleche(170,31,170,52,O,0,3)+tx(182,46,'droit divin',11,O,'start')
    +pil(100,54,140,40,'#F7CF55','#C48F1C')+lignes(170,71,['LOUIS XIV','décide seul'],12.5)
    +['fait les lois','rend la justice','décide de la guerre','décide des impôts'].map((s,i)=>{const x=4+i*84;return lig(`M170 94L${x+40} 114`,'#C48F1C',2.5)+pil(x,114,80,40,'#fff','#C48F1C')+lignes(x+40,i<2?131:131,i<2?[s.split(' ').slice(0,1).join(' '),s.split(' ').slice(1).join(' ')]:['décide',s.replace('décide ','')],11);}).join('')
    +pil(4,176,160,56,bleu,B)+lignes(84,193,['Ministres choisis','(Colbert…)','l’aident à gouverner'],11.5,B)+pil(176,176,160,56,vert,V)+lignes(256,193,['Intendants','envoyés dans','les provinces'],11.5,V)+tx(170,169,'Pour faire appliquer ses décisions :',11),
    'Louis XIV tient son pouvoir de Dieu, concentre tous les pouvoirs et s’appuie sur des ministres et des intendants');

  const lieux=fr('roi',[['#E3A56B',[[2.2,51.3],[2.6,50.75],[3.2,50.35],[4.3,50.1],[4.6,50.9],[3,51.5]],S],['#E3A56B',[[5.45,47.5],[5.8,48],[6.9,47.85],[7.1,47.4],[6.1,46.2],[5.5,46.4]],S],['#E3A56B',[[7,47.5],[7.2,48.3],[7.1,49.05],[8.4,49.1],[7.6,47.4]],S]],
    pos=>nl(1,pos(.98,47.41),-22,14)+nl(2,pos(1.52,47.62),4,22)+nl(3,pos(2.7,48.4),20,12)+nl(4,pos(3.09,49.25),22,-6)+nl(5,pos(-1.55,47.2),-34,8)+nl(6,pos(1.48,48.45),-36,-2)+nl(7,pos(2.13,48.8),-32,-18)
      +txh(pos(3.5,50.6)[0]+20,pos(3.5,50.6)[1]+2,'Flandre',10.5,'#7A3E10','start')+txh(pos(6.6,46.9)[0]+10,pos(6.6,46.9)[1]+6,'Franche-Comté',10.5,'#7A3E10','start')+txh(pos(7.8,48.3)[0]+8,pos(7.8,48.3)[1],'Alsace',10.5,'#7A3E10','start'),
    'Carte de France : lieux des trois rois et régions gagnées sous Louis XIV');

  // ═══ 9. Repères ═══
  const X9=a=>+(12+(a-400)/1400*316).toFixed(1);
  const grande=svg(172,r(0,0,340,172,gris)+r(X9(476),54,X9(1492)-X9(476),34,'#9CCB93')+r(X9(1492),54,X9(1789)-X9(1492),34,'#9CC3E6')+tx(X9(984),76,'Moyen Âge',13)+lignes(X9(1645),68,['Temps','modernes'],11.5)
    +lig(`M${X9(476)} 44V92`,R,2.5)+tx(X9(476),38,'476',12,R)+lig(`M${X9(1492)} 44V92`,R,2.5)+tx(X9(1492),38,'1492',12,R)+tx(8,20,'fin de Rome',10.5,R,'start')+tx(X9(1492),20,'Amérique',10.5,R)
    +r(X9(1337),96,X9(1453)-X9(1337),9,'#C98A2B')+r(X9(1661),96,X9(1715)-X9(1661),9,'#C98A2B')
    +[[1,622],[2,800],[3,1095],[5,1492]].map(([n,a])=>lig(`M${X9(a)} 88V98`,N,1.5)).join('')+lig(`M${X9(1517)} 88V94L${X9(1560)} 102`,N,1.5)+[[1,622,106],[2,800,106],[3,1095,106],[4,1395,114],[5,1492,106],[6,1572,106],[7,1688,114]].map(([n,a,y])=>n7(n,X9(a),y)).join('')
    +lig('M12 138H328',N,2)+[500,750,1000,1250,1500,1750].map(a=>lig(`M${X9(a)} 134V142`,N,2)+tx(X9(a),157,a,11)).join(''),
    'Frise du Moyen Âge et des Temps modernes avec sept repères numérotés');

  const sb=(x,y,w,s,f,c=N)=>r(x,y,w,26,f,S)+tx(x+w/2,y+18,s,14,c);
  const siecles=svg(222,r(0,0,340,222,gris)+pil(4,4,332,66,vert)+tx(14,42,'1214',19,N,'start')+sb(74,24,34,'12',jaune)+tx(91,64,'centaines',10)+tx(127,42,'+ 1',15,R)+tx(150,42,'=',15)+sb(164,24,34,'13',jaune)+fleche(206,37,228,37,V,0,3)+tx(282,43,'XIIIe siècle',15,V)
    +pil(4,76,332,66,rose)+tx(14,114,'1500',19,N,'start')+lignes(174,96,['année qui finit par 00 :','on n’ajoute rien','c’est la dernière du siècle'],11.5)+tx(292,114,'XVe siècle',15,R)
    +lig('M14 176H326',N,2.5)+[[1401,14],[1500,158],[1501,170],[1600,326]].map(([a,x])=>lig(`M${x} 168V184`,N,2.5)).join('')+r(14,164,144,12,'#9CCB93')+r(170,164,156,12,'#9CC3E6')+tx(86,158,'XVe siècle',12,V)+tx(248,158,'XVIe siècle',12,B)+tx(14,198,'1401',11,N,'start')+tx(155,198,'1500',11,N,'end')+tx(172,198,'1501',11,N,'start')+tx(326,198,'1600',11,N,'end')+lig(`M${(170+14/99*156).toFixed(1)} 160V182`,R,2.5)+tx(192,212,'1515 : Marignan',11,R),
    'Trouver le siècle d’une année : 1214 est au XIIIe siècle, 1500 au XVe siècle');

  const d=(id,titre,avant,svg,legende,note)=>({id:'histoire-5e-'+id,titre,avant,svg,...(legende?{legende}:{}),...(note?{note}:{})});
  const LIM='Limites simplifiées.';
  return {
    'byzance-carolingiens':[
      d('deux-empires-frise','Un Empire romain, deux destins','Deux héritiers',frise1,['395 : l’Empire romain est partagé en deux','476 : fin de l’Empire romain d’Occident','800 : Charlemagne est sacré empereur d’Occident','843 : traité de Verdun, l’Empire de Charlemagne est partagé','1054 : schisme entre orthodoxes et catholiques','1204 : Constantinople pillée par les croisés','1453 : prise de Constantinople, fin de l’Empire byzantin']),
      d('missi','Comment Charlemagne gouverne','Les Carolingiens',missi),
      d('carte-empires','Les deux empires vers 814','À retenir',deuxEmpires,null,'Empire carolingien : latin, Église dirigée par le pape de Rome. Empire byzantin : grec, patriarche de Constantinople. '+LIM)],
    'islam':[
      d('piliers','Les cinq piliers de l’islam','La naissance',piliers,['La profession de foi (chahada)','La prière, cinq fois par jour, tournée vers La Mecque','L’aumône aux pauvres (zakat)','Le jeûne du mois de ramadan','Le pèlerinage à La Mecque (hajj), une fois dans sa vie si on le peut']),
      d('conquetes','De l’Arabie à l’Espagne : des conquêtes rapides','Un vaste empire',conquetes+cles([['#4F9A5B','Arabie, à la mort de Mahomet (632)'],['#A9D19B','territoires conquis ensuite, jusqu’en 750']]),['La Mecque','Médine : l’hégire, en 622','Damas, capitale des Omeyyades','Bagdad, capitale des Abbassides, fondée en 762','Cordoue, en Espagne (conquise à partir de 711)','Poitiers : avancée arrêtée en 732'],LIM),
      d('contacts','Guerres et échanges autour de la Méditerranée','Des mondes en contact',contacts,['Clermont : appel à la croisade en 1095','Jérusalem : prise en 1099, reprise par Saladin en 1187','Tolède : reprise en 1085, puis ville de traductions','Grenade : prise en 1492, fin de la Reconquista','Venise et Gênes : grands ports marchands','Sicile : traductions de l’arabe en latin'],'Trajets simplifiés.')],
    'seigneurie':[
      d('plan','Plan d’une seigneurie','La seigneurie',seigneurie,['Château fort du seigneur','Réserve : terres du seigneur, cultivées grâce aux corvées','Tenures : terres confiées aux paysans','Moulin du seigneur (payant)','Four du seigneur (payant)','Pressoir du seigneur (payant)','Église du village','Forêt']),
      d('liens','Fief ou tenure ? Qui donne quoi ?','Les liens de vassalité',liens),
      d('assolement','L’assolement triennal','L\'essor des campagnes',assol,null,'Chaque année, un champ sur trois se repose : la terre retrouve ses forces.')],
    'villes':[
      d('ville','Une ville médiévale','L\'essor des villes',cite,['Remparts','Cathédrale','Beffroi, symbole de la commune','Hôtel de ville','Place du marché','Faubourg, hors des murs','Fleuve']),
      d('commerce','Les grands lieux du commerce','Le commerce',commerce,['Foires de Champagne (Troyes, Provins)','Flandre','Venise','Gênes','Florence','Lübeck, ville de la Hanse','Paris, plus grande ville d’Occident'],'Trajets simplifiés.'),
      d('roman-gothique','Église romane, église gothique','L\'Église en ville',coupes,['Murs épais','Voûte en berceau (arrondie)','Peu de fenêtres, petites','Voûte sur croisée d’ogives','Arc-boutant : il soutient le mur de l’extérieur','Grands vitraux'],'L’édifice gothique est plus haut et plus lumineux.')],
    'capetiens':[
      d('domaine','Un domaine royal d’abord très petit','Les moyens',domaine+cles([['#7FA8D8','domaine royal d’Hugues Capet (987)'],['#F0C46A','Normandie']]),['Paris','Normandie, prise au roi d’Angleterre par Philippe Auguste','Reims, ville du sacre','Bouvines, victoire de 1214'],'Dessiné sur la France actuelle pour se repérer. '+LIM),
      d('succession','1328 : deux hommes pour un trône','Les Valois',succession),
      d('cent-ans','Les lieux de la guerre de Cent Ans','Les Valois',centans,['Crécy, 1346 : victoire anglaise','Azincourt, 1415 : victoire anglaise','Orléans, 1429 : délivrée par Jeanne d’Arc','Reims, 1429 : sacre de Charles VII','Rouen, 1431 : mort de Jeanne d’Arc','Castillon, 1453 : fin de la guerre','Calais : seule ville gardée par les Anglais'],'Dessiné sur la France actuelle pour se repérer.')],
    'charles-quint-soliman':[
      d('empires','Deux empires face à face','Rivalités et alliances',empires,['Constantinople (Istanbul), capitale de Soliman','Mohács, 1526 : victoire ottomane','Vienne, 1529 : siège, échec ottoman','Pavie, 1525 : François Ier est fait prisonnier','Lépante, 1571 : défaite de la flotte ottomane'],'Carte simplifiée à partir des pays actuels. Charles Quint possède aussi des colonies en Amérique.'),
      d('voyages','Les grandes découvertes','Les grandes découvertes',voyages,['Christophe Colomb, 1492 (trait plein)','Vasco de Gama, arrivé en Inde en 1498 (tirets)','Expédition de Magellan, 1519-1522 (pointillés)','Partage de Tordesillas, 1494 : l’ouest à l’Espagne, l’est au Portugal'],'Trajets simplifiés.'),
      d('atlantique','L’Atlantique après la conquête','La conquête',atlantique,['Vers l’Europe : or, argent, maïs, pomme de terre, tomate, cacao','Vers l’Amérique : Africains déportés et réduits en esclavage','Vers l’Amérique : conquistadors et maladies (choc microbien)','Empire aztèque, soumis par Cortés','Empire inca, soumis par Pizarro','Mines d’argent de Potosí'],'Trajets simplifiés.')],
    'humanisme-reformes':[
      d('imprimerie','Gutenberg : les caractères mobiles','La Renaissance',imprimerie),
      d('heliocentrisme','Qui tourne autour de qui ?','La Réforme protestante',helio,null,'Dessin sans échelle. Galilée confirme l’idée de Copernic au XVIIe siècle.'),
      d('comparaison','Deux Églises chrétiennes au XVIe siècle','Les guerres de Religion',reformes)],
    'roi-absolu':[
      d('regnes','De François Ier à Louis XIV','François Ier',regnes+cles([['#8C2F39','guerres de Religion avant le règne d’Henri IV']]),['1515 : victoire de Marignan','1539 : ordonnance de Villers-Cotterêts','1562 : début des guerres de Religion','1598 : édit de Nantes','1661 : Louis XIV gouverne seul','1682 : la cour s’installe à Versailles','1685 : révocation de l’édit de Nantes']),
      d('absolu','La monarchie absolue de droit divin','Louis XIV, le roi absolu',absolu,null,'« Absolu » ne veut pas dire « tyrannique » : le roi doit respecter les lois de Dieu et les lois fondamentales du royaume.'),
      d('lieux','Les lieux des trois rois','À retenir',lieux+cles([['#E3A56B','régions où le royaume s’agrandit sous Louis XIV']]),['Amboise, où meurt Léonard de Vinci','Chambord, château Renaissance','Fontainebleau : château, et édit de 1685','Villers-Cotterêts : ordonnance de 1539','Nantes : édit de 1598','Chartres : sacre d’Henri IV en 1594','Versailles : la cour en 1682'],'Dessiné sur la France actuelle pour se repérer. '+LIM)],
    'reperes':[
      d('grande-frise','Du Moyen Âge aux Temps modernes','Les grandes périodes',grande,['Naissance de l’islam (hégire en 622)','Charlemagne empereur (800)','Première croisade (1095-1099)','Guerre de Cent Ans (1337-1453)','Christophe Colomb en Amérique (1492)','Début de la Réforme (1517)','Règne personnel de Louis XIV (1661-1715)'],'Un trait pour un événement, une barre pour une durée.'),
      d('siecle','Trouver le siècle d’une année','Méthode',siecles)]
  };
})();
