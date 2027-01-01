// L'Antisèche : illustrations des cours. Boîte à outils commune, affichage, cartes.
// Les dessins sont originaux et restent hors du texte des cours (COURS), qui est envoyé à Claude pour générer les questions.
// Un fichier data/<classe>/illustrations-<matière>.js ajoute : ILLUSTRATIONS[matière][chapitre] = [{id, titre, avant, svg, legende, note}]
//   id : unique sur tout le site · avant : début du titre <h4> devant lequel placer le dessin (sinon en tête du chapitre)
//   svg : SVG (340 de large) ou HTML · legende : textes des numéros · note : précision sous le dessin
//   quiz : variante sans réponses, pour une question sur une image (sinon le svg, toujours affiché sans sa légende)
const ILLUSTRATIONS={};
const ILLU=(function(){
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


  // Flèche de (x1,y1) à (x2,y2), courbée de c pixels.
  const fleche=(x1,y1,x2,y2,coul='#B3261E',c=0,ep=2.5,o='')=>{
    const mx=(x1+x2)/2,my=(y1+y2)/2,L=Math.hypot(x2-x1,y2-y1)||1,cx=mx-(y2-y1)/L*c*2,cy=my+(x2-x1)/L*c*2;
    const a=Math.atan2(y2-cy,x2-cx),q=ep*3.2,bx=x2-Math.cos(a)*q,by=y2-Math.sin(a)*q;
    const pt=(s)=>`${(bx+Math.cos(a+Math.PI/2)*q*.6*s).toFixed(1)} ${(by+Math.sin(a+Math.PI/2)*q*.6*s).toFixed(1)}`;
    return `<path d="M${x1} ${y1}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}" fill="none" stroke="${coul}" stroke-width="${ep}" ${o}/><path d="M${x2} ${y2}L${pt(1)}L${pt(-1)}Z" fill="${coul}"/>`;
  };
  // Étiquette : texte centré sur fond blanc arrondi (taille 11). l = largeur.
  const etiq=(x,y,s,l,f='#fff',coul='#2B2B3A')=>`<rect x="${x-l/2}" y="${y-11}" width="${l}" height="16" rx="5" fill="${f}" opacity=".93"/><text x="${x}" y="${y+1}" text-anchor="middle" font-size="11" font-weight="800" fill="${coul}">${s}</text>`;
  const emoji=(x,y,e,s=22)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}">${e}</text>`;
  // Personnage simple, pieds en (x,y), hauteur 46. tenue : couleur ; tete : 'couronne','chapeau','bonnet','coiffe' ou ''.
  const perso=(x,y,tenue='#6A7FB5',tete='',peau='#E8BE98',cheveux='#5A3A22')=>p(`M${x-11} ${y}L${x-6} ${y-26}Q${x} ${y-31} ${x+6} ${y-26}L${x+11} ${y}Z`,tenue,S)
    +`<path d="M${x-7} ${y-22}L${x-13} ${y-10}M${x+7} ${y-22}L${x+13} ${y-10}" stroke="${tenue}" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y-36}" r="8" fill="${peau}" stroke="#4A4036" stroke-width="1.5"/>`
    +p(`M${x-8} ${y-36}Q${x-8} ${y-46} ${x} ${y-45}Q${x+8} ${y-46} ${x+8} ${y-36}Q${x+4} ${y-41} ${x} ${y-41}Q${x-4} ${y-41} ${x-8} ${y-36}Z`,cheveux)
    +({couronne:p(`M${x-8} ${y-42}V${y-53}L${x-4} ${y-48}L${x} ${y-55}L${x+4} ${y-48}L${x+8} ${y-53}V${y-42}Z`,'#F2C230',S),
       chapeau:p(`M${x-13} ${y-42}H${x+13}V${y-45}H${x+7}V${y-53}H${x-7}V${y-45}H${x-13}Z`,'#3C3A45',S),
       bonnet:p(`M${x-8} ${y-41}Q${x-7} ${y-54} ${x+6} ${y-52}Q${x+9} ${y-48} ${x+8} ${y-41}Z`,'#C5352B',S),
       coiffe:p(`M${x-9} ${y-35}Q${x-11} ${y-50} ${x} ${y-50}Q${x+11} ${y-50} ${x+9} ${y-35}Q${x+7} ${y-43} ${x} ${y-43}Q${x-7} ${y-43} ${x-9} ${y-35}Z`,'#fff',S)}[tete]||'');

  // ── Blocs HTML ──
  // Grille de cases : [[emoji, titre, texte, couleur de fond]], n colonnes (2 ou 3).
  const cases=(l,n=3)=>`<div class="illu-cases" style="grid-template-columns:repeat(${n},1fr)">${l.map(([e,ti,x='',c='#F1F0F8'])=>`<div style="background:${c}">${e?`<span aria-hidden="true">${e}</span>`:''}<strong>${ti}</strong>${x}</div>`).join('')}</div>`;
  // Frise verticale : [[date, emoji, texte, (couleur)]]
  const etapes=l=>`<ol class="illu-etapes">${l.map(([d,e,x,c='#B3261E'])=>`<li style="--c:${c}"><strong>${d}</strong><span aria-hidden="true">${e}</span><div>${x}</div></li>`).join('')}</ol>`;
  // Face à face : {titre, c (fond), items:[html]} à gauche et à droite.
  const face=(a,b)=>`<div class="illu-face">${[a,b].map(z=>`<div style="background:${z.c}"><strong>${z.titre}</strong>${z.haut||''}<ul>${z.items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`).join('')}</div>`;

  // ── Cartes ──
  // Le fond de carte (100 Ko) n'est mis qu'une fois dans la page ; chaque carte le réutilise.
  document.body.insertAdjacentHTML('beforeend',`<svg id="carte-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs><path id="carte-terre" d="${Object.values(MONDE).join('')}"/></defs></svg>`);
  // Carte du monde 340 x 160. xy(lon,lat) donne la position. zones : {couleur:[pays]}, dessus : SVG ajouté.
  // cadre : [x,y,largeur,hauteur] pour agrandir une partie (les traits et textes ajoutés dans dessus sont alors dans ce repère agrandi, voir zone()).
  const xy=(lon,lat)=>[+((lon+180)/360*340).toFixed(1),+((84-lat)/144*160.48).toFixed(1)];
  const terre=(zones={},fond='#DCD6C6')=>`<use href="#carte-terre" fill="${fond}"/>`+Object.entries(zones).map(([c,l])=>p(l.map(n=>{if(!MONDE[n]) console.warn('carte : pays inconnu',n);return MONDE[n]||'';}).join(''),c,'stroke="#fff" stroke-width=".3"')).join('');
  const monde=(zones,dessus,alt,fond)=>svg(160,r(0,0,340,160,'#CFE6F4')+terre(zones,fond)+dessus,alt);
  // Partie de la carte agrandie à 340 de large. dessus reçoit la fonction pos(lon,lat) du nouveau repère.
  const zone=([lonO,latN,lonE,latS],zones,dessus,alt,fond)=>{
    const [x0,y0]=xy(lonO,latN),[x1,y1]=xy(lonE,latS),k=340/(x1-x0),h=Math.round((y1-y0)*k);
    const pos=(a,b)=>{const q=xy(a,b);return [+((q[0]-x0)*k).toFixed(1),+((q[1]-y0)*k).toFixed(1)];};
    return svg(h,r(0,0,340,h,'#CFE6F4')+`<g transform="scale(${k.toFixed(3)}) translate(${-x0} ${-y0})">${terre(zones,fond)}</g>`+dessus(pos),alt);
  };
  // France métropolitaine, 340 x 224. pos(lon,lat) donne la position.
  const france=(dessus,alt,coul='#E6DFC8')=>{const pos=(a,b)=>[+((a+5.6)*14.455+58).toFixed(1),+((51.4-b)*21+6).toFixed(1)];
    return svg(224,r(0,0,340,224,'#CFE6F4')+`<g transform="translate(50 0)">${p(FRANCE,coul,'stroke="#8B8376" stroke-width="1"')}</g>`+dessus(pos),alt);};

  return {svg,r,p,t,num,S,arbre,maison,eglise,creneaux,tour,sillons,fleche,etiq,emoji,perso,cases,etapes,face,xy,terre,monde,zone,france};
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

// Les dessins d'une matière sont chargés à l'ouverture de son cours (un fichier absent laisse le cours sans dessin).
const _illusChargees={};
function chargerIllustrations(subId){
  if(ILLUSTRATIONS[subId]) return Promise.resolve(false);
  const [mat,classe='cm2']=subId.split('-');
  const dossier=/^c[em]\d$/.test(classe)?classe:'college/'+classe;
  const version=((document.querySelector('script[src*="illustrations-outils"]')||{}).src||'').split('?')[1]||'';
  return _illusChargees[subId]||=new Promise(ok=>{
    const s=document.createElement('script');
    s.src=`data/${dossier}/illustrations-${mat}.js?${version}`;
    s.onload=()=>ok(!!ILLUSTRATIONS[subId]);
    s.onerror=()=>{delete _illusChargees[subId];ok(false);};
    document.head.append(s);
  });
}
