'use client';

// Special offers (spec #3) in the homepage's banner design, one at a time (Tazo, 25 Dec 2026; the four cards before it are in git at ec4a349).
// Each offer leaves when it ends; its days left are on /promotions, not here (Tazo crossed them out, 29 Dec 2026). Ria's (b10) was too complicated, so the VISA cashback has its place
// (Tazo, 25 Dec 2026). The cashback is not tagged for emigrants in the data: the bank has to confirm it, and until then its link has no filter.
// The section has its title again, as on the homepage (Tazo, 29 Dec 2026): without it the slides' small titles hung in the gray alone.
// "ყველა შეთავაზება" opens /promotions with the emigrants filter already on.
import MoreLink from '../../../components/MoreLink';
import SectionHeading from '../../../components/SectionHeading';
import Banner from '../../home/Banner';
import { COVER } from '../../promotions/bank-offer-card';
import { ALL_OFFERS } from '../emigrants-data.mjs';

// `title`: this page already says who the offers are for, so the mortgage's leaves it out. The photos are the cards' on /promotions.
// `text`: only what the offer's name and the product pages say (../emigrants-data.mjs, loans-data.mjs), no terms of the offer itself: the bank sends those.
const OWN = {
  b7: { title: 'შეღავათიანი იპოთეკური სესხი', text: 'შეიძინე ან გაარემონტე ბინა საქართველოში, საზღვარგარეთიდან.' },
  b8: { text: 'შეავსე, როცა გინდა, და მიიღე სარგებელი ვადის ბოლოს.' },
  b9: { text: 'გააგზავნე ფული საზღვარგარეთ საკომისიოს გარეშე.' },
  b2: { text: 'გადაიხადე ციფრული ბარათით და დაიბრუნე თანხის ნაწილი.', href: '/promotions#offer-b2' },
};
const SLIDES = ['b7', 'b8', 'b9', 'b2'].map(id => ({ id, offer: id, href: `${ALL_OFFERS}#offer-${id}`, photo: { src: COVER[id], alt: '' }, ...OWN[id] }));

export default function Offers() {
  return <>
    <SectionHeading id="offers-heading" title="სპეციალური შეთავაზებები"><MoreLink href={ALL_OFFERS}>ყველა შეთავაზება</MoreLink></SectionHeading>
    <Banner inside slides={SLIDES} label="სპეციალური შეთავაზებები" />
  </>;
}
