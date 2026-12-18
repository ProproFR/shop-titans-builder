// Textes de la carte « Prochain objectif » (FR + EN).
import { addMessages } from './i18n.js';

addMessages('fr', {
  'obj.title': 'Prochain objectif', 'obj.computing': 'Calcul de votre prochaine quête…',
  'obj.diff.Easy': 'Facile', 'obj.diff.Medium': 'Moyen', 'obj.diff.Hard': 'Difficile', 'obj.diff.Extreme': 'Extrême',
  'obj.barrier': 'Barrière {el} : il faut des héros équipés en {el} pour la faire tomber.',
  'obj.newArea': 'Nouvelle zone à débloquer pour avancer.', 'obj.oldArea': 'Difficulté pas encore passée dans une zone déjà ouverte.',
  'obj.whyTight': 'Marge trop faible : {who} tombe en premier après {n} tours, et le boss tombe en {k} tours. Le site demande 20 % de marge pour compter la quête comme sûre.',
  'obj.stepsOk1': 'Faites cette amélioration et le groupe passe cette quête :',
  'obj.near': 'Aussi presque à portée (zones déjà ouvertes) :', 'obj.margin': 'marge {r} (il faut 1,2)',
  'obj.prev': 'Dernière quête passée dans la zone précédente : {boss} ({diff}).',
  'obj.allDone': 'Votre meilleur groupe passe toutes les quêtes connues du site. Bravo !',
  'obj.noTeam': 'Aucun groupe possible avec vos héros enregistrés.',
  'obj.team': 'Groupe à envoyer :',
  'obj.whyTitle': 'Ce qui bloque :',
  'obj.why': '{who} tombe en premier, après {n} tours, alors qu\'il en faut {k} pour vaincre le boss.',
  'obj.dmg': 'Côté dégâts, il manque environ +{p} % (ou autant de survie en plus).',
  'obj.tank': 'Tank {who} : DEF {def}, il lui manque {miss} DEF pour atteindre le seuil de {pct} % de réduction.',
  'obj.tankMax': 'Tank {who} : seuil de DEF maximal (75 %) déjà atteint.',
  'obj.stepsOk': 'Faites ces {n} améliorations, dans cet ordre, et le groupe passe cette quête :',
  'obj.steps': 'Les {n} améliorations les plus utiles pour cette quête, dans cet ordre :',
  'obj.notEnough': 'Ça ne suffit pas encore : il faudra aussi monter de niveau, donner des graines ou renforcer le groupe.',
  'obj.noSteps': 'Aucune amélioration d\'objet ou de compétence ne suffit : il faut renforcer le groupe.',
  'obj.goReplace': 'Voir les héros à remplacer',
  'obj.note': 'Estimation du site, avec les stats de vos captures : une quête compte comme passée avec 20 % de marge de survie. Éléments et esprits ne sont pas comptés ici.',
});

addMessages('en', {
  'obj.title': 'Next goal', 'obj.computing': 'Working out your next quest…',
  'obj.diff.Easy': 'Easy', 'obj.diff.Medium': 'Medium', 'obj.diff.Hard': 'Hard', 'obj.diff.Extreme': 'Extreme',
  'obj.barrier': '{el} barrier: you need heroes geared in {el} to break it.',
  'obj.newArea': 'New area to unlock to progress.', 'obj.oldArea': 'Difficulty not cleared yet in an area already open.',
  'obj.whyTight': 'Margin too thin: {who} falls first after {n} turns, and the boss falls in {k} turns. The site asks for a 20% margin to count the quest as safe.',
  'obj.stepsOk1': 'Do this upgrade and the group clears this quest:',
  'obj.near': 'Also nearly within reach (areas already open):', 'obj.margin': 'margin {r} (1.2 needed)',
  'obj.prev': 'Last quest cleared in the previous area: {boss} ({diff}).',
  'obj.allDone': 'Your best group clears every quest the site knows. Well done!',
  'obj.noTeam': 'No group possible with your saved heroes.',
  'obj.team': 'Group to send:',
  'obj.whyTitle': 'What blocks you:',
  'obj.why': '{who} falls first, after {n} turns, while {k} turns are needed to beat the boss.',
  'obj.dmg': 'On damage, about +{p}% is missing (or as much extra survival).',
  'obj.tank': 'Tank {who}: DEF {def}, {miss} DEF missing to reach the {pct}% reduction threshold.',
  'obj.tankMax': 'Tank {who}: highest DEF threshold (75%) already reached.',
  'obj.stepsOk': 'Do these {n} upgrades, in this order, and the group clears this quest:',
  'obj.steps': 'The {n} most useful upgrades for this quest, in this order:',
  'obj.notEnough': 'Not enough yet: you will also need levels, seeds or a stronger group.',
  'obj.noSteps': 'No item or skill upgrade is enough: the group needs strengthening.',
  'obj.goReplace': 'See heroes to replace',
  'obj.note': 'Site estimate, using your screenshot stats: a quest counts as cleared with a 20% survival margin. Elements and spirits are not counted here.',
});

// Import rapide de plusieurs captures (page Importer).
addMessages('fr', {
  'sc.autoLabel': 'Import rapide : mettre à jour tout seul les héros déjà enregistrés quand tout est lu avec certitude',
  'sc.autoHint': 'Déposez toutes vos captures d\'un coup. Seules les captures à vérifier (nouveau héros, objet ou chiffre incertain) restent ouvertes en haut.',
  'sc.autoSaved': 'mis à jour tout seul ({n} changement(s))', 'sc.autoSame': 'déjà à jour', 'sc.details': 'Voir le détail',
  'sc.sum.todo': '{n} capture(s) en cours…', 'sc.sum.auto': '{n} mis à jour tout seuls', 'sc.sum.same': '{n} déjà à jour',
  'sc.sum.check': '{n} à vérifier', 'sc.sum.new': '{n} nouveau(x) héros', 'sc.sum.champ': '{n} champion(s)', 'sc.sum.fail': '{n} illisible(s)',
});
addMessages('en', {
  'sc.autoLabel': 'Quick import: update saved heroes on its own when everything is read with certainty',
  'sc.autoHint': 'Drop all your screenshots at once. Only the ones to check (new hero, uncertain item or number) stay open at the top.',
  'sc.autoSaved': 'updated on its own ({n} change(s))', 'sc.autoSame': 'already up to date', 'sc.details': 'Show details',
  'sc.sum.todo': '{n} screenshot(s) in progress…', 'sc.sum.auto': '{n} updated on their own', 'sc.sum.same': '{n} already up to date',
  'sc.sum.check': '{n} to check', 'sc.sum.new': '{n} new hero(es)', 'sc.sum.champ': '{n} champion(s)', 'sc.sum.fail': '{n} unreadable',
});

// Coût réel des améliorations (page Plan & améliorations).
addMessages('fr', {
  'up.cost': 'Valeur : {v} or', 'up.costHint': 'Valeur en or de l\'objet dans le jeu. L\'effort tient compte de ce prix comparé à l\'équipement actuel du héros, de l\'origine de l\'objet (coffre, antiquaire) et de votre Collection.',
});
addMessages('en', {
  'up.cost': 'Value: {v} gold', 'up.costHint': 'In-game gold value of the item. Effort accounts for this price compared to the hero\'s current gear, the item\'s origin (chest, antique shop) and your Collection.',
});
