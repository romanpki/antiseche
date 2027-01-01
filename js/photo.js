// L'Antisèche : créer une leçon (CE2 à 3e) à partir de photos du cahier.
// Les photos sont réduites dans le navigateur, envoyées une fois à Claude, puis oubliées.
// Bibliothèque commune à la famille (mode code famille, via le Worker) ou locale (clé personnelle).
// Dépend de core.js (apiKey, isFamilyCode, callClaude, claudeText, PROXY_URL, MODEL_GENERATION, App, esc, showScreen)
// de college.js (LECONS, matieresDe, ecoleDe, coursDe, buildCollege, errKey) et de primaire.js (buildHomeCards).

const Photo=(()=>{
  const MAX_PHOTOS=10, COTE_MAX=1600, QUALITE=0.8;
  const CACHE_FAMILLE='ant_lecons_famille_cache', LOCALES='ant_lecons_locales';
  const ID_OK=/^u-[A-Za-z0-9_-]{1,40}$/;
  const NIVEAUX=[...CLASSES_PRIMAIRE,...CLASSES_COLLEGE];
  const st={maxTotal:5_500_000, images:[], matiere:'svt', niveau:'6e', brouillon:null, notice:'', occupe:false};

  // ── Validation d'une leçon (réponse de Claude ou leçon stockée) ──
  const txt=v=>typeof v==='string'?v.trim():'';
  function validerQuestion(q){
    if(!q||typeof q!=='object') return null;
    const question=txt(q.question); if(!question) return null;
    if(q.type==='qcm'){
      const choix=Array.isArray(q.choix)?q.choix.map(txt):[];
      // 3 ou 4 choix : l'affichage numérote A à D.
      if(choix.length<3||choix.length>4||choix.some(c=>!c)) return null;
      if(!Number.isInteger(q.bonne)||q.bonne<0||q.bonne>=choix.length) return null;
      return {type:'qcm',question,choix,bonne:q.bonne,explication:txt(q.explication)};
    }
    if(q.type==='vf'){
      if(typeof q.vrai!=='boolean') return null;
      return {type:'vf',question,vrai:q.vrai,attendu:txt(q.attendu)||txt(q.explication)};
    }
    if(q.type==='trous'){
      const reponses=Array.isArray(q.reponses)?q.reponses.map(r=>typeof r==='number'?String(r):txt(r)):[];
      const trous=(question.match(/_{3,}/g)||[]).length;
      if(!reponses.length||reponses.some(r=>!r)||trous!==reponses.length) return null;
      return {type:'trous',question,reponses,explication:txt(q.explication)};
    }
    if(q.type==='ouverte'){
      const attendu=txt(q.attendu); if(!attendu) return null;
      const notions=Array.isArray(q.notions)?q.notions.map(txt).filter(Boolean):[];
      return {type:'ouverte',question,attendu,notions};
    }
    return null;
  }
  function validerQuestions(list){return (Array.isArray(list)?list:[]).map(validerQuestion).filter(Boolean);}

  // Leçon stockée (Worker ou appareil) : on ne garde que ce que l'affichage sait montrer sans risque.
  function validerStockee(l){
    if(!l||typeof l!=='object'||!ID_OK.test(l.id||'')) return null;
    if(!NIVEAUX.includes(l.niveau)||!Object.hasOwn(matieresDe(l.niveau),l.matiere)) return null;
    const titre=txt(l.titre).slice(0,120), questions=validerQuestions(l.questions);
    if(!titre||!questions.length) return null;
    return {id:l.id,titre,matiere:l.matiere,niveau:l.niveau,questions,cree:txt(l.cree),aVerifier:l.aVerifier!==false,source:'photo',
      ...(l.seulementIci?{seulementIci:true}:{})};
  }

  // ── Stockage ──
  const lire=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v:[];}catch(e){return [];}};
  const ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){console.warn('photo: stockage local plein',e);}};
  const famille=()=>isFamilyCode(apiKey)&&!!PROXY_URL;
  const route=p=>PROXY_URL.replace(/\/+$/,'')+'/lessons'+(p?'/'+encodeURIComponent(p):'');
  async function worker(method,p,body){
    const r=await fetch(route(p),{method,headers:{'Content-Type':'application/json','x-family-code':apiKey},...(body?{body:JSON.stringify(body)}:{})});
    let j=null; try{j=await r.json();}catch(e){}
    return {status:r.status,ok:r.ok,json:j};
  }
  const pourStockage=l=>{const c={...l};delete c.seulementIci;return c;};

  async function charger(){
    let liste;
    if(famille()){
      let cache=lire(CACHE_FAMILLE);
      try{
        const r=await worker('GET');
        if(r.ok&&r.json&&Array.isArray(r.json.lecons)){
          const serveur=r.json.lecons.map(validerStockee).filter(Boolean);
          const ids=new Set(serveur.map(l=>l.id));
          // Leçons gardées seulement ici (Worker indisponible au moment de l'enregistrement) : on réessaie de les envoyer.
          const enAttente=cache.filter(l=>l&&l.seulementIci&&!ids.has(l.id));
          for(const l of enAttente){
            try{const p=await worker('POST','',pourStockage(l)); if(p.ok){delete l.seulementIci;}}catch(e){}
          }
          cache=[...serveur,...enAttente];
          ecrire(CACHE_FAMILLE,cache);
        }
      }catch(e){/* Worker injoignable : copie locale */}
      liste=cache;
    }else liste=lire(LOCALES);
    remplacer(liste.map(validerStockee).filter(Boolean));
  }

  function remplacer(liste){
    for(let i=LECONS.length-1;i>=0;i--) if(LECONS[i].source==='photo'&&ID_OK.test(LECONS[i].id)) LECONS.splice(i,1);
    liste.sort((a,b)=>a.id<b.id?-1:1).forEach(l=>LECONS.push(l));
    rafraichir();
  }

  // Redessine l'accueil visible (Primaire ou Collège).
  const actif=id=>document.getElementById(id).classList.contains('active');
  function rafraichir(){if(actif('college')) buildCollege(); else if(actif('home')) buildHomeCards();}

  async function enregistrer(l){
    if(!famille()){
      ecrire(LOCALES,[...lire(LOCALES).filter(x=>x.id!==l.id),l]);
      return 'Leçon enregistrée sur cet appareil.';
    }
    let ok=false;
    try{ok=(await worker('POST','',pourStockage(l))).ok;}catch(e){}
    if(!ok) l.seulementIci=true;
    const cache=lire(CACHE_FAMILLE).filter(x=>x.id!==l.id);
    cache.push(l);
    ecrire(CACHE_FAMILLE,cache);
    return ok?'Leçon enregistrée pour toute la famille.':'Leçon enregistrée sur cet appareil seulement.';
  }

  async function supprimer(id){
    const l=LECONS.find(x=>x.id===id); if(!l) return;
    if(!confirm(`Supprimer la leçon « ${l.titre} » ?`)) return;
    if(famille()&&!l.seulementIci){
      let r=null;
      try{r=await worker('DELETE',id);}catch(e){}
      // 404/405/501 : rien à supprimer côté Worker. Autre échec : on garde la leçon pour ne pas la voir revenir.
      if(!r||!(r.ok||[404,405,501].includes(r.status))){
        st.notice='Suppression impossible pour l\'instant. Réessaie plus tard.';
        rafraichir(); return;
      }
    }
    ecrire(CACHE_FAMILLE,lire(CACHE_FAMILLE).filter(x=>x.id!==id));
    ecrire(LOCALES,lire(LOCALES).filter(x=>x.id!==id));
    try{Store.remove(errKey(id));}catch(e){}
    const i=LECONS.indexOf(l); if(i>=0) LECONS.splice(i,1);
    st.notice='Leçon supprimée.';
    rafraichir();
  }

  // ── Écrans Primaire et Collège : bouton, badges, suppression ──
  function habiller(box){
    const bar=document.createElement('div');
    bar.className='photo-bar';
    bar.innerHTML=(apiKey?`<button class="photo-new" type="button">📷 Nouvelle leçon</button>`:'')+
      (st.notice?`<div class="photo-notice">${esc(st.notice)}</div>`:'');
    st.notice='';
    if(bar.innerHTML) box.prepend(bar);
    const nb=bar.querySelector('.photo-new'); if(nb) nb.addEventListener('click',ouvrir);
    box.querySelectorAll('.lecon-item').forEach(item=>{
      const b=item.querySelector('.btn-lecon');
      const m=b&&(b.getAttribute('onclick')||'').match(/(?:startLecon|choisirLecon)\('(u-[A-Za-z0-9_-]+)'/);
      const l=m&&LECONS.find(x=>x.id===m[1]); if(!l) return;
      item.classList.add('lecon-photo');
      if(l.aVerifier) item.querySelector('.lecon-title').insertAdjacentHTML('beforeend',' <span class="badge-verifier">à vérifier</span>');
      const del=document.createElement('button');
      del.type='button'; del.className='btn-lecon-suppr'; del.title='Supprimer la leçon'; del.textContent='🗑';
      del.setAttribute('aria-label','Supprimer la leçon');
      del.addEventListener('click',()=>supprimer(l.id));
      item.querySelector('.lecon-btns').appendChild(del);
    });
  }
  App.on('college',d=>habiller(d.box));
  App.on('primaire',d=>habiller(d.box));

  // ── Écran de création ──
  const ecran=document.createElement('div');
  ecran.id='photo'; ecran.className='screen';
  ecran.innerHTML=`<div class="photo-wrap">
    <button class="btn-hub-back" type="button" data-act="retour">← Retour</button>
    <div class="welcome"><h1>Nouvelle leçon 📷</h1><p>Prends en photo la leçon de ton cahier</p></div>
    <div id="photo-body"></div></div>`;
  document.body.insertBefore(ecran,document.querySelector('body > script'));
  const corps=()=>document.getElementById('photo-body');

  function ouvrir(){
    st.images=[]; st.brouillon=null;
    const primaire=actif('home');
    if(classeVue) st.niveau=classeVue; else if(estPrimaire(st.niveau)!==primaire) st.niveau=primaire?'CM1':'6e';
    showScreen('photo');
    formulaire();
  }
  function retour(){st.images=[];st.brouillon=null;backHome();}

  function formulaire(message){
    const mats=matieresDe(st.niveau);
    if(!mats[st.matiere]) st.matiere=Object.keys(mats)[0];
    const opts=Object.entries(mats).map(([k,m])=>`<option value="${k}"${k===st.matiere?' selected':''}>${m.icon} ${esc(m.label)}</option>`).join('');
    const nivs=NIVEAUX.map(n=>`<option${n===st.niveau?' selected':''}>${n}</option>`).join('');
    const vign=st.images.map((i,k)=>`<span class="photo-vign"><img class="photo-thumb" alt="Photo ${k+1}" src="data:image/jpeg;base64,${i}"><button type="button" class="photo-suppr" data-suppr="${k}" aria-label="Retirer la photo ${k+1}">✕</button></span>`).join('');
    const plein=st.images.length>=MAX_PHOTOS;
    corps().innerHTML=`<div class="photo-card">
      <label class="photo-label">Matière
        <select id="photo-matiere" class="photo-select">${opts}</select></label>
      <label class="photo-label">Niveau
        <select id="photo-niveau" class="photo-select">${nivs}</select></label>
      <div class="photo-label">Photos de la leçon (1 à ${MAX_PHOTOS})</div>
      <label class="photo-pick${plein?' photo-pick-off':''}">📷 ${st.images.length?'Ajouter des photos':'Choisir ou prendre des photos'}
        <input id="photo-input" type="file" accept="image/*" multiple${plein?' disabled':''}></label>
      <div class="photo-thumbs">${vign}</div>
      <div class="photo-msg" id="photo-msg">${message?esc(message):st.images.length?`${st.images.length} photo${st.images.length>1?'s':''} prête${st.images.length>1?'s':''}.`:''}</div>
      <button class="btn-primary photo-go" type="button" data-act="creer"${st.images.length?'':' disabled'}>✨ Créer la leçon</button>
      <p class="photo-note">Les photos servent seulement à créer la leçon : elles ne sont pas gardées.</p>
    </div>`;
    document.getElementById('photo-matiere').addEventListener('change',e=>st.matiere=e.target.value);
    document.getElementById('photo-niveau').addEventListener('change',e=>{st.niveau=e.target.value;formulaire();});
    document.getElementById('photo-input').addEventListener('change',e=>{const f=[...e.target.files];e.target.value='';choisir(f);});
    corps().querySelectorAll('[data-suppr]').forEach(b=>b.addEventListener('click',()=>{st.images.splice(+b.dataset.suppr,1);formulaire();}));
  }

  function reduire(file){
    return new Promise((res,rej)=>{
      const url=URL.createObjectURL(file), img=new Image();
      img.onload=()=>{
        try{
          const k=Math.min(1,COTE_MAX/Math.max(img.naturalWidth,img.naturalHeight));
          const c=document.createElement('canvas');
          c.width=Math.max(1,Math.round(img.naturalWidth*k)); c.height=Math.max(1,Math.round(img.naturalHeight*k));
          const ctx=c.getContext('2d');
          ctx.fillStyle='#fff'; ctx.fillRect(0,0,c.width,c.height);
          ctx.drawImage(img,0,0,c.width,c.height);
          const data=c.toDataURL('image/jpeg',QUALITE).split(',')[1];
          c.width=c.height=0; // libère la mémoire sur iPad
          res(data);
        }catch(e){rej(e);}finally{URL.revokeObjectURL(url);}
      };
      img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('image illisible'));};
      img.src=url;
    });
  }

  async function choisir(files){
    files=[...(files||[])];
    if(!files.length) return;
    const place=MAX_PHOTOS-st.images.length;
    if(files.length>place) return formulaire(place>0
      ?`${MAX_PHOTOS} photos au maximum : tu peux encore en ajouter ${place}.`
      :`${MAX_PHOTOS} photos au maximum. Retire une photo pour en ajouter une autre.`);
    document.getElementById('photo-msg').textContent='⏳ Préparation des photos…';
    let images;
    try{images=[];for(const f of files) images.push(await reduire(f));}
    catch(e){return formulaire('Une des photos ne peut pas être ouverte. Essaie avec une autre photo.');}
    const total=[...st.images,...images].reduce((s,i)=>s+i.length,0);
    if(total>st.maxTotal){
      return formulaire(`Les photos sont trop lourdes (${(total/1e6).toFixed(1).replace('.',',')} Mo, maximum ${(st.maxTotal/1e6).toFixed(1).replace('.',',')} Mo). Ajoute moins de photos.`);
    }
    st.images=[...st.images,...images];
    formulaire();
  }

  function consigne(){
    const m=matieresDe(st.niveau)[st.matiere], n=st.images.length;
    return `Voici ${n} photo${n>1?'s':''} d'une leçon de ${m.label} recopiée dans le cahier d'un élève de ${st.niveau} (${ecoleDe(st.niveau)}, France).
Crée une leçon de révision en t'appuyant UNIQUEMENT sur ce qui est écrit sur les photos. N'ajoute aucune notion absente du cahier.
Règles :
- Un titre court, qui reprend le titre de la leçon.
- Entre 10 et 15 questions variées qui couvrent toute la leçon, adaptées à un élève de ${st.niveau} : des "qcm", des "vf", des "trous" et quelques "ouverte".
- N'écris aucun nom de personne ni d'établissement qui figurerait sur les photos (nom de l'élève, du professeur, du collège ou de l'école), ni dans le titre ni dans les questions. Les personnages, auteurs et lieux étudiés dans la leçon restent permis.
- Formulations simples, en français, sans tiret long.
- Si les photos sont illisibles ou ne montrent pas une leçon, réponds seulement {"erreur":"illisible"}.
Formats des questions (respecte exactement les noms des champs) :
{"type":"qcm","question":"…","choix":["…","…","…","…"],"bonne":0,"explication":"…"}  (4 choix, "bonne" = position de la bonne réponse en partant de 0)
{"type":"vf","question":"affirmation","vrai":true,"attendu":"Vrai : … ou Faux : … avec la correction"}
{"type":"trous","question":"phrase avec ___ à la place de chaque mot manquant","reponses":["mot1"],"explication":"…"}  (autant de ___ que de réponses ; graphies acceptées séparées par |)
{"type":"ouverte","question":"…","attendu":"réponse idéale en une ou deux phrases","notions":["notion clé", "…"]}
Réponds avec le JSON seul, sans texte autour : {"titre":"…","questions":[…]}`;
  }

  function attente(){
    corps().innerHTML=`<div class="photo-card photo-attente">
      <div class="spinner"></div>
      <div class="loading-text">Claude lit ton cahier et prépare les questions…</div>
      <p class="photo-note">Cela peut prendre une minute. Garde cette page ouverte.</p></div>`;
  }

  function erreur(msg){
    corps().innerHTML=`<div class="photo-card">
      <div class="photo-erreur">${esc(msg)}</div>
      <button class="btn-primary photo-go" type="button" data-act="creer">↻ Réessayer</button>
      <button class="btn-secondary" type="button" data-act="form">📷 Changer les photos</button></div>`;
  }

  function lireReponse(json){
    const t=claudeText(json);
    const a=t.indexOf('{'), b=t.lastIndexOf('}');
    if(a<0||b<a) throw new Error('format');
    return JSON.parse(t.slice(a,b+1));
  }

  async function creer(){
    if(st.occupe||!st.images.length) return;
    st.occupe=true; attente();
    try{
      const json=await callClaude({model:MODEL_GENERATION,max_tokens:8000,output_config:{effort:'medium'},messages:[{role:'user',content:[
        ...st.images.map(data=>({type:'image',source:{type:'base64',media_type:'image/jpeg',data}})),
        {type:'text',text:consigne()}]}]});
      let r;
      try{r=lireReponse(json);}catch(e){return erreur("La réponse de Claude n'est pas lisible. Réessaie.");}
      if(r&&r.erreur) return erreur("Les photos ne sont pas assez lisibles. Reprends-les bien à plat, avec de la lumière, puis réessaie.");
      const titre=txt(r&&r.titre).slice(0,120);
      const questions=validerQuestions(r&&r.questions).slice(0,15);
      if(!titre||questions.length<5) return erreur(`Claude n'a pas créé assez de bonnes questions (${questions.length} sur 5 minimum). Réessaie.`);
      const d=new Date(), p=x=>String(x).padStart(2,'0');
      st.brouillon={id:'u-'+Date.now(),titre,matiere:st.matiere,niveau:st.niveau,questions,
        cree:`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`,aVerifier:true,source:'photo'};
      apercu();
    }catch(e){
      const m=String(e&&e.message||'');
      erreur(/Failed to fetch|Load failed|NetworkError/i.test(m)?'Pas de connexion. Vérifie internet puis réessaie.':m||'Erreur inconnue. Réessaie.');
    }finally{st.occupe=false;}
  }

  function apercu(){
    const l=st.brouillon, m=matieresDe(l.niveau)[l.matiere];
    const tag={qcm:'QCM',vf:'Vrai ou faux',trous:'Texte à trous',ouverte:'Question écrite'};
    const qs=l.questions.slice(0,3).map(q=>`<li><span class="photo-tag">${tag[q.type]}</span> ${esc(q.question)}</li>`).join('');
    corps().innerHTML=`<div class="photo-card">
      <div class="photo-titre">${esc(l.titre)}</div>
      <div class="photo-meta">${m.icon} ${esc(m.label)} · ${l.niveau} · ${l.questions.length} questions</div>
      <ol class="photo-qs">${qs}</ol>
      <div class="photo-avert">Leçon créée automatiquement : vérifie-la avec ton cahier.</div>
      <button class="btn-primary photo-go" type="button" data-act="garder">💾 Enregistrer</button>
      <button class="btn-secondary" type="button" data-act="jeter">🗑 Jeter</button></div>`;
  }

  async function garder(){
    const l=st.brouillon; if(!l||st.occupe) return;
    st.occupe=true;
    const btn=corps().querySelector('[data-act="garder"]'); if(btn){btn.disabled=true;btn.textContent='⏳ Enregistrement…';}
    try{
      st.notice=await enregistrer(l);
      LECONS.push(validerStockee(l));
    }finally{st.occupe=false;}
    st.brouillon=null; st.images=[];
    // Retour sur la classe de la leçon, avec sa carte ouverte.
    cartesOuvertes.add(estPrimaire(l.niveau)?(COURS[coursDe(l)]?coursDe(l):'autres'):l.niveau+':'+l.matiere);
    if(estPrimaire(l.niveau)||classeVue) goClasse(l.niveau); else showCollege();
  }

  ecran.addEventListener('click',e=>{
    const a=e.target.closest('[data-act]'); if(!a||a.disabled) return;
    ({retour,creer,garder,form:()=>{st.images=[];formulaire();},jeter:()=>{st.brouillon=null;st.images=[];formulaire();}})[a.dataset.act]();
  });

  // Au démarrage, puis quand la clé ou le code change.
  App.on('ready',()=>{
    charger();
    const inp=document.getElementById('apiKeyInput');
    if(inp) inp.addEventListener('change',()=>charger());
  });

  return {st,reduire,charger,valider:validerQuestions};
})();
