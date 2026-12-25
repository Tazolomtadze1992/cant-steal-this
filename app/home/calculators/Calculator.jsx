'use client';

// The calculator of the homepage and of /emigrants (25 Dec 2026), after a comparison with BOG's: questions on the left, the answer on the right and the
// biggest thing in the card. The few choices are in view instead of in menus, and the limits are said before you break them.
// The homepage has three tabs and the loans' terms for everyone (loan-terms.mjs); /emigrants has three of its own, on its own terms
// (../../emigrants/calculators/CalculatorSection.jsx). The sums are in ../../emigrants/calculators/use-calculator.js.
import { useState } from 'react';
import Button from '../../../components/Button';
import { Info, Swap } from '../../../components/icons';
import Roll, { Fade } from '../../emigrants/calculators/Roll';
import { LOANS, TABS, useCurrency, useDeposit, useLoan } from '../../emigrants/calculators/use-calculator';
import Amount from '../../emigrants/sections/Amount';
import TabFrame from '../../emigrants/sections/TabFrame';
import { loanTerms } from '../loan-terms.mjs';
import Kinds, { KindIcon } from './Kinds';
import { Choice, codes, Menu, symbols } from './parts';
import s from './calculators.module.css';

const NOTE = 'განაკვეთები მინიმალურია. ზუსტ პირობებს განაცხადის დამტკიცების შემდეგ გაიგებ.';
// Under the word სესხი or ანაბარი the kind alone is enough: სამომხმარებლო, ვადიანი
const kinds = list => list.map(p => ({ ...p, label: p.label.replace(/ (სესხი|ანაბარი)$/, '') }));

// On a wide screen all the kinds stand in a switch; where they don't fit they are a menu
function Product({ calc }) {
  const all = { label: calc.productLabel, value: calc.product, onChange: calc.setProduct };
  if (calc.flags) return <Menu {...all} flags options={calc.products} />; // countries are always too many
  return <div className={s.product}><Menu {...all} options={calc.products} icon={id => <KindIcon id={id} />} /><Kinds {...all} options={kinds(calc.products)} /></div>;
}

function Exchange({ calc }) {
  const [turns, setTurns] = useState(0);
  return <div className={s.pair}>
    <Choice label="რას ცვლი" options={codes(calc.currencies)} value={calc.from} onChange={calc.setFrom} />
    <button type="button" className={s.swap} aria-label="ვალუტების გაცვლა" onClick={() => { calc.swap(); setTurns(t => t + 1); }}><span style={{ rotate: `${turns * 180}deg` }}><Swap /></span></button>
    <Choice label="რას იღებ" options={codes(calc.currencies)} value={calc.to} onChange={calc.setTo} />
  </div>;
}

function Answer({ calc, still }) {
  const { label, value, symbol } = calc.answer ?? { label: 'ყოველთვიური შენატანი', value: calc.payment, symbol: calc.symbol };
  const facts = calc.lines ?? [['წლიური საპროცენტო განაკვეთი', `${calc.rates.rate}-დან`], ['ეფექტური საპროცენტო განაკვეთი', `${calc.rates.effective}-დან`]];
  return <div className={s.result}>
    <div className={s.answer} data-off={calc.wrong || undefined}><span>{label}</span><output aria-live="polite"><Roll value={value} symbol={calc.wrong ? '' : symbol} still={still} /></output></div>
    <dl className={s.facts}>{facts.map(([name, text, tone], i) => <div key={i} data-tone={tone}><dt><Fade text={name} still={still} /></dt><dd><Fade text={text} still={still} /></dd></div>)}</dl>
    {calc.rates && <p className={s.note}><Info />{NOTE}</p>}
    <Button className={s.action} href={calc.action.href} target={calc.action.target} rel={calc.action.rel}>{calc.action.label}</Button>
  </div>;
}

// `still`: the last change came from the keys, typed or picked. Then the answer changes at once; after a press it moves (Roll.jsx).
function Panel({ id, tab, on, use, loan }) {
  const calc = use(loan), [still, setStill] = useState(false), [left, setLeft] = useState(false);
  const wrong = calc.over || (left && calc.wrong), money = calc.currencies && !calc.from;
  return <div className={s.panel} id={`${id}-${tab}-panel`} role="tabpanel" aria-labelledby={`${id}-${tab}`} data-on={on || undefined} inert={!on}
    onKeyDownCapture={() => setStill(true)} onPointerDownCapture={() => setStill(false)}>
    <form className={s.ask} onSubmit={e => { e.preventDefault(); document.activeElement.blur(); }}>
      {calc.products && <Product calc={calc} />}
      <div className={`${s.amount} ${money ? s.money : ''}`}>
        <Amount label={calc.amountLabel} symbol={calc.symbol} value={calc.amount} onChange={calc.setAmount} error={calc.error} wrong={wrong} onBlur={() => setLeft(true)} enterKeyHint="done" />
        {/* the limits stand where the error does, and give it their place */}
        {calc.limits && !wrong && <span className={s.limits}>{calc.limits}</span>}
        {money && <Choice label="ვალუტა" options={symbols(calc.currencies)} value={calc.currency} onChange={calc.setCurrency} />}
      </div>
      {/* loans have too many lengths for a switch (Tazo, 25 Dec 2026); deposits have four, all in view */}
      {calc.lengths ? <Menu label="ვადა" options={calc.lengths} value={calc.term} onChange={calc.setTerm} />
        : calc.terms ? <Choice label="ვადა" options={calc.terms} value={calc.term} onChange={calc.setTerm} /> : calc.from && <Exchange calc={calc} />}
    </form>
    <Answer calc={calc} still={still} />
  </div>;
}

// `tabs`: [{ id, label }], and `use`: what each one counts with, by its id. `loan`: the one it starts with
export function Tabbed({ id, tabs, use, loan, tab, onTab }) {
  return <TabFrame tabs={tabs} long={tabs.length > 4} value={tab} onChange={onTab} id={id} label="კალკულატორი" className={s.card}>
    {tabs.map(t => <Panel key={t.id} id={id} tab={t.id} on={t.id === tab} use={use[t.id]} loan={loan} />)}
  </TabFrame>;
}

// the same three loans, on the terms for everyone
const loans = LOANS.map(p => { const { apply, limits, ...sum } = loanTerms[p.id]; return { ...p, apply, limits, sum: { terms: p.sum.terms, ...sum } }; });
const useHomeLoan = first => useLoan(first, undefined, loans);
const USE = { loan: useHomeLoan, deposit: useDeposit, currency: useCurrency };

export default function Calculator(props) { return <Tabbed tabs={TABS} use={USE} {...props} />; }
