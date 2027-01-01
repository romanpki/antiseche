// Brevet 2027, mathématiques : fiche de méthode, 2 sujets complets, 6 entraînements d’automatismes.
// Tous les exercices et toutes les données sont écrits pour L’Antisèche.
{
// Blocs Scratch dessinés en HTML. Chaque boucle se termine par un texte masqué, utile aux lecteurs d’écran et à la correction.
const COUL={ev:'#8A5A00',ct:'#A85A00',mv:'#2F62B5',st:'#0B7A5B',va:'#B5480F',ca:'#1F6F96',ap:'#6E44B8',me:'#B8325A'};
const bloc=(c,t)=>`<div style="background:${COUL[c]};color:#fff;border-radius:6px;padding:5px 9px;margin:2px 0;font-size:.86rem;font-weight:700;line-height:1.4">${t}</div>`;
const boucle=(t,l)=>`<div style="border-left:12px solid ${COUL.ct};border-bottom:8px solid ${COUL.ct};border-radius:6px;margin:2px 0"><div style="background:${COUL.ct};color:#fff;padding:5px 9px;font-size:.86rem;font-weight:700;line-height:1.4">${t}</div><div style="padding-left:3px">${l.join('')}</div><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">(fin de la boucle)</span></div>`;
const script=l=>`<div style="max-width:320px;position:relative">${l.join(' ')}</div>`;
const val=t=>`<span style="background:#fff;color:#222;border-radius:9px;padding:0 7px">${t}</span>`;
// Texte de figure
const tx=(x,y,t,o='')=>`<text x="${x}" y="${y}" ${o}>${t}</text>`;
const svg=(h,label,corps)=>`<svg viewBox="0 0 360 ${h}" width="360" role="img" aria-label="${label}" font-family="sans-serif" font-size="13" fill="#222">${corps}</svg>`;
// Repère à l’échelle : o = {x:[min,max,pas,pixels par unité], y:[…], gx,gy : pas du quadrillage, ox,oy : position de l’origine, h, nx, ny : noms des axes}
const repere=(o,label,courbes)=>{
  const X=v=>+(o.ox+v*o.x[3]).toFixed(2), Y=v=>+(o.oy-v*o.y[3]).toFixed(2), n=v=>String(v).replace('.',',').replace('-','−');
  let g='';
  for(let v=o.x[0];v<=o.x[1]+1e-9;v+=o.gx) g+=`<line x1="${X(v)}" y1="${Y(o.y[0])}" x2="${X(v)}" y2="${Y(o.y[1])}" stroke="#cfd4e2"/>`;
  for(let v=o.y[0];v<=o.y[1]+1e-9;v+=o.gy) g+=`<line x1="${X(o.x[0])}" y1="${Y(v)}" x2="${X(o.x[1])}" y2="${Y(v)}" stroke="#cfd4e2"/>`;
  g+=`<line x1="${X(o.x[0])}" y1="${Y(0)}" x2="${X(o.x[1])+8}" y2="${Y(0)}" stroke="#222" stroke-width="1.6"/><line x1="${X(0)}" y1="${Y(o.y[0])}" x2="${X(0)}" y2="${Y(o.y[1])-8}" stroke="#222" stroke-width="1.6"/>`;
  for(let v=o.x[0];v<=o.x[1]+1e-9;v+=o.x[2]) if(v||o.x[0]===0) g+=tx(X(v),Y(0)+16,n(v),'text-anchor="middle" font-size="12"');
  for(let v=o.y[0];v<=o.y[1]+1e-9;v+=o.y[2]) if(v) g+=tx(X(0)-6,Y(v)+4,n(v),'text-anchor="end" font-size="12"');
  if(o.ny) g+=tx(6,13,o.ny,'font-size="12"'); if(o.nx) g+=tx(354,Y(0)+33,o.nx,'text-anchor="end" font-size="12"');
  return svg(o.h,label,g+courbes(X,Y));
};

BREVET.fiches.maths=`
<h4>L’épreuve en deux temps</h4>
<ul>
<li><strong>Automatismes</strong> : 20 minutes, 6 points, sans calculatrice. Compte environ 2 minutes par question. Si tu bloques, passe à la suivante et reviens à la fin.</li>
<li><strong>Problèmes</strong> : 1 h 40, 14 points, avec calculatrice. Les 4 ou 5 exercices sont indépendants. Prends 5 minutes pour tout lire, commence par celui que tu préfères, compte environ 7 minutes par point et garde 5 à 10 minutes pour relire.</li>
</ul>
<h4>Rédiger pour gagner les points</h4>
<ul>
<li>Il n’y a pas de QCM : un résultat seul ne rapporte pas tout. Pour un automatisme, une ligne de calcul suffit.</li>
<li>En géométrie, suis trois étapes : <strong>je sais que</strong> (données), <strong>d’après</strong> (nom du théorème), <strong>donc</strong> (égalité, calcul, conclusion avec l’unité).</li>
<li>Termine chaque problème par une phrase qui répond à la question posée.</li>
<li>2 points sont réservés à la rédaction et à la clarté.</li>
<li>Exercice à prise d’initiative : écris toutes tes pistes, même inachevées. Une démarche cohérente rapporte des points.</li>
</ul>
<h4>Les pièges classiques</h4>
<ul>
<li><strong>Calcul</strong> : même dénominateur pour additionner des fractions, mais pas pour multiplier. (−3)<sup>2</sup> = 9, alors que −3<sup>2</sup> = −9.</li>
<li><strong>Durées</strong> : 1 h 15 min = 1,25 h, et non 1,15 h.</li>
<li><strong>Pourcentages</strong> : baisser de 15 %, c’est multiplier par 0,85. Une hausse de 10 % puis une baisse de 10 % ne s’annulent pas.</li>
<li><strong>Calcul littéral</strong> : (x + 3)<sup>2</sup> = x<sup>2</sup> + 6x + 9, n’oublie pas 6x. Un exemple ne prouve rien, mais un contre-exemple suffit pour dire « faux ».</li>
<li><strong>Fonctions</strong> : l’image se lit sur l’axe vertical, l’antécédent sur l’axe horizontal. Il peut y avoir plusieurs antécédents.</li>
<li><strong>Thalès</strong> : pars toujours du sommet commun aux deux triangles. <strong>Trigonométrie</strong> : calculatrice en degrés.</li>
<li><strong>Volumes</strong> : ne confonds pas rayon et diamètre. 1 m<sup>3</sup> = 1 000 L.</li>
<li><strong>Médiane</strong> : range d’abord les valeurs dans l’ordre croissant.</li>
<li><strong>Scratch</strong> : suis les variables dans un tableau, ligne par ligne. Pour un triangle équilatéral, le lutin tourne de 120°.</li>
</ul>
<h4>Avant de rendre</h4>
<p>Vérifie les unités, l’arrondi demandé et l’ordre de grandeur. Une personne de 17 m ou une probabilité égale à 1,4 signale une erreur. N’arrondis qu’à la fin du calcul.</p>`;

// ───────────────────────────── SUJET 1 ─────────────────────────────
BREVET.sujets.push({id:'maths-1',epreuve:'maths',titre:'Sujet 1',theme:'tyrolienne, fusée à eau, lecture, piscine',parties:[
{titre:'Partie 1 : automatismes',duree:20,calculatrice:false,consigne:'Les questions sont indépendantes. Pour chacune, écrivez le résultat et une courte justification (une ligne de calcul suffit).',
exercices:[{titre:'Automatismes',questions:[
{id:'maths-1-a1',points:.5,lignes:2,q:'<strong>1)</strong> Calculer 3/4 + 5/6. Donner le résultat sous la forme d’une fraction irréductible.',
 corrige:'3/4 + 5/6 = 9/12 + 10/12 = <strong>19/12</strong>. Cette fraction est irréductible, car 19 est un nombre premier et ne divise pas 12.',
 bareme:'0,25 pt : mise au même dénominateur (12 ou un autre multiple commun). 0,25 pt : résultat 19/12. Une fraction égale mais non simplifiée, comme 38/24, ne donne que les 0,25 de la méthode.'},
{id:'maths-1-a2',points:.5,lignes:2,q:'<strong>2)</strong> Donner l’écriture scientifique de 0,000 47.',
 corrige:'0,000 47 = <strong>4,7 × 10<sup>−4</sup></strong> : on a déplacé la virgule de 4 rangs vers la droite.',
 bareme:'0,25 pt : nombre 4,7, compris entre 1 et 10. 0,25 pt : exposant −4.'},
{id:'maths-1-a3',points:.5,lignes:2,q:'<strong>3)</strong> Une veste coûte 80 €. Son prix baisse de 15 %. Quel est son nouveau prix ?',
 corrige:'15 % de 80 € = 12 € (10 % font 8 € et 5 % font 4 €). 80 − 12 = 68. Le nouveau prix est <strong>68 €</strong>. On peut aussi calculer 80 × 0,85.',
 bareme:'0,25 pt : calcul de la réduction (12 €) ou multiplication par 0,85. 0,25 pt : 68 €.'},
{id:'maths-1-a4',points:.75,lignes:3,q:'<strong>4)</strong> Développer et réduire (x + 5)(x − 2).',
 corrige:'(x + 5)(x − 2) = x<sup>2</sup> − 2x + 5x − 10 = <strong>x<sup>2</sup> + 3x − 10</strong>.',
 bareme:'0,5 pt : les quatre produits x², −2x, 5x et −10 (0,25 s’il y a une seule erreur). 0,25 pt : réduction correcte, x² + 3x − 10.'},
{id:'maths-1-a5',points:.75,lignes:3,q:'<strong>5)</strong> Résoudre l’équation 5x − 3 = 2x + 12.',
 corrige:'On soustrait 2x aux deux membres : 3x − 3 = 12. On ajoute 3 : 3x = 15. On divise par 3 : <strong>x = 5</strong>.<br>Vérification : 5 × 5 − 3 = 22 et 2 × 5 + 12 = 22.',
 bareme:'0,25 pt : regroupement des termes en x (3x). 0,25 pt : obtention de 3x = 15. 0,25 pt : solution 5. Solution trouvée par essais et vérifiée dans les deux membres : 0,5 au maximum.'},
{id:'maths-1-a6',points:.5,lignes:2,q:'<strong>6)</strong> On considère la fonction f définie par f(x) = −2x + 7. Calculer l’image de −3 par f.',
 corrige:'f(−3) = −2 × (−3) + 7 = 6 + 7 = <strong>13</strong>.',
 bareme:'0,25 pt : remplacement de x par −3. 0,25 pt : résultat 13.'},
{id:'maths-1-a7',points:.5,lignes:2,q:'<strong>7)</strong> Voici les notes sur 20 obtenues par un élève : 12 ; 7 ; 15 ; 9 ; 20. Déterminer la médiane de cette série.',
 corrige:'On range les notes dans l’ordre croissant : 7 ; 9 ; 12 ; 15 ; 20. Il y a 5 valeurs, la médiane est la 3<sup>e</sup> : <strong>12</strong>.',
 bareme:'0,25 pt : valeurs rangées dans l’ordre ou explication équivalente (deux notes en dessous, deux au-dessus). 0,25 pt : médiane 12.'},
{id:'maths-1-a8',points:.5,lignes:2,q:'<strong>8)</strong> Une cuve contient 2,5 m<sup>3</sup> d’eau. Convertir ce volume en litres.',
 corrige:'1 m<sup>3</sup> = 1 000 L, donc 2,5 m<sup>3</sup> = 2,5 × 1 000 L = <strong>2 500 L</strong>.',
 bareme:'0,25 pt : relation 1 m³ = 1 000 L. 0,25 pt : 2 500 L.'},
{id:'maths-1-a9',points:.75,lignes:3,q:'<strong>9)</strong> Décomposer 84 en produit de facteurs premiers.',
 corrige:'84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7. Donc <strong>84 = 2<sup>2</sup> × 3 × 7</strong>.',
 bareme:'0,25 pt : une première décomposition correcte de 84. 0,5 pt : décomposition complète, 2 × 2 × 3 × 7 ou 2² × 3 × 7 (0,25 si un facteur n’est pas premier).'},
{id:'maths-1-a10',points:.75,lignes:3,q:`<strong>10)</strong> Le triangle ABC est rectangle en A, avec AB = 6 cm et AC = 8 cm. Calculer BC.`+svg(160,'Triangle ABC rectangle en A. AB = 6 cm, AC = 8 cm. La longueur BC est inconnue.',
 `<path d="M90 135 L90 27 L234 135 Z" fill="#EEF4FF" stroke="#222" stroke-width="1.6"/><path d="M90 123 h12 v12" fill="none" stroke="#222"/>`+tx(74,148,'A')+tx(74,26,'B')+tx(240,148,'C')+tx(48,86,'6 cm')+tx(145,153,'8 cm')+tx(168,74,'?')),
 corrige:'Le triangle ABC est rectangle en A. D’après le théorème de Pythagore : BC<sup>2</sup> = AB<sup>2</sup> + AC<sup>2</sup> = 36 + 64 = 100. Donc BC = √100 = <strong>10 cm</strong>.',
 bareme:'0,25 pt : égalité de Pythagore (théorème cité ou égalité écrite). 0,25 pt : BC² = 100. 0,25 pt : BC = 10 cm.'}
]}]},
{titre:'Partie 2 : problèmes',duree:100,calculatrice:true,consigne:'Les cinq exercices sont indépendants. Toutes les réponses doivent être justifiées, sauf indication contraire. 2 points sur 14 tiennent compte de la rédaction et de la clarté.',
exercices:[
{titre:'Exercice 1. La tyrolienne',intro:`<p>Un parc de loisirs installe une tyrolienne. Le câble, supposé rectiligne, relie le point A, en haut d’une tour, au point C, situé au sol. Un poteau [MN] soutient le câble.</p>`+svg(185,'Triangle ABC rectangle en B. La tour [AB] est verticale et mesure 12 m. Le sol [BC] est horizontal et mesure 35 m. Le câble est le segment [AC]. M est un point de [BC] avec MC = 14 m. N est un point de [AC]. Le poteau [MN] est perpendiculaire à [BC].',
 `<path d="M40 140 L40 44 L320 140 Z" fill="#EEF4FF" stroke="#222" stroke-width="1.6"/><line x1="208" y1="140" x2="208" y2="101.6" stroke="#B5480F" stroke-width="3"/><path d="M40 130 h10 v10 M208 130 h10 v10" fill="none" stroke="#222"/>`+tx(24,40,'A')+tx(24,154,'B')+tx(324,154,'C')+tx(203,156,'M')+tx(207,94,'N')+tx(4,98,'12 m')+tx(246,156,'14 m')+
 `<path d="M40 168 H320 M40 164 v8 M320 164 v8" stroke="#555" fill="none"/>`+tx(165,183,'35 m'))+`<p>On donne : AB = 12 m ; BC = 35 m ; MC = 14 m. Le point M appartient à [BC] et le point N appartient à [AC]. La tour et le poteau sont perpendiculaires au sol.</p>`,
questions:[
{id:'maths-1-1a',points:1,lignes:5,q:'<strong>1)</strong> Calculer la longueur AC du câble.',
 corrige:'Le triangle ABC est rectangle en B. D’après le théorème de Pythagore :<br>AC<sup>2</sup> = AB<sup>2</sup> + BC<sup>2</sup> = 12<sup>2</sup> + 35<sup>2</sup> = 144 + 1 225 = 1 369.<br>AC = √1 369 = 37. Le câble mesure <strong>37 m</strong>.',
 bareme:'0,25 pt : triangle rectangle en B et théorème de Pythagore cités (rédaction). 0,25 pt : égalité correcte. 0,25 pt : AC² = 1 369. 0,25 pt : AC = 37 m.'},
{id:'maths-1-1b',points:.5,lignes:3,q:'<strong>2)</strong> Justifier que les droites (MN) et (AB) sont parallèles.',
 corrige:'Les droites (AB) et (MN) sont toutes les deux perpendiculaires à la droite (BC). Or, si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles. Donc <strong>(MN) et (AB) sont parallèles</strong>.',
 bareme:'0,25 pt : les deux droites sont perpendiculaires à (BC) ou au sol. 0,25 pt : propriété citée et conclusion.'},
{id:'maths-1-1c',points:1,lignes:5,q:'<strong>3)</strong> Calculer la hauteur MN du poteau.',
 corrige:'Les droites (BM) et (AN) sont sécantes en C et les droites (MN) et (AB) sont parallèles. D’après le théorème de Thalès :<br>CM/CB = CN/CA = MN/AB, donc 14/35 = MN/12.<br>MN = 14 × 12 ÷ 35 = 4,8. Le poteau mesure <strong>4,8 m</strong>.',
 bareme:'0,25 pt : conditions du théorème de Thalès et nom du théorème (rédaction). 0,25 pt : égalité de rapports correcte. 0,25 pt : calcul posé, 14 × 12 ÷ 35. 0,25 pt : 4,8 m. Accepter la tangente de l’angle C si elle aboutit à 4,8 m (4,8 environ).'},
{id:'maths-1-1d',points:1,lignes:5,q:'<strong>4)</strong> Pour la sécurité, le règlement du parc impose que l’angle ACB entre le câble et le sol soit inférieur à 20°. Cette tyrolienne respecte-t-elle le règlement ?',
 corrige:'Dans le triangle ABC rectangle en B : tan(ACB) = AB/BC = 12/35.<br>À la calculatrice, l’angle ACB mesure environ 18,9°.<br>18,9° &lt; 20°, donc <strong>la tyrolienne respecte le règlement</strong>.',
 bareme:'0,25 pt : choix d’un rapport correct dans le triangle rectangle (tangente 12/35, sinus 12/37 ou cosinus 35/37). 0,25 pt : calcul posé correctement. 0,25 pt : angle d’environ 18,9° (accepter 19°). 0,25 pt : comparaison à 20° et phrase de conclusion (rédaction).'}
]},
{titre:'Exercice 2. La fusée à eau',intro:`<p>Un club de sciences lance une fusée à eau. On note h(t) la hauteur de la fusée, en mètres, t secondes après le décollage. La courbe ci-dessous représente la fonction h jusqu’au retour au sol.</p>`+
 repere({x:[0,4.5,1,68],y:[0,25,5,8],gx:.5,gy:5,ox:36,oy:225,h:262,nx:'Temps (en s)',ny:'Hauteur (en m)'},'Courbe de la fonction h, hauteur en mètres en fonction du temps en secondes. La courbe part du point (0 ; 0), passe par (1 ; 15), atteint son maximum au point (2 ; 20), redescend par (3 ; 15) et revient au point (4 ; 0).',
 (X,Y)=>`<path d="M${X(0)} ${Y(0)} Q${X(2)} ${Y(40)} ${X(4)} ${Y(0)}" fill="none" stroke="#2F62B5" stroke-width="2.6"/>`),
questions:[
{id:'maths-1-2a',points:.5,lignes:2,q:'<strong>1)</strong> Lire graphiquement la hauteur maximale atteinte par la fusée. À quel instant est-elle atteinte ?',
 corrige:'Le point le plus haut de la courbe a pour coordonnées (2 ; 20). La hauteur maximale est <strong>20 m</strong>, atteinte <strong>2 secondes</strong> après le décollage.',
 bareme:'0,25 pt : 20 m. 0,25 pt : 2 s. Aucune justification n’est exigée pour une lecture graphique.'},
{id:'maths-1-2b',points:.75,lignes:3,q:'<strong>2)</strong> Lire graphiquement les antécédents de 15 par la fonction h. Que signifie ce résultat pour la fusée ?',
 corrige:'La droite horizontale passant par 15 sur l’axe des ordonnées coupe la courbe en deux points d’abscisses <strong>1 et 3</strong>. La fusée se trouve à 15 m de hauteur 1 seconde après le décollage (en montant), puis 3 secondes après le décollage (en descendant).',
 bareme:'0,25 pt : antécédent 1. 0,25 pt : antécédent 3. 0,25 pt : interprétation (la fusée est à 15 m de hauteur à ces deux instants).'},
{id:'maths-1-2c',points:.5,lignes:3,q:'<strong>3)</strong> La fonction h est définie par h(t) = 20t − 5t<sup>2</sup>. Calculer la hauteur de la fusée 2,5 secondes après le décollage.',
 corrige:'h(2,5) = 20 × 2,5 − 5 × 2,5<sup>2</sup> = 50 − 5 × 6,25 = 50 − 31,25 = 18,75. La fusée est à <strong>18,75 m</strong> de hauteur.',
 bareme:'0,25 pt : remplacement de t par 2,5. 0,25 pt : 18,75 m.'},
{id:'maths-1-2d',points:1.25,lignes:6,q:'<strong>4)</strong> a) Montrer que h(t) = 5t(4 − t).<br>b) Résoudre l’équation 5t(4 − t) = 0. Quelle information obtient-on sur le vol de la fusée ?',
 corrige:'a) On développe : 5t(4 − t) = 5t × 4 − 5t × t = 20t − 5t<sup>2</sup> = h(t). On peut aussi factoriser 20t − 5t<sup>2</sup> par 5t.<br>b) Un produit est nul si et seulement si l’un au moins de ses facteurs est nul : 5t = 0 ou 4 − t = 0, donc <strong>t = 0 ou t = 4</strong>.<br>La hauteur est nulle au décollage (t = 0) et au retour au sol : la fusée retombe au sol <strong>4 secondes</strong> après le décollage.',
 bareme:'0,5 pt : a) développement ou factorisation correct (0,25 si une étape manque ou contient une erreur de signe ; vérifier l’égalité sur un exemple ne suffit pas). 0,25 pt : b) propriété du produit nul. 0,25 pt : b) solutions 0 et 4. 0,25 pt : interprétation, retour au sol après 4 s, avec une phrase claire (rédaction).'}
]},
{titre:'Exercice 3. Les livres du CDI',documents:[{titre:'Nombre de livres empruntés en un mois par les 25 élèves d’une classe de 3e',html:'<table><tr><th>Nombre de livres</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>Nombre d’élèves</th><td>3</td><td>5</td><td>6</td><td>4</td><td>5</td><td>2</td></tr></table>',source:'Données fictives pour l’exercice.'}],
questions:[
{id:'maths-1-3a',points:.75,lignes:4,q:'<strong>1)</strong> Calculer le nombre moyen de livres empruntés par élève.',
 corrige:'(0 × 3 + 1 × 5 + 2 × 6 + 3 × 4 + 4 × 5 + 5 × 2) ÷ 25 = (0 + 5 + 12 + 12 + 20 + 10) ÷ 25 = 59 ÷ 25 = 2,36.<br>Chaque élève a emprunté <strong>2,36 livres en moyenne</strong>.',
 bareme:'0,25 pt : somme pondérée posée. 0,25 pt : total de 59 livres. 0,25 pt : division par 25 et résultat 2,36.'},
{id:'maths-1-3b',points:.75,lignes:4,q:'<strong>2)</strong> Déterminer la médiane de cette série et interpréter le résultat.',
 corrige:'L’effectif total est 25, un nombre impair : la médiane est la 13<sup>e</sup> valeur de la série rangée dans l’ordre croissant. Effectifs cumulés : 3 élèves pour 0 livre, 8 jusqu’à 1 livre, 14 jusqu’à 2 livres. La 13<sup>e</sup> valeur est <strong>2</strong>.<br>Au moins la moitié des élèves ont emprunté 2 livres ou moins, et au moins la moitié ont emprunté 2 livres ou plus.',
 bareme:'0,25 pt : recherche de la 13e valeur. 0,25 pt : médiane 2. 0,25 pt : interprétation rédigée en une phrase (rédaction).'},
{id:'maths-1-3c',points:.5,lignes:3,q:'<strong>3)</strong> On choisit au hasard un élève de cette classe. Quelle est la probabilité qu’il ait emprunté au moins 3 livres ?',
 corrige:'4 + 5 + 2 = 11 élèves ont emprunté 3 livres ou plus. Tous les élèves ont la même chance d’être choisis, donc la probabilité est <strong>11/25</strong>, soit 0,44 ou 44 %.',
 bareme:'0,25 pt : 11 élèves. 0,25 pt : probabilité 11/25 (ou 0,44 ou 44 %).'},
{id:'maths-1-3d',points:.75,lignes:5,q:'<strong>4)</strong> L’élève choisi gagne un lot. Il tire au hasard un marque-page parmi trois (un rouge, un vert, un bleu), puis un carnet parmi deux (un à lignes, un à carreaux). Quelle est la probabilité qu’il obtienne le marque-page rouge et le carnet à carreaux ?',
 corrige:'On fait la liste des issues (ou un arbre) : rouge et lignes ; rouge et carreaux ; vert et lignes ; vert et carreaux ; bleu et lignes ; bleu et carreaux. Il y a 3 × 2 = 6 issues équiprobables et une seule est favorable. La probabilité est <strong>1/6</strong>.',
 bareme:'0,5 pt : les 6 issues trouvées, par une liste, un arbre, un tableau ou le calcul 3 × 2 (0,25 si la liste est incomplète). 0,25 pt : probabilité 1/6. Accepter le calcul 1/3 × 1/2.'}
]},
{titre:'Exercice 4. Un programme de calcul',intro:'<p>Une élève a écrit le script suivant avec Scratch.</p>'+script([bloc('ev','quand le drapeau vert est cliqué'),bloc('ca',`demander ${val('Choisis un nombre')} et attendre`),bloc('va',`mettre ${val('x')} à ${val('réponse')}`),bloc('va',`mettre ${val('A')} à ${val('x + 4')}`),bloc('va',`mettre ${val('B')} à ${val('x − 4')}`),bloc('va',`mettre ${val('Résultat')} à ${val('A × B')}`),bloc('va',`ajouter ${val('16')} à ${val('Résultat')}`),bloc('ap',`dire ${val('Résultat')}`)]),
questions:[
{id:'maths-1-4a',points:.5,lignes:3,q:'<strong>1)</strong> Vérifier que le lutin dit 25 lorsque l’on choisit le nombre 5.',
 corrige:'x = 5 ; A = 5 + 4 = 9 ; B = 5 − 4 = 1 ; Résultat = 9 × 1 = 9, puis 9 + 16 = <strong>25</strong>.',
 bareme:'0,25 pt : A = 9 et B = 1. 0,25 pt : 9 × 1 + 16 = 25.'},
{id:'maths-1-4b',points:.5,lignes:3,q:'<strong>2)</strong> Que dit le lutin lorsque l’on choisit le nombre −3 ?',
 corrige:'A = −3 + 4 = 1 ; B = −3 − 4 = −7 ; Résultat = 1 × (−7) = −7, puis −7 + 16 = 9. Le lutin dit <strong>9</strong>.',
 bareme:'0,25 pt : A = 1 et B = −7. 0,25 pt : le lutin dit 9.'},
{id:'maths-1-4c',points:1,lignes:5,q:'<strong>3)</strong> Cette élève affirme : « Le lutin dit toujours le carré du nombre choisi. » A-t-elle raison ? Le démontrer.',
 corrige:'On note x le nombre choisi. Le résultat est (x + 4)(x − 4) + 16.<br>On développe : (x + 4)(x − 4) = x<sup>2</sup> − 4x + 4x − 16 = x<sup>2</sup> − 16.<br>Donc le résultat est x<sup>2</sup> − 16 + 16 = x<sup>2</sup>. <strong>L’élève a raison</strong> : le résultat est toujours le carré du nombre choisi.',
 bareme:'0,25 pt : expression (x + 4)(x − 4) + 16. 0,25 pt : développement x² − 16. 0,25 pt : simplification en x². 0,25 pt : conclusion claire valable pour tout nombre (rédaction). Des exemples seuls ne prouvent pas l’affirmation : 0 pour la question.'},
{id:'maths-1-4d',points:.75,lignes:4,q:'<strong>4)</strong> Quels nombres peut-on choisir pour que le lutin dise 49 ?',
 corrige:'On cherche x tel que x<sup>2</sup> = 49. Il y a deux solutions : √49 = 7 et −√49 = −7. On peut choisir <strong>7 ou −7</strong>.',
 bareme:'0,25 pt : équation x² = 49 (ou essais organisés). 0,25 pt : solution 7. 0,25 pt : solution −7.'}
]},
{titre:'Exercice 5. Remplir la piscine',intro:'<p>Une famille a installé dans son jardin une piscine qui a la forme d’un cylindre. Elle veut la remplir à partir de samedi matin, avec un tuyau d’arrosage.</p>',
documents:[{titre:'Document 1 : la piscine',html:'<ul style="padding-left:18px"><li>Diamètre intérieur : 3,60 m</li><li>Hauteur d’eau prévue : 1,10 m</li><li>Volume d’un cylindre : π × rayon<sup>2</sup> × hauteur</li></ul>'},
{titre:'Document 2 : le remplissage',html:'<ul style="padding-left:18px"><li>Début du remplissage : samedi à 8 h</li><li>Débit du tuyau : 15 litres par minute</li><li>Prix de l’eau : 4,20 € par mètre cube</li><li>Rappel : 1 m<sup>3</sup> = 1 000 L</li></ul>',source:'Données fictives pour l’exercice.'}],
questions:[
{id:'maths-1-5a',points:2,lignes:10,q:'La famille pense que la piscine sera remplie samedi avant 21 h et que l’eau coûtera moins de 45 €. A-t-elle raison sur ces deux points ?<br><em>Toute trace de recherche, même incomplète, sera prise en compte dans la notation.</em>',
 corrige:'<strong>Volume d’eau.</strong> Le rayon est 3,60 ÷ 2 = 1,80 m. V = π × 1,80<sup>2</sup> × 1,10 ≈ 11,2 m<sup>3</sup>, soit environ 11 197 L.<br><strong>Durée.</strong> 11 197 ÷ 15 ≈ 746 minutes. Or 746 = 12 × 60 + 26, donc le remplissage dure environ 12 h 26 min. Il se termine vers 20 h 26, donc avant 21 h.<br><strong>Prix.</strong> 11,197 × 4,20 ≈ 47,03 €. C’est plus que 45 €.<br><strong>Conclusion.</strong> La famille a raison pour l’heure, mais elle a tort pour le prix : l’eau coûtera environ 47 €.',
 bareme:'0,25 pt : rayon 1,80 m. 0,25 pt : volume d’environ 11,2 m³. 0,25 pt : conversion en litres (environ 11 200 L). 0,25 pt : durée d’environ 746 min, soit 12 h 26 min. 0,25 pt : heure de fin vers 20 h 26 (20 h 25 à 20 h 30 selon l’arrondi) et comparaison à 21 h. 0,25 pt : prix d’environ 47 € et comparaison à 45 €. 0,5 pt : démarche organisée et conclusion rédigée sur les deux points (rédaction). Une erreur de départ (diamètre pris pour rayon) n’est pénalisée qu’une fois si la suite est cohérente.'}
]}
]}]});

// ───────────────────────────── SUJET 2 ─────────────────────────────
const des=(()=>{let h='<table><tr><th>Dé 1 \\ Dé 2</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>';for(let i=1;i<5;i++){h+=`<tr><th>${i}</th>`;for(let j=1;j<5;j++)h+=`<td>${i+j}</td>`;h+='</tr>';}return h+'</table>';})();
BREVET.sujets.push({id:'maths-2',epreuve:'maths',titre:'Sujet 2',theme:'frise Scratch, escalade, jeu de dés, abri de jardin',parties:[
{titre:'Partie 1 : automatismes',duree:20,calculatrice:false,consigne:'Les questions sont indépendantes. Pour chacune, écrivez le résultat et une courte justification (une ligne de calcul suffit).',
exercices:[{titre:'Automatismes',questions:[
{id:'maths-2-a1',points:.5,lignes:2,q:'<strong>1)</strong> Calculer (2/3) ÷ (4/9). Donner le résultat sous la forme d’une fraction irréductible.',
 corrige:'Diviser par 4/9, c’est multiplier par 9/4 : (2/3) × (9/4) = 18/12 = <strong>3/2</strong>.',
 bareme:'0,25 pt : multiplication par l’inverse 9/4. 0,25 pt : résultat 3/2 (accepter 1,5 si le calcul est montré).'},
{id:'maths-2-a2',points:.75,lignes:3,q:'<strong>2)</strong> Calculer 5 × 10<sup>3</sup> × 3 × 10<sup>−5</sup>. Donner l’écriture scientifique du résultat.',
 corrige:'5 × 3 × 10<sup>3</sup> × 10<sup>−5</sup> = 15 × 10<sup>−2</sup> = <strong>1,5 × 10<sup>−1</sup></strong>.',
 bareme:'0,25 pt : 5 × 3 = 15. 0,25 pt : 10³ × 10⁻⁵ = 10⁻². 0,25 pt : écriture scientifique 1,5 × 10⁻¹. Le résultat 0,15 seul, avec un calcul juste : 0,5.'},
{id:'maths-2-a3',points:.75,lignes:3,q:'<strong>3)</strong> Un cycliste roule à la vitesse constante de 24 km/h. Quelle distance parcourt-il en 1 h 15 min ?',
 corrige:'En 1 h, il parcourt 24 km. En 15 min, soit un quart d’heure, il parcourt 24 ÷ 4 = 6 km. En tout : 24 + 6 = <strong>30 km</strong>. On peut aussi calculer 24 × 1,25 = 30.',
 bareme:'0,25 pt : 15 min = 1/4 h (ou 1 h 15 min = 1,25 h). 0,25 pt : calcul posé (24 + 6 ou 24 × 1,25). 0,25 pt : 30 km.'},
{id:'maths-2-a4',points:.5,lignes:2,q:'<strong>4)</strong> Factoriser x<sup>2</sup> − 49.',
 corrige:'x<sup>2</sup> − 49 = x<sup>2</sup> − 7<sup>2</sup> = <strong>(x − 7)(x + 7)</strong>, d’après l’identité a<sup>2</sup> − b<sup>2</sup> = (a − b)(a + b).',
 bareme:'0,25 pt : 49 = 7² ou identité a² − b² reconnue. 0,25 pt : (x − 7)(x + 7).'},
{id:'maths-2-a5',points:.75,lignes:3,q:'<strong>5)</strong> Résoudre l’équation (x + 3)(2x − 8) = 0.',
 corrige:'Un produit est nul si et seulement si l’un au moins de ses facteurs est nul : x + 3 = 0 ou 2x − 8 = 0. Donc <strong>x = −3 ou x = 4</strong>.',
 bareme:'0,25 pt : propriété du produit nul utilisée. 0,25 pt : solution −3. 0,25 pt : solution 4.'},
{id:'maths-2-a6',points:.75,lignes:3,q:'<strong>6)</strong> La droite ci-dessous représente une fonction affine f. Lire f(0), puis déterminer l’expression de f(x).'+
 repere({x:[-3,4,1,36],y:[-4,4,1,28],gx:1,gy:1,ox:150,oy:130,h:250},'Droite représentant la fonction f dans un repère gradué de 1 en 1. La droite passe par les points (−1 ; −3), (0 ; −1), (1 ; 1) et (2 ; 3).',
 (X,Y)=>`<line x1="${X(-1.5)}" y1="${Y(-4)}" x2="${X(2.5)}" y2="${Y(4)}" stroke="#2F62B5" stroke-width="2.6"/>`),
 corrige:'La droite coupe l’axe des ordonnées au point (0 ; −1), donc <strong>f(0) = −1</strong>. Quand x augmente de 1, f(x) augmente de 2 (la droite passe par (0 ; −1) et (1 ; 1)). Le coefficient directeur est 2, donc <strong>f(x) = 2x − 1</strong>.',
 bareme:'0,25 pt : f(0) = −1. 0,25 pt : coefficient directeur 2, avec une justification. 0,25 pt : f(x) = 2x − 1.'},
{id:'maths-2-a7',points:.5,lignes:2,q:'<strong>7)</strong> Une urne contient 4 boules rouges, 6 boules bleues et 2 boules vertes, indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité que la boule ne soit pas verte ?',
 corrige:'Il y a 4 + 6 + 2 = 12 boules, dont 4 + 6 = 10 qui ne sont pas vertes. La probabilité est 10/12 = <strong>5/6</strong>.',
 bareme:'0,25 pt : 12 boules en tout. 0,25 pt : 10/12, 5/6 ou 1 − 2/12.'},
{id:'maths-2-a8',points:.75,lignes:3,q:'<strong>8)</strong> Un vase a un volume de 6 L. On fabrique un agrandissement de ce vase : toutes les longueurs sont multipliées par 3. Quel est le volume du grand vase ?',
 corrige:'Dans un agrandissement de rapport 3, les volumes sont multipliés par 3<sup>3</sup> = 27. 6 × 27 = 162. Le grand vase a un volume de <strong>162 L</strong>.',
 bareme:'0,25 pt : les volumes sont multipliés par 3³. 0,25 pt : 3³ = 27. 0,25 pt : 162 L.'},
{id:'maths-2-a9',points:.75,lignes:3,q:'<strong>9)</strong> Le prix d’un abonnement passe de 40 € à 50 €. Quel est le pourcentage d’augmentation ?',
 corrige:'L’augmentation est 50 − 40 = 10 €. On la compare au prix de départ : 10/40 = 1/4 = 0,25. Le prix a augmenté de <strong>25 %</strong>.',
 bareme:'0,25 pt : augmentation de 10 €. 0,25 pt : division par le prix de départ, 40 (ou 50 ÷ 40 = 1,25). 0,25 pt : 25 %.'}
]}]},
{titre:'Partie 2 : problèmes',duree:100,calculatrice:true,consigne:'Les cinq exercices sont indépendants. Toutes les réponses doivent être justifiées, sauf indication contraire. 2 points sur 14 tiennent compte de la rédaction et de la clarté.',
exercices:[
{titre:'Exercice 1. Une frise avec Scratch',intro:'<p>Un élève veut dessiner une frise avec Scratch. Il a défini un bloc « Motif », qu’il utilise dans le script principal. Les longueurs sont en pas.</p><p><strong>Bloc « Motif »</strong></p>'+script([bloc('me','définir Motif'),bloc('st','stylo en position d’écriture'),boucle(`répéter ${val('3')} fois`,[bloc('mv',`avancer de ${val('60')} pas`),bloc('mv',`tourner vers la gauche de ${val('120')} degrés`)]),bloc('st','relever le stylo')])+
 '<p><strong>Script principal</strong></p>'+script([bloc('ev','quand le drapeau vert est cliqué'),bloc('st','effacer tout'),bloc('st','relever le stylo'),bloc('mv',`aller à x : ${val('−200')} y : ${val('0')}`),bloc('mv',`s’orienter à ${val('90')}`),boucle(`répéter ${val('4')} fois`,[bloc('me','Motif'),bloc('mv',`avancer de ${val('90')} pas`)])])+'<p>Rappel : « s’orienter à 90 » signifie que le lutin est tourné vers la droite.</p>',
questions:[
{id:'maths-2-1a',points:.75,lignes:4,q:'<strong>1)</strong> Quelle figure le bloc « Motif » dessine-t-il ? Préciser sa nature et ses dimensions.',
 corrige:'Le lutin trace 3 côtés de 60 pas et tourne à chaque fois de 360° ÷ 3 = 120°. La figure a donc trois côtés de même longueur et elle est fermée : c’est un <strong>triangle équilatéral de côté 60 pas</strong>.',
 bareme:'0,25 pt : triangle équilatéral. 0,25 pt : côté de 60 pas. 0,25 pt : justification rédigée avec les 3 répétitions et l’avancée de 60 (rédaction).'},
{id:'maths-2-1b',points:.5,lignes:3,q:'<strong>2)</strong> Quelle est l’abscisse du lutin au moment où il commence à dessiner le quatrième motif ?',
 corrige:'Le lutin part de l’abscisse −200 et revient à son point de départ après chaque motif. Avant le quatrième motif, il a avancé 3 fois de 90 pas : −200 + 3 × 90 = −200 + 270 = <strong>70</strong>.',
 bareme:'0,25 pt : trois déplacements de 90 pas. 0,25 pt : abscisse 70.'},
{id:'maths-2-1c',points:.75,lignes:4,q:'<strong>3)</strong> L’élève veut que le motif soit un hexagone régulier (6 côtés) ayant le même périmètre que le motif de départ. Par quels nombres doit-il remplacer 3, 60 et 120 dans le bloc « Motif » ?',
 corrige:'Le périmètre du triangle est 3 × 60 = 180 pas. Un hexagone a 6 côtés, donc chaque côté mesure 180 ÷ 6 = 30 pas. Le lutin doit tourner de 360° ÷ 6 = 60° à chaque sommet.<br>Il faut donc écrire : <strong>répéter 6 fois ; avancer de 30 pas ; tourner de 60 degrés</strong>.',
 bareme:'0,25 pt : 6 répétitions. 0,25 pt : côté de 30 pas, avec le calcul du périmètre. 0,25 pt : angle de 60°, avec ou sans le calcul 360 ÷ 6.'},
{id:'maths-2-1d',points:.5,lignes:3,q:'<strong>4)</strong> Par quelle transformation passe-t-on du premier motif de la frise au deuxième ? La décrire précisément.',
 corrige:'On passe du premier motif au deuxième par une <strong>translation</strong> : chaque point se déplace horizontalement, vers la droite, de <strong>90 pas</strong>.',
 bareme:'0,25 pt : translation. 0,25 pt : 90 pas vers la droite (direction, sens et longueur).'}
]},
{titre:'Exercice 2. La salle d’escalade',intro:`<p>Une salle d’escalade propose deux tarifs pour une année.</p><ul style="padding-left:18px"><li><strong>Tarif A</strong> : 9 € par séance.</li><li><strong>Tarif B</strong> : un abonnement de 36 €, puis 5 € par séance.</li></ul><p>Les droites (d<sub>1</sub>) et (d<sub>2</sub>) représentent le prix payé avec ces deux tarifs en fonction du nombre de séances.</p>`+
 repere({x:[0,14,2,21],y:[0,140,20,1.6],gx:1,gy:20,ox:38,oy:250,h:290,nx:'Nombre de séances',ny:'Prix (en €)'},'Graphique du prix en euros en fonction du nombre de séances, de 0 à 14 séances. La droite (d1) passe par l’origine (0 ; 0) et par le point (10 ; 90). La droite (d2) passe par les points (0 ; 36) et (4 ; 56). Les deux droites se coupent en un point d’abscisse 9. Après ce point, (d1) est au-dessus de (d2).',
 (X,Y)=>`<line x1="${X(0)}" y1="${Y(0)}" x2="${X(14)}" y2="${Y(126)}" stroke="#2F62B5" stroke-width="2.6"/><line x1="${X(0)}" y1="${Y(36)}" x2="${X(14)}" y2="${Y(106)}" stroke="#B5480F" stroke-width="2.6" stroke-dasharray="7 4"/>`+tx(X(12)-26,Y(108)-8,'(d<tspan dy="3" font-size="11">1</tspan><tspan dy="-3">)</tspan>','fill="#2F62B5" font-weight="700"')+tx(X(12)+4,Y(96)+22,'(d<tspan dy="3" font-size="11">2</tspan><tspan dy="-3">)</tspan>','fill="#B5480F" font-weight="700"')),
questions:[
{id:'maths-2-2a',points:.5,lignes:3,q:'<strong>1)</strong> Calculer le prix payé pour 6 séances avec chacun des deux tarifs.',
 corrige:'Tarif A : 6 × 9 = <strong>54 €</strong>. Tarif B : 36 + 6 × 5 = 36 + 30 = <strong>66 €</strong>.',
 bareme:'0,25 pt : 54 € avec le tarif A. 0,25 pt : 66 € avec le tarif B.'},
{id:'maths-2-2b',points:.75,lignes:4,q:'<strong>2)</strong> On note x le nombre de séances. Exprimer en fonction de x le prix A(x) payé avec le tarif A et le prix B(x) payé avec le tarif B. Lequel de ces deux prix est proportionnel au nombre de séances ?',
 corrige:'<strong>A(x) = 9x</strong> et <strong>B(x) = 5x + 36</strong>. La fonction A est linéaire, donc le prix du <strong>tarif A</strong> est proportionnel au nombre de séances. Ce n’est pas le cas du tarif B, à cause de l’abonnement de 36 €.',
 bareme:'0,25 pt : A(x) = 9x. 0,25 pt : B(x) = 5x + 36. 0,25 pt : tarif A, avec une justification (fonction linéaire, droite passant par l’origine ou absence d’abonnement).'},
{id:'maths-2-2c',points:.5,lignes:3,q:'<strong>3)</strong> Quelle droite représente le tarif B ? Lire graphiquement le nombre de séances pour lequel les deux tarifs donnent le même prix.',
 corrige:'Pour 0 séance, le tarif B coûte déjà 36 € : il est représenté par la droite <strong>(d<sub>2</sub>)</strong>, qui ne passe pas par l’origine. Les deux droites se coupent au point d’abscisse 9 : les prix sont égaux pour <strong>9 séances</strong>.',
 bareme:'0,25 pt : droite (d2). 0,25 pt : 9 séances.'},
{id:'maths-2-2d',points:.75,lignes:4,q:'<strong>4)</strong> Retrouver ce nombre de séances en résolvant une équation.',
 corrige:'On résout 9x = 5x + 36. On soustrait 5x : 4x = 36. On divise par 4 : x = 9.<br>Les deux tarifs donnent le même prix pour <strong>9 séances</strong> (9 × 9 = 81 € et 5 × 9 + 36 = 81 €).',
 bareme:'0,25 pt : équation 9x = 5x + 36. 0,25 pt : résolution, x = 9. 0,25 pt : étapes claires et phrase de conclusion (rédaction).'},
{id:'maths-2-2e',points:.75,lignes:4,q:'<strong>5)</strong> La salle crée un tarif C : 120 € pour un nombre illimité de séances. À partir de combien de séances le tarif C est-il le plus avantageux des trois ?',
 corrige:'Au-delà de 9 séances, le tarif B est moins cher que le tarif A : on compare donc C et B. On cherche x tel que 5x + 36 &gt; 120, soit 5x &gt; 84, donc x &gt; 16,8.<br>Le nombre de séances est entier : le tarif C est le plus avantageux <strong>à partir de 17 séances</strong>.<br>Vérification : pour 16 séances, B coûte 116 € ; pour 17 séances, B coûte 121 € et A coûte 153 €.',
 bareme:'0,25 pt : comparaison de C avec B, le moins cher des deux autres tarifs (inéquation ou essais). 0,25 pt : résultat 16,8 ou essais pour 16 et 17 séances. 0,25 pt : conclusion rédigée, 17 séances (rédaction).'}
]},
{titre:'Exercice 3. Un jeu à la fête du collège',intro:'<p>Pour la fête du collège, des élèves proposent un jeu. Le joueur lance deux dés équilibrés à 4 faces, numérotées de 1 à 4, puis il calcule la somme des deux nombres obtenus. Il gagne un lot si la somme est supérieure ou égale à 7.</p>',
questions:[
{id:'maths-2-3a',points:.75,lignes:6,q:'<strong>1)</strong> À l’aide d’un tableau à double entrée, donner toutes les sommes possibles. Combien y a-t-il d’issues équiprobables ?<br><em>Si vous répondez au clavier, vous pouvez écrire le tableau ligne par ligne.</em>',
 corrige:des+'Chaque dé a 4 résultats possibles : il y a 4 × 4 = <strong>16 issues équiprobables</strong>. Les sommes possibles vont de 2 à 8.',
 bareme:'0,5 pt : tableau ou liste complète des sommes (0,25 s’il y a une ou deux erreurs). 0,25 pt : 16 issues.'},
{id:'maths-2-3b',points:.5,lignes:3,q:'<strong>2)</strong> Montrer que la probabilité de gagner un lot est égale à 3/16.',
 corrige:'Les issues qui donnent une somme supérieure ou égale à 7 sont (3 ; 4), (4 ; 3) et (4 ; 4). Il y a 3 issues favorables sur 16, donc la probabilité est <strong>3/16</strong>.',
 bareme:'0,25 pt : les 3 issues favorables sont identifiées. 0,25 pt : quotient par 16.'},
{id:'maths-2-3c',points:.5,lignes:3,q:'<strong>3)</strong> Une élève a simulé 2 000 parties avec un tableur. Elle a obtenu 372 parties gagnantes. Calculer la fréquence des parties gagnantes, en pourcentage. Ce résultat est-il cohérent avec la question 2 ?',
 corrige:'372 ÷ 2 000 = 0,186 = <strong>18,6 %</strong>. La probabilité est 3/16 = 0,1875 = 18,75 %. Les deux valeurs sont proches : c’est <strong>cohérent</strong>, car la fréquence se rapproche de la probabilité quand on répète l’expérience un grand nombre de fois.',
 bareme:'0,25 pt : 18,6 %. 0,25 pt : comparaison avec 18,75 % et conclusion.'},
{id:'maths-2-3d',points:.75,lignes:5,q:'<strong>4)</strong> La partie coûte 1 € et chaque lot revient à 4 € aux organisateurs. Ils prévoient 160 parties. Quel bénéfice peuvent-ils espérer ?',
 corrige:'Recette : 160 × 1 = 160 €.<br>Nombre de lots attendu : 160 × 3/16 = 30. Coût des lots : 30 × 4 = 120 €.<br>160 − 120 = 40. Les organisateurs peuvent espérer un bénéfice d’<strong>environ 40 €</strong>.',
 bareme:'0,25 pt : environ 30 lots gagnés. 0,25 pt : recette de 160 € et coût de 120 €. 0,25 pt : bénéfice d’environ 40 €, dans une phrase (rédaction).'}
]},
{titre:'Exercice 4. Vrai ou faux ?',intro:'<p>Pour chacune des affirmations suivantes, dire si elle est vraie ou fausse. Justifier la réponse. Une réponse sans justification ne rapporte aucun point.</p>',
questions:[
{id:'maths-2-4a',points:.75,lignes:4,q:'<strong>Affirmation 1.</strong> Pour tout nombre x, (2x + 3)<sup>2</sup> − 9 = 4x(x + 3).',
 corrige:'On développe chaque membre.<br>(2x + 3)<sup>2</sup> − 9 = 4x<sup>2</sup> + 12x + 9 − 9 = 4x<sup>2</sup> + 12x.<br>4x(x + 3) = 4x<sup>2</sup> + 12x.<br>Les deux expressions sont égales pour tout nombre x : l’affirmation 1 est <strong>vraie</strong>.',
 bareme:'0,25 pt : développement de (2x + 3)², soit 4x² + 12x + 9. 0,25 pt : développement de 4x(x + 3), ou factorisation de 4x² + 12x. 0,25 pt : conclusion « vraie ». Un test sur une valeur ne prouve rien : 0.'},
{id:'maths-2-4b',points:.5,lignes:3,q:'<strong>Affirmation 2.</strong> L’équation 4x(x + 3) = 0 a une seule solution.',
 corrige:'Un produit est nul si et seulement si l’un au moins de ses facteurs est nul : 4x = 0 ou x + 3 = 0, donc x = 0 ou x = −3. L’équation a deux solutions : l’affirmation 2 est <strong>fausse</strong>.',
 bareme:'0,25 pt : solutions 0 et −3. 0,25 pt : conclusion « fausse » justifiée.'},
{id:'maths-2-4c',points:.75,lignes:5,q:'<strong>Affirmation 3.</strong> La différence entre les carrés de deux nombres entiers consécutifs est toujours un nombre impair.<br>Exemple : 5<sup>2</sup> − 4<sup>2</sup> = 25 − 16 = 9.',
 corrige:'On note n et n + 1 deux entiers consécutifs.<br>(n + 1)<sup>2</sup> − n<sup>2</sup> = n<sup>2</sup> + 2n + 1 − n<sup>2</sup> = 2n + 1.<br>2n est un nombre pair, donc 2n + 1 est impair. L’affirmation 3 est <strong>vraie</strong>.',
 bareme:'0,25 pt : mise en expression, (n + 1)² − n². 0,25 pt : résultat 2n + 1. 0,25 pt : conclusion rédigée, 2n + 1 est impair (rédaction). Accepter un raisonnement complet sur la parité : l’un des carrés est pair et l’autre impair. Des exemples seuls : 0.'}
]},
{titre:'Exercice 5. Le toit de l’abri de jardin',intro:`<p>Un particulier construit un abri de jardin. La figure représente la façade de l’abri : le rectangle ABCD est surmonté du triangle CDE, isocèle en E. Le point H est le milieu de [CD] et (EH) est perpendiculaire à (CD).</p>`+
 svg(240,'Façade de l’abri. ABCD est un rectangle, [AB] en bas et [DC] en haut, avec DC = 4,80 m. Au-dessus, le triangle CDE est isocèle en E. H est le milieu de [CD], EH = 1 m et l’angle droit est en H. Le point F est sur [ED] et le point G est sur [EC]. Le segment [FG] est parallèle à [DC].',
 `<path d="M60 210 V90 H300 V210 Z" fill="#F7F2EA" stroke="#222" stroke-width="1.6"/><path d="M60 90 L180 40 L300 90 Z" fill="#EEF4FF" stroke="#222" stroke-width="1.6"/><line x1="180" y1="40" x2="180" y2="90" stroke="#222" stroke-dasharray="4 3"/><path d="M180 80 h10 v10" fill="none" stroke="#222"/><line x1="150" y1="52.5" x2="210" y2="52.5" stroke="#B5480F" stroke-width="3"/>`+
 tx(46,225,'A')+tx(304,225,'B')+tx(304,88,'C')+tx(46,88,'D')+tx(176,32,'E')+tx(136,50,'F')+tx(214,50,'G')+tx(162,86,'H')+tx(194,76,'1 m')+`<path d="M60 112 H300 M60 108 v8 M300 108 v8" stroke="#555" fill="none"/>`+tx(160,130,'4,80 m'))+
 `<p>On donne : CD = 4,80 m ; EH = 1 m.</p>`,
documents:[{titre:'Informations pour la couverture du toit',html:'<ul style="padding-left:18px"><li>Le toit est formé de deux rectangles identiques, de longueur 6 m et de largeur DE.</li><li>Il faut 13 tuiles par mètre carré. On prévoit 5 % de tuiles en plus, à cause de la casse et des découpes.</li><li>Les tuiles sont vendues uniquement par lots de 100, au prix de 78 € le lot.</li><li>Promotion : remise de 10 % sur le prix des tuiles à partir de 4 lots achetés.</li><li>Livraison : 45 €, sans remise.</li></ul>',source:'Données fictives pour l’exercice.'}],
questions:[
{id:'maths-2-5a',points:.75,lignes:4,q:'<strong>1)</strong> Montrer que DE = 2,60 m.',
 corrige:'H est le milieu de [CD], donc DH = 4,80 ÷ 2 = 2,40 m. Le triangle DHE est rectangle en H. D’après le théorème de Pythagore :<br>DE<sup>2</sup> = DH<sup>2</sup> + EH<sup>2</sup> = 2,4<sup>2</sup> + 1<sup>2</sup> = 5,76 + 1 = 6,76.<br>DE = √6,76 = <strong>2,60 m</strong>.',
 bareme:'0,25 pt : DH = 2,40 m. 0,25 pt : égalité de Pythagore et DE² = 6,76, donc DE = 2,60 m. 0,25 pt : triangle rectangle en H et théorème cités (rédaction).'},
{id:'maths-2-5b',points:.75,lignes:4,q:'<strong>2)</strong> Avec les tuiles choisies, l’angle EDH formé par le toit et l’horizontale doit être d’au moins 20°. Cette condition est-elle respectée ?',
 corrige:'Dans le triangle DHE rectangle en H : tan(EDH) = EH/DH = 1/2,4.<br>À la calculatrice, l’angle EDH mesure environ 22,6°. 22,6° &gt; 20°, donc <strong>la condition est respectée</strong>.',
 bareme:'0,25 pt : rapport trigonométrique correct (tangente 1/2,4, sinus 1/2,6 ou cosinus 2,4/2,6). 0,25 pt : environ 22,6° (accepter 23°). 0,25 pt : comparaison avec 20° et conclusion.'},
{id:'maths-2-5c',points:.75,lignes:5,q:'<strong>3)</strong> Pour renforcer la façade, on fixe une planche [FG] parallèle à [DC], avec F sur [ED] et G sur [EC]. On donne EF = 0,65 m. Calculer la longueur FG.',
 corrige:'Les droites (DF) et (CG) sont sécantes en E et les droites (FG) et (DC) sont parallèles. D’après le théorème de Thalès :<br>EF/ED = EG/EC = FG/DC, donc 0,65/2,60 = FG/4,80.<br>FG = 0,65 × 4,80 ÷ 2,60 = <strong>1,20 m</strong>.',
 bareme:'0,25 pt : conditions et nom du théorème de Thalès (rédaction). 0,25 pt : égalité 0,65/2,60 = FG/4,80. 0,25 pt : FG = 1,20 m.'},
{id:'maths-2-5d',points:1.5,lignes:10,q:'<strong>4)</strong> Le propriétaire dispose de 400 € pour acheter les tuiles et les faire livrer. Ce budget est-il suffisant ?<br><em>Toute trace de recherche, même incomplète, sera prise en compte dans la notation.</em>',
 corrige:'<strong>Aire du toit.</strong> 2 × 6 × 2,60 = 31,2 m<sup>2</sup>.<br><strong>Nombre de tuiles.</strong> 31,2 × 13 = 405,6. Avec 5 % en plus : 405,6 × 1,05 = 425,88, donc il faut au moins 426 tuiles.<br><strong>Nombre de lots.</strong> 4 lots font 400 tuiles, ce n’est pas assez : il faut 5 lots.<br><strong>Prix.</strong> 5 × 78 = 390 €. Avec la remise de 10 % : 390 × 0,90 = 351 €. Avec la livraison : 351 + 45 = 396 €.<br><strong>Conclusion.</strong> 396 € &lt; 400 € : le budget est <strong>suffisant</strong>.',
 bareme:'0,25 pt : aire de 31,2 m². 0,25 pt : environ 426 tuiles avec les 5 % en plus (accepter 427 si l’arrondi est fait avant). 0,25 pt : 5 lots. 0,25 pt : remise de 10 %, soit 351 €. 0,25 pt : livraison ajoutée, 396 €. 0,25 pt : démarche organisée et conclusion rédigée (rédaction). Une erreur n’est pénalisée qu’une fois si la suite est cohérente.'}
]}
]}]});

// ───────────────────────────── ENTRAÎNEMENTS ─────────────────────────────
// Réponses à trous : on accepte aussi le point décimal et le tiret à la place du signe moins.
const T=(question,rep,explication)=>({type:'trous',question,explication,reponses:[].concat(rep).map(r=>[...new Set(r.split('|').flatMap(v=>[v,v.replace(',','.'),v.replace('−','-'),v.replace('−','-').replace(',','.'),v.replace(/(\d)\s(?=\d{3})/g,'$1')]))].join('|'))});
const Q=(question,choix,explication)=>({type:'qcm',question,choix,bonne:0,explication});
const V=(question,vrai,attendu)=>({type:'vf',question,vrai,attendu});
const O=(question,attendu,notions)=>({type:'ouverte',question,attendu,notions});
const lecon=(id,titre,questions)=>LECONS.push({id:'brevet-maths-'+id,brevet:'maths',matiere:'maths',niveau:'3e',titre,questions});

lecon('calcul','Automatismes : fractions, décimaux et puissances',[
T('2/3 + 1/4 = ____ (fraction)','11/12','On met au même dénominateur : 8/12 + 3/12 = 11/12.'),
T('5/6 × 3/10 = ____ (fraction irréductible)','1/4','5 × 3 = 15 et 6 × 10 = 60. 15/60 se simplifie par 15 : 1/4.'),
T('3/5 ÷ 2 = ____ (fraction)','3/10','Diviser par 2, c’est multiplier par 1/2 : 3/5 × 1/2 = 3/10.'),
Q('Combien vaut 7/4 − 1/2 × 3 ?',['1/4','15/4','5/4','−5/4'],'La multiplication est prioritaire : 1/2 × 3 = 3/2 = 6/4, puis 7/4 − 6/4 = 1/4.'),
T('0,3 × 0,2 = ____','0,06','3 × 2 = 6, avec deux chiffres après la virgule : 0,06.'),
T('4,5 ÷ 0,5 = ____','9','Diviser par 0,5 revient à multiplier par 2 : 4,5 × 2 = 9.'),
V('2³ × 2⁴ = 2¹²',false,'Faux : on ajoute les exposants. 2³ × 2⁴ = 2⁷ = 128.'),
T('L’écriture décimale de 10⁵ × 10⁻² est ____.','1 000','10⁵ × 10⁻² = 10³ = 1 000.'),
T('0,000 36 = 3,6 × 10 exposant ____','−4','On déplace la virgule de 4 rangs vers la droite : l’exposant est −4.'),
Q('Quelle est l’écriture scientifique de 52 000 ?',['5,2 × 10⁴','52 × 10³','0,52 × 10⁵','5,2 × 10³'],'Le premier nombre doit être compris entre 1 et 10 : 5,2 × 10⁴ = 52 000.'),
V('(−4)² = −16',false,'Faux : (−4)² = (−4) × (−4) = 16. En revanche, −4² = −16.'),
T('√81 + √16 = ____','13','√81 = 9 et √16 = 4. 9 + 4 = 13. Attention, ce n’est pas √97.'),
Q('Quel est le plus grand de ces nombres ?',['3/4','0,7','5/8','0,699'],'3/4 = 0,75 et 5/8 = 0,625. Le plus grand est 0,75.'),
O('Sans calculatrice, trouve les deux entiers consécutifs qui encadrent √50. Justifie.','7² = 49 et 8² = 64. Comme 49 < 50 < 64, on a 7 < √50 < 8.',['7² = 49','8² = 64','√50 est entre 7 et 8'])
]);

lecon('proportions','Automatismes : pourcentages, proportionnalité et vitesses',[
T('25 % de 60 € = ____ €','15','25 % correspond à un quart : 60 ÷ 4 = 15.'),
T('Un article à 120 € est soldé à −30 %. Son nouveau prix est ____ €.','84','10 % de 120 font 12, donc 30 % font 36. 120 − 36 = 84.'),
Q('Augmenter un prix de 8 %, c’est le multiplier par :',['1,08','1,8','0,08','0,92'],'1 + 8/100 = 1,08.'),
V('Une hausse de 20 % suivie d’une baisse de 20 % ramène au prix de départ.',false,'Faux : 1,2 × 0,8 = 0,96. Le prix a baissé de 4 %. Exemple : 100 €, puis 120 €, puis 96 €.'),
T('Un prix passe de 50 € à 60 €. Il a augmenté de ____ %.','20','Augmentation : 10 €. On compare au prix de départ : 10/50 = 20/100, soit 20 %.'),
T('Après une hausse de 10 %, un livre coûte 22 €. Avant la hausse, il coûtait ____ €.','20','Prix de départ × 1,1 = 22, donc prix de départ = 22 ÷ 1,1 = 20.'),
T('4 kg de pommes coûtent 10 €. 6 kg de ces pommes coûtent ____ €.','15','1 kg coûte 10 ÷ 4 = 2,50 €. 6 × 2,50 = 15.'),
T('1 h 30 min = ____ h (nombre décimal)','1,5','30 min est la moitié d’une heure : 1 h 30 min = 1,5 h, et non 1,3 h.'),
T('Une voiture roule à 80 km/h pendant 45 min. Elle parcourt ____ km.','60','45 min = 3/4 h. 80 × 3/4 = 60.'),
T('Un train parcourt 300 km en 2 h 30 min. Sa vitesse moyenne est ____ km/h.','120','2 h 30 min = 2,5 h et 300 ÷ 2,5 = 120.'),
Q('À 15 km/h, combien de temps faut-il pour parcourir 5 km ?',['20 min','3 min','30 min','75 min'],'5 km est le tiers de 15 km : il faut le tiers d’une heure, soit 20 min.'),
T('Sur une carte à l’échelle 1/25 000, 4 cm représentent ____ km.','1','4 × 25 000 = 100 000 cm = 1 000 m = 1 km.'),
V('36 km/h = 10 m/s',true,'Vrai : 36 km = 36 000 m et 1 h = 3 600 s. 36 000 ÷ 3 600 = 10.'),
O('Le prix d’un taxi est de 3 €, plus 2 € par kilomètre. Ce prix est-il proportionnel à la distance ? Justifie.','Non. Pour 1 km, on paie 5 € ; pour 2 km, on paie 7 €, et non 10 €. Quand la distance double, le prix ne double pas, à cause des 3 € de départ.',['réponse non','exemple chiffré','3 € fixes'])
]);

lecon('litteral','Automatismes : calcul littéral et équations',[
Q('Réduis 5x − 3 + 2x + 7.',['7x + 4','7x + 10','11x','7x − 4'],'5x + 2x = 7x et −3 + 7 = 4.'),
Q('Développe 3(2x − 5).',['6x − 15','6x − 5','5x − 15','6x + 15'],'3 multiplie chaque terme : 3 × 2x = 6x et 3 × 5 = 15.'),
Q('Développe et réduis (x + 4)(x − 3).',['x² + x − 12','x² − 12','x² + 7x − 12','x² − x − 12'],'x² − 3x + 4x − 12 = x² + x − 12.'),
V('Pour tout nombre x, (x + 3)² = x² + 9.',false,'Faux : (x + 3)² = x² + 6x + 9. Contre-exemple avec x = 1 : 16 d’un côté, 10 de l’autre.'),
Q('Factorise x² − 25.',['(x − 5)(x + 5)','(x − 5)²','(x + 5)²','x(x − 25)'],'C’est a² − b² = (a − b)(a + b), avec a = x et b = 5.'),
Q('Factorise 6x + 9x².',['3x(2 + 3x)','3(2x + 3x)','15x³','3x(2 + 9x)'],'3x est un facteur commun : 6x = 3x × 2 et 9x² = 3x × 3x.'),
T('Si x = −2, alors x² − 3x = ____','10','(−2)² = 4 et −3 × (−2) = 6. 4 + 6 = 10.'),
T('La solution de l’équation 4x − 7 = 13 est x = ____','5','4x = 20, donc x = 5.'),
T('La solution de l’équation 7x + 2 = 3x − 10 est x = ____','−3','4x = −12, donc x = −3. Vérification : −21 + 2 = −19 et −9 − 10 = −19.'),
T('Les solutions de (x − 6)(x + 1) = 0, de la plus petite à la plus grande, sont ____ et ____.',['−1','6'],'Un produit est nul si l’un de ses facteurs est nul : x = 6 ou x = −1.'),
Q('Quelles sont les solutions de l’équation x² = 36 ?',['6 et −6','6 seulement','18 et −18','Aucune solution'],'6² = 36 et (−6)² = 36 : il y a deux solutions.'),
V('2 est une solution de l’équation 5x − 1 = 3x + 3.',true,'Vrai : 5 × 2 − 1 = 9 et 3 × 2 + 3 = 9.'),
O('Prouve que la somme de deux entiers consécutifs est toujours impaire.','On note n et n + 1 les deux entiers. Leur somme est n + n + 1 = 2n + 1. 2n est pair, donc 2n + 1 est impair.',['n et n + 1','somme 2n + 1','2n est pair'])
]);

lecon('fonctions','Automatismes : fonctions et lecture',[
T('f(x) = 3x − 5. L’image de 4 par f est ____.','7','f(4) = 3 × 4 − 5 = 7.'),
T('g(x) = x² + 1. L’image de −3 par g est ____.','10','g(−3) = (−3)² + 1 = 9 + 1 = 10.'),
T('f(x) = 2x + 6. L’antécédent de 0 par f est ____.','−3','On résout 2x + 6 = 0 : 2x = −6, donc x = −3.'),
Q('f(2) = 9 signifie que :',['9 est l’image de 2','2 est l’image de 9','9 est un antécédent de 2','f = 18'],'Dans f(2) = 9, 2 est un antécédent de 9 et 9 est l’image de 2.'),
V('Un nombre peut avoir plusieurs antécédents par une fonction.',true,'Vrai : par exemple, avec f(x) = x², 9 a deux antécédents, 3 et −3.'),
T('Une courbe passe par le point (5 ; 2). On en déduit que f(____) = ____.',['5','2'],'Le point (x ; f(x)) a pour abscisse x = 5 et pour ordonnée f(5) = 2.'),
Q('Parmi ces fonctions, laquelle est linéaire ?',['f(x) = −4x','f(x) = x + 4','f(x) = 4x²','f(x) = 4x − 1'],'Une fonction linéaire s’écrit f(x) = ax. Ici a = −4.'),
T('La droite qui représente f(x) = −2x + 5 coupe l’axe des ordonnées au point d’ordonnée ____.','5','L’ordonnée à l’origine est f(0) = 5.'),
V('La droite qui représente f(x) = −3x + 8 monte de gauche à droite.',false,'Faux : le coefficient directeur −3 est négatif, la droite descend.'),
T('f est linéaire et f(4) = 20. Son coefficient est ____.','5','f(x) = ax et 4a = 20, donc a = 20 ÷ 4 = 5.'),
T('f est affine, f(0) = 3 et f(1) = 7. Son coefficient directeur est ____.','4','Quand x augmente de 1, f(x) passe de 3 à 7 : il augmente de 4. Donc f(x) = 4x + 3.'),
Q('Sur un graphique, comment lit-on l’image de 2 ?',['On part de 2 sur l’axe horizontal, on rejoint la courbe, puis on lit l’ordonnée','On part de 2 sur l’axe vertical, on rejoint la courbe, puis on lit l’abscisse','On cherche où la courbe coupe l’axe horizontal','On lit le point le plus haut de la courbe'],'L’abscisse donne x, l’ordonnée donne f(x).'),
Q('Dans un tableur, le nombre x est dans la cellule A2. Quelle formule calcule 3x + 1 ?',['=3*A2+1','3*A2+1','=3A2+1','=3*x+1'],'Une formule commence par =, le signe × s’écrit * et on utilise le nom de la cellule.'),
O('Une salle de sport coûte 20 € d’inscription, puis 15 € par mois. Exprime le prix P(x) pour x mois et dis si la fonction P est linéaire ou affine.','P(x) = 15x + 20. C’est une fonction affine, de la forme ax + b avec a = 15 et b = 20. Elle n’est pas linéaire, car b n’est pas nul.',['P(x) = 15x + 20','fonction affine','pas linéaire'])
]);

lecon('geometrie','Automatismes : géométrie, aires, volumes et conversions',[
T('Un triangle est rectangle. Les côtés de l’angle droit mesurent 3 cm et 4 cm. L’hypoténuse mesure ____ cm.','5','3² + 4² = 9 + 16 = 25 et √25 = 5.'),
T('Un triangle rectangle a une hypoténuse de 13 cm et un côté de 12 cm. Le troisième côté mesure ____ cm.','5','13² − 12² = 169 − 144 = 25 et √25 = 5.'),
V('Un triangle dont les côtés mesurent 5 cm, 6 cm et 8 cm est rectangle.',false,'Faux : 8² = 64, mais 5² + 6² = 25 + 36 = 61. L’égalité de Pythagore n’est pas vérifiée.'),
T('M est sur [AB], N est sur [AC] et (MN) est parallèle à (BC). AM = 2 cm, AB = 6 cm et BC = 9 cm. Donc MN = ____ cm.','3','D’après le théorème de Thalès, MN/BC = AM/AB = 2/6 = 1/3. Donc MN = 9 ÷ 3 = 3.'),
Q('Dans un triangle ABC rectangle en A, à quoi est égal le cosinus de l’angle ABC ?',['AB/BC','AC/BC','AC/AB','BC/AB'],'Cosinus = côté adjacent / hypoténuse. Le côté adjacent à l’angle B est [AB] et l’hypoténuse est [BC].'),
T('Dans un triangle, deux angles mesurent 50° et 60°. Le troisième mesure ____ degrés.','70|70°','La somme des angles d’un triangle est 180° : 180 − 50 − 60 = 70.'),
T('Un triangle a une base de 10 cm et une hauteur de 6 cm. Son aire est ____ cm².','30','Aire = base × hauteur ÷ 2 = 10 × 6 ÷ 2 = 30.'),
Q('Quelle est l’aire exacte d’un disque de diamètre 10 cm ?',['25π cm²','100π cm²','10π cm²','50π cm²'],'Le rayon est 5 cm. Aire = π × 5² = 25π cm².'),
T('Un pavé droit mesure 5 cm sur 4 cm sur 3 cm. Son volume est ____ cm³.','60','5 × 4 × 3 = 60.'),
T('Une pyramide a une base de 12 cm² et une hauteur de 5 cm. Son volume est ____ cm³.','20','Volume = aire de la base × hauteur ÷ 3 = 12 × 5 ÷ 3 = 20.'),
T('3 m² = ____ cm²','30 000','1 m² = 100 × 100 = 10 000 cm². Donc 3 m² = 30 000 cm².'),
T('1,5 L = ____ cm³','1 500','1 L = 1 dm³ = 1 000 cm³. Donc 1,5 L = 1 500 cm³.'),
V('Si l’on double les longueurs d’un solide, son volume est multiplié par 8.',true,'Vrai : les volumes sont multipliés par 2³ = 8 et les aires par 2² = 4.'),
Q('Une homothétie de rapport −3 transforme un segment de 2 cm en un segment de :',['6 cm','−6 cm','2 cm','18 cm'],'Les longueurs sont multipliées par 3. Une longueur est toujours positive.')
]);

lecon('donnees','Automatismes : statistiques, probabilités et arithmétique',[
T('La moyenne de 8, 12, 13 et 15 est ____.','12','8 + 12 + 13 + 15 = 48 et 48 ÷ 4 = 12.'),
T('La médiane de la série 4 ; 11 ; 6 ; 9 ; 15 est ____.','9','Dans l’ordre : 4 ; 6 ; 9 ; 11 ; 15. La 3e valeur est 9.'),
T('La médiane de la série 3 ; 5 ; 8 ; 10 est ____.','6,5','L’effectif est pair : on prend la moyenne des deux valeurs centrales, (5 + 8) ÷ 2 = 6,5.'),
T('L’étendue de la série 7 ; 19 ; 12 ; 4 ; 10 est ____.','15','Étendue = plus grande valeur − plus petite valeur = 19 − 4 = 15.'),
Q('On lance un dé équilibré à 6 faces. Quelle est la probabilité d’obtenir un nombre supérieur ou égal à 5 ?',['1/3','1/6','1/2','5/6'],'Deux issues conviennent, 5 et 6 : 2/6 = 1/3.'),
T('La probabilité de gagner à un jeu est 0,35. La probabilité de ne pas gagner est ____.','0,65|65 %|65%','Événement contraire : 1 − 0,35 = 0,65.'),
Q('On lance deux fois une pièce équilibrée. Quelle est la probabilité d’obtenir deux fois « pile » ?',['1/4','1/2','1/3','3/4'],'Il y a 4 issues équiprobables (PP, PF, FP, FF) et une seule convient.'),
V('Après 4 « pile » de suite avec une pièce équilibrée, « face » est plus probable au lancer suivant.',false,'Faux : les lancers sont indépendants. La probabilité d’obtenir « face » reste 1/2.'),
V('51 est un nombre premier.',false,'Faux : 51 = 3 × 17. On le voit avec la somme des chiffres, 5 + 1 = 6, divisible par 3.'),
Q('Quelle est la décomposition de 60 en produit de facteurs premiers ?',['2² × 3 × 5','4 × 15','2 × 3 × 10','2 × 3² × 5'],'60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5. Les nombres 4, 10 et 15 ne sont pas premiers.'),
T('La fraction irréductible égale à 42/56 est ____.','3/4','42 = 14 × 3 et 56 = 14 × 4. On simplifie par 14.'),
T('Le plus grand diviseur commun à 24 et 36 est ____.','12','24 = 12 × 2 et 36 = 12 × 3. 2 et 3 n’ont pas d’autre diviseur commun que 1.'),
T('Un bus passe toutes les 12 min et un autre toutes les 15 min. Ils partent ensemble. Ils repartiront ensemble dans ____ min.','60','C’est le plus petit multiple commun de 12 et 15 : 12 × 5 = 60 et 15 × 4 = 60.'),
O('On veut partager 30 stylos et 45 cahiers en lots identiques, sans reste. Quel est le plus grand nombre de lots possible ? Donne la composition d’un lot.','Le nombre de lots doit diviser 30 et 45. 30 = 2 × 3 × 5 et 45 = 3² × 5 : le plus grand diviseur commun est 3 × 5 = 15. On fait 15 lots de 2 stylos et 3 cahiers.',['diviseur commun','15 lots','2 stylos et 3 cahiers'])
]);
}
