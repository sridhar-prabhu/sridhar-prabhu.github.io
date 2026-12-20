// Freeze GIFs on their first frame. Keep ordinary images unchanged.
async function prepareGif(image) {
  const source = image.src;
  if (!/\.gif$/i.test(new URL(source).pathname)) return;

  // Drawing an animated image to canvas gives its first frame.
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  canvas.getContext('2d').drawImage(image, 0, 0);
  const still = await new Promise(resolve => canvas.toBlob(resolve));
  if (!still) return;
  const poster = URL.createObjectURL(still);
  image.tabIndex = 0;
  image.setAttribute('role', 'button');
  image.setAttribute('aria-label', 'Play animation: ' + image.alt);
  image.title = 'Hover to play, or tap or press Enter to toggle';

  function play(active) {
    image.src = active ? source : poster;
    image.setAttribute('aria-pressed', String(active));
  }
  function toggle() {
    play(image.getAttribute('aria-pressed') !== 'true');
  }
  image.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse') play(true);
  });
  image.addEventListener('pointerleave', e => {
    if (e.pointerType === 'mouse') play(false);
  });
  image.addEventListener('click', toggle);
  image.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!e.repeat) toggle();
    }
  });
  image.addEventListener('blur', () => play(false));
  play(matchMedia('(hover: hover)').matches && image.matches(':hover'));
}

for (const image of document.querySelectorAll('article img')) {
  // Fall back to normal animation if a remote image blocks canvas access.
  prepareGif(image).catch(() => {});
}
