// The bank's 9 cards: every card under "ყველა" on credobank.ge/products/cards (25 Dec 2026). The tabs are marketing's groups
// (data/menu-inventory.mjs), plus the business card.
// `fact`: the one thing a card says, from the product's page on credobank.ge, read 25 Dec 2026. The bank confirms them before launch.
// `also`: a second tab the card belongs to.
// `face`: the real card, straight on, in public/assets/cards. Drawn from the bank's own photos; the sources are scripts/card-faces/*.svg,
// made into 960 wide webp. The emigrants' and expats' card is one and the same.
const page = slug => `https://credobank.ge/products/${slug}`;
const picture = id => `https://imagedelivery.net/d_EE26O5eWcJDRYn-qMBOg/${id}/public`;
const face = name => `/assets/cards/${name}.webp`;

export const TABS = [['all', 'ყველა'], ['debit', 'სადებეტო'], ['credit', 'საკრედიტო'], ['premium', 'პრემიუმ'], ['business', 'ბიზნესი']];

export const cards = [
  { id: 'debit', group: 'debit', title: 'Mastercard სადებეტო ბარათი', fact: 'მომსახურება 10 ₾, ერთჯერადად', href: page('mastercard-debit-cards'), face: face('debit'), photo: picture('af68c1a2-6936-47cf-b3a4-623cc0889100') },
  { id: 'emigrants', group: 'debit', title: 'Mastercard სადებეტო ბარათი ემიგრანტებისთვის', fact: 'მიწოდება საქართველოში უფასოდ', href: page('mastercard-debit-card-for-emigrants'), face: face('red'), photo: picture('44d84df6-ab8e-4bc9-088e-2951f9b51b00') },
  { id: 'full', group: 'credit', title: 'Full Card', fact: 'ლიმიტი 10 000 ₾-მდე', href: page('credit-card'), face: face('full'), photo: picture('b758aa0b-23e1-46cc-6bbe-3acde1c84300') },
  { id: 'elite', group: 'premium', also: 'debit', title: 'Mastercard World Elite სადებეტო ბარათი', fact: 'უფასო ლაუნჯები, წელიწადში 10-ჯერ', href: page('MasterCard-World-Elite'), face: face('world-elite'), photo: picture('041609e5-446d-4599-db4b-cedcdc7aaa00') },
  { id: 'platinum', group: 'premium', also: 'debit', title: 'VISA პლატინუმ სადებეტო ბარათი', fact: 'ლაუნჯები და კონსიერჟ სერვისი', href: page('visa-platinum-card'), face: face('platinum'), photo: picture('be55431d-661a-4f2d-6961-8026e55a9700') },
  { id: 'elite-credit', group: 'premium', also: 'credit', title: 'Mastercard World Elite საკრედიტო ბარათი', fact: 'ლიმიტი 25 000 ₾-მდე', href: page('credit-card-mastercard'), face: face('world-elite-credit'), photo: picture('e1eb5bfe-c3a3-4296-87c4-159ef74f8e00') },
  { id: 'universal', group: 'debit', title: 'Mastercard უნივერსალი', fact: 'მომსახურების საკომისიოს გარეშე', href: page('mastercard-universal'), face: face('universal'), photo: picture('efafaba9-60e0-4011-c67d-349abbf1ac00') },
  { id: 'expats', group: 'debit', title: 'Mastercard სადებეტო ბარათი ექსპატებისთვის', fact: 'უსახელო ბარათი ადგილზე, მომენტალურად', href: page('mastercard-debit-card-for-expats'), face: face('red'), photo: picture('91b02d2e-751d-442b-360d-0d2d7ac45100') },
  { id: 'business', group: 'business', title: 'VISA ბიზნეს ბარათი', fact: '20% ქეშბექი ციფრულ რეკლამაზე', href: page('visa-business-card'), face: face('business'), photo: picture('77e5913a-1314-41ae-cff0-968da27c7800') },
];

// In the grid: the card itself on a gray tile (New), or the bank's pictures of it (Bank's), in DialKit
export const PHOTOS = Object.fromEntries(cards.map(({ id, face: src }) => [id, { src, cutout: 'card' }]));
