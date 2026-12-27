import en from './en.js';

/**
 * Interface language. English is the source: its interface text is in en.js and its anatomy and exercise
 * text stays in src/data/ and the model files. Another language is a set of tables (see zh-TW/) that are
 * only used for display, and anything missing from them is shown in English.
 *
 * The language is read once at startup, so changing it reloads the page.
 */
export const LANGUAGES = [
  { id: 'zh-TW', name: '繁體中文' },
  { id: 'en', name: 'English' },
];
const DEFAULT = 'zh-TW';
const LOADERS = { 'zh-TW': () => import('./zh-TW/index.js') };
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
export const tEn = (key, params = {}) => format(en[key] ?? key, params, 'en');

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
/** Translation of a data entry by its stable id, or undefined when there is none. */
export const translation = (table, id) => tables[table]?.[id] || undefined;

/** A data entry with the text fields that are translated replaced; the others stay English. */
export const localize = (entry, table, id) => ({
  ...entry,
  ...Object.fromEntries(Object.entries(translation(table, id) ?? {}).filter(([, text]) => text)),
});

/** Display label of a fixed value such as an equipment type or a muscle group; `value` itself stays the id. */
export const label = (kind, value, english = value) => tables.labels?.[kind]?.[value] || english;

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
