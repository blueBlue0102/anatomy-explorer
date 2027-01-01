import * as THREE from 'three';
import { LAYERS } from '../body/loadBody.js';
import { describe, displayName, inlineName } from '../data/structures.js';
import { partsForMuscle, groupsForPart } from '../data/exerciseMuscles.js';
import { loadExercises, loadPhoto } from '../data/exercises.js';
import { formatList, label, t, tParts } from '../i18n/index.js';
import { PRESETS } from './layers.js';

const GOOD = 0x34c77b;
const BAD = 0xff5a5f;
const HINT = 0xf5c542;
const MAX_TRIES = 3;

const muscleList = (groups) => formatList(groups.map((g) => label('muscle', g)));

/**
 * Two quizzes sharing one bar: "Find the ___" (click the named structure among the visible layers)
 * and "Which muscle does ___ mainly work?" (click a primary muscle of an exercise).
 */
export function initQuiz(app) {
  const bar = document.getElementById('quizbar');
  const targetEl = document.getElementById('quiz-target');
  const preEl = document.getElementById('quiz-pre');
  const postEl = document.getElementById('quiz-post');
  const imgEl = document.getElementById('quiz-img');
  const feedback = document.getElementById('quiz-feedback');
  const scoreEl = document.getElementById('quiz-score');
  const streakEl = document.getElementById('quiz-streak');
  const scope = document.getElementById('quiz-scope');
  const startBtn = document.getElementById('quiz-start');

  scope.append(
    new Option(t('quiz.scopeVisible'), 'visible'),
    ...LAYERS.map((l) => new Option(label('layer', l.id), l.id)),
    new Option(t('quiz.scopeExercise'), 'exercise'),
  );

  // target: a part key ("Find the") or an exercise ("Which muscle").
  const quiz = { active: false, mode: 'structure', target: null, correct: 0, asked: 0, streak: 0, tries: 0, history: [] };
  app.quiz = quiz;
  let nextTimer = null;
  let round = 0; // changes when a quiz starts or ends, so one that is still loading knows it is over
  let exercises = [];

  const say = (text, cls = '') => {
    feedback.textContent = text;
    feedback.className = `quiz-feedback ${cls}`;
  };
  const renderStats = () => {
    scoreEl.textContent = t('quiz.score', { correct: quiz.correct, asked: quiz.asked });
    streakEl.textContent = quiz.streak >= 2 ? `🔥 ${quiz.streak}` : '';
  };
  /** Show a question; its {name} goes in the highlighted element. */
  const ask = (key, name = '', img = null) => {
    const [pre, , post = ''] = tParts(key);
    preEl.textContent = pre;
    targetEl.textContent = name;
    postEl.textContent = post;
    imgEl.hidden = !img;
    if (img) loadPhoto(imgEl, img, () => { imgEl.hidden = true; });
  };

  // ---------- "Find the ___" ----------
  const candidates = () => {
    if (!app.body) return [];
    // Only parts with a curated description: the model has ~2,500 parts, many very obscure.
    const parts = [...app.body.parts.values()].filter((p) => describe(p.id));
    if (scope.value !== 'visible') return parts.filter((p) => p.layer === scope.value);
    return parts.filter((p) => app.isPickablePart(p));
  };

  const nextStructure = () => {
    if (scope.value !== 'visible') {
      // Make sure the quizzed layer can actually be clicked.
      const L = app.layers[scope.value];
      if (!L.visible || L.opacity < 0.5) app.setLayer(scope.value, { visible: true, opacity: 1 });
    }
    const pool = candidates().filter((p) => !quiz.history.includes(p.key));
    const all = pool.length ? pool : candidates();
    if (!all.length) {
      say(t('quiz.noLayer'), 'bad');
      ask('quiz.askPart', '…');
      quiz.target = null;
      return;
    }
    const p = all[Math.floor(Math.random() * all.length)];
    quiz.target = p.key;
    quiz.history = [...quiz.history.slice(-12), p.key];
    ask('quiz.askPart', displayName(p.id, p.side));
  };

  // ---------- "Which muscle does ___ mainly work?" ----------
  const nextExercise = () => {
    // Pick a muscle group first so the questions aren't mostly quads and chest.
    const byGroup = new Map();
    for (const e of exercises) {
      const g = e.primaryMuscles[0];
      if (quiz.history.includes(e.id) || !partsForMuscle(g, app.body).length) continue;
      if (!byGroup.has(g)) byGroup.set(g, []);
      byGroup.get(g).push(e);
    }
    const groups = [...byGroup.keys()];
    if (!groups.length) {
      quiz.history = [];
      return nextExercise();
    }
    const pool = byGroup.get(groups[Math.floor(Math.random() * groups.length)]);
    const e = pool[Math.floor(Math.random() * pool.length)];
    quiz.target = e;
    quiz.history = [...quiz.history.slice(-30), e.id];
    ask('quiz.askExercise', e.label, e.images[0]);
  };

  const targetKeys = (e) => e.primaryMuscles.flatMap((g) => partsForMuscle(g, app.body));

  const next = () => {
    clearTimeout(nextTimer);
    quiz.tries = 0;
    say('');
    if (quiz.mode === 'exercise') nextExercise();
    else nextStructure();
  };

  const flashTarget = (color, ms) => {
    if (quiz.mode === 'structure') {
      app.reveal(quiz.target);
      app.flash(quiz.target, color, ms);
      return;
    }
    for (const k of targetKeys(quiz.target)) app.flash(k, color, ms);
  };

  const reveal = () => {
    flashTarget(HINT, 1800);
    if (quiz.mode === 'structure') {
      app.focus(quiz.target);
      return;
    }
    const box = new THREE.Box3();
    for (const k of targetKeys(quiz.target)) box.union(app.partBox(k));
    if (!box.isEmpty()) app.view.focusBox(box);
  };

  const start = async () => {
    clearTimeout(nextTimer);
    const mine = ++round;
    Object.assign(quiz, {
      active: true, mode: scope.value === 'exercise' ? 'exercise' : 'structure',
      target: null, correct: 0, asked: 0, streak: 0, history: [],
    });
    app.emit('quiz', true);
    app.select(null);
    app.isolate(null);
    bar.hidden = false;
    startBtn.textContent = t('quiz.restart');
    renderStats();
    say('');
    if (quiz.mode === 'exercise') {
      ask('quiz.loading');
      try {
        exercises = await loadExercises();
      } catch {
        if (mine === round) say(t('ex.loadFailed'), 'bad');
        return;
      }
      if (mine !== round) return;
      app.setAllLayers(PRESETS.muscles);
      app.view.setView('front');
    }
    next();
  };

  const end = quiz.end = () => {
    clearTimeout(nextTimer);
    round++;
    quiz.active = false;
    app.emit('quiz', false);
    quiz.target = null;
    bar.hidden = true;
    startBtn.textContent = t('quiz.start');
  };

  /** Name of what was clicked: its exercise muscle group in exercise mode, else the part. */
  const nameOf = (key) => {
    if (quiz.mode === 'exercise') {
      const groups = groupsForPart(key, app.body);
      if (groups.length) return muscleList(groups);
    }
    const part = app.part(key);
    return inlineName(part.id, part.side);
  };

  const isCorrect = (key) => (quiz.mode === 'exercise'
    ? groupsForPart(key, app.body).some((g) => quiz.target.primaryMuscles.includes(g))
    : key === quiz.target);

  const answer = () => t('quiz.exerciseAnswer', { muscles: muscleList(quiz.target.primaryMuscles) });

  app.on('pick', (hit) => {
    if (!quiz.active || !quiz.target || !hit) return;
    if (isCorrect(hit.key)) {
      quiz.asked++;
      quiz.correct++;
      quiz.streak++;
      const praise = quiz.tries ? t('quiz.gotIt') : t('quiz.correct');
      if (quiz.mode === 'exercise') {
        flashTarget(GOOD, 1100);
        say(t('quiz.correctExercise', { praise, answer: answer() }), 'good');
      } else {
        app.flash(hit.key, GOOD, 900);
        say(praise, 'good');
      }
      quiz.target = null;
      renderStats();
      nextTimer = setTimeout(next, quiz.mode === 'exercise' ? 1800 : 1000);
      return;
    }
    if (quiz.mode === 'exercise' && !groupsForPart(hit.key, app.body).length) {
      // Thin sheets and ligaments (platysma, inguinal ligament…) sit over the muscles; don't count them.
      say(t('quiz.notExerciseMuscle', { name: nameOf(hit.key) }));
      return;
    }
    quiz.tries++;
    quiz.streak = 0;
    app.flash(hit.key, BAD, 700);
    if (quiz.tries >= MAX_TRIES) {
      quiz.asked++;
      const name = nameOf(hit.key);
      say(quiz.mode === 'exercise' ? t('quiz.outOfTriesExercise', { name, answer: answer() }) : t('quiz.outOfTries', { name }), 'bad');
      reveal();
      quiz.target = null;
      renderStats();
      nextTimer = setTimeout(next, 2400);
    } else {
      say(t('quiz.wrong', { name: nameOf(hit.key), n: MAX_TRIES - quiz.tries }), 'bad');
      renderStats();
    }
  });

  startBtn.addEventListener('click', start);
  scope.addEventListener('change', () => quiz.active && start());
  document.getElementById('quiz-end').addEventListener('click', end);
  document.getElementById('quiz-hint').addEventListener('click', () => {
    if (!quiz.target) return;
    flashTarget(HINT, 1500);
    quiz.tries = Math.max(quiz.tries, MAX_TRIES - 1);
    say(quiz.mode === 'exercise' ? t('quiz.hintExercise') : t('quiz.hintPart'));
  });
  document.getElementById('quiz-skip').addEventListener('click', () => {
    if (!quiz.target) return;
    quiz.asked++;
    quiz.streak = 0;
    if (quiz.mode === 'exercise') say(answer());
    reveal();
    quiz.target = null;
    renderStats();
    nextTimer = setTimeout(next, quiz.mode === 'exercise' ? 2200 : 1600);
  });

  // A reloaded body may not contain the current target.
  app.on('body', () => {
    if (quiz.active && quiz.mode === 'structure' && quiz.target && !app.part(quiz.target)) next();
  });
}
