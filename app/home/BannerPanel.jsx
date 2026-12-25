'use client';

// Review only: how the banner turns, in the page's DialKit panel (24 Dec 2026), kept in the address too (?turn=bog). Once it is picked,
// remove this file, BannerDial.jsx and the looks that were not picked in Banner.jsx and banner.module.css.
import { useDialKit } from 'dialkit';
import { useEffect, useLayoutEffect, useState } from 'react';
import DialTips from '../../components/DialTips';
import { BANNER_FIRST as FIRST, TURNS } from './banner-first.mjs';

const ID = 'home-banner';
const TIPS = {
  Banner: 'მთავარი გვერდის ბანერი, ხუთი შეთავაზებით. ყოველ 7 წამში თავისით იცვლება და მაუსის ქვეშ ჩერდება.',
  'Banner/Look': 'როგორ იცვლება შეთავაზებები. As before: ორი ისარი ფოტოს ქვეშ. Like BOG: წერტილები ღილაკის ქვეშ, როგორც საქართველოს ბანკს აქვს. Photo pile: ფოტოები ერთმანეთის უკან დგას და რიგრიგობით გამოდის წინ. ზოლი აჩვენებს, რამდენი დარჩა შეცვლამდე.',
};
const known = look => TURNS.some(t => t.value === look);
const asked = () => { const look = new URLSearchParams(location.search).get('turn'); return known(look) ? look : null; };

// Before the panel starts: the look in the address goes where DialKit keeps the saved one. A saved look that was removed gives way to
// the default, and a saved photo is dropped: the car loan's photo is picked (25 Dec 2026).
function readLink() {
  try {
    const at = `dialkit:${ID}`, saved = JSON.parse(sessionStorage.getItem(at)) ?? {}, before = saved.values;
    const values = { look: asked() ?? (known(before?.look) ? before.look : FIRST.look) };
    if (before?.look !== values.look || 'photo' in before) sessionStorage.setItem(at, JSON.stringify({ version: 1, values, baseValues: values, presets: [], activePresetId: null }));
  } catch { /* storage is off or broken: the page opens on the default */ }
}

function Panel({ onPick }) {
  useState(readLink);
  const { look } = useDialKit('Banner', { look: { type: 'select', options: TURNS, default: FIRST.look } }, { id: ID, persist: { storage: 'sessionStorage' } });
  useLayoutEffect(() => onPick({ look }), [look, onPick]);
  useEffect(() => {
    const url = new URL(location.href);
    url.searchParams.delete('banner'); // links from when the photo was switched here
    if (look === FIRST.look) url.searchParams.delete('turn'); else url.searchParams.set('turn', look);
    if (url.href !== location.href) history.replaceState(null, '', url);
  }, [look]);
  return <DialTips tips={TIPS} />;
}

// ?embed=1 hides the panels, the look in the address still counts
function Shown({ onPick }) { useLayoutEffect(() => onPick({ look: asked() ?? FIRST.look }), [onPick]); return null; }

export default function BannerPanel({ onPick }) {
  const [embed] = useState(() => new URLSearchParams(location.search).get('embed') === '1');
  return embed ? <Shown onPick={onPick} /> : <Panel onPick={onPick} />;
}
