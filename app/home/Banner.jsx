'use client';

// The homepage's banner: several promotions, one at a time. It turns by itself, and waits for whoever is reading (useAuto).
// Three ways to turn it, switched in DialKit until one is picked (24 Dec 2026). In all of them the block, the button and the controls
// stand still, and the words and the photo change in place: `before` has two arrows, `bog` and `pile` also dots with a timer, and
// in `pile` the photo changes in its own way.
import { useMemo } from 'react';
import Button from '../../components/Button';
import { Caret } from '../../components/icons';
import { useLang } from '../../components/lang';
import D from '../promotions/promo-bank.json';
import { endText, timing, useNow } from '../promotions/promo-card';
import { BANNER_FIRST } from './banner-first.mjs';
import { SLIDES } from './banner-slides.mjs';
import Pile, { usePile } from './BannerPile';
import { useAuto, useSwipe, useTurn } from './use-turn';
import { useWords } from './use-words';
import b from './banner.module.css';

// A percent and the hyphen after it stay on one line
const joined = title => title.replaceAll('%-', '%\u2011');

function useSlides(list) {
  const now = useNow();
  return useMemo(() => list.flatMap(slide => {
    if (!slide.offer) return [slide];
    const offer = D.offers.find(o => o.id === slide.offer), t = offer && timing(offer, now);
    return !offer || t.state === 'done' ? [] : [{ ...slide, title: joined(slide.title ?? offer.title), text: slide.text ?? endText(offer, t), href: slide.href ?? `/promotions#offer-${offer.id}` }];
  }), [list, now]);
}

const Photo = ({ photo, first }) => <img className={b.photo} src={photo.src} alt={photo.alt} style={photo.at && { objectPosition: photo.at }} fetchPriority={first ? 'high' : 'low'} draggable={false} />;
const Words = ({ slide, main }) => { const Title = main ? 'h1' : 'h2'; return <><Title>{slide.title}</Title><p>{slide.text}</p></>; };
// All the texts lie on one place, so it is as high as the longest and the button under it never moves
function Texts({ slides, turn, look, inside }) {
  const box = useWords(turn, look);
  return <div ref={box} className={b.texts}>{slides.map((slide, i) => <div key={slide.id} className={b.text} data-on={i === turn.active || undefined} aria-hidden={i !== turn.active}><Words slide={slide} main={!i && !inside} /></div>)}</div>;
}
const More = ({ slide }) => { const { t } = useLang(), more = t('გაიგე მეტი', 'Learn more'); return <Button className={b.action} href={slide.href} aria-label={`${more}: ${slide.title}`}>{more}</Button>; };

const Pair = ({ turn }) => { const { t } = useLang(); return <div className={b.pair}>
  <button type="button" aria-label={t('წინა', 'Previous')} onClick={e => turn.go(turn.at.current - 1, e.detail === 0)}><Caret back /></button>
  <button type="button" aria-label={t('შემდეგი', 'Next')} onClick={e => turn.go(turn.at.current + 1, e.detail === 0)}><Caret /></button>
</div>; };
// The dot of the promotion in view is a bar that fills up until the next one (useAuto)
const Dots = ({ slides, turn }) => <div className={b.dots}>{slides.map((slide, i) => <button type="button" key={slide.id} aria-label={`${i + 1}: ${slide.title}`} aria-current={i === turn.active || undefined} onClick={e => turn.go(i, e.detail === 0)}><span>{i === turn.active && <i data-fill="" />}</span></button>)}</div>;

// The block around the photo, the same in every look
const Block = ({ slides, turn, look, inside, link, swipe, box, children }) => <>
  <div ref={box} className={b.block} data-instant={turn.instant || undefined}>
    <div className={b.words} {...swipe}><Texts {...{ slides, turn, look, inside }} />{link ? <div className={b.actions}><More slide={slides[turn.active]} />{link}</div> : <More slide={slides[turn.active]} />}</div>
    <div className={b.picture}>{children}</div>
    {look !== 'before' && <Dots slides={slides} turn={turn} />}
    <Pair turn={turn} />
  </div>
  <p className={b.said} aria-live="polite">{turn.turned && `${turn.active + 1} / ${slides.length}: ${slides[turn.active].title}`}</p>
</>;

function InPlace({ slides, look, ...rest }) {
  const turn = useTurn(slides.length), swipe = useSwipe(step => turn.go(turn.at.current + step));
  const box = useAuto(turn, slides.length, look);
  return <Block {...rest} {...{ slides, look, swipe, box }} turn={{ ...turn, active: Math.min(turn.active, slides.length - 1) }}>
    <div className={b.frame}><div className={b.row} ref={turn.row} tabIndex={-1}>{slides.map((slide, i) => <Photo key={slide.id} photo={slide.photo} first={!i} />)}</div></div>
  </Block>;
}

function InPile({ slides, look, ...rest }) {
  const turn = usePile(slides), swipe = useSwipe(step => turn.go(turn.at.current + step));
  const box = useAuto(turn, slides.length, look);
  return <Block {...rest} {...{ slides, look, turn, swipe, box }}><Pile slides={slides} turn={turn} {...swipe} /></Block>;
}

// On another page it is a section among others (`inside`): its titles are h2, and it has no space of its own above. `link` stands beside the button.
export default function Banner({ look = BANNER_FIRST.look, slides: list = SLIDES, label = 'შეთავაზებები და პროდუქტები', inside, link }) {
  const { t } = useLang(), slides = useSlides(list), Look = look === 'pile' ? InPile : InPlace;
  return <section className={b.banner} data-look={look} aria-roledescription={t('კარუსელი', 'carousel')} data-inside={inside || undefined} aria-label={label}><Look {...{ slides, look, inside, link }} /></section>;
}
