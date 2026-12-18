// Textes du Parangon (v26.11) : niveau Parangon des héros et champions, 5e compétence (FR + EN).
import { addMessages } from './i18n.js';

addMessages('fr', {
  'pg.level': 'Niveau Parangon (0-50)',
  'pg.needLv50': 'Le Parangon s\'ouvre au niveau 50 (héros promu Titan).',
  'pg.left': 'Encore {n} niveaux et environ {xp} M d\'XP pour Parangon 50, qui débloque la 5e compétence.',
  'pg.unlocked': 'Parangon 50 : 5e emplacement de compétence débloqué.',
  'pg.tooMany': 'Ce héros a 5 compétences : seules les 4 premières seront gardées sous Parangon 50.',
  'up.k.paragon': 'Parangon',
  'up.d.paragon': 'Monter au Parangon 50 (encore {n} niveaux, ≈ {xp} M d\'XP) pour ajouter une 5e compétence : {to}',
  'up.d.paragon5': 'Ajouter la 5e compétence (Parangon 50) : {to}',
  'ch.paragon': 'Parangon',
});

addMessages('en', {
  'pg.level': 'Paragon level (0-50)',
  'pg.needLv50': 'Paragon opens at level 50 (Titan-promoted hero).',
  'pg.left': '{n} more levels and about {xp} M XP to Paragon 50, which unlocks the 5th skill.',
  'pg.unlocked': 'Paragon 50: 5th skill slot unlocked.',
  'pg.tooMany': 'This hero has 5 skills: only the first 4 are kept below Paragon 50.',
  'up.k.paragon': 'Paragon',
  'up.d.paragon': 'Reach Paragon 50 ({n} more levels, ≈ {xp} M XP) to add a 5th skill: {to}',
  'up.d.paragon5': 'Add the 5th skill (Paragon 50): {to}',
  'ch.paragon': 'Paragon',
});
