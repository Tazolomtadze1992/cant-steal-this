'use client';
// For presenting: the arrow keys and a clicker (Page Up, Page Down) go to the next or the previous screen. The mouse wheel and touch scroll as usual.
import { useEffect } from 'react';

const STEP = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 };

export default function Keys() {
  useEffect(() => {
    let target = null, timer;
    const go = e => {
      const step = STEP[e.key];
      if (!step || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (e.defaultPrevented || e.target.closest?.('.dialkit-root')) return; // the same keys move DialKit's sliders
      const screens = [...document.querySelectorAll('main > section')];
      // a quick second press counts from the screen the first one is still on its way to
      const now = target ?? screens.reduce((best, el, i) => Math.abs(el.getBoundingClientRect().top) < Math.abs(screens[best].getBoundingClientRect().top) ? i : best, 0);
      const next = Math.min(Math.max(now + step, 0), screens.length - 1);
      e.preventDefault();
      target = next;
      clearTimeout(timer);
      timer = setTimeout(() => { target = null; }, 900);
      screens[next].scrollIntoView({ block: 'start' });
    };
    addEventListener('keydown', go);
    return () => { removeEventListener('keydown', go); clearTimeout(timer); };
  }, []);
  return null;
}
