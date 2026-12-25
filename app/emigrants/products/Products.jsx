'use client';

// A product as a cell of the grid with plus marks. /emigrants has its products another way now (../range); /design-system keeps this one.
import LiveIcon from '../../../components/LiveIcon';
import { Arrow } from '../../../components/icons';
import { Corners } from '../grid/SwissGrid';
import g from '../grid/swiss-grid.module.css';

const external = { target: '_blank', rel: 'noreferrer' };

// One product: the whole cell is the link to its page. data-cell: the icon moves when the pointer is anywhere in it (LiveIcon).
export const ProductCell = ({ product: item }) => <a className={`${g.product} ${g.cell} ${g.live}`} data-cell href={item.href} {...external}>
  <LiveIcon kind={item.icon} size={24} />
  <h3>{item.title}</h3>
  <p>{item.description}</p>
  {/* only on a phone, in the new version: there is no hover to say it is a link */}
  <span className={g.go}><Arrow size={20} /></span>
  <Corners />
</a>;
