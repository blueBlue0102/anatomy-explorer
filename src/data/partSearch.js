import { compareNames, englishText, entryText, t, tEn, translation } from '../i18n/index.js';
import { tagsForPart } from './muscleTags.js';
import { describe, describeText, displayName, englishName } from './structures.js';

// Some model names start with a side themselves ("Left lobe of thymus"), so it is cut from the text.
const SIDES = ['name.left', 'name.right'].map((key) => tEn(key, { name: '' }));
const withoutSide = (name) => name.slice(SIDES.find((side) => name.startsWith(side))?.length ?? 0);

const ROLES = ['main', 'partial', 'assist']; // order within the results of a muscle group
const ROLE_TEXT = { assist: 'search.tagAssist', partial: 'search.tagPartial' };

/** Display name of a muscle group and every term it is found by, in English and the current language. */
function tagTerms(tag) {
  const local = entryText('tags', tag);
  const terms = [local, englishText('tags', tag)].flatMap((s) => [s.name, ...s.aliases.split(/[,、]\s*/)]);
  return { name: local.name, terms: terms.map((s) => s.toLowerCase()) };
}

/**
 * Best muscle group of a part for a query, or undefined. All words must be in one group (or in `hay`, the
 * part's own text), so "hip flexors" does not find a muscle that is a hip extensor and a knee flexor.
 */
function matchTag(id, q, tokens, hay) {
  return tagsForPart(id)
    .map(({ tag, role }) => {
      const { name, terms } = tagTerms(tag);
      const text = terms.join('\n');
      if (!tokens.every((w) => text.includes(w) || hay.includes(w)) || !tokens.some((w) => text.includes(w))) return null;
      const fit = terms.includes(q) ? 0 : terms.some((s) => s.startsWith(q)) ? 1 : 2;
      return { name, role, fit };
    })
    .filter(Boolean)
    .sort((a, b) => a.fit - b.fit || ROLES.indexOf(a.role) - ROLES.indexOf(b.role))[0];
}

/**
 * Parts that match a query in English or the current language, best first: [{ key, name, note }].
 * `note` says why a part is listed: the muscle group that matched, else the body system.
 */
export function searchParts(query, parts) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/);
  const results = [];
  for (const part of parts) {
    const s = describe(part.id);
    const local = describeText(part.id);
    const name = displayName(part.id, part.side);
    const english = englishName(part.id, part.side);
    const names = [name, english].map((n) => n.toLowerCase());
    const hay = [...names, s?.name, s && englishText('labels', 'system')[s.system], local?.name, local?.system].filter(Boolean).join(' ').toLowerCase();
    const inName = names.some((n) => tokens.every((w) => n.includes(w)));
    const tag = matchTag(part.id, q, tokens, hay);
    if (!tag && !tokens.every((w) => hay.includes(w))) continue;

    // Names that start with the query come first, then muscle groups that do, then the other matches.
    const bases = [withoutSide(english), translation('parts', part.id) ?? ''].map((n) => n.toLowerCase());
    const starts = bases.some((b) => b.startsWith(q));
    const rank = starts ? 0 : tag && tag.fit < 2 ? 1 + tag.fit : names.some((n) => n.includes(q)) ? 3 : 4;
    const showTag = tag && !starts && (tag.fit < 2 || !inName);
    const note = !showTag ? local?.system ?? ''
      : ROLE_TEXT[tag.role] ? t(ROLE_TEXT[tag.role], { tag: tag.name }) : tag.name;
    results.push({ key: part.key, name, note, rank, role: showTag ? ROLES.indexOf(tag.role) : 0 });
  }
  return results.sort((a, b) => a.rank - b.rank || a.role - b.role || compareNames(a.name, b.name));
}
