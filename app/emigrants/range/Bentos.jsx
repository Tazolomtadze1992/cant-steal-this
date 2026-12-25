'use client';

// The five cards of Five.jsx in three more looks (DialKit, Section 4: 7A, 7B, 7C), 25 Dec 2026. 7C is the page's own since the same day. Twelve were tried after the
// research in ui-review/emigrants-bentos, these are the ones kept. The same five products, names, rates and links in all of
// them: only what fills a card changes. A loan's rate always stands with its effective one.
import { CARD_URL, calcLoans } from '../emigrants-data.mjs';
import p from '../products/products.module.css';
import ProductIcon from '../products/ProductIcon';
import { convert } from '../rates/rates-data.mjs';
import { ka, products } from '../sections/loans-data.mjs';
import { CheckFilled } from '../../../components/icons';
import BlueCard from './BlueCard';
import EmigrantCard from './EmigrantCard';
import { SentPanel, useOn } from './InTheApp';
import { external, only } from './range-data.mjs';
import s from './bentos.module.css';

const money = id => products.find(x => x.id === id);
const [DEPOSITS, CARDS, TRANSFERS] = only(['deposits', 'cards', 'remittances']);
const TERM = money('term');
const loan = l => ({ title: l.name, href: l.href, number: l.main[1], after: l.main[2], note: <>{l.main[0].replace('წლიური, ', '')}, <span className={s.whole}>{l.second}</span></> });
const SENT = 1000;
const FIVE = {
  mortgage: loan(money('mortgage')),
  transfers: { title: TRANSFERS.title, href: TRANSFERS.href, number: ka(Math.round(convert(SENT, 'EUR', 'GEL'))), after: ' ₾', note: `${ka(SENT)} € Mycredo-ს კურსით` },
  consumer: loan(money('consumer')),
  deposits: { title: DEPOSITS.title, href: DEPOSITS.href, number: TERM.main[1], after: TERM.main[2], note: TERM.main[0] },
  cards: { title: CARDS.title, href: CARD_URL },
};
const BORROWED = calcLoans.find(l => l.id === 'consumer').amount;

// ── what can fill a card ──
const Photo = ({ src, at }) => <img className={s.photo} src={`/assets/${src}.webp`} style={{ objectPosition: at }} alt="" loading="lazy" decoding="async" />;
const Phone = () => <span className={s.phone}><img src="/assets/mycredo/app-banner/mycredo-home-v2.webp" alt="" loading="lazy" decoding="async" /></span>;
const Message = ({ children, sum }) => <span className={s.message}><CheckFilled size={24} /><span>{children}</span><b>{sum}</b></span>;
const villa = () => <Photo src="home/villa" at="50% 100%" />;
const card = () => <BlueCard className={s.blue} />;

// [what fills each card]. `under`: the link stands under the name, because the picture runs off the bottom.
// `bare`: no link words or arrow, the whole card is the link.
const LOOKS = {
  // 7A, like Qonto and Ramp: five cards, five materials
  mix: { under: true, mortgage: villa, transfers: on => <SentPanel on={on} />, consumer: () => <><Phone /><Message sum={`+${ka(BORROWED)} ₾`}>თანხა ჩაგერიცხა</Message></>, cards: card },
  // 7B, like Starling: warm life photos, the words on top of them
  photos: {
    mortgage: () => <Photo src="products-draft/mortgage" at="20% 50%" />, transfers: () => <Photo src="products-draft/remittances" at="58% 40%" />,
    consumer: () => <Photo src="products-draft/consumer" at="46% 50%" />, deposits: () => <Photo src="products-draft/growing" at="62% 40%" />, cards: () => <Photo src="products-draft/cards" at="46% 40%" />,
  },
  // 7C, like SumUp and Apple: a name and one big real thing. The card is the emigrants' own
  object: { bare: true, mortgage: villa, transfers: () => <Phone />, consumer: () => <Photo src="products-draft/consumer" at="18% 50%" />, deposits: () => <Photo src="products-draft/term" at="50% 40%" />, cards: () => <EmigrantCard className={s.blue} /> },
};

const More = () => <span className={s.more}>გაიგე მეტი <ProductIcon kind="arrow" size={18} /></span>;
function Item({ id, look }) {
  const [on, bind] = useOn(), { title, href, number, after, note } = FIVE[id], { under, bare, [id]: art } = LOOKS[look];
  return <a className={`${s.item} ${p.hot}`} data-card={id} data-on={on || undefined} href={href} {...bind} {...external}>
    {art && <span className={s.art} aria-hidden="true">{art(on)}</span>}
    <span className={s.top}><h3>{title}</h3>{under && <More />}</span>
    <span className={s.end}>{number && <span className={s.rate}><b>{number}<small>{after}</small></b><span>{note}</span></span>}{!under && !bare && <More />}</span>
  </a>;
}

export default function Bentos({ look }) {
  return <div className={`${p.variantBody} ${s.wrap}`}><div className={s.grid} data-look={look}>{Object.keys(FIVE).map(id => <Item key={id} id={id} look={look} />)}</div></div>;
}
