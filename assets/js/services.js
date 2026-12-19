// The links and listings work without JavaScript. Keep search terms on this device.
const directory = document.querySelector('.directory');
const search = directory.querySelector('#directory-search');
const topic = directory.querySelector('#directory-topic');
const jumps = directory.querySelector('.directory-jumps');
const status = directory.querySelector('.directory-status');
const count = status.querySelector('[data-count]');
const empty = status.querySelector('[data-empty]');
const [shown, total] = count.querySelectorAll('strong');
const groups = [...directory.querySelectorAll('.service-group')].map(section => ({
  section,
  heading: section.querySelector('h2'),
  entries: [...section.querySelectorAll('li')],
}));

for (const link of jumps.querySelectorAll('a')) {
  topic.add(new Option(link.textContent, link.hash.slice(1)));
}
total.textContent = String(groups.reduce((sum, group) => sum + group.entries.length, 0));

function normalise(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[’']/g, '');
}

function filterDirectory() {
  const words = normalise(search.value).trim().split(/\s+/);
  let matches = 0;
  for (const { section, heading, entries } of groups) {
    const included = !topic.value || section.id === topic.value;
    let groupMatches = 0;
    for (const entry of entries) {
      // Read the current page language, including any translated labels.
      const content = normalise([
        heading.textContent, entry.querySelector('h3 a').firstChild.textContent,
        entry.querySelector('p').textContent, entry.querySelector('bdi')?.textContent,
        entry.dataset.terms,
      ].join(' '));
      entry.hidden = !included || !words.every(word => content.includes(word));
      if (!entry.hidden) groupMatches++;
    }
    section.hidden = groupMatches === 0;
    matches += groupMatches;
  }
  shown.textContent = String(matches);
  count.hidden = !matches;
  empty.hidden = matches > 0;
}

function clearFilters() {
  search.value = '';
  topic.value = '';
  filterDirectory();
}

search.addEventListener('input', filterDirectory);
topic.addEventListener('change', filterDirectory);
directory.querySelector('#clear-filters').addEventListener('click', () => {
  clearFilters();
  search.focus();
});
directory.querySelectorAll('.directory-return').forEach(link => {
  link.addEventListener('click', clearFilters);
});

// A saved topic link must still work when a browser restores old form values.
function revealDestination() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.classList.contains('service-group') && target.hidden) {
    clearFilters();
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
}
window.addEventListener('hashchange', revealDestination);
window.addEventListener('pageshow', () => {
  filterDirectory();
  revealDestination();
});

jumps.hidden = true;
directory.querySelector('.directory-tools').hidden = false;
status.hidden = false;
filterDirectory();
