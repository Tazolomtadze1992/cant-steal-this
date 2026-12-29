'use client';

// Product and step icons, each with one small move of its own, all on one beat (after the Swiss Grid concept, itself after
// lucide-animated.com): out, a small overshoot back, rest. Plays once when the pointer settles on the cell or on a tap;
// leaving early eases back. The cell is the nearest data-cell around it. Corners are square, to go with the hairlines.
import { motion, useAnimationControls, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';

const BEAT = { duration: .55, times: [0, .35, .7, 1], ease: [[.25, .46, .45, .94], [.645, .045, .355, 1], [.645, .045, .355, 1]] };
const INTENT_MS = 30; // the pointer must stay this long, so sweeping across the grid doesn't set every icon off
const LEAVE = { duration: .2, ease: 'easeOut' };

// move: { property: [rest, peak, overshoot] }. null = carry on from where it is when the pointer comes back early.
function variants(move) {
  const normal = {}, play = {};
  for (const [key, [rest, peak, back]] of Object.entries(move)) { normal[key] = rest; play[key] = [null, peak, back, rest]; }
  return { normal: { ...normal, transition: LEAVE }, play: { ...play, transition: BEAT } };
}

function useCellBeat(ref) {
  const controls = useAnimationControls();
  const reduce = useReducedMotion();
  useEffect(() => {
    const cell = ref.current?.closest('[data-cell]');
    if (!cell || reduce) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const isMouse = e => e.pointerType === 'mouse';
    let timer;
    const enter = e => { if (!isMouse(e) || !fine.matches) return; clearTimeout(timer); timer = setTimeout(() => controls.start('play'), INTENT_MS); };
    const leave = e => { if (!isMouse(e)) return; clearTimeout(timer); controls.start('normal'); };
    const tap = e => { if (!isMouse(e)) controls.start('play'); };
    cell.addEventListener('pointerenter', enter);
    cell.addEventListener('pointerleave', leave);
    cell.addEventListener('pointerdown', tap);
    return () => { clearTimeout(timer); cell.removeEventListener('pointerenter', enter); cell.removeEventListener('pointerleave', leave); cell.removeEventListener('pointerdown', tap); };
  }, [ref, controls, reduce]);
  return controls;
}

const m = (key, d, move, origin) => ({ key, d, variants: move && variants(move), origin });
const ICONS = {
  // the paper plane takes off
  remittance: [m('plane', 'M20.5 3.5 3.5 10l7 3.500 3.500 7zM10.500 13.500l10-10', { x: [0, 2.5, -.8], y: [0, -2.5, .8] })],
  // the two directions pull apart
  transfer: [m('top', 'M4 8h14.5M15 4.5 18.5 8 15 11.5', { x: [0, 2.5, -1] }), m('bottom', 'M20 16H5.5M9 12.5 5.5 16 9 19.5', { x: [0, -2.5, 1] })],
  // the lid lifts off the box
  deposit: [m('roof', 'M3 10l9-6 9 6', { y: [0, -2.5, .8] }), m('base', 'M5 10h14v9.5H5zM9 14.5h6')],
  // the card tips
  card: [m('card', 'M3 5.5h18v13H3zM3 10h18M6.5 14.5h4', { rotate: [0, -10, 4] })],
  // these two stay still: the steps answer with colour only. Both are the same square, centred
  // on 12 like the card. The calendar's pins stay inside: sticking out, they pushed the sheet below the other icons
  calendar: [m('sheet', 'M4 4h16v16H4zM4 9h16M8.500 4v2.500M15.500 4v2.500'), m('day', 'M13.250 13h3.250v3.250H13.250z')],
  face: [m('frame', 'M4 8.500V4h4.500M15.500 4H20v4.500M20 15.500V20h-4.500M8.500 20H4v-4.500'), m('look', 'M9 9v1.750M15 9v1.750M8.500 14.250c.9 1.200 2.100 1.800 3.500 1.800s2.600-.6 3.500-1.800')],
  // the steps of /loans/digital-loan, still for the same reason: get the app, pick from the list, fill in, the answer (the money is `loan`)
  download: [m('arrow', 'M12 4v11.500M7.500 11l4.500 4.500 4.500-4.500'), m('tray', 'M4 15v5h16v-5')],
  list: [m('boxes', 'M4 4.500h5v5H4zM4 14.500h5v5H4z'), m('rows', 'M12.500 7H20M12.500 17H20')],
  form: [m('page', 'M5 4h14v16H5z'), m('lines', 'M8.500 8.500h7M8.500 12h7M8.500 15.500h3.500')],
  answer: [m('bubble', 'M4 4h16v12.500h-5.500L12 20l-2.500-3.500H4z'), m('tick', 'm8.500 10.250 2.500 2.500 4.500-4.500')],
  // the door swings open on its left side
  home: [m('house', 'm3 11 9-8 9 8M5 9.5V21h14V9.5'), m('door', 'M10 21v-6.5h4V21', { scaleX: [1, .35, 1.12] }, [0, .5])],
  // the coin turns
  loan: [m('coin', 'M12 3.75a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5zM15.5 12.750a3.500 3.500 0 1 0-3.500 3.500M8.500 16.250h7M11 7.500v4.250M13 7.500v4.250', { scaleX: [1, .35, 1.08] })],
  // the corners open up like a scanner
  qr: [m('a', 'M4 4h6v6H4z', { x: [0, -1.5, .5], y: [0, -1.5, .5] }), m('b', 'M14 4h6v6h-6z', { x: [0, 1.5, -.5], y: [0, -1.5, .5] }),
    m('c', 'M4 14h6v6H4z', { x: [0, -1.5, .5], y: [0, 1.5, -.5] }), m('d', 'M14 14h2.5v2.5H14zM18 18h2v2h-2zM14 18.5V20M18.5 14H20', { x: [0, 1.5, -.5], y: [0, 1.5, -.5] })],
  // the desk bell is pressed
  services: [m('bell', 'M4 16.500a8 8 0 0 1 16 0zM2.750 19.500h18.500'), m('knob', 'M12 8.500V5.500M9.750 5.500h4.500', { y: [0, 1.75, -.5] })],
  // the globe turns
  globe: [m('ball', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18'), m('meridian', 'M12 3c2.6 2.5 3.9 5.5 3.9 9s-1.3 6.5-3.9 9c-2.6-2.5-3.9-5.5-3.9-9S9.400 5.500 12 3z', { scaleX: [1, .25, 1.15] })],
  // a number goes in on the display
  calc: [m('body', 'M5 3h14v18H5zM8 11.500h1M11.500 11.500h1M15 11.500h1M8 14.500h1M11.500 14.500h1M15 14.500h1M8 17.500h1M11.500 17.500h1M15 17.500h1'), m('digits', 'M8 7h8', { scaleX: [1, .3, 1.08] }, [1, .5])],
};
export const KINDS = Object.keys(ICONS);

// The eight products again with round corners and the same small moves, for the homepage's cards (Tazo's picture, 26 Dec 2026)
const SOFT = {
  remittance: [m('plane', 'M20.250 3.750 4.200 9.100c-.65.2-.7 1.100-.1 1.400l6.150 3.250 3.250 6.150c.3.600 1.200.550 1.400-.1zM10.250 13.750l3.750-3.750', { x: [0, 2.5, -.8], y: [0, -2.5, .8] })],
  transfer: [m('top', 'M4.750 8h14.500M15.750 4.500 19.250 8l-3.500 3.500', { x: [0, 2.5, -1] }), m('bottom', 'M19.250 16H4.750M8.250 12.500 4.750 16l3.500 3.500', { x: [0, -2.5, 1] })],
  // the safe's dial turns
  deposit: [m('body', 'M6.250 3.750h11.500a2.500 2.500 0 0 1 2.500 2.500v10a2.500 2.500 0 0 1-2.500 2.500H6.250a2.500 2.500 0 0 1-2.500-2.500v-10a2.500 2.500 0 0 1 2.500-2.500zM7.500 18.750v1.500M16.500 18.750v1.500'), m('dial', 'M12 7.750a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM12 7.750v1.750M12 13v1.750', { rotate: [0, 80, -15] })],
  card: [m('card', 'M5.250 5h13.500a2.500 2.500 0 0 1 2.500 2.500v9a2.500 2.500 0 0 1-2.500 2.500H5.250a2.500 2.500 0 0 1-2.500-2.500v-9A2.500 2.500 0 0 1 5.250 5zM2.750 9.750h18.500M6.500 14.750h3', { rotate: [0, -10, 4] })],
  home: [m('house', 'M9.500 20.250H5.750a2 2 0 0 1-2-2v-7.300a2 2 0 0 1 .75-1.550l6.250-5.050a2 2 0 0 1 2.500 0l6.250 5.050a2 2 0 0 1 .75 1.550v7.300a2 2 0 0 1-2 2H14.500'), m('door', 'M9.500 20.250v-5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v5', { scaleX: [1, .35, 1.12] }, [0, .5])],
  // the lari turns over its line
  loan: [m('lari', 'M5.750 15a6.250 6.250 0 0 1 12.500 0M10.250 4.250v7M13.750 4.250v7', { scaleX: [1, .35, 1.08] }), m('line', 'M6.250 19.250h11.500')],
  qr: [m('a', 'M5 3.750h4A1.250 1.250 0 0 1 10.250 5v4A1.250 1.250 0 0 1 9 10.250H5A1.250 1.250 0 0 1 3.750 9V5A1.250 1.250 0 0 1 5 3.750z', { x: [0, -1.5, .5], y: [0, -1.5, .5] }), m('b', 'M15 3.750h4A1.250 1.250 0 0 1 20.250 5v4A1.250 1.250 0 0 1 19 10.250h-4A1.250 1.250 0 0 1 13.750 9V5A1.250 1.250 0 0 1 15 3.750z', { x: [0, 1.5, -.5], y: [0, -1.5, .5] }),
    m('c', 'M5 13.750h4A1.250 1.250 0 0 1 10.250 15v4A1.250 1.250 0 0 1 9 20.250H5A1.250 1.250 0 0 1 3.750 19v-4A1.250 1.250 0 0 1 5 13.750z', { x: [0, -1.5, .5], y: [0, 1.5, -.5] }), m('d', 'M13.750 13.750h2.500v2.500M20.250 13.750v1.500M13.750 19.500v.75M17.250 20.250h3v-1.500', { x: [0, 1.5, -.5], y: [0, 1.5, -.5] })],
  services: [m('bell', 'M4.750 16.250a7.250 7.250 0 0 1 14.500 0M2.750 16.250h18.500M2.750 19.500h18.500'), m('knob', 'M12 9V6.250M10.250 6.250h3.500', { y: [0, 1.75, -.5] })],
};

// The eight again as solid shapes, white on a coral tile, after Monzo's (Tazo's picture, 26 Dec 2026). `line` is a thick
// white line, `hole` shows the tile through; everything else is filled. The same small moves.
const s = (key, d, move, origin, kind) => ({ ...m(key, d, move, origin), kind });
const SOLID = {
  remittance: [s('plane', 'M21.2 4.1c.4-1.2-.7-2.3-1.9-1.9L3.6 7.6c-1.4.5-1.5 2.4-.2 3.1l5.9 2.9 4.6-4.6a.9.9 0 0 1 1.3 1.3l-4.6 4.6 2.9 5.9c.6 1.3 2.6 1.1 3-.2z', { x: [0, 2, -.6], y: [0, -2, .6] })],
  transfer: [s('top', 'M4 8h15.5M15.5 4l4 4-4 4', { x: [0, 2, -.8] }, null, 'line'), s('bottom', 'M20 16.5H4.5M8.5 12.5l-4 4 4 4', { x: [0, -2, .8] }, null, 'line')],
  deposit: [s('body', 'M6 3h12a3 3 0 0 1 3 3v10.5a3 3 0 0 1-3 3v.75a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-.75H9v.75a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-.75a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z'), s('ring', 'M12 7.25a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', null, null, 'hole'), s('dial', 'M12 11.25l1.8-1.8', { rotate: [0, 80, -10] }, [0, 1], 'line')],
  card: [s('card', 'M5.5 4.5h13a3 3 0 0 1 3 3V8.5h-19V7.5a3 3 0 0 1 3-3zM2.5 11h19v5.5a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3zM6.5 14.4a.9.9 0 0 0 0 1.8h3a.9.9 0 0 0 0-1.8z', { rotate: [0, -10, 4] })],
  home: [s('house', 'M13.6 3.3a2.6 2.6 0 0 0-3.2 0L4 8.4a2.6 2.6 0 0 0-1 2v7.85a2.5 2.5 0 0 0 2.5 2.5h13a2.5 2.5 0 0 0 2.5-2.5V10.4a2.6 2.6 0 0 0-1-2z'), s('door', 'M9.75 20.75v-4.5a1.25 1.25 0 0 1 1.25-1.25h2a1.25 1.25 0 0 1 1.25 1.25v4.5z', { scaleX: [1, .35, 1.12] }, [0, .5], 'hole')],
  // the lari turns over its line
  loan: [s('lari', 'M5 14.75a7 7 0 0 1 14 0M9.9 3.5v7M14.1 3.5v7', { scaleX: [1, .35, 1.08] }, null, 'line'), s('line', 'M5 19.75h14', null, null, 'line')],
  qr: [s('a', 'M5 3h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM5.5 5.5v3h3v-3z', { x: [0, -1.2, .4], y: [0, -1.2, .4] }), s('b', 'M15 3h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM15.5 5.5v3h3v-3z', { x: [0, 1.2, -.4], y: [0, -1.2, .4] }),
    s('c', 'M5 13h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zM5.5 15.5v3h3v-3z', { x: [0, -1.2, .4], y: [0, 1.2, -.4] }), s('d', 'M13 13h3.25v3.25H13zM17.75 13H21v3.25h-3.25zM13 17.75h3.25V21H13zM17.75 17.75H21V21h-3.25z', { x: [0, 1.2, -.4], y: [0, 1.2, -.4] })],
  services: [s('knob', 'M10.25 4.25h3.5a1 1 0 0 1 0 2h-.65V9h-2.2V6.25h-.65a1 1 0 0 1 0-2z', { y: [0, 1.5, -.4] }), s('bell', 'M12 7.5a8.5 8.5 0 0 1 8.5 8.5h-17A8.5 8.5 0 0 1 12 7.5zM3.5 17.75h17a1.25 1.25 0 0 1 0 2.5h-17a1.25 1.25 0 0 1 0-2.5z')],
  // these are only on /expats
  shield: [s('shield', 'M10.9 2.6a2.9 2.900 0 0 1 2.2 0l5.600 2.200A2.500 2.500 0 0 1 20.250 7.100v4.300c0 4.700-2.900 8.300-7.250 10a2.700 2.700 0 0 1-2 0c-4.350-1.700-7.250-5.300-7.250-10V7.100a2.500 2.500 0 0 1 1.550-2.300z', { scale: [1, 1.08, .97] }), s('tick', 'm8.600 12.100 2.400 2.400 4.500-4.800', null, null, 'hollow')],
  split: [s('a', 'M4 5h1.500A1.500 1.500 0 0 1 7 6.500v11A1.500 1.500 0 0 1 5.500 19H4a1.500 1.500 0 0 1-1.500-1.500v-11A1.500 1.500 0 0 1 4 5z', { x: [0, -1, .3] }), s('b', 'M11.250 5h1.500a1.500 1.500 0 0 1 1.500 1.500v11a1.500 1.500 0 0 1-1.500 1.500h-1.500a1.500 1.500 0 0 1-1.500-1.500v-11a1.500 1.500 0 0 1 1.500-1.500z'), s('c', 'M18.500 5H20a1.500 1.500 0 0 1 1.500 1.500v11A1.500 1.500 0 0 1 20 19h-1.500a1.500 1.500 0 0 1-1.500-1.500v-11A1.500 1.500 0 0 1 18.500 5z', { x: [0, 1, -.3] })],
  exchange: [s('turn', 'M19.500 10A8 8 0 0 0 5.300 7.600M4.500 3.750v4.500H9M4.500 14a8 8 0 0 0 14.200 2.400M19.500 20.250v-4.500H15', { rotate: [0, 40, -8] }, null, 'line')],
  video: [s('body', 'M5 5.500h7.500a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3z'), s('lens', 'M17 10.600l3.300-2.300A1.100 1.100 0 0 1 22 9.200v5.600a1.100 1.100 0 0 1-1.700.900L17 13.400z', { x: [0, 1.500, -.4] })],
  phone: [s('body', 'M8.500 2h7a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3h-7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z', { rotate: [0, -8, 3] }), s('foot', 'M10.750 18.500h2.500', { rotate: [0, -8, 3] }, null, 'hollow')],
  pin: [s('pin', 'M12 2a7.750 7.750 0 0 0-7.750 7.750c0 4.500 3.900 8.900 6.300 11.500a2 2 0 0 0 2.900 0c2.400-2.600 6.300-7 6.300-11.500A7.750 7.750 0 0 0 12 2zM12 7a2.750 2.750 0 1 1 0 5.500A2.750 2.750 0 0 1 12 7z', { y: [0, -2.500, .6] })],
};
const PAINT = {
  line: { stroke: 'currentColor', strokeWidth: 2.4 }, hole: { fill: 'var(--tile)', stroke: 'none' }, hollow: { stroke: 'var(--tile)', strokeWidth: 2.2 }, fill: { fill: 'currentColor', fillRule: 'evenodd', stroke: 'none' },
};

// The empty space left of each drawing, in its 24px box, measured. Where an icon stands over a title, `margin-left:var(--flush)`
// takes it out, so the icon starts exactly where the letters do (they begin .75px into their own box).
const EDGE = { remittance: 1.75, transfer: 4, deposit: 2.6, card: 2.3, calendar: 3.3, face: 3.3, home: 2.55, loan: 3.05, qr: 3.3, services: 2.75, globe: 2.3, calc: 4.3, download: 3.3, list: 3.3, form: 4.3, answer: 3.3 };
const SOFT_EDGE = { remittance: 2.9, transfer: 4, deposit: 3, card: 2, home: 3, loan: 4.75, qr: 3, services: 2 };

// `soft`: the drawing with round corners, `solid`: the filled one for a coloured tile, where there is one
export default function LiveIcon({ kind, size = 28, soft, solid }) {
  const ref = useRef(null);
  const controls = useCellBeat(ref);
  return <motion.svg ref={ref} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={soft ? 1.5 : 1.4} strokeLinecap={(soft || solid) && 'round'} strokeLinejoin={(soft || solid) && 'round'} strokeMiterlimit="10" aria-hidden="true" initial="normal" animate={controls} style={{ overflow: 'visible', '--flush': `${(.75 - (soft ? SOFT_EDGE : EDGE)[kind] * size / 24).toFixed(2)}px` }}>
    {(solid ? SOLID : soft ? SOFT : ICONS)[kind].map(({ key, d, variants: v, origin, kind: paint }) => v
      ? <motion.path key={key} d={d} {...(solid && PAINT[paint ?? 'fill'])} variants={v} style={origin && { originX: origin[0], originY: origin[1] }} />
      : <path key={key} d={d} {...(solid && PAINT[paint ?? 'fill'])} />)}
  </motion.svg>;
}
