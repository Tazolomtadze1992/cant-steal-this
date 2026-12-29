'use client';

// A test for the bosses (Tazo, 25 Dec 2026): a video in the hero, as Hash Bank, Monzo and Lunar have it. The page opens with it inside the page's width since 29 Dec 2026; edge to edge and without it are
// switched in DialKit (HeroPanel.jsx). While it is on, the banner with the promotions stands in the offers section.
// The words are the bank's own, from the description of credobank.ge, until marketing writes the message.
// The film: nine free Pexels clips, hard cuts of about 1.8 seconds, different people and places as Monzo and Hash Bank do it (Tazo, 26 Dec 2026): 13066733 Tbilisi, 7205261 just moved in,
// 5404707 her own shop, 6149761 the grandson, 8552775 the road, 6829867 on her phone, 8779788 dancing, 8188108 dad and son, 5617143 everyone at the table. The shop and the table are mirrored,
// so people stand on the right, clear of the words; phones have a tall cut of their own. A stand-in: the bank's own shoot takes its place.
import { useEffect, useRef } from 'react';
import Button from '../../components/Button';
import v from './hero-video.module.css';

// inside: a rounded block in the page's width, as Monzo and Hash Bank have it; without it the film goes edge to edge
export default function HeroVideo({ inside = false }) {
  const film = useRef(null);
  // It plays while it is in view; no pause button (Tazo, 26 Dec 2026). Whoever asked their computer for less motion sees the first picture, still
  useEffect(() => {
    const video = film.current, still = matchMedia('(prefers-reduced-motion: reduce)'), phone = matchMedia('(max-width:640px)');
    let inView = false;
    const play = () => { if (inView && !still.matches) video.play().catch(() => {}); else video.pause(); };
    const seen = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; play(); });
    // The browser picks a <source> once: when the window passes the phone width, it has to pick again
    const recut = () => { video.load(); play(); };
    seen.observe(video);
    still.addEventListener('change', play);
    phone.addEventListener('change', recut);
    return () => { seen.disconnect(); still.removeEventListener('change', play); phone.removeEventListener('change', recut); video.pause(); };
  }, []);
  return <section className={v.hero} data-inside={inside ? '' : undefined} aria-labelledby="hero-title">
    <picture className={v.still}><source media="(max-width:640px)" srcSet="/assets/home/hero-film-tall.webp" /><img src="/assets/home/hero-film.webp" alt="" width="1920" height="1080" fetchPriority="high" /></picture>
    <video ref={film} className={v.film} width="1920" height="1080" muted loop playsInline preload="metadata" tabIndex={-1} aria-hidden="true">
      <source media="(max-width:640px)" src="/assets/home/hero-film-tall.mp4" type="video/mp4" /><source src="/assets/home/hero-film.mp4" type="video/mp4" />
    </video>
    <div className={v.inner}>
      <div className={v.words}>
        <h1 id="hero-title">შენი საიმედო ფინანსური პარტნიორი</h1>
        <p>დაზოგე დრო და მართე ფინანსები კომფორტულად, სადაც არ უნდა იყო.</p>
        <Button className={v.action} href="https://onelink.to/mycredo">გადმოწერე მობაილბანკი</Button>
      </div>
    </div>
  </section>;
}
