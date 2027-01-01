'use strict';
// Почта берётся из velimit.json, чтобы менять её в одном месте.
fetch('/velimit.json', { cache: 'no-cache' }).then((r) => r.json()).then(({ contact }) => {
  if (!contact) return;
  document.querySelectorAll('.mail').forEach((a) => { a.textContent = contact; a.href = `mailto:${contact}`; });
});
