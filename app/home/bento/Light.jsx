'use client';

// Review only: the two light looks Tazo kept (DialKit, Bento, 16 and 17), 26 Dec 2026. The others are in ui-review/bento-removed.
// Photos in bento-draft are drafts, other people's Midjourney pictures.
import Five, { Bank, Globe, Phone, Photo, ROOM } from './parts';
import s from './light.module.css';

const D = 'bento-draft/';
// MJ Pro by ciguleva: https://mjpro.ai/image/collections/v81/Headphones_draped_over_concrete_cube_--chaos_20_--ar_34_--exp_d1ab1f85-0d9c-43df-bf61-440baabcfca4_0
const HEADPHONES = 'https://img.mjpro-img.com/v1600/collections/v81/Headphones_draped_over_concrete_cube_--chaos_20_--ar_34_--exp_d1ab1f85-0d9c-43df-bf61-440baabcfca4_0.webp';
const photo = (src, at, more = '') => () => <Photo src={src} at={at} className={`${s.shot} ${more}`} />;
const thing = Thing => () => <Thing />, card = () => <Bank face="red" />;

// 16. Tazo's order, drawn with arrows on 27 Dec 2026: mortgage, globe and the red card on top, the digital loan and და-ყა-ვი wide below.
// The loan card is the digital loan, the bank's best seller, with the banner's own photo in place of the iPhone (Tazo, 26 Dec 2026).
// Two photos for და-ყა-ვი, 1B and 1C from ui-review/bento-photos.html, with the product's logo; the page opens with 1C, his pick on 29 Dec 2026.
const DIGITAL = { title: 'ციფრული სესხი', href: '/loans/digital-loan' };
const split = (src, at, more = '') => () => <><Photo src={`${D}${src}`} at={at} className={`${s.shot} ${more}`} /><img className={s.logo} src="/assets/dayavi-logo.svg" alt="" /></>;
const quiet = dayavi => p => <Five {...p} own={{ loan: DIGITAL }} className={`${s.light} ${s.plain} ${s.over} ${s.quiet}`} order={['mortgage', 'transfer', 'card', 'loan', 'dayavi']}
  art={{ card, loan: photo('banner/digital-loan', 'var(--her) 50%'), transfer: thing(Globe), dayavi, mortgage: photo(ROOM, '45% 50%') }} />;
export const L6 = quiet(split('dayavi-1b', '40% 50%')), L6C = quiet(split('dayavi-1c', '22% 100%', s.cut));

// 17. The rhythm of Monzo's homepage: a photo, the app on the brand's coral, a photo, a thing, a photo. Coral once; the photos stay blue and
// white and the bank card is the dark one, so nothing else competes with it.
export const L7 = p => <Five {...p} className={`${s.light} ${s.plain} ${s.coral}`} order={['mortgage', 'loan', 'dayavi', 'card', 'transfer']}
  art={{ mortgage: photo(ROOM, '45% 50%'), loan: thing(Phone), dayavi: photo(HEADPHONES, '50% 42%'), card: () => <Bank face="debit" />, transfer: photo(`${D}dad`, '52% 0', s.low) }} />;
