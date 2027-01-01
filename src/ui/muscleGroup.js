import * as THREE from 'three';
import { BACK_TAGS, MUSCLE_TAGS } from '../data/muscleTags.js';
import { entryText, t } from '../i18n/index.js';
import { PRESETS } from './layers.js';

// Role in the group → highlight in src/app.js and dot colour in style.css.
const TINTS = { main: 'primary', assist: 'secondary', partial: 'partial' };

/**
 * Shows a whole muscle group, such as the hip flexors, on the body: its muscles are coloured by role and the
 * other muscles are hidden, because many groups lie deep. Stored as `app.muscleGroup`.
 */
export function initMuscleGroup(app) {
  const bar = document.getElementById('group-bar');
  const nameEl = document.getElementById('group-name');
  const legend = document.getElementById('group-legend');
  const othersBtn = document.getElementById('group-others');
  const state = { tag: null, others: false };
  let painting = false; // our own 'muscle-tint' event

  const render = () => {
    bar.hidden = !state.tag;
    if (!state.tag) return;
    nameEl.textContent = entryText('tags', state.tag).name;
    const roles = new Set(Object.values(MUSCLE_TAGS[state.tag]));
    legend.replaceChildren(...Object.keys(TINTS).filter((r) => roles.has(r)).map((r) => {
      const item = document.createElement('span');
      const dot = document.createElement('i');
      dot.className = `dot ${TINTS[r]}`;
      item.append(dot, t(`group.${r}`));
      return item;
    }));
    othersBtn.textContent = t(state.others ? 'group.hideOthers' : 'group.showOthers');
  };

  const setState = (tag, others = false) => {
    Object.assign(state, { tag, others });
    render();
    app.emit('muscle-group', state.tag);
  };

  /** Tint the group's muscles and return them. */
  const paint = () => {
    const members = MUSCLE_TAGS[state.tag];
    const map = new Map();
    const hidden = [];
    for (const p of app.body.parts.values()) {
      if (p.layer !== 'muscles') continue;
      if (Object.hasOwn(members, p.id)) map.set(p.key, TINTS[members[p.id]]);
      else if (!state.others) hidden.push(p.key);
    }
    painting = true;
    app.setMuscleTint(map, hidden);
    painting = false;
    // A selected muscle that is now hidden would leave its panel open with nothing to see.
    if (app.muscleHidden.has(app.selectedKey)) app.select(null);
    return map;
  };

  const show = (tag, { others = false } = {}) => {
    if (!app.body || !Object.hasOwn(MUSCLE_TAGS, tag) || app.quiz?.active) return;
    app.exercises?.clear();
    app.isolate(null);
    app.setAllLayers(PRESETS.muscles);
    setState(tag, others);
    const map = paint();

    const box = new THREE.Box3();
    for (const key of map.keys()) box.union(app.partBox(key));
    const size = box.getSize(new THREE.Vector3());
    const { H } = app.body.P;
    // Narrow screens need more distance for both arms to fit.
    const { fov, aspect } = app.view.camera;
    const fitWidth = (size.x / 2 + H * 0.03) / (Math.tan(THREE.MathUtils.degToRad(fov / 2)) * aspect) + size.z / 2;
    app.view.setView(BACK_TAGS.has(tag) ? 'back' : 'front', {
      y: box.getCenter(new THREE.Vector3()).y,
      dist: Math.max(fitWidth, Math.min(H * 2.2, Math.max(H * 0.6, size.length() * 2))),
    });
  };

  const clear = () => {
    if (!state.tag) return;
    setState(null);
    app.setMuscleTint(null);
  };

  // An exercise or a workout has taken over the colours.
  app.on('muscle-tint', () => {
    if (!painting && state.tag) setState(null);
  });

  othersBtn.addEventListener('click', () => {
    app.isolate(null); // isolation would keep the group out of sight
    setState(state.tag, !state.others);
    paint();
  });
  document.getElementById('group-clear').addEventListener('click', clear);
  document.getElementById('quiz-start').addEventListener('click', clear); // the quiz needs every muscle

  // On small screens the info panel sits below the bar, whose height depends on the text.
  new ResizeObserver(() => {
    document.getElementById('app').style.setProperty('--group-bar-h', `${bar.offsetHeight}px`);
  }).observe(bar);

  app.muscleGroup = {
    show,
    clear,
    get active() { return state.tag; },
    /** For share links: "hip_flexors", or "hip_flexors.all" with the other muscles shown. */
    shareState: () => state.tag && `${state.tag}${state.others ? '.all' : ''}`,
    applyShareState(text) {
      const [tag, others] = text?.split('.') ?? [];
      if (!tag || !Object.hasOwn(MUSCLE_TAGS, tag)) {
        clear();
        return;
      }
      if (app.quiz?.active) app.quiz.end(); // no group is shown during a quiz
      show(tag, { others: others === 'all' });
    },
  };
}
