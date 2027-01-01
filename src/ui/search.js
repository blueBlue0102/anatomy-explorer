import { searchParts, searchTags } from '../data/partSearch.js';
import { t } from '../i18n/index.js';

export function initSearch(app) {
  const input = document.getElementById('search');
  const list = document.getElementById('search-results');
  let results = [];
  let cursor = -1;

  const choose = ({ key, tag }) => {
    if (tag) {
      app.muscleGroup.show(tag);
      return;
    }
    app.reveal(key);
    app.select(key);
    app.focus(key);
  };

  const render = () => {
    list.innerHTML = '';
    const q = input.value.trim().toLowerCase();
    results = [];
    cursor = -1;
    if (!q || !app.body) return;
    // Whole muscle groups come first, unless a part is called exactly that ("supinator"). The quiz hides them: it needs every muscle on screen.
    const groups = app.quiz?.active ? [] : searchTags(q).map((g) => ({ ...g, note: t('search.group') }));
    const parts = searchParts(q, app.body.parts.values()).slice(0, 40);
    results = [...parts.filter((p) => p.exact), ...groups, ...parts.filter((p) => !p.exact)];
    if (!results.length) {
      list.innerHTML = '<li class="empty"></li>';
      list.firstChild.textContent = t('search.empty');
      return;
    }
    for (const r of results) {
      const li = document.createElement('li');
      li.innerHTML = `<span></span><span class="sys"></span>`;
      li.children[0].textContent = r.name;
      li.children[1].textContent = r.note;
      li.classList.toggle('group', !!r.tag);
      li.addEventListener('click', () => choose(r));
      li.addEventListener('mouseenter', () => app.hover(r.key ?? null));
      li.addEventListener('mouseleave', () => app.hover(null));
      list.append(li);
    }
  };

  const moveCursor = (d) => {
    if (!results.length) return;
    cursor = (cursor + d + results.length) % results.length;
    [...list.children].forEach((li, i) => li.classList.toggle('kb', i === cursor));
    list.children[cursor].scrollIntoView({ block: 'nearest' });
  };

  input.addEventListener('input', render);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); moveCursor(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveCursor(-1); }
    else if (e.key === 'Enter' && results.length) choose(results[Math.max(0, cursor)]);
    else if (e.key === 'Escape') { input.value = ''; render(); }
  });
  app.on('body', render);
  app.on('quiz', render);
}
