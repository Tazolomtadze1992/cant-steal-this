'use client';

// The words and buttons of /emigrants' hero on the expats' own ground: a faint Georgian carpet as wide as the window, and a lens framed by the
// EXP logo's turning arrows that shows it in colour.
// Under the buttons, the offer ticket that the CMS swaps.
import { Fragment } from 'react';
import Button from '../../../components/Button';
import { Arrow } from '../../../components/icons';
import { useLang } from '../../../components/lang';
import em from '../../emigrants/emigrants.module.css';
import { HERO_CAMPAIGN, PACKAGES, VIDEO_CALL_HREF } from './data.mjs';
import { ARROW_BLUE, ARROW_CORAL, EXP, ICON_VIEWBOX, WORDMARK } from './logo-parts.mjs';
import s from './hero.module.css';

const Lockup = () => <svg className={s.lockup} viewBox="540 476 1245 230" role="img" aria-label="Credo Bank Exp">
  <g className={s.blue}>{WORDMARK.map(({ tag, v }) => tag === 'polygon' ? <polygon key={v} points={v} /> : <path key={v} d={v} />)}</g>
  <g className={s.coral}>{EXP.map(d => <path key={d} d={d} />)}</g>
</svg>;

const Price = ({ pack: { name, monthly: { standard, promo } }, t }) => <>{name} {promo ?? standard} ₾/{t('თვე', 'month')}{promo !== undefined && <> <s>{standard}</s></>}</>;

export default function Hero() {
  const { t, data } = useLang(), offer = data(HERO_CAMPAIGN);
  return <section className={s.wrap} aria-labelledby="expats-title">
    <div className={s.field} aria-hidden="true">
      <i className={s.base} /><i className={s.wash} /><i className={s.colour} />
      <svg className={s.ring} viewBox={ICON_VIEWBOX}><path className={s.coral} d={ARROW_CORAL} /><path className={s.blue} d={ARROW_BLUE} /></svg>
    </div>
    <div className={`${em.hero} ${s.hero}`}><div className={em.heroCopy}>
      <div className={s.words}>
        <Lockup />
        <h1 id="expats-title">{t('კრედო ექსპატებისთვის', 'Credo for expats')}</h1>
        <p className={em.lede}>{t('სპეციალური პირობები და ექსპატ სერვისცენტრები საქართველოში მცხოვრები უცხოელებისთვის.', 'Special terms and expat service centers for foreigners living in Georgia.')}</p>
      </div>
      <div className={em.heroActions}>
        <Button href="#products">{t('პროდუქტები & სერვისები', 'Products & services')}</Button>
        <Button variant="secondary" href={VIDEO_CALL_HREF}>{t('ვიდეობანკი')}</Button>
      </div>
      <a className={s.ticket} href={HERO_CAMPAIGN.href}>
        <span className={s.badge}>{offer.badge}</span>
        <span className={s.offer}><b>{offer.deadline}</b><span>{data(PACKAGES).map((pack, i) => <Fragment key={pack.id}>{i > 0 && ' · '}<Price pack={pack} t={t} /></Fragment>)}</span></span>
        <Arrow />
      </a>
    </div></div>
  </section>;
}
