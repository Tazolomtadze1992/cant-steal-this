'use client';

// A locked iPhone with the bank's message on its screen: the loan card of 16 and 18, 26 Dec 2026. The body is the stageshow kit's Phone
// (Copyright (c) 2026 Benji Taylor, MIT licence), traced from Apple's own drawing of the iPhone 18 Pro. Everything is laid out in the phone's
// real points, 428 with the frame, and scaled as a whole, so sizes and gaps stay true: --n in iphone.module.css is its width on the page.
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ARRIVED } from './corners-data.mjs';
import s from './iphone.module.css';

const W = 402, H = 874, CORNER = 71, N = 2.31, FRAME = 13;
// A rounded rectangle with Apple's continuous corners
function outline() {
  const pts = [], e = 2 / N, a = CORNER;
  [[W - a, a, 1, -1], [W - a, H - a, 1, 1], [a, H - a, -1, 1], [a, a, -1, -1]].forEach(([cx, cy, sx, sy], c) => {
    for (let i = 0; i <= 32; i++) {
      const t = i / 32 * Math.PI / 2, u = c % 2 ? Math.cos(t) : Math.sin(t), v = c % 2 ? Math.sin(t) : Math.cos(t);
      pts.push(`${(cx + sx * a * u ** e).toFixed(2)} ${(cy + sy * a * v ** e).toFixed(2)}`);
    }
  });
  return `M${pts.join('L')}Z`;
}
const EDGE = outline();
const TITANIUM = [[0, '#d3d4d9'], [0.22, '#a3a4aa'], [0.48, '#cbccd1'], [0.74, '#95969c'], [1, '#d3d4d9']];

const Status = () => <span className={s.status}>
  <b>9:41</b>
  <svg viewBox="0 0 20.33 13.67" width="20.33" fill="currentColor">{[6.33, 8.67, 11, 13.67].map((h, i) => <rect key={h} x={i * 5.667} y={13.67 - h} width="3.333" height={h} rx="1.667" />)}</svg>
  <svg viewBox="0 0 19.33 14.33" width="19.33" fill="currentColor"><path fillRule="evenodd" d="M0.415933 5.54283C0.902185 6.04412 1.66017 5.95818 2.27513 5.41393C4.30595 3.58064 6.83731 2.63535 9.66901 2.63535C12.5007 2.63535 15.0464 3.60928 17.0629 5.41393C17.6636 5.97251 18.4215 6.0298 18.9221 5.54283C19.4226 5.02722 19.4942 4.2538 18.9793 3.70954C16.8341 1.51819 13.3302 0 9.66901 0C6.00783 0 2.48965 1.53251 0.358727 3.72387C-0.156127 4.2538 -0.0989213 5.02722 0.415933 5.55715L0.415933 5.54283ZM3.94841 9.13779C4.50617 9.68205 5.22124 9.62476 5.85051 9.10915C6.88022 8.29276 8.25316 7.73418 9.66901 7.7485C11.0706 7.7485 12.4435 8.29276 13.4875 9.12347C14.1168 9.63908 14.8605 9.66773 15.4039 9.12347C15.9331 8.57921 16.0189 7.7485 15.4611 7.23289C14.0739 5.98683 11.9859 5.11315 9.68332 5.11315C7.38077 5.11315 5.27845 5.98683 3.9055 7.23289C3.41925 7.69121 3.31914 8.47896 3.96271 9.13779L3.94841 9.13779ZM8.72511 13.8929C9.34008 14.4801 9.98365 14.4801 10.5986 13.8929L11.757 12.7757C12.372 12.1742 12.5007 11.4151 11.7999 10.8995C11.2136 10.4841 10.4699 10.212 9.66901 10.212C8.86813 10.212 8.11015 10.4841 7.53809 10.9138C6.83731 11.4151 6.98033 12.1885 7.59529 12.7757L8.73942 13.8929L8.72511 13.8929Z" /></svg>
  <svg viewBox="0 0 29.33 13.67" width="29.33" fill="currentColor"><rect width="26.33" height="13.67" rx="4.6" /><path d="M27.33 4.330v5c.6-.14 2-1.250 2-2.500s-1.400-2.360-2-2.500Z" /></svg>
</span>;

const Message = ({ className, sum, children }) => <span className={`${s.message} ${className}`}>
  <span className={s.app}><i /></span>
  <span className={s.words}><span><b>კრედო ბანკი</b><i>ახლა</i></span><span>{children}{sum && <b className={s.sum}>{sum}</b>}</span></span>
</span>;

// The loan is approved as the phone comes into view, once. With the mouse on the card, or a moment later on touch, the money arrives over it.
export default function Iphone() {
  const ref = useRef(null), arrived = useInView(ref, { amount: 0.3, once: true });
  return <span className={s.place} ref={ref} data-arrived={arrived || undefined}><span className={s.phone}>
    <svg className={s.body} viewBox={`${-FRAME} ${-FRAME} ${W + 2 * FRAME} ${H + 2 * FRAME}`} fill="none" strokeLinejoin="round">
      <defs><linearGradient id="iphone-band" x1=".2" y1="0" x2=".8" y2="1">{TITANIUM.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient></defs>
      <path d={EDGE} stroke="url(#iphone-band)" strokeWidth="26" /><path d={EDGE} stroke="#2c2c2d" strokeWidth="20" /><path d={EDGE} stroke="#0b0b0c" strokeWidth="18.5" />
    </svg>
    <span className={s.screen} style={{ clipPath: `path('${EDGE}')` }}>
      <Status /><span className={s.island} />
      <span className={s.date}>ხუთშაბათი, 24 დეკემბერი</span>
      <b className={s.clock}>9:41</b>
      <Message className={s.first}>სესხი დამტკიცებულია</Message>
      <Message className={s.second} sum={ARRIVED}>თანხა ჩაგერიცხა</Message>
    </span>
  </span></span>;
}
