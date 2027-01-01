import exercises from './exercises.js';
import labels from './labels.js';
import muscles from './muscles.js';
import parts from './parts.js';
import structures from './structures.js';
import tags from './tags.js';
import ui from './ui.js';

/**
 * English, the source text and the fallback for every other language.
 * Exercise steps (steps.json) are loaded separately, by loadSteps().
 */
export default { ui, labels, parts, structures, muscles, tags, exercises };
