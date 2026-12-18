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
