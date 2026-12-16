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
// Ouverture directe : …/#primaire ou …/#college (favori de chaque enfant)
if(location.hash==='#college') showCollege();
else if(location.hash==='#primaire'){lastHome='home';showScreen('home');}
App.emit('ready');
