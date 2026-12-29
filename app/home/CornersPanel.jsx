'use client';

// Review only: the homepage's corners, ours or Monzo's (measured on monzo.com, 26 Dec 2026), in the page's DialKit panel and in the address (?corners=monzo).
// The pick is on <html data-corners>; corners.css changes the two shared sizes, --radius-block and --radius-tile, and nothing else.
// Once picked: put the sizes into app/globals.css, or drop them, and remove this file and corners.css.
import { useDialKit } from 'dialkit';
import { useEffect, useLayoutEffect, useState } from 'react';
import DialTips from '../../components/DialTips';
import './corners.css';

const FIRST = 'ours', ID = 'home-corners';
const LOOKS = [{ value: 'ours', label: '1 Ours, 24 and 20' }, { value: 'monzo', label: '2 Monzo, 64 and 32' }];
const TIPS = {
  Corners: 'მთავარი გვერდის მომრგვალებული კუთხეები.',
  'Corners/Look': 'Ours: დიდი ბლოკი 24, ბარათი და ფოტო 20, ტელეფონზე 20 და 16. Monzo: დიდი ბლოკი 64, ბარათი, ფოტო და ფანჯარა 32, ტელეფონზე 32 და 24. ღილაკები და ველები ორივეში ერთნაირია.',
};
const asked = () => { const look = new URLSearchParams(location.search).get('corners'); return LOOKS.some(l => l.value === look) ? look : null; };

function useOnPage(look) {
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (look === FIRST) delete html.dataset.corners; else html.dataset.corners = look;
    window.dispatchEvent(new Event('resize')); // the news photos are drawn on a canvas, which reads the size again
    return () => { delete html.dataset.corners; };
  }, [look]);
}

// Before the panel starts: a look in the address goes where DialKit keeps the saved one
function readLink() {
  const look = asked();
  if (look) try { sessionStorage.setItem(`dialkit:${ID}`, JSON.stringify({ version: 1, values: { look }, baseValues: { look }, presets: [], activePresetId: null })); } catch { /* storage is off: the page opens on the default */ }
}

function Panel() {
  useState(readLink);
  const { look } = useDialKit('Corners', { look: { type: 'select', options: LOOKS, default: FIRST } }, { id: ID, persist: { storage: 'sessionStorage' } });
  useOnPage(look);
  useEffect(() => {
    const url = new URL(location.href);
    if (look === FIRST) url.searchParams.delete('corners'); else url.searchParams.set('corners', look);
    if (url.href !== location.href) history.replaceState(null, '', url);
  }, [look]);
  return <DialTips tips={TIPS} />;
}

// ?embed=1 hides the panels, the look in the address still counts
function Shown() { useOnPage(asked() ?? FIRST); return null; }

export default function CornersPanel() {
  const [embed] = useState(() => new URLSearchParams(location.search).get('embed') === '1');
  return embed ? <Shown /> : <Panel />;
}
