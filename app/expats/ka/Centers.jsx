'use client';

// The expats' service centres in the homepage's list and map (../../home/Branches.jsx), with the expats' carpet on the pins
import { useLang } from '../../../components/lang';
import MoreLink from '../../../components/MoreLink';
import SectionHeading from '../../../components/SectionHeading';
import Branches from '../../home/Branches';
import { CENTERS, CITIES, CONTACTS } from './data.mjs';
import s from './page.module.css';

export default function Centers({ className }) {
  const { t, data } = useLang();
  return <section className={className} id="locations" aria-labelledby="centers-title">
    <div className={s.headed}>
      <SectionHeading id="centers-title" title={t('ექსპატ სერვისცენტრები')} alone><span className={s.contacts}>{data(CONTACTS).map(c => <MoreLink key={c.title} plain href={c.href}>{c.title}</MoreLink>)}</span></SectionHeading>
      <p>{t('ბანკი პირისპირ, ინგლისურად.', 'Banking face to face, in English.')}</p>
    </div>
    <Branches list={data(CENTERS)} regions={data(CITIES)} label={t('ქალაქი', 'City')} sign="/assets/expats/carpet.svg" />
  </section>;
}
