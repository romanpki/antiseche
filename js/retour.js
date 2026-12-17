// ════════════════════════════════════════════════════════════════
// RETOUR · revoir les questions déjà corrigées sans quitter le quiz
// Garde les cartes de question passées (avec réponse et correction)
// et ajoute un bouton « ← Question précédente ».
// ════════════════════════════════════════════════════════════════
(function(){
  let passees=[], courante=null, vue=-1;
  const area=()=>document.getElementById('question-area');

  function boutonRetour(card){
    if(!passees.length||card.querySelector('.btn-retour')) return;
    const b=document.createElement('button');
    b.className='btn-retour'; b.type='button';
    b.textContent='← Question précédente';
    b.onclick=()=>afficher(passees.length-1);
    card.insertBefore(b,card.firstChild);
  }

  function afficher(i){
    vue=i;
    const old=passees[i];
    old.querySelectorAll('input,textarea,button:not(.btn-retour-nav)').forEach(el=>{
      if(!el.closest('.retour-bar')&&!el.closest('.assist-box')&&!el.classList.contains('voix-btn')) el.disabled=true;
    });
    old.querySelectorAll('.btn-next,.btn-retour').forEach(el=>el.style.display='none');
    old.querySelector('.retour-bar')?.remove();
    const bar=document.createElement('div');
    bar.className='retour-bar';
    bar.innerHTML=`<span>Tu revois la question ${i+1}</span>
      <span class="retour-nav">${i>0?'<button class="btn-retour-nav" data-d="-1">←</button>':''}
      ${i<passees.length-1?'<button class="btn-retour-nav" data-d="1">→</button>':''}</span>`;
    bar.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>afficher(vue+Number(b.dataset.d)));
    const back=document.createElement('button');
    back.className='btn-retour-courante btn-retour-nav'; back.type='button';
    back.textContent='Revenir à la question en cours →';
    back.onclick=revenir;
    old.insertBefore(bar,old.firstChild);
    old.querySelector('.btn-retour-courante')?.remove();
    old.appendChild(back);
    area().replaceChildren(old);
    window.scrollTo(0,0);
  }

  function revenir(){
    vue=-1;
    if(courante) area().replaceChildren(courante);
    window.scrollTo(0,0);
  }
  window.retourQuestionCourante=revenir;

  App.on('question',d=>{
    const card=d&&d.card; if(!card) return;
    const prog=document.getElementById('quiz-progress-text')?.textContent||'';
    if(/Question 1 \//.test(prog)) passees=[];
    else if(courante&&courante!==card&&!passees.includes(courante)) passees.push(courante);
    courante=card; vue=-1;
    boutonRetour(card);
  });
})();
