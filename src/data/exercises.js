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

let pending = null;
let byId = new Map();

/**
 * The free-exercise-db library, fetched once and shared by the panel, quiz and links.
 * Each exercise gets `region` plus lower-case search text: `lname` (name), `main` (tags and
 * primary muscles) and `hay` (everything, including secondary muscles).
 */
export function loadExercises() {
  pending ??= fetch(DATA_URL)
    .then((res) => {
      if (!res.ok) throw new Error(`${DATA_URL}: HTTP ${res.status}`);
      return res.json();
    })
    .then((all) => {
      const data = all.map((e) => {
        const main = [e.equipment, e.category, e.level, e.force, e.mechanic, regionOf(e), ...e.primaryMuscles]
          .filter(Boolean).join(' ').toLowerCase();
        const lname = e.name.toLowerCase();
        return { ...e, region: regionOf(e), lname, main, hay: `${lname} ${main} ${e.secondaryMuscles.join(' ')}` };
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
