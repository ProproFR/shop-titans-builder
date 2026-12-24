// Version allégée du site (décembre 2026) : menu court, page d'accueil, sous-onglets, textes raccourcis.
// Chargé en dernier : les clés déjà définies ailleurs sont remplacées par une version plus courte.
import { addMessages } from './i18n.js';

addMessages('fr', {
  // Menu (5 entrées) et titres de page
  'nav.home': 'Accueil', 'nav.heroes': 'Héros', 'nav.teams': 'Équipes', 'nav.progress': 'Progresser', 'nav.collection': 'Collection',
  'nav.scan': 'Mes héros', 'nav.upgrades': 'Plan',
  // Sous-onglets
  'tabs.aria': 'Sous-pages', 'tabs.heroes': 'Héros ({n})', 'tabs.champions': 'Champions ({n})',
  'tabs.plan': 'Plan', 'tabs.replace': 'À remplacer', 'tabs.all': 'Liste complète',
  // Accueil
  'hm.title': 'Que faire maintenant ?',
  'hm.empty': 'Aucun héros enregistré pour l\'instant. Importez les captures de vos héros : le site vous dira ensuite quoi faire.',
  'hm.import': 'Importer des captures', 'hm.computing': 'Calcul en cours…',
  'hm.heroes': '{n} héros', 'hm.champs': '{n} champions', 'hm.col': 'Collection {done}/{total}',
  'hm.updated': 'héros mis à jour {when}', 'hm.today': 'aujourd\'hui', 'hm.yesterday': 'hier', 'hm.daysAgo': 'il y a {n} jours',
  'hm.stale': 'Vos héros n\'ont pas été mis à jour depuis {n} jours : importez vos dernières captures pour des conseils à jour.',
  // À faire maintenant
  'na.why': 'Gain estimé {gain} : la meilleure de toutes vos améliorations.', 'na.key': 'Ce héros joue dans vos meilleures équipes.', 'na.more': 'Tout le plan',
  // Prochaine quête
  'obj.title': 'Prochaine quête', 'obj.whyMore': 'Pourquoi ça bloque ?', 'obj.barrierShort': 'Barrière {el}',
  'obj.areaNew': 'nouvelle zone à débloquer', 'obj.areaOld': 'zone déjà ouverte',
  // Mes héros (import)
  'sc.title': 'Mes héros', 'sc.importAria': 'Importer des captures', 'sc.pick': 'Importer des captures',
  'sc.drop': 'ou glissez-les ici, ou collez-les (Ctrl+V).', 'sc.autoLabel': 'Mettre à jour tout seul les héros lus avec certitude',
  'sc.howTitle': 'Comment ça marche ?', 'sc.openHint': 'Cliquez sur un héros pour le modifier.',
  'ch.openHint': 'Cliquez sur un champion pour modifier ses stats.',
  // Équipes
  'tm.title': 'Équipes', 'tm.intro': 'Vos meilleurs groupes : un général, puis un par élément de boss.',
  'tm.howTitle': 'Comment c\'est calculé ?', 'tm.general': 'Groupe général', 'tm.elemTitle': 'Boss {el}',
  'tm.champShort': 'champion', 'tm.champSuggestedShort': 'champion conseillé',
  // Progresser
  'up.title': 'Progresser', 'pl.intro': 'Les améliorations conseillées, regroupées par type. Cliquez sur un héros pour l\'ouvrir.',
  'pl.items': 'Objets à fabriquer', 'pl.quality': 'Qualités à monter', 'pl.skills': 'Compétences', 'pl.ench': 'Éléments et esprits',
  'pl.howTitle': 'Comment le plan est choisi ?', 'sd.planTitle': 'Graines à donner',
  'rp.intro': 'Qui remplacer, et par quelle classe, pour renforcer vos groupes.',
  // Collection
  'col.title': 'Collection', 'col.intro': 'Cochez les qualités léguées dans le livre de collection : le site vous dit quoi compléter d\'abord.',
  'col.howTitle': 'Comment ça marche ?', 'col.showMore': 'Voir {n} de plus',
});

addMessages('en', {
  'nav.home': 'Home', 'nav.heroes': 'Heroes', 'nav.teams': 'Teams', 'nav.progress': 'Progress', 'nav.collection': 'Collection',
  'nav.scan': 'My heroes', 'nav.upgrades': 'Plan',
  'tabs.aria': 'Sub-pages', 'tabs.heroes': 'Heroes ({n})', 'tabs.champions': 'Champions ({n})',
  'tabs.plan': 'Plan', 'tabs.replace': 'To replace', 'tabs.all': 'Full list',
  'hm.title': 'What to do now?',
  'hm.empty': 'No hero saved yet. Import screenshots of your heroes: the site will then tell you what to do.',
  'hm.import': 'Import screenshots', 'hm.computing': 'Working it out…',
  'hm.heroes': '{n} heroes', 'hm.champs': '{n} champions', 'hm.col': 'Collection {done}/{total}',
  'hm.updated': 'heroes updated {when}', 'hm.today': 'today', 'hm.yesterday': 'yesterday', 'hm.daysAgo': '{n} days ago',
  'hm.stale': 'Your heroes have not been updated for {n} days: import your latest screenshots for up-to-date advice.',
  'na.why': 'Estimated gain {gain}: the best of all your upgrades.', 'na.key': 'This hero plays in your best teams.', 'na.more': 'Full plan',
  'obj.title': 'Next quest', 'obj.whyMore': 'What blocks it?', 'obj.barrierShort': '{el} barrier',
  'obj.areaNew': 'new area to unlock', 'obj.areaOld': 'area already open',
  'sc.title': 'My heroes', 'sc.importAria': 'Import screenshots', 'sc.pick': 'Import screenshots',
  'sc.drop': 'or drop them here, or paste them (Ctrl+V).', 'sc.autoLabel': 'Update heroes read with certainty on their own',
  'sc.howTitle': 'How does it work?', 'sc.openHint': 'Click a hero to edit it.',
  'ch.openHint': 'Click a champion to edit its stats.',
  'tm.title': 'Teams', 'tm.intro': 'Your best groups: one general, then one per boss element.',
  'tm.howTitle': 'How is it calculated?', 'tm.general': 'General group', 'tm.elemTitle': '{el} bosses',
  'tm.champShort': 'champion', 'tm.champSuggestedShort': 'suggested champion',
  'up.title': 'Progress', 'pl.intro': 'Recommended upgrades, grouped by type. Click a hero to open it.',
  'pl.items': 'Items to craft', 'pl.quality': 'Qualities to raise', 'pl.skills': 'Skills', 'pl.ench': 'Elements and spirits',
  'pl.howTitle': 'How is the plan chosen?', 'sd.planTitle': 'Seeds to give',
  'rp.intro': 'Who to replace, and with which class, to strengthen your groups.',
  'col.title': 'Collection', 'col.intro': 'Tick the qualities donated in the collection book: the site tells you what to complete first.',
  'col.howTitle': 'How does it work?', 'col.showMore': 'Show {n} more',
});

// Ajouts d'après la recherche (déc. 2026) : Paragon Dungeon, Flash Quests de la semaine, couverture du roster.
addMessages('fr', {
  'pd.label': 'Flash Quest Paragon Dungeon', 'pd.none': 'Aucune', 'pd.opt': '{d} (barrière {el})',
  'pd.title': 'Paragon Dungeon — {d}', 'pd.team': 'Groupe conseillé (malus appliqués)',
  'pd.barrier': 'Barrière {el} :', 'pd.breakers': '{n} briseur(s) dans le groupe, il en faut {need}.',
  'pd.malus': 'Malus de la quête appliqués au calcul : −50 % de critique et −90 % d\'esquive pour vos héros (−20 % d\'esquive en plus en Extrême).',
  'pd.tank': 'Le boss frappe en zone ou avec des critiques garantis (×2,5) : prenez un tank solide qui encaisse les critiques, et des héros équilibrés plutôt que fragiles.',
  'pd.bjorn': 'Avec Bjorn, il faut un briseur de barrière de plus.',
  'pd.guide': 'Guide du Paragon Dungeon (ST Central)',
  'wk.title': 'Cette semaine', 'wk.pd': 'Paragon Dungeon (Paragon Dust)', 'wk.nul': 'Nullysium (Transcendence Seals)',
  'wk.flash': 'Flash Quest du week-end du {date} : {name}.', 'wk.nextPd': 'Prochain Paragon Dungeon : week-end du {date}.', 'wk.prepare': 'Préparer le groupe',
  'wk.note': 'Calendrier estimé (une semaine sur deux depuis la 26.11, à partir du Merchant Level 75) : le jeu fait foi.',
  'cv.title': 'Couverture de vos héros par élément', 'cv.el': 'Élément', 'cv.rule': '3 héros, 2 types', 'cv.short': 'à renforcer',
  'cv.weak': 'À renforcer en priorité : {list}. Ces éléments ont moins de 3 héros, ou un seul type de héros.',
  'cv.allOk': 'Chaque élément a au moins 3 héros sur 2 types : bonne base pour la Tour et ses modificateurs.',
  'cv.hint': 'Règle de la communauté : au moins 3 héros par élément, répartis sur au moins 2 types (Fighter, Rogue, Spellcaster), pour s\'adapter aux modificateurs. Élément d\'un héros = celui de la plupart de ses objets.',
});
addMessages('en', {
  'pd.label': 'Paragon Dungeon flash quest', 'pd.none': 'None', 'pd.opt': '{d} ({el} barrier)',
  'pd.title': 'Paragon Dungeon — {d}', 'pd.team': 'Suggested group (penalties applied)',
  'pd.barrier': '{el} barrier:', 'pd.breakers': '{n} breaker(s) in the group, {need} needed.',
  'pd.malus': 'Quest penalties applied: −50% crit chance and −90% evasion for your heroes (another −20% evasion on Extreme).',
  'pd.tank': 'The boss hits in area or with guaranteed crits (×2.5): bring a sturdy tank that soaks crits, and balanced heroes rather than glass cannons.',
  'pd.bjorn': 'With Bjorn, one more barrier breaker is needed.',
  'pd.guide': 'Paragon Dungeon guide (ST Central)',
  'wk.title': 'This week', 'wk.pd': 'Paragon Dungeon (Paragon Dust)', 'wk.nul': 'Nullysium (Transcendence Seals)',
  'wk.flash': 'Flash quest for the weekend of {date}: {name}.', 'wk.nextPd': 'Next Paragon Dungeon: weekend of {date}.', 'wk.prepare': 'Prepare the group',
  'wk.note': 'Estimated schedule (every other week since 26.11, from Merchant Level 75): the game is the reference.',
  'cv.title': 'Hero coverage by element', 'cv.el': 'Element', 'cv.rule': '3 heroes, 2 types', 'cv.short': 'to strengthen',
  'cv.weak': 'Strengthen first: {list}. These elements have fewer than 3 heroes, or a single hero type.',
  'cv.allOk': 'Every element has at least 3 heroes across 2 types: a good base for the Tower and its modifiers.',
  'cv.hint': 'Community rule: at least 3 heroes per element, across at least 2 types (Fighter, Rogue, Spellcaster), to adapt to modifiers. A hero\'s element = that of most of their items.',
});
addMessages('fr', { 'rp.byClass': 'remplacer par un' });
addMessages('en', { 'rp.byClass': 'replace with a' });

// Import rapide depuis le dossier de captures (PC) et cohérence des conseils (décembre 2026).
addMessages('fr', {
  'sc.dirBtn': 'Nouvelles captures du dossier',
  'sc.dirFirst': 'Sur PC : choisissez une fois votre dossier de captures (souvent Vidéos › Captures). Ensuite, un clic lit seulement les nouvelles.',
  'sc.dirInfo': 'Dossier « {name} »', 'sc.dirLast': 'dernière capture lue : {date}', 'sc.dirChange': 'Changer de dossier',
  'sc.dirReading': 'Lecture du dossier…',
  'sc.dirNone': 'Aucune nouvelle capture depuis le {date}.', 'sc.dirEmpty': 'Aucune image dans ce dossier.',
  'sc.dirFound': '{n} nouvelle(s) capture(s) trouvée(s).', 'sc.dirMany': '{all} nouvelles captures : les {n} plus récentes sont lues.',
  'sc.dirFail': 'Impossible de lire ce dossier. Choisissez-en un autre, ou utilisez le bouton « Importer des captures ».',
  'sc.fastTitle': 'Le plus rapide sur PC :',
  'sc.fastTip': 'dans le jeu, ouvrez la fiche d\'un héros (onglet Infos) et appuyez sur Win + Alt + Impr. écran (capture de la Xbox Game Bar, rangée dans Vidéos › Captures). Passez au héros suivant et recommencez, puis un clic sur « Nouvelles captures du dossier » lit tout. Pas besoin de vidéo.',
  'sc.noExport': 'Pourquoi des captures ? Kabam ne propose ni export ni API pour lire votre compte, et ses conditions d\'utilisation interdisent les outils qui lisent le jeu à votre place. Les captures restent le moyen sûr.',
  'rp.tagLater': 'remplaçable',
  'rp.questKeep': 'Jamais proposés ici : {list}, le groupe de votre prochaine quête ({quest}).',
  'up.inQuest': 'prochaine quête', 'na.quest': 'Ce héros fait partie du groupe de votre prochaine quête.',
  'na.also': 'Aussi rentable', 'na.whyAlso': 'Gain estimé {gain} : la meilleure amélioration en dehors de la quête.',
});
addMessages('en', {
  'sc.dirBtn': 'New screenshots from folder',
  'sc.dirFirst': 'On PC: pick your screenshots folder once (often Videos › Captures). After that, one click reads only the new ones.',
  'sc.dirInfo': 'Folder "{name}"', 'sc.dirLast': 'last screenshot read: {date}', 'sc.dirChange': 'Change folder',
  'sc.dirReading': 'Reading the folder…',
  'sc.dirNone': 'No new screenshot since {date}.', 'sc.dirEmpty': 'No image in this folder.',
  'sc.dirFound': '{n} new screenshot(s) found.', 'sc.dirMany': '{all} new screenshots: the {n} most recent are read.',
  'sc.dirFail': 'This folder cannot be read. Pick another one, or use the "Import screenshots" button.',
  'sc.fastTitle': 'Fastest on PC:',
  'sc.fastTip': 'in the game, open a hero\'s sheet (Info tab) and press Win + Alt + Print Screen (Xbox Game Bar screenshot, saved in Videos › Captures). Go to the next hero and repeat, then one click on "New screenshots from folder" reads them all. No video needed.',
  'sc.noExport': 'Why screenshots? Kabam offers no export or API to read your account, and its terms of service forbid tools that read the game for you. Screenshots remain the safe way.',
  'rp.tagLater': 'replaceable',
  'rp.questKeep': 'Never suggested here: {list}, the group for your next quest ({quest}).',
  'up.inQuest': 'next quest', 'na.quest': 'This hero is in the group for your next quest.',
  'na.also': 'Also worthwhile', 'na.whyAlso': 'Estimated gain {gain}: the best upgrade outside the quest plan.',
});
