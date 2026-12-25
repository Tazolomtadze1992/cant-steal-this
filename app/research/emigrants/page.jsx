// How the banks we are compared with build their page for emigrants, next to ours. Recorded on 25 December 2026 on
// bankofgeorgia.ge/ka/emigrants/main and tbcbank.ge/ka/emigrants, as a returning visitor with cookies declined; nothing comes from memory.
import { BOG, CREDO, Have, Head, Lengths, Phone, Shot, TBC } from '../parts';
import s from '../research.module.css';

export const metadata = { title: 'ემიგრანტები · კვლევა' };

const from = 'emigrants';

// in screens of 1440 × 900: 8.8, 8.6 and 7.2
const PAGES = [
  [BOG, 'bog-page', [420, 2323]],
  [CREDO, 'credo-page', [420, 2262]],
  [TBC, 'tbc-page', [420, 1896]],
];

// What is on the page itself (a link to another page is not counted): BOG, TBC, ours.
// "In the menu": seen without opening anything, at 1440, 1728 and 1920. BOG has it behind the three dots, TBC inside its large menu.
const HAVE = [
  ['ვიდეოინსტრუქცია', 1, 1, 1],
  ['კალკულატორი', 1, 0, 1],
  ['გზავნილის კალკულატორი', 1, 0, 1],
  ['Facebook ჯგუფი', 1, 0, 1],
  ['შეთავაზებები ბარათებზე', 0, 1, 1],
  ['ხშირი კითხვები', 0, 1, 1],
  ['ჩანს საიტის მენიუში', 0, 0, 1],
  ['ანგარიშის გახსნა აპლიკაციით', 1, 1, 0],
];

export default function EmigrantsResearch() {
  return <>
    <section className={s.screen} data-look="quad" aria-labelledby="first">
      <Head id="first" title="რას ხედავს ემიგრანტი პირველად?" />
      <Shot from={from} className={s.desktop} file="bog-first" size={[1800, 1125]} eager alt="საქართველოს ბანკის ემიგრანტების გვერდის პირველი ეკრანი" />
      <Shot from={from} className={s.desktop} file="tbc-first" size={[1800, 1125]} eager alt="თიბისის ემიგრანტების გვერდის პირველი ეკრანი" />
      <Shot from={from} className={s.desktop} file="credo-first" size={[1800, 1125]} eager alt="კრედოს ემიგრანტების გვერდის პირველი ეკრანი" />
    </section>

    <section className={s.screen} data-look="phones" aria-labelledby="phone">
      <Head id="phone" title="რას ხედავს ის ტელეფონში?" />
      <Phone from={from} file="bog-phone" bar="rgb(244 244 244)" alt="საქართველოს ბანკის ემიგრანტების გვერდი ტელეფონში" />
      <Phone from={from} file="tbc-phone" bar="white" alt="თიბისის ემიგრანტების გვერდი ტელეფონში" />
      <Phone from={from} file="credo-phone" bar="white" alt="კრედოს ემიგრანტების გვერდი ტელეფონში" />
    </section>

    <section className={s.screen} data-look="quad" aria-labelledby="start">
      <Head id="start" title="როგორ ხდება ის მომხმარებელი?" />
      <Shot from={from} name={BOG} file="bog-start" size={[1800, 850]} alt="საქართველოს ბანკის ფორმა: სახელი, გვარი, პირადი ნომერი, ქვეყანა, ტელეფონი, პროდუქტი" />
      <Shot from={from} name={TBC} file="tbc-start" size={[1800, 850]} alt="თიბისის ორი გზა: რეგისტრაცია მობაილბანკიდან და ვიდეო ბანკი" />
      <Shot from={from} name={CREDO} file="credo-start" size={[1800, 850]} alt="კრედოს სამი ნაბიჯი, ვიდეოზარი დაჯავშნილია" />
    </section>

    <section className={s.screen} data-look="lead" aria-labelledby="products">
      <Head id="products" title="სად პოულობს ის პროდუქტს?" />
      <Shot from={from} file="bog-products" size={[1800, 1125]} alt="საქართველოს ბანკის პროდუქტები ემიგრანტებისთვის" />
      <Shot from={from} file="tbc-products" size={[1800, 1125]} alt="თიბისის პროდუქტები ემიგრანტებისთვის" />
      <Shot from={from} file="credo-products" size={[1800, 1125]} alt="კრედოს პროდუქტები ემიგრანტებისთვის" />
    </section>

    <section className={s.screen} data-look="pair" aria-labelledby="offers">
      <Head id="offers" title="შეთავაზების ქარდები" />
      <Shot from={from} name={TBC} file="tbc-offers" size={[1800, 700]} alt="შეთავაზებები თიბისის ემიგრანტების გვერდზე" />
      <Shot from={from} name={CREDO} file="credo-offers" size={[1800, 700]} alt="შეთავაზებები კრედოს ემიგრანტების გვერდზე" />
    </section>

    <section className={s.screen} data-look="pair" aria-labelledby="calculator">
      <Head id="calculator" title="მარტივი / ნაცნობი კალკულატორი" />
      <Shot from={from} name={BOG} file="bog-calculator" size={[1800, 1075]} alt="საქართველოს ბანკის კალკულატორი ემიგრანტების გვერდზე" />
      <Shot from={from} name={CREDO} file="credo-calculator" size={[1800, 1075]} alt="კრედოს კალკულატორი ემიგრანტების გვერდზე" />
    </section>

    <section className={s.screen} data-look="pair" aria-labelledby="group">
      <Head id="group" title="ემიგრანტების ჯგუფი" />
      <Shot from={from} name={BOG} file="bog-group" size={[1800, 675]} alt="საქართველოს ბანკის ემიგრანტების ჯგუფი" />
      <Shot from={from} name={CREDO} file="credo-group" size={[1800, 675]} alt="კრედოს ემიგრანტთა ჯგუფი Facebook-ზე" />
    </section>

    <section className={s.screen} data-look="length" aria-labelledby="length">
      <Head id="length" title="გვერდის სიგრძე" />
      <Lengths from={from} pages={PAGES} />
    </section>

    <section className={s.screen} data-look="have" aria-labelledby="have">
      <Head id="have" title="რა არის ემიგრანტების გვერდზე?" />
      <Have rows={HAVE} />
    </section>
  </>;
}
