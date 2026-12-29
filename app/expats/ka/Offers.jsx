'use client';

// The offers in the homepage's banner, one at a time, as on /emigrants. Each leaves when it ends; its days left stand under the title.
// The page is built ahead of time, so the days are counted again in the browser, from today's date.
import { useEffect, useMemo, useState } from 'react';
import { useLang } from '../../../components/lang';
import MoreLink from '../../../components/MoreLink';
import Banner from '../../home/Banner';
import { OFFERS_HREF, PROMOTIONS } from './data.mjs';

const DAY = 86_400_000, TBILISI = 4 * 3_600_000;
const daysLeft = (end, now) => Date.parse(`${end}T00:00:00Z`) / DAY - Math.floor((now + TBILISI) / DAY);
const wording = (days, t) => days === 0 ? t('დღეს სრულდება', 'Ends today') : days === 1 ? t('ხვალ სრულდება', 'Ends tomorrow') : t(`დარჩა ${days} დღე`, `${days} days left`);

export default function Offers({ className }) {
  const { t, data } = useLang();
  const [now, setNow] = useState(null);
  useEffect(() => setNow(Date.now()), []);
  // on the server and in the first draw: all of them, without the days
  const slides = useMemo(() => data(PROMOTIONS).map(p => ({ ...p, days: now && daysLeft(p.end, now) })).filter(p => now === null || p.days >= 0)
    .map(({ days, ...p }) => ({ ...p, text: now === null ? '\u00a0' : wording(days, t) })), [now, t, data]);
  if (!slides.length) return null;
  return <section className={className} id="offers"><Banner inside slides={slides} label={t('შეთავაზებები')} link={<MoreLink plain href={OFFERS_HREF}>{t('ყველა შეთავაზება', 'All offers')}</MoreLink>} /></section>;
}
