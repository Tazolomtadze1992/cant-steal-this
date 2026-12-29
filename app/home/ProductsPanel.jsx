'use client';

// Review only: the section "პროდუქტები და სერვისები" as rows, with one or with several open (25 Dec 2026), or as eight cards, white on a gray band or
// gray on white (26 Dec 2026). In the page's DialKit panel, kept in the address too (?rows=several|one|white). Once it is picked, remove this file, and
// with the rows also ProductCards.jsx, with "One open" also `many` in ../emigrants/range/Open.jsx.
import { useDialKit } from 'dialkit';
import { useEffect, useLayoutEffect, useState } from 'react';
import DialTips from '../../components/DialTips';
import { PRODUCTS_FIRST } from './products-first.mjs';

const FIRST = PRODUCTS_FIRST, ID = 'home-products-3';
const LOOKS = [{ value: 'several', label: '1 Several open' }, { value: 'one', label: '2 One open' }, { value: 'white', label: '3 White cards on gray' }, { value: 'gray', label: '4 Gray cards' }];
// The cards' icons (26 Dec 2026), after Monzo's two kinds. Only the two card looks have them. In the address: ?icons=line
const ICONS_FIRST = 'tiles';
const ICONS = [{ value: 'line', label: '1 Thin lines' }, { value: 'tiles', label: '2 Coral tiles' }];
const TIPS = {
  Products: 'სექცია „პროდუქტები და სერვისები“ მთავარ გვერდზე: რიგებად თუ ბარათებად.',
  'Products/Look': 'Several open: ძველი ვერსია, რამდენიმე რიგი შეიძლება ერთად იყოს გახსნილი. One open: ერთი იხსნება, მეორე იკეცება, გვერდი ადგილზე რჩება. White cards on gray: რვა თეთრი ბარათი ნაცრისფერ ფონზე. Gray cards: რვა ღია ნაცრისფერი ბარათი თეთრ ფონზე.',
  'Products/Icons': 'აიქონები ბარათებზე (მხოლოდ 3 და 4 ვერსიაში): თხელი ხაზები თუ თეთრი აიქონი Credo-ს ქორალისფერ კვადრატში.',
};
const askedIcons = () => { const icons = new URLSearchParams(location.search).get('icons'); return ICONS.some(i => i.value === icons) ? icons : null; };
const asked = () => { const look = new URLSearchParams(location.search).get('rows'); return LOOKS.some(l => l.value === look) ? look : null; };

// Before the panel starts: a look in the address goes where DialKit keeps the saved one
function readLink() {
  const look = asked() ?? (askedIcons() && FIRST), icons = askedIcons() ?? ICONS_FIRST;
  if (look) try { sessionStorage.setItem(`dialkit:${ID}`, JSON.stringify({ version: 1, values: { look, icons }, baseValues: { look, icons }, presets: [], activePresetId: null })); } catch { /* storage is off: the page opens on the default */ }
}

function Panel({ onPick, onIcons }) {
  useState(readLink);
  const { look, icons } = useDialKit('Products', { look: { type: 'select', options: LOOKS, default: FIRST }, icons: { type: 'select', options: ICONS, default: ICONS_FIRST } }, { id: ID, persist: { storage: 'sessionStorage' } });
  useLayoutEffect(() => onPick(look), [look, onPick]);
  useLayoutEffect(() => onIcons(icons), [icons, onIcons]);
  useEffect(() => {
    const url = new URL(location.href);
    url.searchParams.delete('products'); // links from the still list
    if (look === FIRST) url.searchParams.delete('rows'); else url.searchParams.set('rows', look);
    if (icons === ICONS_FIRST) url.searchParams.delete('icons'); else url.searchParams.set('icons', icons);
    if (url.href !== location.href) history.replaceState(null, '', url);
  }, [look, icons]);
  return <DialTips tips={TIPS} />;
}

// ?embed=1 hides the panels, the look in the address still counts
function Shown({ onPick, onIcons }) { useLayoutEffect(() => { onPick(asked() ?? FIRST); onIcons(askedIcons() ?? ICONS_FIRST); }, [onPick, onIcons]); return null; }

export default function ProductsPanel({ onPick, onIcons }) {
  const [embed] = useState(() => new URLSearchParams(location.search).get('embed') === '1');
  return embed ? <Shown onPick={onPick} onIcons={onIcons} /> : <Panel onPick={onPick} onIcons={onIcons} />;
}
