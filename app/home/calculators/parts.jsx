'use client';

// The two ways to pick something in the calculator: one of our menus, or a switch with every choice in view.
import { useId } from 'react';
import Field from '../../../components/Field';
import Flag from '../../../components/Flag';
import Select from '../../../components/Select';
import { RadioSwitch } from '../../../components/Switch';
import { SYMBOL } from '../../emigrants/calculators/use-calculator';
import s from './calculators.module.css';

const flag = id => <Flag id={id} />;
// `flags`: the options are countries. `icon`: what stands before each name instead
export const Menu = ({ label, options, value, onChange, flags, icon }) => <Field label={label}>
  <Select before={flags ? flag : icon} value={String(value)} options={options.filter(o => !o.off).map(o => [String(o.id), o.label, o.note])} onChange={v => onChange(options.find(o => String(o.id) === v).id)} />
</Field>;

export function Choice({ label, options, value, onChange }) {
  const id = useId();
  return <Field as="div" role="radiogroup" labelId={id} aria-labelledby={id} label={label}>
    <RadioSwitch wide name={useId()} options={options} value={value} onChange={onChange} />
  </Field>;
}

export const codes = list => list.map(c => ({ id: c, label: `${SYMBOL[c]} ${c}` }));
export const symbols = list => list.map(c => ({ id: c, label: <><span aria-hidden="true">{SYMBOL[c]}</span><span className={s.said}>{c}</span></> }));
