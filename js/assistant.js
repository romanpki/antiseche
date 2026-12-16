// L'Antisèche : assistant « explique-moi ».
// Avant la réponse : aide à comprendre la question, sans donner la réponse.
// Après la correction : explique la notion et peut donner la réponse.

const ASSISTANT_MAX=6;          // échanges par question
const ASSISTANT_MODEL=MODEL_CORRECTION; // Haiku : rapide et économique

function assistantSystem(ctx){
  const college=/^\d/.test(ctx.level||'');
  return `Tu es l'assistant de révision d'un élève de ${ctx.level} (${college?'collège':'école primaire'}, France), en ${ctx.matiere}.
Règles :
- Réponds en français, avec des mots simples adaptés à son niveau, en 3 à 5 phrases courtes, avec un exemple concret si c'est utile.
- Tutoie l'élève, sois encourageant, sans en faire trop.
- ${ctx.apres
  ?`L'élève a déjà répondu et vu la correction. Tu peux expliquer la bonne réponse et pourquoi elle est juste.`
  :`L'élève n'a pas encore répondu. Ne donne JAMAIS la réponse, ni un indice qui la donne directement. Reformule la question, explique les mots difficiles, rappelle la notion du cours, ou pose-lui une petite question pour l'aider à réfléchir.`}
- Reste sur la leçon. Si l'élève parle d'autre chose que ses révisions, ramène-le gentiment à la question.
- Pas de contenu inadapté à un enfant, pas de données personnelles, pas de liens.
Question de l'exercice : ${ctx.question}${ctx.choix?`\nChoix proposés : ${ctx.choix.join(' / ')}`:''}${ctx.apres?`\nBonne réponse : ${ctx.reponse}\nExplication du cours : ${ctx.explication||''}`:''}`;
}

function assistantMount(where,ctx,label){
  if(!apiKey||!where||!ctx.question) return;
  const box=document.createElement('div');
  box.className='assist';
  box.innerHTML=`<button class="assist-open" type="button">${label}</button>
    <div class="assist-panel" hidden>
      <div class="assist-log"></div>
      <div class="assist-form">
        <input class="assist-input" type="text" enterkeyhint="send" placeholder="Pose ta question…" autocomplete="off">
        <button class="assist-send" type="button">Envoyer</button>
      </div>
      <div class="assist-note"></div>
    </div>`;
  where.appendChild(box);
  const panel=box.querySelector('.assist-panel'), log=box.querySelector('.assist-log'),
        input=box.querySelector('.assist-input'), send=box.querySelector('.assist-send'), note=box.querySelector('.assist-note');
  const msgs=[]; let busy=false;
  const add=(who,text)=>{const d=document.createElement('div');d.className='assist-msg '+who;d.textContent=text;log.appendChild(d);d.scrollIntoView({block:'nearest'});return d;};
  async function ask(text){
    if(busy||!text) return;
    if(msgs.filter(m=>m.role==='user').length>=ASSISTANT_MAX){note.textContent='Tu as posé beaucoup de questions ici : relis ton cours ou demande à un adulte.';return;}
    busy=true; send.disabled=true; input.value='';
    add('moi',text); msgs.push({role:'user',content:text});
    const wait=add('lui','…');
    try{
      const json=await callClaude({model:ASSISTANT_MODEL,max_tokens:1500,output_config:{effort:'low'},system:assistantSystem(ctx),messages:msgs});
      const t=claudeText(json)||"Je n'ai pas de réponse, reformule ta question.";
      wait.textContent=t; msgs.push({role:'assistant',content:t});
      App.emit('assistant',{el:wait,texte:t});
    }catch(e){
      wait.textContent='Oups, je ne peux pas répondre pour le moment ('+e.message+').';
      msgs.pop();
    }
    busy=false; send.disabled=false;
    const left=ASSISTANT_MAX-msgs.filter(m=>m.role==='user').length;
    if(left<=0){input.disabled=true;send.disabled=true;note.textContent='Fin de la discussion pour cette question.';}
  }
  box.querySelector('.assist-open').onclick=()=>{
    panel.hidden=!panel.hidden;
    if(!panel.hidden&&!msgs.length) ask(ctx.apres?'Explique-moi la bonne réponse.':"Je ne comprends pas la question, aide-moi sans me donner la réponse.");
    if(!panel.hidden) input.focus();
  };
  send.onclick=()=>ask(input.value.trim());
  input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();ask(input.value.trim());}});
}

App.on('question',d=>{
  const fb=d.card&&d.card.querySelector('.feedback-block');
  if(!fb) return;
  const holder=document.createElement('div'); fb.before(holder);
  assistantMount(holder,{...d,apres:false},'🤔 Je ne comprends pas');
  d.card._assistAvant=holder;
});
App.on('feedback',d=>{
  if(d.card&&d.card._assistAvant) d.card._assistAvant.remove();
  assistantMount(d.feedback,{...d,apres:true},'💬 Explique-moi');
});
