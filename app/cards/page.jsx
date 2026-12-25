import ProductList from '../products/product-list';
import { FOLLOW, fromAddress } from '../products/product-designs.mjs';
import { PHOTOS, TABS, cards } from './cards-data.mjs';

export const metadata = {
  title: 'ბარათები · კრედო ბანკი',
  description: 'კრედო ბანკის ყველა ბარათი: სადებეტო, საკრედიტო, პრემიუმ და ბიზნეს ბარათები.',
};

// Opens with Card follows (Tazo, 25 Dec 2026); the grid is in DialKit and at ?design=now
const page = { id: 'cards', title: 'ბარათები', tabsLabel: 'ბარათის ტიპი', panel: 'Cards page', tabs: TABS, items: cards, photos: PHOTOS, design: FOLLOW };

export default async function Page({ searchParams }) {
  return <ProductList page={page} initial={fromAddress(await searchParams)} />;
}
