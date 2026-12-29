'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { CardArt } from '../components/DesignArt';
import AppShowcase from '../components/AppShowcase';
import HeaderSwitch from '../components/nav-variants/HeaderSwitch';
import TransferGlobe from '../components/TransferGlobe';
import NewsSection from '../components/NewsSection';
import BankCard3D from '../components/BankCard3D';
import ProductCard from '../components/ProductCard';
import SplitPayment from '../components/SplitPayment';
import SharedBentoBackground from '../components/SharedBentoBackground';
import LoanRibbonBackground from '../components/LoanRibbonBackground';
import { ArtStage, CredoPhoneVideo } from '../components/LoanCardArtwork';
import Button from '../components/Button';
import MoreLink from '../components/MoreLink';
import SectionHeading from '../components/SectionHeading';
import Window from '../components/Window';
import SiteFooter from '../components/SiteFooter';
import Calculator from './home/calculators/Calculator';
import ProductRows from './emigrants/range/Open';
import ProductCards from './home/ProductCards';
import Branches from './home/Branches';
import Offers from './home/Offers';
import { ALL_SERVICES, productCards, productGroups, TRANSFERS } from './home/products-data.mjs';
import Banner from './home/Banner';
import BannerDial from './home/BannerDial';
import HeroVideo from './home/HeroVideo';
import { HERO_FIRST } from './home/hero-first.mjs';
import { PRODUCTS_FIRST } from './home/products-first.mjs';
import { BANNER_FIRST } from './home/banner-first.mjs';
import MortgageCard from './home/house/MortgageCard';
import Bento from './home/bento/Bento';
import { FIRST, LOAN_FIRST } from './home/bento/looks.mjs';
import ground from './emigrants/calculators/calculator-section.module.css';
import h from './home/home.module.css';

const Views = dynamic(() => import('./home/Views'), { ssr: false });
const HeroPanel = dynamic(() => import('./home/HeroPanel'), { ssr: false });
const BentoPanel = dynamic(() => import('./home/bento/BentoPanel'), { ssr: false });
const CornersPanel = dynamic(() => import('./home/CornersPanel'), { ssr: false });
const GroundPanel = dynamic(() => import('./home/calculators/GroundPanel'), { ssr: false });
const ProductsPanel = dynamic(() => import('./home/ProductsPanel'), { ssr: false });

export default function Home() {
  const [dialog, setDialog] = useState('');
  const [pick, setPick] = useState(BANNER_FIRST);
  const [video, setVideo] = useState(HERO_FIRST);
  const [bento, setBento] = useState(FIRST);
  const [loanPhoto, setLoanPhoto] = useState(LOAN_FIRST);
  const [products, setProducts] = useState(PRODUCTS_FIRST);
  const [calculator, setCalculator] = useState('white');
  const [icons, setIcons] = useState('tiles');
  // The bento's loan card leads down to the calculator
  function toCalculator() {
    const section = document.getElementById('calculator');
    section.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    section.focus({ preventScroll: true });
  }
  return <>
    <a className="skip-link" href="#products">გადადით მთავარ შინაარსზე</a>
    <HeaderSwitch />
    <main id="top" className={h.main}>
      {video ? <HeroVideo inside={video === 'inside'} /> : <Banner look={pick.look} />}

      <section className={h.section} id="products" aria-labelledby="products-title"><SectionHeading id="products-title" title="იპოვე შენთვის საჭირო პროდუქტი" />{bento !== 'now' ? <Bento look={bento} loan={loanPhoto} onLoan={toCalculator} /> : <div className="product-grid">
        <ProductCard kind="loan" title="მიიღე სესხი სახლიდან გაუსვლელად" background={<LoanRibbonBackground />} onExplore={toCalculator}><ArtStage width={733} height={698}><CredoPhoneVideo /></ArtStage></ProductCard>
        <ProductCard kind="split" title="და-ყა-ვი შენს ტემპში" onExplore={() => window.location.assign('/prototypes/dayavi')}><SplitPayment /></ProductCard>
        <MortgageCard />
        <ProductCard kind="card" title="ბარათი ყოველდღიური ფინანსებისთვის" onExplore={() => setDialog('ბარათი ყოველდღიური ფინანსებისთვის')}><BankCard3D><div className="bank-card-art"><ArtStage width={244} height={387}><CardArt /></ArtStage></div></BankCard3D></ProductCard>
        <ProductCard kind="transfer" title="გააგზავნე და მიიღე ფული საზღვარგარეთ" onExplore={() => window.open(TRANSFERS, '_blank', 'noopener')}><TransferGlobe /></ProductCard>
        <SharedBentoBackground />
      </div>}</section>

      <section className={h.section} id="offers" aria-labelledby="offers-title">
        <SectionHeading id="offers-title" title="სპეციალური შეთავაზებები"><MoreLink href="/promotions">ყველა შეთავაზება</MoreLink></SectionHeading>
        {video ? <Banner inside look={pick.look} /> : <Offers />}
      </section>

      <AppShowcase className={h.banner} title="ყველა შენი საბანკო საქმე ერთ სივრცეში" switchable={false} />

      <section className={`${h.section} ${h.centred} ${ground.centred}`} id="calculator" data-ground={calculator === 'white' ? undefined : calculator} tabIndex={-1} aria-labelledby="calculator-title">
        <SectionHeading id="calculator-title" title="გამოთვალე მარტივად" />
        <Calculator loan="consumer" />
      </section>

      <section className={h.section} id="services" data-ground={products === 'white' ? 'band' : undefined} aria-labelledby="services-title">
        <SectionHeading id="services-title" title="პროდუქტები და სერვისები"><MoreLink href={ALL_SERVICES}>ყველა სერვისი</MoreLink></SectionHeading>
        {products === 'white' || products === 'gray' ? <ProductCards items={productCards} look={products} icons={icons} /> : <ProductRows groups={productGroups} answering key={products} many={products === 'several'} />}
      </section>

      <NewsSection />

      <section className={h.section} id="branches" aria-labelledby="branches-title">
        <SectionHeading id="branches-title" title="სერვისცენტრები" />
        <Branches />
      </section>
    </main>
    <HeroPanel onPick={setVideo} />
    <BentoPanel onPick={setBento} onLoan={setLoanPhoto} />
    <CornersPanel />
    <BannerDial onPick={setPick} />
    <GroundPanel onPick={setCalculator} />
    <ProductsPanel onPick={setProducts} onIcons={setIcons} />
    <Views />
    <SiteFooter dial />
    <Window open={Boolean(dialog)} onClose={() => setDialog('')} title={dialog} foot={() => <Button onClick={() => setDialog('')}>დახურვა</Button>}>
      <p className={h.window}>ეს დიზაინის ინტერაქტიული პროტოტიპია. საბანკო განაცხადის გაგზავნა და აპის გადმოწერის პროცესი მოგვიანებით დაემატება.</p>
    </Window>
  </>;
}
