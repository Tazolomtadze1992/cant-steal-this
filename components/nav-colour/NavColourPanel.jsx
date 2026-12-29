'use client';

// Review only: Credo's coral on the menu's bar, asked for by Tazo's boss, and on the main buttons (26 Dec 2026), and the
// second buttons and links without blue (29 Dec 2026). On every page, with the footer (SiteFooter.jsx).
// Each pick is on <html> (data-bar, data-main-button, data-second), nav-colour.css answers to it; it goes along from page to page and into the address
// (?bar=warm, ?button=gradient, ?second=blue), like the footer's look. Once picked: move the winner's rules into nav-variants.css and Button.module.css, and remove this folder.
import { useDialKit } from 'dialkit';
import { useEffect, useLayoutEffect, useState } from 'react';
import DialTips from '../DialTips';

// `first` is the default, also written on <html> in app/layout.jsx, so the colours are right from the first paint. A new default or list needs a new `id`: a tab that saved the old one would go on opening it.
const BAR = {
  // credobank.ge's coral for the bar and the button since 26 Dec 2026, the others stay for Tazo's boss to see
  title: 'Menu colour', id: 'site-nav-colour-4', param: 'bar', attribute: 'bar', first: 'site',
  looks: [{ value: 'blue', label: 'Blue' }, { value: 'site', label: '1 credobank.ge' }, { value: 'vivid', label: '2 Vivid' },
    { value: 'warm', label: '3 Warm' }, { value: 'glow', label: '4 Glow' }, { value: 'bright', label: '5 Coral 500' }, { value: 'gradient', label: '6 Gradient' }],
  tips: {
    'Menu colour': 'მენიუს ზოლის ფერი, ყველა გვერდზე ერთი და იგივე.',
    'Menu colour/Look': 'credobank.ge: ახლანდელი ფერი, ბანკის საიტიდან. Blue: როგორც აქამდე იყო. Warm: უფრო ღია, ნარინჯისფერისკენ. Vivid: იგივე ფერი, უფრო ცოცხალი. Glow: ორი ფერის გადასვლა. Coral 500: მუქი სიტყვებით. Gradient: მთავარი ღილაკის ძველი გადასვლა.',
  },
};
const BUTTON = {
  title: 'Main button', id: 'site-main-button-2', param: 'button', attribute: 'mainButton', first: 'site',
  looks: [{ value: 'gradient', label: 'Gradient' }, { value: 'site', label: '1 credobank.ge' }, { value: 'warm', label: '2 Warm' }],
  tips: {
    'Main button': 'მთავარი ღილაკის ფერი, ყველა გვერდზე ერთი და იგივე.',
    'Main button/Look': 'credobank.ge: ახლანდელი ფერი, იგივე რაც მენიუს ზოლზე. Gradient: როგორც აქამდე იყო. Warm: უფრო ღია, ნარინჯისფერისკენ.',
  },
};
// B is the default for now (Tazo, 29 Dec 2026). Blue is what the tokens say, so it has no rules of its own
const SECOND = {
  title: 'Second buttons', id: 'site-second-buttons-3', param: 'second', attribute: 'second', first: 'coral',
  looks: [{ value: 'blue', label: 'Blue' }, { value: 'gray', label: 'A Gray, dark links' }, { value: 'coral', label: 'B Gray, coral words' }, { value: 'light', label: 'C Light coral, coral words' }],
  tips: {
    'Second buttons': 'მეორე ღილაკები, ბმულები და ინტერნეტბანკის ღილაკი, ყველა გვერდზე ერთი და იგივე.',
    'Second buttons/Look': 'Blue: როგორც აქამდე იყო. A: ნაცრისფერი ღილაკები მუქი სიტყვებით, მუქი ბმულები; ბმულს ისრის გარეშე ხაზი აქვს ქვემოთ. B: ახლანდელი, ნაცრისფერი ღილაკები და ბმულები Credo-ს მარჯნისფერი სიტყვებით. C: იგივე, ოღონდ ღილაკები ღია მარჯნისფერია.',
  },
};

const asked = ({ param, looks }) => { const look = new URLSearchParams(location.search).get(param); return looks.some(l => l.value === look) ? look : null; };

function useOnPage({ attribute }, look) {
  useLayoutEffect(() => {
    document.documentElement.dataset[attribute] = look; // stays between two pages, so the next one does not start on the default
  }, [attribute, look]);
}

// Before the panel starts: a look in the address goes where DialKit keeps the saved one
function readLink(pick) {
  const look = asked(pick);
  if (look) try {
    const at = `dialkit:${pick.id}`, saved = JSON.parse(sessionStorage.getItem(at)) ?? {};
    if (saved.values?.look !== look) sessionStorage.setItem(at, JSON.stringify({ version: 1, values: { look }, baseValues: { look }, presets: saved.presets ?? [], activePresetId: null }));
  } catch { /* storage is off or broken: the page opens on the default */ }
}

function Panel({ pick }) {
  useState(() => readLink(pick));
  const { look } = useDialKit(pick.title, { look: { type: 'select', options: pick.looks, default: pick.first } }, { id: pick.id, persist: { storage: 'sessionStorage' } });
  useOnPage(pick, look);
  useEffect(() => {
    const url = new URL(location.href);
    if (look === pick.first) url.searchParams.delete(pick.param); else url.searchParams.set(pick.param, look);
    if (url.href !== location.href) history.replaceState(null, '', url);
  }, [pick, look]);
  return <DialTips tips={pick.tips} />;
}

// ?embed=1 hides the panels, the looks in the address still count
function Shown({ pick }) { useOnPage(pick, asked(pick) ?? pick.first); return null; }

export default function NavColourPanel() {
  const [embed] = useState(() => new URLSearchParams(location.search).get('embed') === '1');
  const Look = embed ? Shown : Panel;
  return <><Look pick={BAR} /><Look pick={BUTTON} /><Look pick={SECOND} /></>;
}
