// Prochain objectif : la première quête (zone + difficulté, de la plus facile à la plus dure) que votre meilleur
// groupe ne passe pas encore, ce qui bloque (survie ou dégâts, seuil de DEF du tank), et les améliorations qui
// suffisent à la passer, choisies une à une (la plus utile pour cette quête à chaque étape).
// Calcul indicatif, avec le même moteur que les équipes proposées (tower-calc.js).
import { D } from './data.js';
import { heroCandidate, championCandidates, combineModifiers, recommend, evaluateParty, thresholdReached } from './tower-calc.js';
import { bossLevels, SAFE } from './roster-plan.js';
import { estimateStats } from './hero.js';
import { heroUpgrades } from './upgrades.js';
import { listChampions } from './store.js';

const FX = combineModifiers([]);
const POOL = 14;
const MAX_STEPS = 6;
const DIFFS = ['Easy', 'Medium', 'Hard', 'Extreme'];
// Améliorations qui changent les stats (les éléments et esprits jouent hors stats : pas comptés ici).
const KINDS = new Set(['item', 'quality', 'skill', 'skillSwap']);
const optsFor = (L) => (L.barrier ? { barrier: L.barrier, elemFocus: true, safe: SAFE, pool: POOL } : { safe: SAFE, pool: POOL });

/** Meilleur groupe (héros + au plus un champion, de l'élément de la barrière s'il y en a une) pour un niveau de quête. */
export function bestFor(cands, heroes, size, L) {
  const champs = championCandidates(listChampions(), heroes, L.barrier ? (c) => c.element === L.barrier : () => true);
  return recommend([...cands, ...champs], size, L.mob, FX, optsFor(L), 1)[0] || null;
}
const passes = (res) => !!res && res.ev.ratio >= SAFE;

/** Applique une amélioration (heroUpgrades) à une copie du héros. */
export function applyUpgrade(hero, u) {
  const h2 = { ...hero, gear: hero.gear.map((g) => ({ ...g })), skills: hero.skills.map((s) => ({ ...s })) };
  if (u.kind === 'quality') h2.gear[u.slot].quality = u.to;
  else if (u.kind === 'item') { h2.gear[u.slot].item = u.to; if (u.toQuality) h2.gear[u.slot].quality = u.toQuality; }
  else if (u.kind === 'skill') h2.skills[u.slot].tier = u.to;
  else if (u.kind === 'skillSwap') h2.skills[u.slot] = { family: u.to, tier: u.toTier };
  return h2;
}

/** Candidat d'un héros modifié : stats réelles + écart d'estimation (même principe que le gain des améliorations). */
function candidateAfter(orig, mutated) {
  const c = heroCandidate(orig);
  const e1 = estimateStats(orig), e2 = estimateStats(mutated);
  const out = { ...c, hero: mutated };
  for (const k of ['atk', 'def', 'hp', 'eva', 'crit', 'critDmg']) out[k] = Math.max(0, (c[k] || 0) + ((e2[k] || 0) - (e1[k] || 0)));
  return out;
}

const score = (ev) => Math.min(ev.ratio, SAFE) * 1e6 + Math.min(ev.dps, 1e6) / 1e6;

/**
 * @returns {null | {level, prev, newArea, near:[{level, ratio}], res, diag, steps:[{u, ratio}], reached:boolean, done:boolean}}
 *  done = tous les niveaux connus sont passés.
 */
// Mémoire du dernier calcul : l'accueil, le plan et la page « À remplacer » le demandent tous les trois.
const memo = { key: '', out: null };
const sigOf = (heroes, size) => JSON.stringify([size, listChampions(), heroes.map((x) => [x.id, x.classId, x.level, x.paragon || 0, x.stats, x.gear, x.skills, x.seeds || null])]);

export function nextObjective(heroes, size = 4) {
  if (!heroes.length) return null;
  const key = sigOf(heroes, size);
  if (memo.key === key) return memo.out;
  const out = computeObjective(heroes, size);
  memo.key = key; memo.out = out;
  return out;
}

/**
 * Héros du groupe de la prochaine quête : le plan les compte comme des héros d'équipe et la page
 * « À remplacer » ne les propose jamais (on ne remplace pas un héros qu'on vient de vous faire améliorer).
 * @returns {{ids: Set<string>, names: string[], label: string}}
 */
export function questGroup(heroes) {
  try {
    const o = nextObjective(heroes, 4);
    const ms = o && o.res ? o.res.members.filter((m) => m.hero && !m.recruit) : [];
    return { ids: new Set(ms.map((m) => m.hero.id)), names: ms.map((m) => m.hero.name), level: o && o.level ? o.level : null };
  } catch (e) { console.error(e); return { ids: new Set(), names: [], level: null }; }
}

function computeObjective(heroes, size) {
  const levels = bossLevels();
  if (!levels.length) return null;
  const cands = heroes.map(heroCandidate);
  const byKey = new Map(levels.map((L) => [`${L.name}|${L.difficulty}`, L]));
  const memo = new Map();
  const run = (L) => { const k = `${L.name}|${L.difficulty}`; if (!memo.has(k)) memo.set(k, bestFor(cands, heroes, size, L)); return memo.get(k); };
  // Zones dans l'ordre du jeu. Objectif principal : la première zone dont le niveau Facile ne passe pas (avancer).
  // À côté : dans les zones déjà ouvertes, la plus petite difficulté pas encore passée (les plus proches d'abord).
  let frontier = null, last = null;
  const open = [];
  for (const area of (D.questcaps && D.questcaps.areas) || []) {
    const lv = DIFFS.map((d) => byKey.get(`${area.name}|${d}`)).filter(Boolean);
    if (!lv.length) continue;
    if (!passes(run(lv[0]))) { frontier = lv[0]; break; }
    let fail = null, passed = lv[0];
    for (let k = lv.length - 1; k >= 1; k--) { if (passes(run(lv[k]))) { passed = lv[k]; break; } fail = lv[k]; }
    last = passed;
    if (fail) open.push({ level: fail, ratio: run(fail) ? run(fail).ev.ratio : 0 });
  }
  open.sort((x, y) => y.ratio - x.ratio);
  if (!frontier && !open.length) return { done: true };
  const L = frontier || open.shift().level;
  const res = run(L);
  const near = open.slice(0, 3);
  if (!res) return { level: L, prev: last, newArea: !!frontier, near, res: null, diag: null, steps: [], reached: false };

  // Diagnostic : qui tombe en premier, dégâts manquants, seuil de DEF du tank.
  const ev = res.ev;
  const weakest = ev.rows.reduce((a, r) => (r.turnsAlive < a.turnsAlive ? r : a), ev.rows[0]);
  const caps = L.mob.caps;
  const tank = ev.tank;
  const reached = thresholdReached(tank.def, caps);
  const nextCap = reached < 50 ? { pct: 50, def: caps.c50 } : reached < 70 ? { pct: 70, def: caps.c70 } : reached < 75 ? { pct: 75, def: caps.c75 } : null;
  const diag = {
    ratio: ev.ratio, survive: ev.survive, turnsToKill: ev.turnsToKill, tight: ev.survive >= ev.turnsToKill,
    dmgNeed: Number.isFinite(ev.turnsToKill) && ev.survive > 0 ? Math.max(0, (ev.turnsToKill * SAFE) / ev.survive - 1) : null,
    weakest: { name: weakest.m.label, turns: weakest.turnsAlive },
    tank: { name: tank.m.label, def: tank.def, reached, next: nextCap ? { pct: nextCap.pct, missing: Math.max(0, nextCap.def - tank.def) } : null },
  };

  // Plan : améliorations des héros de ce groupe, ajoutées une à une tant que le groupe ne passe pas.
  const members = res.members.slice();
  const pool = [];
  for (const m of members) if (m.hero && !m.recruit) for (const u of heroUpgrades(m.hero)) if (KINDS.has(u.kind)) pool.push(u);
  const state = new Map(); // id du héros -> héros modifié
  const used = new Set();
  const cur = () => members.map((m) => (m.hero && state.has(m.hero.id) ? candidateAfter(m.hero, state.get(m.hero.id)) : m));
  let curEv = evaluateParty(cur(), L.mob, FX, optsFor(L));
  const steps = [];
  for (let s = 0; s < MAX_STEPS && curEv.ratio < SAFE; s++) {
    let best = null;
    for (const u of pool) {
      const key = `${u.hero.id}|${u.kind === 'quality' || u.kind === 'item' ? 'g' : 's'}${u.slot}`;
      if (used.has(key)) continue;
      const base = state.get(u.hero.id) || u.hero;
      if (u.kind === 'skill' && base.skills[u.slot] && base.skills[u.slot].family !== u.item) continue;
      const h2 = applyUpgrade(base, u);
      const party = members.map((m) => (m.hero && m.hero.id === u.hero.id ? candidateAfter(m.hero, h2)
        : m.hero && state.has(m.hero.id) ? candidateAfter(m.hero, state.get(m.hero.id)) : m));
      const e2 = evaluateParty(party, L.mob, FX, optsFor(L));
      const v = (score(e2) - score(curEv)) / u.effort;
      if (v > 0 && (!best || v > best.v)) best = { u, key, h2, e2, v };
    }
    if (!best) break;
    used.add(best.key); state.set(best.u.hero.id, best.h2); curEv = best.e2;
    steps.push({ u: best.u, ratio: curEv.ratio });
  }
  return { level: L, prev: last, newArea: !!frontier, near, res, diag, steps, reached: curEv.ratio >= SAFE, done: false };
}
