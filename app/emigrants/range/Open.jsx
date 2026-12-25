'use client';

// Look 4: four groups as wide rows with a dashed line between them. A closed row already says what is inside; opened, it has a photo and the products.
// Each row opens and closes by itself: when opening one closed the one above, the title you pressed ran 334px up from under the mouse.
import { useRef, useState } from 'react';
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
function Answering({ items }) {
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

// `groups` and `first`, the rows open at the start: under the two big cards (polished/Live.jsx) only the other two groups, closed. The homepage has all four with everyone's rates (app/home/products-data.mjs).
// `answering`: the photo follows the row you point at, on the homepage
export default function Open({ groups = sets, first = [0], answering }) {
  const [open, setOpen] = useState(first);
  const toggle = i => setOpen(o => o.includes(i) ? o.filter(x => x !== i) : [...o, i]);
  return <div className={s.look}>{groups.map((x, i) => <div key={x.id} className={s.item} data-open={open.includes(i) || undefined}>
    <h3><button type="button" aria-expanded={open.includes(i)} aria-controls={`range-${x.id}`} onClick={() => toggle(i)}>
      <span>{x.title}</span><span className={s.inside}>{x.items.map(p => p.name ?? p.title).join(', ')}</span><i aria-hidden="true" />
    </button></h3>
    <div className={s.body} id={`range-${x.id}`} inert={!open.includes(i)}><div><div className={s.in}>
      {answering ? <Answering items={x.items} /> : <><div className={s.photo}><Photo id={x.photo} /></div><Rows items={x.items} /></>}
    </div></div></div>
  </div>)}</div>;
}
