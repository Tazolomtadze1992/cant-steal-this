'use client';

// Loans and deposits as two big cards that show the product at work in the app, over the other two groups as closed rows:
//   Loans     the loan arrives as a message over Credo's card
//   Deposits  a growing deposit gets its interest
//   Transfers a sum from abroad and what it is in lari (`transfers`, a preview since 25 Dec 2026: BOG and TBC both show it openly)
// The sums are counted from the bank's own rates (calcLoans and loans-data.mjs), the same ones the calculator uses.
import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { CheckFilled } from '../../../components/icons';
import Roll from '../calculators/Roll';
import { calcLoans, transferCountries } from '../emigrants-data.mjs';
import ProductIcon from '../products/ProductIcon';
import p from '../products/products.module.css';
import { convert, rate } from '../rates/rates-data.mjs';
import { ka } from '../sections/loans-data.mjs';
import BlueCard from './BlueCard';
import Open from './Open';
import { deposits, external, only, sets } from './range-data.mjs';
import s from './in-the-app.module.css';

const [loansGroup, depositsGroup, ...REST] = sets;

// A mouse over the card or keyboard focus turns it on, and leaving turns it off. On touch it turns on once, when the card is in view.
export function useOn() {
  const ref = useRef(null), seen = useInView(ref, { amount: 0.95, once: true });
  const [touch, setTouch] = useState(false), [over, setOver] = useState(false);
  useEffect(() => { setTouch(matchMedia('(hover: none)').matches); }, []);
  return [over || (touch && seen), {
    ref,
    onPointerEnter: e => { if (e.pointerType === 'mouse') setOver(true); }, onPointerLeave: () => setOver(false),
    onFocus: e => { if (e.currentTarget.matches(':focus-visible')) setOver(true); }, onBlur: () => setOver(false),
  }];
}

export const Card = ({ group, on, bind, wide, children }) => <a className={`${s.card} ${wide ? s.wide : ''} ${p.hot}`} href={group.href} data-on={on || undefined} {...bind} {...external}>
  <span className={s.copy}><h3>{group.title}</h3><p>{group.description}</p><span className={`${s.more} ${p.more}`}>გაიგე მეტი <ProductIcon kind="arrow" size={18} /></span></span>
  {children}
</a>;

const LOAN = calcLoans.find(l => l.id === 'consumer').amount;
const Message = ({ className, title, children }) => <span className={`${s.message} ${className}`}><CheckFilled size={24} /><span>{title}</span>{children}</span>;
function Arrives() {
  const [on, bind] = useOn();
  return <Card group={loansGroup} on={on} bind={bind}><span className={s.stage} aria-hidden="true">
    <BlueCard className={s.blue} />
    <Message className={s.first} title="სესხი დამტკიცდა" />
    <Message className={s.second} title="თანხა ჩაგერიცხა"><b>+{ka(LOAN)} ₾</b></Message>
  </span></Card>;
}

// Money put in when there was some to spare: [month, ₾, months it earns until the year is over]. The interest comes at the end of the term.
const PUT = [['სექტემბერი', 150, 4], ['ივნისი', 300, 7], ['მარტი', 200, 10], ['იანვარი', 500, 12]];
const RATE = deposits.find(d => d.id === 'growing').calc.GEL[12];
const saved = PUT.reduce((a, x) => a + x[1], 0), interest = Math.round(PUT.reduce((a, [, v, n]) => a + v * RATE / 100 * n / 12, 0));
function Grows() {
  const [on, bind] = useOn();
  return <Card group={depositsGroup} on={on} bind={bind}><span className={s.panel} aria-hidden="true">
    <span className={s.big}><Roll value={ka(on ? saved + interest : saved)} symbol="₾" /></span>
    <span className={s.label}>ზრდადი ანაბარი, წლიური {String(RATE).replace('.', ',')}%</span>
    <span className={s.feed}><span className={s.list}>
      <span className={s.row}><span>სარგებელი</span><b className={s.up}>+{interest} ₾</b></span>
      {PUT.map(([name, v]) => <span className={s.row} key={name}><span>{name}</span><b>+{v} ₾</b></span>)}
    </span></span>
  </span></Card>;
}

// From Greece in euros, and with the mouse over it from the USA in dollars: the calculator's countries and rates
const SENT = 1000, [REMITTANCES] = only(['remittances']);
const FROM = [['gr', '€'], ['us', '$']].map(([id, symbol]) => ({ ...transferCountries.find(c => c.id === id), symbol }));
const Flag = ({ id }) => <img src={`/assets/globe/flags/${id}.svg`} alt="" width="24" height="24" />;
// The white panel alone, which Bentos.jsx shows too
export function SentPanel({ on }) {
  const { id, name, symbol, currencies: [code] } = FROM[on ? 1 : 0];
  return <span className={s.sent} aria-hidden="true">
    <span className={s.end}><Flag id={id} /><span>{name}</span><b>{ka(SENT)} {symbol}</b></span>
    <span className={s.end}><Flag id="ge" /><span>საქართველო</span><b className={s.big}><Roll value={ka(Math.round(convert(SENT, code, 'GEL')))} symbol="₾" /></b></span>
    <span className={s.label}>კურსი Mycredo-ში: 1 {symbol} = {rate(convert(1, code, 'GEL'))} ₾</span>
  </span>;
}
// `plain`: only its name, without the line under it
export function Sent({ wide, plain }) {
  const [on, bind] = useOn();
  return <Card group={plain ? { ...REMITTANCES, description: '' } : REMITTANCES} on={on} bind={bind} wide={wide}><SentPanel on={on} /></Card>;
}

// What has a card of its own is not in the rows too
const [DAILY, ...LAST] = REST;
const WITHOUT = [{ ...DAILY, photo: 'laptop', items: DAILY.items.filter(x => x !== REMITTANCES) }, ...LAST];

export default function InTheApp({ transfers }) {
  return <>
    <div className={`${p.variantBody} ${s.look}`}><Arrives /><Grows />{transfers && <Sent wide />}</div>
    <div className={s.rows}><Open groups={transfers ? WITHOUT : REST} first={-1} /></div>
  </>;
}
