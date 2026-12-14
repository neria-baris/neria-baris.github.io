/* The box on the Writing page that draws one very short story at random, in the page's language.
   The stories live in stories/tiny.json: [{ "id", "date", "he", "en" }, …]. Runs after lang.js. */
(() => {
  const box = document.getElementById('tiny');
  if (!box) return;
  const he = document.documentElement.lang === 'he';
  const text = document.getElementById('tiny-text');
  let list = [], last = -1;
  const show = () => {
    let i;
    do { i = Math.floor(Math.random() * list.length); } while (list.length > 1 && i === last);
    last = i;
    text.textContent = list[i];
  };
  fetch('stories/tiny.json')
    .then((r) => r.json())
    .then((all) => {
      list = all.map((s) => (he ? s.he : s.en)).filter(Boolean);
      if (!list.length) return;
      show();
      box.hidden = false;
      document.getElementById('tiny-next').addEventListener('click', show);
    })
    .catch(() => { /* no stories file: the box stays hidden */ });
})();
