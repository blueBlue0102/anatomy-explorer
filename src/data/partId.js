/** Id of a model part: its English name in lower case with underscores ("Femur" → femur). */
export const slugify = (name) =>
  name.replace(/[()*]/g, '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

/** "Femur.l" → { id: 'femur', side: 1, name: 'Femur' } (Z-Anatomy marks the body's left/right with .l/.r). */
export function parsePartName(raw) {
  const m = raw.match(/^(.*)\.([lr])$/);
  const name = (m ? m[1] : raw).trim();
  return { id: slugify(name), side: m ? (m[2] === 'l' ? 1 : -1) : 0, name };
}
