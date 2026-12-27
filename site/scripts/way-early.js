// Runs in the head of "From one to another", before the first paint. The engine's theme.js keeps room for the answer
// of a search; a question on this page has two names, and this file says that they were asked, so that nothing moves.
(function () {
  var asked = new URLSearchParams(location.hash.slice(1));
  if (asked.get('from') && asked.get('to')) document.documentElement.setAttribute('data-asked', '');
})();
