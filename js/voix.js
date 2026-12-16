// L'Antisèche : la voix.
// 1. Lecture à voix haute à la demande (bouton 🔊) de la question, de la
//    correction et des réponses de l'assistant, avec la synthèse vocale
//    du navigateur (gratuite, aucun appel à Claude). Pas de lecture automatique.
// 2. Aide à la dictée : rappel discret du micro du clavier sous les
//    réponses écrites, sur appareil tactile seulement.

const Voix={
  synth:('speechSynthesis' in window)&&('SpeechSynthesisUtterance' in window)?window.speechSynthesis:null,
  voice:null,     // voix française choisie (null = pas de bouton)
  current:null,   // { btn, utt } lecture en cours
  lastQ:null,     // dernière question affichée (pour ajouter le bouton si les voix arrivent en retard)
  RATE:0.95,

  // Voix « fantaisie » d'iOS / macOS, peu adaptées à une lecture de cours.
  NOVELTY:/eddy|flo|grandma|grandpa|grand-m|grand-p|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox/i,

  pickVoice(){
    if(!this.synth) return null;
    let list=[];
    try{list=this.synth.getVoices()||[];}catch(e){}
    const lang=v=>String(v.lang||'').replace('_','-').toLowerCase();
    const fr=list.filter(v=>lang(v).startsWith('fr'));
    if(!fr.length) return null;
    const score=v=>(lang(v)==='fr-fr'?100:0)+(this.NOVELTY.test(v.name||'')?-50:0)+(v.localService?5:0)+(v.default?2:0);
    return fr.slice().sort((a,b)=>score(b)-score(a))[0];
  },

  refreshVoice(){
    const had=!!this.voice;
    this.voice=this.pickVoice();
    // Les voix arrivent parfois après l'affichage de la première question.
    if(!had&&this.voice&&this.lastQ) this.mountQuestion(this.lastQ);
  },

  // Texte lisible : sans HTML, sans emojis ni pictogrammes.
  clean(s){
    let t=String(s??'');
    if(/[<&]/.test(t)){const d=document.createElement('div');d.innerHTML=t;t=d.textContent||'';}
    try{t=t.replace(/\p{Extended_Pictographic}/gu,' ');}catch(e){}
    return t
      .replace(/[←-⇿⌀-⏿①-➿⬀-⯿️‍⃣]/g,' ')
      .replace(/[\u{1F000}-\u{1FAFF}\u{E0000}-\u{E007F}]/gu,' ')
      .replace(/_{3,}/g,' … ')
      .replace(/\s+/g,' ')
      .trim();
  },

  stop(){
    const c=this.current; this.current=null;
    if(c) this.setOn(c.btn,false);
    if(this.synth&&(this.synth.speaking||this.synth.pending)) this.synth.cancel();
  },

  setOn(btn,on){
    if(!btn) return;
    btn.classList.toggle('on',on);
    btn.setAttribute('aria-pressed',on?'true':'false');
    btn.setAttribute('aria-label',on?'Arrêter la lecture':'Lire à voix haute');
  },

  speak(btn,text){
    if(!this.synth||!this.voice) return;
    // Second appui sur le même bouton : on arrête.
    if(this.current&&this.current.btn===btn){this.stop();return;}
    this.stop();
    text=this.clean(text);
    if(!text) return;
    const u=new SpeechSynthesisUtterance(text);
    u.voice=this.voice; u.lang='fr-FR'; u.rate=this.RATE;
    const done=()=>{if(this.current&&this.current.utt===u){this.current=null;this.setOn(btn,false);}};
    u.onend=done; u.onerror=done;
    this.current={btn,utt:u};
    this.setOn(btn,true);
    if(this.synth.paused) this.synth.resume();
    this.synth.speak(u);
  },

  // Bouton 🔊 ; getText est appelé au moment de l'appui.
  button(getText,cls){
    const b=document.createElement('button');
    b.type='button'; b.className='voix-btn'+(cls?' '+cls:'');
    b.textContent='🔊';
    this.setOn(b,false);
    b.addEventListener('click',e=>{e.stopPropagation();this.speak(b,getText());});
    return b;
  },

  questionText(d){
    let t=this.clean(d.question);
    if(t&&!/[.?!:…]$/.test(t)) t+='.';
    const ch=(d.choix||[]).map(c=>this.clean(c));
    if(ch.length===2&&/^vrai$/i.test(ch[0])&&/^faux$/i.test(ch[1])) return t+' Vrai ou faux ?';
    if(ch.length) t+=' '+ch.map((c,i)=>'ABCDEFGH'[i]+' : '+c+(/[.?!]$/.test(c)?'':'.')).join(' ');
    return t;
  },

  mountQuestion(d){
    const card=d.card;
    if(!this.voice||!card||!card.isConnected||card.querySelector('.voix-q')) return;
    const anchor=card.querySelector('.question-text');
    if(!anchor) return;
    anchor.before(this.button(()=>this.questionText(d),'voix-q'));
  },

  feedbackText(fb){
    const c=fb.cloneNode(true);
    c.querySelectorAll('.voix-btn,.assist,button,textarea,input').forEach(n=>n.remove());
    // Séparer les blocs pour que la voix marque une pause.
    c.querySelectorAll('div,p,br,li').forEach(n=>n.after(document.createTextNode(' ')));
    return c.textContent;
  },

  isTouch(){
    return (navigator.maxTouchPoints||0)>0||('ontouchstart' in window)||
      (window.matchMedia&&matchMedia('(pointer: coarse)').matches);
  },

  mountDictee(card){
    if(!card||!this.isTouch()) return;
    card.querySelectorAll('textarea.open-answer').forEach(ta=>{
      const nx=ta.nextElementSibling;
      if(nx&&nx.classList.contains('voix-dictee')) return;
      const p=document.createElement('div');
      p.className='voix-dictee';
      p.textContent='🎤 Tu peux aussi dicter ta réponse avec le micro du clavier.';
      ta.after(p);
    });
  },

  init(){
    if(this.synth){
      this.refreshVoice();
      const again=()=>this.refreshVoice();
      if(this.synth.addEventListener) this.synth.addEventListener('voiceschanged',again);
      else this.synth.onvoiceschanged=again;
      // Certains Safari ne déclenchent pas voiceschanged : quelques essais en plus.
      [300,1000,2500].forEach(ms=>setTimeout(()=>{if(!this.voice) this.refreshVoice();},ms));
      // On coupe la voix quand la page passe en arrière-plan.
      window.addEventListener('pagehide',()=>this.stop());
      document.addEventListener('visibilitychange',()=>{if(document.hidden) this.stop();});
    }

    App.on('question',d=>{
      this.stop();
      this.lastQ=d;
      this.mountQuestion(d);
      this.mountDictee(d.card);
    });
    App.on('feedback',d=>{
      const fb=d.feedback;
      if(!this.voice||!fb||fb.querySelector(':scope > .voix-fb')) return;
      fb.prepend(this.button(()=>this.feedbackText(fb),'voix-fb'));
    });
    App.on('assistant',d=>{
      if(!this.voice||!d.el||d.el.querySelector('.voix-btn')) return;
      const texte=d.texte;
      d.el.classList.add('voix-avec');
      d.el.appendChild(this.button(()=>texte,'voix-assist'));
    });
  }
};

Voix.init();
