'use client';

// Review only: the homepage's product bento in other looks, in the page's DialKit panel and in the address (?bento=l6). Asked for on 26 Dec 2026:
// the old one is "too subtle" beside the photos, the film and the emigrants cards. Once picked, keep that look and remove the rest with this file.
import { useDialKit } from 'dialkit';
import { useEffect, useLayoutEffect, useState } from 'react';
import DialTips from '../../../components/DialTips';
import { FIRST, LOOKS } from './looks.mjs';

const ID = 'home-bento';
const TIPS = {
  Bento: 'ხუთი პროდუქტის ბარათი მთავარ გვერდზე, ბანერის ქვემოთ.',
  'Bento/Look': '16: ნათელი ვერსია, და-ყა-ვის ორი ფოტოთი, გვერდი 1C-ით იხსნება. 17: ერთი მარჯნისფერი ბარათი. 18: წითელი ბარათი და მარჯნისფერი და-ყა-ვი მოპირდაპირე კუთხეებში, შუაში ღია ფერები. Before: ძველი ბარათები.',
};
const asked = () => { const look = new URLSearchParams(location.search).get('bento'); return LOOKS.some(l => l.value === look) ? look : null; };

// Before the panel starts: a look in the address goes where DialKit keeps the saved one
function readLink() {
  const look = asked();
  if (look) try { sessionStorage.setItem(`dialkit:${ID}`, JSON.stringify({ version: 1, values: { look }, baseValues: { look }, presets: [], activePresetId: null })); } catch { /* storage is off: the page opens on the default */ }
}

function Panel({ onPick }) {
  useState(readLink);
  const { look } = useDialKit('Bento', { look: { type: 'select', options: LOOKS, default: FIRST } }, { id: ID, persist: { storage: 'sessionStorage' } });
  useLayoutEffect(() => onPick(look), [look, onPick]);
  useEffect(() => {
    const url = new URL(location.href);
    if (look === FIRST) url.searchParams.delete('bento'); else url.searchParams.set('bento', look);
    if (url.href !== location.href) history.replaceState(null, '', url);
  }, [look]);
  return <DialTips tips={TIPS} />;
}

// ?embed=1 hides the panels, the look in the address still counts
function Shown({ onPick }) { useLayoutEffect(() => onPick(asked() ?? FIRST), [onPick]); return null; }

export default function BentoPanel({ onPick }) {
  const [embed] = useState(() => new URLSearchParams(location.search).get('embed') === '1');
  return embed ? <Shown onPick={onPick} /> : <Panel onPick={onPick} />;
}
