'use client';

// The five things emigrants come for, each by its own name, 2 over 3 as on the homepage: BOG and TBC both name theirs, mortgage and
// transfers first (research of 25 Dec 2026). A card shows one real thing: a photo, what a transfer comes to, a rate, the card itself.
// A loan's rate always stands with its effective one. Everything else is behind the section's own link.
import { products } from '../sections/loans-data.mjs';
import { CARD_URL } from '../emigrants-data.mjs';
import p from '../products/products.module.css';
import BlueCard from './BlueCard';
import { Card, Sent, useOn } from './InTheApp';
import { only, PHOTOS } from './range-data.mjs';
import s from './in-the-app.module.css';
import f from './five.module.css';

const product = id => products.find(x => x.id === id);
const [DEPOSITS, CARDS] = only(['deposits', 'cards']);
const MORTGAGE = product('mortgage'), CONSUMER = product('consumer'), TERM = product('term');

function Item({ title, href, children }) {
  const [on, bind] = useOn();
  return <Card group={{ title, href }} on={on} bind={bind}>{children}</Card>;
}
// 8,5%-დან, დოლარში, ეფექტური 10,76%-დან. A deposit has no effective rate: წლიური, ლარში
const Rate = ({ of: { kind, main: [label, number, after], second } }) => <span className={f.rate}><b>{number}<small>{after}</small></b><span>{kind === 'loan' ? `${label.replace('წლიური, ', '')}, ${second.replace('ეფექტური ', 'ეფექტური\u00a0')}` : label}</span></span>;
const { src, at } = PHOTOS.flat;

export default function Five() {
  return <div className={`${p.variantBody} ${s.look} ${f.look}`}>
    <Item title={MORTGAGE.name} href={MORTGAGE.href}>
      <span className={f.home}><Rate of={MORTGAGE} /><img src={src(1200)} srcSet={[600, 900, 1200].map(w => `${src(w)} ${w}w`).join(', ')} sizes="(max-width:760px) 94vw, 600px" style={{ objectPosition: at }} alt="" loading="lazy" decoding="async" /></span>
    </Item>
    <Sent plain />
    <Item title={CONSUMER.name} href={CONSUMER.href}><Rate of={CONSUMER} /></Item>
    <Item title={DEPOSITS.title} href={DEPOSITS.href}><Rate of={TERM} /></Item>
    <Item title={CARDS.title} href={CARD_URL}><span className={f.card} aria-hidden="true"><BlueCard /></span></Item>
  </div>;
}
