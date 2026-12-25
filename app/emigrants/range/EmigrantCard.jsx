// Credo's Mastercard debit card for emigrants, front side, drawn from the bank's own picture of it
// (credobank.ge/products/mastercard-debit-card-for-emigrants): red, Georgian letters where the white ones read კრედო from top to
// bottom (none under the contactless sign), the logo in a white tab, the network's mark on a white plate. The sample number, date and name are left out.
import { WORDMARK, WORDMARK_VIEWBOX } from '../../expats/logo-parts.mjs';
import { EMBLEM } from '../rcheuli/card-art.mjs';
import { GRID } from '../steps/card-assembly.mjs';
import s from './emigrant-card.module.css';

const W = 340, H = 214;
const MARK = ['#8c9ba5', '#1f7fb0', '#006393']; // the grey arrow, the disc, the blue arrow
const LETTERS = GRID.flatMap((row, y) => row.flatMap((l, x) => l.glyph === '-' || (!y && x === 7) ? [] : [{ ...l, x: (.096 + x * .1155) * W, y: (.12 + y * .153) * H }]));

export default function EmigrantCard({ className = '' }) {
  return <span className={`${s.card} ${className}`} aria-hidden="true">
    <svg viewBox={`0 0 ${W} ${H}`}>
      <g textAnchor="middle" dominantBaseline="central" fontSize="19">
        {LETTERS.map(l => <text key={`${l.x} ${l.y}`} x={l.x} y={l.y} fill={l.white ? '#fff' : 'rgb(255 222 211 / .55)'}>{l.glyph}</text>)}
      </g>
      <path d="M0 6H124a22 22 0 0 1 0 44H0Z" fill="#fff" />
      <g transform="translate(14 17) scale(.755)">{EMBLEM.map((d, i) => <path key={d.slice(0, 12)} d={d} fill={MARK[i]} />)}</g>
      <svg x="41" y="21.5" width="92" height="13" viewBox={WORDMARK_VIEWBOX} preserveAspectRatio="xMinYMid meet" fill="#d94828">{WORDMARK.map(({ tag: Tag, attr, v }) => <Tag key={v.slice(0, 16)} {...{ [attr]: v }} />)}</svg>
      <rect x="32" y="66" width="54" height="41" rx="10" fill="#c9cbcd" />
      <path d="M32 80h18v13H32M86 80H68v13h18M50 66v41M68 66v41" fill="none" stroke="#9fa3a7" strokeWidth="1.2" />
      <path d="M306 16q5 7 0 15M311 13q8 10 0 21M316 10q11 13 0 27" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M340 132H273a28 28 0 0 0 0 56H340Z" fill="#fff" />
      <circle cx="279" cy="160" r="20" fill="#d9302c" /><circle cx="305" cy="160" r="20" fill="#f0a23a" /><path d="M292 144.8a20 20 0 0 1 0 30.4 20 20 0 0 1 0-30.4Z" fill="#e8662b" />
    </svg>
  </span>;
}
