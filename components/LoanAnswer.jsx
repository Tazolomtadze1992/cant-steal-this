'use client';

// What every calculator answers: its number and the facts under it, name on the left and number on the right, all at 14, the numbers
// in Strong (23 Dec 2026; they were 48, then 20, in the wide cards). On the homepage, /emigrants (section and windows), /expats and /loans/digital-loan.
import Roll, { Fade } from '../app/emigrants/calculators/Roll';
import { Info } from './icons';
import { useLang } from './lang';
import s from './LoanAnswer.module.css';

// `rows`: [[name, value, tone?], …], ready to read; a tone is 'up' (green) or 'words' (may take two lines). The first one is the answer, and `symbol` stands after it.
// `off`: the bank does not lend this sum. `still`: the numbers change at once.
export function CalcAnswer({ rows, symbol, note, off, still = true, className = '' }) {
  return <div className={`${s.answer} ${className}`}>
    <dl>{rows.map(([name, value, tone], i) => <div key={i} data-off={(!i && off) || undefined}>
      <dt><Fade text={name} still={still} /></dt>
      <dd data-tone={tone}>{i ? <Fade text={value} still={still} /> : <output aria-live="polite"><Roll value={value} symbol={off ? '' : symbol} still={still} /></output>}</dd>
    </div>)}</dl>
    {note && <p><Info />{note}</p>}
  </div>;
}

// A loan's, as on the bank's site: the payment, the two rates and what they mean. `rate` and `effective` come as "17%"; they are the
// lowest ones, so -დან (from) is added here
export default function LoanAnswer({ payment, symbol = '₾', rate, effective, ...rest }) {
  const { t } = useLang();
  return <CalcAnswer symbol={symbol} rows={[[t('ყოველთვიური შენატანი', 'Monthly payment'), payment], [t('წლიური საპროცენტო განაკვეთი', 'Annual interest rate'), t(`${rate}-დან`, `from ${rate}`)], [t('ეფექტური საპროცენტო განაკვეთი', 'Effective interest rate'), t(`${effective}-დან`, `from ${effective}`)]]}
    note={t('კალკულატორში წარმოდგენილი ნომინალური და ეფექტური საპროცენტო განაკვეთები მინიმალური სავარაუდო პირობებია. სესხის ზუსტი პირობები განისაზღვრება განაცხადის შევსებისა და დამტკიცების შემდეგ.', 'The nominal and effective interest rates in the calculator are the lowest expected ones. The exact terms of the loan are set once the application is filled in and approved.')} {...rest} />;
}
