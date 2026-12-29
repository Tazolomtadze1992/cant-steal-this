'use client';

// Expat Package and რჩეული side by side: the light gray plate of the site's blocks, and the deep blue of /emigrants' product cards for the premium one.
// Where there is a promo price, the standard one is sliced in two, its halves fall away and the promo price takes its place: every time the
// cards come on screen (asked for on 29 Dec 2026), and when the period changes.
import { useEffect, useRef, useState } from 'react';
import Button from '../../../components/Button';
import SectionHeading from '../../../components/SectionHeading';
import SectionTabs from '../../../components/SectionTabs';
import { useLang } from '../../../components/lang';
import { CheckFilled } from '../../../components/icons';
import { PACKAGES } from './data.mjs';
import p from './Packages.module.css';

const periods = t => [{ id: 'monthly', label: t('თვიური', 'Monthly'), panel: 'package-prices' }, { id: 'yearly', label: t('წლიური', 'Yearly'), panel: 'package-prices' }];
const unit = { monthly: ['თვეში', 'a month'], yearly: ['წელიწადში', 'a year'] };

// True from when the cards are well on screen until they have left it whole, so nothing goes back to the old price in view
function useSeen(ref) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const come = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setSeen(true); }, { rootMargin: '0px 0px -20% 0px' });
    const leave = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) setSeen(false); });
    come.observe(ref.current); leave.observe(ref.current);
    return () => { come.disconnect(); leave.disconnect(); };
  }, [ref]);
  return seen;
}

// `was` is only in the picture: the line under it says it in words
const Price = ({ now, was, seen }) => <b className={p.stage} data-cut={was ? (seen ? 'on' : 'wait') : undefined}>
  {was && <span aria-hidden="true"><i className={p.half} data-h="top">{was}</i><i className={p.half} data-h="bottom">{was}</i><i className={p.slash} /></span>}
  <span className={p.now}>{now}</span>
</b>;

function Package({ pack, period, seen }) {
  const { t } = useLang(), { standard, promo } = pack[period], less = promo !== undefined && promo < standard;
  return <article className={p.pack} data-plan={pack.id}>
    <div className={p.top}>
      <div><h3>{pack.name}</h3><p>{pack.tagline}</p></div>
      {less && pack.promoNote && period === 'monthly' && <span className={p.note}>{pack.promoNote}</span>}
    </div>
    <p className={p.price}><Price key={period} seen={seen} now={`${less ? promo : standard} ₾`} was={less && `${standard} ₾`} /><span>{t(...unit[period])}{less && <>, {t('სტანდარტული ფასი', 'standard price')} <s>{standard} ₾</s></>}</span></p>
    <ul>{pack.includes.map(text => <li key={text}><CheckFilled size={20} />{text}</li>)}</ul>
    <Button href={pack.href} variant={pack.featured ? 'primary' : 'secondary'}>{pack.cta}</Button>
  </article>;
}

export default function Packages({ className }) {
  const { t, data } = useLang();
  const [period, setPeriod] = useState('monthly'), packs = useRef(null), seen = useSeen(packs);
  return <section className={className} id="packages" aria-labelledby="packages-title">
    <SectionHeading id="packages-title" title={t('Expat Package და კრედო რჩეული', 'Expat Package and Credo Rcheuli')}><SectionTabs id="period" label={t('გადახდის პერიოდი', 'Billing period')} tabs={periods(t)} value={period} onChange={setPeriod} /></SectionHeading>
    <div ref={packs} id="package-prices" role="tabpanel" aria-labelledby={`period-${period}`} className={p.packs}>{data(PACKAGES).map(pack => <Package key={pack.id} pack={pack} period={period} seen={seen} />)}</div>
  </section>;
}
