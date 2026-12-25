'use client';

// Four running offers in the cards of /promotions, as on /emigrants. Here they are for everyone: the bank's own in the order below, then
// და-ყა-ვი offers of shops, so a finished one is replaced by the next. The auto loan with a lower fee (b5) is left out at Tazo's word (25 Dec 2026).
import D from '../promotions/promo-bank.json';
import S from '../promotions/promo-dayavi.json';
import { COVER as BANK } from '../promotions/bank-offer-card';
import { timing, useNow } from '../promotions/promo-card';
import { BankCards } from '../promotions/promo-cards';
import { COVER as SHOPS } from '../promotions/promo-dayavi';

const ORDER = ['b13', 'b1', 'b6', 'b0', 'o3', 'o13', 'o12'];
const ALL = [...D.offers, ...S.offers], OFFERS = ORDER.map(id => ALL.find(o => o.id === id));

export default function Offers() {
  const now = useNow();
  const offers = OFFERS.filter(o => o.status !== 'done' && timing(o, now).state !== 'done').slice(0, 4);
  return <BankCards even offers={offers} title={o => o.title.replaceAll('%-', '%\u2011')} photo={o => BANK[o.id] ?? SHOPS[o.id]}
    href={o => o.partner ? `/promotions?tab=dayavi&offer=${o.id}` : `/promotions#offer-${o.id}`} />;
}
