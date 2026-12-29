'use client';

// Loans and deposits in two tabs, three photo cards each, in the look of /emigrants' products (../../emigrants/range/bentos.module.css). A loan's
// rate always stands with its effective one. Both panels share one place, so the page keeps its height when they change.
import { useEffect, useMemo, useState } from 'react';
import Button from '../../../components/Button';
import { useLang } from '../../../components/lang';
import MoreLink from '../../../components/MoreLink';
import SectionHeading from '../../../components/SectionHeading';
import SectionTabs from '../../../components/SectionTabs';
import CalcWindow from './CalcWindow';
import { ALL_DEPOSITS_HREF, ALL_LOANS_HREF, DEPOSITS, LOANS } from './data.mjs';
import { money, percent } from './format.mjs';
import l from './loans-deposits.module.css';

const cards = ({ t, data, lang }) => {
  const p = rate => percent(rate, lang), m = value => money(value, 0, lang);
  return {
    loan: data(LOANS).map(x => ({ ...x, shown: t(`${p(x.nominal)}-დან`, `From ${p(x.nominal)}`), facts: [t(`წლიური, ეფექტური ${p(x.effective)}-დან`, `a year, effective from ${p(x.effective)}`), t(`${m(x.min)}\u2009–\u2009${m(x.max)} ₾, ${x.termMax} თვემდე`, `${m(x.min)}\u2009–\u2009${m(x.max)} ₾, up to ${x.termMax} months`)] })),
    deposit: data(DEPOSITS).map(x => ({ ...x, shown: x.fixed ? p(x.rate) : t(`${p(x.rate)}-მდე`, `Up to ${p(x.rate)}`) })),
  };
};
const tabs = t => [{ id: 'loan', label: t('სესხები'), all: t('ყველა სესხი', 'All loans'), href: ALL_LOANS_HREF }, { id: 'deposit', label: t('ანაბრები'), all: t('ყველა ანაბარი', 'All deposits'), href: ALL_DEPOSITS_HREF }]
  .map(tab => ({ ...tab, panel: `lending-${tab.id}-panel` }));

function Card({ item, onCount }) {
  const { t } = useLang(), count = t('გამოთვალე', 'Calculate'), more = t('გაიგე მეტი', 'Learn more');
  return <article className={l.card}>
    <img src={item.photo.src} style={{ objectPosition: item.photo.at }} alt="" loading="lazy" decoding="async" />
    <div><h3>{item.title}</h3><p>{item.text}</p></div>
    <div className={l.end}>
      <p><b>{item.shown}</b>{item.facts.map(fact => <span key={fact}>{fact}</span>)}</p>
      <div className={l.actions}>
        <Button variant="secondary" aria-haspopup="dialog" aria-label={`${count}: ${item.title}`} onClick={onCount}>{count}</Button>
        <MoreLink plain href={item.href} aria-label={`${more}: ${item.title}`}>{more}</MoreLink>
      </div>
    </div>
  </article>;
}

export default function LoansDeposits({ className }) {
  const words = useLang(), { t } = words, CARDS = useMemo(() => cards(words), [words]), TABS = tabs(t);
  const [kind, setKind] = useState('loan');
  const [target, setTarget] = useState(null);
  const picked = TABS.find(tab => tab.id === kind);
  // links to #loans and #deposits open their own tab
  useEffect(() => {
    const read = () => { if (location.hash === '#loans') setKind('loan'); if (location.hash === '#deposits') setKind('deposit'); };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  return <section className={className} id="loans" aria-labelledby="loans-title">
    <SectionHeading id="loans-title" title={t('სესხები და ანაბრები', 'Loans and deposits')}><MoreLink href={picked.href}>{picked.all}</MoreLink></SectionHeading>
    <div id="deposits" className={l.tabs}><SectionTabs id="lending" label={t('სესხები და ანაბრები', 'Loans and deposits')} tabs={TABS} value={kind} onChange={setKind} /></div>
    <div className={l.panels}>{TABS.map(tab => <div key={tab.id} id={tab.panel} className={l.panel} role="tabpanel" aria-labelledby={`lending-${tab.id}`} data-on={tab.id === kind || undefined}>
      {CARDS[tab.id].map(item => <Card key={item.id} item={item} onCount={() => setTarget({ kind: tab.id, product: item, at: Date.now() })} />)}
    </div>)}</div>
    <CalcWindow target={target} onClose={() => setTarget(null)} />
  </section>;
}
