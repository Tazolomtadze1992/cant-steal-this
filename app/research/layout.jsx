// What every research page has: the choice of page, the presenter's keys, the DialKit panel. A page is only its screens, one <section> each.
// None is linked from the site, and all are kept out of search.
import Keys from './Keys';
import PagePicker from './PagePicker';
import TypeDial from './TypeDial';
import s from './research.module.css';

export const metadata = { robots: { index: false, follow: false } };

export default function ResearchLayout({ children }) {
  return <main className={s.page}>
    <PagePicker />
    <Keys />
    <TypeDial />
    {children}
  </main>;
}
