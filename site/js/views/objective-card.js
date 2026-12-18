// Carte « Prochain objectif » (pages Équipes proposées et Plan) : quête à passer, ce qui bloque, quoi faire.
import { elemIcon } from '../data.js';
import { t } from '../i18n.js';
import { h, icon, fmt } from '../dom.js';
import { nextObjective } from '../objective.js';
import { describe } from './upgrades.js';

const diffName = (d) => t(`obj.diff.${d}`) || d;
const elName = (el) => t('tm.el.' + el);
const turns = (x) => (Number.isFinite(x) ? fmt(x, x < 10 ? 1 : 0) : '∞');

/** Carte calculée après l'affichage de la page (le calcul prend une à deux secondes sur téléphone). */
export function objectiveCard(heroes, size = 4) {
  if (!heroes.length) return null;
  const sec = h('section', { class: 'card objective', 'aria-live': 'polite' }, h('h2', {}, '🎯 ', t('obj.title')), h('p', { class: 'muted small' }, t('obj.computing')));
  setTimeout(() => {
    let o = null;
    try { o = nextObjective(heroes, size); } catch (e) { console.error(e); }
    if (!o) { sec.remove(); return; }
    sec.replaceChildren(...fill(o).childNodes);
  }, 30);
  return sec;
}

function fill(o) {
  const sec = h('section', {});
  if (o.done) { sec.append(h('h2', {}, t('obj.title')), h('p', {}, t('obj.allDone'))); return sec; }
  const L = o.level;
  sec.append(h('h2', { class: 'with-ico-h' }, '🎯 ', t('obj.title'), ' : ', h('span', {}, `${L.name} — ${diffName(L.difficulty)}`)),
    L.barrier ? h('p', { class: 'small' }, h('span', { class: 'with-ico' }, icon(elemIcon(L.barrier), { size: 20 }), t('obj.barrier', { el: elName(L.barrier) }))) : null,
    h('p', { class: 'small muted' }, o.newArea ? t('obj.newArea') : t('obj.oldArea'), o.prev ? ' ' + t('obj.prev', { boss: o.prev.name, diff: diffName(o.prev.difficulty) }) : ''));
  const nearBox = () => (o.near && o.near.length ? h('div', {}, h('p', { class: 'small' }, h('strong', {}, t('obj.near'))),
    h('ul', { class: 'small' }, o.near.map((x) => h('li', {}, `${x.level.name} — ${diffName(x.level.difficulty)}`, x.level.barrier ? ` (${elName(x.level.barrier)})` : '', ' · ', t('obj.margin', { r: fmt(x.ratio, 2) }))))) : null);
  if (!o.res) { sec.append(h('p', {}, t('obj.noTeam'))); return sec; }
  const d = o.diag;
  sec.append(h('p', {}, h('strong', {}, t('obj.team')), ' ', o.res.members.map((m) => m.label).join(', ')));
  const why = h('ul', { class: 'small' },
    h('li', {}, t(d.tight ? 'obj.whyTight' : 'obj.why', { who: d.weakest.name, n: turns(d.weakest.turns), k: turns(d.turnsToKill) })),
    d.dmgNeed != null ? h('li', {}, t('obj.dmg', { p: fmt(d.dmgNeed * 100, 0) })) : null,
    d.tank.next ? h('li', {}, t('obj.tank', { who: d.tank.name, def: fmt(Math.round(d.tank.def)), miss: fmt(Math.round(d.tank.next.missing)), pct: d.tank.next.pct }))
      : h('li', {}, t('obj.tankMax', { who: d.tank.name })));
  sec.append(h('p', { class: 'small' }, h('strong', {}, t('obj.whyTitle'))), why);
  if (o.steps.length) {
    sec.append(h('p', {}, h('strong', {}, t(o.reached ? (o.steps.length === 1 ? 'obj.stepsOk1' : 'obj.stepsOk') : 'obj.steps', { n: o.steps.length }))),
      h('ol', { class: 'plan-list' }, o.steps.map((s) => h('li', {}, h('a', { href: `#/roster?edit=${s.u.hero.id}` }, h('strong', {}, s.u.hero.name)), ` — ${describe(s.u)}`))));
  }
  if (!o.reached) sec.append(h('p', { class: 'small' }, t(o.steps.length ? 'obj.notEnough' : 'obj.noSteps'), ' ', h('a', { href: '#/replace' }, t('obj.goReplace'))));
  sec.append(nearBox() || '', h('p', { class: 'small muted' }, t('obj.note')));
  return sec;
}
