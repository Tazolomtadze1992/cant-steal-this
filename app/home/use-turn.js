'use client';

// Turns a row of photos that scrolls sideways. A finger or a trackpad moves the row itself; a button changes the photo in place,
// the old one fading out over the new.
import { useEffect, useRef, useState } from 'react';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const stepOf = row => row.children.length > 1 ? row.children[1].offsetLeft - row.children[0].offsetLeft : row.clientWidth;

export function useTurn(count) {
  const [active, setActive] = useState(0), [turned, setTurned] = useState(false), [instant, setInstant] = useState(false), [dir, setDir] = useState(1);
  const row = useRef(null), at = useRef(0), going = useRef(false);
  const show = (next, way = Math.sign(next - at.current)) => { if (way) setDir(way); at.current = next; setActive(next); };

  // `keys`: from the keyboard everything changes at once. `auto`: it turned by itself, so it is not read out.
  function go(next, keys = false, auto = false) {
    const el = row.current, to = (next + count) % count, from = at.current;
    if (to === from) return;
    going.current = true; setTurned(!auto); setInstant(keys);
    if (!keys && !calm()) {
      const photo = el.children[Math.round(el.scrollLeft / stepOf(el))]?.cloneNode(true);
      if (photo) {
        photo.dataset.leaving = ''; photo.setAttribute('aria-hidden', 'true');
        el.parentElement.append(photo);
        photo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing: 'ease', fill: 'forwards' }).finished.finally(() => photo.remove());
      }
    }
    show(to, Math.sign(next - from));
    el.scrollTo({ left: to * stepOf(el), behavior: 'instant' });
  }

  // A swipe: the words and the marks follow the photo that is mostly in view
  useEffect(() => {
    const el = row.current;
    let timer;
    const read = () => { const next = Math.round(el.scrollLeft / stepOf(el)); if (next !== at.current) { setTurned(true); setInstant(false); show(next); } };
    const settle = () => { going.current = false; read(); };
    const wait = () => { clearTimeout(timer); timer = setTimeout(settle, 150); };
    const onScroll = () => { if (!going.current) read(); wait(); };
    // Another width: the same promotion stays in view
    const observer = new ResizeObserver(() => { going.current = true; el.scrollTo({ left: at.current * stepOf(el), behavior: 'instant' }); wait(); });
    const take = () => { going.current = false; }; // a finger takes over from a button's move
    el.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('pointerdown', take, { passive: true });
    observer.observe(el);
    return () => { clearTimeout(timer); observer.disconnect(); el.removeEventListener('scroll', onScroll); el.removeEventListener('pointerdown', take); };
  }, []);

  return { row, active, dir, turned, instant, go, at };
}

// A finger's swipe over the words turns too: they stand still, so they are no scroller
export function useSwipe(turn) {
  const from = useRef(null), swiped = useRef(false);
  return {
    onPointerDown: e => { swiped.current = false; from.current = e.pointerType === 'touch' ? [e.clientX, e.clientY] : null; },
    onPointerUp: e => {
      if (!from.current) return;
      const x = e.clientX - from.current[0], y = e.clientY - from.current[1];
      from.current = null;
      if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) { swiped.current = true; turn(x < 0 ? 1 : -1); }
    },
    onPointerCancel: () => { from.current = null; },
    onClickCapture: e => { if (swiped.current) { swiped.current = false; e.preventDefault(); } },
  };
}

// It turns by itself, but never on someone who is reading or about to press: it waits under a mouse, a finger or the keyboard's focus,
// out of view and in a hidden tab, and goes on from where it stopped. With reduced motion it stands. One clock runs both the turn and
// the timer in the dots ([data-fill]), so they can't part.
const EVERY = 7000;
export function useAuto(turn, count, look) {
  const box = useRef(null), next = useRef(null), clock = useRef(null), [held, setHeld] = useState(true), [still, setStill] = useState(true);
  useEffect(() => { next.current = () => turn.go(turn.at.current + 1, false, true); });
  useEffect(() => {
    const el = box.current, reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const why = { away: true, hidden: document.hidden, mouse: false, finger: false, focus: false };
    const set = (key, value) => { why[key] = value; setHeld(Object.values(why).some(Boolean)); };
    const off = new AbortController(), on = (target, type, run) => target.addEventListener(type, run, { signal: off.signal, passive: true });
    on(document, 'visibilitychange', () => set('hidden', document.hidden));
    setStill(reduced.matches);
    on(reduced, 'change', () => setStill(reduced.matches));
    // iOS reports a tap as a mouse that entered: only where there is a real one
    on(el, 'pointerenter', e => e.pointerType === 'mouse' && window.matchMedia('(hover: hover)').matches && set('mouse', true));
    on(el, 'pointerleave', () => set('mouse', false));
    on(el, 'pointerdown', e => e.pointerType !== 'mouse' && set('finger', true));
    for (const type of ['pointerup', 'pointercancel']) on(window, type, () => why.finger && set('finger', false));
    on(el, 'focusin', e => set('focus', e.target.matches(':focus-visible')));
    on(el, 'focusout', () => set('focus', false));
    const view = new IntersectionObserver(([entry]) => set('away', entry.intersectionRatio < .5), { threshold: .5 });
    view.observe(el);
    return () => { off.abort(); view.disconnect(); };
  }, []);
  useEffect(() => {
    if (still || count < 2) return;
    const fill = box.current.querySelector('[data-fill]');
    const run = clock.current = new Animation(new KeyframeEffect(fill, [{ clipPath: 'inset(0 100% 0 0 round 4px)' }, { clipPath: 'inset(0 0% 0 0 round 4px)' }], { duration: EVERY, fill: 'both' }), document.timeline);
    run.onfinish = () => next.current();
    run.pause();
    return () => { clock.current = null; run.cancel(); };
  }, [still, count, look, turn.active]);
  useEffect(() => { clock.current?.[held ? 'pause' : 'play'](); }, [held, still, count, look, turn.active]);
  return box;
}
