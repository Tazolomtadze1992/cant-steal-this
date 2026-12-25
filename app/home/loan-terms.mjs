// The homepage's loans, for everyone: the calculator and the rows of "პროდუქტები და სერვისები" read them from here, so the two cannot differ.
// From each loan's page on credobank.ge ("პირობები" and its calculator), checked 25 December 2026; the bank confirms them before launch.
// All in lari. /emigrants has its own terms (../emigrants/emigrants-data.mjs).
const page = slug => `https://credobank.ge/products/${slug}`;
const upTo = n => Array.from({ length: n }, (_, i) => i + 1);

// `limits`: how much the bank lends. `years`: the lengths in the menu; `pledged`, only with property as security.
// `amount` and `months`: what the calculator opens with.
export const loanTerms = {
  mortgage: { href: page('mortgage-loan'), apply: 'https://lending.credo.ge/loans/mortgage',
    rate: 13.15, effective: 15.42, limits: [10000, 500000], years: upTo(15), amount: 150000, months: 120 },
  consumer: { href: page('consumer-loan'), apply: 'https://lending.credo.ge/loans/digital-loan?state=main-form',
    rate: 10.9, effective: 18.9, limits: [500, 40000], years: upTo(4), pledged: [7, 8, 9, 10], amount: 10000, months: 48 },
  credit: { href: page('loan-to-improve-your-credit-history'), apply: 'https://lending.credo.ge/loans/lsci-a?state=main-form',
    rate: 17, effective: 30.52, limits: [500, 40000], years: upTo(5), amount: 5000, months: 24 },
};
