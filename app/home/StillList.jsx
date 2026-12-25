'use client';

// "პროდუქტები და სერვისები" as a still list (25 Dec 2026), a try beside the rows that open (../emigrants/range/Open.jsx, DialKit: Products).
// There a panel closes above the title you press, so either the title or the whole page has to move by its height. Here the titles
// never move: they stand on the left, and only the photo and the products beside them change, at once. On a phone they are tabs.
// All the panels lie in one place, so the tallest one gives the height and nothing under the section moves either.
import { useRef, useState } from 'react';
import SectionTabs from '../../components/SectionTabs';
import { Tabs, useTabKeys } from '../../components/Switch';
import { Answering } from '../emigrants/range/Open';
import t from '../emigrants/sections/tab-frame.module.css';
import { useCentred } from '../emigrants/sections/use-glide';
import s from './still-list.module.css';

const LABEL = 'პროდუქტების ჯგუფი';

export default function StillList({ groups }) {
  const [on, setOn] = useState(groups[0].id), row = useRef(null);
  const tabs = groups.map(g => ({ id: g.id, label: g.title }));
  const keys = useTabKeys(tabs, on, setOn, true);
  useCentred(row, on);
  return <div className={s.look}>
    <div className={s.list} role="tablist" aria-orientation="vertical" aria-label={LABEL} {...keys}><Tabs tabs={tabs} value={on} onChange={setOn} id="products-list" look={s.title} /></div>
    <div ref={row} className={`${s.tabs} ${t.long}`}><SectionTabs tabs={tabs} value={on} onChange={setOn} id="products-tabs" label={LABEL} /></div>
    <div className={s.panels}>{groups.map(g => <div key={g.id} className={s.panel} id={`products-list-${g.id}-panel`} role="tabpanel" aria-label={g.title} data-on={g.id === on || undefined} inert={g.id !== on}>
      <Answering items={g.items} />
    </div>)}</div>
  </div>;
}
