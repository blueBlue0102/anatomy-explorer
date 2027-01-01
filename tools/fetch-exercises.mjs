// Downloads the free-exercise-db dataset (public domain, https://github.com/yuhonas/free-exercise-db)
// and writes what the app uses: the data to public/data/exercises.json, and the English text to
// src/i18n/en/exercises.js (names) and src/i18n/en/steps.json (instructions).
// Usage: npm run exercises
import fs from 'node:fs';
import { writeTable } from './lib-table.mjs';

const SRC = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json';
const OUT = 'public/data/exercises.json';
const NAMES = 'src/i18n/en/exercises.js';
const STEPS = 'src/i18n/en/steps.json';
const KEEP = ['id', 'force', 'level', 'mechanic', 'equipment', 'primaryMuscles', 'secondaryMuscles', 'category', 'images'];

const res = await fetch(SRC);
if (!res.ok) throw new Error(`${SRC}: HTTP ${res.status}`);
const all = await res.json();
const used = all
  .filter((e) => e.name && e.primaryMuscles?.length)
  .sort((a, b) => a.name.localeCompare(b.name));
const slim = used.map((e) => Object.fromEntries(KEEP.map((k) => [k, e[k] ?? null])));

fs.mkdirSync('public/data', { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(slim));
fs.writeFileSync(STEPS, `${JSON.stringify(Object.fromEntries(used.map((e) => [e.id, (e.instructions ?? []).filter((step) => step.trim())])), null, 2)}\n`);
writeTable(NAMES, [
  'Exercise names, keyed by exercise id.',
  'Generated from free-exercise-db by `npm run exercises`: do not edit by hand.',
], [[null, used.map((e) => [e.id, e.name])]]);
console.log(`${slim.length} exercises → ${OUT} (${(fs.statSync(OUT).size / 1e6).toFixed(2)} MB)`);
