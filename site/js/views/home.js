// Vue « Accueil » (#/home) : en un coup d'œil, ce qu'il faut faire maintenant.
// 1. vos données sont-elles à jour ? 2. la prochaine quête à passer et quoi améliorer pour elle ;
// 3. la meilleure amélioration en dehors de ce plan ; 4. la Flash Quest du week-end.
import { D } from '../data.js';
import { t, getLang } from '../i18n.js';
import { h } from '../dom.js';
import * as store from '../store.js';
import { nextActionCard, slotKey } from './upgrades.js';
import { objectiveCard } from './objective-card.js';
import { nextObjective } from '../objective.js';
import { progress, trackedItems } from '../collection.js';

const DAY = 864e5;
const STALE_DAYS = 14; // au-delà, on propose d'importer de nouvelles captures

// Flash Quests de fin de jeu (26.11) : Paragon Dungeon et Nullysium en alternance, un week-end sur deux.
// Point de départ : premier Paragon Dungeon le samedi 14 novembre 2026 (notes de version 26.11).
const PD_FIRST = Date.UTC(2026, 10, 14);
const WEEK = 7 * DAY;
function flashWeekends(now = Date.now()) {
  // Samedi du week-end en cours (vendredi → dimanche) ou du prochain.
  const k = Math.max(0, Math.ceil((now - PD_FIRST - 2 * DAY) / WEEK));
  const sat = PD_FIRST + k * WEEK;
  const isPd = (x) => Math.round((x - PD_FIRST) / WEEK) % 2 === 0;
  const nextPd = isPd(sat) ? sat : sat + WEEK;
  return { sat, cur: isPd(sat) ? 'pd' : 'nul', nextPd };
}
const dayTxt = (ts) => new Date(ts).toLocaleDateString(getLang() === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });

function weekCard() {
  const w = flashWeekends();
  return h('section', { class: 'card week-card' }, h('h2', {}, '📅 ', t('wk.title')),
    h('ul', { class: 'small' },
      h('li', {}, t('wk.flash', { date: dayTxt(w.sat), name: t(`wk.${w.cur}`) })),
      w.cur === 'pd' ? null : h('li', {}, t('wk.nextPd', { date: dayTxt(w.nextPd) }), ' ', h('a', { href: '#/teams?pd=Easy' }, t('wk.prepare')))),
    h('p', { class: 'small muted' }, t('wk.note')));
}

const ago = (days) => (days <= 0 ? t('hm.today') : days === 1 ? t('hm.yesterday') : t('hm.daysAgo', { n: days }));

export function render(root) {
  const heroes = store.listHeroes().filter((x) => D.classById.has(x.classId));
  root.append(h('h1', {}, t('hm.title')));
  if (!heroes.length) {
    root.append(h('section', { class: 'card next-action' }, h('p', {}, t('hm.empty')),
      h('p', { class: 'actions' }, h('a', { class: 'button', href: '#/scan' }, '📷 ', t('hm.import')))));
    return;
  }
  // Date des données : dernier héros modifié sur cet appareil, ou date du fichier tenu par Claude
  // (ses héros portent updatedAt = 1 pour que les modifications faites ici gardent la priorité).
  const perso = Date.parse(store.getPref('persoAt', '')) || 0;
  const last = Math.max(perso, ...heroes.map((x) => (x.updatedAt > 1e12 ? x.updatedAt : 0)));
  const days = last ? Math.max(0, Math.floor((Date.now() - last) / DAY)) : 0;
  const col = progress(trackedItems(!!store.getPref('colPaid', false)));
  const status = h('p', { class: 'home-status small' },
    h('a', { href: '#/scan' }, t('hm.heroes', { n: heroes.length })), ' · ',
    h('a', { href: '#/champions' }, t('hm.champs', { n: store.listChampions().length })), ' · ',
    h('a', { href: '#/collection' }, t('hm.col', { done: col.done, total: col.total })), ' · ',
    last ? h('span', {}, t('hm.updated', { when: ago(days) })) : null);
  const stale = last && days >= STALE_DAYS ? h('div', { class: 'note home-stale' }, h('p', {}, t('hm.stale', { n: days })),
    h('a', { class: 'btn-small', href: '#/scan' }, '📷 ', t('hm.import'))) : '';
  // Les deux cartes sont calculées après l'affichage (une à deux secondes sur téléphone).
  // La prochaine quête passe en premier : c'est elle qui fait progresser (nouvelle zone, meilleurs composants).
  // La carte d'amélioration propose alors la meilleure amélioration EN DEHORS du plan de la quête (pas de doublon).
  const next = h('div', {}, h('section', { class: 'card next-action' }, h('p', { class: 'muted small' }, t('hm.computing'))));
  setTimeout(() => {
    if (!next.isConnected) return;
    let skip = new Set();
    try { const o = nextObjective(heroes, 4); if (o && o.steps && o.steps.length) skip = new Set(o.steps.map((s) => slotKey(s.u))); } catch (e) { console.error(e); }
    next.replaceChildren(nextActionCard(heroes, null, { skip }) || '');
  }, 30);
  root.append(status, stale, objectiveCard(heroes) || '', next, weekCard());
}
