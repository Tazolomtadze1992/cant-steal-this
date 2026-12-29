'use client';

// Review only: the promotions or a video in the hero (edge to edge, or inside the page's width), in the page's DialKit panel (25 Dec 2026), kept in the address too (?hero=video|promotions).
// Once it is picked, remove this file, and with "Promotions" also HeroVideo.jsx, hero-video.module.css and public/assets/home/hero-film*
import { useDialKit } from 'dialkit';
import { useEffect, useLayoutEffect, useState } from 'react';
import DialTips from '../../components/DialTips';
import { HERO_FIRST as FIRST } from './hero-first.mjs';

const ID = 'home-hero';
const LOOKS = [{ value: 'promotions', label: '1 Promotions' }, { value: 'video', label: '2 Video, full screen' }, { value: 'inside', label: '3 Video, inside' }];
const TIPS = {
  Hero: 'მთავარი გვერდის პირველი ეკრანი.',
  'Hero/Shows': 'Promotions: შეთავაზებების ბანერი. Video, full screen: ვიდეო უხმოდ ავსებს პირველ ეკრანს, როგორც Lunar-სა და Xapo-ს აქვთ. Video, inside: იგივე ვიდეო მომრგვალებულ ბლოკში, გვერდის სიგანეზე, როგორც Monzo-სა და Hash Bank-ს. ორივეში ბანერი სპეციალური შეთავაზებების სექციაში გადადის.',
};
// The page takes '' for the promotions
const toPage = shows => shows === 'promotions' ? '' : shows;
const asked = () => { const look = new URLSearchParams(location.search).get('hero'); return LOOKS.some(l => l.value === look) ? look : null; };

// Before the panel starts: a look in the address goes where DialKit keeps the saved one
function readLink() {
  const shows = asked();
  if (shows) try { sessionStorage.setItem(`dialkit:${ID}`, JSON.stringify({ version: 1, values: { shows }, baseValues: { shows }, presets: [], activePresetId: null })); } catch { /* storage is off: the page opens on the default */ }
}

function Panel({ onPick }) {
  useState(readLink);
  const { shows } = useDialKit('Hero', { shows: { type: 'select', options: LOOKS, default: FIRST } }, { id: ID, persist: { storage: 'sessionStorage' } });
  useLayoutEffect(() => onPick(toPage(shows)), [shows, onPick]);
  useEffect(() => {
    const url = new URL(location.href);
    if (shows === FIRST) url.searchParams.delete('hero'); else url.searchParams.set('hero', shows);
    if (url.href !== location.href) history.replaceState(null, '', url);
  }, [shows]);
  return <DialTips tips={TIPS} />;
}

// ?embed=1 hides the panels, the look in the address still counts
function Shown({ onPick }) { useLayoutEffect(() => onPick(toPage(asked() ?? FIRST)), [onPick]); return null; }

export default function HeroPanel({ onPick }) {
  const [embed] = useState(() => new URLSearchParams(location.search).get('embed') === '1');
  return embed ? <Shown onPick={onPick} /> : <Panel onPick={onPick} />;
}
