'use client';

// Which loan or deposit: a switch with an icon before each name, as BOG has (25 Dec 2026). The names differ in length, so each part is
// as wide as its own needs and the pill is measured (useSlidingMark). The look is Switch.jsx's.
import { useId, useRef } from 'react';
import Field from '../../../components/Field';
import { useSlidingMark } from '../../../components/SectionTabs';
import s from './kinds.module.css';

const ICONS = {
  mortgage: 'M4 10.6 12 4l8 6.6v7.9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM9.75 20.5v-4.25a1 1 0 0 1 1-1h2.5a1 1 0 0 1 1 1v4.25',
  consumer: 'M12 11a3.75 3.75 0 1 0 0-7.5A3.75 3.75 0 0 0 12 11zM4.75 20.5c.4-3.7 3.4-6 7.25-6s6.85 2.3 7.25 6z',
  // what you paid back before
  credit: 'M3.75 4.5v4.25H8M4.1 8.75A8.5 8.5 0 1 1 3.5 12M12 7.75V12l3 1.75',
  // locked until its day, grows, taken out at any time
  term: 'M8 10V7.5a4 4 0 0 1 8 0V10M7 10h10a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2zM12 14v2.5',
  growing: 'M3.5 17 9 11.5l3.5 3.5 8-8M15 7h5.5v5.5',
  saving: 'M4 7v10.5a2 2 0 0 0 2 2h12.5a1.5 1.5 0 0 0 1.5-1.5v-8.5A1.5 1.5 0 0 0 18.5 8H5.5a1.75 1.75 0 0 1 0-3.5H17M16 13.75h.010',
};
export const KindIcon = ({ id }) => <svg className={s.icon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[id]} /></svg>;

export default function Kinds({ label, options, value, onChange }) {
  const id = useId(), rail = useRef(null);
  useSlidingMark(rail, value);
  const Name = ({ id: kind, label: text }) => <><KindIcon id={kind} />{text}</>;
  return <Field as="div" role="radiogroup" labelId={id} aria-labelledby={id} label={label}>
    <div ref={rail} className={s.rail}>
      <i className={s.pill} aria-hidden="true" />
      {options.map(o => <label key={o.id} className={s.part}><input type="radio" name={id} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />{Name(o)}</label>)}
      <span className={s.words} data-words aria-hidden="true">{options.map(o => <span key={o.id} className={s.part}>{Name(o)}</span>)}</span>
    </div>
  </Field>;
}
