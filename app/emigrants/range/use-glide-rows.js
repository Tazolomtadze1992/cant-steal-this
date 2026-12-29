// One row open at a time, and the page stays still (25 Dec 2026). What one panel loses the other one gets in the same frame, so together
// they are always as high as before: the section's title, the rows above and everything under them do not move. The only thing that moves
// is the title you pressed, up with its own panel like a sheet over the one that closes.
// All the panels run on one clock. CSS transitions could not do it: one that is turned back halfway gets a shorter time than the rest, and
// the page would shake on quick presses. Here every press starts from the heights on the screen.
import { useEffect, useRef } from 'react';
import { flushSync } from 'react-dom';

// What closes is gone in the first 180ms, just as the new title covers its place: sooner left a white hole, later a strip of the old photo. What opens is there at
// once: it comes up with its title, a fade on top would be a second entrance. Only one that is turned back halfway comes back from where it was.
const GONE = 180;
const fade = (opacity, to, time) => [{ opacity, easing: 'ease' }, { opacity: to, offset: GONE / time }, { opacity: to }];

const read = el => ({ height: `${el.getBoundingClientRect().height}px`, marginTop: getComputedStyle(el).marginTop });

// 400ms picked by Tazo, 25 Dec 2026; the curve is the one Emil Kowalski uses for sheets. Closing a row and opening none is quicker: leaving takes less than arriving.
const ALONE = 280;
export const TIME = 400, EASE = 'cubic-bezier(.32,.72,0,1)';

export function useGlideRows(box) {
  const stop = useRef(null);
  useEffect(() => () => stop.current?.(), []);
  return (e, change) => {
    const title = e.currentTarget, root = document.documentElement, bodies = [...box.current.querySelectorAll('[data-body]')], from = bodies.map(read);
    const seen = bodies.map(el => getComputedStyle(el.firstElementChild).opacity), keys = e.detail === 0;
    stop.current?.();
    root.style.overflowAnchor = 'none'; // the browser would scroll by itself to hold something in place
    // Opened with the keys: at once, the plus and the names too (open.module.css)
    if (keys) box.current.dataset.keys = ''; else delete box.current.dataset.keys;
    flushSync(change);
    const time = bodies.every(el => el.inert) ? ALONE : TIME;
    box.current.style.setProperty('--glide-ms', `${time}ms`); // the plus and the names keep the same time
    // The title may end above the screen when the panel that closes is taller than what is seen of it: then the page comes down as much as it lacks
    const head = matchMedia('(max-width:640px)').matches ? document.querySelector('.site-header')?.offsetHeight ?? 0 : 0;
    const lacks = Math.max(0, head + 16 - title.getBoundingClientRect().top), start = window.scrollY;
    const calm = keys || matchMedia('(prefers-reduced-motion: reduce)').matches;
    const runs = calm ? [] : bodies.map((el, i) => el.animate([from[i], read(el)].map(x => ({ ...x, gridTemplateRows: '1fr' })), { duration: time, easing: EASE }));
    if (!calm) bodies.forEach((el, i) => {
      const on = !el.inert;
      if (parseFloat(from[i].height) > 0 && (!on || seen[i] < 1)) runs.push(el.firstElementChild.animate(fade(seen[i], on ? 1 : 0, time), { duration: time }));
    });

    // The panel arrives under a mouse that did not move: its products answer only once the mouse does, so nothing lights up by itself
    // and a second press in the same place does not open a product.
    const { clientX: x, clientY: y } = e, el = box.current;
    let moved = keys, done = false, frame = 0, follow = lacks > 0;
    const wake = () => { if (moved && done) { delete el.dataset.moving; window.removeEventListener('pointermove', onMove); } };
    const onMove = m => { if (Math.hypot(m.clientX - x, m.clientY - y) > 3) { moved = true; wake(); } };
    const letGo = () => { follow = false; };
    el.dataset.moving = '';
    window.addEventListener('pointermove', onMove);
    window.addEventListener('wheel', letGo, { passive: true });
    window.addEventListener('touchstart', letGo, { passive: true });
    const finish = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('wheel', letGo);
      window.removeEventListener('touchstart', letGo);
      root.style.overflowAnchor = '';
      done = true;
      wake();
    };
    const step = () => {
      const at = runs[0]?.effect.getComputedTiming().progress ?? 1;
      if (follow) window.scrollTo({ top: start - lacks * at, behavior: 'instant' });
      if (at < 1) frame = requestAnimationFrame(step); else finish();
    };
    stop.current = () => { finish(); window.removeEventListener('pointermove', onMove); for (const run of runs) run.cancel(); };
    step();
  };
}
