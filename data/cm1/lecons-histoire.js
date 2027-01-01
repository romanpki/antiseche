// Leçons de révision CM1 · histoire : questions fixes, rédigées à partir du cours vu en classe (reformulé).
// chapitre : rattachement au chapitre du cours data/cm1/histoire.js. dessin : illustration affichée sans sa légende.
(function(){
const qcm=(question,choix,bonne,explication,dessin)=>({type:'qcm',question,choix,bonne,explication,...(dessin?{dessin}:{})});
const vf=(question,vrai,attendu)=>({type:'vf',question,vrai,attendu});
const trous=(question,reponses,explication)=>({type:'trous',question,reponses,explication});
const ouverte=(question,attendu,notions,dessin)=>({type:'ouverte',question,attendu,notions,...(dessin?{dessin}:{})});
const lecon=(id,chapitre,titre,questions)=>LECONS.push({id:'cm1-histoire-'+id,niveau:'CM1',matiere:'histoire',chapitre,titre,source:'Cours de CM1',questions});

lecon('sources','reperes-moyen-age',"Qu'est-ce que l'histoire ?",[
  qcm("Qu'est-ce que l'histoire ?",["La science qui étudie la vie des hommes du passé","La science qui étudie les étoiles","Un récit toujours inventé","L'étude des plantes et des animaux"],0,"L'histoire étudie la vie des hommes et des femmes du passé à partir de traces."),
  qcm("Comment appelle-t-on les traces du passé qu'étudient les historiens ?",["Des sources historiques","Des légendes","Des hypothèses","Des frises"],0,"Ces traces s'appellent des sources. Les plus anciennes sont aussi appelées des vestiges."),
  qcm("Qui cherche et étudie les traces enfouies dans le sol ?",["L'archéologue","L'astronome","L'apothicaire","L'architecte"],0,"L'archéologue fouille le sol : restes de constructions, tombes, ossements, objets, traces de feu."),
  trous("L'Antiquité se termine en ___ avec la chute de l'Empire romain d'Occident.",["476"],"476 marque aussi le début du Moyen Âge."),
  trous("Le Moyen Âge se termine en ___, l'année où Christophe Colomb arrive en Amérique.",["1492"],"Après 1492 commence l'Époque moderne."),
  qcm("Dans quel ordre se suivent les périodes de l'histoire ?",["Préhistoire, Antiquité, Moyen Âge, Époque moderne, Époque contemporaine","Antiquité, Préhistoire, Moyen Âge, Époque contemporaine, Époque moderne","Préhistoire, Moyen Âge, Antiquité, Époque moderne, Époque contemporaine","Moyen Âge, Antiquité, Préhistoire, Époque moderne, Époque contemporaine"],0,"La Préhistoire est la plus ancienne. Nous vivons dans l'Époque contemporaine."),
  qcm("Quelle invention marque la fin de la Préhistoire ?",["L'écriture","La roue","L'imprimerie","Le feu"],0,"L'écriture apparaît entre 3500 et 3300 avant J.-C. environ. Les livres ne donnent pas tous la même date."),
  qcm("Quel évènement marque le début de l'Époque contemporaine ?",["La Révolution française, en 1789","La découverte de l'Amérique, en 1492","La chute de Rome, en 476","La construction de Notre-Dame de Paris"],0,"La Révolution française commence en 1789."),
  qcm("Un château fort est une source historique. De quelle nature ?",["Une construction","Un écrit","Un document audio","Un film"],0,"On distingue par exemple les écrits, les images, les constructions et les objets."),
  vf("Une lettre, une peinture et une pièce de monnaie peuvent être des sources historiques.",true,"Vrai. Un écrit, une image et un objet donnent des informations sur le passé."),
  vf("Les historiens étudient seulement la vie des rois et des reines.",false,"Faux. Ils étudient aussi la vie quotidienne, les inventions, les constructions, les religions et les grands évènements."),
  ouverte("À quoi sert l'histoire ?","L'histoire permet de connaître la vie des hommes et des femmes du passé et de mieux comprendre le monde dans lequel nous vivons.",["connaître le passé","comprendre le monde"]),
]);

lecon('reperes','reperes-moyen-age',"Le Moyen Âge, les rois et le royaume",[
  trous("Le Moyen Âge commence en ___ et se termine en ___.",["476","1492"],"Ces deux dates sont des repères choisis par les historiens."),
  qcm("Combien de temps dure le Moyen Âge, environ ?",["1 000 ans","100 ans","500 ans","3 000 ans"],0,"De 476 à 1492, il y a 1 016 ans, soit un peu plus de dix siècles."),
  qcm("Sur la frise, quelle période vient juste avant le Moyen Âge ?",["L'Antiquité","La Préhistoire","L'Époque moderne","L'Époque contemporaine"],0,"L'Antiquité se termine en 476.",'frise'),
  qcm("Qu'est-ce qu'une dynastie ?",["Une famille de rois qui règnent les uns après les autres","Une armée de chevaliers","Un territoire dirigé par un seigneur","Une grande fête au château"],0,"Dans une dynastie, le pouvoir reste dans la même famille."),
  qcm("Dans quel ordre les trois dynasties ont-elles régné ?",["Mérovingiens, Carolingiens, Capétiens","Capétiens, Carolingiens, Mérovingiens","Carolingiens, Mérovingiens, Capétiens","Mérovingiens, Capétiens, Carolingiens"],0,"Clovis est un Mérovingien, Charlemagne un Carolingien et Hugues Capet le premier roi capétien."),
  qcm("À quelle dynastie appartient Clovis ?",["Aux Mérovingiens","Aux Carolingiens","Aux Capétiens","Aux Bourbons"],0,"Clovis est le plus célèbre des rois mérovingiens."),
  qcm("À quelle dynastie appartient Charlemagne ?",["Aux Carolingiens","Aux Mérovingiens","Aux Capétiens","Aux Bourbons"],0,"Le nom « Carolingiens » vient de Carolus, Charles en latin."),
  trous("Le premier roi de la dynastie des Capétiens s'appelle Hugues ___.",["Capet"],"Il devient roi en 987."),
  qcm("À qui les rois capétiens transmettent-ils la couronne ?",["À leur fils aîné","À tous leurs fils, en partageant le royaume","À leur meilleur chevalier","Au pape"],0,"Avec un seul héritier, le royaume n'est plus partagé entre les fils."),
  qcm("Comment les rois capétiens agrandissent-ils leur royaume ?",["Par des guerres gagnées et des alliances","En découvrant l'Amérique","En achetant des cathédrales","En supprimant les villages"],0,"Peu à peu, les grands seigneurs perdent du pouvoir face au roi."),
  vf("Au Moyen Âge, la plupart des habitants vivent en ville.",false,"Faux. Environ neuf habitants sur dix vivent à la campagne."),
  ouverte("Pourquoi les Capétiens donnent-ils la couronne à leur fils aîné ?","Ils veulent éviter de partager le royaume entre tous leurs fils. Le royaume reste uni et le roi devient plus puissant.",["ne plus partager le royaume","royaume uni"]),
]);

lecon('seigneurie','seigneurie-chateau',"La seigneurie et le château fort",[
  qcm("Qu'est-ce qu'une seigneurie ?",["Un territoire dominé par un seigneur","Le plus haut bâtiment du château","Une taxe payée à l'Église","Une école pour les chevaliers"],0,"Le seigneur a du pouvoir sur les terres et sur les habitants."),
  qcm("Sur le plan, que montre le numéro 2 ?",["La réserve","Les tenures","Le village","Les bois"],0,"La réserve regroupe les terres cultivées pour le seigneur.",'seigneurie'),
  qcm("Sur le plan, que montre le numéro 3 ?",["Les tenures","La réserve","Le pressoir","Le péage"],0,"Les tenures sont les petites terres confiées aux paysans.",'seigneurie'),
  qcm("Sur le plan, quel bâtiment porte le numéro 5 ?",["Le moulin","Le four","L'église","Le château"],0,"Le moulin à eau est au bord de la rivière. Il sert à moudre le grain.",'seigneurie'),
  qcm("Sur le dessin du château, que montre le numéro 1 ?",["Le donjon","La chapelle","Le fossé","Le pont-levis"],0,"Le donjon est la tour la plus haute et le dernier refuge.",'chateau'),
  qcm("Sur le dessin du château, que montre le numéro 7 ?",["Le pont-levis","La herse","Le chemin de ronde","Les remparts"],0,"Le pont-levis se relève pour fermer l'entrée.",'chateau'),
  qcm("Sur le dessin du château, que montre le numéro 5 ?",["Le chemin de ronde","Le fossé","La basse-cour","Le donjon"],0,"Les gardes surveillent depuis le chemin de ronde, en haut des remparts.",'chateau'),
  trous("La grille que l'on abaisse pour fermer l'entrée du château s'appelle la ___.",["herse"],"Elle est souvent placée derrière le pont-levis."),
  qcm("Pourquoi construit-on souvent le château en hauteur ?",["Pour voir arriver les ennemis de loin","Pour être plus près des champs","Pour avoir plus chaud l'hiver","Pour éviter de payer la dîme"],0,"La hauteur aide à surveiller et à se défendre."),
  qcm("Comment s'appelle l'obligation d'utiliser le moulin, le four et le pressoir du seigneur en payant ?",["Les banalités","La corvée","La dîme","Le péage"],0,"Les banalités rapportent de l'argent ou des produits au seigneur."),
  vf("Le seigneur rend la justice dans sa seigneurie.",true,"Vrai. Il juge les habitants et peut leur faire payer des amendes."),
  ouverte("À quoi sert le château fort ? Donne au moins deux réponses.","Le château sert à protéger le seigneur et les habitants en cas d'attaque. C'est aussi le logement du seigneur et de sa famille. Il montre enfin la puissance du seigneur.",["protéger","loger le seigneur","montrer sa puissance"]),
]);

lecon('paysans','paysans-moyen-age',"La vie et les travaux des paysans",[
  qcm("Au Moyen Âge, quelle part de la population vit à la campagne ?",["Environ 9 personnes sur 10","Environ 1 personne sur 10","La moitié","Environ 3 personnes sur 10"],0,"La plupart des habitants sont des paysannes et des paysans."),
  trous("Le travail gratuit que les paysans doivent au seigneur s'appelle la ___.",["corvée"],"Ils cultivent par exemple la réserve ou réparent un chemin."),
  trous("L'impôt payé à l'Église s'appelle la ___.",["dîme"],"Il représente souvent un dixième de la récolte."),
  qcm("Un paysan récolte 50 sacs de blé. Combien en donne-t-il pour la dîme, si elle est d'un dixième ?",["5 sacs","10 sacs","25 sacs","1 sac"],0,"Un dixième de 50, c'est 50 ÷ 10 = 5."),
  qcm("À quelle saison fait-on la moisson ?",["En été","En hiver","Au printemps","En automne"],0,"On récolte le blé en été, puis on le bat pour séparer le grain."),
  qcm("Quel travail fait-on en automne ?",["Les vendanges","La moisson","La coupe des foins","La tonte des moutons"],0,"En automne, on récolte le raisin et on sème les céréales d'hiver."),
  qcm("Que font les paysans en hiver ?",["Ils réparent les outils et soignent les animaux","Ils moissonnent le blé","Ils font les vendanges","Ils fauchent les foins"],0,"En hiver, il y a moins de travail dans les champs."),
  qcm("En novembre, où mène-t-on les porcs pour les nourrir ?",["Dans la forêt, pour manger des glands","Dans les vignes","Dans la cour du château","Au marché"],0,"Les porcs mangent les glands tombés des chênes. Cette sortie s'appelle la glandée."),
  qcm("Comment s'appelle la terre qu'un paysan cultive pour nourrir sa famille ?",["La tenure","La réserve","Le donjon","Le faubourg"],0,"En échange de la tenure, le paysan doit des redevances au seigneur."),
  vf("La corvée est une somme d'argent payée à l'Église.",false,"Faux. La corvée est un travail gratuit pour le seigneur. L'impôt payé à l'Église est la dîme."),
  vf("Les paysans paient pour utiliser le moulin du seigneur.",true,"Vrai. Cela fait partie des banalités, comme pour le four et le pressoir."),
  ouverte("Raconte le travail des paysans pendant les quatre saisons.","Au printemps, ils labourent, sèment et soignent les jardins. En été, ils fauchent les foins et moissonnent le blé. En automne, ils font les vendanges et sèment les céréales d'hiver. En hiver, ils soignent les animaux et réparent les outils.",["printemps : labourer, semer","été : moissonner","automne : vendanges","hiver : réparer les outils"]),
]);

lecon('ville','villes-moyen-age',"La ville, les métiers et les foires",[
  qcm("Sur le dessin, que montre le numéro 1 ?",["Les remparts","Les faubourgs","La place du marché","Le puits"],0,"Les remparts entourent la ville et la protègent.",'ville'),
  qcm("Sur le dessin, que montre le numéro 8 ?",["Les faubourgs","La cathédrale","Une échoppe","La porte fortifiée"],0,"Les faubourgs sont les quartiers construits hors des remparts.",'ville'),
  qcm("Pourquoi les maisons de la ville sont-elles hautes et serrées ?",["Pour gagner de la place","Pour voir la mer","Pour remplacer les églises","Pour stocker des épées"],0,"Il y a peu de place à l'intérieur des remparts."),
  qcm("Comment reconnaît-on les boutiques dans la rue ?",["Grâce à leur enseigne","Grâce à leur numéro","Grâce à leur vitrine éclairée","Grâce à un plan affiché"],0,"L'enseigne montre le métier par un dessin. Beaucoup d'habitants ne savent pas lire."),
  trous("La boutique d'un artisan s'appelle une ___.",["échoppe"],"L'artisan y travaille et y vend souvent ses produits."),
  qcm("Que vend l'apothicaire ?",["Des médicaments","Des chaussures","Des bijoux en or","De la viande"],0,"L'apothicaire est l'ancêtre du pharmacien."),
  qcm("Quel artisan fabrique des bijoux et des objets en or ou en argent ?",["L'orfèvre","Le fourreur","Le tavernier","Le relieur"],0,"Le fourreur travaille les fourrures, le tavernier sert à boire et le relieur assemble les livres."),
  qcm("En plus de raser, que fait le barbier au Moyen Âge ?",["Il soigne des malades et des blessés","Il fabrique des chaussures","Il construit des maisons","Il vend des épices"],0,"Le barbier s'occupe aussi de petites opérations."),
  qcm("Quelle est la différence entre un marché et une foire ?",["Le marché a lieu souvent, la foire quelques fois par an","La foire a lieu chaque matin, le marché une fois par an","Le marché est réservé aux seigneurs","Il n'y a aucune différence"],0,"Le marché a lieu en général chaque semaine. La foire attire des marchands venus de loin."),
  vf("Aux foires, on trouve des tissus, du bétail et des épices.",true,"Vrai. Des marchands viennent de régions lointaines pour les vendre."),
  vf("Les rues de la ville sont larges et droites.",false,"Faux. Elles sont souvent étroites et sinueuses."),
  ouverte("Décris une ville du Moyen Âge.","La ville est entourée de remparts et on entre par des portes fortifiées. Les rues sont étroites et les maisons serrées. Il y a une place du marché, des échoppes d'artisans et des églises.",["remparts","portes","rues étroites","marché","église"]),
]);

lecon('eglise','eglise-moyen-age',"La paroisse et l'Église",[
  qcm("Que veut dire « Église » avec une majuscule ?",["L'ensemble des chrétiens, dirigés par le clergé","Le bâtiment où l'on prie","La maison du prêtre","Le plus grand marché de la ville"],0,"Avec une minuscule, l'église est le bâtiment."),
  qcm("Qu'est-ce que le clergé ?",["L'ensemble des personnes au service de l'Église","Les chevaliers du roi","Les artisans d'une ville","Les terres du seigneur"],0,"Le clergé comprend les prêtres, les évêques, les moines et les moniales."),
  trous("Le territoire dont s'occupe un prêtre, avec son église, s'appelle la ___.",["paroisse"],"C'est souvent un village ou un quartier."),
  qcm("Sur le dessin, que montre le numéro 4 ?",["Le presbytère","L'école","L'hôtel-Dieu","Le cimetière"],0,"Le presbytère est la maison du prêtre.",'paroisse'),
  qcm("Sur le dessin, que montre le numéro 6 ?",["L'hôtel-Dieu","L'église","Le presbytère","Les cloches"],0,"L'hôtel-Dieu est un hôpital tenu par l'Église.",'paroisse'),
  qcm("À quoi servent les cloches de l'église ?",["À rythmer la journée et à prévenir d'un danger","À faire peur aux oiseaux","À annoncer la dîme","À appeler les marchands"],0,"Presque personne n'a d'horloge : les cloches donnent les moments de la journée."),
  qcm("Qui dirige une abbaye ?",["Un abbé ou une abbesse","Un évêque","Un seigneur","Un apothicaire"],0,"Dans une abbaye vivent des moines ou des moniales."),
  trous("L'église d'un évêque s'appelle une ___.",["cathédrale"],"Notre-Dame de Paris est une cathédrale."),
  qcm("Pourquoi des seigneurs donnent-ils des terres aux abbayes ?",["Pour que les moines prient pour eux","Pour ne plus avoir de château","Pour devenir paysans","Pour construire un marché"],0,"Grâce à ces dons, des abbayes comme Cluny deviennent riches et puissantes."),
  vf("L'Église aide les pauvres, soigne les malades et tient des écoles.",true,"Vrai. C'est le rôle social de l'Église."),
  vf("La dîme est payée au seigneur pour utiliser le four.",false,"Faux. La dîme est versée à l'Église. Pour le four, on paie les banalités au seigneur."),
  ouverte("Comment l'Église accompagne-t-elle la vie des habitants ?","L'Église célèbre les baptêmes, les mariages, les enterrements et la messe du dimanche. Elle enseigne, soigne les malades et nourrit les pauvres.",["baptême","mariage","enterrement","soigner","enseigner"]),
]);

lecon('roman-gothique','art-roman-gothique',"Art roman et art gothique",[
  qcm("Quelle église est de style gothique ?",["L'église B","L'église A"],0,"L'église B est très haute, avec des arcs pointus, de grands vitraux et des arcs-boutants.",'styles'),
  qcm("Quel style est apparu en premier ?",["L'art roman","L'art gothique"],0,"L'art roman se développe surtout aux XIe et XIIe siècles. L'art gothique commence au milieu du XIIe siècle."),
  trous("Dans l'art roman, les arcs sont arrondis. Dans l'art gothique, l'arc est en pointe : c'est un arc ___.",["brisé"],"L'arc arrondi est aussi appelé arc en plein cintre."),
  qcm("Comment sont les murs d'une église romane ?",["Épais","Fins","En bois","En verre"],0,"Les murs épais portent la lourde voûte de pierre."),
  qcm("Comment appelle-t-on les arcs extérieurs qui soutiennent les murs gothiques ?",["Les arcs-boutants","Les ponts-levis","Les échoppes","Les créneaux"],0,"Ils retiennent la poussée de la voûte."),
  qcm("Pourquoi une église gothique est-elle plus lumineuse ?",["Elle a de grandes fenêtres","Elle n'a pas de toit","Elle est toujours peinte en blanc","Elle est plus petite"],0,"Les murs portent moins de poids, on peut donc ouvrir de grandes fenêtres."),
  qcm("Comment s'appellent les fenêtres décorées de verres de couleur ?",["Des vitraux","Des enseignes","Des tenures","Des herses"],0,"Les vitraux racontent souvent des scènes de la Bible."),
  qcm("Comment s'appelle la voûte romane en forme de demi-tonneau ?",["La voûte en berceau","La croisée d'ogives","L'arc-boutant","La flèche"],0,"La croisée d'ogives est la voûte typique de l'art gothique."),
  qcm("De quel style est Notre-Dame de Paris ?",["Gothique","Roman"],0,"Sa construction commence en 1163. Elle a des arcs-boutants, des rosaces et des arcs brisés."),
  vf("Une église romane est souvent plus basse et plus massive qu'une église gothique.",true,"Vrai. L'église gothique est élancée et très haute."),
  vf("« Roman » veut dire que l'église a été construite par les Romains.",false,"Faux. Les Romains vivaient dans l'Antiquité, bien avant l'art roman."),
  ouverte("Observe l'église A. De quel style est-elle ? Donne deux indices.","L'église A est de style roman. Ses arcs sont arrondis, ses murs épais, ses fenêtres petites et son clocher massif.",["roman","arcs arrondis","murs épais","petites fenêtres"],'styles'),
]);
})();
