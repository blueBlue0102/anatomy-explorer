// Checks that every exercise in src/data/exerciseAliases.js exists and that its aliases are filled in.
// Usage: npm run check-aliases
import fs from 'node:fs';
import { EXERCISE_ALIASES, aliasesOf } from '../src/data/exerciseAliases.js';

const FILE = 'src/data/exerciseAliases.js';
const ids = new Set(JSON.parse(fs.readFileSync('public/data/exercises.json', 'utf8')).map((e) => e.id));

let errors = 0;
const fail = (where, message) => {
  errors++;
  console.error(`${where}  ${message}`);
};

// A later key silently replaces an earlier one, so repeated keys can only be seen in the source.
const lines = new Map();
fs.readFileSync(FILE, 'utf8').split('\n').forEach((line, i) => {
  const m = line.match(/^ {2}(?:'([^']+)'|"([^"]+)"|([\w$]+)):/);
  const id = m?.[1] ?? m?.[2] ?? m?.[3];
  if (!id) return;
  if (lines.has(id)) fail(`${FILE}:${i + 1}`, `${id}: already on line ${lines.get(id)}; put all its aliases on one line`);
  else lines.set(id, i + 1);
});

let count = 0;
for (const id of Object.keys(EXERCISE_ALIASES)) {
  const where = `${FILE}:${lines.get(id) ?? 1}`;
  if (!ids.has(id)) fail(where, `${id}: no such exercise`);
  const aliases = aliasesOf(id);
  count += aliases.length;
  if (aliases.includes('')) fail(where, `${id}: empty alias`);
  if (new Set(aliases.map((s) => s.toLowerCase())).size < aliases.length) fail(where, `${id}: the same alias twice`);
}
console.log(`${count} aliases of ${Object.keys(EXERCISE_ALIASES).length} exercises\n\n${errors} errors`);
process.exitCode = errors ? 1 : 0;
