// Chargement des JSON + index. Chemins relatifs (compatible GitHub Pages en sous-chemin).
const FILES = ['meta', 'classes', 'items', 'skills', 'enchantments', 'champions', 'quests', 'heroLevels', 'bis', 'icons', 'tower', 'modifiers', 'questcaps'];

export const D = {};

export async function loadData() {
  const out = await Promise.all(FILES.map(async (n) => {
    const url = new URL(`../data/${n}.json`, import.meta.url);
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${n}.json: HTTP ${r.status}`);
    return r.json();
  }));
  FILES.forEach((n, i) => { D[n] = out[i]; });
  buildIndex();
  return D;
}

function buildIndex() {
  D.classById = new Map(D.classes.map((c) => [c.id, c]));
  D.classByName = new Map(D.classes.map((c) => [c.name, c]));
  D.baseClasses = D.classes.filter((c) => !c.promotionOf);
  D.itemByName = new Map(D.items.map((i) => [i.name, i]));
  D.championByName = new Map(D.champions.map((c) => [c.name, c]));
  D.bisByClassId = new Map(D.bis.heroes.map((b) => [b.id, b]));
  // Esprits intégrés à certains objets (ex. « Mundra's Spirit » des objets de Mundra) : absents de la
  // liste des enchantements du sheet, on les ajoute pour pouvoir les choisir et les afficher.
  for (const it of D.items) {
    if (it.builtInSpirit && !D.enchantments.some((e) => e.name === it.builtInSpirit)) D.enchantments.push({ name: it.builtInSpirit, type: 'Spirit', builtIn: true });
  }
  D.enchantByName = new Map(D.enchantments.map((e) => [e.name, e]));
  // Niveaux 1-50 (palier d'objet max) puis, depuis la v26.11, niveaux Parangon 1-50 (XP seulement).
  const base = D.heroLevels.filter((l) => !l.paragon && l.maxTier > 0 && l.maxTier <= 30);
  D.maxTierByLevel = new Map(base.map((l) => [l.level, l.maxTier]));
  D.maxLevel = base.length ? Math.max(...base.map((l) => l.level)) : 50;
  D.paragonXp = D.heroLevels.filter((l) => l.paragon).sort((a, b) => a.paragon - b.paragon).map((l) => l.xp || 0);
  D.maxParagon = D.paragonXp.length || 50;
  D.questcapByName = new Map(D.questcaps.areas.map((a) => [a.name.toLowerCase(), a]));
  D.questByLowerName = new Map(D.quests.map((q) => [q.name.toLowerCase(), q]));
  D.maxItemTier = Math.max(...D.items.map((i) => i.tier));
  // Compétences regroupées par famille+type : { key, family, type, tiers: Map(tier -> skill) }
  const fam = new Map();
  for (const s of D.skills) {
    const key = `${s.type}|${s.family}`;
    if (!fam.has(key)) fam.set(key, { key, family: s.family, type: s.type, classes: s.classes, tiers: new Map() });
    const f = fam.get(key);
    f.tiers.set(s.tier, s);
    for (const c of s.classes) if (!f.classes.includes(c)) f.classes = [...f.classes, c];
  }
  D.families = [...fam.values()];
  D.familyByKey = fam;
}

/** Famille de compétence de héros par nom (type Hero, sinon Innate). */
export const findFamily = (name) => D.familyByKey.get(`Hero|${name}`) || D.familyByKey.get(`Innate|${name}`) || null;

/** Une classe est-elle de type "héros" valide pour cet objet ? (exclut Familiar/Aurasong) */
export const CHAMPION_TYPES = new Set(['Familiar', 'Aurasong']);

// ---- Images officielles (data/icons.json). Chemins relatifs au dossier du site ; null si absent. ----
const ic = (group, key) => (D.icons && D.icons[group] && D.icons[group][key]) || null;
const UI_NAME = { Normal: 'common', Superior: 'uncommon', Flawless: 'flawless', Epic: 'epic', Legendary: 'legendary' };

/** Image d'un objet (objet de données ou {name,type}), sinon icône de son type. */
export const itemIcon = (item) => (item ? ic('items', item.name) || ic('types', item.type) : null);
export const typeIcon = (type) => ic('types', type);
export const skillIcon = (name) => ic('skills', name);
export const classIcon = (name) => ic('classes', name);
export const champIcon = (name) => ic('champions', name) || ic('champions', String(name).replace(/ \(.*\)$/, ''));
export const elemIcon = (el) => ic('elements', el);
export const statIcon = (key) => ic('stats', key);
export const qualityIcon = (q) => ic('quality', UI_NAME[q] || String(q).toLowerCase());
export const questIcon = (name) => ic('quests', name);
export const uiIcon = (key) => ic('ui', key);

/** Applique à une case d'équipement l'esprit / l'élément intégrés à l'objet (non modifiables en jeu). */
export function applyBuiltIns(g) {
  const it = g && D.itemByName.get(g.item);
  if (!it) return g;
  if (it.builtInSpirit) g.spirit = it.builtInSpirit;
  if (it.builtInElement) g.element = it.builtInElement;
  return g;
}

const ROMAN_T = ['', 'I', 'II', 'III', 'IV', 'V'];
/** Nom affiché dans le jeu pour une compétence à un palier (ex. Double Cast IV = « Penta Cast »). */
export function skillGameName(family, tier) {
  const f = findFamily(family);
  const sk = f && (f.tiers.get(tier) || f.tiers.get(Math.max(...f.tiers.keys())));
  return sk ? sk.name : family;
}
/** Libellé complet : « Penta Cast (Double Cast IV) » — le nom du jeu d'abord, la famille du site entre parenthèses. */
export function skillLabel(family, tier) {
  const n = skillGameName(family, tier);
  const r = ROMAN_T[tier] || tier || '';
  return n && n !== family ? `${n} (${family} ${r})`.trim() : `${family} ${r}`.trim();
}
/** Tous les noms (famille + noms de palier) → famille, pour retrouver une compétence tapée avec le nom du jeu. */
export function skillAliases(fams) {
  const m = new Map();
  for (const f of fams) { m.set(f.family.toLowerCase(), f); for (const sk of f.tiers.values()) m.set(sk.name.toLowerCase(), f); }
  return m;
}
