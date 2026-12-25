'use client';

// Look 4: four groups as wide rows with a dashed line between them. A closed row already says what is inside; opened, it has a photo and the products.
// One is open at a time (Tazo's boss, 25 Dec 2026). When the one that closes is above, the title you pressed would run 334px up from
// under the mouse, so the page scrolls along with it (`hold`) and the title stays where it is.
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { PHOTOS, sets } from './range-data.mjs';
import Rows from './Rows';
import s from './open.module.css';

// `id`: a name from PHOTOS, or a photo of the page's own (app/home/products-photos.mjs)
const Photo = ({ id, ...props }) => {
  const { src, at } = PHOTOS[id] ?? id;
  return <img src={src(1200)} srcSet={[600, 900, 1200].map(w => `${src(w)} ${w}w`).join(', ')} sizes="(max-width:1023px) 94vw, 500px" style={{ objectPosition: at }} alt="" loading="lazy" decoding="async" {...props} />;
};

// The photo answers the row under the mouse or in focus (Tazo, 25 Dec 2026), at once: people sweep over these rows, and every fade left two
// or three half-seen photos on one another. The photos stand on one strip that jumps to the row's photo (his pick over a sliding one).
// It stays on the last row, and waits only for a photo that has not loaded.
// On a touch screen there is no pointing, a tap opens the product: there the first photo stays.
export function Answering({ items }) {
  const [on, setOn] = useState(0), strip = useRef(null), wish = useRef(0);
  function show(i) {
    wish.current = i;
    const img = strip.current.children[i], go = () => { if (wish.current === i) setOn(i); };
    if (img.complete && img.naturalWidth) go(); else img.decode().then(go, () => {});
  }
  return <>
    <div className={s.photo}><div ref={strip} className={s.strip} style={{ '--on': on }}>{items.map((p, i) => <Photo key={p.id} id={p.photo} decoding="sync" />)}</div></div>
    <Rows items={items} row={i => ({ onPointerEnter: e => { if (e.pointerType === 'mouse') show(i); }, onFocus: e => { if (e.target.matches(':focus-visible')) show(i); } })} />
  </>;
}

// Keeps `title` still on the screen while `box` changes its heights. It follows the title's place on the page, not on the screen,
// so your own scrolling in the meantime counts too. Returns what stops it.
function hold(title, box, change) {
  const root = document.documentElement, place = () => title.getBoundingClientRect().top + window.scrollY;
  let was = place(), owed = 0, frame;
  root.style.overflowAnchor = 'none'; // the browser's own way of doing this, which would add to ours
  const stop = () => { cancelAnimationFrame(frame); root.style.overflowAnchor = ''; };
  const step = () => {
    const now = place(), y = window.scrollY;
    owed += now - was; was = now;
    if (owed) { window.scrollBy({ top: owed, behavior: 'instant' }); owed -= window.scrollY - y; }
    if (box.getAnimations({ subtree: true }).some(a => a.transitionProperty === 'grid-template-rows')) frame = requestAnimationFrame(step); else stop();
  };
  change();
  step();
  return stop;
}

// `groups` and `first`, the row open at the start (-1: none): under the two big cards (polished/Live.jsx) only the other two groups, closed. The homepage has all four with everyone's rates (app/home/products-data.mjs).
// `answering`: the photo follows the row you point at, on the homepage
export default function Open({ groups = sets, first = 0, answering }) {
  const [open, setOpen] = useState(first);
  const box = useRef(null), letGo = useRef(null);
  function toggle(i, title) {
    letGo.current?.();
    letGo.current = hold(title, box.current, () => flushSync(() => setOpen(open === i ? -1 : i)));
  }
  return <div ref={box} className={s.look}>{groups.map((x, i) => <div key={x.id} className={s.item} data-open={open === i || undefined}>
    <h3><button type="button" aria-expanded={open === i} aria-controls={`range-${x.id}`} onClick={e => toggle(i, e.currentTarget)}>
      <span>{x.title}</span><span className={s.inside}>{x.items.map(p => p.name ?? p.title).join(', ')}</span><i aria-hidden="true" />
    </button></h3>
    <div className={s.body} id={`range-${x.id}`} inert={open !== i}><div><div className={s.in}>
      {answering ? <Answering items={x.items} /> : <><div className={s.photo}><Photo id={x.photo} /></div><Rows items={x.items} /></>}
    </div></div></div>
  </div>)}</div>;
}
