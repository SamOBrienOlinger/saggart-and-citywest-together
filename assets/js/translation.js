export const translationLanguages = Object.freeze([
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', direction: 'rtl' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', direction: 'ltr' },
  { code: 'nl', label: 'Dutch', nativeLabel: 'Nederlands', direction: 'ltr' },
  { code: 'de', label: 'German', nativeLabel: 'Deutsch', direction: 'ltr' },
  { code: 'it', label: 'Italian', nativeLabel: 'Italiano', direction: 'ltr' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español', direction: 'ltr' },
  { code: 'pl', label: 'Polish', nativeLabel: 'Polski', direction: 'ltr' },
  { code: 'ro', label: 'Romanian', nativeLabel: 'Română', direction: 'ltr' },
  { code: 'pt', label: 'Portuguese', nativeLabel: 'Português', direction: 'ltr' },
  { code: 'zh-CN', label: 'Mandarin', nativeLabel: '简体中文', direction: 'ltr' },
  { code: 'uk', label: 'Ukrainian', nativeLabel: 'Українська', direction: 'ltr' }
]);

// Translate the original page, never a translated copy of a translated copy.
export const originalPageUrl = pageUrl => {
  const page = new URL(pageUrl);
  if (page.hostname.endsWith('.translate.goog')) {
    page.protocol = 'https:';
    // Match the exact Google Translate proxy hostname for each supported origin.
    // Keep previously shared GitHub Pages translation URLs working during cutover.
    const sourceHosts = {
      'www-saggart--citywest--together-socialfabricsoftware-com.translate.goog': 'www.saggart-citywest-together.socialfabricsoftware.com',
      'saggart--citywest--together-socialfabricsoftware-com.translate.goog': 'saggart-citywest-together.socialfabricsoftware.com',
      'samobrienolinger-github-io.translate.goog': 'samobrienolinger.github.io',
    };
    page.host = sourceHosts[page.hostname] ?? 'samobrienolinger.github.io';
    for (const key of [...page.searchParams.keys()]) if (key.startsWith('_x_tr_')) page.searchParams.delete(key);
  }
  if (!['https:', 'http:'].includes(page.protocol)) throw new Error('Unsupported page address');
  return page.href;
};

export const buildTranslationUrl = (language, pageUrl) => {
  if (!translationLanguages.some(item => item.code === language)) throw new Error('Unsupported translation language');
  const url = new URL('https://translate.google.com/translate');
  url.searchParams.set('sl', 'en');
  url.searchParams.set('tl', language);
  url.searchParams.set('u', originalPageUrl(pageUrl));
  return url.href;
};

export const initialiseTranslationControl = menu => {
  const target = location.hostname.endsWith('.translate.goog') ? new URLSearchParams(location.search).get('_x_tr_tl') : null;
  const language = translationLanguages.find(item => item.code === target);
  if (language) {
      document.documentElement.lang = language.code;
      document.documentElement.dir = language.direction;
  }
  if (!menu || menu.querySelector('.translate-menu')) return;

  const item = document.createElement('li');
  item.className = 'translate-menu notranslate';
  item.setAttribute('translate', 'no');

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'translate-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'translation-panel');
  toggle.setAttribute('aria-haspopup', 'true');
  toggle.setAttribute('aria-label', 'Languages');
  toggle.textContent = 'Languages';

  const panel = document.createElement('div');
  panel.id = 'translation-panel';
  panel.className = 'translation-panel';
  panel.hidden = true;

  const heading = document.createElement('p');
  heading.className = 'translation-heading';
  heading.textContent = 'Translate this page';

  const introduction = document.createElement('p');
  introduction.className = 'translation-introduction';
  introduction.textContent = 'Choose a language. A translated copy will open in a new tab.';

  const list = document.createElement('ul');
  list.className = 'translation-options';
  translationLanguages.forEach(language => {
    const listItem = document.createElement('li');
    const link = document.createElement('a');
    link.className = 'translation-link';
    link.href = buildTranslationUrl(language.code, location.href);
    link.dataset.language = language.code;
    if (language.code === target) link.setAttribute('aria-current', 'true');
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.hreflang = language.code;
    link.lang = language.code;
    link.textContent = `${language.nativeLabel} (${language.label})`;
    const newTab = document.createElement('span');
    newTab.className = 'sr-only';
    newTab.textContent = ' (opens in a new tab)';
    link.append(newTab);
    listItem.append(link);
    list.append(listItem);
  });

  if (language) {
    const englishItem = document.createElement('li');
    const english = document.createElement('a');
    english.className = 'translation-link translation-original';
    english.href = originalPageUrl(location.href);
    english.lang = 'en';
    english.hreflang = 'en';
    english.textContent = 'English (original)';
    englishItem.append(english);
    list.prepend(englishItem);
  }

  const note = document.createElement('p');
  note.className = 'translation-note';
  note.textContent = 'Machine translation by Google may contain errors.';

  panel.append(heading, introduction, list, note);
  item.append(toggle, panel);
  menu.append(item);

  const closePanel = returnFocus => {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => {
    // The reader may have moved to another section since opening the page.
    list.querySelectorAll('[data-language]').forEach(link => { link.href = buildTranslationUrl(link.dataset.language, location.href); });
    const original = list.querySelector('.translation-original');
    if (original) original.href = originalPageUrl(location.href);
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  });
  list.addEventListener('click', event => { if (event.target.closest('a')) closePanel(false); });
  menu.addEventListener('navigationclose', () => closePanel(false));
  item.addEventListener('focusout', event => {
    // A null target in WebKit can precede clicking a link inside this panel.
    if (event.relatedTarget && !item.contains(event.relatedTarget)) closePanel(false);
  });
  document.addEventListener('click', event => {
    if (!panel.hidden && !item.contains(event.target)) closePanel(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) {
      event.preventDefault();
      event.stopPropagation();
      closePanel(true);
    }
  }, true);
};
