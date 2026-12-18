// Sous-onglets d'une page (Héros | Champions, Plan | À remplacer | Toutes) : de simples liens.
import { uiIcon } from '../data.js';
import { t } from '../i18n.js';
import { h, icon } from '../dom.js';

/** items : [{ href, label, ico?, on }] — « on » = onglet affiché. */
export function pageTabs(items) {
  return h('nav', { class: 'page-tabs', 'aria-label': t('tabs.aria') }, items.map((x) =>
    h('a', { href: x.href, 'aria-current': x.on ? 'page' : null }, x.ico ? icon(uiIcon(x.ico), { size: 26 }) : null, x.label)));
}

/** Bloc replié « Comment ça marche ? » : les explications restent disponibles sans encombrer la page. */
export function howTo(title, ...content) {
  return h('details', { class: 'howto' }, h('summary', {}, title), h('div', { class: 'howto-body small' }, content));
}
