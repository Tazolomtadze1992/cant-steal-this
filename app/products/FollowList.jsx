'use client';

// The "Card follows" design (DialKit, /cards only: its items have a `face`): a plain list, and one real card beside it that goes to the
// row under the mouse and flips to that row's own card. After the prize cards in Tazo's lab (recreations, #prize-cards), which
// rebuild Lorenzo Dossi's list at elevenlabs.io/creative/thesearch; the springs are his.
//   The card is a box with two faces. Another row adds half a turn to the flip's target, down the list one way, up the other, and a
//   soft spring follows it; the face turned away takes the new card, so the change is never seen. Three rows crossed quickly are
//   three half turns, nothing waits in line. In a flip it also rolls and yaws a little, and it leans to the mouse.
//   A phone has no hover: the card stays at the top while the list goes under it, and shows the row right under it.
//   With reduced motion it does not flip or lean, the card only changes.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useSpring, useTransform, useVelocity } from 'motion/react';
import f from './follow-list.module.css';

const FOLLOW = { stiffness: 320, damping: 32, mass: .7 }, APPEAR = { stiffness: 380, damping: 40 };
const FLIP = { stiffness: 140, damping: 18 }, POSE = { stiffness: 120, damping: 14 }, CALM = { stiffness: 200, damping: 30 };
const GAP = 24; // between the longest name and the card
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
const radians = angle => angle * Math.PI / 180;

function useMedia(query) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const media = matchMedia(query), read = () => setOn(media.matches);
    read(); media.addEventListener('change', read);
    return () => media.removeEventListener('change', read);
  }, [query]);
  return on;
}

export default function FollowList({ items }) {
  const wrap = useRef(null), stage = useRef(null), rows = useRef([]);
  const now = useRef({ row: 0, first: true, centers: [], free: 0, lean: 0, mouse: 1, target: 0, flips: 0, faces: [0, 0] }).current;
  const [faces, setFaces] = useState([0, 0]); // the item on each face
  const reduced = !!useReducedMotion(), phone = useMedia('(max-width:640px)'), touch = useMedia('(hover:none)');
  const scrolled = phone || touch;

  const x = useSpring(0, FOLLOW), y = useSpring(0, FOLLOW), mouse = useSpring(1, FOLLOW), shown = useSpring(0, APPEAR);
  const flip = useSpring(0, FLIP), roll = useSpring(-4, POSE), yaw = useSpring(-8, POSE), calm = useSpring(1, CALM);
  const travel = useTransform(useVelocity(y), [-1800, 0, 1800], [10, 0, -10]); // tips back while it goes up or down
  const transform = useTransform(() => {
    const scale = reduced ? 1 : .9 + .1 * shown.get();
    if (reduced) return `rotate(-4deg) scale(${scale})`;
    const angle = flip.get(), k = calm.get(), s = Math.sin(radians(angle));
    return `perspective(1000px) rotate(${(roll.get() + 5 * s) * k}deg) rotateY(${(yaw.get() + 24 * s + 6 * mouse.get()) * k}deg) rotateX(${angle + travel.get() * k}deg) scale(${scale})`;
  });

  function setFace(face, row) {
    if (now.faces[face] === row) return;
    now.faces = now.faces.with(face, row);
    setFaces(now.faces);
  }
  // The face turned away carries the picked row; more than half a turn behind, the tilt fades so a fast run stays readable
  function turning(angle) {
    setFace(Math.cos(radians(angle)) >= 0 ? 1 : 0, now.row);
    calm.set(clamp(1 - (Math.abs(now.target - angle) - 180) / 180, 0, 1));
  }
  useMotionValueEvent(flip, 'change', turning);

  function place(jump) {
    const to = phone ? [0, 0] : [-(1 - (now.mouse + 1) / 2) * now.free * .3, (now.centers[now.row] ?? 0) + now.lean];
    [x, y].forEach((value, i) => (jump ? value.jump(to[i]) : value.set(to[i])));
  }
  function pick(row) {
    if (now.centers[row] === undefined) return;
    const from = now.row, jump = now.first || reduced, changed = !now.first && row !== from;
    now.row = row; now.first = false;
    place(jump);
    if (reduced) shown.jump(1); else shown.set(1);
    if (!changed || reduced) { setFace(0, row); setFace(1, row); return; }
    now.target += row > from ? -180 : 180;
    now.flips += 1;
    turning(flip.get());
    flip.set(now.target);
    const side = now.flips % 2 ? -1 : 1;
    roll.set(-4 * side); yaw.set(-8 * side);
  }
  function measure() {
    const list = wrap.current, range = document.createRange();
    const right = Math.max(...rows.current.slice(0, items.length).flatMap(row => [...row.children].map(text => { range.selectNodeContents(text); return range.getBoundingClientRect().right; })));
    now.centers = rows.current.slice(0, items.length).map(row => row.offsetTop + row.offsetHeight / 2);
    now.free = Math.max(0, stage.current.offsetLeft - (right - list.getBoundingClientRect().left + GAP));
  }
  // Without a mouse: the row nearest the middle of the screen, on a phone the one right under the card
  function pickInView() {
    const top = stage.current.getBoundingClientRect().bottom;
    const line = (phone ? top + 64 : innerHeight / 2) - wrap.current.getBoundingClientRect().top;
    const row = now.centers.reduce((best, center, i) => (Math.abs(center - line) < Math.abs(now.centers[best] - line) ? i : best), 0);
    if (now.first || row !== now.row) pick(row);
  }

  const live = useRef({});
  useLayoutEffect(() => { live.current = { measure, place, pick, pickInView }; });
  useLayoutEffect(() => {
    const layout = () => {
      live.current.measure();
      if (scrolled) live.current.pickInView(); else if (now.first) live.current.pick(now.row);
      live.current.place(true);
    };
    layout();
    const observer = new ResizeObserver(layout); // also when a font comes late
    for (const el of [wrap.current, stage.current, ...rows.current]) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [scrolled, phone, now]);
  useEffect(() => {
    if (!scrolled) return;
    const onScroll = () => live.current.pickInView();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [scrolled]);

  function onPointerMove(e) {
    if (e.pointerType === 'touch' || phone || reduced) return;
    const box = wrap.current.getBoundingClientRect();
    now.lean = (e.clientY - box.top - now.centers[now.row]) * .08;
    now.mouse = clamp((e.clientX - box.left) / box.width * 2 - 1, -1, 1);
    mouse.set(now.mouse);
    place(false);
  }

  return <div ref={wrap} className={f.wrap} onPointerMove={onPointerMove}>
    <motion.div ref={stage} className={f.stage} style={{ x, y }} aria-hidden="true">
      <motion.div className={f.lift} style={{ opacity: shown }}>
        <motion.div className={f.card} style={{ transform }}>
          {faces.map((picked, face) => <span key={face} className={f.face}>
            {items.map((item, i) => <img key={item.id} src={item.face} data-on={i === picked || undefined} alt="" />)}
          </span>)}
        </motion.div>
      </motion.div>
    </motion.div>
    <ul className={f.list}>
      {items.map(({ id, title, fact, href }, i) => <li key={id}>
        <a ref={el => { rows.current[i] = el; }} className={f.row} href={href} target="_blank" rel="noreferrer"
          onPointerEnter={e => { if (e.pointerType !== 'touch' && !phone) pick(i); }} onFocus={e => { if (e.currentTarget.matches(':focus-visible')) pick(i); }}>
          <h3>{title}</h3>
          <span>{fact}</span>
        </a>
      </li>)}
    </ul>
  </div>;
}
