'use client';

// Special offers (spec #3) in the homepage's banner design, one at a time (Tazo, 25 Dec 2026; the four cards before it are in git at ec4a349).
// Each offer leaves when it ends, and its days left stand under the title. Ria's (b10) was too complicated, so the VISA cashback has its place
// (Tazo, 25 Dec 2026). The cashback is not tagged for emigrants in the data: the bank has to confirm it, and until then its link has no filter.
// "ყველა შეთავაზება" opens /promotions with the emigrants filter already on.
import MoreLink from '../../../components/MoreLink';
import Banner from '../../home/Banner';
import { COVER } from '../../promotions/bank-offer-card';
import { ALL_OFFERS } from '../emigrants-data.mjs';

// `title`: this page already says who the offers are for, so the mortgage's leaves it out. The photos are the cards' on /promotions.
const OWN = {
  b7: { title: 'შეღავათიანი იპოთეკური სესხი' },
  b2: { href: '/promotions#offer-b2' },
};
const SLIDES = ['b7', 'b8', 'b9', 'b2'].map(id => ({ id, offer: id, href: `${ALL_OFFERS}#offer-${id}`, photo: { src: COVER[id], alt: '' }, ...OWN[id] }));

export default function Offers() {
  return <Banner inside slides={SLIDES} label="სპეციალური შეთავაზებები" link={<MoreLink plain href={ALL_OFFERS}>ყველა შეთავაზება</MoreLink>} />;
}
