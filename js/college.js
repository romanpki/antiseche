// ════════════════════════════════════════════════════════════════
// COLLÈGE · leçons à questions fixes (générées à partir des photos du cours)
// Types : qcm, vf (vrai/faux), trous (texte à trous), ouverte (réponse idéale)
// Dépend de index.html : apiKey, callClaude, MODEL_CORRECTION, showScreen
// ════════════════════════════════════════════════════════════════

const MATIERES_COLLEGE = {
  svt:      {label:"SVT",               icon:"🌿", color:"sciences"},
  allemand: {label:"Allemand",          icon:"🇩🇪", color:"emc"},
  anglais:  {label:"Anglais",           icon:"🇬🇧", color:"emc"},
  francais: {label:"Français",          icon:"✍️", color:"francais"},
  maths:    {label:"Mathématiques",     icon:"🔢", color:"maths"},
  histgeo:  {label:"Histoire-Géo",      icon:"🏛️", color:"histoire"},
  physique: {label:"Physique-Chimie",   icon:"⚗️", color:"geo"},
  techno:   {label:"Technologie",       icon:"⚙️", color:"geo"},
};
const MATIERES_PRIMAIRE = {
  francais: {label:"Français",          icon:"✍️", color:"francais"},
  maths:    {label:"Mathématiques",     icon:"🔢", color:"maths"},
  histoire: {label:"Histoire",          icon:"🏛️", color:"histoire"},
  geo:      {label:"Géographie",        icon:"🌍", color:"geo"},
  sciences: {label:"Sciences",          icon:"🔬", color:"sciences"},
  emc:      {label:"EMC",               icon:"⚖️", color:"emc"},
  anglais:  {label:"Anglais",           icon:"🇬🇧", color:"emc"},
};
const matieresDe=niv=>estPrimaire(niv)?MATIERES_PRIMAIRE:MATIERES_COLLEGE;
const metaMatiere=m=>MATIERES_COLLEGE[m]||MATIERES_PRIMAIRE[m]||{label:m,icon:'📘',color:'maths'};
const NIVEAUX_COLLEGE = ['6e','5e','4e','3e'];

let lecon=null, lqList=[], lqIndex=0, lqResults=[], lqDefi=false;

const norm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ').trim();
const errKey=id=>`ant_err_${id}`;
function getErrors(id){return Store.get(errKey(id),[]);}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

// ── Écran Collège : niveau → une carte repliable par matière ─────
// Chaque carte réunit le programme (cours + quiz générés) et les leçons du cahier.
const COURS_VERS_MATIERE={histoire:'histgeo',geo:'histgeo',emc:'histgeo',sciences:'svt',svt:'svt',
  physique:'physique',techno:'techno',francais:'francais',maths:'maths',anglais:'anglais',allemand:'allemand'};
const ORDRE_MATIERES=['francais','maths','histgeo','svt','physique','techno','anglais','allemand'];
const cartesOuvertes=new Set();
function matiereDuCours(id){return COURS_VERS_MATIERE[id.split('-')[0]]||id.split('-')[0];}
function programmeDe(niv,mat){
  if(typeof COURS==='undefined') return [];
  return Object.entries(COURS).filter(([id,c])=>c.level===niv&&(!mat||matiereDuCours(id)===mat));
}
function labelMatiere(m,niv){
  if(m==='svt'&&niv==='6e') return 'Sciences et technologie';
  if(m==='histgeo') return 'Histoire-Géo · EMC';
  return (MATIERES_COLLEGE[m]||{label:m}).label;
}

// Une leçon du cahier : réviser, reprendre ses erreurs, mode défi.
function itemLecon(l,color){
  const nErr=getErrors(l.id).length;
  return `<div class="lecon-item">
    <div class="lecon-title">${esc(l.titre)}<span class="lecon-count">${l.questions.length} questions · leçon du cahier</span></div>
    <div class="lecon-btns">
      <button class="btn-lecon" style="background:var(--${color}-color)" onclick="choisirLecon('${l.id}')">▶ Réviser</button>
      ${nErr?`<button class="btn-lecon-err" onclick="startLecon('${l.id}',true)">↻ Mes erreurs (${nErr})</button>`:''}
      <button class="btn-lecon-defi" title="Les QCM deviennent des questions à écrire" onclick="startLecon('${l.id}',false,true)">🎯 Défi</button>
    </div>
  </div>`;
}

// ── Leçons du cahier au primaire : rattachées à un cours (matière + classe) et, si l.chapitre est donné, à un chapitre ──
// Cours du primaire : « histoire-ce2 », « histoire-cm1 », et « histoire » tout court pour le CM2.
const coursDe=l=>!estPrimaire(l.niveau)?null:l.niveau==='CM2'?l.matiere:`${l.matiere}-${l.niveau.toLowerCase()}`;
function leconsDuCours(subId,themeId){return LECONS.filter(l=>coursDe(l)===subId&&(!themeId||l.chapitre===themeId));}
function blocCahier(subId,color){
  const ls=leconsDuCours(subId);
  return ls.length?`<details class="cahier-lecons" data-cle="${subId}"${cartesOuvertes.has(subId)?' open':''}><summary>📒 ${ls.length} leçon${ls.length>1?'s':''} du cahier</summary>${ls.map(l=>itemLecon(l,color)).join('')}</details>`:'';
}
// Leçons d'une matière sans cours au programme du site (anglais).
function blocAutres(classe){
  const ls=LECONS.filter(l=>estPrimaire(l.niveau)&&(!classe||l.niveau===classe)&&!COURS[coursDe(l)]);
  return ls.length?`<div class="subject-card cahier-autres"><details class="cahier-lecons" data-cle="autres"${cartesOuvertes.has('autres')?' open':''}><summary>📒 Autres leçons du cahier (${ls.length})</summary>${ls.map(l=>itemLecon(l,metaMatiere(l.matiere).color)).join('')}</details></div>`:'';
}
const ecoleDe=niv=>estPrimaire(niv)?'école primaire':'collège';
function retourLecon(){if(lecon.brevet){Brevet.ouvrir();return;}if(estPrimaire(lecon.niveau)) goClasse(lecon.niveau); else showCollege();}

function buildCollege(){
  const box=document.getElementById('college-cards');
  document.getElementById('college-classes').innerHTML=barreClasses('college');
  const classe=classeVue&&!estPrimaire(classeVue)?classeVue:null;
  document.getElementById('college-titre').textContent=(classe||'Collège')+' 🏫';
  const html=NIVEAUX_COLLEGE.filter(niv=>!classe||niv===classe).map(niv=>{
    const lecons=LECONS.filter(l=>l.niveau===niv&&!l.brevet);
    const programme=programmeDe(niv);
    if(!lecons.length&&!programme.length) return '';
    const mats=new Set([...lecons.map(l=>l.matiere),...programme.map(([id])=>matiereDuCours(id))]);
    const ordre=[...ORDRE_MATIERES.filter(m=>mats.has(m)),...[...mats].filter(m=>!ORDRE_MATIERES.includes(m))];
    const cards=ordre.map(m=>{
      const meta=MATIERES_COLLEGE[m]||{label:m,icon:'📘',color:'maths'};
      const prog=programme.filter(([id])=>matiereDuCours(id)===m);
      const ls=lecons.filter(l=>l.matiere===m);
      const cle=niv+':'+m;
      const progHtml=prog.map(([id,c])=>`
        <div class="lecon-item prog-item">
          <div class="lecon-title">${c.icon} ${esc(c.shortLabel)} · tout le programme<span class="lecon-count">${esc(c.desc||'')}</span></div>
          <div class="lecon-btns">
            <button class="btn-lecon-defi" onclick="showCours('${id}')">📖 Cours</button>
            <button class="btn-lecon" style="background:var(--${c.color}-color)" onclick="startQuiz('${id}','qcm')">🎯 QCM</button>
            <button class="btn-lecon" style="background:var(--${c.color}-color)" onclick="startQuiz('${id}','open')">✏️ Questions</button>
          </div>
        </div>`).join('');
      const items=ls.map(l=>itemLecon(l,meta.color)).join('');
      const resume=[prog.length?'programme':'',ls.length?`${ls.length} leçon${ls.length>1?'s':''} du cahier`:''].filter(Boolean).join(' · ');
      return `<details class="college-card" data-cle="${cle}" style="border-left-color:var(--${meta.color}-color)"${cartesOuvertes.has(cle)?' open':''}>
        <summary class="college-card-head" style="background:var(--${meta.color}-light);color:var(--${meta.color}-dark)">${meta.icon} ${esc(labelMatiere(m,niv))}<span class="college-resume">${resume}</span></summary>
        ${progHtml}${items}
      </details>`;
    }).join('');
    return `${classe?'':`<div class="group-title">${niv}</div>`}${niv==='3e'?Brevet.carte():''}<div class="subject-cards">${cards}</div>`;
  }).join('');
  box.innerHTML=html||'<p class="college-empty">Aucune leçon pour l\'instant.</p>';
  box.querySelectorAll('details.college-card').forEach(d=>d.addEventListener('toggle',()=>{
    if(d.open) cartesOuvertes.add(d.dataset.cle); else cartesOuvertes.delete(d.dataset.cle);}));
  App.emit('college',{box});
}

// ── Lancement d'une leçon du cahier : avec ou sans questions du programme ──
function choisirLecon(id){
  const l=LECONS.find(x=>x.id===id);
  const cid0=coursDe(l);
  const prog=!apiKey?[]:cid0?(COURS[cid0]?[[cid0,COURS[cid0]]]:[]):programmeDe(l.niveau,l.matiere);
  if(!prog.length){startLecon(id);return;}
  const chap=prog.map(([cid,c])=>c.periods.map(p=>`<option value="${cid}|${p.id}"${l.chapitre&&p.themeIds.includes(l.chapitre)?' selected':''}>${esc(c.shortLabel)} · ${esc(p.label)}</option>`).join('')).join('');
  const ov=document.createElement('div');
  ov.className='mix-overlay';
  ov.innerHTML=`<div class="mix-box">
    <div class="mix-titre">${esc(l.titre)}</div>
    <p>Ajouter 5 questions du programme, générées par Claude ?</p>
    <select id="mix-chap">${chap}</select>
    <button class="btn-primary" id="mix-oui">➕ Leçon + 5 questions du programme</button>
    <button class="btn-secondary" id="mix-non">Leçon seule</button>
    <button class="mix-annuler" id="mix-x">Annuler</button>
  </div>`;
  document.body.appendChild(ov);
  const fermer=()=>ov.remove();
  ov.querySelector('#mix-x').onclick=fermer;
  ov.querySelector('#mix-non').onclick=()=>{fermer();startLecon(id);};
  ov.querySelector('#mix-oui').onclick=()=>{const [cid,pid]=ov.querySelector('#mix-chap').value.split('|');fermer();startLecon(id,false,false,{cid,pid});};
}

async function questionsProgramme(cid,pid,niveau){
  const c=COURS[cid]; const per=c.periods.find(p=>p.id===pid)||c.periods[0];
  const texte=c.themes.filter(t=>per.themeIds.includes(t.id))
    .map(t=>`### ${t.title}\n${t.content.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()}`).join('\n\n');
  const json=await callClaude({model:MODEL_GENERATION,max_tokens:6000,output_config:{effort:EFFORT_GENERATION},messages:[{role:'user',content:
`Tu enseignes en classe de ${niveau} (${ecoleDe(niveau)}, France). Cours de ${c.label}, ${per.label} :
${texte}

Génère 5 QCM sur ce cours, de difficulté progressive (du plus facile au plus difficile), 4 choix chacun, une seule bonne réponse.
JSON uniquement, sans markdown :
{"questions":[{"question":"...","choix":["...","...","...","..."],"bonne":0,"explication":"1 à 2 phrases"}]}`}]});
  const qs=JSON.parse(claudeText(json)).questions||[];
  return qs.filter(q=>Array.isArray(q.choix)&&q.choix.length>=2&&q.choix[q.bonne]!==undefined)
    .map(q=>({type:'qcm',question:q.question,choix:q.choix,bonne:q.bonne,explication:q.explication||'',_prog:c.shortLabel}));
}

function showCollege(){lastHome='college';buildCollege();showScreen('college');}

// ── Lancement d'une leçon ────────────────────────────────────────
async function startLecon(id,onlyErrors,defi,mix){
  lecon=LECONS.find(l=>l.id===id);
  lqDefi=!!defi;
  if(mix){
    showScreen('quiz');
    document.getElementById('question-area').innerHTML='';
    document.getElementById('loading-block').className='loading-block show';
    try{
      const extra=await questionsProgramme(mix.cid,mix.pid,lecon.niveau);
      lecon={...lecon,_nOrig:lecon.questions.length,questions:[...lecon.questions,...extra]};
    }catch(e){
      console.warn('Questions du programme indisponibles :',e.message);
      alert('Les questions du programme n\'ont pas pu être générées. On révise la leçon seule.');
    }
  }
  const meta=metaMatiere(lecon.matiere);
  let idx=lecon.questions.map((_,i)=>i);
  if(onlyErrors){const e=getErrors(id);idx=idx.filter(i=>e.includes(i));}
  lqList=shuffle(idx); lqIndex=0; lqResults=[];
  document.getElementById('quiz-title').textContent=`${meta.icon} ${lecon.titre}${onlyErrors?' · erreurs':''}${lqDefi?' · défi':''}`;
  document.getElementById('quiz-title').style.color=`var(--${meta.color}-color)`;
  document.getElementById('progress-bar').style.background=`var(--${meta.color}-color)`;
  document.querySelector('#quiz .difficulty-row').style.display='none';
  document.getElementById('loading-block').className='loading-block';
  currentMode='lecon';
  showScreen('quiz');
  renderLeconQ();
}

function leconColor(){return `var(--${(metaMatiere(lecon.matiere)).color}-color)`;}

function renderLeconQ(){
  if(lqIndex>=lqList.length){showLeconResults();return;}
  const qi=lqList[lqIndex], q=lecon.questions[qi];
  document.getElementById('progress-bar').style.width=(lqIndex/lqList.length*100)+'%';
  document.getElementById('quiz-progress-text').textContent=`Question ${lqIndex+1} / ${lqList.length}`;
  const ecrit=q.type==='qcm'&&lqDefi&&q.choix[q.bonne].length<=70;
  q._ecrit=ecrit; q._indice=false;
  const tag=(q._prog?`Programme · ${q._prog} · `:'')+(ecrit?'Défi · réponse à écrire':({qcm:'QCM',vf:'Vrai ou faux',trous:'Texte à trous',ouverte:'Question écrite'}[q.type]||''));
  let body='';
  if(ecrit){
    body=`<div id="ecrit-zone"><input class="trou-input ecrit-input" id="ecrit-ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse" onkeydown="if(event.key==='Enter')answerEcrit()">
      <button class="btn-submit" id="btn-submit" style="background:${leconColor()};color:#fff" onclick="answerEcrit()">Valider ✓</button>
      <button class="btn-indice" onclick="showChoixIndice()">💡 Voir les choix (compte à moitié)</button></div>
      <div class="self-eval" id="self-eval"></div>`;
  }else if(q.type==='qcm'){
    q._order=shuffle(q.choix.map((_,i)=>i));
    body=`<div class="choices">${q._order.map((ci,k)=>`
      <button class="choice-btn" id="lc-${ci}" onclick="answerQcm(${ci})"><span class="choice-letter">${'ABCD'[k]}</span><span>${esc(q.choix[ci])}</span></button>`).join('')}</div>`;
  }else if(q.type==='vf'){
    body=`<div class="vf-row">
      <button class="choice-btn vf-btn" id="vf-true" onclick="answerVf(true)">Vrai</button>
      <button class="choice-btn vf-btn" id="vf-false" onclick="answerVf(false)">Faux</button></div>`;
  }else if(q.type==='trous'){
    let n=0;
    const txt=esc(q.question).replace(/_{3,}/g,()=>`<input class="trou-input" id="trou-${n++}" autocomplete="off" autocapitalize="off" spellcheck="false">`);
    body=`<div class="trous-text">${txt}</div>
      <button class="btn-submit" id="btn-submit" style="background:${leconColor()};color:#fff" onclick="answerTrous()">Valider ✓</button>`;
  }else{
    body=`<textarea class="open-answer" id="open-ans" placeholder="Écris ta réponse ici…"></textarea>
      <button class="btn-submit" id="btn-submit" style="background:${leconColor()};color:#fff" onclick="answerOuverte()">${apiKey?'Valider ✓':'Voir la réponse idéale'}</button>
      <div class="self-eval" id="self-eval"></div>`;
  }
  document.getElementById('question-area').innerHTML=`
    <div class="question-card">
      <div class="question-theme-tag">${tag}</div>
      ${q.dessin?`<div class="question-illu">${dessinSeul(q.dessin)}</div>`:''}
      <div class="question-text">${q.type==='trous'?'Complète :':esc(q.question)}</div>
      ${body}
      <div class="feedback-block" id="feedback"></div>
      <button class="btn-next" id="btn-next" style="background:${leconColor()}" onclick="lqIndex++;renderLeconQ();window.scrollTo(0,0)">
        ${lqIndex===lqList.length-1?'Voir mes résultats 🎉':'Question suivante →'}</button>
    </div>`;
  const first=document.querySelector('.trou-input'); if(first&&!('ontouchstart' in window)) first.focus();
  const meta=metaMatiere(lecon.matiere);
  App.emit('question',{card:document.querySelector('#question-area .question-card'),level:lecon.niveau,matiere:meta.label,
    question:q.question,choix:q.type==='qcm'&&!ecrit?q._order.map(ci=>q.choix[ci]):q.type==='vf'?['Vrai','Faux']:null});
}

function recordLecon(status,feedbackHtml){
  const qi=lqList[lqIndex], q=lecon.questions[qi];
  const answer=q.type==='qcm'?q.choix[q.bonne]:q.type==='trous'?q.reponses.join(' · '):(q.attendu||'');
  lqResults.push({qi,q:q.type==='trous'?q.question:q.question,correct:status==='good',partial:status==='partial',answer});
  const fb=document.getElementById('feedback');
  fb.className='feedback-block show '+status;
  fb.innerHTML=`<div class="feedback-label"><span class="fb-shape"></span>${status==='good'?'✓ Bravo !':status==='partial'?'◑ En partie':'✗ Pas tout à fait…'}</div>${feedbackHtml||''}`;
  document.getElementById('btn-next').className='btn-next show';
  const meta=metaMatiere(lecon.matiere);
  App.emit('feedback',{card:fb.closest('.question-card'),feedback:fb,level:lecon.niveau,matiere:meta.label,question:q.question,
    reponse:answer,explication:q.explication||'',reussi:status==='good'});
}

function answerQcm(ci){
  const q=lecon.questions[lqList[lqIndex]];
  document.querySelectorAll('.choice-btn').forEach(b=>b.disabled=true);
  const ok=ci===q.bonne;
  document.getElementById('lc-'+ci).classList.add(ok?'correct':'wrong');
  if(!ok) document.getElementById('lc-'+q.bonne).classList.add('correct');
  recordLecon(ok?(q._indice?'partial':'good'):'bad',esc(q.explication||''));
}

// ── Mode défi : un QCM devient une réponse à écrire ──────────────
const ARTICLES=/^(?:(?:le|la|les|un|une|des|du|de|der|die|das|den|dem|ein|eine|einen)\s+|l'\s*)/;
function coeur(s){let t=norm(s).replace(/[.,;:!?«»"()]/g,' ').replace(/\s+/g,' ').trim();let p;do{p=t;t=t.replace(ARTICLES,'');}while(t!==p);return t;}
function proche(a,b){ // distance d'édition tolérant 1 faute pour 5 lettres
  if(Math.abs(a.length-b.length)>2) return false;
  const d=Array.from({length:a.length+1},(_,i)=>[i]);
  for(let j=1;j<=b.length;j++) d[0][j]=j;
  for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++)
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return d[a.length][b.length]<=Math.max(1,Math.floor(b.length/5));
}
function ecritJuste(ans,attendu){
  const a=coeur(ans), b=coeur(attendu);
  if(!a) return false;
  if(a===b||proche(a,b)) return true;
  const mots=b.split(' ').filter(w=>w.length>3);
  return mots.length>1&&mots.every(w=>a.split(' ').some(x=>x===w||proche(x,w)));
}
function answerEcrit(){
  const q=lecon.questions[lqList[lqIndex]];
  const el=document.getElementById('ecrit-ans'); const ans=el.value.trim();
  if(!ans){el.focus();return;}
  el.disabled=true;
  document.querySelectorAll('#ecrit-zone button').forEach(b=>b.style.display='none');
  const bonne=q.choix[q.bonne];
  if(ecritJuste(ans,bonne)){
    el.classList.add('trou-ok');
    recordLecon('good',`<p><strong>Réponse :</strong> ${esc(bonne)}</p>${esc(q.explication||'')}`);
    return;
  }
  document.getElementById('self-eval').innerHTML=`<div class="ideal"><p><strong>Réponse attendue :</strong> ${esc(bonne)}</p></div>
    <div class="self-eval-q">Ta réponse veut dire la même chose ?</div>
    <div class="self-eval-btns">
      <button class="se-btn se-good" onclick="selfEval('good')">Oui, j'avais juste</button>
      <button class="se-btn se-partial" onclick="selfEval('partial')">En partie</button>
      <button class="se-btn se-bad" onclick="selfEval('bad')">Non</button>
    </div>`;
}
function showChoixIndice(){
  const q=lecon.questions[lqList[lqIndex]];
  q._indice=true;
  q._order=shuffle(q.choix.map((_,i)=>i));
  document.getElementById('ecrit-zone').outerHTML=`<div class="choices">${q._order.map((ci,k)=>`
    <button class="choice-btn" id="lc-${ci}" onclick="answerQcm(${ci})"><span class="choice-letter">${'ABCD'[k]}</span><span>${esc(q.choix[ci])}</span></button>`).join('')}</div>`;
}

function answerVf(v){
  const q=lecon.questions[lqList[lqIndex]];
  document.querySelectorAll('.vf-btn').forEach(b=>b.disabled=true);
  const ok=v===q.vrai;
  document.getElementById('vf-'+v).classList.add(ok?'correct':'wrong');
  if(!ok) document.getElementById('vf-'+q.vrai).classList.add('correct');
  recordLecon(ok?'good':'bad',esc(q.attendu||q.explication||''));
}

function answerTrous(){
  const q=lecon.questions[lqList[lqIndex]];
  let good=0;
  q.reponses.forEach((r,i)=>{
    const el=document.getElementById('trou-'+i); if(!el) return;
    const accepted=String(r).split('|').map(norm);
    const ok=accepted.includes(norm(el.value));
    if(ok) good++;
    el.disabled=true; el.classList.add(ok?'trou-ok':'trou-ko');
    if(!ok) el.insertAdjacentHTML('afterend',`<span class="trou-sol">${esc(String(r).split('|')[0])}</span>`);
  });
  document.getElementById('btn-submit').style.display='none';
  const st=good===q.reponses.length?'good':good>0?'partial':'bad';
  recordLecon(st,esc(q.explication||''));
}

function idealHtml(q,ans){
  const found=(q.notions||[]).map(n=>{
    const words=norm(n).split(/[^a-z0-9äöüß]+/).filter(w=>w.length>3);
    const rac=(x,w)=>{let k=0;while(k<x.length&&x[k]===w[k])k++;return k>=4&&k>=Math.min(6,Math.min(x.length,w.length)-1);};
    const mots=norm(ans).split(/[^a-z0-9äöüß]+/).filter(w=>w.length>3);
    const hit=words.length&&words.some(w=>norm(ans).includes(w)||mots.some(x=>rac(x,w)));
    return `<span class="notion ${hit?'notion-ok':''}">${hit?'✓ ':''}${esc(n)}</span>`;
  }).join('');
  return `<p><strong>Réponse idéale :</strong> ${esc(q.attendu)}</p>${found?`<div class="notions">Notions clés : ${found}</div>`:''}`;
}

async function answerOuverte(){
  const q=lecon.questions[lqList[lqIndex]];
  const ans=document.getElementById('open-ans').value.trim();
  const btn=document.getElementById('btn-submit');
  document.getElementById('open-ans').disabled=true;
  if(apiKey&&ans){
    btn.disabled=true; btn.textContent='⏳ Correction…';
    try{
      const json=await callClaude({model:MODEL_CORRECTION,max_tokens:2000,output_config:{effort:EFFORT_CORRECTION},messages:[{role:'user',content:
`Tu corriges la réponse d'un élève de ${lecon.niveau} (${ecoleDe(lecon.niveau)}, France), avec bienveillance.
Question : ${q.question}
Réponse attendue : ${q.attendu}
Notions clés : ${(q.notions||[]).join(', ')}
Réponse de l'élève : "${ans}"
JSON uniquement : {"correct":true/false,"partial":true/false,"comment":"1-2 phrases encourageantes et précises"}`}]});
      const r=JSON.parse(claudeText(json));
      btn.style.display='none';
      recordLecon(r.correct?'good':r.partial?'partial':'bad',`<p>${esc(r.comment)}</p>${idealHtml(q,ans)}`);
      return;
    }catch(e){ console.warn('Correction indisponible, auto-évaluation :',e.message); }
  }
  btn.style.display='none';
  const se=document.getElementById('self-eval');
  se.innerHTML=`<div class="ideal">${idealHtml(q,ans)}</div>
    <div class="self-eval-q">Compare avec ta réponse. Tu savais ?</div>
    <div class="self-eval-btns">
      <button class="se-btn se-good" onclick="selfEval('good')">Je savais</button>
      <button class="se-btn se-partial" onclick="selfEval('partial')">En partie</button>
      <button class="se-btn se-bad" onclick="selfEval('bad')">Raté</button>
    </div>`;
}

function selfEval(st){
  document.querySelectorAll('.se-btn').forEach(b=>b.disabled=true);
  const q=lecon.questions[lqList[lqIndex]];
  recordLecon(st,q._ecrit?esc(q.explication||''):'');
}

// ── Résultats ────────────────────────────────────────────────────
function showLeconResults(){
  const meta=metaMatiere(lecon.matiere);
  const correct=lqResults.filter(r=>r.correct).length;
  const partial=lqResults.filter(r=>r.partial).length;
  const total=lqResults.length;
  const score=correct+Math.round(partial*0.5);
  const pct=total?Math.round(score/total*100):0;

  // Erreurs de la leçon : on retire celles réussies, on ajoute les ratées / partielles
  const prev=new Set(getErrors(lecon.id));
  const nOrig=lecon._nOrig||lecon.questions.length;
  lqResults.filter(r=>r.qi<nOrig).forEach(r=>{if(r.correct) prev.delete(r.qi); else prev.add(r.qi);});
  Store.set(errKey(lecon.id),[...prev]);

  const hist=Store.get('cm2_history',[]);
  hist.unshift({id:Date.now(),subject:'lecon:'+lecon.id,mode:'lecon',period:lecon.titre,date:new Date().toLocaleDateString('fr-FR'),score,total,pct,
    icon:meta.icon,label:meta.label,level:lecon.niveau,color:meta.color,
    rates:lqResults.filter(r=>!r.correct).map(r=>r.q).slice(0,5)});
  Store.set('cm2_history',hist.slice(0,50));

  const sc=`var(--${meta.color}-color)`;
  const emoji=pct>=80?'🌟':pct>=60?'👍':pct>=40?'💪':'📚';
  const review=lqResults.map(r=>`
    <div class="result-item ${r.correct?'correct-item':r.partial?'partial-item':'wrong-item'}">
      <div class="result-q">${esc(r.q)}</div>
      <div class="result-answer">${r.correct?'<span class="result-correct">■ Correct</span>':r.partial?'<span class="result-partial">◑ Partiel</span>':'<span class="result-wrong">✗ À revoir</span>'}
      ${!r.correct&&r.answer?` · <em>${esc(r.answer)}</em>`:''}</div>
    </div>`).join('');
  const nErr=prev.size;
  document.getElementById('results-title').textContent=`${meta.icon} ${lecon.titre}`;
  document.getElementById('results-body').innerHTML=`
    <div class="score-card" style="border-top-color:${sc}">
      <div class="score-emoji">${emoji}</div>
      <div class="score-number" style="color:${sc}">${score}/${total}</div>
      <div class="score-label">${pct}% · ${meta.label} ${lecon.niveau}</div>
    </div>
    <div class="section-title">Détail des réponses</div>
    <div class="results-review">${review}</div>
    ${nErr?`<button class="btn-primary" style="background:${sc}" onclick="startLecon('${lecon.id}',true)">↻ Refaire mes erreurs (${nErr})</button>`:''}
    <button class="btn-${nErr?'secondary':'primary'}" ${nErr?'':`style="background:${sc}"`} onclick="startLecon('${lecon.id}')">🔄 Recommencer (questions mélangées)</button>
    <button class="btn-secondary" style="margin-top:8px" onclick="startLecon('${lecon.id}',false,true)">🎯 Mode défi : sans les choix des QCM</button>
    <button class="btn-secondary" style="margin-top:8px" onclick="retourLecon()">${lecon.brevet?'🎓 Retour au brevet':estPrimaire(lecon.niveau)?`🎒 Retour au ${lecon.niveau}`:'🏫 Retour au collège'}</button>`;
  document.querySelector('#quiz .difficulty-row').style.display='';
  showScreen('results');
}
