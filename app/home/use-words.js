'use client';

// How the banner's words change (Tazo's pick, 24 Dec 2026, from Emil's rules): together with the photo and the way it goes.
// The old words drift off and fade in 0.15s under a light blur. The new title comes in on the pile's own curve, the paragraph right
// after it and not as far. Back is the reverse. From the keyboard they change at once; with reduced motion they only fade.
import { useLayoutEffect, useRef } from 'react';

const SETTLE = 'cubic-bezier(.22,1,.36,1)', BLUR = 'blur(4px)', CLEAR = 'blur(0px)';
const OUT = { duration: 150, far: 8 };
const IN = [{ delay: 90, far: 14 }, { delay: 150, far: 8 }]; // the title, the paragraph; any earlier and two titles are read on one another

// Which way the photos go when it turns forward: in the pile to the right, on a phone up; in the other looks as a row that slides left
const wayOf = look => look !== 'pile' ? [-1, 0] : window.matchMedia('(max-width:760px)').matches ? [0, -1] : [1, 0];

export function useWords({ active, dir, instant }, look) {
  const box = useRef(null), last = useRef(active);
  useLayoutEffect(() => {
    if (last.current === active) return;
    const texts = box.current.children, old = texts[last.current], now = texts[active];
    last.current = active;
    if (instant) { for (const text of texts) for (const el of text.children) el.getAnimations().forEach(run => run.cancel()); return; }
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches, [x, y] = wayOf(look);
    const at = far => calm ? '0px 0px' : `${x * dir * far}px ${y * dir * far}px`, blur = calm ? CLEAR : BLUR;
    // Words still on their way go on from where they are
    const from = (el, rest) => {
      const running = el.getAnimations(), { opacity, translate, filter } = getComputedStyle(el);
      const start = running.length ? { opacity, translate: translate === 'none' ? '0px 0px' : translate, filter: filter === 'none' ? CLEAR : filter } : rest;
      running.forEach(run => run.cancel());
      return [start, running.length > 0];
    };
    for (const el of old?.children ?? []) {
      const [start] = from(el, { opacity: 1, translate: '0px 0px', filter: CLEAR });
      el.animate([{ ...start, visibility: 'visible' }, { opacity: 0, translate: at(OUT.far), filter: blur, visibility: 'hidden' }], { duration: OUT.duration, easing: 'ease-out' });
    }
    [...now.children].forEach((el, i) => {
      const { delay, far } = IN[Math.min(i, 1)], [start, moving] = from(el, { opacity: 0, translate: at(-far), filter: blur });
      const wait = { delay: moving ? 0 : delay, fill: 'backwards' };
      el.animate([{ opacity: start.opacity, filter: start.filter }, { opacity: 1, filter: CLEAR }], { duration: 320, easing: 'ease-out', ...wait });
      el.animate([{ translate: start.translate }, { translate: '0px 0px' }], { duration: 640, easing: SETTLE, ...wait });
    });
  }, [active, dir, instant, look]);
  return box;
}
