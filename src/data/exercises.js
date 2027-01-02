import { englishText, label, loadSteps, translation } from '../i18n/index.js';
import { aliasesOf } from './exerciseAliases.js';
import { regionOf } from './exerciseMuscles.js';

const DATA_URL = `${import.meta.env.BASE_URL}data/exercises.json`;
// Photos are not in the repository (their copyright is unclear, see CREDITS.md). A local copy in
// public/exercises/ is used when there is one; otherwise they load from free-exercise-db.
const LOCAL_IMG_URL = `${import.meta.env.BASE_URL}exercises/`;
const REMOTE_IMG_URL = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';

/** Shows an exercise photo in `img`: the local copy, then the remote one, then `onMissing()`. */
export function loadPhoto(img, path, onMissing) {
  img.onerror = () => {
    img.onerror = onMissing;
    img.src = REMOTE_IMG_URL + path;
  };
  img.src = LOCAL_IMG_URL + path;
}

async function loadData() {
  const res = await fetch(DATA_URL);
  if (!res.ok) throw new Error(`${DATA_URL}: HTTP ${res.status}`);
  return res.json();
}

let pending = null;
let byId = new Map();

/**
 * The free-exercise-db library, fetched once and shared by the panel, quiz and links.
 * Each exercise gets `region`, `label` and `steps` (name and instructions in the current language), plus
 * lower-case search text in English and the current language: `lnames` (name and aliases), `main` (tags and primary
 * muscles) and `hay` (everything, including secondary muscles).
 */
export function loadExercises() {
  pending ??= Promise.all([loadData(), loadSteps()])
    .then(([all, stepsOf]) => {
      const data = all.map((e) => {
        const region = regionOf(e);
        const english = englishText('exercises', e.id) ?? e.id;
        const name = translation('exercises', e.id) ?? english;
        const lnames = [...new Set([english, name, ...aliasesOf(e.id)])].map((s) => s.toLowerCase());
        const words = (tags) => tags.filter(([, v]) => v)
          .flatMap(([kind, v]) => [...new Set([v, label(kind, v)])]).join(' ').toLowerCase();
        const muscles = (groups) => groups.map((g) => ['muscle', g]);
        const main = words([
          ['equipment', e.equipment], ['category', e.category], ['level', e.level], ['force', e.force],
          ['mechanic', e.mechanic], ['region', region], ...muscles(e.primaryMuscles),
        ]);
        return {
          ...e,
          region,
          label: name,
          steps: stepsOf(e.id),
          lnames,
          main,
          hay: `${lnames.join(' ')} ${main} ${words(muscles(e.secondaryMuscles))}`,
        };
      });
      byId = new Map(data.map((e) => [e.id, e]));
      return data;
    })
    .catch((err) => {
      pending = null; // allow a retry
      throw err;
    });
  return pending;
}

/** An exercise by id, once `loadExercises()` has resolved. */
export const getExercise = (id) => byId.get(id) ?? null;
