'use client';

// The homepage's calculator with the emigrants' three tabs and their own rates (use-calculator.js)
import { use, useState } from 'react';
import SectionHeading from '../../../components/SectionHeading';
import { Tabbed } from '../../home/calculators/Calculator';
import { CalculatorGround } from '../grid/looks';
import { EMIGRANT_TABS, useDeposit, useLoan, useTransfer } from './use-calculator';
import s from './calculator-section.module.css';

const USE = { loan: useLoan, deposit: useDeposit, transfer: useTransfer };

export default function CalculatorSection({ className }) {
  const [tab, setTab] = useState(EMIGRANT_TABS[0].id);
  const ground = use(CalculatorGround);
  return <section className={`${className} ${s.centred}`} id="calculators" aria-labelledby="calculators-heading" data-ground={ground === 'white' ? undefined : ground}>
    <SectionHeading id="calculators-heading" title="გამოთვალე მარტივად" />
    <Tabbed id="emigrants-calculator" tabs={EMIGRANT_TABS} use={USE} tab={tab} onTab={setTab} />
  </section>;
}
