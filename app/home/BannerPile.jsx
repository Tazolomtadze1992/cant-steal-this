'use client';

// The banner's photos as a pile, the swap of Tazo's photo picker (recreations, #photo-picker; its values are kept).
// It is a queue: each photo has a depth, 0 in front. A turn changes all depths at once, so the pile steps forward together.
// Forward, the front photo leaves towards the reader: it grows 6%, drifts and is gone in 0.2s, while the pile settles for 0.75s.
// Back is the exact reverse. A photo that passes the front or the back gets a new key: its old copy finishes leaving while the new
// one takes its place, so any number of clicks ends in the right order.
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import b from './banner.module.css';

// Depths 0 to 3, and 4 for "just behind the pile". Moves are in % of the photo's own size; the edges look out less and less.
const SCALE = [1, .947, .885, .819, .75], LEFT = [0, -5.7, -10.6, -14.7, -17], DOWN = [0, 5.2, 10.2, 14.8, 18], LAST = 4;
const SETTLE = { duration: .75, ease: [.22, 1, .36, 1] };
const pose = (depth, { wide }) => { const d = Math.min(depth, LAST); return { x: wide ? `${LEFT[d]}%` : '0%', y: wide ? '0%' : `${DOWN[d]}%`, scale: SCALE[d] }; };
const inFront = ({ wide }) => ({ x: wide ? '5.7%' : '0%', y: wide ? '0%' : '-5.2%', scale: 1.06 });

const variants = depth => ({
  enter: how => ({ ...(how.still ? pose(depth, how) : how.dir > 0 ? pose(LAST, how) : inFront(how)), opacity: 0, zIndex: 10 - depth }),
  rest: how => ({ ...pose(depth, how), opacity: 1, zIndex: 10 - depth, transition: { ...(how.still ? { duration: 0 } : SETTLE), opacity: { duration: how.keys ? 0 : .28, ease: 'easeOut' }, zIndex: { duration: 0 } } }),
  // Of several leaving at once, the first to leave is in front
  exit: how => ({ ...(how.still ? {} : how.dir > 0 ? inFront(how) : pose(LAST, how)), opacity: 0, zIndex: how.dir > 0 ? 1000 - how.turns : 0,
    transition: { ...(how.still ? { duration: 0 } : SETTLE), opacity: { duration: how.keys ? 0 : .2, ease: 'easeOut' }, zIndex: { duration: 0 } } }),
});

// The same as useTurn gives, for the pile. `copy` counts how often a photo has passed the front or the back.
export function usePile(slides) {
  const [state, setState] = useState({ active: 0, dir: 1, turns: 0, copy: {}, instant: false, turned: false });
  const at = useRef(0), count = slides.length, active = Math.min(state.active, count - 1);
  function go(next, keys = false, auto = false) {
    const dir = Math.sign(next - at.current), to = (next + count) % count;
    if (!dir) return;
    const passed = slides[dir > 0 ? at.current : to].id;
    at.current = to;
    setState(now => ({ active: to, dir, turns: now.turns + 1, copy: { ...now.copy, [passed]: (now.copy[passed] ?? 0) + 1 }, instant: keys, turned: !auto }));
  }
  return { ...state, active, go, at };
}

export default function Pile({ slides, turn, ...swipe }) {
  const calm = useReducedMotion(), [wide, setWide] = useState(true);
  useEffect(() => {
    const phone = window.matchMedia('(max-width:760px)'), read = () => setWide(!phone.matches);
    read(); phone.addEventListener('change', read);
    return () => phone.removeEventListener('change', read);
  }, []);
  // Until the first turn everything is put in place without moving; from the keyboard everything changes at once
  const how = { dir: turn.dir, turns: turn.turns, wide, keys: turn.instant, still: Boolean(calm) || turn.instant || !turn.turns };
  return <div className={b.pile} {...swipe}>
    <AnimatePresence initial={false} custom={how}>
      {slides.map(({ id, photo }, i) => {
        const depth = (i - turn.active + slides.length) % slides.length;
        return <motion.img key={`${id}-${turn.copy[id] ?? 0}`} className={b.photo} src={photo.src} alt={depth ? '' : photo.alt} style={photo.at && { objectPosition: photo.at }} draggable={false}
          fetchPriority={i ? 'low' : 'high'} custom={how} variants={variants(depth)} initial="enter" animate="rest" exit="exit" />;
      })}
    </AnimatePresence>
  </div>;
}
