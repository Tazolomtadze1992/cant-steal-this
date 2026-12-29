// "პროდუქტები და სერვისები" as eight cards (Tazo's picture, 26 Dec 2026). `look`: 'white', flat on the section's gray band; 'gray', flat on the
// white page. The whole card is the link. The icon moves once when the pointer is anywhere on the card (LiveIcon).
import LiveIcon from '../../components/LiveIcon';
import { external } from '../emigrants/range/range-data.mjs';
import s from './product-cards.module.css';

// `even`: all cards are the same width, for a list that fills its rows (/expats). A link inside the page stays in its tab.
// `icons`: 'line', or 'tiles', solid white on a coral tile (Tazo's Monzo picture).
export default function ProductCards({ items, look, icons, even }) {
  return <ul className={s.cards} data-look={look} data-icons={icons} data-even={even || undefined}>{items.map(p => <li key={p.id}><a data-cell href={p.href} {...(p.href.startsWith('http') ? external : {})}>
    {icons === 'tiles' ? <span className={s.tile}><LiveIcon kind={p.icon} size={24} solid /></span> : <LiveIcon kind={p.icon} size={24} soft />}
    <h3>{p.title}</h3>
    <p>{p.description}</p>
  </a></li>)}</ul>;
}
