'use client';
// Eight people around one goal, a line from each to it. The layout is Tazo's drawing. The motion comes from two of his recreations
// (recreating-things): the faces, the rings and the glow from ck-join, the dashed lines, the light with a tail and the halo from ag-hub.
//
// It opens in 1.7s: the goal and the rings, the faces one by one around it, then the lines run in. After that people take turns, across the stage
// from each other. A turn is 1.7s:
//    0ms  the face lights up and says its task, the one before fades
//  400ms  a light leaves the face and speeds up along its line
// 1200ms  it is in: on that same frame a halo grows out of the goal and the glow under it flares
// After every fourth person comes a turn of everybody: eight lights leave together and are in at the same moment. It is a second longer.
// Meanwhile the four rings breathe, 6% bigger and back in 3s, each .2s after the one inside it.
//
// It plays only while the screen is in view, and from the start when the presenter comes back to it.
// Reduced motion: everybody is lit, nothing moves.
import { useEffect, useRef, useState } from 'react';
import { GOAL, PEOPLE } from './goal-people.mjs';
import s from './research.module.css';

const OPENING = 1700, TURN = 1700, TOGETHER = 2700, LEAVES = 400, LANDS = 1200, SPEEDS_UP = 1.7;
const ALL = PEOPLE.map((_, i) => i);
const TURNS = [[0], [4], [2], [6], ALL, [1], [5], [3], [7], ALL];
const lengthOf = who => (who.length > 1 ? TOGETHER : TURN);
const ROUND = TURNS.reduce((sum, who) => sum + lengthOf(who), 0);
// A light is nine dashes on one line with their fronts together: the longest is the faintest, the shortest is the bright head. [length, strength]
const TAIL = [[96, .08], [74, .12], [56, .18], [42, .26], [30, .36], [20, .48], [12, .64], [6, .85], [3, 1]];
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Where the faces and the goal stand, in pixels, and a gently bent line from the middle of each face into the goal, both ends hidden under them.
function measure(stage) {
  const goal = stage.querySelector('[data-goal]');
  const [cx, cy, w, h] = [goal.offsetLeft, goal.offsetTop, goal.offsetWidth, goal.offsetHeight];
  const lines = [...stage.querySelectorAll('li')].map(li => {
    const x = li.offsetLeft, y = li.offsetTop, r = li.offsetWidth / 2;
    const tx = cx + (x - cx) * .4 * Math.min(1, w / (stage.offsetWidth * .5)), ty = cy;
    const dx = tx - x, dy = ty - y, bend = .16 * Math.sign(dx * dy);
    return { r, d: `M${x} ${y}Q${(x + tx) / 2 - dy * bend} ${(y + ty) / 2 + dx * bend} ${tx} ${ty}` };
  });
  return { width: stage.offsetWidth, height: stage.offsetHeight, goal: [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2], lines };
}

export default function Goal() {
  const stage = useRef(null), canvas = useRef(null), glow = useRef(null), halo = useRef(null), clock = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [box, setBox] = useState(null);
  const [turn, setTurn] = useState(null);

  useEffect(() => {
    let seen = false;
    const update = () => { if (seen && !document.hidden) setPlaying(true); };
    // starts when most of it shows, is wound back only when none of it does
    const view = new IntersectionObserver(([e]) => {
      seen = e.intersectionRatio > .5;
      if (!e.isIntersecting) setPlaying(false);
      update();
    }, { threshold: [0, .55] });
    view.observe(stage.current);
    document.addEventListener('visibilitychange', update);
    const size = new ResizeObserver(() => { if (stage.current) setBox(measure(stage.current)); });
    size.observe(stage.current);
    size.observe(stage.current.querySelector('[data-goal]')); // its font may come late
    return () => { view.disconnect(); size.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, []);

  useEffect(() => {
    if (!playing) return;
    clock.current = 0;
    return () => setTurn(null);
  }, [playing]);

  // One clock for all of it: whose turn it is, where the dots are, when they are in. A new size keeps the clock.
  useEffect(() => {
    if (!playing || !box || still()) return;
    const { width, height, goal: [left, top, right, bottom], lines } = box;
    const el = canvas.current, ctx = el.getContext('2d'), dpr = Math.min(devicePixelRatio, 3);
    el.width = width * dpr;
    el.height = height * dpr;
    const paths = lines.map(({ d, r }) => {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      let end = path.getTotalLength();
      for (; end > r; end -= 2) { const { x, y } = path.getPointAtLength(end); if (x < left || x > right || y < top || y > bottom) break; }
      return { path: new Path2D(d), start: r, end };
    });
    const big = Math.max(1, lines[0].r / 36);
    let frame, last, landed = null;
    const draw = now => {
      frame = requestAnimationFrame(draw);
      clock.current += Math.min(now - (last ?? now), 100); // a window left in the back does not jump ahead
      last = now;
      if (clock.current < OPENING) return;
      let at = (clock.current - OPENING) % ROUND, i = 0;
      while (at >= lengthOf(TURNS[i])) at -= lengthOf(TURNS[i++]);
      const who = TURNS[i];
      setTurn(i);
      if (at >= LANDS && landed !== i) {
        const all = who.length > 1;
        glow.current.animate({ opacity: [.3, 1, .3] }, { duration: all ? 1400 : 800, easing: 'ease-out' });
        halo.current.animate({ opacity: [all ? 1 : .7, 0], scale: ['1', all ? '1.9 3' : '1.35 1.9'] }, { duration: all ? 1500 : 1000, easing: 'cubic-bezier(.22,1,.36,1)' });
      }
      landed = at >= LANDS ? i : null;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      if (at < LEAVES || at > LANDS + 500) return;
      // It speeds up all the way and keeps that speed under the goal, so its tail slips in after it.
      const p = (at - LEAVES) / (LANDS - LEAVES), way = p < 1 ? p ** SPEEDS_UP : 1 + (p - 1) * SPEEDS_UP;
      for (const { path, start, end } of who.map(n => paths[n])) {
        const front = start + way * (end - start);
        TAIL.forEach(([length, strength], n) => {
          const from = Math.max(0, front - length * big), head = n === TAIL.length - 1;
          ctx.setLineDash([0, from, front - from, 9999]);
          ctx.lineCap = head ? 'round' : 'butt';
          ctx.lineWidth = (head ? 3 : 2.25) * big;
          ctx.strokeStyle = `rgb(${head ? '16 104 150' : '30 140 200'} / ${strength})`;
          ctx.stroke(path);
        });
      }
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [playing, box]);

  const lit = turn === null ? [] : TURNS[turn];
  return <div className={s.goal} ref={stage} data-playing={playing}>
    <div className={s.rings} aria-hidden="true">{[0, 1, 2, 3].map(i => <i key={i} style={{ '--i': i }} />)}</div>
    <svg className={s.wires} aria-hidden="true">{box && <>
      <mask id="goal-lines" maskUnits="userSpaceOnUse" x="0" y="0" width={box.width} height={box.height}>{box.lines.map(({ d }, i) => <path key={i} d={d} pathLength="1" />)}</mask>
      <g mask="url(#goal-lines)">{box.lines.map(({ d }, i) => <path key={i} d={d} />)}</g>
    </>}</svg>
    <canvas className={s.wires} ref={canvas} aria-hidden="true" />
    <ul>{PEOPLE.map(({ src, at: [x, y], alt, task, page }, i) => <li key={page} data-lit={lit.includes(i)} data-says={lit.length === 1 && lit[0] === i}
      data-side={x < .4 ? 'left' : x > .6 ? 'right' : undefined} style={{ '--i': i, '--x': x, '--y': y }}>
      <div><img src={src} alt={alt} width={480} height={480} decoding="async" /></div>
      <p>{task}</p>
    </li>)}</ul>
    <div className={s.middle} data-goal><i ref={halo} /><i ref={glow} /><strong id="goal" role="heading" aria-level={1}>{GOAL.map(line => <span key={line}>{line} </span>)}</strong></div>
  </div>;
}
