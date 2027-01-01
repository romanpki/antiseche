// L'Antisèche : démarrage (chargé en dernier).

// ════════════════════════════════════════════════════════════════
// INIT
// ════════════════════════════════════════════════════════════════
function init(){
  buildHomeCards();
  if(apiKey){
    document.getElementById('apiKeyInput').value='••••••••';
    document.getElementById('keyStatus').innerHTML='<span class="key-ok">✓ '+(isFamilyCode(apiKey)?'Code famille':'Clé')+' enregistré'+(isFamilyCode(apiKey)?'':'e')+'</span>';
    document.getElementById('gearBtn').classList.add('active');
  }
}


init();
// Ouverture directe : …/#cm1, …/#3e (une classe), …/#primaire ou …/#college
if(classeDuLien(location.hash)) goClasse(classeDuLien(location.hash));
else if(location.hash==='#college') goCollege();
else if(location.hash==='#primaire') goPrimaire();
App.emit('ready');
