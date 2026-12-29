// The banking offers' photos, names and icons, for /promotions and the audience pages.
import D from './promo-bank.json';
import J from '../../components/nav-variants/menu-j.json';
import { U } from './promo-card';

export const L = Object.fromEntries(D.lines.map(([k, v]) => [k, v]));
export const P = Object.fromEntries(D.products.map(([k, , v]) => [k, v]));

// Stand-in photos (Unsplash, and the site's own car and health shots) until marketing sends the campaign images.
// Those in offers-draft are Tazo's picks, 25 Dec 2026, Credo's orange-red or blue in each. DRAFTS: small previews of other people's Midjourney
// pictures (the job stands beside each). Make our own before this page goes live, under the same names.
export const COVER = {
  b0: '/assets/offers-draft/visa.webp',  // b94efaba-f57a-4798-a207-08a8d1d807d7, card at a terminal
  b1: '/assets/offers-draft/cartlis.webp',  // 1ae12b02-e3cb-4e91-b45e-d6c43d1ac5c9, vegetables: კარტლისი sells farm and garden goods
  b2: '/assets/offers-draft/visa-digital.webp',  // 966d3d96-b705-4b0a-aef9-a1e839607031, paying by phone at an orange counter
  b3: U('1556740758-90de374c12ad'),  // shop
  b4: U('1601597111158-2fceff292cdc'),  // card terminal
  b5: U('1549317661-bd32c8ce0db2'),  // car on a street
  b6: '/assets/offers-draft/new-car.webp',  // f5cd56db-8d9d-4337-bb99-b9bb03937ccc, orange SUV, ours needs a plain number plate
  b7: U('1786100988974-acb9b7770413'),  // new white and coral flats, a real Unsplash photo, Tazo's pick
  b8: '/assets/offers-draft/deposit.webp',  // f64ffa5d-f0b6-435f-a0d2-dc9fd3bdd95b, orange tree in a blue pot
  b9: '/assets/offers-draft/swift.webp',  // 3efc923a-0627-440c-9034-15dc58297178, man in an orange jacket with a phone
  b10: U('1580048915913-4f8f5cb481c4'), // euro notes
  b11: '/assets/insurance/health.webp',
  b12: '/assets/news/mobile.webp',
  b13: '/assets/offers-draft/dayavi.webp',  // 12ec34f4-9270-4505-8d44-b438de598259, red jacket and sneakers, ours without the brands' logos
};

// Product-line icon for the card's chip (one ink, one surface; campaign images can take this slot later).
export const LINE_ICON = { l0: 'coins', l1: 'percent', l2: 'card', l3: 'piggy', l4: 'globe', l5: 'shield', l6: 'swap', l7: 'wallet', l8: 'phone' };

export function Icon({ name, size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: J.icons[name] }} />;
}
