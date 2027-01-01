// L'Antisèche : suivi parent (bouton « 👪 Suivi » de l'écran « Qui révise ? »).
// Lit les données de chaque profil sans changer le profil actif.
// Les périodes se calculent avec h.id (= Date.now() à l'enregistrement).

const Suivi=(function(){
  const JOUR=86400000;
  const SEUIL_FAIBLE=60;   // score moyen sous lequel une matière / période est à retravailler
  const DERNIERES=3;       // sessions récentes prises en compte par matière / période
  const RATES_MAX=8;

  function libelle(h){
    if(h.mode==='lecon'||h.mode==='brevet') return {matiere:`${h.label||'Collège'} ${h.level||''}`.trim(),lecon:h.period||''};
    const c=COURS[h.subject];
    return {matiere:c?`${c.shortLabel} ${c.level}`:String(h.subject||''),lecon:h.period||''};
  }

  // Calcule les chiffres d'un profil. now : instant de référence (tests).
  function stats(id,now){
    now=now||Date.now();
    const hist=(Profils.lire(id,'cm2_history',[])||[]).filter(h=>h&&typeof h.id==='number');
    const h7=hist.filter(h=>now-h.id<7*JOUR), h30=hist.filter(h=>now-h.id<30*JOUR);
    const moy=l=>l.length?Math.round(l.reduce((s,h)=>s+(+h.pct||0),0)/l.length):null;
    const derniere=hist.reduce((m,h)=>!m||h.id>m.id?h:m,null);

    // Matières et leçons travaillées sur 30 jours (avec le nombre de sessions)
    const matieres={}, lecons={};
    h30.forEach(h=>{
      const l=libelle(h);
      matieres[l.matiere]=(matieres[l.matiere]||0)+1;
      const k=l.lecon?`${l.matiere} · ${l.lecon}`:l.matiere;
      lecons[k]=(lecons[k]||0)+1;
    });

    // Primaire : matières / périodes dont les dernières sessions sont faibles
    const groupes={};
    hist.filter(h=>h.mode!=='lecon'&&h.mode!=='brevet').sort((a,b)=>b.id-a.id).forEach(h=>{
      const l=libelle(h), k=l.lecon?`${l.matiere} · ${l.lecon}`:l.matiere;
      (groupes[k]=groupes[k]||[]).push(h);
    });
    const faibles=Object.entries(groupes).map(([k,l])=>({nom:k,moyenne:moy(l.slice(0,DERNIERES)),sessions:l.length}))
      .filter(g=>g.moyenne<SEUIL_FAIBLE).sort((a,b)=>a.moyenne-b.moyenne);

    // Primaire : questions ratées récentes (30 jours, sans doublon)
    const vus=new Set(), rates=[];
    h30.filter(h=>h.mode!=='lecon'&&h.mode!=='brevet').sort((a,b)=>b.id-a.id).forEach(h=>{
      (h.rates||[]).forEach(q=>{
        if(rates.length>=RATES_MAX||vus.has(q)) return;
        vus.add(q); rates.push({q,matiere:libelle(h).matiere});
      });
    });

    // Collège : questions en erreur par leçon (ant_err_<id> du profil)
    const erreurs=[];
    Profils.clesProfil(id).filter(k=>k.startsWith('ant_err_')).forEach(k=>{
      const lid=k.slice('ant_err_'.length), idx=Profils.lire(id,k,[])||[];
      const lec=(typeof LECONS!=='undefined'?LECONS:[]).find(l=>l.id===lid);
      if(!lec||!idx.length) return;
      const qs=idx.map(i=>lec.questions[i]).filter(Boolean).map(q=>String(q.question).replace(/_{3,}/g,'…'));
      if(qs.length) erreurs.push({id:lid,titre:lec.titre,niveau:lec.niveau,matiere:lec.matiere,questions:qs});
    });

    return {
      sessions7:h7.length, sessions30:h30.length, total:hist.length,
      moyenne30:moy(h30), moyenne:moy(hist),
      derniere:derniere?new Date(derniere.id).toLocaleDateString('fr-FR'):null,
      matieres, lecons, faibles, rates, erreurs
    };
  }

  function carte(p){
    const s=stats(p.id);
    const sc=v=>v===null?'':v>=80?'sv-bon':v>=50?'sv-moyen':'sv-faible';
    const puces=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<span class="sv-puce">${esc(k)} <b>(${n})</b></span>`).join('');
    const matiereCollege=m=>typeof metaMatiere!=='undefined'?metaMatiere(m).label:m;
    const erreurs=s.erreurs.map(e=>`
      <div class="sv-bloc">
        <div class="sv-bloc-titre">${esc(matiereCollege(e.matiere))} ${esc(e.niveau)} · ${esc(e.titre)} <span class="sv-nb">${e.questions.length} question${e.questions.length>1?'s':''}</span></div>
        <ul>${e.questions.slice(0,6).map(q=>`<li>${esc(q)}</li>`).join('')}${e.questions.length>6?`<li class="sv-plus">et ${e.questions.length-6} autre${e.questions.length-6>1?'s':''}</li>`:''}</ul>
      </div>`).join('');
    const faibles=s.faibles.map(f=>`<li>${esc(f.nom)} : <b class="${sc(f.moyenne)}">${f.moyenne} %</b> <span class="sv-nb">(${f.sessions} session${f.sessions>1?'s':''})</span></li>`).join('');
    const rates=s.rates.map(r=>`<li>${esc(r.q)} <span class="sv-nb">${esc(r.matiere)}</span></li>`).join('');
    const rien=!erreurs&&!faibles&&!rates;
    return `<div class="sv-carte" data-id="${esc(p.id)}">
      <div class="sv-tete"><span class="sv-av">${esc(p.avatar)}</span><span class="sv-nom">${esc(p.nom)}</span><span class="sv-niv">${esc(p.niveau)}</span></div>
      <div class="sv-chiffres">
        <div class="sv-chiffre"><b data-k="s7">${s.sessions7}</b><span>sessions sur 7 jours</span></div>
        <div class="sv-chiffre"><b data-k="s30">${s.sessions30}</b><span>sessions sur 30 jours</span></div>
        <div class="sv-chiffre"><b data-k="moy" class="${sc(s.moyenne30)}">${s.moyenne30===null?'·':s.moyenne30+' %'}</b><span>score moyen (30 jours)</span></div>
        <div class="sv-chiffre"><b data-k="der">${s.derniere||'·'}</b><span>dernière session</span></div>
      </div>
      ${s.total?'':'<p class="sv-vide">Aucune session enregistrée pour l\'instant.</p>'}
      ${Object.keys(s.matieres).length?`<div class="sv-section">Matières travaillées (30 jours)</div><div class="sv-puces" data-k="matieres">${puces(s.matieres)}</div>
      <div class="sv-section">Leçons et périodes</div><div class="sv-puces" data-k="lecons">${puces(s.lecons)}</div>`:''}
      ${s.total||erreurs?`<div class="sv-section">À retravailler</div>${rien?'<p class="sv-vide">Rien de particulier : bravo !</p>':''}`:''}
      ${erreurs?`<div class="sv-sous" data-k="erreurs">Leçons du cahier : questions en erreur</div>${erreurs}`:''}
      ${faibles?`<div class="sv-sous">Primaire : scores faibles (${DERNIERES} dernières sessions)</div><ul class="sv-liste" data-k="faibles">${faibles}</ul>`:''}
      ${rates?`<div class="sv-sous">Primaire : questions ratées récemment</div><ul class="sv-liste" data-k="rates">${rates}</ul>`:''}
    </div>`;
  }

  function afficher(){
    let el=document.getElementById('suivi');
    if(!el){el=document.createElement('div');el.id='suivi';el.className='screen';document.getElementById('history').after(el);}
    const l=Profils.liste();
    el.innerHTML=`<div class="history-header">
        <button class="btn-back" type="button" onclick="Profils.ecranQui()">←</button>
        <div style="font-family:'Fredoka One',cursive;font-size:1.1rem">👪 Suivi des révisions</div>
      </div>
      <div class="sv-body">${l.length?l.map(carte).join(''):'<p class="sv-vide">Aucun profil.</p>'}<div id="sv-conso"></div></div>`;
    showScreen('suivi');
    conso();
  }

  // Consommation API par code (mode famille uniquement, Worker 2026-12-17 ou plus).
  async function conso(){
    const box=document.getElementById('sv-conso');
    if(!box||!isFamilyCode(apiKey)||!PROXY_URL) return;
    box.innerHTML='<div class="sv-carte"><div class="sv-sous">Consommation API</div><p class="sv-vide">Chargement…</p></div>';
    try{
      const r=await fetch(PROXY_URL.replace(/\/$/,'')+'/usage',{headers:{'x-family-code':apiKey}});
      if(!r.ok) throw new Error(r.status);
      const j=await r.json();
      const eur=v=>(v||0).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' $';
      const mois=Object.keys(j.mois).sort().reverse();
      const nomMois=m=>new Date(m+'-15').toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
      box.innerHTML=`<div class="sv-carte"><div class="sv-sous">Consommation API (estimation)</div>
        <table class="sv-conso"><tr><th>Code</th>${mois.map(m=>`<th>${esc(nomMois(m))}</th>`).join('')}</tr>
        ${Object.keys(j.mois[mois[0]]).map(n=>`<tr><td>${esc(n)}</td>${mois.map(m=>{const u=j.mois[m][n]||{};
          return `<td><strong>${eur(u.cout)}</strong><br><span>${u.appels||0} appels${u.images?` · ${u.images} photos`:''}</span></td>`;}).join('')}</tr>`).join('')}
        </table>
        <p class="sv-note">Estimation à partir des tokens comptés par le Worker. La facture réelle est dans la Console Anthropic.</p></div>`;
    }catch(e){
      box.innerHTML=`<div class="sv-carte"><div class="sv-sous">Consommation API</div><p class="sv-vide">Indisponible : le Worker doit être mis à jour (version du 17/12).</p></div>`;
    }
  }

  return {stats,afficher};
})();
