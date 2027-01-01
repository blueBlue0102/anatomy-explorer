// Downloads the official glossaries that Chinese translations cite (National Academy for Educational
// Research, https://terms.naer.edu.tw) into .terms/, which git ignores. `npm run check-i18n` reads them.
// Usage: npm run terms
import fs from 'node:fs';
import { inflateRawSync } from 'node:zlib';
import { GLOSSARIES, TERMS_DIR } from './lib-terms.mjs';

const SITE = 'https://terms.naer.edu.tw';
const PAGE = 100;

async function get(path) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(SITE + path, { signal: AbortSignal.timeout(60000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      if (attempt === 3) throw new Error(`${SITE}${path}: ${err.message}`);
    }
  }
}
const getText = async (path) => (await get(path)).toString('utf8');

/** Runs `job` on every item, a few at a time, and keeps the order. */
async function pool(items, job, size = 4) {
  const out = [];
  let next = 0;
  await Promise.all(Array.from({ length: size }, async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await job(items[i]);
    }
  }));
  return out;
}

/** Files in a zip archive: [[name, content], …]. */
function unzip(buf) {
  let end = buf.length - 22;
  while (end >= 0 && buf.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < 0) throw new Error('Not a zip file');
  const files = [];
  let p = buf.readUInt32LE(end + 16);
  for (let n = buf.readUInt16LE(end + 10); n > 0; n--) {
    const method = buf.readUInt16LE(p + 10);
    const size = buf.readUInt32LE(p + 20);
    const nameLength = buf.readUInt16LE(p + 28);
    const local = buf.readUInt32LE(p + 42);
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const data = buf.subarray(start, start + size);
    files.push([buf.toString('utf8', p + 46, p + 46 + nameLength), method ? inflateRawSync(data) : data]);
    p += 46 + nameLength + buf.readUInt16LE(p + 30) + buf.readUInt16LE(p + 32);
  }
  return files;
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const plain = (markup) => markup
  .replace(/<[^>]+>/g, '')
  .replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (m, hex, dec, name) =>
    (name ? ENTITIES[name] ?? m : String.fromCodePoint(hex ? parseInt(hex, 16) : Number(dec))))
  .replace(/\s+/g, ' ')
  .trim();

/** First three columns (id, English, Chinese) of the rows of an .ods spreadsheet, without the heading. */
function odsRows(ods) {
  const xml = unzip(ods).find(([name]) => name === 'content.xml')[1].toString('utf8');
  const rows = [];
  for (const [, row] of xml.matchAll(/<table:table-row\b[^>]*>(.*?)<\/table:table-row>/gs)) {
    const cells = [...row.matchAll(/<table:table-cell\b[^>]*?(?:\/>|>(.*?)<\/table:table-cell>)/gs)].map((m) => plain(m[1] ?? ''));
    if (/^\d+$/.test(cells[0]) && cells[1] && cells[2]) rows.push(cells.slice(0, 3));
  }
  return rows;
}

/** A glossary offered as a zip of spreadsheets. The file name changes with each update, so look it up. */
async function download(file, listings) {
  const links = listings.flatMap((html) => [...html.matchAll(/href="(\/media\/terms_data\/[^"]+\.zip)"/g)].map((m) => m[1]));
  const link = links.find((l) => new RegExp(`/${file}壓縮檔(_\\w+)?\\.zip$`).test(decodeURIComponent(l)));
  if (!link) throw new Error(`${file}: not in the download list`);
  return unzip(await get(link)).flatMap(([, ods]) => odsRows(ods));
}

/** A dictionary without a download: read all its search results. Its ids are shortened hashes. */
async function search(name) {
  const page = (n) => getText(`/search/?${new URLSearchParams({
    query_term: '*', query_field: 'title', query_op: '', match_type: 'phrase', filter_bool: 'and',
    filter_field: 'subcategory_2.raw', filter_op: 'term', filter_term: `'${name}'`, tabaction: 'browse',
    page_size: PAGE, page: n,
  })}`);
  const first = await page(1);
  const total = Number(first.match(/結果共[^0-9]*([\d,]+)/)?.[1].replace(',', ''));
  if (!total) throw new Error(`${name}: no search results`);
  const rest = await pool(Array.from({ length: Math.ceil(total / PAGE) - 1 }, (_, i) => i + 2), page);
  const cell = (label) => `aria-label="${label}">\\s*<a href="/detail/([0-9a-f]+)/[^>]*>(.*?)</a>`;
  const row = new RegExp(`${cell('英文詞彙')}.*?${cell('中文詞彙')}`, 'gs');
  const rows = [first, ...rest].flatMap((html) => [...html.matchAll(row)].map((m) => [m[1].slice(0, 8), plain(m[2]), plain(m[4])]));
  if (rows.length !== total) throw new Error(`${name}: read ${rows.length} of ${total} entries`);
  return rows;
}

fs.mkdirSync(TERMS_DIR, { recursive: true });
const listings = await pool([['1', 1], ['1', 2], ['10', 1]], ([kind, n]) =>
  getText(`/download/${kind}/?page=${n}&page_size=100&order_by=content`));
for (const [name, { file }] of Object.entries(GLOSSARIES)) {
  const rows = file ? await download(file, listings) : await search(name);
  const ids = new Set(rows.map((r) => r[0]));
  if (!rows.length || ids.size !== rows.length) throw new Error(`${name}: ${rows.length} entries, ${ids.size} ids`);
  fs.writeFileSync(`${TERMS_DIR}/${name}.json`, `[\n${rows.map((r) => JSON.stringify(r)).join(',\n')}\n]\n`);
  console.log(`${name}: ${rows.length} entries`);
}
