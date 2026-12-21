// Read frame boundaries and timing. The browser decodes each frame's pixels.
function splitGif(bytes) {
  const word = i => bytes[i] + 256 * bytes[i + 1];
  const palette = flags => flags & 128 ? 6 << (flags & 7) : 0;
  let i = 13 + palette(bytes[10]);
  const header = bytes.slice(0, i);
  const frames = [];
  let control = new Uint8Array();
  function skipBlocks() {
    while (i < bytes.length && bytes[i]) i += bytes[i] + 1;
    i++;
  }
  while (i < bytes.length) {
    const start = i, type = bytes[i++];
    if (type === 0x3b) break;
    if (type === 0x21) {
      const label = bytes[i++];
      skipBlocks();
      if (label === 0xf9) control = bytes.slice(start, i);
    } else if (type === 0x2c) {
      const x = word(i), y = word(i+2), w = word(i+4), h = word(i+6);
      i += 10 + palette(bytes[i+8]);
      skipBlocks();
      const delay = (control[4] | control[5] << 8) * 10;
      frames.push({x,y,w,h, delay: delay < 20 ? 100 : delay,
        disposal: (control[3] >> 2) & 7, control, data: bytes.subarray(start,i)});
      control = new Uint8Array();
    } else if (type !== 0) throw Error('Invalid GIF');
  }
  async function decode(frame) {
    const prefix = header.slice(), descriptor = frame.data.slice(0,10);
    prefix.set(descriptor.subarray(5,9),6);
    descriptor.fill(0,1,5);
    const blob = new Blob([prefix, frame.control, descriptor, frame.data.subarray(10),
      new Uint8Array([0x3b])], {type:'image/gif'});
    const url = URL.createObjectURL(blob);
    const img = new Image();
    try {
      img.src = url;
      await img.decode();
      return img;
    } finally { URL.revokeObjectURL(url); }
  }
  return {width:word(6),height:word(8),frames,decode};
}

async function prepareGif(image) {
  if (!/\.gif$/i.test(new URL(image.src).pathname)) return;
  const response = await fetch(image.src);
  if (!response.ok) return;
  const {width,height,frames,decode} = splitGif(new Uint8Array(await response.arrayBuffer()));
  if (frames.length < 2) return;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  let index = -1, restore;
  function paint(next, pixels) {
    const old = frames[index], frame = frames[next];
    if (!next) ctx.clearRect(0,0,width,height);
    else if (old.disposal === 2) ctx.clearRect(old.x,old.y,old.w,old.h);
    else if (old.disposal === 3 && restore) ctx.putImageData(restore,0,0);
    restore = frame.disposal === 3 ? ctx.getImageData(0,0,width,height) : null;
    ctx.drawImage(pixels,frame.x,frame.y);
    index = next;
    canvas.dataset.frame = next;
  }

  // Skip black lead-in frames before the first slide.
  // The sensing animation fades in from black. Frame 25 shows the full first slide.
  const startFrame = new URL(image.src).pathname.endsWith('/qcds_gif.gif') ? 25 : 0;
  const sample = document.createElement('canvas');
  sample.width = sample.height = 48;
  const preview = sample.getContext('2d',{willReadFrequently:true});
  for (let n=0; n<frames.length; n++) {
    paint(n,await decode(frames[n]));
    if (n < startFrame) continue;
    preview.drawImage(canvas,0,0,48,48);
    const pixels = preview.getImageData(0,0,48,48).data;
    if (pixels.some((value,k) => k%4 !== 3 && value > 12)) break;
  }

  // Pause the frame clock without clearing the canvas or losing elapsed time.
  let running = false, remaining = frames[index].delay, started, timer, generation = 0;
  function schedule() {
    const token = generation;
    started = performance.now();
    timer = setTimeout(async () => {
      const next = (index+1) % frames.length;
      try {
        const pixels = await decode(frames[next]);
        if (!running || token !== generation) return;
        paint(next,pixels);
        remaining = frames[next].delay;
        schedule();
      } catch { canvas.replaceWith(image); }
    },remaining);
  }
  function play(active) {
    if (active === running) return;
    running = active;
    generation++;
    canvas.setAttribute('aria-pressed',String(active));
    if (active) schedule();
    else {
      clearTimeout(timer);
      remaining = Math.max(0,remaining - (performance.now()-started));
    }
  }
  canvas.className = 'gif-player';
  canvas.tabIndex = 0;
  canvas.setAttribute('role','button');
  canvas.setAttribute('aria-label','Animation: ' + image.alt);
  canvas.setAttribute('aria-pressed','false');
  const autoplay = Boolean(image.closest('.full-post'));
  if (autoplay) {
    canvas.title = 'Click, tap or press Enter to pause or resume.';
    canvas.onclick = () => play(!running);
  } else {
    canvas.title = 'Hover to play. Tap or press Enter to pause or resume.';
    canvas.onpointerenter = e => { if (e.pointerType === 'mouse') play(true); };
    canvas.onpointerleave = e => { if (e.pointerType === 'mouse') play(false); };
    canvas.onclick = e => { if (e.pointerType !== 'mouse') play(!running); };
    canvas.onblur = () => play(false);
  }
  canvas.onkeydown = e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!e.repeat) play(!running);
    }
  };
  image.replaceWith(canvas);
  if (autoplay || (matchMedia('(hover: hover)').matches && canvas.matches(':hover'))) play(true);
}
for (const image of document.querySelectorAll('article img')) {
  prepareGif(image).catch(() => {}); // Keep the original GIF if decoding fails.
}
