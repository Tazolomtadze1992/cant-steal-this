// A loan or a deposit as a cell, three across, with a thin line between neighbours: one big rate, the effective one (or the other
// currencies) under it, then the amount, the length and the main benefit. No page has it since 25 Dec 2026, /emigrants shows the
// products another way (../range); /design-system keeps it.
import Actions from '../../../components/Actions';
import Button from '../../../components/Button';
import MoreLink from '../../../components/MoreLink';
import l from './loans-deposits.module.css';

export function LoanCell({ product: p }) {
  const [label, number, after] = p.main;
  return <div className={l.cell}>
    <h3 className={l.title}>{p.title}</h3>
    <p className={l.main}><span>{label}</span><b>{number}</b>{after && <small>{after}</small>}</p>
    <p className={l.second}>{p.second}</p>
    <ul className={l.facts}>{p.facts.map(fact => <li key={fact}>{fact}</li>)}</ul>
    <Actions className={l.actions}>
      <Button variant="secondary" href="/emigrants#calculators" aria-label={`გამოთვალე: ${p.title}`}>გამოთვალე</Button>
      <MoreLink plain href={p.href} aria-label={`გაიგე მეტი: ${p.title}`}>გაიგე მეტი</MoreLink>
    </Actions>
  </div>;
}

export const LoanList = ({ items }) => <ul className={l.list}>{items.map(p => <li key={p.id}><LoanCell product={p} /></li>)}</ul>;
