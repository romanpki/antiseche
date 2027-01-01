// Illustrations des cours de français 3e : dessins originaux (voir data/illustrations-outils.js).
ILLUSTRATIONS['francais-3e']=(function(){
  const {svg,r,p,num,S,fleche,emoji}=ILLU;

  // ── Outils du fichier ──
  const LG={};[[26,'i.,:!’'],[28,'j '],[30,'I'],[34,'l'],[38,'fJ'],[40,'t'],[42,'r'],[44,'-'],[46,'?'],[48,'cz'],[50,'s'],[52,'«»'],[54,'evy'],[56,'akxF'],[58,'ouL'],[60,'bdhnpqE'],[62,'gZ'],[64,'STY'],[66,'P'],[68,'CKX'],[70,'BR'],[72,'V'],[74,'GU'],[76,'AN'],[78,'DH…'],[80,'OQ'],[86,'w'],[88,'mMœ'],[112,'W']].forEach(([w,l])=>[...l].forEach(c=>LG[c]=w));
  const larg=(s,fs)=>[...s.replace(/<[^>]*>/g,'')].reduce((n,c)=>n+(LG[c]||LG[c.normalize('NFD')[0]]||56),0)*fs/100;
  const N='#2B2B3A',R='#B3261E',V='#2F6239',B='#1F4F7A',O='#7A5A08',L='#5B3E8C',G='#4A4658';
  const T=(x,y,s,fs=11,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${fs}" font-weight="800" fill="${c}">${s}</text>`;
  const TT=(x,y,l,fs=11,c=N,a)=>l.map((s,i)=>T(x,y+i*(fs+2.5),s,fs,c,a)).join('');
  const h=s=>`<tspan fill="${R}" text-decoration="underline">${s}</tspan>`;
  // Couleurs : [fond, bord]
  const C={verbe:['#F9CFC8',R],nom:['#CFE0F7',B],adj:['#CDEBC9',V],circ:['#FFE7A3',O],cod:['#E2D0F5',L],rien:['#fff','#C9C5D6'],nu:['none',G]};
  const ligne=(y,l,{fs=13,gap=5,pad=6,ht=25,cx=170}={})=>{
    const ws=l.map(([a,,e])=>Math.max(larg(a,fs)+2*pad,e?larg(e,10.5)+2:0));
    let X=cx-(ws.reduce((a,b)=>a+b,0)+gap*(l.length-1))/2;const b=[];let s='';
    l.forEach(([a,c='rien',e],i)=>{const w=ws[i],m=+(X+w/2).toFixed(1),[f,st]=C[c];
      s+=(c==='nu'?'':r(X.toFixed(1),y,w.toFixed(1),ht,f,`rx="5" stroke="${st}" stroke-width="1.5"`))+T(m,y+ht/2+fs*.35,a,fs)+(e?T(m,y+ht+13,e,10.5,c==='rien'?G:st):'');
      b.push({x:m,g:+X.toFixed(1),d:+(X+w).toFixed(1)});X+=w+gap;});
    return {s,b};};
  const arc=(x1,x2,y,ha=12,c=R)=>fleche(x1,y,x2,y,c,x2>x1?-ha:ha,2.2);
  const fond=(ht,c='#F6F4FC')=>r(0,0,340,ht,c);
  const carte=(x,y,w,ht,f='#fff',c='#D5D0E4')=>r(x,y,w,ht,f,`rx="8" stroke="${c}" stroke-width="1.5"`);
  const trait=(d,c='#4A4036',e=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const rond=(x,y,a,f,o='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${o}/>`;
  const gens=(x,y,c,k=1)=>rond(x,y-28*k,5.5*k,c)+p(`M${x-8*k} ${y}V${y-13*k}Q${x-8*k} ${y-20*k} ${x} ${y-20*k}Q${x+8*k} ${y-20*k} ${x+8*k} ${y-13*k}V${y}Z`,c);
  const puce=(x,y,s,c=G)=>r(x-larg(s,11)/2-6,y-12,larg(s,11)+12,17,c,'rx="8"')+T(x,y+1,s,11,'#fff');
  const nuage=(x,y,k=1,f='#6A6480')=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M-34 12Q-46 10 -42 -2Q-38 -12 -26 -9Q-20 -26 -2 -20Q14 -30 24 -12Q42 -14 42 2Q40 12 30 12Z',f,S)}</g>`;
  // Suite de questions : oui mène au résultat de droite, non à la question suivante. qs : [[lignes de question, couleur, lignes de titre, lignes d'exemple]] ; fin : [titre, exemples]
  const cascade=(qs,fin,alt)=>{const H=82,y0=6;let s='';
    qs.forEach(([q,c,ti,ex],i)=>{const y=y0+i*H,m=y+28;
      s+=carte(4,y,148,56,'#FFF6DC','#4A4036')+TT(78,m-(q.length-1)*6.75+4,q,11)+fleche(152,m,206,m,V,0,2.5)+puce(178,m-9,'oui',V)
        +carte(208,y-2,128,62,C[c][0],C[c][1])+TT(272,y+(ti.length+ex.length>3?11:15),ti,11.5,C[c][1])+TT(272,y+(ti.length+ex.length>3?11:17)+ti.length*14.5,ex,10.5)
        +fleche(78,y+56,78,y+H-1,R,0,2.5)+puce(104,y+73,'non',R);});
    const y=y0+qs.length*H;
    s+=carte(4,y,332,26+fin[1].length*14,'#E3E0EC','#6A6480')+T(170,y+17,fin[0],12,G)+TT(170,y+33,fin[1],11);
    const ht=y+32+fin[1].length*14;return svg(ht,fond(ht)+s,alt);};

  // ═══ 1. Classes et fonctions ═══
  const chat=(()=>{const f=(x,l,i,fo,c)=>{const A=ligne(116,l,{cx:x+80,fs:13.5,gap:2});return carte(x,104,161,82)+A.s+fleche(x?242:98,68,A.b[i].x,113,'#8A84A3',0,2.2)+T(x+80,160,'fonction :',11,G)+T(x+80,178,fo,15,C[c][1]);};
    return svg(190,fond(190)+f(6,[['Le chat','nom'],['dort.','nu']],0,'sujet','nom')+f(173,[['J’adore','nu'],['ce chat.','cod']],1,'COD','cod')
      +carte(70,6,200,62,'#CFE0F7',B)+emoji(100,48,'🐈',32)+T(194,32,'classe : nom',15,B)+T(194,52,'elle ne change pas',11,G),'Chat est toujours un nom, mais il est sujet dans une phrase et COD dans l’autre');})();
  const que=(()=>{const f=(i,l,j,c,a,b)=>{const y=4+i*58,A=ligne(y+21,l,{fs:12.5,gap:1,pad:4,ht:23,cx:102});
      return carte(4,y,332,54)+A.s+(i===0?arc(A.b[1].x,A.b[0].x+10,y+19,5,R):'')+trait(`M200 ${y+8}V${y+46}`,'#D5D0E4',1.5)+TT(268,y+(a.length>1?17:23),a,11.5,C[c][1])+T(268,y+(a.length>1?46:39),b,10.5,G);};
    return svg(238,fond(238)+f(0,[['le livre','nom'],['que','cod'],['je lis','nu']],1,'cod',['pronom relatif'],'antécédent : livre')
      +f(1,[['Je crois','nu'],['que','circ'],['tu as raison.','nu']],1,'circ',['conjonction','de subordination'],'pas d’antécédent')
      +f(2,[['Que','adj'],['veux-tu ?','nu']],0,'adj',['pronom interrogatif'],'il pose une question')
      +f(3,[['Que','verbe'],['c’est beau !','nu']],0,'verbe',['adverbe exclamatif'],'il marque l’exclamation'),'Le mot que dans quatre phrases, avec une classe différente à chaque fois');})();

  // ═══ 2. Phrase complexe ═══
  const relative=(()=>{const A=ligne(12,[['Le roman','nom'],['est passionnant.','nu']],{fs:13,gap:1}),D=ligne(48,[['Je lis','nu'],['le roman.','cod','COD']],{fs:13,gap:1}),E=ligne(146,[['Le roman','nom','antécédent'],['que','cod'],['je lis','nu'],['est passionnant.','nu']],{fs:13,gap:11,pad:5}),b=E.b;
    return svg(218,fond(218)+carte(50,4,240,90)+A.s+D.s+fleche(170,98,170,124,G,0,3)
      +r(b[1].g-5,139,b[2].d-b[1].g+7,39,'#F3ECFB',`rx="7" stroke="${L}" stroke-width="2" stroke-dasharray="5 4"`)+arc(b[1].x,b[0].x,143,8,R)+E.s+T((b[1].g+b[2].d)/2+22,194,'subordonnée relative',11,L)+T(170,211,'« que » remplace « le roman » : il est COD de « lis ».',11.5),'Deux phrases simples réunies en une phrase complexe grâce au pronom relatif que');})();
  const arbreSub=cascade([
    [['Le mot introducteur','a-t-il un antécédent ?'],'nom',['relative'],['la ville où je suis né']],
    [['Est-ce « que »','après un verbe ?'],'cod',['conjonctive','complétive'],['Je pense que','tu as raison.']],
    [['Est-ce un mot interrogatif','après demander,','savoir, ignorer ?'],'adj',['interrogative','indirecte'],['Je me demande','s’il viendra.']]],
    ['circonstancielle',['Je reste parce qu’il pleut. (cause)','On précise toujours la circonstance.']],'Trois questions successives pour reconnaître une proposition subordonnée');

  // ═══ 3. Le verbe ═══
  const axe=(()=>{const pt=[[46,O,'plus-que-parfait',24,['il avait','déjà mangé']],[116,R,'passé composé',44,['je suis','arrivé']],[172,N,'présent',24,['maintenant']],[236,O,'futur antérieur',44,['tu auras','fini']],[304,B,'futur simple',24,['tu','sortiras']]];
    return svg(166,fond(166)+r(0,92,172,6,'#E7D9D2')+r(172,92,160,6,'#D3E1EE')+fleche(6,95,336,95,G,0,2.5)+pt.map(([x,c,a,y,l])=>trait(`M${x} ${y+5}V88`,c,1.5,'stroke-dasharray="3 3"')+T(x,y,a,11,c)+rond(x,95,6,c)+TT(x,116,l,11)).join('')
      +fleche(50,142,112,142,O,0,2)+fleche(240,142,300,142,O,0,2)+T(81,158,'d’abord, puis',10.5,O)+T(270,158,'d’abord, puis',10.5,O),'Axe du temps : le plus-que-parfait avant le passé composé, le futur antérieur avant le futur simple');})();
  const plans=svg(212,r(0,0,340,118,'#E4E0EE')+r(0,100,340,18,'#C7BFD6')+r(26,18,52,40,'#DDEFFA','stroke="#A9A2BD" stroke-width="2"')+trait('M52 18V58','#A9A2BD')
      +p('M88 106V62Q88 46 104 46H132Q148 46 148 62V106Z','#B7AECB','stroke="#8A84A3" stroke-width="1.5"')+r(80,74,14,32,'#A79DBF','rx="5" stroke="#8A84A3" stroke-width="1.5"')+r(142,74,14,32,'#A79DBF','rx="5" stroke="#8A84A3" stroke-width="1.5"')+gens(118,100,'#7B7394',1.35)+p('M104 78L118 82L132 78V92L118 96L104 92Z','#fff','stroke="#8A84A3" stroke-width="1.5"')+trait('M118 82V96','#8A84A3',1.5)
      +r(232,44,48,72,'#2B2B3A','rx="8" stroke="#B3261E" stroke-width="3"')+r(238,52,36,52,'#FFE7A3')+emoji(256,86,'📞',22)+trait('M222 58q-7 10 0 20M214 52q-11 16 0 32M290 58q7 10 0 20M298 52q11 16 0 32',R,3)
      +r(0,118,340,94,'#F6F4FC')+r(14,136,300,24,'#CFE0F7',`rx="5" stroke="${B}" stroke-width="1.5"`)+T(96,152,'Je lisais…',13,B)+p('M256 130L265 148L256 166L247 148Z',R)+trait('M256 160V178',R,2.5)+fleche(8,178,332,178,G,0,2.5)+T(92,200,'imparfait : arrière-plan',11.5,B)+T(252,200,'passé simple : premier plan',11.5,R)+T(256,128,'le téléphone sonna',11.5,R),'Une personne lit à l’arrière-plan, le téléphone sonne au premier plan');
  const voix=(()=>{const A=ligne(36,[['Le chat','nom'],['attrape','verbe'],['la souris.','cod']],{fs:14,gap:16,ht:28}),D=ligne(140,[['La souris','cod','sujet'],['est attrapée','verbe','être + participe'],['par le chat.','nom','compl. d’agent']],{fs:14,gap:10,ht:28}),a=A.b,b=D.b;
    return svg(192,fond(192)+T(12,16,'Voix active',12.5,G,'start')+['sujet','verbe','COD'].map((s,i)=>T(a[i].x,31,s,10.5,[B,R,L][i])).join('')+A.s+fleche(a[0].x,67,b[2].x,137,B,0,2.5)+fleche(a[2].x,67,b[0].x,137,L,0,2.5)+T(12,112,'Voix passive',12.5,G,'start')+D.s,'Le COD de la phrase active devient sujet du passif, le sujet devient complément d’agent');})();

  // ═══ 4. Discours rapporté ═══
  const voixRap=svg(250,fond(250)+[['Discours direct','nom','la voix du personnage, citée'],['Discours indirect','verbe','le narrateur rapporte'],['Discours indirect libre','cod','les deux voix se mêlent']].map(([a,c,b],i)=>{const y=4+i*82;return carte(4,y,332,78)+T(14,y+18,a,12.5,C[c][1],'start')+T(326,y+18,b,10.5,G,'end');}).join('')
      +T(40,58,'Il dit :',13)+gens(88,76,B,1)+p('M118 32H316Q322 32 322 38V66Q322 72 316 72H118Q112 72 112 66V58L100 52L112 48V38Q112 32 118 32Z','#CFE0F7',S)+T(217,57,`${h('«')} Je partirai demain. ${h('»')}`,13)
      +r(18,114,304,40,'#F7E9C4',S)+T(170,139,`Il dit ${h('qu’')}il partirait le lendemain.`,13)
      +r(18,196,304,40,'#F7E9C4',S)+r(100,202,212,28,'#E2D0F5','rx="12"')+T(60,221,'Il soupira.',13)+T(206,221,'Demain, il partirait !',13),'Les mêmes paroles au discours direct, indirect et indirect libre');
  const transf=svg(222,fond(222)+T(76,18,'Discours direct',12.5,B)+T(264,18,'Discours indirect',12.5,R)+T(76,36,'Elle déclara : « … »',11,G)+T(264,36,'Elle déclara que…',11,G)
      +[['Demain','temps','le lendemain'],['je partirai','personne','elle partirait'],['d’ici','lieu','de là'],['avec mon frère','possessif','avec son frère']].map(([a,m,b],i)=>{const y=46+i*44;return carte(8,y,118,32,'#CFE0F7',B)+T(67,y+21,a,13)+T(170,y+11,m,11,O)+fleche(130,y+20,210,y+20,G,0,2.5)+carte(214,y,118,32,'#F9CFC8',R)+T(273,y+21,b,13);}).join(''),'Quatre transformations du discours direct au discours indirect');

  // ═══ 5. Accords ═══
  const pommes=(()=>{const A=ligne(44,[['Elle','nu'],['a mangé','verbe'],['des pommes.','cod','COD']],{fs:14,ht:28,gap:6}),D=ligne(152,[['Les pommes','nom'],['qu’','cod','COD'],['elle','nu'],[`a mangé${h('es')}`,'verbe']],{fs:14,ht:28,gap:6}),a=A.b,b=D.b;
    return svg(204,fond(204)+carte(4,4,332,94)+carte(4,104,332,96)+T(14,22,'COD après le verbe : pas d’accord',12,G,'start')+A.s+emoji(308,38,'🍎',20)+T(14,122,'COD avant le verbe : accord',12,V,'start')+arc(b[1].x,b[3].x,150,9,V)+fleche(b[1].x-4,150,b[0].x,150,B,7,2)+D.s+emoji(308,128,'🍎',20),'Le participe passé s’accorde seulement quand le COD est placé avant');})();
  const pronominal=cascade([
    [['Le verbe existe-t-il','seulement à la forme','pronominale ?'],'nom',['accord','avec le sujet'],['Elles se sont',`enfui${h('es')}.`]],
    [['Je remplace être','par avoir. Le COD','est-il avant ?'],'cod',['accord','avec le COD'],[`Elle s’est lavé${h('e')}.`,'(se = elle)']]],
    ['pas d’accord',['Elle s’est lavé les mains. (COD après)','Ils se sont parlé. (« se » est COI)']],'Deux questions pour accorder le participe passé d’un verbe pronominal');

  // ═══ 6. Vocabulaire et figures ═══
  const morceaux=(()=>{const f=(y,l,eq)=>{let x=8;return l.map(([a,b,w,c,n])=>{const s=r(x,y,w,38,C[c][0],`rx="5" stroke="${C[c][1]}" stroke-width="2"`)+T(x+w/2,y+25,a,18)+T(x+w/2,y-7,n,10.5,C[c][1])+T(x+w/2,y+54,b,11,G);x+=w+4;return s;}).join('')+T(170,y+74,eq,12);};
    return svg(216,fond(216)+f(24,[['in','contraire',104,'circ','préfixe'],['croy','croire',108,'nom','radical'],['able','possibilité',104,'adj','suffixe']],'incroyable : qu’il n’est pas possible de croire')+trait('M12 110H328','#D5D0E4',1.5)+f(132,[['auto','soi-même',104,'circ','élément grec'],['bio','vie',108,'circ','élément grec'],['graphie','écrire',104,'nom','élément grec']],'autobiographie : écrire sur sa propre vie'),'Les mots incroyable et autobiographie découpés en éléments');})();
  const orange=svg(226,fond(226)+carte(4,4,332,106)+carte(4,116,332,106)+T(14,22,'Comparaison : avec outil',12.5,B,'start')+T(14,134,'Métaphore : sans outil',12.5,L,'start')
      +rond(62,56,24,'#3F8FD0',S)+p('M46 46q10 -8 18 -2q2 8 -6 10q-8 2 -12 -8M62 62q12 -6 18 2q-4 10 -12 10Z','#7DB35E')+rond(278,56,24,'#EE8E2E',S)+p('M278 33q8 -10 18 -6q-4 10 -18 6Z','#4F8A45',S)+[[268,52],[284,62],[288,48],[272,68]].map(([x,y])=>rond(x,y,1.3,'#B4631A')).join('')
      +trait('M92 58H248',B,3)+puce(170,62,'comme',B)+T(170,40,'« La Terre est bleue',11.5)+T(170,84,'une orange » (Éluard)',11.5)+T(62,98,'comparé',11,G)+T(278,98,'comparant',11,G)
      +gens(62,188,'#7A6FA0',1.3)+nuage(278,160,.72)+p('M276 168L266 184H275L270 198L288 178H278L284 168Z','#F2C230',S)+trait('M92 168H236',L,3)+T(164,158,'« Ma jeunesse ne fut',11.5)+T(164,188,'qu’un ténébreux orage »',11.5)+T(164,203,'(Baudelaire)',11,G)+T(62,211,'comparé',11,G)+T(278,211,'comparant',11,G),'La Terre comparée à une orange avec comme, la jeunesse assimilée à un orage sans outil');
  const formes=svg(284,fond(284)+carte(4,4,332,102)+T(14,22,'Chiasme : en miroir, A B B A',12.5,L,'start')+trait('M114 48L226 78M226 48L114 78','#8A84A3',2.5)
      +[['A manger','nom',82,32],['B vivre','circ',258,32],['B vivre','circ',82,72],['A manger','nom',258,72]].map(([s,c,x,y])=>r(x-38,y,76,24,C[c][0],`rx="6" stroke="${C[c][1]}" stroke-width="1.5"`)+T(x,y+17,s,13)).join('')+T(170,48,'pour',11.5,G)+T(170,88,'pour',11.5,G)+T(22,88,'…',13)
      +carte(4,110,332,88)+T(14,128,'Gradation : ça monte',12.5,R,'start')+[['Va,',90,22],['cours,',158,36],['vole,',226,50]].map(([s,x,ht])=>r(x,190-ht,66,ht,C.verbe[0],`stroke="${R}" stroke-width="1.5"`)+T(x+33,190-ht+16,s,13)).join('')+fleche(86,156,206,132,R,0,2.2)
      +carte(4,202,332,78)+T(14,220,'Anaphore : le même début',12.5,V,'start')+[0,1,2].map(i=>r(84,226+i*17,30,14,C.adj[0],`rx="3" stroke="${V}"`)+T(99,237+i*17,'Sur',11)+(i?trait(`M122 ${233+i*17}H${i===1?232:214}`,'#A9A2BD',3):T(122,237,'mes cahiers d’écolier',11,N,'start'))).join(''),'Un chiasme croisé, une gradation en escalier, une anaphore alignée');

  // ═══ 7. Se raconter ═══
  const pacte=svg(224,fond(224)+[['Autobiographie','nom','=','=',['une seule personne réelle','qui s’engage à dire la vérité'],[B,B,B]],['Roman autobiographique','verbe','≠','',['un personnage inspiré de l’auteur,','mais qui porte un autre nom'],[B,O]]].map(([a,c,s1,s2,l,cs],i)=>{const y=4+i*110,xs=i?[92,248]:[62,170,278],n=i?['auteur','personnage']:['auteur','narrateur','personnage'];
      return carte(4,y,332,106)+T(170,y+18,a,13,C[c][1])+xs.map((x,j)=>gens(x,y+58,cs[j],1)+T(x,y+73,n[j],11)).join('')+(i?T(170,y+54,s1,24,R):T(116,y+52,s1,22,B)+T(224,y+52,s2,22,B))+TT(170,y+87,l,10.5,G);}).join(''),'Autobiographie : auteur, narrateur et personnage sont la même personne ; roman autobiographique : le personnage porte un autre nom');
  const deuxJe=svg(196,fond(196)+r(0,0,160,126,'#FFF3D1')+r(160,0,180,126,'#E3EEF8')+T(74,20,'« je » personnage',12.5,O)+T(254,20,'« je » narrateur',12.5,B)+gens(74,112,O,1.15)+T(74,40,'l’enfant qui vit',11)+T(74,54,'la scène',11)+gens(270,112,B,1.9)+T(254,40,'l’adulte qui écrit',11)
      +r(200,96,46,5,'#8A5E3A',S)+trait('M204 101V112M242 101V112','#4A4036',2.5)+p('M206 94L234 94L240 86H212Z','#fff',S)+trait('M226 90L236 72','#D99A2B',3)
      +fleche(196,76,96,84,R,8,2.5)+T(152,64,'se souvient',11,R)+fleche(8,134,334,134,G,0,2.5)+T(74,152,'passé',11.5,O)+T(254,152,'moment de l’écriture',11.5,B)+T(74,172,'passé simple, imparfait',10.5,G)+T(254,172,'présent d’énonciation :',10.5,G)+T(254,187,'« je comprends aujourd’hui »',10.5,G),'L’enfant du passé et l’adulte qui écrit disent tous deux je');

  // ═══ 8. Dénoncer ═══
  const ironie=svg(214,fond(214)+T(170,20,'« une boucherie héroïque » (Voltaire)',13.5)
      +carte(174,54,160,60,C.nom[0],B)+T(254,73,'héroïque',14,B)+TT(254,90,['le mot fait croire','à un éloge de la guerre'],11)+carte(6,54,160,60,C.verbe[0],R)+T(86,73,'boucherie',14,R)+TT(86,90,['le mot trahit','l’horreur du massacre'],11)
      +fleche(198,26,240,52,B,0,2.2)+fleche(132,26,100,52,R,0,2.2)+fleche(86,116,136,144,G,0,2.5)+fleche(254,116,204,144,G,0,2.5)+carte(50,146,240,62,'#FFF6DC','#4A4036')+gens(76,198,V,1.1)+T(190,165,'Le lecteur comprend :',12,V)+TT(190,183,['Voltaire pense le contraire','d’un éloge, il dénonce la guerre.'],11),'Deux mots qui se contredisent font comprendre au lecteur la vraie pensée de l’auteur');
  const temple=svg(232,fond(232)+p('M10 74L170 6L330 74Z',C.verbe[0],S)+T(170,40,'THÈSE',12.5,R)+T(170,60,'Le rire est une arme efficace.',12)
      +[[18,['Il touche','un large public.'],['les comédies','de Molière']],[176,['Il ridiculise','le puissant.'],['les caricatures','de Daumier']]].map(([x,a,e],i)=>r(x,78,146,66,C.nom[0],S)+T(x+73,96,'ARGUMENT '+(i+1),11.5,B)+TT(x+73,114,a,12)+r(x,148,146,60,C.adj[0],S)+T(x+73,165,'EXEMPLE',11.5,V)+TT(x+73,182,e,12)).join('')+r(6,212,328,14,'#CFC7B5',S),'Un temple : la thèse est le toit, soutenue par des arguments qui reposent sur des exemples');

  // ═══ 9. Poésie ═══
  const s_=s=>`<tspan fill="${R}" text-decoration="underline">${s}</tspan>`;
  const syll=[['Pour'],['qui'],[s_('s')+'ont'],[s_('c')+'es'],[s_('s')+'er'],['pents'],['qui'],[s_('s')+'if'],['flent'],[s_('s')+'ur'],['vos'],['têtes']].map(a=>a[0]);
  const cellules=(l,x0,i0)=>{const tot=l.reduce((a,b)=>a+larg(b,11),0),e=(161-5*1.5-tot)/6;let x=x0;return l.map((a,i)=>{const w=larg(a,11)+e,m=x+w/2,s=r(x.toFixed(1),62,w.toFixed(1),30,i0?C.circ[0]:C.nom[0],`rx="4" stroke="${i0?O:B}" stroke-width="1.2"`)+T(m.toFixed(1),81,a,11)+T(m.toFixed(1),107,i0+i+1,11,i0?O:B);x+=w+1.5;return s;}).join('');};
  const alex=svg(158,fond(158)+cellules(syll.slice(0,6),5,0)+cellules(syll.slice(6),173,6)
      +trait('M169.5 36V114',R,2.5)+T(169.5,30,'césure',12,R)+[[5,166,B],[173,334,O]].map(([a,b,c])=>trait(`M${a} 56V50H${b}V56`,c,2)+T((a+b)/2+(a<9?-12:12),44,'hémistiche : 6',11.5,c)).join('')+T(170,132,'6 + 6 = 12 syllabes : un alexandrin',12.5)+T(170,149,'son [s] répété : allitération',11.5,R),'Un vers de Racine découpé en douze syllabes, avec la césure au milieu');
  const rimes=svg(168,fond(168)+[['plates','A A B B',[[0,1],[2,3]]],['croisées','A B A B',[[0,2],[1,3]]],['embrassées','A B B A',[[0,3],[1,2]]]].map(([a,m,l],i)=>{const x=4+i*112,q=m.split(' ');return carte(x,4,108,160)+T(x+54,23,a,13)+q.map((k,j)=>{const y=48+j*28;return trait(`M${x+8} ${y}H${x+[52,46,55,49][j]}`,'#A9A2BD',3)+rond(x+70,y,9,k==='A'?B:O)+T(x+70,y+4,k,12,'#fff');}).join('')+l.map(([u,v])=>{const d=v-u>2?24:12+(u%2)*7;return `<path d="M${x+80} ${48+u*28}C${x+80+d} ${48+u*28} ${x+80+d} ${48+v*28} ${x+80} ${48+v*28}" fill="none" stroke="${q[u]==='A'?B:O}" stroke-width="2.2"/>`;}).join('')+T(x+54,158,m.replace(/ /g,''),12,G);}).join(''),'Rimes plates AABB, croisées ABAB, embrassées ABBA');
  const silhouettes=svg(262,fond(262)+[[4,4,'Sonnet','4 + 4 + 3 + 3 vers'],[172,4,'Poème en prose','ni vers ni rimes'],[4,134,'Vers libre','longueurs variables'],[172,134,'Calligramme','les mots dessinent']].map(([x,y,a,b])=>carte(x,y,164,124)+T(x+82,y+17,a,12.5,B)+T(x+82,y+117,b,11,G)).join('')
      +[0,1,2,3,5,6,7,8,10,11,12,14,15,16].map((k,i)=>trait(`M52 ${29+k*4.5}H120`,i===13?R:'#6A6480',2.4)).join('')+T(138,105,'chute',10.5,R)
      +[0,1,2,3,4,5,6,7].map(i=>trait(`M${i?198:210} ${32+i*9}H${i===7?256:310}`,'#6A6480',3)).join('')
      +[64,30,92,48,76,22,58].map((w,i)=>trait(`M40 ${164+i*10}h${w}`,'#6A6480',3)).join('')
      +trait('M254 160V212','#6A6480',3,'stroke-dasharray="7 4"')+trait('M260 164L296 206H260Z','#6A6480',3,'stroke-dasharray="7 4"')+trait('M248 172L222 206H248Z','#6A6480',3,'stroke-dasharray="7 4"')+trait('M212 216H302L288 234H228Z','#6A6480',3,'stroke-dasharray="7 4"'),'Silhouettes de quatre poèmes : sonnet, prose, vers libre et calligramme en forme de bateau');

  // ═══ 10. Agir dans la cité ═══
  const antigone=svg(226,fond(226)+r(0,0,168,150,'#FBE9E4')+r(172,0,168,150,'#E3EEF8')+T(84,20,'Antigone',14,R)+T(256,20,'Créon, le roi',14,B)+gens(40,100,R,1.7)+gens(300,100,B,1.7)+p('M288 50V37L294 43L300 34L306 43L312 37V50Z','#F2C230',S)
      +fleche(62,72,138,72,R,0,3)+fleche(278,72,202,72,B,0,3)+trait('M170 48V96','#4A4036',4)+T(98,58,'désobéit',11.5,R)+T(242,58,'interdit',11.5,B)+TT(84,122,['le refus absolu,','la conscience'],11.5)+TT(256,122,['la raison d’État,','le compromis'],11.5)
      +carte(50,156,240,24,'#fff','#4A4036')+T(170,172,'enterrer son frère Polynice',12.5)+T(170,198,'Antigone choisit de mourir',12,R)+T(170,214,'plutôt que de renoncer.',12,R),'Antigone veut enterrer son frère, Créon l’interdit : deux logiques s’opposent');
  const scene=svg(222,r(0,0,340,222,'#F6F4FC')+r(40,6,260,116,'#FFF3D1',S)+p('M40 6H76Q72 70 50 122H40Z','#A8322B',S)+p('M300 6H264Q268 70 290 122H300Z','#A8322B',S)+r(30,118,280,10,'#8A5E3A',S)+gens(118,116,B,1.5)+gens(222,116,V,1.5)+fleche(136,78,204,78,R,0,2.8)+fleche(204,92,136,92,R,0,2.8)+num(1,170,62)+T(170,30,'les personnages',11.5,G)
      +[52,86,120,154,188,222,256,290].map(x=>gens(x,206,'#6A6480',.95)).join('')+T(170,219,'le public',11.5,G)
      +carte(2,138,56,22,'#E2D0F5',L)+T(30,153,'l’auteur',11,L)+fleche(60,149,166,168,L,-5,2.8)+num(2,120,146)+'','Sur scène les personnages se parlent ; en même temps l’auteur s’adresse au public');

  // ═══ 11. Progrès ═══
  const imm=(x,y,w,ht,f,fen)=>r(x,y-ht,w,ht,f,S)+Array.from({length:Math.floor((ht-8)/14)},(_,j)=>[0,1].map(i=>r(x+5+i*(w-16),y-ht+7+j*14,6,7,fen)).join('')).join('');
  const oeil=(x,y)=>p(`M${x-20} ${y}Q${x} ${y-16} ${x+20} ${y}Q${x} ${y+16} ${x-20} ${y}Z`,'#fff',S)+rond(x,y,6.5,R)+rond(x,y,2.5,N);
  const cites=svg(212,r(0,0,168,140,'#DDEFFA')+r(172,0,168,140,'#CFCBDA')+T(84,20,'Utopie',14,V)+T(256,20,'Dystopie',14,R)+r(0,122,168,18,'#9CC57E')+r(172,122,168,18,'#77718C')+rond(140,40,12,'#F2C230',S)
      +imm(20,122,28,62,'#fff','#9CCBEA')+imm(56,122,28,46,'#F5EFDF','#9CCBEA')+ILLU.arbre(102,113)+ILLU.arbre(146,113)+gens(118,130,B,.8)+gens(130,130,O,.8)
      +imm(184,122,28,62,'#8E889F','#F2C230')+imm(220,122,28,62,'#8E889F','#F2C230')+imm(300,122,28,62,'#8E889F','#F2C230')+oeil(274,46)+p('M264 56L252 122H298L284 56Z','#F2C230','opacity=".45"')+[262,275,288].map(x=>gens(x,130,'#3A3649',.8)).join('')
      +r(0,140,168,72,'#E6F2E1')+r(172,140,168,72,'#FBE9E4')+TT(84,160,['société idéale','imaginaire'],12)+T(84,200,'Thomas More, Utopia',11,G)+TT(256,160,['elle semble parfaite,','mais elle opprime'],12)+T(256,200,'Orwell, 1984',11,G),'Une cité idéale à gauche, une cité surveillée à droite');
  const creature=svg(182,fond(182)+carte(4,26,92,108,'#CFE0F7',B)+carte(244,26,92,108,'#CDEBC9',V)+T(50,18,'le créateur',12,B)+T(290,18,'la créature',12,V)+gens(38,102,B,1.6)+p('M68 76h8v10l8 16H60l8 -16Z','#DDEFFA',S)+p('M65 94h14l5 8H60Z','#7DB35E')+T(50,124,'Frankenstein',11.5)+r(278,48,24,24,'#9DBE83',S)+r(270,72,40,34,'#4F5B47',S)+rond(285,58,2,N)+rond(295,58,2,N)+trait('M284 66h12M279 52h22M274 62h4M302 62h4','#3A342C',2)+T(290,124,'sans nom',11.5)
      +[['il la crée',46,1,B],['il la rejette',82,1,R],['elle devient meurtrière',118,0,V]].map(([s,y,d,c])=>T(170,y-4,s,11.5,c)+(d?fleche(102,y+5,238,y+5,c,0,2.6):fleche(238,y+5,102,y+5,c,0,2.6))).join('')+T(170,154,'Le savant a dépassé les limites :',12)+T(170,171,'sa création lui échappe.',12),'Frankenstein crée une créature, la rejette, puis elle devient meurtrière');

  // ═══ 12. Brevet ═══
  const epreuve=(()=>{const bar=(y,l,k)=>{let x=10;return l.map(([v,s,c])=>{const w=v*k,m=x+w/2,o=r(x,y,w,34,C[c][0],`stroke="${C[c][1]}" stroke-width="1.5"`)+T(m,y+22,s,w<40?10.5:13);x+=w;return o;}).join('');};
    return svg(200,fond(200)+T(10,20,'Durée : 3 heures',12.5,G,'start')+bar(28,[[70,'1 h 10','nom'],[20,'20 min','circ'],[90,'1 h 30','cod']],320/180)+T(10,88,'Points : 100',12.5,G,'start')+bar(96,[[50,'50','nom'],[10,'10','circ'],[40,'40','cod']],3.2)
      +[['nom','Travail sur le texte et l’image'],['circ','Dictée'],['cod','Rédaction : imagination ou réflexion']].map(([c,s],i)=>r(10,143+i*18,13,13,C[c][0],`stroke="${C[c][1]}" stroke-width="1.5"`)+T(30,154+i*18,s,11.5,N,'start')).join(''),'Deux barres proportionnelles : durée et points des trois parties');})();
  const reecr=(()=>{const A=ligne(30,[['Il','nom','sujet'],['est','verbe','verbe'],['arrivé','verbe','participe'],['fatigué','adj','adjectif'],['avec','nu'],['son','cod','possessif'],['ami.','nu']],{fs:12.5,gap:3,pad:4}),D=ligne(118,[[h('Elles'),'nom'],[h('sont'),'verbe'],[`arrivé${h('es')}`,'verbe'],[`fatigué${h('es')}`,'adj'],['avec','nu'],[h('leur'),'cod'],['ami.','nu']],{fs:12.5,gap:3,pad:4});
    return svg(184,fond(184)+T(12,18,'Consigne : remplacer « il » par « elles »',12,G,'start')+A.s+[0,1,2,3,5].map(i=>fleche(A.b[i].x,74,D.b[i].x,115,R,0,2)).join('')+D.s+T(170,163,'5 formes changent.',12.5,R)+T(170,178,'« avec » et « ami » se recopient sans faute.',11,G),'Remplacer il par elles entraîne cinq modifications en chaîne');})();

  const f=(id,titre,avant,svg,x={})=>({id:'francais-3e-'+id,titre,avant,svg,...x});
  return {
    'classes-fonctions':[f('chat','Une seule classe, deux fonctions','Classe ou fonction',chat),f('que','Quatre classes pour « que »','Les classes de mots',que)],
    'phrase-complexe':[f('relative','Comment se construit une relative','1. La subordonnée relative',relative),f('subordonnees','Reconnaître une subordonnée en trois questions','Méthode pour identifier',arbreSub)],
    'verbe-modes-temps-voix':[f('axe','Les temps sur l’axe du temps','Les temps de l\'indicatif',axe,{note:'Le plus-que-parfait et le futur antérieur marquent l’antériorité : l’action a lieu avant une autre.'}),f('plans','Arrière-plan et premier plan','Les temps de l\'indicatif',plans),f('voix','De l’actif au passif','Voix active et voix passive',voix,{note:'Le verbe « attrape » est au présent : l’auxiliaire « est » l’est aussi. Le participe « attrapée » s’accorde avec « la souris ».'})],
    'discours-rapporte':[f('voix-recit','Qui entend-on dans le récit ?','Les trois façons',voixRap),f('transformations','Du direct à l’indirect, mot par mot','Exemple complet',transf,{note:'Le verbe introducteur « déclara » est au passé : le futur « partirai » devient le conditionnel « partirait ».'})],
    'orthographe-accords-homophones':[f('avoir','Le COD est-il avant ou après ?','Avec l\'auxiliaire avoir',pommes,{note:'« qu’ » est mis pour « les pommes », féminin pluriel : le participe prend -es.'}),f('pronominaux','Accorder un verbe pronominal','Les verbes pronominaux',pronominal)],
    'vocabulaire-figures':[f('formation','Démonter un mot pour le comprendre','La formation des mots',morceaux),f('analogie','Comparaison ou métaphore ?','Les figures de style',orange),f('formes','La forme de trois figures','Les figures de style',formes,{note:'Le chiasme : « Il faut manger pour vivre et non pas vivre pour manger ». La gradation : « Va, cours, vole, et nous venge » (Corneille). L’anaphore : « Liberté » (Éluard).'})],
    'se-raconter':[f('pacte','Qui est « je » ?','Les genres de l\'écriture de soi',pacte),f('deux-je','Un seul « je », deux âges','Les procédés de l\'écriture de soi',deuxJe)],
    'denoncer-travers':[f('ironie','Comment l’ironie se comprend','Les procédés à connaître',ironie),f('argumenter','Une argumentation tient debout','Argumenter',temple)],
    'visions-poetiques':[f('alexandrin','Compter les syllabes d’un alexandrin','La versification',alex,{note:'« Pour qui sont ces serpents qui sifflent sur vos têtes ? » (Racine). Le e muet de « sifflent » se prononce devant une consonne ; celui de « têtes », en fin de vers, ne compte pas.'}),f('rimes','Trois façons de disposer les rimes','La versification',rimes),f('silhouettes','Reconnaître un poème à sa silhouette','La libération des formes',silhouettes)],
    'agir-cite':[f('antigone','Antigone face à Créon','L\'individu face au pouvoir',antigone),f('double-enonciation','La double énonciation au théâtre','L\'individu face au pouvoir',scene,{legende:['Les personnages se parlent entre eux','L’auteur s’adresse aussi au public']})],
    'progres-reves-scientifiques':[f('utopie','Deux visions de l’avenir','Les genres',cites),f('frankenstein','La créature échappe à son créateur','Œuvres et auteurs',creature,{note:'Mary Shelley, Frankenstein ou le Prométhée moderne (1818). Frankenstein est le nom du savant, pas de la créature.'})],
    'methode-brevet':[f('epreuve','Le temps et les points de l’épreuve','L\'épreuve',epreuve),f('reecriture','Une modification en entraîne d’autres','La réécriture',reecr)]
  };
})();
