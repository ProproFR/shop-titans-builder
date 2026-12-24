// Vue « Améliorations prioritaires » (#/upgrades) : toutes les améliorations possibles de vos héros,
// classées par priorité (gain estimé × importance du héros ÷ effort).
import { D, classIcon, itemIcon, skillGameName, skillLabel } from '../data.js';
import { t } from '../i18n.js';
import { h, clear, icon, fmt, select, numberField } from '../dom.js';
import { rankUpgrades, seedPlan, planWeights } from '../upgrades.js';
import { qualityName, enchantLabel, spiritLabel } from '../i18n-names.js';
import * as store from '../store.js';
import { pageTabs, howTo } from './tabs.js';

const KINDS = ['item', 'quality', 'skill', 'skillSwap', 'paragon', 'element', 'spirit', 'evaCap'];
const ROMAN = ['', 'I', 'II', 'III', 'IV'];
export const pctTxt = (g) => `+${fmt(g * 100, g < 0.1 ? 1 : 0)} %`;
const enchLbl = (n) => { const e = D.enchantByName.get(n); return e ? enchantLabel(e) : n; };

/** Phrase décrivant l'amélioration. */
export function describe(u) {
  const slot = t('sc.slot', { n: u.slot + 1 });
  switch (u.kind) {
    case 'quality': return t('up.d.quality', { slot, item: u.item, from: qualityName(u.from), to: qualityName(u.to) });
    case 'item': return t(u.item ? 'up.d.item' : 'up.d.itemEmpty', { slot, item: u.item, to: u.to, tier: u.toTier }) + (u.toQuality ? ` ${t('up.d.knownQ', { q: qualityName(u.toQuality) })}` : '');
    case 'skill': return t('up.d.skill', { skill: skillLabel(u.item, u.from), to: `${skillGameName(u.item, u.to)} (${ROMAN[u.to] || u.to})` });
    case 'skillSwap': return t('up.d.skillSwap', { skill: skillLabel(u.item, (u.hero.skills[u.slot] || {}).tier), to: skillLabel(u.to, u.toTier) });
    case 'paragon': return u.five ? t('up.d.paragon5', { to: skillLabel(u.to, u.toTier) })
      : t('up.d.paragon', { n: (D.maxParagon || 50) - (u.paragon || 0), xp: fmt(Math.round((u.xpLeft || 0) / 1e6)), to: skillLabel(u.to, u.toTier) });
    case 'element': return t(u.from ? 'up.d.elementUp' : 'up.d.element', { slot, item: u.item, from: enchLbl(u.from), to: enchLbl(u.to) });
    case 'spirit': return t(u.to ? 'up.d.spirit' : 'up.d.spiritAny', { slot, item: u.item, to: spiritLabel(u.to) });
    case 'evaCap': return t('up.d.evaCap', { waste: u.waste });
    default: return '';
  }
}

/** Carte « À faire maintenant » : la meilleure amélioration, choisie par le site. */
/** Clé d'emplacement d'une amélioration (même règle que le plan de la prochaine quête). */
export const slotKey = (u) => `${u.hero.id}|${u.kind === 'quality' || u.kind === 'item' ? 'g' : 's'}${u.slot}`;

/**
 * Carte « À faire maintenant » : l'amélioration la plus rentable. Avec opts.skip (emplacements déjà dans le plan
 * de la prochaine quête), elle devient « Aussi rentable » : la meilleure en dehors de ce plan.
 */
export function nextActionCard(heroes, all = null, opts = {}) {
  const skip = opts.skip || new Set();
  const list = (all || rankUpgrades(heroes)).filter((u) => u.kind !== 'evaCap' && !skip.has(slotKey(u)));
  if (!list.length) return null;
  // On investit d'abord dans un héros qui joue dans un groupe (les autres sont des candidats au remplacement).
  const u = list.find((x) => x.weight >= 1 && x.recent == null) || list[0];
  const also = skip.size > 0;
  return h('section', { class: 'card next-action', 'aria-label': t(also ? 'na.also' : 'na.title') },
    h('div', { class: 'next-kicker' }, t(also ? 'na.also' : 'na.title')),
    h('div', { class: 'with-ico next-body' }, icon(classIcon(u.cls.name), { size: 48, cls: 'portrait' }),
      h('div', {}, h('strong', { class: 'next-hero' }, u.hero.name), h('p', { class: 'next-what' }, describe(u)),
        h('p', { class: 'small muted' }, t(also ? 'na.whyAlso' : 'na.why', { gain: pctTxt(u.gain) }), u.quest ? ` ${t('na.quest')}` : u.weight > 1 ? ` ${t('na.key')}` : ''))),
    h('div', { class: 'actions' }, h('a', { class: 'button', href: `#/roster?edit=${u.hero.id}` }, t('na.do')), h('a', { class: 'btn-small', href: '#/upgrades' }, t('na.more'))));
}

const dots = (n) => { const k = Math.round(n); return h('span', { class: 'effort', 'aria-label': t('up.effortAria', { n: k }) }, '●'.repeat(k) + '○'.repeat(Math.max(0, 5 - k))); };
const goldTxt = (v) => (v >= 1e6 ? `${fmt(v / 1e6, v < 1e7 ? 1 : 0)} M` : v >= 1e3 ? `${fmt(v / 1e3, 0)} k` : fmt(v));

function row(u, rank, maxP) {
  const hero = u.hero;
  const it = (u.kind === 'item' && D.itemByName.get(u.to)) || ((u.kind === 'quality' || u.kind === 'element' || u.kind === 'spirit') && D.itemByName.get(u.item)) || null;
  return h('li', { class: 'card upgrade' },
    h('div', { class: 'upgrade-head' },
      h('span', { class: 'upgrade-rank' }, `${rank}`),
      icon(classIcon(u.cls.name), { size: 36, cls: 'portrait' }),
      h('div', { class: 'grow' },
        h('a', { href: `#/roster?edit=${hero.id}` }, h('strong', {}, hero.name)), ' ', h('span', { class: 'tag' }, t(`up.k.${u.kind}`)),
        u.quest ? h('span', { class: 'tag tag-ok' }, t('up.inQuest')) : u.weight > 1.5 ? h('span', { class: 'tag tag-ok' }, t('up.inGeneral')) : u.weight > 1 ? h('span', { class: 'tag tag-ok' }, t('up.inElem')) : u.recent != null ? h('span', { class: 'tag tag-est' }, t('up.recentTag', { d: u.recent })) : null,
        u.replace ? h('a', { class: 'tag tag-est', href: '#/replace' }, t('up.toReplace')) : u.weight < 1 ? h('a', { class: 'tag tag-est', href: '#/replace' }, t('up.idle')) : null,
        h('p', { class: 'upgrade-desc' }, describe(u))),
      it ? icon(itemIcon(it), { size: 44 }) : null),
    u.kind === 'evaCap' ? h('p', { class: 'small muted' }, t('up.evaCapHint')) :
      h('div', { class: 'upgrade-meta small' },
        h('span', {}, t('up.gain'), ' ', h('strong', {}, pctTxt(u.gain)), u.estimate ? h('span', { class: 'muted' }, ` (${t('up.estimate')})`) : null),
        h('span', {}, t('up.effort'), ' ', dots(u.effort)),
        u.cost ? h('span', { title: t('up.costHint') }, t('up.cost', { v: goldTxt(u.cost) })) : null,
        h('span', { class: 'prio-bar', role: 'img', 'aria-label': t('up.prioAria', { p: fmt(u.priority, 1) }) }, h('span', { style: `width:${Math.max(4, Math.round(100 * u.priority / maxP))}%` }))));
}

/** Liste complète (version d'origine, gardée telle quelle comme « sauvegarde »). */
function renderList(root, ctx, heroes, all) {
  const S = { hero: ctx.params.get('h') || '', kinds: new Set(KINDS), limit: 25 };

  const filters = h('div', { class: 'list-tools' },
    select({ label: t('up.filterHero'), value: S.hero, options: [{ value: '', label: t('up.allHeroes') }, ...[...heroes].sort((a, b) => a.name.localeCompare(b.name)).map((x) => ({ value: x.id, label: x.name }))],
      onChange: (v) => { S.hero = v; S.limit = 25; draw(); } }),
    h('details', {}, h('summary', {}, t('up.filterKind')), h('fieldset', { class: 'kinds' }, h('legend', { class: 'sr-only' }, t('up.filterKind')), KINDS.map((k) => h('label', { class: 'check' },
      h('input', { type: 'checkbox', checked: true, onchange: (e) => { if (e.target.checked) S.kinds.add(k); else S.kinds.delete(k); S.limit = 25; draw(); } }), ' ', t(`up.k.${k}`))))));
  const list = h('div', {});
  root.append(filters, list, howTo(t('pl.howTitle'), h('p', {}, t('up.how')), h('p', {}, t('up.disclaimer'))));

  function draw() {
    clear(list);
    const shown = all.filter((u) => (!S.hero || u.hero.id === S.hero) && S.kinds.has(u.kind));
    if (!shown.length) { list.append(h('p', { class: 'muted' }, t('up.none'))); return; }
    const maxP = Math.max(...shown.map((u) => u.priority), 0.001);
    // Les héros à remplacer arrivent en fin de liste, après un intertitre.
    const items = [];
    shown.slice(0, S.limit).forEach((u, i, arr) => {
      if (u.replace && (i === 0 || !arr[i - 1].replace)) items.push(h('li', { class: 'upgrade-sep' }, h('h3', {}, t('up.replaceSep')), h('p', { class: 'small muted' }, t('up.replaceSepHint'), ' ', h('a', { href: '#/replace' }, t('nav.replace')))));
      items.push(row(u, i + 1, maxP));
    });
    list.append(h('ol', { class: 'upgrade-list' }, items));
    if (shown.length > S.limit) list.append(h('p', { class: 'actions' }, h('button', { type: 'button', class: 'btn-small', onclick: () => { S.limit += 25; draw(); } }, t('up.more', { n: shown.length - S.limit }))));
  }
  draw();
}

// ---------- Plan de la semaine : les améliorations regroupées par type d'action ----------
// Le plan ne propose jamais d'investir dans un héros à remplacer, ni de changer un objet posé il y a moins de 30 jours.
const take = (all, kinds, n) => all.filter((u) => kinds.includes(u.kind) && !u.replace && u.recent == null).slice(0, n);

function planSection(title, items, more) {
  if (!items.length) return null;
  return h('section', { class: 'card plan-sec' }, h('h2', {}, title), h('ol', { class: 'plan-list' }, items), more || null);
}
const planItem = (u) => h('li', {}, h('a', { href: `#/roster?edit=${u.hero.id}` }, h('strong', {}, u.hero.name)), ` — ${describe(u)} `,
  h('span', { class: 'tag tag-ok' }, pctTxt(u.gain)), u.cost ? h('span', { class: 'muted small' }, ` · ${t('up.cost', { v: goldTxt(u.cost) })}`) : null);

function seedBlock(heroes) {
  const stock = store.getSeedStock();
  // Replié : s'ouvre seulement quand le stock saisi peut vraiment être réparti (graines des héros connues).
  const box = h('details', { class: 'card plan-sec seed-plan' }, h('summary', {}, h('strong', {}, t('sd.planTitle'))));
  const inputs = h('div', { class: 'row' }, ['atk', 'def', 'hp'].map((k) => numberField({ label: t(`sd.stock.${k}`), value: stock[k] || '', min: 0, step: 1,
    onChange: (v) => { stock[k] = v || 0; store.setSeedStock(stock); drawPlan(); } })));
  const out = h('div', { 'aria-live': 'polite' });
  const drawPlan = () => {
    clear(out);
    if (!stock.atk && !stock.def && !stock.hp) { out.append(h('p', { class: 'small muted' }, t('sd.noStock'))); return; }
    let w = new Map(); try { w = planWeights(heroes); } catch { /* sans pondération */ }
    const p = seedPlan(heroes, stock, w);
    if (p.alloc.size) {
      box.open = true;
      out.append(h('ol', { class: 'plan-list' }, [...p.alloc.values()].sort((a, b) => b.gain - a.gain).map((e) => h('li', {},
        h('a', { href: `#/roster?edit=${e.hero.id}` }, h('strong', {}, e.hero.name)), ' — ',
        ['atk', 'def', 'hp'].filter((k) => e[k]).map((k) => t(`sd.give.${k}`, { n: e[k] })).join(', '), ' ', h('span', { class: 'tag tag-ok' }, pctTxt(e.gain))))));
      const rest = ['atk', 'def', 'hp'].filter((k) => p.left[k] > 0).map((k) => t(`sd.give.${k}`, { n: p.left[k] }));
      if (rest.length) out.append(h('p', { class: 'small muted' }, t('sd.left', { list: rest.join(', ') })));
    }
    if (p.unknown.length) out.append(h('p', { class: 'small' }, t('sd.unknown', { n: p.unknown.length })));
  };
  box.append(h('p', { class: 'small muted' }, t('sd.planHint')), inputs, out);
  drawPlan();
  return box;
}

export function render(root, ctx) {
  const heroes = store.listHeroes().filter((x) => D.classById.has(x.classId));
  const mode = ctx.params.get('h') || ctx.params.get('v') === 'list' ? 'list' : 'plan'; // le menu ouvre toujours le plan
  root.append(h('h1', {}, t('up.title')), progressTabs(mode === 'list' ? 'list' : 'plan'));
  if (!heroes.length) {
    root.append(h('p', {}, t('tm.noHeroes')), h('p', { class: 'actions' }, h('a', { class: 'button', href: '#/scan' }, t('tm.goImport'))));
    return;
  }
  const all = rankUpgrades(heroes);
  if (mode === 'list') { renderList(root, ctx, heroes, all); return; }

  // Enchantements regroupés par héros (éléments + esprits) : un passage dans l'éditeur règle tout.
  const ench = new Map();
  for (const u of all) if ((u.kind === 'element' || u.kind === 'spirit') && !u.replace) { const e = ench.get(u.hero.id) || { hero: u.hero, el: 0, sp: 0, gain: 0, weight: u.weight }; e[u.kind === 'element' ? 'el' : 'sp']++; e.gain += u.gain; ench.set(u.hero.id, e); }
  const enchTop = [...ench.values()].sort((a, b) => b.gain * b.weight - a.gain * a.weight).slice(0, 5);
  root.append(h('p', { class: 'lead' }, t('pl.intro')),
    planSection(t('pl.items'), take(all, ['item'], 5).map(planItem)) || '',
    planSection(t('pl.quality'), take(all, ['quality'], 4).map(planItem)) || '',
    planSection(t('pl.skills'), take(all, ['skillSwap', 'skill', 'paragon'], 4).map(planItem)) || '',
    planSection(t('pl.ench'), enchTop.map((e) => h('li', {}, h('a', { href: `#/roster?edit=${e.hero.id}` }, h('strong', {}, e.hero.name)), ' — ',
      [e.el ? t('pl.enchEl', { n: e.el }) : '', e.sp ? t('pl.enchSp', { n: e.sp }) : ''].filter(Boolean).join(', '), ' ', h('span', { class: 'tag tag-ok' }, pctTxt(e.gain))))) || '',
    seedBlock(heroes),
    howTo(t('pl.howTitle'), h('ul', {}, ['pl.itemsHint', 'pl.qualityHint', 'pl.skillsHint', 'pl.enchHint'].map((k) => h('li', {}, t(k)))),
      h('p', {}, t('pl.champsTxt'), ' ', h('a', { href: '#/champions' }, t('nav.champions'))), h('p', {}, t('up.disclaimer'))));
}

/** Sous-onglets de « Progresser » : Plan | À remplacer | Toutes les améliorations. */
export const progressTabs = (on) => pageTabs([
  { href: '#/upgrades?v=plan', label: t('tabs.plan'), on: on === 'plan' },
  { href: '#/replace', label: t('tabs.replace'), on: on === 'replace' },
  { href: '#/upgrades?v=list', label: t('tabs.all'), on: on === 'list' }]);
