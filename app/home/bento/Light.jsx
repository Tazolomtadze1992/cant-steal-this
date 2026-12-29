'use client';

// Review only: the two light looks Tazo kept (DialKit, Bento, 16 and 17), 26 Dec 2026. The others are in ui-review/bento-removed.
// Photos in bento-draft are drafts, other people's Midjourney pictures.
import Roll from '../../emigrants/calculators/Roll';
import { convert } from '../../emigrants/rates/rates-data.mjs';
import { ka } from '../../emigrants/sections/loans-data.mjs';
import { loanTerms } from '../loan-terms.mjs';
import Five, { Bank, Globe, KEYS, Phone, Photo, ROOM } from './parts';
import s from './light.module.css';

const D = 'bento-draft/';
// MJ Pro by ciguleva: https://mjpro.ai/image/collections/v81/Headphones_draped_over_concrete_cube_--chaos_20_--ar_34_--exp_d1ab1f85-0d9c-43df-bf61-440baabcfca4_0
const HEADPHONES = 'https://img.mjpro-img.com/v1600/collections/v81/Headphones_draped_over_concrete_cube_--chaos_20_--ar_34_--exp_d1ab1f85-0d9c-43df-bf61-440baabcfca4_0.webp';
const photo = (src, at, more = '') => () => <Photo src={src} at={at} className={`${s.shot} ${more}`} />;
const thing = Thing => () => <Thing />, card = () => <Bank face="red" />;

// 16. Tazo's order, drawn with arrows on 27 Dec 2026: mortgage, globe and the red card on top, the digital loan and და-ყა-ვი wide below.
// The loan card is the digital loan, the bank's best seller. Its photo is a switch of its own (LOANS in looks.mjs), other people's Midjourney pictures:
// H https://www.midjourney.com/jobs/4fd49b87-344e-492d-acf3-afec9b66f63a, G https://www.midjourney.com/jobs/11a51b05-6266-4283-aac3-b2d07745ee0d
// Two photos for და-ყა-ვი, 1B and 1C from ui-review/bento-photos.html, with the product's logo; 1C is his pick on 29 Dec 2026. The page opens with L64 below.
const DIGITAL = { title: 'ციფრული სესხი', href: '/loans/digital-loan' };
const split = (src, at, more = '') => () => <><Photo src={`${D}${src}`} at={at} className={`${s.shot} ${more}`} /><img className={s.logo} src="/assets/dayavi-logo.svg" alt="" /></>;
const DIGITAL_PHOTOS = {
  h: photo(`${D}loan-h-smile`, 'var(--red) 100%', s.cut),
  coral: photo(`${D}loan-h-coral`, 'var(--red) 100%', s.cut),
  red: photo(`${D}loan-h`, 'var(--red) 100%', s.cut),
  g: photo(`${D}loan-g`, 'var(--houses) 50%', s.night),
  girl: photo('banner/digital-loan', 'var(--her) 50%'),
};
const quiet = (dayavi, { order = ['mortgage', 'transfer', 'card', 'loan', 'dayavi'], mortgage = photo(ROOM, '45% 50%'), transfer = thing(Globe), more = '', ...rest } = {}) => p => <Five {...p} {...rest} own={{ loan: DIGITAL, ...rest.own }} className={`${s.light} ${s.plain} ${s.over} ${s.quiet} ${more}`} order={order}
  art={{ card, loan: DIGITAL_PHOTOS[p.loan], transfer, dayavi, mortgage }} />;
const HAT = split('dayavi-1c', '22% 100%', s.cut);
export const L6 = quiet(split('dayavi-1b', '40% 50%')), L6C = quiet(HAT);

// 16, three other orders, Tazo's arrow on 29 Dec 2026: a person top left and a person bottom right (ui-review/bento-balance). The red bank card
// stays top right in all three, under the red sweater it would be two reds on one side.
const RATE = <>{String(loanTerms.mortgage.rate).replace('.', ',')}%<small>-დან</small></>;
export const L61 = quiet(HAT, { more: s.lead, order: ['loan', 'transfer', 'card', 'mortgage', 'dayavi'] });
export const L62 = quiet(HAT, { more: `${s.lead} ${s.rate}`, order: ['loan', 'mortgage', 'card', 'transfer', 'dayavi'], mortgage: () => null, sums: ['mortgage'], own: { mortgage: { sum: RATE } } });
export const L63 = quiet(HAT, { more: s.lead, order: ['loan', 'transfer', 'card', 'mortgage', 'dayavi'], mortgage: photo(KEYS, 'var(--keys) 40%', s.keys) });

// Option 1 with another transfers card, 29 Dec 2026: the pale globe looked like a hole between the two reds (ui-review/bento-balance/transfers.png).
//   L64 a sum from abroad and what it is in lari, as on /emigrants (SentPanel). Euros; with the mouse on the card, dollars
//   L65 the living room between the reds, the globe in the wide card
//   L66 the globe smaller, a ball on the cards' own gray
const SENT = 1000, FROM = [['gr', '€', 'EUR'], ['us', '$', 'USD']];
const Flag = ({ id }) => <img src={`/assets/globe/flags/${id}.svg`} alt="" width="32" height="32" />;
function Money({ on }) {
  const [id, symbol, code] = FROM[on ? 1 : 0];
  return <span className={s.money}>
    <span><Flag id={id} /><b>{ka(SENT)} {symbol}</b></span>
    <span><Flag id="ge" /><b><Roll value={ka(Math.round(convert(SENT, code, 'GEL')))} symbol="₾" /></b></span>
  </span>;
}
const SWAP = ['loan', 'transfer', 'card', 'mortgage', 'dayavi'];
export const L64 = quiet(HAT, { more: `${s.lead} ${s.even}`, order: SWAP, transfer: on => <Money on={on} /> });
export const L65 = quiet(HAT, { more: s.lead, order: ['loan', 'mortgage', 'card', 'transfer', 'dayavi'] });
export const L66 = quiet(HAT, { more: `${s.lead} ${s.even} ${s.ball}`, order: SWAP });

// 17. The rhythm of Monzo's homepage: a photo, the app on the brand's coral, a photo, a thing, a photo. Coral once; the photos stay blue and
// white and the bank card is the dark one, so nothing else competes with it.
export const L7 = p => <Five {...p} className={`${s.light} ${s.plain} ${s.coral}`} order={['mortgage', 'loan', 'dayavi', 'card', 'transfer']}
  art={{ mortgage: photo(ROOM, '45% 50%'), loan: thing(Phone), dayavi: photo(HEADPHONES, '50% 42%'), card: () => <Bank face="debit" />, transfer: photo(`${D}dad`, '52% 0', s.low) }} />;
