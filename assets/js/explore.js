// Explore and Facts start as usable links and readable sections without scripts.
const directory = document.querySelector('.explore-topic-nav');
const accordion = document.getElementById('learning-content');
const topics = [...directory.querySelectorAll('a[href^="#"]')].map(link => ({
  link,
  panel: document.getElementById(link.hash.slice(1)),
}));

if (topics.length && topics.every(({ panel }) => panel?.parentElement === accordion)) {
  const header = document.querySelector('.site-header');

  function expand(selected) {
    for (const { button, panel } of topics) {
      panel.hidden = panel !== selected;
      button.setAttribute('aria-expanded', String(!panel.hidden));
    }
  }

  function revealButton(button, opening) {
    // Closing a tall section above the chosen button may move it off screen.
    const rect = button.getBoundingClientRect();
    const top = Math.max(0, header.getBoundingClientRect().bottom) + 12;
    const space = opening ? Math.min(140, window.innerHeight / 3) : 0;
    if (rect.top < top || rect.bottom + space > window.innerHeight) {
      window.scrollBy({ top: rect.top - top, behavior: 'instant' });
    }
  }

  for (const topic of topics) {
    const { link, panel } = topic;
    const heading = document.createElement('h2');
    heading.className = 'topic-heading';
    const button = document.createElement('button');
    topic.button = button;
    button.type = 'button';
    button.id = 'topic-' + panel.id;
    button.className = link.className;
    button.setAttribute('aria-controls', panel.id);
    button.append(...link.childNodes);
    heading.append(button);
    panel.setAttribute('aria-labelledby', button.id);
    panel.before(heading);

    button.addEventListener('click', () => {
      const opening = panel.hidden;
      const url = new URL(location.href);
      url.hash = opening ? panel.id : '';
      history.pushState(null, '', url);
      expand(opening ? panel : null);
      button.focus({ preventScroll: true });
      revealButton(button, opening);
    });
  }

  accordion.className = 'explore-topic-nav topic-accordion';
  accordion.setAttribute('role', 'group');
  accordion.setAttribute('aria-labelledby', directory.getAttribute('aria-labelledby'));
  directory.replaceWith(accordion);

  function followLocation(initial = false) {
    const target = document.getElementById(location.hash.slice(1));
    const selected = topics.find(({ button, panel }) => button === target || panel.contains(target));
    const wasHidden = selected?.panel.hidden;
    expand(selected?.panel);
    if (!selected) return;

    // The gallery handles its own slide selection and scroll for saved photo links.
    if (target === selected.panel || target === selected.button) {
      revealButton(selected.button, true);
    } else if (target.matches('.learning-card > [tabindex="-1"]')) {
      // Focus the linked heading after expansion so Tab leads to its source.
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
    } else if (selected.panel.classList.contains('facts-section')) {
      // The browser cannot jump to a resource until its parent topic is open.
      if (initial || wasHidden) target.scrollIntoView({ block: 'start', behavior: 'instant' });
    } else if (target.id === 'history-stories') {
      const showStories = () => {
        if (location.hash === '#history-stories') {
          target.scrollIntoView({ block: 'start', behavior: 'instant' });
        }
      };
      // On a fresh load the gallery above the stories still has six visible slides.
      // Once it is set up, leave links in an open panel to the browser.
      if (initial) document.addEventListener('DOMContentLoaded', showStories, { once: true });
      else if (wasHidden) showStories();
    }
  }

  followLocation(true);
  window.addEventListener('hashchange', () => followLocation());
}
