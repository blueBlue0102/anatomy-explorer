import { compareNames, englishText, entryText, t, tEn, translation } from '../i18n/index.js';
import { MUSCLE_TAGS, tagsForPart } from './muscleTags.js';
import { describe, describeText, displayName, englishName } from './structures.js';

// Some model names start with a side themselves ("Left lobe of thymus"), so it is cut from the text.
const SIDES = ['name.left', 'name.right'].map((key) => tEn(key, { name: '' }));
const withoutSide = (name) => name.slice(SIDES.find((side) => name.startsWith(side))?.length ?? 0);

const ROLES = ['main', 'partial', 'assist']; // order within the results of a muscle group

/** Display name of a muscle group and every term it is found by, in English and the current language. */
function tagTerms(tag) {
  const local = entryText('tags', tag);
  const texts = [local, englishText('tags', tag)];
  return {
    name: local.name,
    names: texts.map((s) => groupWord(s.name)),
    terms: texts.flatMap((s) => [s.name, ...s.aliases.split(/[,、]\s*/)]).map(groupWord),
  };
}

const normalize = (query) => query.trim().toLowerCase().replace(/\s+/g, ' ');

/** "髖屈肌群" and "髖屈肌" are the same group. */
const groupWord = (text) => normalize(text).replace(/(?<=.)肌群$/, '肌');

/** How well a query fits a group: 0 = it is one of its terms, 1 = a term starts with it, 2 = neither. */
const termFit = (terms, q) => (terms.includes(q) ? 0 : terms.some((s) => s.startsWith(q)) ? 1 : 2);

/** Query inside a name: whole words in English ("external rotators"), any two characters in Chinese ("外旋"). */
const within = (name, q) => (/^[\x00-\x7f]*$/.test(q) ? name.includes(` ${q}`) : q.length > 1 && name.includes(q));

/** Muscle groups whose name contains the query or whose alias starts with it, best first: [{ tag, name }]. */
export function searchTags(query) {
  const q = groupWord(query);
  if (!q) return [];
  return Object.keys(MUSCLE_TAGS)
    .map((tag) => {
      const { name, names, terms } = tagTerms(tag);
      const fit = termFit(terms, q);
      // The shorter the term, the closer it is to the query: "tricep" means "triceps", not "triceps surae".
      const length = Math.min(...terms.filter((s) => s.startsWith(q)).map((s) => s.length));
      return { tag, name, fit, length, found: fit < 2 || names.some((n) => within(n, q)) };
    })
    .filter((g) => g.found)
    .sort((a, b) => a.fit - b.fit || (a.fit < 2 ? a.length - b.length : 0));
}

/**
 * Best muscle group of a part for a query, or undefined. All words must be in one group (or in `hay`, the
 * part's own text), so "hip flexors" does not find a muscle that is a hip extensor and a knee flexor.
 */
function matchTag(id, query, hay) {
  const q = groupWord(query);
  const tokens = q.split(' ');
  return tagsForPart(id)
    .map(({ tag, role }) => {
      const { name, terms } = tagTerms(tag);
      const text = terms.join('\n');
      if (!tokens.every((w) => text.includes(w) || hay.includes(w)) || !tokens.some((w) => text.includes(w))) return null;
      return { name, role, fit: termFit(terms, q) };
    })
    .filter(Boolean)
    .sort((a, b) => a.fit - b.fit || ROLES.indexOf(a.role) - ROLES.indexOf(b.role))[0];
}

/**
 * Parts that match a query in English or the current language, best first: [{ key, name, note, exact }].
 * `exact`: the query is the part's whole name. `note` says why a part is listed: the muscle group that matched, else the body system.
 */
export function searchParts(query, parts) {
  const q = normalize(query);
  if (!q) return [];
  const tokens = q.split(' ');
  const results = [];
  for (const part of parts) {
    const s = describe(part.id);
    const local = describeText(part.id);
    const name = displayName(part.id, part.side);
    const english = englishName(part.id, part.side);
    const names = [name, english].map((n) => n.toLowerCase());
    const hay = [...names, s?.name, s && englishText('labels', 'system')[s.system], local?.name, local?.system].filter(Boolean).join(' ').toLowerCase();
    const inName = names.some((n) => tokens.every((w) => n.includes(w)));
    const tag = matchTag(part.id, q, hay);
    if (!tag && !tokens.every((w) => hay.includes(w))) continue;

    // A part called exactly that comes first, then names that start with the query, then members of a group
    // called exactly that, then names that contain it, then members of groups that start with it, then the other matches.
    const bases = [withoutSide(english), translation('parts', part.id) ?? ''].map((n) => n.toLowerCase());
    const starts = bases.some((b) => b.startsWith(q));
    const exact = bases.includes(q);
    const rank = exact ? -1 : starts ? 0 : tag?.fit === 0 ? 1 : names.some((n) => n.includes(q)) ? 2 : tag?.fit === 1 ? 3 : 4;
    const showTag = tag && !starts && (tag.fit === 0 || !inName);
    const note = !showTag ? local?.system ?? ''
      : tag.role === 'main' ? tag.name : t(`group.with.${tag.role}`, { tag: tag.name });
    results.push({ key: part.key, name, note, exact, rank, role: showTag ? ROLES.indexOf(tag.role) : 0 });
  }
  return results.sort((a, b) => a.rank - b.rank || a.role - b.role || compareNames(a.name, b.name));
}
