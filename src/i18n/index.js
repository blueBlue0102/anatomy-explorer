import en from './en/index.js';

/**
 * Interface language. Each language is a folder of tables that are only used for display. English (en/) is
 * the source: it is always loaded, and anything missing from another language is shown in English.
 *
 * The language is read once at startup, so changing it reloads the page.
 */
export const LANGUAGES = [
  { id: 'zh-TW', name: '繁體中文' },
  { id: 'en', name: 'English' },
];
const DEFAULT = 'zh-TW';
const LOADERS = { 'zh-TW': () => import('./zh-TW/index.js') };
// Exercise steps are large, so they are loaded with the exercise library instead of at startup.
const STEP_LOADERS = { en: () => import('./en/steps.json'), 'zh-TW': () => import('./zh-TW/steps.json') };
const STORE = 'anatomy.language';

function savedLanguage() {
  try {
    const id = localStorage.getItem(STORE);
    return LANGUAGES.some((l) => l.id === id) ? id : DEFAULT;
  } catch {
    return DEFAULT; // storage blocked (private mode)
  }
}

export const lang = savedLanguage();

/** Remember the language for the next load. Returns false when the browser blocks storage. */
export function saveLanguage(id) {
  try {
    localStorage.setItem(STORE, id);
    return true;
  } catch {
    return false;
  }
}

let tables = {};
try {
  tables = (await LOADERS[lang]?.())?.default ?? {};
} catch (err) {
  console.error(err); // keep going in English
}

// ---------- Interface text ----------
const plurals = { en: new Intl.PluralRules('en'), [lang]: new Intl.PluralRules(lang) };

function format(entry, params, language) {
  // An entry with plural forms ({ one, other }) picks one by the `n` parameter.
  const text = typeof entry === 'object' ? entry[plurals[language].select(Number(params.n))] ?? entry.other : entry;
  return text.replace(/\{(\w+)\}/g, (m, name) => params[name] ?? m);
}

/** Interface text in English, whatever the current language. */
export const tEn = (key, params = {}) => format(en.ui[key] ?? key, params, 'en');

/** Interface text in the current language, with {placeholders} filled in from `params`. */
export const t = (key, params = {}) => (tables.ui?.[key] ? format(tables.ui[key], params, lang) : tEn(key, params));

/**
 * Text around placeholders that are filled with elements rather than strings:
 * "Find the {name}" → ['Find the ', 'name', '']. Odd entries are placeholder names.
 */
export const tParts = (key) => t(key).split(/\{(\w+)\}/);

/** "a", "a and b", "a, b and c". */
export const formatList = (words) => (words.length > 1
  ? t('list.last', { list: words.slice(0, -1).join(t('list.separator')), last: words.at(-1) })
  : words[0]);

const collator = new Intl.Collator(lang === 'en' ? undefined : lang);
/** Sort order of displayed names. */
export const compareNames = collator.compare;

// ---------- Data text ----------
/** Text at a path in the tables of the current language, else in the English ones. */
const lookup = (table, id, field) => tables[table]?.[id]?.[field] || en[table]?.[id]?.[field];

/** English entry of a table, whatever the current language: a name, or the fields of e.g. a curated structure. */
export const englishText = (table, id) => en[table]?.[id];

/** Fields of a data entry in the current language; a field that is not translated is English. */
export const entryText = (table, id) =>
  Object.fromEntries(Object.keys(englishText(table, id) ?? {}).map((field) => [field, lookup(table, id, field)]));

/** Display label of a fixed value such as an equipment type or a muscle group; `value` itself stays the id. */
export const label = (kind, value) => lookup('labels', kind, value) || value;

/** Name of a part or an exercise in the current language, or undefined when it is English or not translated. */
export const translation = (table, id) => tables[table]?.[id] || undefined;

/** Loads the exercise steps and resolves to a function: exercise id → steps, each in English if not translated. */
export async function loadSteps() {
  const load = async (id) => (await STEP_LOADERS[id]()).default;
  const [english, local] = await Promise.all([
    load('en'),
    lang === 'en' ? {} : load(lang).catch(() => ({})), // keep going in English
  ]);
  return (id) => english[id]?.map((step, i) => local[id]?.[i] || step);
}

// ---------- Static page text ----------
const ATTRIBUTES = { 'data-i18n-title': 'title', 'data-i18n-label': 'aria-label', 'data-i18n-placeholder': 'placeholder' };

/**
 * Fill in the text of index.html, which only holds keys: data-i18n (text), data-i18n-title, data-i18n-label
 * (aria-label), data-i18n-placeholder, and data-i18n-rich for text around child elements, which name
 * their {placeholder} with data-i18n-slot.
 */
export function translatePage() {
  document.documentElement.lang = lang;
  for (const e of document.querySelectorAll('[data-i18n]')) e.textContent = t(e.dataset.i18n);
  for (const [data, attr] of Object.entries(ATTRIBUTES)) {
    for (const e of document.querySelectorAll(`[${data}]`)) e.setAttribute(attr, t(e.getAttribute(data)));
  }
  for (const e of document.querySelectorAll('[data-i18n-rich]')) {
    const slots = Object.fromEntries([...e.querySelectorAll('[data-i18n-slot]')].map((x) => [x.dataset.i18nSlot, x]));
    e.replaceChildren(...tParts(e.dataset.i18nRich).map((s, i) => (i % 2 ? slots[s] ?? '' : s)));
  }
}
