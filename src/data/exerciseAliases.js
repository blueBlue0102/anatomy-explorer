/**
 * Other names that people search for, such as gym abbreviations: exercise id → aliases, separated by commas.
 * They are only used by the exercise search, in every language, and are never displayed. English and Chinese
 * both work, and upper and lower case are the same.
 *
 * The exercise that an abbreviation usually means has just the abbreviation, which lists it first. A variant
 * has a word in front of it ("deficit RDL"), so it is found too, but comes later.
 *
 * Run `npm run check-aliases` after each change. The ids are in src/i18n/en/exercises.js.
 */
export const EXERCISE_ALIASES = {
  // Romanian deadlift
  Romanian_Deadlift: 'RDL',
  Romanian_Deadlift_from_Deficit: 'deficit RDL',
  // Its steps say "stiff legged deadlift" on one leg, which is nearly the same movement
  'Kettlebell_One-Legged_Deadlift': 'single-leg RDL, 單腿RDL, 單腿羅馬尼亞硬舉',
};

/** Aliases of an exercise as a list, empty when it has none. */
export const aliasesOf = (id) => EXERCISE_ALIASES[id]?.split(/[,、]/).map((s) => s.trim()) ?? [];
