/**
 * One test per search word: (lower-case text) → whether the word is in it. Words in Latin letters or digits must
 * start a word of the text, so "rdl" does not find "hurdle". A word may also continue the one before it: "pull up"
 * finds "pullups". Chinese has no spaces between words, so it matches anywhere.
 */
export function wordTests(words) {
  return words.map((word, i) => {
    if (!/^[a-z0-9]/.test(word)) return (text) => text.includes(word);
    const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const before = i ? `(?:${escape(words[i - 1])})?` : '';
    const re = new RegExp(`(?<![a-z0-9])${before}${escape(word)}`);
    return (text) => re.test(text);
  });
}
