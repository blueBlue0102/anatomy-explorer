import { LANGUAGES, lang, saveLanguage, t } from '../i18n/index.js';

/** Sidebar language menu. The page reloads in the new language; the address bar carries the view over. */
export function initLanguage(share) {
  const box = document.getElementById('language');
  const btn = document.getElementById('language-btn');
  const menu = document.getElementById('language-menu');

  const setOpen = (open) => {
    menu.hidden = !open;
    btn.classList.toggle('active', open);
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', () => setOpen(menu.hidden));
  // Close on a press or a focus move anywhere else.
  document.addEventListener('pointerdown', (e) => { if (!box.contains(e.target)) setOpen(false); }, true);
  box.addEventListener('focusout', (e) => { if (e.relatedTarget && !box.contains(e.relatedTarget)) setOpen(false); });
  box.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || menu.hidden) return;
    e.stopPropagation(); // Esc would also clear the selection
    setOpen(false);
    btn.focus();
  });

  for (const l of LANGUAGES) {
    const b = document.createElement('button');
    b.textContent = l.name;
    b.lang = l.id;
    if (l.id === lang) b.setAttribute('aria-current', 'true');
    b.addEventListener('click', () => {
      setOpen(false);
      if (l.id === lang) return;
      if (!saveLanguage(l.id)) {
        share.toast(t('language.blocked'));
        return;
      }
      share.flush();
      location.reload();
    });
    menu.append(b);
  }
}
