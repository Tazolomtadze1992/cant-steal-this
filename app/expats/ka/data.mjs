// Content of the page, in the order of the "სეგმენტების ჯორნი, ტაბებით" wireframe (ექსპატები tab, level 1).
// Prices, rates, fees and hours are placeholders for the bank to confirm.
// this site has no deposits page yet, so they open on the bank's own site
const DEPOSITS_URL = "https://credobank.ge/en/products/deposits?filter=expats";

// TODO: the video banking URL
export const VIDEO_CALL_HREF = "#";
export const OFFERS_HREF = "/promotions?filter=expats";

/* 1 · Hero campaign strip (CURATED: one current campaign) */
export const HERO_CAMPAIGN = {
  badge: "აქცია",
  deadline: "31 იანვრამდე",
  href: "#packages",
};

/* The expats Facebook group, linked beside the service centers (TODO: its address) */
export const FACEBOOK_HREF = "#";

/* 4 · Expat Package & Credo Rcheuli (CURATED) */

export const PACKAGES = [
  {
    id: "expat",
    name: "Expat Package",
    tagline: "ყოველდღიური ბანკი საქართველოში",
    includes: ["მიმდინარე ანგარიში GEL · USD · EUR", "სადებეტო ბარათი", "Mycredo ინგლისურად", "ექსპატ სერვისცენტრები", "პირადი ექსპატ ბანკირი"],
    monthly: { standard: 15, promo: 0 },
    yearly: { standard: 150, promo: 120 },
    promoNote: "აქცია: პირველი 3 თვე 0 ₾",
    cta: "მოითხოვე პაკეტი",
    href: "#banker",
    featured: true,
  },
  {
    id: "rcheuli",
    name: "კრედო რჩეული",
    tagline: "პრემიუმ მომსახურება",
    includes: ["ყველაფერი Expat Package-დან", "პრემიუმ ბარათი", "განსაკუთრებული პირობები ანაბრებსა და სესხებზე", "კონსიერჟის მომსახურება", "ლაუნჯი აეროპორტებში"],
    monthly: { standard: 60, promo: 50 },
    yearly: { standard: 600, promo: 500 },
    cta: "გახდი რჩეული",
    href: "https://credobank.ge/rcheuli",
  },
];

/* 5 · Promotions (QUERY: banking offers for expats), one at a time in the banner.
   `end` is the offer's last day (Tbilisi); the banner counts the days left to it.
   The photos, here and on the loans and deposits, are from Unsplash: public/assets/expats/photos/README.md.
   TODO: the real end dates from the offers CMS */

export const PROMOTIONS = [
  {
    title: "სპეციალური შეთავაზება ექსპატებისთვის",
    id: "special",
    photo: { src: "/assets/expats/photos/doors.webp", at: "50% 50%", alt: "ძველი აგურის სახლი წითელი და ლურჯი კარით" },
    end: "2026-12-31",
    href: "#packages",
  },
  {
    title: "ავტო სესხი E\u2011Motions\u2011ში მანქანის შესაძენად!",
    id: "auto",
    photo: { src: "/assets/expats/photos/e-motions.webp", at: "60% 50%", alt: "ქალი ელექტრომობილთან, დამტენზე" },
    end: "2027-01-31",
    href: "#loans",
  },
  {
    title: "ვიდეობანკი უცხო ქვეყნის მოქალაქეებისთვის",
    id: "video",
    photo: { src: "/assets/expats/photos/video.webp", at: "55% 50%", alt: "მოღიმარი ქალი ვიდეოზარზე, ლეპტოპთან" },
    end: "2026-12-31",
    href: "#onboarding",
  },
  {
    title: "პრემიუმ საბანკო მომსახურება",
    id: "premium",
    photo: { src: "/assets/expats/photos/premium.webp", at: "60% 40%", alt: "მოღიმარი კაცი ლურჯ კოსტიუმში" },
    end: "2027-01-15",
    href: "#packages",
  },
];

/* 6 · Products & services (QUERY), one list; `icon` is a LiveIcon kind */

// TODO: the all-services page
export const SERVICES_HREF = "#";

export const PRODUCTS = [
  { id: "p1", title: "ანგარიშები და ბარათები", icon: "card", description: "მრავალვალუტიანი ანგარიში და ბარათი", href: "#" },
  { id: "p2", title: "სესხები", icon: "loan", description: "სამომხმარებლო, ავტო და იპოთეკური", href: "/loans" },
  { id: "p3", title: "ანაბრები", icon: "deposit", description: "ვადიანი და მოთხოვნამდე ანაბრები", href: DEPOSITS_URL },
  { id: "p4", title: "ბინოთეკა", icon: "home", description: "ბინის შეძენა საქართველოში", href: "#" },
  { id: "p5", title: "დაზღვევა", icon: "shield", description: "ჯანმრთელობის, ქონების და მოგზაურობის", href: "#" },
  { id: "p6", title: "და-ყა-ვი", icon: "split", description: "განვადება პარტნიორ მაღაზიებში", href: "#" },
  { id: "p7", title: "საერთაშორისო გადარიცხვები", icon: "transfer", description: "SWIFT, SEPA და ბარათის ნომრით", href: "#transfers" },
  { id: "p8", title: "ფულადი გზავნილები", icon: "remittance", description: "Western Union, MoneyGram და სხვა", href: "#" },
  { id: "p9", title: "ვალუტის გადაცვლა", icon: "exchange", description: "Mycredo-ში და ფილიალში", href: "#transfers" },
  { id: "p10", title: "ვიდეობანკი", icon: "video", description: "მომსახურება ვიდეოზარით", href: "#onboarding" },
  { id: "p11", title: "Mycredo", icon: "phone", description: "ბანკი ტელეფონში, ინგლისურად", href: "#mycredo" },
  { id: "p12", title: "ექსპატ სერვისცენტრები", icon: "pin", description: "თბილისსა და ბათუმში", href: "#locations" },
];

/* 7 / 8 · Loans and deposits, one block with a switch; the calculator opens in a window */
export const ALL_LOANS_HREF = "/loans";
export const ALL_DEPOSITS_HREF = DEPOSITS_URL;

export const LOANS = [
  {
    id: "consumer",
    photo: { src: "/assets/expats/photos/consumer.webp", at: "60% 50%" },
    href: "/loans",
    title: "სამომხმარებლო სესხი",
    text: "თანხა ნებისმიერი მიზნისთვის.",
    min: 1000,
    max: 50000,
    termMin: 6,
    termMax: 60,
    nominal: 0.18,
    effective: 0.204,
    currencies: ["GEL", "USD"],
  },
  {
    id: "mortgage",
    photo: { src: "/assets/expats/photos/mortgage.webp", at: "15% 50%" },
    href: "/loans",
    title: "იპოთეკური სესხი",
    text: "შეიძინე ბინა საქართველოში გრძელი ვადით.",
    min: 20000,
    max: 500000,
    termMin: 24,
    termMax: 240,
    nominal: 0.11,
    effective: 0.124,
    currencies: ["GEL", "USD", "EUR"],
  },
  {
    id: "auto",
    photo: { src: "/assets/expats/photos/auto.webp", at: "35% 50%" },
    href: "/loans",
    title: "ავტო სესხი",
    text: "ახალი, მეორადი ან ელექტრომობილი.",
    min: 5000,
    max: 100000,
    termMin: 12,
    termMax: 72,
    nominal: 0.15,
    effective: 0.168,
    currencies: ["GEL", "USD"],
  },
];

export const DEPOSITS = [
  {
    id: "term",
    photo: { src: "/assets/expats/photos/term.webp", at: "25% 50%" },
    href: "#",
    title: "ვადიანი ანაბარი",
    text: "შეინახე თანხა ფიქსირებული სარგებლით.",
    facts: ["წლიური, სარგებელი ყოველთვიურად ან ვადის ბოლოს", "300 ₾-დან, 24 თვემდე"],
    min: 300,
    currencies: ["GEL", "USD", "EUR"],
    termMin: 3,
    termMax: 24,
    rate: 0.11,
  },
  {
    id: "growth",
    photo: { src: "/assets/expats/photos/growing.webp", at: "50% 0%" },
    href: "#",
    title: "ზრდადი ანაბარი",
    text: "რაც უფრო დიდხანს ინახავ, მით მეტს იღებ.",
    facts: ["წლიური, სარგებელი ვადის ბოლოს", "1 000 ₾-დან, 36 თვემდე"],
    min: 1000,
    currencies: ["GEL", "USD"],
    termMin: 12,
    termMax: 36,
    rate: 0.12,
  },
  {
    id: "demand",
    photo: { src: "/assets/expats/photos/demand.webp", at: "50% 60%" },
    href: "#",
    title: "მოთხოვნამდე ანაბარი",
    text: "დააგროვე შეზღუდვების გარეშე.",
    facts: ["წლიური, უვადო", "დაამატე და გაიტანე ნებისმიერ დროს"],
    fixed: true,
    min: 0,
    currencies: ["GEL", "USD", "EUR", "GBP"],
    termMin: 1,
    termMax: 24,
    rate: 0.06,
  },
];

/* 9 · Mycredo */
export const MYCREDO = { title: "მართე ფული ერთ აპში, ინგლისურადაც" };

/* 10 · International transfers (comparison) */
export const TRANSFERS = [
  { name: "SWIFT გადარიცხვა", currencies: "USD · EUR · GBP", fee: "0,2%, მინ. 15 ₾", time: "1–3 სამუშაო დღე" },
  { name: "მიმდინარე ანგარიშზე", currencies: "USD · EUR", fee: "10 ₾-დან", time: "1–2 სამუშაო დღე" },
  { name: "ბარათის ნომრით", currencies: "USD · EUR", fee: "1,5%", time: "წუთებში" },
  { name: "ევროპიდან მომენტალური ჩარიცხვა", currencies: "EUR", fee: "უფასო", time: "წამებში" },
];

/* 11 · Service centers: the ways to reach the bank, beside the title */
export const CONTACTS = [
  { title: "+995 32 2 42 42 42", href: "tel:+995322424242" },
  { title: "WhatsApp", href: "https://wa.me/995322424242" },
  { title: "Facebook ჯგუფი", href: FACEBOOK_HREF },
];

/* The centers, in the shape of the homepage's branches (../../home/branches-data.mjs); their hours are its "usual" ones.
   Coordinates from OpenStreetMap; the Saburtalo one resolves only to the street, so its pin is approximate. Directions search
   by address, which finds the branch itself. */
const directions = (place) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Credo Bank, ${place}, Georgia`)}`;
export const CITIES = [["all", "ყველა ქალაქი"], ["tbilisi", "თბილისი"], ["batumi", "ბათუმი"]];
export const CENTERS = [
  { id: "aghmashenebeli", region: "tbilisi", city: "თბილისი", name: "ჩუღურეთი", street: "დავით აღმაშენებლის გამზ. 55", place: "55 Davit Aghmashenebeli Ave., Tbilisi", lat: 41.70572, lng: 44.8004 },
  { id: "chavchavadze", region: "tbilisi", city: "თბილისი", name: "ვაკე", street: "ი. ჭავჭავაძის გამზ. 16", place: "16 I. Chavchavadze Ave., Tbilisi", lat: 41.70899, lng: 44.77551 },
  { id: "gamsakhurdia", region: "tbilisi", city: "თბილისი", name: "საბურთალო", street: "კ. გამსახურდიას ქ. 6", place: "6 K. Gamsakhurdia St., Tbilisi", lat: 41.71505, lng: 44.77943 },
  { id: "batumi", region: "batumi", city: "ბათუმი", name: "რუსთაველი", street: "შ. ხიმშიაშვილის ქ. 1", place: "1 Sh. Khimshiashvili St., Batumi", lat: 41.64414, lng: 41.6188 },
].map(({ place, ...c }) => ({ ...c, hours: "usual", directions: directions(place) }));

/* 12 · What the booking form asks about. Expats live in Georgia, so it comes first; the rest are where many of them come from.
   Offsets are winter time (December); "სხვა" lets them pick an offset. */
export const BOOKING = {
  topics: ['ანგარიში და ბარათი', 'სესხი', 'ანაბარი', 'Expat Package', 'ბიზნეს ანგარიში', 'სხვა'],
  countries: [
    { id: 'ge', name: 'საქართველო', dial: '+995', utc: 4 },
    { id: 'de', name: 'გერმანია', dial: '+49', utc: 1 },
    { id: 'us', name: 'აშშ', dial: '+1', utc: -5 },
    { id: 'gb', name: 'გაერთიანებული სამეფო', dial: '+44', utc: 0 },
    { id: 'il', name: 'ისრაელი', dial: '+972', utc: 2 },
    { id: 'tr', name: 'თურქეთი', dial: '+90', utc: 3 },
    { id: 'ru', name: 'რუსეთი', dial: '+7', utc: 3 },
    { id: 'ua', name: 'უკრაინა', dial: '+380', utc: 2 },
    { id: 'other', name: 'სხვა', dial: '+', utc: null },
  ],
};
