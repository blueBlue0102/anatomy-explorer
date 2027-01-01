import { describeText, displayName } from '../data/structures.js';
import { LAYERS } from '../body/loadBody.js';
import { groupsForPart } from '../data/exerciseMuscles.js';
import { muscleInfo } from '../data/muscleInfo.js';
import { tagsForPart } from '../data/muscleTags.js';
import { entryText, label, t } from '../i18n/index.js';

const LAYER_NAMES = Object.fromEntries(LAYERS.map((l) => [l.id, label('layer', l.id)]));

export function initInfoPanel(app) {
  const el = document.getElementById('info');
  const name = document.getElementById('info-name');
  const sys = document.getElementById('info-system');
  const sub = document.getElementById('info-sub');
  const desc = document.getElementById('info-desc');
  const isoBtn = document.getElementById('info-isolate');
  const tagsEl = document.getElementById('info-tags');
  const exLinks = document.getElementById('info-exercises');
  const $ = (id) => document.getElementById(id);
  const muscleEl = $('info-muscle');
  const moreEl = $('info-more');
  const moreBtn = $('info-more-btn');
  let showMore = false; // remembered while the page is open

  const renderMore = () => {
    moreEl.hidden = !showMore;
    moreBtn.textContent = showMore ? t('info.less') : t('info.more');
    moreBtn.setAttribute('aria-expanded', String(showMore));
  };
  moreBtn.addEventListener('click', () => {
    showMore = !showMore;
    renderMore();
  });

  // Clicking outside quiz mode selects (or clears) a part.
  app.on('pick', (hit) => {
    if (app.quiz?.active) return;
    app.select(hit ? hit.key : null);
  });

  app.on('select', (part) => {
    if (!part) {
      el.hidden = true;
      return;
    }
    const s = describeText(part.id);
    name.textContent = displayName(part.id, part.side);
    sys.textContent = s?.system ?? LAYER_NAMES[part.layer];
    sub.textContent = t('info.layer', { layer: LAYER_NAMES[part.layer] });
    desc.textContent = s?.description ?? '';
    desc.hidden = !s;
    const m = part.layer === 'muscles' ? muscleInfo(part.id) : null;
    muscleEl.hidden = !m;
    if (m) {
      $('info-action').textContent = m.action;
      $('info-origin').textContent = m.origin;
      $('info-insertion').textContent = m.insertion;
      $('info-nerve').textContent = m.nerve;
      renderMore();
    }
    el.hidden = false;
    el.scrollTop = 0;
    renderIso();
    renderTags(part);
    renderExerciseLinks(part);
  });

  /** Muscle groups of a part; pressing one shows the whole group, pressing it again clears it. */
  const renderTags = (part) => {
    const tags = part?.layer === 'muscles' && !app.quiz?.active ? tagsForPart(part.id) : [];
    tagsEl.hidden = !tags.length;
    tagsEl.replaceChildren(...tags.map(({ tag, role }) => {
      const b = document.createElement('button');
      const { name } = entryText('tags', tag);
      const on = app.muscleGroup.active === tag;
      b.className = 'info-tag';
      b.dataset.tag = tag;
      b.textContent = role === 'main' ? name : t(`group.with.${role}`, { tag: name });
      b.title = t(on ? 'group.clearHint' : 'group.show');
      b.setAttribute('aria-pressed', String(on));
      b.addEventListener('click', () => {
        if (app.muscleGroup.active === tag) app.muscleGroup.clear();
        else app.muscleGroup.show(tag);
        tagsEl.querySelector(`[data-tag="${tag}"]`)?.focus(); // the buttons were drawn again
      });
      return b;
    }));
  };
  for (const evt of ['muscle-group', 'quiz']) app.on(evt, () => renderTags(app.part(app.selectedKey)));

  /** "Exercises for biceps (63) →" for muscles that belong to an exercise muscle group. */
  const renderExerciseLinks = (part) => {
    const groups = part.layer === 'muscles' && app.body ? groupsForPart(part.key, app.body) : [];
    exLinks.hidden = !groups.length || !app.exercises;
    exLinks.innerHTML = '';
    if (exLinks.hidden) return;
    const links = groups.map((g) => {
      const b = document.createElement('button');
      b.className = 'info-link';
      b.textContent = t('info.exercises', { muscle: label('muscle', g) });
      b.addEventListener('click', () => app.exercises.showForMuscle(g));
      exLinks.append(b);
      return [g, b];
    });
    app.exercises.ready().then(() => {
      if (app.selectedKey !== part.key) return;
      for (const [g, b] of links) {
        b.textContent = t('info.exercisesCount', { muscle: label('muscle', g), n: app.exercises.countForMuscle(g) });
      }
    }).catch(() => {});
  };

  const renderIso = () => {
    const on = app.isolateKey && app.isolateKey === app.selectedKey;
    isoBtn.textContent = on ? t('info.showAll') : t('info.isolate');
    isoBtn.classList.toggle('active', !!on);
  };
  app.on('isolate', renderIso);

  document.getElementById('info-close').addEventListener('click', () => app.select(null));
  document.getElementById('info-focus').addEventListener('click', () => app.focus(app.selectedKey));
  isoBtn.addEventListener('click', () => {
    if (app.isolateKey === app.selectedKey) app.isolate(null);
    else {
      app.isolate(app.selectedKey);
      app.focus(app.selectedKey);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.target.matches('input, select, textarea')) return;
    if (e.key === 'Escape') {
      if (app.isolateKey) app.isolate(null);
      else app.select(null);
    } else if (e.key === 'f' || e.key === 'F') {
      app.focus(app.selectedKey);
    }
  });
}
