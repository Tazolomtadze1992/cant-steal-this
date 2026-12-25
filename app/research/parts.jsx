// The parts of a screen, shared by all the research pages. Their styles are in research.module.css.
import s from './research.module.css';

export const BOG = 'საქართველოს ბანკი', TBC = 'თიბისი', CREDO = 'კრედო';

// `size` is the picture's own width and height, so nothing jumps while it loads
export function Shot({ name, from = 'homepage', file, alt, size, eager, className }) {
  return <figure className={[s.shot, className].filter(Boolean).join(' ')}>
    <img src={`/research/${from}/${file}.webp`} alt={alt} width={size[0]} height={size[1]} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    {name && <figcaption>{name}</figcaption>}
  </figure>;
}

// A whole phone view in a phone's shell, the proportions of the one in app/prototypes/mobile-menu. `bar` is the page's own colour at its top.
// The pictures are 393 × 798, what a phone shows of a page; BOG's chat button is hidden, its site draws it broken at that width.
export function Phone({ from = 'homepage', file, alt, bar }) {
  return <figure className={s.phone}>
    <div className={s.shell}><div className={s.display} style={{ background: bar }}>
      <img src={`/research/${from}/${file}.webp`} alt={alt} width={786} height={1596} loading="lazy" decoding="async" />
    </div></div>
  </figure>;
}

export function Head({ id, title }) {
  return <div className={s.head}><h2 id={id}>{title}</h2></div>;
}

// Whole pages at one scale, the longest first: [bank, file, size]
export function Lengths({ pages, from = 'homepage' }) {
  // the longest one decides how wide they may be, so that it fits the screen
  const tall = Math.max(...pages.map(([, , [w, h]]) => h / w));
  return <ul style={{ '--tall': tall.toFixed(3) }}>{pages.map(([name, file, size]) => <li key={file}>
    <Shot from={from} file={file} size={size} alt={`${name}, მთელი გვერდი`} />
    <p>{name}</p>
  </li>)}</ul>;
}

function Mark({ yes }) {
  return <svg viewBox="0 0 24 24" role="img" aria-label={yes ? 'აქვს' : 'არ აქვს'} data-yes={!!yes}><path d={yes ? 'M4.5 12.5 10 18 19.5 7' : 'm7 7 10 10M17 7 7 17'} /></svg>;
}

// What each page has: [what, BOG, TBC, ours]
export function Have({ rows }) {
  return <table>
    <thead><tr><td />{[BOG, TBC, CREDO].map(bank => <th key={bank} scope="col">{bank}</th>)}</tr></thead>
    <tbody>{rows.map(([what, ...banks]) => <tr key={what}><th scope="row">{what}</th>{banks.map((yes, i) => <td key={i}><Mark yes={yes} /></td>)}</tr>)}</tbody>
  </table>;
}
