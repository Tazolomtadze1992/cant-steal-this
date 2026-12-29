// The lights in the villa's rooms. Every room (`window` here) has a level, 0 dark to 1 lit; `draw` gets them all.
// Point at the card: they come on one by one, the nearest to the cursor first, each like a lamp warming up. Leave: they go out.
// One window (`home`) is always lit. A change halfway goes on from the level it has.
const WARM = 900, OUT = 520, CALM = 200, SPREAD = 620;
const smooth = t => t * t * (3 - 2 * t);
// Most of the way up, a dip, then full
const warm = t => t < .3 ? .62 * smooth(t / .3) : t < .42 ? .62 - .16 * smooth((t - .3) / .12) : .46 + .54 * smooth((t - .42) / .58);
const odd = i => (i * 73 + 29) % 140;

export function createLights({ points, home = 0, draw }) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const windows = points.map((p, i) => ({ ...p, rest: i === home ? 1 : 0, from: i === home ? 1 : 0, to: i === home ? 1 : 0, at: -1e9, length: 1 }));
  let frame = 0;
  const level = (w, now) => {
    const t = (now - w.at) / w.length;
    if (t <= 0) return w.from;
    if (t >= 1) return w.to;
    return w.from + (w.to - w.from) * (w.to === 1 && !calm.matches ? warm(t) : smooth(t));
  };
  function paint(now) {
    draw(windows.map(w => level(w, now)));
    frame = windows.some(w => now < w.at + w.length) ? requestAnimationFrame(paint) : 0;
  }
  function turn(to, delay) {
    const now = performance.now();
    windows.forEach((w, i) => {
      const goal = Math.max(to, w.rest);
      if (w.to === goal) return;
      w.from = level(w, now); w.to = goal;
      w.at = now + (calm.matches ? 0 : delay(w, i)); w.length = calm.matches ? CALM : goal ? WARM : OUT;
    });
    if (!frame) frame = requestAnimationFrame(paint);
  }
  draw(windows.map(w => w.rest));
  return {
    // x and y: where the cursor came in, 0 to 1 across the art
    on: (x, y) => turn(1, (w, i) => Math.hypot(w.x - x, w.y - y) * SPREAD + odd(i)),
    off: () => turn(0, (w, i) => odd(i) * 1.3),
    dispose: () => cancelAnimationFrame(frame),
  };
}

// Mouse and keyboard light the house while they are on the card. A finger has no hover: there the lights come on once, when the card is in view, and stay.
export function watchCard(root, lights) {
  const card = root.closest('.product-card, [data-bento-card]');
  let over = false, focused = false;
  const enter = e => {
    if (e.pointerType === 'touch') return;
    const box = root.getBoundingClientRect(); over = true;
    lights.on((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height);
  };
  const leave = e => { if (e.pointerType === 'touch') return; over = false; if (!focused) lights.off(); };
  const focus = e => { if (e.target.matches(':focus-visible')) { focused = true; lights.on(1, 0); } };
  const blur = () => { focused = false; if (!over && !touch) lights.off(); };
  const touch = matchMedia('(hover: none)').matches;
  const seen = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { seen.disconnect(); lights.on(.5, 1); } }, { threshold: .7 });
  if (touch) seen.observe(card);
  card.addEventListener('pointerenter', enter); card.addEventListener('pointerleave', leave);
  card.addEventListener('focusin', focus); card.addEventListener('focusout', blur);
  return () => {
    seen.disconnect(); lights.dispose();
    card.removeEventListener('pointerenter', enter); card.removeEventListener('pointerleave', leave);
    card.removeEventListener('focusin', focus); card.removeEventListener('focusout', blur);
  };
}
