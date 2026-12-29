// The rows of "პროდუქტები და სერვისები" (25 Dec 2026): the four groups of /emigrants (../emigrants/range/range-data.mjs), for everyone.
// The loans have the homepage's own pages and rates (loan-terms.mjs); the deposits are the same for all. A loan's rate is never shown
// without its effective one.
import { products } from '../emigrants/emigrants-data.mjs';
import { sets } from '../emigrants/range/range-data.mjs';
import { loanTerms } from './loan-terms.mjs';
import { rowPhotos } from './products-photos.mjs';

export const ALL_SERVICES = 'https://credobank.ge/services';
const percent = v => `${String(v).replace('.', ',')}%`;
const forAll = ({ href, rate, effective }) => ({ href, number: percent(rate), note: `ლარში, ეფექტური ${percent(effective)}-დან` });
export const productGroups = sets.map(g => ({ ...g, items: g.items.map(p => ({ ...p, photo: rowPhotos[p.id] ?? p.photo, href: p.href.split('?')[0], ...(loanTerms[p.id] && forAll(loanTerms[p.id])) })) }));

// The same as eight cards (ProductCards.jsx): the products of /emigrants with their icons and texts, but for everyone
const FOR_ALL = { binoteka: 'შეიძინე უძრავი ქონება შენზე მორგებული პირობებით.' };
export const productCards = products.map(p => ({ ...p, description: FOR_ALL[p.id] ?? p.description, href: p.href.split('?')[0] }));

// Where the bento's card about money transfers leads, the same page as their row's
export const TRANSFERS = productGroups.flatMap(g => g.items).find(p => p.id === 'remittances').href;
