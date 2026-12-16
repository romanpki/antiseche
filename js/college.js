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
const NIVEAUX_COLLEGE = ['6e','5e','4e','3e'];

let lecon=null, lqList=[], lqIndex=0, lqResults=[];

const norm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ').trim();
const errKey=id=>`ant_err_${id}`;
function getErrors(id){return Store.get(errKey(id),[]);}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

// ── Écran Collège : niveaux → matières → leçons ──────────────────
function buildCollege(){
  const box=document.getElementById('college-cards');
  const html=NIVEAUX_COLLEGE.map(niv=>{
    const lecons=LECONS.filter(l=>l.niveau===niv);
    if(!lecons.length) return '';
    const parMatiere={};
    lecons.forEach(l=>(parMatiere[l.matiere]=parMatiere[l.matiere]||[]).push(l));
    const cards=Object.entries(parMatiere).map(([m,ls])=>{
      const meta=MATIERES_COLLEGE[m]||{label:m,icon:'📘',color:'maths'};
      const items=ls.map(l=>{
        const nErr=getErrors(l.id).length;
        return `<div class="lecon-item">
          <div class="lecon-title">${esc(l.titre)}<span class="lecon-count">${l.questions.length} questions</span></div>
          <div class="lecon-btns">
            <button class="btn-lecon" style="background:var(--${meta.color}-color)" onclick="startLecon('${l.id}')">▶ Réviser</button>
            ${nErr?`<button class="btn-lecon-err" onclick="startLecon('${l.id}',true)">↻ Mes erreurs (${nErr})</button>`:''}
          </div>
        </div>`;}).join('');
      return `<div class="college-card" style="border-left-color:var(--${meta.color}-color)">
        <div class="college-card-head" style="background:var(--${meta.color}-light);color:var(--${meta.color}-dark)">${meta.icon} ${meta.label}</div>
        ${items}
      </div>`;
    }).join('');
    return `<div class="group-title">${niv}</div><div class="subject-cards">${cards}</div>`;
  }).join('');
  box.innerHTML=html||'<p class="college-empty">Aucune leçon pour l\'instant.</p>';
  App.emit('college',{box});
}

function showCollege(){lastHome='college';buildCollege();showScreen('college');}

// ── Lancement d'une leçon ────────────────────────────────────────
function startLecon(id,onlyErrors){
  lecon=LECONS.find(l=>l.id===id);
  const meta=MATIERES_COLLEGE[lecon.matiere]||{icon:'📘',color:'maths'};
  let idx=lecon.questions.map((_,i)=>i);
  if(onlyErrors){const e=getErrors(id);idx=idx.filter(i=>e.includes(i));}
  lqList=shuffle(idx); lqIndex=0; lqResults=[];
  document.getElementById('quiz-title').textContent=`${meta.icon} ${lecon.titre}${onlyErrors?' · erreurs':''}`;
  document.getElementById('quiz-title').style.color=`var(--${meta.color}-color)`;
  document.getElementById('progress-bar').style.background=`var(--${meta.color}-color)`;
  document.querySelector('#quiz .difficulty-row').style.display='none';
  document.getElementById('loading-block').className='loading-block';
  currentMode='lecon';
  showScreen('quiz');
  renderLeconQ();
}

function leconColor(){return `var(--${(MATIERES_COLLEGE[lecon.matiere]||{color:'maths'}).color}-color)`;}

function renderLeconQ(){
  if(lqIndex>=lqList.length){showLeconResults();return;}
  const qi=lqList[lqIndex], q=lecon.questions[qi];
  document.getElementById('progress-bar').style.width=(lqIndex/lqList.length*100)+'%';
  document.getElementById('quiz-progress-text').textContent=`Question ${lqIndex+1} / ${lqList.length}`;
  const tag={qcm:'QCM',vf:'Vrai ou faux',trous:'Texte à trous',ouverte:'Question écrite'}[q.type]||'';
  let body='';
  if(q.type==='qcm'){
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
      <div class="question-text">${q.type==='trous'?'Complète :':esc(q.question)}</div>
      ${body}
      <div class="feedback-block" id="feedback"></div>
      <button class="btn-next" id="btn-next" style="background:${leconColor()}" onclick="lqIndex++;renderLeconQ();window.scrollTo(0,0)">
        ${lqIndex===lqList.length-1?'Voir mes résultats 🎉':'Question suivante →'}</button>
    </div>`;
  const first=document.querySelector('.trou-input'); if(first) first.focus();
  const meta=MATIERES_COLLEGE[lecon.matiere]||{label:lecon.matiere};
  App.emit('question',{card:document.querySelector('#question-area .question-card'),level:lecon.niveau,matiere:meta.label,
    question:q.question,choix:q.type==='qcm'?q._order.map(ci=>q.choix[ci]):q.type==='vf'?['Vrai','Faux']:null});
}

function recordLecon(status,feedbackHtml){
  const qi=lqList[lqIndex], q=lecon.questions[qi];
  const answer=q.type==='qcm'?q.choix[q.bonne]:q.type==='trous'?q.reponses.join(' · '):(q.attendu||'');
  lqResults.push({qi,q:q.type==='trous'?q.question:q.question,correct:status==='good',partial:status==='partial',answer});
  const fb=document.getElementById('feedback');
  fb.className='feedback-block show '+status;
  fb.innerHTML=`<div class="feedback-label"><span class="fb-shape"></span>${status==='good'?'✓ Bravo !':status==='partial'?'◑ En partie':'✗ Pas tout à fait…'}</div>${feedbackHtml||''}`;
  document.getElementById('btn-next').className='btn-next show';
  const meta=MATIERES_COLLEGE[lecon.matiere]||{label:lecon.matiere};
  App.emit('feedback',{card:fb.closest('.question-card'),feedback:fb,level:lecon.niveau,matiere:meta.label,question:q.question,
    reponse:answer,explication:q.explication||'',reussi:status==='good'});
}

function answerQcm(ci){
  const q=lecon.questions[lqList[lqIndex]];
  document.querySelectorAll('.choice-btn').forEach(b=>b.disabled=true);
  const ok=ci===q.bonne;
  document.getElementById('lc-'+ci).classList.add(ok?'correct':'wrong');
  if(!ok) document.getElementById('lc-'+q.bonne).classList.add('correct');
  recordLecon(ok?'good':'bad',esc(q.explication||''));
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
    const hit=words.length&&words.some(w=>norm(ans).includes(w));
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
`Tu corriges la réponse d'un élève de ${lecon.niveau} (collège, France), avec bienveillance.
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
  recordLecon(st,'');
}

// ── Résultats ────────────────────────────────────────────────────
function showLeconResults(){
  const meta=MATIERES_COLLEGE[lecon.matiere]||{icon:'📘',label:lecon.matiere,color:'maths'};
  const correct=lqResults.filter(r=>r.correct).length;
  const partial=lqResults.filter(r=>r.partial).length;
  const total=lqResults.length;
  const score=correct+Math.round(partial*0.5);
  const pct=total?Math.round(score/total*100):0;

  // Erreurs de la leçon : on retire celles réussies, on ajoute les ratées / partielles
  const prev=new Set(getErrors(lecon.id));
  lqResults.forEach(r=>{if(r.correct) prev.delete(r.qi); else prev.add(r.qi);});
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
    <button class="btn-${nErr?'secondary':'primary'}" ${nErr?'':`style="background:${sc}"`} onclick="startLecon('${lecon.id}')">🔄 Recommencer la leçon</button>
    <button class="btn-secondary" style="margin-top:8px" onclick="showCollege()">🏫 Retour au collège</button>`;
  document.querySelector('#quiz .difficulty-row').style.display='';
  showScreen('results');
}
