// Checks that every muscle in src/data/muscleTags.js is a part of the model and states its sources.
// The rules are in docs/muscle-tags.md. Usage: npm run check-tags
import fs from 'node:fs';
import { MUSCLE_TAGS } from '../src/data/muscleTags.js';
import parts from '../src/i18n/en/parts.js';
import en from '../src/i18n/en/tags.js';

const FILE = 'src/data/muscleTags.js';
let errors = 0;
const fail = (where, message) => {
  errors++;
  console.error(`${where}  ${message}`);
};

// Sources as written: "TA2 2594、O、K". One TA2 entry is enough; otherwise two different sources are needed.
let tag = null;
const sourced = new Set();
fs.readFileSync(FILE, 'utf8').split('\n').forEach((line, i) => {
  const where = `${FILE}:${i + 1}`;
  tag = line.match(/^ {2}(\w+): \{$/)?.[1] ?? tag;
  const m = line.match(/^ {4}(\w+): (?:MAIN|ASSIST|PARTIAL),(?: \/\/ (.+))?$/);
  if (!m) return;
  const id = `${tag} › ${m[1]}`;
  if (sourced.has(id)) fail(where, `${id}: listed twice`);
  sourced.add(id);
  const codes = (m[2] ?? '').replace(/（.*?）/g, '').split('、').map((s) => s.match(/^(TA2|[GTKOU])(?: \d+(?:–\d+)?)?$/)?.[1]);
  if (codes.includes(undefined)) fail(where, `${id}: unknown or missing source in "${m[2] ?? ''}"`);
  else if (!codes.includes('TA2') && new Set(codes).size < 2) fail(where, `${id}: needs two sources`);
});

let count = 0;
for (const [name, members] of Object.entries(MUSCLE_TAGS)) {
  if (!en[name]) fail(FILE, `${name}: no name in src/i18n/en/tags.js`);
  for (const id of Object.keys(members)) {
    count++;
    if (!parts[id]) fail(FILE, `${name} › ${id}: no such part in the model`);
    if (!sourced.has(`${name} › ${id}`)) fail(FILE, `${name} › ${id}: cannot read its line`);
  }
}
for (const name of Object.keys(en)) if (!MUSCLE_TAGS[name]) fail('src/i18n/en/tags.js', `${name}: no such tag`);
console.log(`${Object.keys(MUSCLE_TAGS).length} tags, ${count} members\n\n${errors} errors`);
process.exitCode = errors ? 1 : 0;
