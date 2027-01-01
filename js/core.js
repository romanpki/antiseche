// L'Antisèche : configuration, appel à Claude, stockage, navigation.

// Modèles Claude (à mettre à jour si Anthropic retire un modèle)
const MODEL_GENERATION='claude-sonnet-5-5';
const MODEL_CORRECTION='claude-haiku-5-5';
// Effort de réflexion : low = rapide et économique, medium/high = plus soigné mais plus lent et plus cher.
const EFFORT_GENERATION='low';
const EFFORT_CORRECTION='low';
// Mode famille : adresse de la fonction intermédiaire (worker/) qui garde la clé.
// Laisser vide tant qu'elle n'est pas déployée.
const PROXY_URL='https://antiseche.romanp-github.workers.dev/';
let apiKey=localStorage.getItem('cm2_api_key')||'';
let apiDrawerOpen=false;

// ── Stockage local ─────────────────────────────────────────────
// Toutes les données de l'élève passent par Store. Le préfixe sera
// utilisé par les profils (vide = données actuelles, sans migration).
const Store={
  prefix:'',
  key(k){return this.prefix+k;},
  get(k,def){try{const v=localStorage.getItem(this.key(k));return v===null?def:JSON.parse(v);}catch(e){return def;}},
  set(k,v){localStorage.setItem(this.key(k),JSON.stringify(v));},
  remove(k){localStorage.removeItem(this.key(k));}
};

// ── Événements ─────────────────────────────────────────────────
// Points d'accroche pour les modules (assistant, voix, profils…) :
// App.on('question',fn) après l'affichage d'une question,
// App.on('feedback',fn) après une correction, App.on('ready',fn) au démarrage.
const App={
  handlers:{},
  on(ev,fn){(this.handlers[ev]=this.handlers[ev]||[]).push(fn);},
  emit(ev,data){(this.handlers[ev]||[]).forEach(fn=>{try{fn(data);}catch(e){console.warn('module',ev,e);}});}
};

function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

// Une clé Anthropic commence par "sk-ant-" ; toute autre saisie est un code famille.
function isFamilyCode(v){return !!v && !v.startsWith('sk-ant-');}

// Appel à Claude : direct avec la clé du visiteur, ou via la fonction intermédiaire avec le code famille.
async function callClaude(body){
  const family=isFamilyCode(apiKey);
  if(family&&!PROXY_URL) throw new Error("Le mode famille n'est pas encore activé sur ce site.");
  const resp=await fetch(family?PROXY_URL:'https://api.anthropic.com/v1/messages',{
    method:'POST',
    headers:family
      ?{'Content-Type':'application/json','x-family-code':apiKey}
      :{'Content-Type':'application/json','x-api-key':apiKey,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
    body:JSON.stringify(body)
  });
  const json=await resp.json();
  if(json.error) throw new Error(json.error.message||json.error);
  if(json.stop_reason==='refusal') throw new Error("Claude a refusé de répondre à cette demande.");
  if(json.stop_reason==='max_tokens') throw new Error("Réponse coupée (trop longue). Réessaie.");
  return json;
}

// Les modèles récents renvoient d'abord un bloc de réflexion (thinking) : on ne garde que le texte.
function claudeText(json){
  return (json.content||[]).filter(b=>b.type==='text').map(b=>b.text).join('').replace(/```json|```/g,'').trim();
}

function saveApiKey(){
  const val=document.getElementById('apiKeyInput').value.trim();
  if(val&&val!=='••••••••'){
    apiKey=val;
    localStorage.setItem('cm2_api_key',val);
    document.getElementById('keyStatus').innerHTML='<span class="key-ok">✓</span>';
    document.getElementById('gearBtn').classList.add('active');
  }
}

function toggleApiDrawer(){
  apiDrawerOpen=!apiDrawerOpen;
  const drawer=document.getElementById('apiDrawer');
  drawer.className='api-drawer'+(apiDrawerOpen?' open':'');
  document.getElementById('gearBtn').classList.toggle('active',apiDrawerOpen||!!apiKey);
}

let lastHome='hub';
// Classe affichée ('CE2'… '3e'), ou null pour toutes les classes.
let classeVue=null;
const CLASSES_PRIMAIRE=['CE2','CM1','CM2'], CLASSES_COLLEGE=['6e','5e','4e','3e'];
const estPrimaire=c=>CLASSES_PRIMAIRE.includes(c);
function classeDuLien(h){const c=String(h||'').replace('#','').toLowerCase();return [...CLASSES_PRIMAIRE,...CLASSES_COLLEGE].find(x=>x.toLowerCase()===c)||null;}
function majLien(ecole){const ok=classeVue&&estPrimaire(classeVue)===(ecole==='primaire');history.replaceState(null,'','#'+(ok?classeVue.toLowerCase():ecole));}
function goHub(){lastHome='hub';history.replaceState(null,'',location.pathname);showScreen('hub');}
function goPrimaire(){lastHome='home';if(classeVue&&!estPrimaire(classeVue)) classeVue=null;majLien('primaire');buildHomeCards();showScreen('home');}
function goCollege(){if(estPrimaire(classeVue)) classeVue=null;majLien('college');showCollege();}
function goClasse(c){classeVue=c;if(estPrimaire(c)) goPrimaire(); else goCollege();}
function voirClasses(ecole){classeVue=null;if(ecole==='college') goCollege(); else goPrimaire();}
function backHome(){if(lastHome==='brevet') Brevet.ouvrir(); else if(lastHome==='college') showCollege(); else{if(lastHome==='home') buildHomeCards();showScreen(lastHome);}}
// Barre de choix de la classe, en haut des écrans Primaire et Collège.
function barreClasses(ecole){
  const cl=ecole==='college'?CLASSES_COLLEGE:CLASSES_PRIMAIRE;
  const b=(txt,on,act)=>`<button type="button" class="classe-tab${on?' active':''}" aria-pressed="${on}" onclick="${act}">${txt}</button>`;
  return cl.map(c=>b(c,classeVue===c,`goClasse('${c}')`)).join('')+b('Toutes',!classeVue,`voirClasses('${ecole}')`);
}

function showScreen(name){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(name).classList.add('active');
  document.body.classList.toggle('accueil',name==='hub'); // bouton « Buy me a coffee » sur l'accueil seulement
  if(name==='history') renderHistory();
  window.scrollTo(0,0);
}
