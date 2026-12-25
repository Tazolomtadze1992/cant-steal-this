import AppShowcase from '../../components/AppShowcase';
import Button from '../../components/Button';
import MoreLink from '../../components/MoreLink';
import Header from './grid/Header';
import SiteFooter, { HeadScanCredit } from '../../components/SiteFooter';
import SectionHeading from '../../components/SectionHeading';
import TransferGlobe from '../../components/TransferGlobe';
import Booking from './booking/Booking';
import Versions from './grid/Versions';
import Range from './range/Range';
import Rcheuli from './rcheuli/Rcheuli';
import BookCall from './sections/BookCall';
import CalculatorSection from './calculators/CalculatorSection';
import Community from './sections/Community';
import Questions from './sections/Questions';
import Transfers from './sections/Transfers';
import Offers from './sections/Offers';
import Steps from './steps/Steps';
import { ALL_OFFERS, FACEBOOK_URL, heroCampaign } from './emigrants-data.mjs';
import styles from './emigrants.module.css';

export const metadata = {
  title: 'ემიგრანტებისთვის · კრედო ბანკი',
  description: 'გახდი კრედო ბანკის მომხმარებელი საქართველოში ჩამოსვლის გარეშე, ვიდეობანკინგით.',
};

export default function EmigrantsPage() {
  return <Versions><div className={styles.root} data-ends="card-middle">
    <a className="skip-link" href="#emigrants-main">მთავარ შინაარსზე გადასვლა</a>
    <Header />
    <main id="emigrants-main" className={styles.main}>
      <section className={styles.hero} aria-labelledby="emigrants-title">
        <div className={styles.heroCopy}>
          {/* The campaign copy comes from one CMS slot (heroCampaign); the buttons stay. */}
          <h1 id="emigrants-title">{heroCampaign.title}</h1>
          <p className={styles.lede}>{heroCampaign.text}</p>
          <div className={styles.heroActions}>
            <BookCall />
            <Button variant="secondary" href="#booking">მოითხოვე ვიდეოზარი</Button>
          </div>
        </div>
        <div className={styles.globeStage}><TransferGlobe network="georgia" /></div>
      </section>

      <div className={styles.content}>
        {/* The order the bank asked for (22 Dec 2026): hero · three steps · offers · transfers and rates (off, DialKit turns them on) · loans, deposits
            and the other products as one section · calculator · Mycredo, the colourful pause · რჩეული · booking · the Facebook group · questions. */}

        <section className={styles.section} id="steps" aria-labelledby="steps-heading">
          <Steps heading={<SectionHeading id="steps-heading" title="როგორ ხდები მომხმარებელი" />} />
        </section>

        <section className={styles.section} id="offers" aria-labelledby="offers-heading">
          <SectionHeading id="offers-heading" title="სპეციალური შეთავაზებები"><MoreLink href={ALL_OFFERS}>ყველა შეთავაზება</MoreLink></SectionHeading>
          <Offers />
        </section>

        <Transfers className={styles.section} />
        <Range className={styles.section} />
        <CalculatorSection className={styles.section} />

        <AppShowcase id="mycredo" className={styles.appBanner} title="მართე ფინანსები Mycredo-თი" switchable={false} />

        <Rcheuli className={styles.rcheuliBlock} />

        <Booking />

        <Community className={styles.section} />

        <Questions />
      </div>
    </main>
    <SiteFooter room facebook={FACEBOOK_URL}><HeadScanCredit /></SiteFooter>
  </div></Versions>;
}
