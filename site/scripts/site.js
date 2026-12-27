// What every page of The Catchline does with a script: the theme switch, the fields that lead to the search, and
// the cross-fade of "Read on". A page is complete without this file.
const root = document.documentElement;
/** The address of a search, as the search page reads it: the words and the one kind stand behind the "#". */
const searchAddress = (q, scope) => `/search/#${new URLSearchParams({ q, ...(scope ? { in: scope } : {}) })}`;

// The theme switch. It is hidden until this script runs; without it the page follows the device.
const dark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
for (const button of document.querySelectorAll('[data-switch="theme"]')) {
  const say = () => {
    button.textContent = dark() ? button.dataset.dark : button.dataset.light;
    // The name begins with the word on the button, so that a person who speaks to the device can say what they see.
    button.setAttribute('aria-label', `${button.textContent}. ${dark() ? button.dataset.nameDark : button.dataset.nameLight}`);
  };
  button.addEventListener('click', () => {
    const next = dark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* The choice then holds for this page only. */ }
    say();
  });
  say();
  button.hidden = false;
}

// A field that leads to the search. The words go behind the "#" of the address, which a browser sends to no server.
for (const form of document.querySelectorAll('form[data-find]')) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const words = form.querySelector('input').value.trim();
    location.assign(words ? searchAddress(words, form.dataset.find) : '/search/');
  });
}

// "Read on": the next tablet comes in a cross-fade, and only after a catchline. Every other way from page to page
// opens at once, and so does this one for a visitor who asked the device for less movement.
let readOn = false;
addEventListener('click', (event) => { readOn = Boolean(event.target instanceof Element && event.target.closest('a[data-read-on]')); }, true);
addEventListener('pageswap', (event) => {
  if (!event.viewTransition) return;
  if (readOn) { try { sessionStorage.setItem('read-on', '1'); } catch { event.viewTransition.skipTransition(); } } else event.viewTransition.skipTransition();
});
addEventListener('pagereveal', (event) => {
  let asked = false;
  try { asked = sessionStorage.getItem('read-on') === '1'; sessionStorage.removeItem('read-on'); } catch { /* No store: no movement. */ }
  if (event.viewTransition && !asked) event.viewTransition.skipTransition();
  // On the next page the focus is at the top.
  if (asked) document.getElementById('main')?.focus({ preventScroll: true });
});
