// Checks that every Chinese text in src/i18n/zh-TW/ states its source in a comment, and that the official
// entries it cites exist and really say so. The comment format is described in the README (Translations).
// Usage: npm run check-i18n            errors and a summary
//        npm run check-i18n -- --pending   also lists the texts that still need a review
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { cite, loadTerms, parts, variants } from './lib-terms.mjs';

const DIR = 'src/i18n';
const UI_FILES = ['ui.js', 'labels.js']; // only these may hold interface wording ([UI])
const GRADES = ['A', 'B', 'C', 'T', 'AI', 'UI'];
// What a [B] term may add to the official terms it is built from: joining words, ordinals and vertebra levels.
const GLUE = /第[一二三四五六七八九十]+|[CTLS]\d+|[部與和及、／/（）– ]/g;

const read = async (file) => (file.endsWith('.json')
  ? JSON.parse(fs.readFileSync(file, 'utf8'))
  : (await import(pathToFileURL(file))).default);

/** Leaf texts of a table: "biceps_brachii › origin" → text. A list of steps is one leaf. */
function leaves(value, path = [], out = new Map()) {
  if (typeof value === 'string' || Array.isArray(value)) out.set(path.join(' › '), value);
  else for (const [k, v] of Object.entries(value)) leaves(v, [...path, k], out);
  return out;
}

const KEY = String.raw`(?:'((?:[^'\\]|\\.)*)'|([\w$]+)):`;
const TEXT = String.raw`'(?:[^'\\]|\\.)*'`;
const NOTE = String.raw`(?: \/\/ (\[.*))?`;
const LINE = {
  note: /^\/\/ (\[.*)$/,
  skip: /^(?:$|\/\/|\/\*\*|\*|export default \{$|\};$)/,
  open: new RegExp(`^${KEY} \\{$`),
  close: /^\},$/,
  list: new RegExp(`^${KEY} \\[${NOTE}$`),
  item: new RegExp(`^${TEXT},$`),
  endList: /^\],$/,
  text: new RegExp(`^${KEY} ${TEXT},${NOTE}$`),
};

/** Source comments of a table file: path → { note, line }. A comment is on the line of its key or just above it. */
function readNotes(file, fail) {
  const notes = new Map();
  const path = [];
  let above = null;
  let inList = false;
  fs.readFileSync(file, 'utf8').split('\n').forEach((raw, i) => {
    const s = raw.trim();
    const line = i + 1;
    let m;
    if (inList) {
      if (LINE.endList.test(s)) inList = false;
      else if (!LINE.item.test(s)) fail(line, 'a list may only hold one text per line');
    } else if ((m = s.match(LINE.note))) {
      if (above) fail(line, 'two source comments in a row');
      above = m[1];
    } else if ((m = s.match(LINE.text) ?? s.match(LINE.list))) {
      if (above && m[3]) fail(line, 'source comment both above and on the line');
      const key = m[1]?.replace(/\\(.)/g, '$1') ?? m[2];
      notes.set([...path, key].join(' › '), { note: m[3] ?? above, line });
      above = null;
      inList = s.includes(': [');
    } else {
      if (above) fail(line, 'source comment without a text below it');
      above = null;
      if ((m = s.match(LINE.open))) path.push(m[1]?.replace(/\\(.)/g, '$1') ?? m[2]);
      else if (LINE.close.test(s)) path.pop();
      else if (!LINE.skip.test(s)) fail(line, 'cannot read this line: write one key and text per line');
    }
  });
  return notes;
}

/** Reads "glossary id "English" + …" and returns the entries, or throws what is wrong with it. */
function readCitations(list, text, terms) {
  const entries = [];
  for (let rest = list; ;) {
    const m = rest.match(/^(\S+) (\S+) /);
    if (!m || !terms[m[1]]) throw new Error(`expected "<glossary> <id> …" at "${rest}"`);
    const entry = terms[m[1]].get(m[2]);
    if (!entry) throw new Error(`${m[1]} has no entry ${m[2]}`);
    const expected = cite(m[1], m[2], entry, text);
    if (!rest.startsWith(expected)) throw new Error(`the official entry reads: ${expected}`);
    entries.push(entry);
    rest = rest.slice(expected.length);
    if (!rest) return entries;
    if (!rest.startsWith(' + ')) throw new Error(`unexpected text after the entry: "${rest}"`);
    rest = rest.slice(3);
  }
}

/** Checks one comment against its text. Returns { grade, pending } or throws what is wrong. */
function checkNote(note, text, terms, file) {
  const [, grade, body] = note.match(/^\[(\w+)\](?: (.+))?$/) ?? [];
  if (!GRADES.includes(grade)) throw new Error(`unknown source grade in "${note}"`);
  if (grade === 'UI') {
    if (!UI_FILES.includes(file)) throw new Error('[UI] is only for interface text');
    return { grade };
  }
  if (grade === 'AI') {
    if (!body) throw new Error('[AI] needs the reason for this wording');
    for (const [, name, id] of body.matchAll(/(\S*(?:名詞|解剖學|詞庫)) ([0-9a-f]{7,8})/g)) {
      const glossary = Object.keys(terms).find((g) => name.endsWith(g) && terms[g].has(id));
      if (!glossary) throw new Error(`no official entry ${name} ${id}`);
    }
    return { grade };
  }
  if (!body) throw new Error(`[${grade}] needs details`);
  if (grade === 'C') {
    const m = body.match(/^(待審|已審)：(.+)$/);
    if (!m) throw new Error('[C] must read "待審：<reason>" or "已審：<reason>"');
    return { grade, pending: m[1] === '待審' && m[2] };
  }
  if (grade === 'T') {
    const m = body.match(/^術語：(.+?)(?:；待審：([^；]+))?$/);
    if (!m) throw new Error('[T] must read "術語：<entries or 無>", then optionally "；待審：<terms>"');
    for (const { zh } of m[1] === '無' ? [] : readCitations(m[1], text, terms)) {
      if (!parts(zh).some((v) => text.includes(v))) throw new Error(`the text does not use ${zh}`);
    }
    for (const term of m[2]?.split('、') ?? []) {
      if (!text.includes(term)) throw new Error(`the text does not use ${term}`);
    }
    return { grade, pending: m[2] };
  }
  const entries = readCitations(body, text, terms);
  if (grade === 'A') {
    if (entries.length > 1) throw new Error('[A] cites one entry; use [B] for a combination');
    if (!variants(entries[0].zh).includes(text)) throw new Error(`the official term is ${entries[0].zh}`);
    return { grade };
  }
  let left = text;
  for (const { zh } of entries) {
    const used = parts(zh).filter((v) => left.includes(v)).sort((a, b) => b.length - a.length)[0];
    if (!used) throw new Error(`the text does not use ${zh}`);
    left = left.replace(used, '');
  }
  left = left.replace(GLUE, '');
  if (left) throw new Error(`"${left}" does not come from the cited entries`);
  return { grade };
}

const terms = loadTerms();
const showPending = process.argv.includes('--pending');
let errors = 0;
const pending = [];
const files = fs.readdirSync(`${DIR}/zh-TW`).filter((f) => f !== 'index.js');
for (const file of files) {
  const name = `${DIR}/zh-TW/${file}`;
  const fail = (line, message) => {
    errors++;
    console.error(`${name}:${line}  ${message}`);
  };
  if (!file.endsWith('.js')) {
    fail(1, 'must be a .js file: other formats cannot hold source comments');
    continue;
  }
  const english = ['js', 'json'].map((ext) => `${DIR}/en/${file.replace(/js$/, ext)}`).find((f) => fs.existsSync(f));
  const source = leaves(await read(english));
  const texts = leaves(await read(name));
  const notes = readNotes(name, fail);
  const count = Object.fromEntries(GRADES.map((g) => [g, 0]));
  for (const [path, { line }] of notes) if (!texts.has(path)) fail(line, `${path}: overwritten by a later key`);
  for (const [path, value] of texts) {
    const { note, line } = notes.get(path) ?? {};
    if (!line) {
      fail(1, `${path}: not found in the file`);
      continue;
    }
    // A plural text ({ one, other }) in English may be a single text in Chinese.
    if (!source.has(path) && !source.has(`${path} › other`)) fail(line, `${path}: no such key in ${english}`);
    if (Array.isArray(value) && value.length !== source.get(path)?.length) fail(line, `${path}: needs one step per English step`);
    if (!note) {
      fail(line, `${path}: no source comment`);
      continue;
    }
    try {
      const result = checkNote(note, [value].flat().join('\n'), terms, file);
      count[result.grade]++;
      if (result.pending) pending.push(`${name}:${line}  ${path}: ${Array.isArray(value) ? '' : `${value} — `}${result.pending}`);
    } catch (err) {
      fail(line, `${path}: ${err.message}`);
    }
  }
  console.log(`${file.padEnd(14)} ${GRADES.map((g) => `${g} ${count[g]}`).join('  ')}  of ${source.size} English texts`);
}
if (showPending) console.log(`\nTo review:\n${pending.join('\n')}`);
console.log(`\n${errors} errors, ${pending.length} texts to review${showPending ? '' : ' (list them with -- --pending)'}`);
process.exitCode = errors ? 1 : 0;
