'use client';

// Review only: what the calculator stands on, the same three as Section 6 on /emigrants (26 Dec 2026), in the page's DialKit panel, kept in the address too
// (?calculator=card|flat). The styles are shared: ../../emigrants/calculators/calculator-section.module.css. Once it is picked, remove this file.
import { useDialKit } from 'dialkit';
import { useEffect, useLayoutEffect, useState } from 'react';
import DialTips from '../../../components/DialTips';

const FIRST = 'white', ID = 'home-calculator-ground';
const LOOKS = [{ value: 'white', label: '1 White, as now' }, { value: 'card', label: '2 Gray block, white card' }, { value: 'flat', label: '3 Gray block, no card' }];
const TIPS = {
  Calculator: 'კალკულატორის სექცია.',
  'Calculator/Ground': 'რაზე დგას კალკულატორი, იგივე ვარიანტები, რაც ემიგრანტების გვერდზე. 1: თეთრ გვერდზე. 2: ღია ნაცრისფერ ბლოკში, თეთრი ბარათით. 3: პირდაპირ ღია ნაცრისფერ ბლოკზე.',
};
const asked = () => { const ground = new URLSearchParams(location.search).get('calculator'); return LOOKS.some(l => l.value === ground) ? ground : null; };

// Before the panel starts: a look in the address goes where DialKit keeps the saved one
function readLink() {
  const ground = asked();
  if (ground) try { sessionStorage.setItem(`dialkit:${ID}`, JSON.stringify({ version: 1, values: { ground }, baseValues: { ground }, presets: [], activePresetId: null })); } catch { /* storage is off: the page opens on the default */ }
}

function Panel({ onPick }) {
  useState(readLink);
  const { ground } = useDialKit('Calculator', { ground: { type: 'select', options: LOOKS, default: FIRST } }, { id: ID, persist: { storage: 'sessionStorage' } });
  useLayoutEffect(() => onPick(ground), [ground, onPick]);
  useEffect(() => {
    const url = new URL(location.href);
    if (ground === FIRST) url.searchParams.delete('calculator'); else url.searchParams.set('calculator', ground);
    if (url.href !== location.href) history.replaceState(null, '', url);
  }, [ground]);
  return <DialTips tips={TIPS} />;
}

// ?embed=1 hides the panels, the look in the address still counts
function Shown({ onPick }) { useLayoutEffect(() => onPick(asked() ?? FIRST), [onPick]); return null; }

export default function GroundPanel({ onPick }) {
  const [embed] = useState(() => new URLSearchParams(location.search).get('embed') === '1');
  return embed ? <Shown onPick={onPick} /> : <Panel onPick={onPick} />;
}
