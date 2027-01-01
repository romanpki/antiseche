// L'Antisèche : primaire (cartes, cours, quiz générés, résultats).

// ════════════════════════════════════════════════════════════════
// CONFIG AFFICHAGE DES CARTES (ordre + groupes)
// ════════════════════════════════════════════════════════════════
const HOME_GROUPS = [
  {
    title:"📐 Mathématiques",
    subjects:['maths','maths-cm1','maths-ce2']
  },
  {
    title:"🏛️ Histoire",
    subjects:['histoire','histoire-cm1','histoire-ce2']
  },
  {
    title:"✍️ Français",
    subjects:['francais','francais-cm1','francais-ce2']
  },
  {
    title:"🌍 Géographie",
    subjects:['geo','geo-cm1','geo-ce2']
  },
  {
    title:"🔬 Sciences",
    subjects:['sciences','sciences-cm1','sciences-ce2']
  },
  {
    title:"🤝 EMC",
    subjects:['emc','emc-cm1','emc-ce2']
  }
];


let currentSubject=null, currentMode=null, currentPeriod=null;
let questions=[], currentQ=0, sessionResults=[];

function buildHomeCards(){
  const container=document.getElementById('subject-cards');
  container.innerHTML='';
  document.getElementById('primaire-classes').innerHTML=barreClasses('primaire');
  const classe=estPrimaire(classeVue)?classeVue:null;
  document.getElementById('primaire-titre').textContent=(classe||'Primaire')+' 🎒';
  HOME_GROUPS.forEach(group=>{
    const ids=group.subjects.filter(id=>!classe||COURS[id].level===classe);
    if(!ids.length) return;
    const gt=document.createElement('div');
    gt.className='group-title'; gt.textContent=group.title;
    if(!classe) container.appendChild(gt); // une seule carte par matière dans une classe
    ids.forEach(subId=>{
      const data=COURS[subId];
      const card=document.createElement('div');
      card.className='subject-card '+data.cardClass;
      // Theme chips HTML
      const MAX_CHIPS=5;
      const chips=data.themes.slice(0,MAX_CHIPS).map(t=>`<span class="theme-chip">${t.title}</span>`).join('')
        +(data.themes.length>MAX_CHIPS?`<span class="theme-chip">+ ${data.themes.length-MAX_CHIPS} chapitres</span>`:'');
      card.innerHTML=`
        <div class="subject-card-header">
          <div class="subject-icon-wrap">
            <span class="subject-icon">${data.icon}</span>
            <span class="level-badge ${data.badgeClass}">${data.level}</span>
          </div>
          <div class="subject-info">
            <div class="subject-name">${data.shortLabel}</div>
            <div class="subject-desc">${data.desc}${classe?` · ${data.themes.length} chapitres`:''}</div>
          </div>
        </div>
        ${classe?'':`<div class="level-strip"><span class="ldot"></span>${data.level} · Difficulté progressive</div>`}
        <div class="subject-card-body">
          ${classe?'':`<div class="themes-list">${chips}</div>`}
          <div class="card-actions">
            <button class="btn-action btn-cours" onclick="showCours('${subId}')">📖 Cours</button>
            <button class="btn-action btn-qcm" onclick="startQuiz('${subId}','qcm')">🎯 QCM<span class="badge">N1</span></button>
            <button class="btn-action btn-ouvert" onclick="startQuiz('${subId}','open')">✏️ Questions<span class="badge">N2</span></button>
          </div>
        </div>${blocCahier(subId,data.color)}`;
      container.appendChild(card);
    });
  });
  container.insertAdjacentHTML('beforeend',blocAutres(classe));
  container.querySelectorAll('details.cahier-lecons').forEach(d=>d.addEventListener('toggle',()=>{
    if(d.open) cartesOuvertes.add(d.dataset.cle); else cartesOuvertes.delete(d.dataset.cle);}));
  App.emit('primaire',{box:container});
}


// ════════════════════════════════════════════════════════════════
// COURS
// ════════════════════════════════════════════════════════════════
function showCours(subId){
  currentSubject=subId;
  const data=COURS[subId];
  const el=document.getElementById('cours-title');
  el.textContent=data.icon+' '+data.label;
  el.style.color=`var(--${data.color}-color)`;

  const sc=`var(--${data.color}-color)`;
  document.getElementById('cours-body').innerHTML=
    `<p class="cours-aide">Touche un chapitre pour l'ouvrir. En bas de chaque chapitre, tu peux lancer un QCM ou des questions sur ce chapitre.</p>`+
    data.themes.map(t=>`
    <details class="theme-section" ontoggle="if(this.open) assistantCours('${subId}','${t.id}',this.querySelector('.cours-assist'))">
      <summary class="theme-title ${data.themeClass}">${t.title}</summary>
      <div class="cours-content"><div class="cours-texte" data-theme="${t.id}">${coursIllustre(subId,t)}</div>
        <div class="cours-assist"></div>
        <div class="cours-quiz">
          <button type="button" class="btn-period-qcm" style="background:${sc}" onclick="generateQuiz('${subId}','qcm','theme:${t.id}')">🎯 QCM sur ce chapitre</button>
          <button type="button" class="btn-period-open" style="border-color:${sc};color:${sc}" onclick="generateQuiz('${subId}','open','theme:${t.id}')">✏️ Questions sur ce chapitre</button>
          ${leconsDuCours(subId,t.id).map(l=>`<button type="button" class="btn-period-open" style="border-color:${sc};color:${sc}" onclick="choisirLecon('${l.id}')">📒 Leçon du cahier : ${esc(l.titre)}</button>`).join('')}
        </div>
      </div>
    </details>`).join('');
  showScreen('cours');
  chargerIllustrations(subId).then(nouveau=>{
    if(!nouveau||currentSubject!==subId) return;
    document.querySelectorAll('#cours-body .cours-texte').forEach(d=>{
      const t=data.themes.find(x=>x.id===d.dataset.theme); if(t) d.innerHTML=coursIllustre(subId,t);});
  });
}

// ════════════════════════════════════════════════════════════════
// QUIZ
// ════════════════════════════════════════════════════════════════
function updateDifficultyPips(qIndex){
  for(let i=1;i<=5;i++){
    const pip=document.getElementById('dp'+i);
    if(pip) pip.className='diff-pip'+(i<=qIndex+1?' active':'');
  }
}

function startQuiz(subId,mode){
  if(!apiKey){
    toggleApiDrawer();
    alert('⚠️ Entrez votre clé API Anthropic ou le code famille (⚙️ en haut à droite) pour générer des questions !');
    return;
  }
  showPeriodSelect(subId,mode);
}

function showPeriodSelect(subId,mode){
  const data=COURS[subId];
  const sc=`var(--${data.color}-color)`;
  const scLight=`var(--${data.color}-light)`;

  const titleEl=document.getElementById('period-select-title');
  titleEl.textContent=data.icon+' '+data.label;
  titleEl.style.color=sc;

  const archiveKey=p=>`cm2_qarchive_${subId}_${p}`;

  const cards=data.periods.map(p=>{
    const archived=Store.get(archiveKey(p.id),[]);
    const archiveDot=archived.length>0?'<span class="period-archive-dot" title="Questions mémorisées"></span>':'';
    const chips=p.themeIds.map(tid=>{
      const t=data.themes.find(x=>x.id===tid);
      return t?`<span class="period-theme-chip">${t.title}</span>`:'';
    }).join('');
    return `<div class="period-card" style="border-left-color:${sc}">
      <div class="period-card-header" style="background:${scLight}">
        <span class="period-label-text" style="color:${sc}">${p.label}${archiveDot}</span>
        <span class="period-dates-text">${p.dates}</span>
      </div>
      <div class="period-themes">${chips}</div>
      <div class="period-btns">
        <button class="btn-period-qcm" style="background:${sc}" onclick="generateQuiz('${subId}','qcm','${p.id}')">🎯 QCM</button>
        <button class="btn-period-open" style="border-color:${sc};color:${sc}" onclick="generateQuiz('${subId}','open','${p.id}')">✏️ Questions ouvertes</button>
      </div>
    </div>`;
  }).join('');

  document.getElementById('period-cards').innerHTML=cards;
  showScreen('period-select');
}

async function generateQuiz(subId,mode,periodId){
  currentSubject=subId; currentMode=mode;
  const data=COURS[subId];
  const themeChoisi=String(periodId||'').startsWith('theme:')&&data.themes.find(t=>t.id===periodId.slice(6));
  currentPeriod=themeChoisi
    ?{id:periodId,label:themeChoisi.title.replace(/<[^>]+>/g,''),dates:'',themeIds:[themeChoisi.id]}
    :data.periods.find(p=>p.id===periodId)||data.periods[0];
  questions=[]; currentQ=0; sessionResults=[];

  const filteredThemes=data.themes.filter(t=>currentPeriod.themeIds.includes(t.id));

  const archiveKey=`cm2_qarchive_${subId}_${periodId}`;
  const archived=Store.get(archiveKey,[]);
  const avoidInstr=archived.length>0
    ?`\nÉvite de reposer exactement ces questions récemment posées :\n${archived.slice(0,15).map((q,i)=>`${i+1}. ${q}`).join('\n')}\n`
    :'';

  document.getElementById('quiz-title').textContent=data.icon+' '+(mode==='qcm'?'QCM':'Questions ouvertes')+' · '+currentPeriod.label;
  document.getElementById('quiz-title').style.color=`var(--${data.color}-color)`;
  document.getElementById('progress-bar').style.background=`var(--${data.color}-color)`;

  showScreen('quiz');
  showLoading(true);
  document.getElementById('question-area').innerHTML='';

  const courseText=filteredThemes.map(t=>`### ${t.title}\n${t.content.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()}`).join('\n\n');
  const diffInstr=`DIFFICULTÉ PROGRESSIVE OBLIGATOIRE :
- Q1 : très facile (fait simple, date, définition de base)
- Q2 : facile (reconnaître un concept du cours)
- Q3 : moyen (comprendre un lien entre deux notions)
- Q4 : difficile (application, nuance, pourquoi/comment)
- Q5 : très difficile (synthèse, analyse, mise en relation de plusieurs thèmes)
L'élève est en ${data.level}, plutôt à l'aise : les questions 4 et 5 doivent vraiment le faire réfléchir.`;

  const prompt=mode==='qcm'
    ?`${/e$/.test(data.level)?'Tu es un professeur de collège expert en classe de':'Tu es un professeur des écoles expert en'} ${data.level} (France).
Cours de ${data.label} — ${currentPeriod.label} :
${courseText}
${avoidInstr}Génère 5 QCM (4 choix A–D, 1 seule bonne réponse).
${diffInstr}
JSON uniquement sans markdown :
{"questions":[{"theme":"...","difficulty":1,"question":"...","choices":["A. ...","B. ...","C. ...","D. ..."],"correct":0,"explanation":"..."}]}`
    :`${/e$/.test(data.level)?'Tu es un professeur de collège expert en classe de':'Tu es un professeur des écoles expert en'} ${data.level} (France).
Cours de ${data.label} — ${currentPeriod.label} :
${courseText}
${avoidInstr}Génère 5 questions ouvertes style contrôle de classe.
${diffInstr}
JSON uniquement sans markdown :
{"questions":[{"theme":"...","difficulty":1,"question":"...","expected":"réponse complète","keywords":["mot1","mot2","mot3"]}]}`;

  try{
    const json=await callClaude({model:MODEL_GENERATION,max_tokens:8000,output_config:{effort:EFFORT_GENERATION},messages:[{role:'user',content:prompt}]});
    const parsed=JSON.parse(claudeText(json));
    questions=parsed.questions;
    // Archive question texts to avoid repetition
    const newQs=questions.map(q=>q.question);
    const newArchive=[...newQs,...archived].slice(0,20);
    Store.set(archiveKey,newArchive);
    showLoading(false);
    renderQuestion();
  }catch(e){
    showLoading(false);
    document.getElementById('question-area').innerHTML=`
      <div class="question-card" style="text-align:center;padding:24px">
        <div style="font-size:2rem;margin-bottom:8px">😕</div>
        <p style="font-weight:800;color:var(--error);margin-bottom:7px">Erreur : ${e.message}</p>
        <p style="color:var(--text-light);font-size:0.84rem">Vérifiez votre clé API (⚙️) et votre connexion.</p>
        <button onclick="backHome()" style="margin-top:14px;padding:10px 20px;background:var(--maths-color);color:#fff;border:none;border-radius:10px;font-family:'Nunito',sans-serif;font-weight:800;cursor:pointer;font-size:0.88rem">← Retour</button>
      </div>`;
  }
}

function showLoading(show){
  document.getElementById('loading-block').className='loading-block'+(show?' show':'');
}

function updateProgress(){
  const pct=(currentQ/questions.length)*100;
  document.getElementById('progress-bar').style.width=pct+'%';
  document.getElementById('quiz-progress-text').textContent=`Question ${currentQ+1} / ${questions.length}`;
  updateDifficultyPips(currentQ);
}

const LETTERS=['A','B','C','D'];

function renderQuestion(){
  if(currentQ>=questions.length){showResults();return;}
  updateProgress();
  const q=questions[currentQ];
  const data=COURS[currentSubject];
  const area=document.getElementById('question-area');
  const btnColor=`background:var(--${data.color}-color)`;

  if(currentMode==='qcm'){
    area.innerHTML=`
      <div class="question-card">
        <div class="question-theme-tag">${q.theme}</div>
        <div class="question-text">${q.question}</div>
        <div class="choices">
          ${q.choices.map((c,i)=>`
            <button class="choice-btn" onclick="selectChoice(${i})" id="choice-${i}">
              <span class="choice-letter">${LETTERS[i]}</span>
              <span>${c.replace(/^[A-D]\.\s*/,'')}</span>
            </button>`).join('')}
        </div>
        <div class="feedback-block" id="feedback"></div>
        <button class="btn-next" id="btn-next" style="${btnColor}" onclick="nextQuestion()">
          ${currentQ===questions.length-1?'Voir mes résultats 🎉':'Question suivante →'}
        </button>
      </div>`;
  }else{
    area.innerHTML=`
      <div class="question-card">
        <div class="question-theme-tag">${q.theme}</div>
        <div class="question-text">${q.question}</div>
        <textarea class="open-answer" id="open-ans" placeholder="Écris ta réponse ici…"></textarea>
        <button class="btn-submit" id="btn-submit" style="${btnColor};color:#fff" onclick="submitOpen()">Valider ✓</button>
        <div class="feedback-block" id="feedback"></div>
        <button class="btn-next" id="btn-next" style="${btnColor}" onclick="nextQuestion()">
          ${currentQ===questions.length-1?'Voir mes résultats 🎉':'Question suivante →'}
        </button>
      </div>`;
  }
  App.emit('question',{card:area.querySelector('.question-card'),level:data.level,matiere:data.label,
    question:q.question,choix:currentMode==='qcm'?q.choices.map(c=>c.replace(/^[A-D]\.\s*/,'')):null});
}

function selectChoice(idx){
  const q=questions[currentQ];
  document.querySelectorAll('.choice-btn').forEach(b=>b.disabled=true);
  const ok=idx===q.correct;
  document.getElementById('choice-'+idx).className='choice-btn '+(ok?'correct':'wrong');
  if(!ok) document.getElementById('choice-'+q.correct).className='choice-btn correct';
  sessionResults.push({q:q.question,mode:'qcm',correct:ok,theme:q.theme,difficulty:q.difficulty||1,answer:q.choices[q.correct]});
  const fb=document.getElementById('feedback');
  fb.className='feedback-block show '+(ok?'good':'bad');
  fb.innerHTML=`<div class="feedback-label"><span class="fb-shape"></span>${ok?'✓ Bravo !':'✗ Pas tout à fait…'}</div>${q.explanation}`;
  const btn=document.getElementById('btn-next');
  btn.className='btn-next show'; btn.style.background=`var(--${COURS[currentSubject].color}-color)`;
  App.emit('feedback',{card:fb.closest('.question-card'),feedback:fb,level:COURS[currentSubject].level,matiere:COURS[currentSubject].label,question:q.question,reponse:q.choices[q.correct],explication:q.explanation,reussi:ok});
}

async function submitOpen(){
  const ans=document.getElementById('open-ans').value.trim();
  if(!ans) return;
  const q=questions[currentQ];
  const btn=document.getElementById('btn-submit');
  btn.disabled=true; btn.textContent='⏳ Correction…';
  document.getElementById('open-ans').disabled=true;

  const corrPrompt=`Tu corriges la réponse d'un élève de ${COURS[currentSubject].level}.
Question : ${q.question}
Réponse attendue : ${q.expected}
Mots-clés : ${q.keywords.join(', ')}
Réponse élève : "${ans}"
JSON uniquement : {"correct":true/false,"partial":true/false,"comment":"1-2 phrases encourageantes","expected":"${q.expected.replace(/"/g,'\\"').replace(/\n/g,' ')}"}`;

  try{
    const json=await callClaude({model:MODEL_CORRECTION,max_tokens:2000,output_config:{effort:EFFORT_CORRECTION},messages:[{role:'user',content:corrPrompt}]});
    const result=JSON.parse(claudeText(json));
    sessionResults.push({q:q.question,mode:'open',correct:result.correct,partial:result.partial,theme:q.theme,difficulty:q.difficulty||1,answer:q.expected});
    const fbClass=result.correct?'good':result.partial?'partial':'bad';
    const fbLabel=result.correct?'✓ Excellent !':result.partial?'◑ Partiellement correct':'✗ À revoir';
    const fb=document.getElementById('feedback');
    fb.className='feedback-block show '+fbClass;
    fb.innerHTML=`<div class="feedback-label"><span class="fb-shape"></span>${fbLabel}</div><p>${result.comment}</p>${!result.correct?`<p style="margin-top:6px"><strong>Réponse complète :</strong> ${q.expected}</p>`:''}`;
    btn.style.display='none';
    const nxt=document.getElementById('btn-next');
    nxt.className='btn-next show'; nxt.style.background=`var(--${COURS[currentSubject].color}-color)`;
    App.emit('feedback',{card:fb.closest('.question-card'),feedback:fb,level:COURS[currentSubject].level,matiere:COURS[currentSubject].label,question:q.question,reponse:q.expected,explication:result.comment,reussi:!!result.correct});
  }catch(e){
    btn.disabled=false; btn.textContent='⚠️ Réessayer';
  }
}

function nextQuestion(){currentQ++;renderQuestion();window.scrollTo(0,0);}
function confirmQuit(){
  if(currentMode==='lecon'){
    if(lqIndex===0||confirm('Quitter la leçon ? Tes réponses ne seront pas enregistrées.')){document.querySelector('#quiz .difficulty-row').style.display='';retourLecon();}
    return;
  }
  if(questions.length===0||currentQ===0){backHome();return;}
  if(confirm('Quitter le quiz ? Tes réponses ne seront pas enregistrées.')) showScreen('period-select');
}

// ════════════════════════════════════════════════════════════════
// RESULTS
// ════════════════════════════════════════════════════════════════
function showResults(){
  const sub=COURS[currentSubject];
  const correct=sessionResults.filter(r=>r.correct).length;
  const partial=sessionResults.filter(r=>r.partial&&!r.correct).length;
  const total=sessionResults.length;
  const score=correct+Math.round(partial*0.5);
  const pct=Math.round((score/total)*100);

  const hist=Store.get('cm2_history',[]);
  hist.unshift({id:Date.now(),subject:currentSubject,mode:currentMode,period:currentPeriod?.label||'',date:new Date().toLocaleDateString('fr-FR'),score,total,pct,
    rates:sessionResults.filter(r=>!r.correct).map(r=>r.q).slice(0,5)});
  Store.set('cm2_history',hist.slice(0,50));

  document.getElementById('results-title').textContent=sub.icon+' '+sub.label;
  const emoji=pct>=80?'🌟':pct>=60?'👍':pct>=40?'💪':'📚';
  const msg=pct>=80?'Excellent travail !':pct>=60?'Bon résultat, continue !':pct>=40?'Continue les efforts !':'Relis le cours et réessaie !';
  const dl=d=>d<=2?'◽ Facile':d===3?'◽◽ Moyen':'◽◽◽ Difficile';
  const sc=`var(--${sub.color}-color)`;

  const review=sessionResults.map(r=>`
    <div class="result-item ${r.correct?'correct-item':r.partial?'partial-item':'wrong-item'}">
      <div style="font-size:0.66rem;font-weight:800;opacity:.4;margin-bottom:2px">${r.theme} · ${dl(r.difficulty||1)}</div>
      <div class="result-q">${r.q}</div>
      <div class="result-answer">
        ${r.correct?'<span class="result-correct">■ Correct</span>':r.partial?'<span class="result-partial">◑ Partiel</span>':'<span class="result-wrong">✗ Incorrect</span>'}
        ${!r.correct&&r.answer?` · <em>${r.answer.substring(0,80)}${r.answer.length>80?'…':''}</em>`:''}
      </div>
    </div>`).join('');

  document.getElementById('results-body').innerHTML=`
    <div class="score-card" style="border-top-color:${sc}">
      <div class="score-emoji">${emoji}</div>
      <div class="score-number" style="color:${sc}">${score}/${total}</div>
      <div class="score-label">${pct}% · ${currentMode==='qcm'?'QCM':'Questions ouvertes'} · ${sub.label}${currentPeriod?' · '+currentPeriod.label:''}</div>
      <div class="score-msg">${msg}</div>
    </div>
    <div class="section-title">Détail des réponses</div>
    <div class="results-review">${review}</div>
    <button class="btn-primary" style="background:${sc}" onclick="showPeriodSelect('${currentSubject}','${currentMode}')">🔄 Rejouer</button>
    <button class="btn-secondary" onclick="backHome()">🏠 Accueil</button>`;
  showScreen('results');
}

