// Vue « Accueil » (#/home) : en un coup d'œil, ce qu'il faut faire maintenant.
// 1. vos données sont-elles à jour ? 2. la meilleure amélioration ; 3. la prochaine quête à passer.
import { D } from '../data.js';
import { t } from '../i18n.js';
import { h } from '../dom.js';
import * as store from '../store.js';
import { nextActionCard } from './upgrades.js';
import { objectiveCard } from './objective-card.js';
import { progress, trackedItems } from '../collection.js';

const DAY = 864e5;
const STALE_DAYS = 14; // au-delà, on propose d'importer de nouvelles captures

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
  const next = h('div', {}, h('section', { class: 'card next-action' }, h('p', { class: 'muted small' }, t('hm.computing'))));
  setTimeout(() => { if (next.isConnected) next.replaceChildren(nextActionCard(heroes) || ''); }, 30);
  root.append(status, stale, next, objectiveCard(heroes) || '');
}
