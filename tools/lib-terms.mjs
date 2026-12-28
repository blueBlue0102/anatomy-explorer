// The official glossaries that translations may cite, in order of preference.
import fs from 'node:fs';

export const TERMS_DIR = '.terms';

/** Name used in source comments → `file`: name in the site's download list (none: read through the search). */
export const GLOSSARIES = {
  醫學名詞: { file: '醫學名詞' },
  人體解剖學: { file: '人體解剖學' },
  兩岸醫學名詞: { file: '兩岸對照名詞-醫學' },
  體育名詞: { file: '教育學名詞-體育名詞' },
  體育運動詞庫: {},
};

/** glossary → id → { en, zh }. Throws when the glossaries have not been downloaded. */
export function loadTerms() {
  return Object.fromEntries(Object.keys(GLOSSARIES).map((name) => {
    const file = `${TERMS_DIR}/${name}.json`;
    if (!fs.existsSync(file)) throw new Error(`${file} is missing: run \`npm run terms\` first`);
    return [name, new Map(JSON.parse(fs.readFileSync(file, 'utf8')).map(([id, en, zh]) => [id, { en, zh }]))];
  }));
}

/**
 * The Chinese terms in an official entry: "髕骨；膝蓋骨" → 髕骨, 膝蓋骨. Notes in brackets and the asterisks of
 * the anatomy glossary are left out: "(正性)對比劑" → 對比劑. Square brackets add a word that tells similar
 * terms apart, so the word stays: "伸拇[趾]短肌" → 伸拇趾短肌.
 */
export const variants = (zh) => zh
  .replace(/（.*?）|\(.*?\)|｛.*?｝|\{.*?\}|[*[\]]/g, '')
  .split(/[；;]/).map((s) => s.trim()).filter(Boolean);

/** Variants as they appear inside a longer term: adjectives lose their 的 (循環的 → 循環系統). */
export const parts = (zh) => variants(zh).map((v) => (v.length > 1 ? v.replace(/的$/, '') : v));

/** How a source comment cites an entry. The official Chinese is added when `text` words it differently. */
export function cite(glossary, id, { en, zh }, text) {
  return `${glossary} ${id} "${en}"${text.includes(zh) ? '' : `（原文：${zh}）`}`;
}
