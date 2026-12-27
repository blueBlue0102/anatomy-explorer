# Credits

- **3D anatomy model**: [Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy) by Gauthier Kervyn
  and Marcin Zielinski, licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
  It is derived from **BodyParts3D**, © The Database Center for Life Science, licensed under
  [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/).
  The files in `public/models/` are converted, simplified versions (see `tools/`). They are shared under the same
  CC BY-SA 4.0 license.
- **Exercise library**: [free-exercise-db](https://github.com/yuhonas/free-exercise-db) by yuhonas, released into
  the public domain under the [Unlicense](https://unlicense.org/). `public/data/exercises.json`,
  `src/i18n/en/exercises.js` and `src/i18n/en/steps.json` are a trimmed copy;
  the photos are **not** covered: they come from an earlier project and their copyright is unclear
  ([discussion](https://github.com/yuhonas/free-exercise-db/issues/13)). They are not included in this repository.
  The app loads them from free-exercise-db, or from a local copy in `public/exercises/` that git ignores.
- **Studio lighting**: `public/env/studio_small_09_1k.hdr` from [Poly Haven](https://polyhaven.com/a/studio_small_09), CC0.
- **Muscle facts** (`src/data/muscleInfo.js`): origin, insertion, action and nerve summaries written for this
  project from standard anatomy references, in plain language. They are meant for learning; check a
  textbook before relying on them clinically.
