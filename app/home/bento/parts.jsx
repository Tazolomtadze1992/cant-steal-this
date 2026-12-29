'use client';

// Review only: what every look of the homepage's five product cards is made of (DialKit, Bento), 26 Dec 2026, second round. The first ten were turned
// down: every card had its own pale colour. These follow the emigrants' bento, which Tazo likes: photos and things mixed, all cards in one tone
// (lightness), quiet grounds, colour only inside real things, one strong red.
import TransferGlobe from '../../../components/TransferGlobe';
import { useOn } from '../../emigrants/range/InTheApp';
import { convert } from '../../emigrants/rates/rates-data.mjs';
import { ka } from '../../emigrants/sections/loans-data.mjs';
import { loans } from '../../loans/loans-data.mjs';
import { TRANSFERS } from '../products-data.mjs';
import s from './parts.module.css';

const loan = id => loans.find(l => l.id === id);
// `sum` and `note`: the one number of a card, all from the pages it leads to
export const FIVE = {
  loan: { title: 'მიიღე სესხი სახლიდან გაუსვლელად', href: '#calculator', sum: loan('digital').fact },
  dayavi: { title: 'და-ყა-ვი შენს ტემპში', href: '/prototypes/dayavi', sum: '12 000 ₾-მდე' }, // the limit, app/promotions/promo-limit.jsx
  mortgage: { title: 'იპოთეკური სესხი', href: loan('mortgage').href, sum: loan('mortgage').fact },
  card: { title: 'ბარათი ყოველდღიური ფინანსებისთვის', href: '/cards' },
  transfer: { title: 'გააგზავნე და მიიღე ფული საზღვარგარეთ', href: TRANSFERS, out: true, sum: `${ka(Math.round(convert(1000, 'EUR', 'GEL')))} ₾`, note: `${ka(1000)} € Mycredo-ს კურსით` },
};

// ── what can fill a card ──
// src: a name in public/assets without .webp, or a whole address
// Mortgage photo, Tazo's pick (D) on 26 Dec 2026: https://unsplash.com/photos/sSKIp0sv4_w (free Unsplash licence)
export const ROOM = 'https://images.unsplash.com/photo-1721045028597-a8e2ebd3a457?w=1600&q=80&auto=format&fit=max';
// Unsplash, unsplash.com/photos/bqUZEAeWuok. Mirrored: the hand comes from the right and the name stands on the light wall.
export const KEYS = 'https://images.unsplash.com/photo-1741156386380-0236c72eb6f9?w=1400&q=78&auto=format&fit=crop';
export const Photo = ({ src, at, className = '' }) => <img className={`${s.photo} ${className}`} src={/^https?:/.test(src) ? src : `/assets/${src}.webp`} style={{ objectPosition: at }} alt="" loading="lazy" decoding="async" />;
export const Phone = ({ className = '' }) => <span className={`${s.phone} ${className}`} data-phone><img src="/assets/mycredo/app-banner/mycredo-home-v2.webp" alt="" loading="lazy" decoding="async" /></span>;
export const Globe = () => <span className={s.globe} data-globe><TransferGlobe /></span>;
// face: red, full, debit, universal, platinum, business, world-elite
export const Bank = ({ face, className = '' }) => <img className={`${s.bank} ${className}`} data-bank src={`/assets/cards/${face}.webp`} alt="" loading="lazy" decoding="async" />;

function Card({ id, art, sums, own, onLoan }) {
  const [on, bind] = useOn(), { title, href, out, sum, note } = { ...FIVE[id], ...own };
  return <a className={s.card} data-bento-card data-card={id} data-on={on || undefined} href={href} {...bind} {...(out && { target: '_blank', rel: 'noreferrer' })}
    {...(href === '#calculator' && { onClick: e => { e.preventDefault(); onLoan(); } })}>
    <span className={s.art} data-art aria-hidden="true">{art(on)}</span>
    <h3>{title}</h3>
    {sums?.includes(id) && <span className={s.sum} data-sum><b>{sum}</b>{note && <span>{note}</span>}</span>}
  </a>;
}

// art: { loan, dayavi, mortgage, card, transfer }, each a function of "is the mouse on it". sums: the cards that show their number.
// own: { loan: { title, href } }, another name and page for a card in one look only. order: another order of the five. Style a look from its own module: `.look [data-card=loan] {…}`
export default function Five({ className = '', art, sums, own, order = Object.keys(FIVE), onLoan }) {
  return <div className={s.wrap}><div className={`${s.grid} ${className}`}>{order.map(id => <Card key={id} id={id} art={art[id]} sums={sums} own={own?.[id]} onLoan={onLoan} />)}</div></div>;
}
