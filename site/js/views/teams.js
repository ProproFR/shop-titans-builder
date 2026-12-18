// Vue « Équipes proposées » (#/teams) : à partir des héros enregistrés, meilleur groupe pour chaque élément
// (barrière des boss) + meilleur groupe général. Les héros sont désignés par leur nom (pas seulement leur classe).
import { D, champIcon, classIcon, elemIcon } from '../data.js';
import { t } from '../i18n.js';
import { h, clear, icon, fmt, pct, select } from '../dom.js';
import { combineModifiers, heroCandidate, explain } from '../tower-calc.js';
import { teamTarget, runTeam } from '../roster-plan.js';
import * as store from '../store.js';
import { levelLabel } from '../hero.js';
import { rankUpgrades } from '../upgrades.js';
import { describe as describeUp, pctTxt } from './upgrades.js';
import { howTo } from './tabs.js';

const ELEMS = ['Fire', 'Water', 'Air', 'Earth', 'Light', 'Dark'];
// Flash Quest « Paragon Dungeon » (26.11, ST Central) : barrière selon la difficulté, −50 % de critique,
// −90 % d'esquive, coups critiques garantis du boss ; il faut 2 héros pour briser la barrière.
const PD = { Easy: 'Light', Medium: 'Fire', Hard: 'Air', Extreme: 'Earth' };
const PD_URL = 'https://st-central.net/paragon-dungeon-guide/';
const elName = (el) => t('tm.el.' + el);
// Les groupes sont comparés face à un vrai boss de quête adapté à vos héros (roster-plan.js : teamTarget) :
// ça sert à comparer des groupes entre eux, pas à prédire un combat précis.

const fmtV = (v) => (typeof v === 'number' ? fmt(v, Number.isInteger(v) ? 0 : 1) : v);

function memberLine(m, el) {
  if (m.kind === 'champion') {
    return h('li', { class: 'team-member' }, h('span', { class: 'with-ico' }, icon(champIcon(m.label), { size: 40, cls: 'portrait' }),
      h('span', {}, h('strong', {}, m.label), ' ', h('span', { class: 'muted small' }, m.owned ? t('tm.champOwned', { lvl: m.level ?? '?', pw: fmt(m.power) }) : t('tm.champSuggested')))));
  }
  const hero = m.hero;
  const elOk = el && (m.classElement === el || (m.gearElements || []).includes(el));
  return h('li', { class: 'team-member' },
    h('div', { class: 'with-ico' }, icon(classIcon(m.cls.name), { size: 40, cls: 'portrait' }),
      h('span', {}, h('strong', {}, hero.name), ' ', h('span', { class: 'muted small' }, `${m.cls.name} · ${t('ro.level')} ${levelLabel(hero)}`),
        el ? h('span', { class: `tag ${elOk ? 'tag-ok' : 'tag-est'}` }, elOk ? t('tm.elemOk', { el: elName(el) }) : t('tm.elemNo', { el: elName(el) })) : null)),
    h('p', { class: 'small muted' }, statsTxt(m)));
}

const statsTxt = (m) => `HP ${fmt(m.hp)} · ATK ${fmt(m.atk)} · DEF ${fmt(m.def)} · EVA ${pct(m.eva, 0)}${m.crit != null ? ` · CRIT ${pct(m.crit, 0)}` : ''}${m.estimated ? ` (${t('ro.estimated')})` : ''}`;

/** Membre en vignette (vue d'ensemble) : portrait, nom, classe ; « pas Feu » si l'élément manque. */
function lineupMember(m, el) {
  if (m.kind === 'champion') {
    return h('li', { class: 'lu-member' }, icon(champIcon(m.label), { size: 48, cls: 'portrait' }),
      h('span', { class: 'lu-name' }, m.label), h('span', { class: 'lu-sub muted' }, m.owned ? t('tm.champShort') : t('tm.champSuggestedShort')));
  }
  const elOk = !el || m.classElement === el || (m.gearElements || []).includes(el);
  return h('li', { class: 'lu-member' }, h('a', { href: `#/roster?edit=${m.hero.id}`, title: `${m.hero.name} · ${m.cls.name} · ${t('ro.level')} ${levelLabel(m.hero)}` },
    icon(classIcon(m.cls.name), { size: 48, cls: 'portrait' }), h('span', { class: 'lu-name' }, m.hero.name), h('span', { class: 'lu-sub muted' }, m.cls.name)),
  elOk ? null : h('span', { class: 'tag tag-est lu-tag' }, t('tm.elemNo', { el: elName(el) })));
}

/** Carte compacte d'un groupe : 4 ou 5 vignettes ; le détail (stats, raisons) est replié. */
function lineupCard(title, ico, res, size, el, opts = {}) {
  const fx = combineModifiers([]);
  const sec = h('section', { class: `card team-card lineup${opts.weak ? ' team-weak' : ''}` }, h('h2', { class: 'with-ico-h' }, ico ? icon(ico, { size: 30 }) : null, title,
    opts.weak ? h('span', { class: 'tag tag-est' }, t('tm.weakTag')) : null));
  if (!res) { sec.append(h('p', { class: 'muted' }, t('tm.noResult'))); return sec; }
  sec.append(h('ul', { class: 'lu-list', style: `--n:${Math.max(4, res.members.length)}` }, res.members.map((m) => lineupMember(m, el))));
  if (res.members.length < size) sec.append(h('p', { class: 'warn small' }, t('tw.smallParty', { n: res.members.length, total: size })));
  if (opts.fix) sec.append(h('p', { class: 'team-fix small' }, h('strong', {}, t('tm.fix')), ' ', h('a', { href: `#/roster?edit=${opts.fix.hero.id}` }, opts.fix.hero.name), ` — ${describeUp(opts.fix)} (${pctTxt(opts.fix.gain)})`));
  sec.append(h('details', { class: 'small' }, h('summary', {}, t('tm.why')),
    h('ul', {}, res.members.filter((m) => m.kind !== 'champion').map((m) => h('li', {}, h('strong', {}, m.hero.name), ` : ${statsTxt(m)}`))),
    h('ul', {}, explain(res, fx).map((x) => h('li', {}, t(x.k, Object.fromEntries(Object.entries(x.v).map(([k, v]) => [k, fmtV(v)])))))),
    h('p', { class: 'muted' }, t('tm.score', { score: res.ev.ratio >= 10 ? '≥ 10' : fmt(res.ev.ratio, 2) }))));
  return sec;
}

function teamCard(title, ico, res, size, el, opts = {}) {
  const fx = combineModifiers([]);
  const sec = h('section', { class: `card team-card${opts.weak ? ' team-weak' : ''}` }, h('h2', { class: 'with-ico-h' }, ico ? icon(ico, { size: 36 }) : null, title,
    opts.weak ? h('span', { class: 'tag tag-est' }, t('tm.weakTag')) : null));
  if (!res) { sec.append(h('p', { class: 'muted' }, t('tm.noResult'))); return sec; }
  // Point faible : l'amélioration (sur un héros de ce groupe) qui rapporte le plus.
  if (opts.fix) sec.append(h('p', { class: 'team-fix' }, h('strong', {}, t('tm.fix')), ' ', h('a', { href: `#/roster?edit=${opts.fix.hero.id}` }, opts.fix.hero.name), ` — ${describeUp(opts.fix)} (${pctTxt(opts.fix.gain)})`));
  sec.append(h('ol', { class: 'team-list' }, res.members.map((m) => memberLine(m, el))));
  if (res.members.length < size) sec.append(h('p', { class: 'warn small' }, t('tw.smallParty', { n: res.members.length, total: size })));
  sec.append(h('details', {}, h('summary', {}, t('tm.why')),
    h('ul', { class: 'small' }, explain(res, fx).map((x) => h('li', {}, t(x.k, Object.fromEntries(Object.entries(x.v).map(([k, v]) => [k, fmtV(v)])))))),
    h('p', { class: 'small muted' }, t('tm.score', { score: res.ev.ratio >= 10 ? '≥ 10' : fmt(res.ev.ratio, 2) }))));
  return sec;
}

export function render(root, ctx) {
  const size = ctx.params.get('n') === '5' ? 5 : 4;
  const heroes = store.listHeroes().filter((x) => D.classById.has(x.classId));
  const body = h('div', {});

  root.append(h('h1', {}, t('tm.title')), h('p', { class: 'lead' }, t('tm.intro')));
  if (!heroes.length) {
    root.append(h('p', {}, t('tm.noHeroes')), h('p', { class: 'actions' }, h('a', { class: 'button', href: '#/scan' }, t('tm.goImport'))));
    return;
  }
  const owned = store.listChampions();
  const target = teamTarget(heroes, size);

  // Réglages en une carte : taille du groupe, élément du boss, quête extrême, héros indisponibles.
  const busy = new Set(store.getPref('busyHeroes', []));
  const Q = { el: ctx.params.get('q') || '', extreme: store.getPref('questExtreme', false), pd: ctx.params.get('pd') || '' };
  if (!PD[Q.pd]) Q.pd = '';
  const elBtns = h('div', { class: 'q-group', role: 'group', 'aria-label': t('tm.questEl') }, ['', ...ELEMS].map((el) => h('button', { type: 'button', class: 'q-btn', 'aria-pressed': String(Q.el === el),
    onclick: () => { Q.el = el; draw(); elBtns.querySelectorAll('.q-btn').forEach((b, i) => b.setAttribute('aria-pressed', String(['', ...ELEMS][i] === el))); } },
    el ? h('span', { class: 'with-ico' }, icon(elemIcon(el), { size: 20 }), elName(el)) : t('tm.questAll'))));
  const busySum = h('summary', {}, t('tm.busyTitle', { n: busy.size }));
  const tools = h('section', { class: 'quest-tools card' },
    h('div', { class: 'q-group', role: 'group', 'aria-label': t('el.sizeAria') },
      [4, 5].map((n) => h('button', { type: 'button', class: 'q-btn', 'aria-pressed': String(size === n), onclick: () => { location.hash = n === 5 ? '#/teams?n=5' : '#/teams'; } }, t('el.size', { n })))),
    elBtns,
    h('div', { class: 'tools-row' },
      select({ label: t('pd.label'), id: 'pd-sel', value: Q.pd, options: [{ value: '', label: t('pd.none') }, ...Object.keys(PD).map((d) => ({ value: d, label: t('pd.opt', { d: t(`obj.diff.${d}`), el: elName(PD[d]) }) }))],
        onChange: (v) => { Q.pd = v; draw(); } })),
    h('div', { class: 'tools-row' },
      h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: Q.extreme, onchange: (e) => { Q.extreme = e.target.checked; store.setPref('questExtreme', Q.extreme); draw(); } }), ' ', t('tm.extreme')),
      h('details', {}, busySum, h('p', { class: 'small muted' }, t('tm.busyHint')),
        h('div', { class: 'chips' }, [...heroes].sort((a, b) => a.name.localeCompare(b.name)).map((x) => h('label', { class: 'chip-add chip-check' },
          h('input', { type: 'checkbox', checked: busy.has(x.id), onchange: (e) => { if (e.target.checked) busy.add(x.id); else busy.delete(x.id); store.setPref('busyHeroes', [...busy]); busySum.textContent = t('tm.busyTitle', { n: busy.size }); draw(); } }), x.name))))));
  root.append(tools,
    howTo(t('tm.howTitle'), h('p', {}, t('tm.disclaimer')),
      h('p', {}, t('tm.basedOn', { n: heroes.length }), ' ', owned.length ? t('tm.champsOwned', { n: owned.length }) : h('span', {}, t('tm.champsNone'), ' ', h('a', { href: '#/champions' }, t('tm.champsGo')))),
      target.name ? h('p', {}, t('tm.target', { boss: target.name, diff: target.difficulty })) : null),
    body);

  let ups = null; // classement des améliorations (calculé une fois)
  const draw = () => {
    clear(body);
    const avail = heroes.filter((x) => !busy.has(x.id));
    const pdEl = PD[Q.pd] || '';
    const cands = avail.map(heroCandidate)
      .map((c) => (pdEl ? { ...c, eva: (c.eva || 0) * 0.1, crit: (c.crit || 0) * 0.5 } : c))
      .map((c) => (Q.extreme || Q.pd === 'Extreme' ? { ...c, eva: Math.max(0, (c.eva || 0) - 0.2) } : c));
    const run = (el) => runTeam(cands, heroes, size, el, target.mob);
    // Quête précise : le détail de chaque membre (stats, élément).
    if (pdEl) {
      const res = run(pdEl);
      const breakers = res ? res.members.filter((m) => (m.kind === 'champion' ? m.classElement === pdEl : m.classElement === pdEl || (m.gearElements || []).includes(pdEl))).length : 0;
      const hasBjorn = res && res.members.some((m) => m.label === 'Bjorn');
      const need = hasBjorn ? 3 : 2;
      body.append(h('section', { class: `card next-action` }, h('div', { class: 'next-kicker' }, t('pd.title', { d: t(`obj.diff.${Q.pd}`) })),
        h('ul', { class: 'small' },
          h('li', {}, t('pd.barrier', { el: elName(pdEl) }), ' ', h('strong', { class: breakers >= need ? 'ok' : 'warn' }, t('pd.breakers', { n: breakers, need }))),
          h('li', {}, t('pd.malus')), h('li', {}, t('pd.tank')), hasBjorn ? h('li', {}, t('pd.bjorn')) : null),
        h('p', { class: 'small' }, h('a', { href: PD_URL, target: '_blank', rel: 'noopener noreferrer' }, t('pd.guide')))),
      teamCard(t('pd.team'), elemIcon(pdEl), res, size, pdEl));
      return;
    }
    if (Q.el) { body.append(teamCard(t('tm.questFor', { el: elName(Q.el) }), elemIcon(Q.el), run(Q.el), size, Q.el)); return; }
    body.append(lineupCard(t('tm.general'), null, run(''), size, null));
    // Groupes d'élément, puis repérage des 2 plus faibles (marge de survie la plus basse).
    const groups = ELEMS.map((el) => ({ el, res: run(el) }));
    const sorted = groups.filter((g) => g.res).sort((a, b) => a.res.ev.ratio - b.res.ev.ratio);
    const weak = new Set(sorted.slice(0, 2).map((g) => g.el));
    if (!ups) { try { ups = rankUpgrades(heroes); } catch { ups = []; } }
    const grid = h('div', { class: 'elem-grid lineup-grid' });
    for (const g of groups) {
      let fix = null;
      if (weak.has(g.el) && g.res) {
        const ids = new Set(g.res.members.filter((m) => m.hero).map((m) => m.hero.id));
        fix = ups.find((u) => ids.has(u.hero.id) && u.kind !== 'evaCap' && u.kind !== 'spirit') || null;
      }
      grid.append(lineupCard(t('tm.elemTitle', { el: elName(g.el) }), elemIcon(g.el), g.res, size, g.el, { weak: weak.has(g.el), fix }));
    }
    body.append(grid);
    body.append(h('p', { class: 'small' }, h('a', { href: '#/replace' + (size === 5 ? '?n=5' : '') }, t('rp.linkTeams'))));
  };
  draw();
}
