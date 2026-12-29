// Draws the და-ყა-ვი logo and lets the cursor cut it, like Fruit Ninja. The model is in dayavi-slice-model.mjs.
import { BLUE, CORAL, LETTERS } from '../components/split-versions/dayavi-letters.mjs';
import { createSlice, LOGO, RADIUS, step, stroke, TILE, TOP } from './dayavi-slice-model.mjs';

const TRAIL = 150;    // ms the blade's trace lives
const AUTO = 420;     // ms the blade needs to cross the logo by itself

export function createDayaviSlice({ root, canvas, logo }) {
  const card = root.closest('.product-card, [data-bento-card]') || root, context = canvas.getContext('2d');
  if (!context) return null;
  const letters = LETTERS.map(paths => paths.map(d => new Path2D(d)));
  const slice = createSlice(), trail = [];
  let scale = 1, left = 0, top = 0, ratio = 1, last = null, frame = 0, before = 0, auto = null, visible = true, disposed = false;

  function measure() {
    const box = root.getBoundingClientRect(), mark = logo.getBoundingClientRect();
    if (!box.width || !mark.width) return;
    ratio = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(box.width * ratio); canvas.height = Math.round(box.height * ratio);
    scale = mark.width / LOGO.width; left = mark.left - box.left - LOGO.x * scale; top = mark.top - box.top - LOGO.y * scale;
    draw(performance.now()); root.dataset.slice = 'ready';
  }
  const toLogo = p => ({ x: (p.x - left) / scale, y: (p.y - top) / scale });

  function blade(now) {
    while (trail.length && now - trail[0].t > TRAIL) trail.shift();
    if (trail.length < 3) return;
    const edge = [[], []];
    trail.forEach((p, i) => {
      const a = trail[Math.max(0, i - 1)], b = trail[Math.min(trail.length - 1, i + 1)], length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const wide = 2.6 * (1 - (now - p.t) / TRAIL) * Math.min(1, (trail.length - 1 - i) / 2 + .2);
      const x = -(b.y - a.y) / length * wide, y = (b.x - a.x) / length * wide;
      edge[0].push([p.x + x, p.y + y]); edge[1].unshift([p.x - x, p.y - y]);
    });
    context.beginPath(); [...edge[0], ...edge[1]].forEach(([x, y], i) => i ? context.lineTo(x, y) : context.moveTo(x, y)); context.closePath();
    context.lineJoin = 'round'; context.lineWidth = 2; context.strokeStyle = 'rgb(126 178 206 / .55)'; context.stroke(); context.fillStyle = '#fff'; context.fill();
  }
  function draw(now) {
    context.setTransform(ratio, 0, 0, ratio, 0, 0); context.clearRect(0, 0, canvas.width, canvas.height);
    slice.tiles.forEach((tile, i) => {
      for (const item of tile.pieces) {
        context.save();
        context.translate(left, top); context.scale(scale, scale);
        if (tile.pieces.length > 1) {
          context.translate(item.c.x + item.pose.x, item.c.y + item.pose.y); context.rotate(item.pose.r); context.translate(-item.c.x, -item.c.y);
          context.beginPath(); item.poly.forEach((p, k) => k ? context.lineTo(p.x, p.y) : context.moveTo(p.x, p.y)); context.closePath(); context.clip();
        }
        context.fillStyle = i === 1 ? CORAL : BLUE; context.beginPath(); context.roundRect(tile.x, TOP, TILE, TILE, RADIUS); context.fill();
        context.fillStyle = '#fff'; for (const letter of letters[i]) context.fill(letter);
        context.restore();
      }
    });
    blade(now);
  }
  function point(p, t) {
    // The blade shows only around the logo; the rest of the card stays quiet
    const at = toLogo(p), near = at.x > LOGO.x - 60 && at.x < LOGO.x + LOGO.width + 60 && at.y > LOGO.y - 60 && at.y < LOGO.y + LOGO.height + 60;
    if (last) stroke(slice, toLogo(last), at, t);
    if (near) trail.push({ ...p, t });
    last = p; wake();
  }
  function tick(now) {
    frame = 0; if (disposed) return;
    const dt = before ? (now - before) / 1000 : 1 / 60; before = now;
    if (auto !== null) {
      const t = Math.min(1, (now - auto) / AUTO), eased = t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
      const p = { x: left + (LOGO.x - 40 + (LOGO.width + 80) * eased) * scale, y: top + (LOGO.y + LOGO.height * (.86 - .72 * eased) - 14 * Math.sin(Math.PI * eased)) * scale };
      point(p, now); if (t === 1) { auto = null; last = null; }
    }
    const moving = step(slice, dt, now); draw(now);
    if (moving || trail.length || auto !== null) wake(); else before = 0;
  }
  function wake() { if (!frame && visible && !disposed) frame = requestAnimationFrame(tick); }
  function move(event) {
    if (event.pointerType === 'touch') return;
    auto = null;
    const box = root.getBoundingClientRect(), now = performance.now();
    for (const e of event.getCoalescedEvents?.().length ? event.getCoalescedEvents() : [event]) point({ x: e.clientX - box.left, y: e.clientY - box.top }, now - (event.timeStamp - e.timeStamp));
  }
  const leave = () => { last = null; };
  const swipe = () => { if (auto === null) { last = null; auto = performance.now(); wake(); } };
  // Keyboard: the blade crosses once by itself. Touch: once, when the card is first on screen, since a finger there scrolls.
  const focus = event => { if (event.target.matches(':focus-visible')) swipe(); };
  let shown = false;
  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) { before = 0; wake(); }
    if (!shown && entry.intersectionRatio > .85 && window.matchMedia('(hover: none)').matches) { shown = true; setTimeout(() => { if (!disposed) swipe(); }, 350); }
  }, { threshold: [0, .9] });
  const resize = new ResizeObserver(measure);
  resize.observe(root); watch.observe(root); measure();
  card.addEventListener('pointermove', move, { passive: true }); card.addEventListener('pointerleave', leave); card.addEventListener('focusin', focus);
  return { dispose() {
    disposed = true; cancelAnimationFrame(frame); resize.disconnect(); watch.disconnect(); delete root.dataset.slice;
    card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); card.removeEventListener('focusin', focus);
  } };
}
