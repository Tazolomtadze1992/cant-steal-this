'use client';

// Loans, deposits and the other products as one section. Bentos.jsx draws it: five cards, 7C "One object" is the page's own.
// The rest are still in DialKit, Section 4: its two other looks, "In the app" (InTheApp.jsx, also with transfers as a third
// card), "Five by name" (Five.jsx) and "Rows that open" (Open.jsx), which the homepage has too.
import { useContext } from 'react';
import MoreLink from '../../../components/MoreLink';
import SectionHeading from '../../../components/SectionHeading';
import { ALL_SERVICES_URL } from '../emigrants-data.mjs';
import { RangeLook } from '../grid/looks';
import Bentos from './Bentos';
import Five from './Five';
import InTheApp from './InTheApp';
import Open from './Open';

const OLDER = ['app', 'transfers'];

export default function Range({ className }) {
  const look = useContext(RangeLook);
  return <section className={className} id="products" aria-labelledby="products-heading">
    <SectionHeading id="products-heading" title="პროდუქტები და სერვისები"><MoreLink href={ALL_SERVICES_URL}>ყველა სერვისი</MoreLink></SectionHeading>
    {look === 'open' ? <Open /> : look === 'five' ? <Five /> : OLDER.includes(look) ? <InTheApp transfers={look === 'transfers'} /> : <Bentos look={look} />}
  </section>;
}
