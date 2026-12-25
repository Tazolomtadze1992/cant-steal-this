'use client';

// Review only: the two ways to show "პროდუქტები და სერვისები", in the page's DialKit panel (25 Dec 2026), kept in the address too
// (?products=list). Once it is picked, remove this file and the look that was not picked.
import { useDialKit } from 'dialkit';
import { useEffect, useLayoutEffect, useState } from 'react';
import DialTips from '../../components/DialTips';

const FIRST = 'rows', ID = 'home-products';
const LOOKS = [{ value: 'rows', label: '1 Rows that open' }, { value: 'list', label: '2 Still list' }];
const TIPS = {
  Products: 'სექცია „პროდუქტები და სერვისები“ მთავარ გვერდზე.',
  'Products/Look': 'როგორ იხსნება ჯგუფები. Rows that open: რიგები, ერთი იხსნება და მეორე იკეცება. Still list: სათაურები ადგილზე დგას, იცვლება მხოლოდ ფოტო და პროდუქტები.',
};
const asked = () => { const look = new URLSearchParams(location.search).get('products'); return LOOKS.some(l => l.value === look) ? look : null; };

// Before the panel starts: a look in the address goes where DialKit keeps the saved one
function readLink() {
  const look = asked();
  if (look) try { sessionStorage.setItem(`dialkit:${ID}`, JSON.stringify({ version: 1, values: { look }, baseValues: { look }, presets: [], activePresetId: null })); } catch { /* storage is off: the page opens on the default */ }
}

function Panel({ onPick }) {
  useState(readLink);
  const { look } = useDialKit('Products', { look: { type: 'select', options: LOOKS, default: FIRST } }, { id: ID, persist: { storage: 'sessionStorage' } });
  useLayoutEffect(() => onPick(look), [look, onPick]);
  useEffect(() => {
    const url = new URL(location.href);
    if (look === FIRST) url.searchParams.delete('products'); else url.searchParams.set('products', look);
    if (url.href !== location.href) history.replaceState(null, '', url);
  }, [look]);
  return <DialTips tips={TIPS} />;
}

// ?embed=1 hides the panels, the look in the address still counts
function Shown({ onPick }) { useLayoutEffect(() => onPick(asked() ?? FIRST), [onPick]); return null; }

export default function ProductsPanel({ onPick }) {
  const [embed] = useState(() => new URLSearchParams(location.search).get('embed') === '1');
  return embed ? <Shown onPick={onPick} /> : <Panel onPick={onPick} />;
}
