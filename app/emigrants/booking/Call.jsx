'use client';

// The call the form leads to, beside it instead of the logo in particles (Tazo, 29 Dec 2026): someone at their kitchen table talks to a banker on their laptop. One scene, and nobody looks at the visitor: a banker facing us with the customers in a small window was turned down the same day.
// Made of two free Pexels clips without sound: 6975639, whose laptop has an empty green screen, and 5940726, the banker put on it. He goes there and back and she fades her end into her beginning, so the loop has no jump. A stand-in: the bank's own film of its own bankers takes its place.
import { useEffect, useRef } from 'react';
import f from './booking.module.css';

export default function Call() {
  const root = useRef(null);
  // Plays while it is in view. Phones, where it is hidden, never load it; whoever asked their computer for less motion sees the first picture, still
  useEffect(() => {
    const film = root.current.querySelector('video'), still = matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    const play = () => { if (inView && !still.matches) film.play().catch(() => {}); else film.pause(); };
    const seen = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; play(); });
    seen.observe(root.current);
    still.addEventListener('change', play);
    return () => { seen.disconnect(); still.removeEventListener('change', play); film.pause(); };
  }, []);
  return <div ref={root} className={f.call} aria-hidden="true">
    <picture><source media="(max-width:860px)" srcSet={NONE} /><img src="/assets/emigrants/call.webp" alt="" loading="lazy" decoding="async" {...SIZE} /></picture>
    <video src="/assets/emigrants/call.mp4" muted loop playsInline preload="none" tabIndex={-1} {...SIZE} />
  </div>;
}

// The picture lies under the film until it has loaded; below 861, where the block is hidden, an empty dot stands in for it
const NONE = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=', SIZE = { width: 1206, height: 1076 };
