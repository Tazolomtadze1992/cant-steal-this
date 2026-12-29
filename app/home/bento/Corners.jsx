'use client';

// Review only: look 18, 26 Dec 2026, asked for after the bento research (ui-review/bento-colour). As in Apple's watchOS 10 bento the two strong cards
// stand in opposite corners, the red bank card top left and one flat coral card bottom right, with light ground and one photo between them.
import Iphone from './Iphone';
import Five, { Bank, Globe, Photo } from './parts';
import light from './light.module.css';
import s from './corners.module.css';

// One price cut into four, the number cut with it. An example inside the shops' own terms: 0%, and two of the partner shops split into 4 months.
const PRICE = '1 200 ₾', PARTS = 4, EACH = '300 ₾';
const Split = () => <span className={s.split}>
  <span className={s.slab}>{Array.from({ length: PARTS }, (_, i) => <span key={i} className={s.slice} style={{ '--i': i }}><b>{PRICE}</b></span>)}</span>
  <span className={s.each}>{PARTS} × {EACH}</span>
</span>;

// Unsplash, unsplash.com/photos/bqUZEAeWuok. Mirrored: the hand comes from the right and the name stands on the light wall.
const KEYS = 'https://images.unsplash.com/photo-1741156386380-0236c72eb6f9?w=1400&q=78&auto=format&fit=crop';

export const L18 = p => <Five {...p} className={`${light.light} ${light.plain} ${light.over} ${s.look}`} order={['card', 'loan', 'transfer', 'mortgage', 'dayavi']}
  art={{ card: () => <Bank face="red" />, loan: () => <Iphone />, transfer: () => <Globe />, mortgage: () => <Photo src={KEYS} at="var(--keys) 40%" className={s.keys} />, dayavi: () => <Split /> }} />;
