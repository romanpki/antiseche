// Illustrations des cours d'histoire CM1 (Moyen Âge) : dessins originaux, avec légende numérotée.
// Elles restent hors du texte des cours, qui est envoyé à Claude pour générer les questions.
// ILLUSTRATIONS[matière][chapitre] = [{id, titre, avant (titre h4 où la placer), svg, legende, note}]
const ILLUSTRATIONS=(function(){
  const svg=(h,c,alt)=>`<svg viewBox="0 0 340 ${h}" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg">${c}</svg>`;
  const r=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
  const p=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
  const t=(x,y,s,o='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-weight="800" fill="#2B2B3A" ${o}>${s}</text>`;
  const num=(n,x,y)=>`<circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="#B3261E" stroke-width="2"/><text x="${x}" y="${y+4.5}" text-anchor="middle" font-size="13" font-weight="800" fill="#B3261E">${n}</text>`;
  const S='stroke="#4A4036" stroke-width="1.5" stroke-linejoin="round"';
  const arbre=(x,y)=>`${r(x-2,y,4,9,'#7A5230')}<circle cx="${x}" cy="${y-6}" r="10" fill="#4F8A45"/>`;
  const maison=(x,y,w=24,h=16,m='#EBD9B4',toit='#B98A3E')=>r(x,y,w,h,m,S)+p(`M${x-4} ${y}L${x+w/2} ${y-14}L${x+w+4} ${y}Z`,toit,S)+r(x+w/2-3,y+h-9,6,9,'#6B4A2B');
  const eglise=(x,y)=>r(x,y-22,36,22,'#E4DCCB',S)+p(`M${x-3} ${y-22}L${x+5} ${y-36}H${x+39}V${y-22}Z`,'#9A5A48',S)+r(x+28,y-50,16,50,'#D8CFBC',S)+p(`M${x+25} ${y-50}L${x+36} ${y-70}L${x+47} ${y-50}Z`,'#9A5A48',S)+`<path d="M${x+36} ${y-70}v-10M${x+32} ${y-76}h8" stroke="#4A4036" stroke-width="2"/>`+p(`M${x+32} ${y}v-10a4 4 0 0 1 8 0v10Z`,'#6B4A2B');
  const creneaux=(x,y,w,f)=>{let s='';for(let i=x;i<x+w-3;i+=8)s+=r(i,y-5,5,6,f,S);return s;};
  const tour=(x,y,w,h,f='#C9C4BA')=>r(x,y-h,w,h,f,S)+creneaux(x,y-h,w,f)+r(x+w/2-1,y-h*.6,2.5,10,'#3A342C');
  const sillons=(x,y,w,h,f)=>{let s=r(x,y,w,h,f,'stroke="#8C7A3C"');for(let i=x+6;i<x+w;i+=7)s+=`<path d="M${i} ${y}V${y+h}" stroke="#8C7A3C" stroke-width="1" opacity=".6"/>`;return s;};

  // 1. Frise des cinq périodes
  const per=[['Préhistoire','#D9C2A0',2,68],['Antiquité','#F3CE73',70,68],['Moyen Âge','#8FC08A',138,68],['Époque','#9CC3E6',206,64,'moderne'],['Époque','#D9A7C7',270,68,'contemporaine']];
  const dates=[[70,'vers 3500','av. J.-C.','écriture'],[138,'476','','fin de Rome'],[206,'1492','','Amérique'],[270,'1789','','Révolution']];
  const frise=svg(168,
    per.map(([a,c,x,w,b])=>r(x,52,w,44,c,'stroke="#fff" stroke-width="2"')+(b?t(x+w/2,72,a,'style="font-size:10px"')+t(x+w/2,85,b,`style="font-size:${b.length>9?9:10}px"`):t(x+w/2,78,a,'style="font-size:10.5px"'))).join('')
    +dates.map(([x,a,b,c])=>`<path d="M${x} 46V102" stroke="#B3261E" stroke-width="2.5"/>`+(b?t(x,24,a,'style="font-size:11px;fill:#B3261E"')+t(x,38,b,'style="font-size:11px;fill:#B3261E"'):t(x,38,a,'style="font-size:13px;fill:#B3261E"'))+t(x,116,c,'style="font-size:10px"')).join('')
    +p('M138 124H206L330 138H14Z','#8FC08A','opacity=".25"')
    +r(14,138,316,20,'#DDEEDB','stroke="#5E9A58"')
    +t(44,152,'476','style="font-size:11px"')+r(178,138,94,20,'#5E9A58')+t(225,152,'XIe au XIIIe s.','style="font-size:11px;fill:#fff"')+t(308,152,'1492','style="font-size:11px"'),
    'Frise : Préhistoire, Antiquité, Moyen Âge de 476 à 1492, Époque moderne, Époque contemporaine');

  // 2. La seigneurie
  const seigneurie=svg(250,
    r(0,0,340,250,'#DCEBC8')
    +p('M0 0H112V46Q60 66 0 54Z','#B9D6A0')+[[16,22],[38,32],[60,20],[82,32],[100,18],[22,46],[62,46]].map(a=>arbre(...a)).join('')
    +p('M212 250C196 200 232 170 206 128S228 50 204 0H230C252 52 218 86 232 128S222 198 240 250Z','#8EC5E8')
    +p('M0 122H340V134H0Z','#E2CFA3')
    +r(198,117,42,22,'#B5A78F',S)+p('M206 139a7 7 0 0 1 12 0ZM222 139a7 7 0 0 1 12 0Z','#5A8FB0')
    +sillons(8,150,38,36,'#E9D27A')+sillons(50,150,38,36,'#C9DC8A')+sillons(8,190,38,36,'#D8B56A')+sillons(50,190,38,36,'#E9D27A')
    +sillons(252,150,80,74,'#F0DC8C')
    +maison(112,160)+maison(146,172)+maison(112,202)+maison(150,212)
    +eglise(110,112)
    +p('M246 106Q292 44 340 70V112H246Z','#A9C58B')+tour(266,82,14,34)+tour(312,82,14,34)+r(280,62,32,20,'#C9C4BA',S)+creneaux(280,62,32,'#C9C4BA')+tour(288,62,16,32,'#B9B3A7')
    +maison(172,58,24,18,'#D8CFBC','#7C6A58')+`<circle cx="204" cy="70" r="11" fill="none" stroke="#6B4A2B" stroke-width="3"/><path d="M204 59v22M193 70h22" stroke="#6B4A2B" stroke-width="2"/>`
    +p('M30 108v-14a13 13 0 0 1 26 0v14Z','#C98B6B',S)+p('M37 108v-8a6 6 0 0 1 12 0v8Z','#3A2A20')+`<path d="M50 82q6 -8 0 -14" stroke="#888" stroke-width="2" fill="none"/>`
    +r(82,92,22,16,'#8B5E3C',S)+`<path d="M93 92V76M84 76h18" stroke="#5A3A22" stroke-width="3"/>`
    +num(1,324,26)+num(2,292,188)+num(3,48,188)+num(4,122,82)+num(5,178,38)+num(6,24,82)+num(7,80,72)+num(8,219,110)+num(9,76,14)+num(10,138,196),
    'Plan d’une seigneurie avec dix éléments numérotés');

  // 3. Le château fort
  const chateau=svg(250,
    r(0,0,340,250,'#DDEFFA')+p('M0 190Q170 120 340 190V250H0Z','#A9C58B')
    +p('M14 226H326V242H14Z','#6FAFD6')
    +tour(214,140,48,104,'#B4AD9F')+r(230,58,5,12,'#3A342C')+r(242,84,5,12,'#3A342C')+`<path d="M238 30V12l18 6l-18 6" fill="#B3261E" stroke="#4A4036"/>`
    +r(150,112,40,34,'#DDD4C0',S)+p('M145 112L170 92L195 112Z','#9A5A48',S)+`<path d="M170 92v-12M165 85h10" stroke="#4A4036" stroke-width="2"/>`+p('M165 132v-9a5 5 0 0 1 10 0v9Z','#6A9CC4',S)
    +maison(58,126,26,18)+maison(90,130,22,15)
    +r(30,150,280,72,'#CFC9BE',S)+creneaux(30,150,280,'#CFC9BE')+`<path d="M30 162H310" stroke="#8B8376" stroke-width="3"/>`
    +tour(16,226,36,100)+tour(288,226,36,100)+tour(118,226,26,88)+tour(178,226,26,88)
    +p('M144 222v-34a17 17 0 0 1 34 0v34Z','#4A3A2C',S)+`<path d="M150 180v26M157 174v32M164 174v32M171 180v26M145 188h32M145 198h32" stroke="#BDB6A8" stroke-width="2"/>`
    +p('M146 222H176L184 246H138Z','#9A6B3F',S)+`<path d="M146 222L146 196M176 222L176 196" stroke="#333" stroke-width="1.5"/>`
    +num(1,206,58)+num(2,170,66)+num(3,84,98)+num(4,76,188)+num(5,252,158)+num(6,226,234)+num(7,161,238)+num(8,161,190)+num(9,306,166),
    'Dessin d’un château fort avec neuf éléments numérotés');

  // 4. La ville
  const mh=(x,y,w,h,m,e='')=>r(x,y-h,w,h,m,S)+p(`M${x-3} ${y-h}L${x+w/2} ${y-h-16}L${x+w+3} ${y-h}Z`,'#A65B45',S)+`<path d="M${x} ${y-h*.55}H${x+w}M${x+w/2} ${y-h}V${y-h*.55}" stroke="#7A5230" stroke-width="2"/>`+r(x+w/2-4,y-13,8,13,'#6B4A2B')+e;
  const ville=svg(250,
    r(0,0,340,250,'#DDEFFA')+r(0,112,340,138,'#DCEBC8')
    +p('M58 196V96H282V196Z','#E8DCC2')
    +r(142,38,66,62,'#DAD3C4',S)+r(142,18,16,82,'#CFC7B5',S)+r(192,18,16,82,'#CFC7B5',S)+p('M140 18L150 0L160 18ZM190 18L200 0L210 18Z','#7C8796',S)+`<circle cx="175" cy="56" r="9" fill="#6A9CC4" stroke="#4A4036" stroke-width="2"/>`+p('M168 100v-16a7 7 0 0 1 14 0v16Z','#6B4A2B')
    +mh(64,138,22,46,'#F0E2C0')+mh(88,138,22,54,'#E6CFA0')+mh(112,138,22,44,'#F0E2C0')+mh(216,138,22,52,'#E6CFA0')+mh(240,138,24,44,'#F0E2C0')
    +mh(64,194,24,38,'#E6CFA0')+mh(98,194,24,40,'#F0E2C0')
    +`<path d="M122 166h12" stroke="#333" stroke-width="2"/>`+r(126,167,12,11,'#D9A441',S)
    +r(146,112,24,4,'#B3261E')+r(148,116,20,13,'#D9B27C',S)+r(184,112,24,4,'#3F6FA8')+r(186,116,20,13,'#D9B27C',S)+r(164,136,24,4,'#4F8A45')+r(166,140,20,13,'#D9B27C',S)
    +`<circle cx="232" cy="170" r="9" fill="#BDB6A8" stroke="#4A4036" stroke-width="2"/><circle cx="232" cy="170" r="5" fill="#4F86AA"/>`
    +r(48,186,244,28,'#CFC9BE',S)+creneaux(48,186,244,'#CFC9BE')+tour(36,216,22,56)+tour(282,216,22,56)+tour(150,216,14,48)+tour(188,216,14,48)
    +p('M165 214v-14a11 11 0 0 1 22 0v14Z','#4A3A2C',S)+p('M164 214H188L200 250H152Z','#E2CFA3')
    +maison(66,230,20,13)+maison(96,232,20,13)+maison(240,231,20,13)+sillons(290,228,46,20,'#E9D27A')
    +num(1,270,201)+num(2,176,226)+num(3,175,30)+num(4,177,124)+num(5,92,166)+num(6,142,158)+num(7,232,154)+num(8,128,236),
    'Dessin d’une ville du Moyen Âge avec huit éléments numérotés');

  // 5. La paroisse
  const croix=(x,y)=>`<path d="M${x} ${y}v-14M${x-5} ${y-9}h10" stroke="#6B6459" stroke-width="3"/>`;
  const paroisse=svg(220,
    r(0,0,340,220,'#DDEFFA')+r(0,92,340,128,'#DCEBC8')+p('M0 168H340V182H0Z','#E2CFA3')+p('M150 128H172V170H150Z','#E2CFA3')
    +r(112,74,84,56,'#E4DCCB',S)+p('M106 74L122 46H196V74Z','#9A5A48',S)+r(178,28,34,102,'#D8CFBC',S)+p('M174 28L195 2L216 28Z','#9A5A48',S)+p('M188 56v-10a7 7 0 0 1 14 0v10Z','#4A3A2C')+p('M190 54q0 -10 5 -10t5 10Z','#D9A441')
    +p('M152 130v-18a9 9 0 0 1 18 0v18Z','#6B4A2B',S)+p('M128 102v-10a5 5 0 0 1 10 0v10Z','#6A9CC4',S)
    +r(222,100,54,38,'#CFE0BE','stroke="#8B8376" stroke-width="3"')+croix(234,126)+croix(249,120)+croix(264,128)
    +maison(292,116,34,24,'#EBD9B4','#8A5A44')
    +maison(24,112,56,32,'#F0E2C0','#8A5A44')+r(34,120,9,9,'#6A9CC4',S)+r(62,120,9,9,'#6A9CC4',S)
    +r(30,186,76,26,'#E4DCCB',S)+p('M24 186L40 172H96L112 186Z','#7C8796',S)+`<path d="M68 190v12M62 196h12" stroke="#B3261E" stroke-width="4"/>`+[38,88].map(x=>r(x,194,9,9,'#6A9CC4',S)).join('')
    +maison(150,196,18,13)+maison(186,198,18,13)+maison(222,196,18,13)+sillons(262,190,70,26,'#E9D27A')
    +num(1,140,92)+num(2,218,42)+num(3,250,92)+num(4,308,88)+num(5,52,84)+num(6,118,202)+num(7,204,178),
    'Dessin d’une paroisse avec sept éléments numérotés');

  // 6. Roman et gothique
  const vitrail=(x,y,w,h)=>p(`M${x} ${y}V${y-h}Q${x} ${y-h-w*.8} ${x+w/2} ${y-h-w*1.1}Q${x+w} ${y-h-w*.8} ${x+w} ${y-h}V${y}Z`,'#6A9CC4',S)+r(x+2,y-h*.9,w/2-2,h*.35,'#D95F4B')+r(x+w/2,y-h*.5,w/2-2,h*.35,'#E9C04B');
  const style=(avecTexte)=>svg(252,
    r(0,0,340,252,'#F2F6FA')+r(0,226,340,26,'#DCEBC8')+`<path d="M164 6V246" stroke="#C9CCD6" stroke-width="2" stroke-dasharray="5 5"/>`
    // roman
    +r(24,140,112,86,'#DDCFB2',S)+p('M18 140L80 108L142 140Z','#A65B45',S)+r(56,86,48,54,'#D2C3A3',S)+p('M50 86L80 64L110 86Z','#A65B45',S)
    +p('M66 112v-10a6 6 0 0 1 12 0v10ZM84 112v-10a6 6 0 0 1 12 0v10Z','#4A4036')
    +p('M60 226v-34a20 20 0 0 1 40 0v34Z','#C7B68F',S)+p('M67 226v-32a13 13 0 0 1 26 0v32Z','#6B4A2B',S)
    +p('M36 186v-10a5 5 0 0 1 10 0v10ZM114 186v-10a5 5 0 0 1 10 0v10Z','#4A4036')+r(16,166,12,60,'#C7B68F',S)+r(132,166,12,60,'#C7B68F',S)
    // gothique
    +r(214,74,76,152,'#DAD8D2',S)+r(214,44,22,182,'#CFCDC6',S)+r(268,44,22,182,'#CFCDC6',S)+p('M212 44L225 12L238 44ZM266 44L279 12L292 44Z','#7C8796',S)
    +`<circle cx="252" cy="112" r="14" fill="#6A9CC4" stroke="#4A4036" stroke-width="2"/><path d="M252 98V126M238 112H266M242 102L262 122M262 102L242 122" stroke="#E9C04B" stroke-width="2"/>`
    +p('M238 226v-30Q238 176 252 160Q266 176 266 196v30Z','#B9B6AD',S)+p('M243 226v-28Q243 182 252 172Q261 182 261 198v28Z','#6B4A2B',S)
    +vitrail(219,150,12,46)+vitrail(273,150,12,46)
    +r(182,120,12,106,'#CFCDC6',S)+r(310,120,12,106,'#CFCDC6',S)+p('M180 120L188 104L196 120ZM308 120L316 104L324 120Z','#7C8796',S)
    +`<path d="M194 134Q198 106 214 98M310 134Q306 106 290 98" fill="none" stroke="#4A4036" stroke-width="8"/><path d="M194 134Q198 106 214 98M310 134Q306 106 290 98" fill="none" stroke="#CFCDC6" stroke-width="5"/>`
    +t(80,243,avecTexte?'Église romane':'Église A')+t(252,243,avecTexte?'Église gothique':'Église B')
    +(avecTexte?num(1,80,180)+num(2,126,202)+num(3,41,160)+num(4,118,76)+num(5,252,142)+num(6,202,90)+num(7,300,140)+num(8,252,30):''),
    avecTexte?'Comparaison d’une église romane et d’une église gothique':'Deux églises de styles différents, A et B');

  const mois=[['Janvier','🔨','réparer les outils près du feu','hiver'],['Février','🪓','couper du bois','hiver'],['Mars','🐂','labourer les champs','printemps'],['Avril','🌱','soigner les jardins et les prés','printemps'],['Mai','🐑','mener les troupeaux, soigner les cultures','printemps'],['Juin','🌿','faucher les foins','ete'],['Juillet','🌾','moissonner','ete'],['Août','🧺','battre le blé','ete'],['Septembre','🍇','faire les vendanges','automne'],['Octobre','🌰','semer les céréales d’hiver','automne'],['Novembre','🐖','mener les porcs manger des glands','automne'],['Décembre','🏺','ranger et conserver les réserves','hiver']];
  const calendrier=`<div class="calendrier">${mois.map(([m,e,x,s])=>`<div class="mois ${s}"><span aria-hidden="true">${e}</span><strong>${m}</strong>${x}</div>`).join('')}</div>`;

  return {'histoire-cm1':{
    'reperes-moyen-age':[{id:'frise',titre:'Les cinq périodes de l’histoire',svg:frise,note:'Les longueurs ne sont pas à l’échelle : la Préhistoire est de très loin la période la plus longue. La bande du bas agrandit le Moyen Âge.'}],
    'seigneurie-chateau':[
      {id:'seigneurie',titre:'Une seigneurie vue de haut',svg:seigneurie,legende:['Le château du seigneur','La réserve : les terres du seigneur','Les tenures : les terres confiées aux paysans','L’église','Le moulin','Le four','Le pressoir','Le pont, avec un péage','Les bois','Le village']},
      {id:'chateau',titre:'Les parties du château fort',avant:'Les mots du château fort',svg:chateau,legende:['Le donjon','La chapelle','La basse-cour, avec les ateliers et les réserves','Les remparts','Le chemin de ronde','Le fossé','Le pont-levis','La herse : grille que l’on abaisse','Une tour de défense']}],
    'paysans-moyen-age':[{id:'calendrier',titre:'Une année de travail',avant:'Le calendrier des travaux',svg:calendrier,note:'Les mois changent un peu d’une région à l’autre.'}],
    'villes-moyen-age':[{id:'ville',titre:'Une ville du Moyen Âge',svg:ville,legende:['Les remparts','La porte fortifiée','La cathédrale','La place du marché et ses étals','Une rue étroite, entre des maisons serrées','Une échoppe et son enseigne','Le puits','Les faubourgs, hors des remparts']}],
    'eglise-moyen-age':[{id:'paroisse',titre:'Une paroisse et son église',svg:paroisse,legende:['L’église : messes, baptêmes, mariages','Les cloches, qui rythment la journée','Le cimetière','Le presbytère : la maison du prêtre','L’école, tenue par l’Église','L’hôtel-Dieu : on y soigne les malades','Les maisons des habitants']}],
    'art-roman-gothique':[{id:'styles',titre:'Roman ou gothique ?',svg:style(true),quiz:style(false),legende:['Roman : arc arrondi','Roman : murs épais','Roman : petites fenêtres','Roman : clocher massif, peu élevé','Gothique : arc brisé, en pointe','Gothique : arcs-boutants','Gothique : grandes fenêtres et vitraux','Gothique : bâtiment très haut']}],
  }};
})();

function illustrationHtml(f){
  return `<figure class="illu"><figcaption>${f.titre}</figcaption>${f.svg}${f.legende?`<ol class="illu-legende">${f.legende.map(x=>`<li>${x}</li>`).join('')}</ol>`:''}${f.note?`<p class="illu-note">${f.note}</p>`:''}</figure>`;
}
// Ajoute les illustrations d'un chapitre : en tête, ou juste avant le titre indiqué.
function coursIllustre(subId,t){
  let html=t.content, tete='';
  ((ILLUSTRATIONS[subId]||{})[t.id]||[]).forEach(f=>{
    const h='<h4>'+f.avant;
    if(f.avant&&html.includes(h)) html=html.replace(h,()=>illustrationHtml(f)+h); else tete+=illustrationHtml(f);
  });
  return tete+html;
}
// Dessin sans légende, pour une question sur une image.
function dessinSeul(id){
  for(const m of Object.values(ILLUSTRATIONS)) for(const l of Object.values(m)){const f=l.find(x=>x.id===id);if(f) return f.quiz||f.svg;}
  return '';
}
