// Writes the English names of the 3D model parts to src/i18n/en/parts.js.
// Run it after the files in public/models/ change. Usage: npm run part-names
import fs from 'node:fs';
import { parsePartName } from '../src/data/partId.js';
import { writeTable } from './lib-table.mjs';

const LAYERS = ['skin', 'muscles', 'arteries', 'veins', 'nerves', 'organs', 'skeleton'];
const OUT = 'src/i18n/en/parts.js';

/** Names of the top-level nodes of a GLB, which are the parts. */
function partNames(file) {
  const glb = fs.readFileSync(file);
  const json = JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)));
  return json.scenes[json.scene ?? 0].nodes.map((i) => json.nodes[i].name);
}

const seen = new Set();
const sections = LAYERS.map((layer) => {
  const rows = new Map();
  for (const raw of partNames(`public/models/${layer}.glb`)) {
    const { id, name } = parsePartName(raw);
    if (!seen.has(id) || rows.has(id)) rows.set(id, name.replace(/[()*]/g, '').replace(/\s+/g, ' ').trim());
    seen.add(id);
  }
  return [layer, [...rows].sort(([a], [b]) => (a < b ? -1 : 1))];
});
writeTable(OUT, [
  'Names of the 3D model parts, keyed by part id (src/data/partId.js), without left/right.',
  'Generated from public/models/ by `npm run part-names`: do not edit by hand.',
], sections);
console.log(`${seen.size} part names → ${OUT}`);
