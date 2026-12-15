/* The box on the Writing page that draws one very short story at random, in the page's language.
   The stories live in stories/tiny.json: [{ "id", "date", "he", "en", "img"? }, …]; "img" is a photo from the original post,
   in stories/tiny-media/. Runs after lang.js. */
(() => {
  const box = document.getElementById('tiny');
  if (!box) return;
  const he = document.documentElement.lang === 'he';
  const text = document.getElementById('tiny-text');
  const media = document.getElementById('tiny-media');
  let list = [], last = -1;
  const show = () => {
    let i;
    do { i = Math.floor(Math.random() * list.length); } while (list.length > 1 && i === last);
    last = i;
    text.textContent = he ? list[i].he : list[i].en;
    media.replaceChildren();
    if (list[i].img) {
      const im = new Image();
      im.src = list[i].img;
      im.alt = he ? 'תמונה מהציוץ המקורי' : 'Photo from the original post';
      media.append(im);
    }
  };
  fetch('stories/tiny.json')
    .then((r) => r.json())
    .then((all) => {
      list = all.filter((s) => (he ? s.he : s.en));
      if (!list.length) return;
      show();
      box.hidden = false;
      document.getElementById('tiny-next').addEventListener('click', show);
    })
    .catch(() => { /* no stories file: the box stays hidden */ });
})();
