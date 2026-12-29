// The expats page in the same parts as the homepage and /emigrants (29 Dec 2026). It came from github.com/Hellstaber/credo-web (app/expats, commit
// 4c257f7, 23 Dec 2026); its words, prices and links stay in ./ka/data.mjs. The other folders here belong to the earlier English page,
// now at /expats-en, and some of their parts are used by other pages.
import AppShowcase from '../../components/AppShowcase';
import HeaderSwitch from '../../components/nav-variants/HeaderSwitch';
import SiteFooter, { HeadScanCredit } from '../../components/SiteFooter';
import Booking from '../emigrants/booking/Booking';
import em from '../emigrants/emigrants.module.css';
import ExpatsLang from './ka/Lang';
import Hero from './ka/Hero';
import Offers from './ka/Offers';
import Packages from './ka/Packages';
import Products from './ka/Products';
import LoansDeposits from './ka/LoansDeposits';
import OpenAccount from './ka/OpenAccount';
import TransfersExchange from './ka/TransfersExchange';
import Centers from './ka/Centers';
import GridOverlays from './ka/GridOverlays';
import { BOOKING, MYCREDO } from './ka/data.mjs';
import s from './ka/page.module.css';

const META = {
  en: { title: 'Credo for expats · Credo Bank', description: 'Special terms and expat service centers for foreigners living in Georgia.' },
  ka: { title: 'კრედო ექსპატებისთვის · კრედო ბანკი', description: 'სპეციალური პირობები და ექსპატ სერვისცენტრები საქართველოში მცხოვრები უცხოელებისთვის.' },
};
// English unless the header's language button asked for Georgian
const langOf = async searchParams => (await searchParams)?.lang === 'ka' ? 'ka' : 'en';
export const generateMetadata = async ({ searchParams }) => META[await langOf(searchParams)];

export default async function ExpatsPage({ searchParams }) {
  const lang = await langOf(searchParams);
  return <ExpatsLang lang={lang}><div className={`${em.root} ${s.root}`} lang={lang}>
    <a className="skip-link" href="#expats-main">{lang === 'en' ? 'Skip to content' : 'მთავარ შინაარსზე გადასვლა'}</a>
    <HeaderSwitch />
    <main id="expats-main" className={em.main}>
      <Hero />
      <div className={em.content}>
        <Offers className={em.section} />
        <Packages className={em.section} />
        <Products className={`${em.section} ${s.band}`} />
        <LoansDeposits className={em.section} />
        {/* First what we offer, then how to open an account (Tazo, 25 Dec 2026) */}
        <OpenAccount className={em.section} />
        <AppShowcase id="mycredo" className={em.appBanner} title={MYCREDO.title} switchable={false} />
        <TransfersExchange className={em.section} />
        <Centers className={em.section} />
        <Booking id="banker" title={lang === 'en' ? 'Personal expat banker' : 'პირადი ექსპატ ბანკირი'} ask={BOOKING} />
      </div>
    </main>
    <GridOverlays />
    <SiteFooter room dial facebook="https://www.facebook.com/CredoBankforExpats"><HeadScanCredit /></SiteFooter>
  </div></ExpatsLang>;
}
