'use client';

// The loan and deposit calculator in the site's window (components/Window.jsx): an amount, a currency and a term, and the answer in rows.
import { useId, useLayoutEffect, useRef, useState } from 'react';
import Button from '../../../components/Button';
import Field, { FieldBox } from '../../../components/Field';
import LoanAnswer, { CalcAnswer } from '../../../components/LoanAnswer';
import { useLang } from '../../../components/lang';
import { RadioSwitch } from '../../../components/Switch';
import Window from '../../../components/Window';
import { money, percent } from './format.mjs';
import w from './calc-window.module.css';

const SYMBOL = { GEL: '₾', USD: '$', EUR: '€', GBP: '£' };
const DEPOSIT_TERMS = [3, 6, 12, 24, 36];

// Four loan terms in whole years, spread over the loan's range (60 months → 1 · 3 · 4 · 5 წელი)
function loanTerms({ termMin, termMax }) {
  const years = [1, 2, 3, 4].map(k => Math.max(termMin, Math.round((termMax * k) / 4 / 12) * 12));
  return [...new Set(years)].filter(m => m >= termMin && m <= termMax);
}
const termLabel = (months, t) => months % 12 === 0 ? t(`${months / 12} წელი`, `${months / 12} ${months === 12 ? 'year' : 'years'}`) : t(`${months} თვე`, `${months} months`);

// Whole money, grouped while typing (60 000). The caret stays after the digit it was on.
export function Amount({ label, symbol, value, onChange }) {
  const { lang } = useLang(), input = useRef(null), caret = useRef(null);
  useLayoutEffect(() => {
    if (caret.current == null || !input.current) return;
    const text = input.current.value;
    let at = 0;
    for (let left = caret.current; left > 0 && at < text.length; at++) if (/\d/.test(text[at])) left--;
    input.current.setSelectionRange(at, at);
    caret.current = null;
  });
  return <Field label={label}><FieldBox large after={symbol}>
    <input ref={input} inputMode="numeric" autoComplete="off" value={value ? money(value, 0, lang) : ''} placeholder="0" onChange={e => {
      const { value: text, selectionStart } = e.target;
      caret.current = text.slice(0, selectionStart ?? text.length).replace(/\D/g, '').length;
      // a pasted sum may have cents; in English a comma only parts the thousands
      onChange(Number(text.replace(lang === 'en' ? /\.\d{0,2}$/ : /[.,]\d{1,2}$/, '').replace(/\D/g, '').slice(0, 8)));
    }} />
  </FieldBox></Field>;
}

function Pick({ label, options, value, onChange }) {
  const id = useId();
  return <Field as="div" role="radiogroup" labelId={id} aria-labelledby={id} label={label}><RadioSwitch wide name={`${id}pick`} options={options} value={value} onChange={onChange} /></Field>;
}
const Currency = ({ codes, ...rest }) => { const { t } = useLang(); return codes.length > 1 && <Pick label={t('ვალუტა', 'Currency')} options={codes.map(c => ({ id: c, label: `${SYMBOL[c]} ${c}` }))} {...rest} />; };
const Term = ({ terms, ...rest }) => { const { t } = useLang(); return <Pick label={t('ვადა', 'Term')} options={terms.map(m => ({ id: m, label: termLabel(m, t) }))} {...rest} />; };

function Loan({ product }) {
  const { t, lang } = useLang(), terms = loanTerms(product);
  const [amount, setAmount] = useState(Math.round((product.min + product.max) / 4 / 1000) * 1000 || product.min);
  const [currency, setCurrency] = useState(product.currencies[0]);
  const [months, setMonths] = useState(terms[Math.min(1, terms.length - 1)]);
  const monthly = product.nominal / 12, payment = amount ? (amount * monthly) / (1 - (1 + monthly) ** -months) : 0;
  return <>
    <div className={w.ask}><Amount label={t('სესხის თანხა', 'Loan amount')} symbol={SYMBOL[currency]} value={amount} onChange={setAmount} /><Currency codes={product.currencies} value={currency} onChange={setCurrency} /><Term terms={terms} value={months} onChange={setMonths} /></div>
    <LoanAnswer className={w.facts} payment={money(payment, 2, lang)} symbol={SYMBOL[currency]} rate={percent(product.nominal, lang)} effective={percent(product.effective, lang)} />
  </>;
}

function Deposit({ product }) {
  const { t, lang } = useLang(), terms = DEPOSIT_TERMS.filter(m => m >= product.termMin && m <= product.termMax);
  const [amount, setAmount] = useState(Math.max(product.min, 10000));
  const [currency, setCurrency] = useState(product.currencies[0]);
  const [months, setMonths] = useState(terms.includes(12) ? 12 : terms[0]);
  const symbol = SYMBOL[currency], interest = (amount * product.rate * months) / 12;
  return <>
    <div className={w.ask}><Amount label={t('ანაბრის თანხა', 'Deposit amount')} symbol={symbol} value={amount} onChange={setAmount} /><Currency codes={product.currencies} value={currency} onChange={setCurrency} /><Term terms={terms} value={months} onChange={setMonths} /></div>
    <CalcAnswer className={w.facts} symbol={symbol} rows={[
      [t('სარგებელი', 'Interest'), money(interest, 2, lang)], [t('საორიენტაციო განაკვეთი', 'Indicative rate'), percent(product.rate, lang)],
      [t('საშუალოდ თვეში', 'Average per month'), `${money(interest / months, 2, lang)} ${symbol}`], [t('ვადის ბოლოს მიიღებ', 'You get at the end of the term'), `${money(amount + interest, 2, lang)} ${symbol}`],
    ]} />
  </>;
}

const ACTION = { loan: ['შეავსე განაცხადი', 'Apply now'], deposit: ['გახსენი ანაბარი', 'Open a deposit'] };

// `target` opens the window for that product; `at` starts each opening fresh. The last one stays drawn while the window closes.
export default function CalcWindow({ target, onClose }) {
  const { t } = useLang();
  const [last, setLast] = useState(null);
  if (target && target !== last) setLast(target);
  const shown = target ?? last;
  return <Window open={Boolean(target)} onClose={onClose} title={shown?.product.title} foot={leave => <Button onClick={() => leave('banker')}>{shown && t(...ACTION[shown.kind])}</Button>}>
    {shown && (shown.kind === 'loan' ? <Loan key={shown.at} product={shown.product} /> : <Deposit key={shown.at} product={shown.product} />)}
  </Window>;
}
