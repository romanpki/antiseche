// L'Antisèche : profils (plusieurs enfants sur le même appareil).
// Chargé après les parties de l'application et avant js/app.js :
// le profil actif fixe Store.prefix avant toute lecture de données.
// Liste des profils : localStorage 'ant_profils' (hors préfixe).
// Données d'un profil : clés 'p:<id>:cm2_history', 'p:<id>:cm2_qarchive_…', 'p:<id>:ant_err_…'.
// La clé API (cm2_api_key) reste commune à l'appareil.

const Profils=(function(){
  const AVATARS=['🦊','🐼','🐯','🦁','🐸','🐵','🐨','🐙','🦄','🐢','🐬','🦉'];
  const NIVEAUX=['CE2','CM1','CM2','6e','5e','4e','3e'];
  const PRIMAIRE=['CE2','CM1','CM2'];
  const COLLEGE=['6e','5e','4e','3e'];
  const K_LISTE='ant_profils', K_MIGR='ant_migration_v1', K_PLUSTARD='ant_profils_plustard';
  const DONNEES=/^(cm2_history$|cm2_qarchive_|ant_err_)/;
  const NOM_MAX=20;

  let actif=null;        // profil en cours
  let tousNiveaux=false; // « Voir tous les niveaux »
  let cible=location.hash||null; // lien direct demandé à l'ouverture

  // ── Données ──────────────────────────────────────────────────
  function liste(){
    try{const l=JSON.parse(localStorage.getItem(K_LISTE)||'[]');return Array.isArray(l)?l:[];}catch(e){return [];}
  }
  function enregistrer(l){localStorage.setItem(K_LISTE,JSON.stringify(l));}
  const prefixe=id=>'p:'+id+':';
  function cles(filtre){
    const out=[];
    for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&filtre(k))out.push(k);}
    return out;
  }
  // Lecture d'une donnée d'un profil quelconque (pour le suivi).
  function lire(id,k,def){
    try{const v=localStorage.getItem(prefixe(id)+k);return v===null?def:JSON.parse(v);}catch(e){return def;}
  }
  // Clés de données d'un profil, sans le préfixe.
  function clesProfil(id){const p=prefixe(id);return cles(k=>k.startsWith(p)).map(k=>k.slice(p.length));}

  // Le premier profil reçoit une copie des données d'avant les profils.
  // Les anciennes clés restent en place (retour arrière possible).
  function migrer(id){
    if(localStorage.getItem(K_MIGR)) return 0;
    const ks=cles(k=>DONNEES.test(k));
    ks.forEach(k=>localStorage.setItem(prefixe(id)+k,localStorage.getItem(k)));
    localStorage.setItem(K_MIGR,JSON.stringify({profil:id,cles:ks.length,date:Date.now()}));
    return ks.length;
  }

  function nouvelId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6);}

  // ── Profil actif ─────────────────────────────────────────────
  function activer(id){
    const p=liste().find(x=>x.id===id);
    if(!p) return false;
    actif=p; Store.prefix=prefixe(id); tousNiveaux=false;
    document.body.classList.remove('pf-choix');
    majEntete(); filtrePrimaire();
    return true;
  }
  function desactiver(){actif=null;Store.prefix='';tousNiveaux=false;majEntete();filtrePrimaire();}

  // Après le choix : lien direct demandé, sinon la partie de sa classe.
  function ouvrir(){
    const c=cible; cible=null;
    if(c==='#college') return goCollege();
    if(c==='#primaire') return goPrimaire();
    if(COLLEGE.includes(actif.niveau)) goCollege(); else goPrimaire();
  }

  function choisir(id){if(activer(id)) ouvrir();}

  // ── En-tête ──────────────────────────────────────────────────
  const puce=document.createElement('button');
  puce.className='pf-chip'; puce.id='pf-chip'; puce.type='button';
  puce.onclick=()=>{if(liste().length) ecranQui(); else formulaire(null);};
  document.querySelector('.header-right').prepend(puce);
  const titreAccueil=document.querySelector('#hub .welcome h1');
  const titreAccueilOrig=titreAccueil?titreAccueil.innerHTML:'';

  function majEntete(){
    puce.innerHTML=actif
      ?`<span class="pf-chip-av">${esc(actif.avatar)}</span><span class="pf-chip-nom">${esc(actif.nom)}</span>`
      :`<span class="pf-chip-av">👤</span><span class="pf-chip-nom">Profils</span>`;
    puce.title=actif?'Changer de profil':'Créer un profil';
    if(titreAccueil) titreAccueil.innerHTML=actif?`Bonjour ${esc(actif.nom)} !<br>Prêt à réviser ? 🚀`:titreAccueilOrig;
  }

  // ── Filtre de niveau : primaire ──────────────────────────────
  const barreP=document.createElement('div');
  barreP.className='pf-barre'; barreP.hidden=true;
  document.getElementById('subject-cards').before(barreP);

  function niveauPrimaire(){return actif&&PRIMAIRE.includes(actif.niveau)?actif.niveau:null;}
  function filtrePrimaire(){
    const niv=niveauPrimaire(), filtre=niv&&!tousNiveaux;
    let titre=null, visibles=0;
    const fin=()=>{if(titre) titre.classList.toggle('pf-cache',!visibles);};
    document.querySelectorAll('#subject-cards > *').forEach(el=>{
      if(el.classList.contains('group-title')){fin();titre=el;visibles=0;return;}
      const m=el.innerHTML.match(/showCours\('([^']+)'\)/);
      const d=m&&COURS[m[1]];
      const cache=!!(filtre&&d&&d.level!==niv);
      el.classList.toggle('pf-cache',cache);
      if(!cache) visibles++;
    });
    fin();
    barreP.hidden=!niv;
    if(niv) barreP.innerHTML=tousNiveaux
      ?`Tous les niveaux · <button type="button" class="pf-lien" onclick="Profils.voirTous(false)">Voir seulement le ${esc(niv)}</button>`
      :`Classe de ${esc(niv)} · <button type="button" class="pf-lien" onclick="Profils.voirTous(true)">Voir tous les niveaux</button>`;
  }

  // ── Filtre de niveau : collège ───────────────────────────────
  // Point d'accroche : buildCollege (js/college.js) est enveloppée sans être modifiée.
  // On ne lui passe que les leçons du niveau du profil, puis on remet LECONS en état.
  function niveauCollege(){return actif&&COLLEGE.includes(actif.niveau)?actif.niveau:null;}
  if(typeof buildCollege==='function'){
    const buildCollegeOrig=buildCollege;
    buildCollege=function(){
      const niv=niveauCollege();
      if(!niv||tousNiveaux){buildCollegeOrig.apply(this,arguments);}
      else{
        const toutes=LECONS.slice();
        try{window.COLLEGE_FILTRE=niv;LECONS.length=0;toutes.forEach(l=>{if(l.niveau===niv)LECONS.push(l);});buildCollegeOrig.apply(this,arguments);}
        finally{window.COLLEGE_FILTRE=null;LECONS.length=0;toutes.forEach(l=>LECONS.push(l));}
      }
      if(niv){
        const box=document.getElementById('college-cards');
        const b=document.createElement('div'); b.className='pf-barre';
        b.innerHTML=tousNiveaux
          ?`Tous les niveaux · <button type="button" class="pf-lien" onclick="Profils.voirTous(false)">Voir seulement la ${esc(niv)}</button>`
          :`Classe de ${esc(niv)} · <button type="button" class="pf-lien" onclick="Profils.voirTous(true)">Voir tous les niveaux</button>`;
        if(box) box.prepend(b);
      }
    };
  }

  function voirTous(v){
    tousNiveaux=!!v; filtrePrimaire();
    if(document.getElementById('college').classList.contains('active')) buildCollege();
  }

  // ── Écrans ───────────────────────────────────────────────────
  function ecran(id){
    let el=document.getElementById(id);
    if(!el){el=document.createElement('div');el.id=id;el.className='screen';document.getElementById('history').after(el);}
    return el;
  }

  function ecranQui(gestion){
    const l=liste();
    if(!l.length){formulaire(null);return;}
    if(!actif) document.body.classList.add('pf-choix');
    const el=ecran('qui');
    const cartes=l.map(p=>`
      <button type="button" class="pf-carte${actif&&actif.id===p.id?' pf-actif':''}" data-id="${esc(p.id)}">
        <span class="pf-av">${esc(p.avatar)}</span><span class="pf-nom">${esc(p.nom)}</span><span class="pf-niv">${esc(p.niveau)}</span>
      </button>`).join('');
    const lignes=l.map(p=>`
      <div class="pf-ligne" data-id="${esc(p.id)}">
        <span class="pf-av-mini">${esc(p.avatar)}</span><span class="pf-ligne-nom">${esc(p.nom)} · ${esc(p.niveau)}</span>
        <button type="button" class="pf-btn-mini" data-act="modifier">✏️ Modifier</button>
        <button type="button" class="pf-btn-mini pf-danger" data-act="supprimer">🗑️ Supprimer</button>
      </div>`).join('');
    el.innerHTML=`<div class="pf-wrap">
      ${actif?'<button class="btn-hub-back" type="button" data-act="retour">← Retour</button>':''}
      <div class="welcome"><h1>Qui révise ? 👋</h1><p>Touche ton profil</p></div>
      <div class="pf-grille">${cartes}
        <button type="button" class="pf-carte pf-ajout" data-act="ajouter"><span class="pf-av">＋</span><span class="pf-nom">Ajouter</span></button>
      </div>
      <div class="pf-actions">
        <button type="button" class="pf-btn" data-act="gerer">⚙️ Gérer les profils</button>
        <button type="button" class="pf-btn pf-btn-suivi" data-act="suivi">👪 Suivi</button>
      </div>
      <div class="pf-gestion"${gestion?'':' hidden'}>${lignes}</div>
    </div>`;
    el.onclick=e=>{
      const carte=e.target.closest('.pf-carte[data-id]');
      if(carte){choisir(carte.dataset.id);return;}
      const b=e.target.closest('[data-act]'); if(!b) return;
      const ligne=b.closest('.pf-ligne'), id=ligne&&ligne.dataset.id;
      switch(b.dataset.act){
        case 'retour': backHome(); break;
        case 'ajouter': formulaire(null); break;
        case 'gerer': {const g=el.querySelector('.pf-gestion');g.hidden=!g.hidden;break;}
        case 'suivi': if(typeof Suivi!=='undefined') Suivi.afficher(); break;
        case 'modifier': formulaire(liste().find(p=>p.id===id)||null); break;
        case 'supprimer': supprimer(id); break;
      }
    };
    showScreen('qui');
  }

  // Formulaire de création / modification, monté dans un conteneur.
  // opts.plusTard : affiche « Plus tard » ; opts.annuler : fonction du bouton Annuler.
  function monterFormulaire(box,profil,opts){
    let avatar=profil?profil.avatar:AVATARS[0], niveau=profil?profil.niveau:null;
    box.innerHTML=`
      <label class="pf-label">Ton pseudo
        <input class="pf-input" type="text" maxlength="${NOM_MAX}" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="Pseudo" value="${esc(profil?profil.nom:'')}">
      </label>
      <div class="pf-label">Ton avatar</div>
      <div class="pf-avatars">${AVATARS.map(a=>`<button type="button" class="pf-avatar${a===avatar?' pf-sel':''}" data-av="${a}">${a}</button>`).join('')}</div>
      <div class="pf-label">Ta classe</div>
      <div class="pf-niveaux">${NIVEAUX.map(n=>`<button type="button" class="pf-niveau${n===niveau?' pf-sel':''}" data-niv="${n}">${n}</button>`).join('')}</div>
      <div class="pf-msg" role="alert"></div>
      <button type="button" class="btn-primary pf-valider" style="background:var(--maths-color)">${profil?'Enregistrer':"C'est parti ! 🚀"}</button>
      ${opts.plusTard?'<button type="button" class="pf-lien pf-plustard">Plus tard</button>':''}
      ${opts.annuler?'<button type="button" class="btn-secondary pf-annuler">Annuler</button>':''}`;
    const input=box.querySelector('.pf-input'), msg=box.querySelector('.pf-msg');
    box.onclick=e=>{
      const a=e.target.closest('[data-av]');
      if(a){avatar=a.dataset.av;box.querySelectorAll('.pf-avatar').forEach(x=>x.classList.toggle('pf-sel',x===a));return;}
      const n=e.target.closest('[data-niv]');
      if(n){niveau=n.dataset.niv;box.querySelectorAll('.pf-niveau').forEach(x=>x.classList.toggle('pf-sel',x===n));return;}
      if(e.target.closest('.pf-plustard')){plusTard();return;}
      if(e.target.closest('.pf-annuler')){opts.annuler();return;}
      if(e.target.closest('.pf-valider')){
        const nom=input.value.replace(/\s+/g,' ').trim().slice(0,NOM_MAX);
        if(!nom){msg.textContent='Écris ton pseudo.';input.focus();return;}
        if(!niveau){msg.textContent='Choisis ta classe.';return;}
        if(profil) modifier(profil.id,{nom,avatar,niveau}); else creer({nom,avatar,niveau});
      }
    };
  }

  function formulaire(profil){
    const el=ecran('pf-form');
    const vide=!liste().length;
    el.innerHTML=`<div class="pf-wrap">
      <div class="welcome"><h1>${profil?'Modifier le profil':vide?'Crée ton profil':'Nouveau profil'}</h1>
      <p>${profil?'Pseudo, avatar et classe':'Chaque enfant garde ses propres révisions'}</p></div>
      <div class="pf-form-box"></div></div>`;
    monterFormulaire(el.querySelector('.pf-form-box'),profil,{
      plusTard:vide&&!profil,
      annuler:vide?null:()=>ecranQui(!!profil)
    });
    showScreen('pf-form');
  }

  // Carte de création sur l'accueil (aucun profil) : n'empêche pas d'utiliser le site.
  function carteAccueil(){
    if(document.getElementById('pf-accueil')) return;
    const c=document.createElement('div');
    c.id='pf-accueil'; c.className='pf-accueil';
    c.innerHTML=`<div class="pf-accueil-titre">👤 Crée ton profil</div>
      <p class="pf-accueil-txt">Pour garder tes progrès, même si quelqu'un d'autre révise sur cette tablette.</p>
      <div class="pf-form-box"></div>`;
    const hub=document.querySelector('#hub .hub-cards');
    hub.before(c);
    monterFormulaire(c.querySelector('.pf-form-box'),null,{plusTard:true});
  }
  function retirerCarteAccueil(){const c=document.getElementById('pf-accueil');if(c)c.remove();}

  function plusTard(){
    localStorage.setItem(K_PLUSTARD,'1');
    retirerCarteAccueil(); desactiver(); goHub();
  }

  function creer(d){
    const l=liste();
    const p={id:nouvelId(),nom:d.nom,avatar:d.avatar,niveau:d.niveau};
    if(!l.length) migrer(p.id);
    l.push(p); enregistrer(l);
    localStorage.removeItem(K_PLUSTARD);
    retirerCarteAccueil();
    choisir(p.id);
  }

  function modifier(id,d){
    const l=liste(), p=l.find(x=>x.id===id); if(!p) return;
    Object.assign(p,d); enregistrer(l);
    if(actif&&actif.id===id) activer(id);
    ecranQui(true);
  }

  function supprimer(id){
    const l=liste(), p=l.find(x=>x.id===id); if(!p) return;
    if(!confirm(`Supprimer le profil « ${p.nom} » et toutes ses révisions sur cet appareil ?`)) return;
    clesProfil(id).forEach(k=>localStorage.removeItem(prefixe(id)+k));
    const reste=l.filter(x=>x.id!==id); enregistrer(reste);
    if(actif&&actif.id===id) desactiver();
    if(!reste.length){document.body.classList.remove('pf-choix');goHub();carteAccueil();return;}
    if(reste.length===1&&!actif) activer(reste[0].id); // comme au démarrage : un seul profil, sélection automatique
    ecranQui(true);
  }

  // ── Démarrage ────────────────────────────────────────────────
  // Un seul profil : sélection automatique, tout de suite (avant app.js).
  const depart=liste();
  if(depart.length===1) activer(depart[0].id);
  else if(depart.length>=2) document.body.classList.add('pf-choix');
  majEntete();

  App.on('ready',()=>{
    const l=liste();
    if(l.length>=2&&!actif) ecranQui();
    else if(l.length===1&&actif){
      filtrePrimaire();
      if(!cible) ouvrir(); else cible=null;
    }
    else if(!l.length&&!localStorage.getItem(K_PLUSTARD)) carteAccueil();
  });

  return {AVATARS,NIVEAUX,liste,lire,clesProfil,choisir,voirTous,ecranQui,formulaire,
    actif:()=>actif,prefixe};
})();
