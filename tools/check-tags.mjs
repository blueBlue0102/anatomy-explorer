// Checks that every muscle in src/data/muscleTags.js is a muscle of the model and states its sources.
// The rules are in docs/muscle-tags.md. Usage: npm run check-tags
import fs from 'node:fs';
import { BACK_TAGS, MUSCLE_TAGS } from '../src/data/muscleTags.js';
import { parsePartName } from '../src/data/partId.js';
import en from '../src/i18n/en/tags.js';

const FILE = 'src/data/muscleTags.js';

// The JSON chunk of a GLB file starts at byte 20; its length is at byte 12.
const glb = fs.readFileSync('public/models/muscles.glb');
const model = JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)));
const muscles = new Set(model.scenes[model.scene ?? 0].nodes.map((i) => parsePartName(model.nodes[i].name).id));

let errors = 0;
const fail = (where, message) => {
  errors++;
  console.error(`${where}  ${message}`);
};

// Sources as written: "TA2 2594、O、K". One TA2 entry is enough; otherwise two different sources are needed.
let tag = null;
const seen = new Set();
const sourced = new Set();
fs.readFileSync(FILE, 'utf8').split('\n').forEach((line, i) => {
  const where = `${FILE}:${i + 1}`;
  const start = line.match(/^ {2}(\w+): \{$/)?.[1];
  if (start && seen.has(start)) fail(where, `${start}: defined twice`);
  if (start) seen.add(tag = start);
  const m = line.match(/^ {4}(\w+): (?:MAIN|ASSIST|PARTIAL),(?: \/\/ (.+))?$/);
  if (!m) return;
  const id = `${tag} › ${m[1]}`;
  if (sourced.has(id)) fail(where, `${id}: listed twice`);
  sourced.add(id);
  const codes = (m[2] ?? '').replace(/（.*?）/g, '').split('、').map((s) => s.match(/^(TA2|[GTKOU])(?: \d+(?:–\d+)?)?$/)?.[1]);
  if (codes.includes(undefined)) fail(where, `${id}: unknown or missing source in "${m[2] ?? ''}"`);
  else if (!codes.includes('TA2') && new Set(codes).size < 2) fail(where, `${id}: needs two sources`);
});

const ROLES = ['main', 'assist', 'partial'];
let count = 0;
for (const [name, members] of Object.entries(MUSCLE_TAGS)) {
  for (const field of ['name', 'aliases']) {
    if (!en[name]?.[field]) fail(FILE, `${name}: no ${field} in src/i18n/en/tags.js`);
  }
  if (!Object.keys(members).length) fail(FILE, `${name}: no members`);
  for (const [id, role] of Object.entries(members)) {
    count++;
    if (!muscles.has(id)) fail(FILE, `${name} › ${id}: no such muscle in the model`);
    if (!ROLES.includes(role)) fail(FILE, `${name} › ${id}: unknown role "${role}"`);
    if (!sourced.has(`${name} › ${id}`)) fail(FILE, `${name} › ${id}: cannot read its line`);
  }
}
for (const name of Object.keys(en)) if (!MUSCLE_TAGS[name]) fail('src/i18n/en/tags.js', `${name}: no such tag`);
for (const name of BACK_TAGS) if (!MUSCLE_TAGS[name]) fail(FILE, `BACK_TAGS › ${name}: no such tag`);
console.log(`${Object.keys(MUSCLE_TAGS).length} tags, ${count} members\n\n${errors} errors`);
process.exitCode = errors ? 1 : 0;
