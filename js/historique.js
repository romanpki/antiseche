// L'Antisèche : historique des sessions.

// ════════════════════════════════════════════════════════════════
// HISTORY
// ════════════════════════════════════════════════════════════════
function renderHistory(){
  const hist=Store.get('cm2_history',[]);
  const body=document.getElementById('history-body');
  if(!hist.length){
    body.innerHTML='<div class="history-empty"><div class="big-icon">🎯</div><p>Pas encore de sessions.<br>Lance un quiz pour commencer !</p></div>';
    return;
  }
  const avg=Math.round(hist.reduce((s,h)=>s+h.pct,0)/hist.length);
  const sc=p=>p>=80?'score-good':p>=50?'score-mid':'score-bad';

  const list=hist.map(h=>{
    const sub=h.label?{icon:h.icon,shortLabel:h.label,level:h.level,color:h.color}:(COURS[h.subject]||{icon:'📚',shortLabel:h.subject,level:'',color:'maths'});
    return `
      <div class="history-item">
        <div class="history-badge ${h.subject}" style="background:var(--${sub.color}-light);border:2px solid var(--${sub.color}-color)">
          ${sub.icon}
          <span class="mini-badge" style="background:var(--${sub.color}-color)">${sub.level}</span>
        </div>
        <div class="history-info">
          <h4>${sub.shortLabel} ${sub.level} · ${h.mode==='qcm'?'QCM':h.mode==='brevet'?'Brevet':h.mode==='lecon'?'Leçon':'Questions ouvertes'}${h.period?' · '+h.period:''}</h4>
          <p>${h.date}</p>
        </div>
        <div class="history-score ${sc(h.pct)}">${h.score}/${h.total}</div>
      </div>`;
  }).join('');

  body.innerHTML=`
    <div class="history-stats">
      <div class="stat-card"><div class="stat-num" style="color:var(--maths-color)">${hist.length}</div><div class="stat-label">Sessions</div></div>
      <div class="stat-card"><div class="stat-num" style="color:var(--${avg>=70?'maths':'histoire'}-color)">${avg}%</div><div class="stat-label">Score moyen</div></div>
      <div class="stat-card"><div class="stat-num" style="color:var(--maths-color)">${hist.filter(h=>h.subject==='maths').length}</div><div class="stat-label">Sessions Maths</div></div>
      <div class="stat-card"><div class="stat-num" style="color:var(--histoire-color)">${hist.filter(h=>h.subject.startsWith('histoire')).length}</div><div class="stat-label">Sessions Histoire</div></div>
    </div>
    <div class="section-title">Historique</div>
    <div class="history-list">${list}</div>
    <button class="btn-clear" onclick="clearHistory()">🗑️ Effacer l'historique</button>`;
}

function clearHistory(){
  if(confirm("Effacer tout l'historique ?")){Store.remove('cm2_history');renderHistory();}
}

