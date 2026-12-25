'use client';

// Review only: the page's two type styles as DialKit sliders (24 Dec 2026). They write to the --title-… and --text-… values of
// <main> (research.module.css). Once picked, put the numbers there and remove this file, TypeDial.jsx and type-first.mjs.
import 'dialkit/styles.css';
import { DialRoot, useDialKitController } from 'dialkit';
import { useLayoutEffect } from 'react';
import DialTips from '../../components/DialTips';
import { TYPE } from './type-first.mjs';

const { title, text, names } = TYPE;
const CONFIG = {
  title: { size: [title.size, 32, 72, 1], weight: [title.weight, 300, 700, 10], lineHeight: [title.lineHeight, 1, 1.5, .01], tracking: [title.tracking, -.06, .02, .005] },
  text: { size: [text.size, 16, 28, 1], weight: [text.weight, 300, 700, 10], lineHeight: [text.lineHeight, 1.1, 1.8, .01] },
  names: { type: 'select', options: [{ value: 'text', label: 'Same as text' }, { value: 'heavy', label: 'As heavy as title' }], default: names },
  reset: { type: 'action', label: 'Reset' },
};
const TIPS = {
  Typography: 'გვერდზე ორი სტილია: სათაური და ტექსტი.',
  Title: 'სათაურები. ზომა 1440 სიგანის ეკრანზეა, ვიწრო ფანჯარაში მცირდება.',
  Text: 'ყველა დანარჩენი: პასუხი სათაურის ქვეშ, ბანკების სახელები, ცხრილი და სია.',
  Names: 'ბანკების სახელები. Same as text: ორი სტილი. As heavy as title: მესამე სტილი, იგივე ზომა, სათაურის სისქე.',
  Reset: 'საწყისი ზომების დაბრუნება.',
};

export default function TypePanel() {
  const dial = useDialKitController('Typography', CONFIG, { id: 'research-type', persist: { storage: 'sessionStorage' }, onAction: () => dial.resetValues() });
  const v = dial.values;
  useLayoutEffect(() => {
    const main = document.querySelector('main');
    const set = {
      '--title': v.title.size, '--title-weight': v.title.weight, '--title-line': v.title.lineHeight, '--title-track': `${v.title.tracking}em`,
      '--text': v.text.size, '--text-weight': v.text.weight, '--text-line': v.text.lineHeight,
      '--name-weight': `var(--${v.names === 'heavy' ? 'title' : 'text'}-weight)`,
    };
    for (const [name, value] of Object.entries(set)) main.style.setProperty(name, value);
  }, [v]);
  return <>
    <DialRoot position="bottom-right" theme="light" defaultOpen={window.innerWidth > 700} productionEnabled />
    <DialTips tips={TIPS} />
  </>;
}
