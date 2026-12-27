// Writes a generated table of src/i18n/en/ as a JS module.
import fs from 'node:fs';

const key = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : quote(k));
const quote = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

/** `sections` is a list of [heading or null, [[id, text], …]]. */
export function writeTable(file, comment, sections) {
  const body = sections.map(([heading, rows]) => (heading ? `  // ---------- ${heading} ----------\n` : '')
    + rows.map(([id, text]) => `  ${key(id)}: ${quote(text)},\n`).join('')).join('\n');
  fs.writeFileSync(file, `/**\n${comment.map((l) => ` * ${l}\n`).join('')} */\nexport default {\n${body}};\n`);
}
