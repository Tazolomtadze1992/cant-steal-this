// How the banks we are compared with build their homepage, next to ours. Shown before our designs on 31 December 2026. One question on
// each screen, big pictures, few words. Everything on it was recorded on 24 December 2026 with real visits; nothing comes from memory.
// BOG is shown as a returning visitor sees it: a clean browser gets one more block above the banner, on its first visit only.
// Not linked from the site, and kept out of search.
import Goal from './Goal';
import Keys from './Keys';
import TypeDial from './TypeDial';
import s from './research.module.css';

export const metadata = { title: 'მთავარი გვერდი · კვლევა', robots: { index: false, follow: false } };

const BOG = 'საქართველოს ბანკი', TBC = 'თიბისი', CREDO = 'კრედო';

// `size` is the picture's own width and height, so nothing jumps while it loads
function Shot({ name, from = 'homepage', file, alt, size, eager, className }) {
  return <figure className={[s.shot, className].filter(Boolean).join(' ')}>
    <img src={`/research/${from}/${file}.webp`} alt={alt} width={size[0]} height={size[1]} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    {name && <figcaption>{name}</figcaption>}
  </figure>;
}

// A whole phone view in a phone's shell, the proportions of the one in app/prototypes/mobile-menu. `bar` is the page's own colour at its top.
// The pictures are 393 × 798, what a phone shows of a page; BOG's chat button is hidden, its site draws it broken at that width.
function Phone({ file, alt, bar }) {
  return <figure className={s.phone}>
    <div className={s.shell}><div className={s.display} style={{ background: bar }}>
      <img src={`/research/homepage/${file}.webp`} alt={alt} width={786} height={1596} loading="lazy" decoding="async" />
    </div></div>
  </figure>;
}

function Head({ id, title }) {
  return <div className={s.head}><h2 id={id}>{title}</h2></div>;
}

// whole pages at one scale, the longest first (in screens of 1440 × 900: 13, 8 and 6, on 25 December 2026)
const PAGES = [
  [BOG, 'bog-page', [420, 3298]],
  [CREDO, 'credo-page', [420, 2033]],
  [TBC, 'tbc-page', [420, 1462]],
];

// what is on each homepage itself (a link to another page is not counted): BOG, TBC, ours. Checked on the live sites on 25 December 2026.
const HAVE = [
  ['ბანერი პირველივე ეკრანზე', 1, 1, 1],
  ['დიდი ბარათები', 1, 1, 1],
  ['მენიუ ორ რიგად', 1, 0, 1],
  ['შეთავაზებები ბარათებზე', 1, 0, 1],
  ['კალკულატორი', 1, 0, 1],
  ['ბანერი ჩერდება მაუსის ქვეშ', 0, 1, 1],
  ['რუკა', 0, 0, 1],
  ['გზავნილის კალკულატორი', 1, 0, 0],
];

function Mark({ yes }) {
  return <svg viewBox="0 0 24 24" role="img" aria-label={yes ? 'აქვს' : 'არ აქვს'} data-yes={!!yes}><path d={yes ? 'M4.5 12.5 10 18 19.5 7' : 'm7 7 10 10M17 7 7 17'} /></svg>;
}

export default function Research() {
  return <main className={s.page}>
    <Keys />
    <TypeDial />
    <section className={s.screen} data-look="goal" aria-labelledby="goal">
      <Goal />
    </section>

    <section className={s.screen} data-look="quad" aria-labelledby="first">
      <Head id="first" title="რას ხედავს ადამიანი პირველად?" />
      <Shot className={s.desktop} file="bog-first" size={[1800, 1125]} eager alt="საქართველოს ბანკის პირველი ეკრანი" />
      <Shot className={s.desktop} file="tbc-first" size={[1800, 1125]} eager alt="თიბისის პირველი ეკრანი" />
      <Shot className={s.desktop} file="credo-first" size={[1800, 1125]} eager alt="კრედოს პირველი ეკრანი" />
    </section>

    <section className={s.screen} data-look="phones" aria-labelledby="phone">
      <Head id="phone" title="რას ხედავს ის ტელეფონში?" />
      <Phone file="bog-phone" bar="rgb(244 244 244)" alt="საქართველოს ბანკი ტელეფონში" />
      <Phone file="tbc-phone" bar="rgb(249 250 250)" alt="თიბისი ტელეფონში" />
      <Phone file="credo-phone" bar="white" alt="კრედო ტელეფონში" />
    </section>

    <section className={s.screen} data-look="lead" aria-labelledby="products">
      <Head id="products" title="სად პოულობს ის პროდუქტს?" />
      <Shot file="bog-products" size={[1800, 1125]} alt="საქართველოს ბანკის პროდუქტების ბარათები" />
      <Shot file="tbc-products" size={[1800, 1125]} alt="თიბისის მობაილბანკის ბარათები" />
      <Shot file="credo-products" size={[1800, 1125]} alt="კრედოს პროდუქტების ბარათები" />
    </section>

    <section className={s.screen} data-look="quad" aria-labelledby="offers">
      <Head id="offers" title="შეთავაზების ქარდები" />
      <Shot from="offers" name={BOG} file="home-bog" size={[1600, 711]} alt="შეთავაზებები საქართველოს ბანკის მთავარ გვერდზე, რიგში ოთხი ბარათი" />
      <Shot from="offers" name="YouTube" file="home-youtube" size={[1600, 711]} alt="YouTube-ის მთავარი გვერდი, რიგში სამი ვიდეო" />
      <Shot from="offers" name={CREDO} file="home-credo" size={[1600, 711]} alt="შეთავაზებები კრედოს მთავარ გვერდზე, რიგში ოთხი ბარათი" />
    </section>

    <section className={s.screen} data-look="pair" aria-labelledby="calculator">
      <Head id="calculator" title="მარტივი / ნაცნობი კალკულატორი" />
      <Shot name={BOG} file="calc-bog" size={[1800, 975]} alt="საქართველოს ბანკის კალკულატორი მთავარ გვერდზე" />
      <Shot name={CREDO} file="calc-credo" size={[1800, 975]} alt="კრედოს კალკულატორი მთავარ გვერდზე" />
    </section>

    <section className={s.screen} data-look="quad" aria-labelledby="map">
      <Head id="map" title="ნაცნობი რუკა" />
      <Shot name="Google Maps" file="map-google" size={[1600, 711]} alt="Google Maps, სია და რუკა" />
      <Shot name="Airbnb" file="map-airbnb" size={[1600, 711]} alt="Airbnb, სია და რუკა" />
      <Shot name={CREDO} file="map-credo" size={[1600, 711]} alt="კრედოს სერვისცენტრები მთავარ გვერდზე, სია და რუკა" />
    </section>

    <section className={s.screen} data-look="length" aria-labelledby="length">
      <Head id="length" title="ჰოუმფეიჯის სიგრძე" />
      <ul>{PAGES.map(([name, file, size]) => <li key={file}>
        <Shot file={file} size={size} alt={`${name}, მთელი გვერდი`} />
        <p>{name}</p>
      </li>)}</ul>
    </section>

    <section className={s.screen} data-look="have" aria-labelledby="have">
      <Head id="have" title="რა არის მთავარ გვერდზე?" />
      <table>
        <thead><tr><td />{[BOG, TBC, CREDO].map(bank => <th key={bank} scope="col">{bank}</th>)}</tr></thead>
        <tbody>{HAVE.map(([what, ...banks]) => <tr key={what}><th scope="row">{what}</th>{banks.map((yes, i) => <td key={i}><Mark yes={yes} /></td>)}</tr>)}</tbody>
      </table>
    </section>
  </main>;
}
