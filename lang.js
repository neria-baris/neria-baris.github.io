/* Language: ?lang=he or ?lang=en chooses it (and the browser remembers it); otherwise the last choice; default English.
   In Hebrew, every element with data-he shows that text instead, and only the [lang="he"] writing entries show.
   Loaded before site.js, so the menu labels site.js reads are already in the right language. */
(() => {
  const params = new URLSearchParams(location.search);
  let lang = params.get('lang');
  try {
    if (lang === 'he' || lang === 'en') localStorage.setItem('nb-lang', lang);
    else lang = localStorage.getItem('nb-lang');
  } catch (e) { /* storage blocked: fall back to the address alone */ }
  if (params.has('edit')) lang = 'en'; // the editor saves what is on screen, so it always edits the English text
  lang = lang === 'he' ? 'he' : 'en';
  document.documentElement.lang = lang;
  if (lang === 'he') document.querySelectorAll('[data-he]').forEach((el) => { el.textContent = el.getAttribute('data-he'); });
  const toggle = document.getElementById('lang-toggle');
  if (toggle) toggle.addEventListener('click', () => {
    const u = new URL(location.href);
    u.searchParams.set('lang', lang === 'he' ? 'en' : 'he');
    location.href = u.href;
  });
})();
