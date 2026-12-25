'use client';

// Which page's research is shown. It stands in the empty edge above every screen, so it covers no title or picture.
// The rows are links; the panel is the site's own menu (components/Menu.jsx).
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Caret } from '../../components/icons';
import Menu, { MenuRow } from '../../components/Menu';
import { RESEARCH } from './research-pages.mjs';
import s from './research.module.css';

export default function PagePicker() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [keys, setKeys] = useState(false); // opened or closed from the keyboard: no motion
  const box = useRef(null);
  const now = RESEARCH.find(page => page.href === path) ?? RESEARCH[0];

  useEffect(() => {
    if (!open) return;
    const outside = e => { if (!box.current.contains(e.target)) { setKeys(false); setOpen(false); } };
    addEventListener('pointerdown', outside);
    return () => removeEventListener('pointerdown', outside);
  }, [open]);

  function onKeyDown(e) {
    if (e.key === 'Escape' && open) {
      setKeys(true); setOpen(false);
      box.current.querySelector('button').focus();
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const links = [...box.current.querySelectorAll('a')], at = links.indexOf(document.activeElement);
    if (!open) { setKeys(true); setOpen(true); }
    // the links can take the focus only once the panel is drawn open
    requestAnimationFrame(() => links[at < 0 ? RESEARCH.indexOf(now) : (at + step + links.length) % links.length].focus());
  }

  return <nav ref={box} className={s.picker} aria-label="კვლევა" onKeyDown={onKeyDown} onBlur={e => { if (e.relatedTarget && !box.current.contains(e.relatedTarget)) setOpen(false); }}>
    <button type="button" aria-expanded={open} aria-controls="research-pages" onClick={e => { setKeys(e.detail === 0); setOpen(!open); }}>{now.label}<Caret down /></button>
    <Menu id="research-pages" className={s.pages} open={open} keys={keys}>
      {RESEARCH.map(page => <Link key={page.href} href={page.href} aria-current={page === now ? 'page' : undefined} onClick={e => { setOpen(false); if (e.detail === 0) box.current.querySelector('button').focus(); }}><MenuRow on={page === now}>{page.label}</MenuRow></Link>)}
    </Menu>
  </nav>;
}
