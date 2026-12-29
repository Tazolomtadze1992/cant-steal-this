'use client';

// Transfers abroad on the left, today's rates and a converter on the right: two white cards like the calculator's
import { useState } from 'react';
import Field from '../../../components/Field';
import Flag from '../../../components/Flag';
import { useLang } from '../../../components/lang';
import MoreLink from '../../../components/MoreLink';
import SectionHeading from '../../../components/SectionHeading';
import Select from '../../../components/Select';
import { Amount } from './CalcWindow';
import { TRANSFERS } from './data.mjs';
import { money } from './format.mjs';
import { EXCHANGE_RATES, RATES_UPDATED_AT, convert } from './shared/exchange-rates.mjs';
import s from './transfers.module.css';

const SYMBOL = { GEL: '₾', USD: '$', EUR: '€', GBP: '£' };
const rate = (value, lang) => lang === 'en' ? value.toFixed(3) : value.toFixed(3).replace('.', ',');
// "11.12, 10:00" in Tbilisi time, built by hand so server and browser write the same
const [DATE, TIME] = RATES_UPDATED_AT.split('T'), UPDATED = `${DATE.split('-').slice(1).reverse().join('.')}, ${TIME.slice(0, 5)}`;
// To lari first, then from it
const PAIRS = [...EXCHANGE_RATES.map(r => [r.code, 'GEL']), ...EXCHANGE_RATES.map(r => ['GEL', r.code])].map(([a, b]) => [`${a}-${b}`, `${a} → ${b}`]);

export default function TransfersExchange({ className }) {
  const { t, data, lang } = useLang();
  const [pair, setPair] = useState('USD-GEL'), [amount, setAmount] = useState(1000);
  const [from, to] = pair.split('-');
  return <section className={className} id="transfers" aria-labelledby="transfers-title">
    <SectionHeading id="transfers-title" title={t('გადარიცხვები და ვალუტა', 'Transfers and currency')}><MoreLink href="https://credobank.ge/currency">{t('ყველა ვალუტა', 'All currencies')}</MoreLink></SectionHeading>
    <div className={s.cards}>
      <div className={s.card}>
        <h3>{t('გადარიცხვა საზღვარგარეთ', 'Transfers abroad')}</h3>
        <ul>{data(TRANSFERS).map(row => <li key={row.name}><span><strong>{row.name}</strong><span>{row.currencies}, {row.time}</span></span><b>{row.fee}</b></li>)}</ul>
      </div>
      <div className={s.card}>
        <div className={s.head}><h3>{t('ვალუტის კურსი', 'Exchange rates')}</h3><span>Mycredo, <time dateTime={RATES_UPDATED_AT}>{UPDATED}</time></span></div>
        <table>
          <thead><tr><td /><th scope="col">{t('ყიდვა', 'Buy')}</th><th scope="col">{t('გაყიდვა', 'Sell')}</th></tr></thead>
          <tbody>{EXCHANGE_RATES.map(r => <tr key={r.code}><th scope="row"><span><Flag src={r.flag} />{r.code}</span></th><td>{rate(r.mycredo.buy, lang)}</td><td>{rate(r.mycredo.sell, lang)}</td></tr>)}</tbody>
        </table>
        <div className={s.ask}>
          <Amount label={t('თანხა', 'Amount')} symbol={SYMBOL[from]} value={amount} onChange={setAmount} />
          <Field label={t('გადაცვალე', 'Exchange')}><Select value={pair} options={PAIRS} onChange={setPair} /></Field>
        </div>
        <p className={s.answer}><span>{t('მიიღებ', 'You get')}</span><output aria-live="polite">{money(convert(amount, from, to), 2, lang)} {SYMBOL[to]}</output></p>
      </div>
    </div>
  </section>;
}
