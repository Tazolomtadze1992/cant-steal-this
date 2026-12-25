'use client';

import { useEffect, useRef } from 'react';
import { createLights, watchCard } from './lights.mjs';
import { CEILINGS, GLASS, GREEN, GROUND, HEDGE, HEIGHT, HOUSE, LAMPS, ROOMS, SRC, TREES, WIDTH } from './photo-villa.mjs';
import s from './house.module.css';

// Not quite 0: the browser then draws the lit rooms ahead, and the first hover does not stutter
const DARK = .002;
const share = (value, of) => `${value / of * 100}%`;
const Villa = props => <image href={SRC} width={WIDTH} height={HEIGHT} {...props} />;

// A real villa cut out on white. Each lit room is its own layer, so turning a lamp on only changes how visible that layer is.
export default function Photo() {
  const root = useRef(null), rooms = useRef([]);
  useEffect(() => {
    const art = root.current, stage = art.firstElementChild;
    const a = art.getBoundingClientRect(), b = stage.getBoundingClientRect();
    const points = ROOMS.map(({ at: [x, y] }) => ({ x: (b.left - a.left + x / WIDTH * b.width) / a.width, y: (b.top - a.top + y / HEIGHT * b.height) / a.height }));
    return watchCard(art, createLights({ points, draw: levels => levels.forEach((level, i) => { rooms.current[i].style.opacity = Math.max(level, DARK); }) }));
  }, []);
  return <div ref={root} className={s.art} data-house aria-hidden="true">
    <div className={s.villa}>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        <defs>
          <clipPath id="villa-house"><path clipRule="evenodd" d={HOUSE} /></clipPath>
          <clipPath id="villa-ceilings"><path d={CEILINGS} /></clipPath>
          <clipPath id="villa-green">{GREEN.map(points => <polygon key={points} points={points} />)}</clipPath>
          <clipPath id="villa-hedge">{HEDGE.map(points => <polygon key={points} points={points} />)}</clipPath>
          <clipPath id="villa-trees"><path d={TREES} /></clipPath>
          <clipPath id="villa-all"><path clipRule="evenodd" d={HOUSE} /><path d={GROUND} /></clipPath>
          <filter id="villa-off" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values=".1" />
            <feComponentTransfer><feFuncR type="table" tableValues=".02 .42 .81 .98 1" /><feFuncG type="table" tableValues=".04 .435 .83 .985 1" /><feFuncB type="table" tableValues=".06 .46 .86 1 1" /></feComponentTransfer>
          </filter>
          <filter id="villa-on" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values=".58" />
            <feComponentTransfer><feFuncR type="table" tableValues="0 .46 .88 1 1" /><feFuncG type="table" tableValues="0 .405 .8 .96 1" /><feFuncB type="table" tableValues="0 .34 .7 .9 1" /></feComponentTransfer>
          </filter>
          <filter id="villa-garden" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values=".6" /><feComponentTransfer><feFuncR type="linear" slope="1.7" /><feFuncG type="linear" slope="1.7" /><feFuncB type="linear" slope="1.9" /></feComponentTransfer>
          </filter>
          {/* One green for the whole hedge, so no lamp light is left in it */}
          <filter id="villa-dusk" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB"><feColorMatrix values=".3 .5 .1 0 .02  .4 .68 .14 0 .04  .28 .46 .1 0 .03  0 0 0 1 0" /></filter>
          <filter id="villa-blur" x="-.5" y="-.5" width="2" height="2"><feGaussianBlur stdDeviation="9" /></filter>
          <filter id="villa-edge" x="-.1" y="-.1" width="1.2" height="1.2"><feGaussianBlur stdDeviation="3" /></filter>
          <filter id="villa-spill" x="-.5" y="-1" width="2" height="3"><feGaussianBlur stdDeviation="26" /></filter>
          {/* Dark leaves stay, the lighter sky behind them goes */}
          <filter id="villa-leaves" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB"><feColorMatrix values="1.1 0 0 0 .3  0 1.1 0 0 .36  0 0 1.1 0 .34  -4 -4 -4 0 3.1" /></filter>
          {LAMPS.map(({ id, cx, cy, rx, ry }) => <mask key={id} id={`villa-lamp-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={HEIGHT}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff" filter="url(#villa-blur)" /></mask>)}
          <linearGradient id="villa-glass" x2=".3" y2="1"><stop stopColor="oklch(.72 .035 232.09)" /><stop offset=".5" stopColor="oklch(.5 .045 232.09)" /><stop offset="1" stopColor="oklch(.38 .045 232.09)" /></linearGradient>
        </defs>
        <g clipPath="url(#villa-trees)"><Villa filter="url(#villa-leaves)" /></g>
        <g clipPath="url(#villa-all)">
          <Villa filter="url(#villa-off)" />
          {GLASS.map(points => <polygon key={points} className={s.glass} points={points} fill="url(#villa-glass)" />)}
          <g clipPath="url(#villa-hedge)">
            <Villa filter="url(#villa-dusk)" />
            {LAMPS.map(({ id, dx, dy }) => <g key={id} mask={`url(#villa-lamp-${id})`}><Villa x={dx} y={dy} filter="url(#villa-dusk)" /></g>)}
          </g>
          <g clipPath="url(#villa-green)">
            <Villa filter="url(#villa-garden)" />
            {LAMPS.map(({ id, dx, dy }) => <g key={id} mask={`url(#villa-lamp-${id})`}><Villa x={dx} y={dy} filter="url(#villa-garden)" /></g>)}
          </g>
        </g>
      </svg>
      {ROOMS.map(({ id, box: [x, y, w, h], glass, glow }, i) => <svg key={id} ref={el => { rooms.current[i] = el; }} className={s.room} viewBox={`${x} ${y} ${w} ${h}`} style={{ left: share(x, WIDTH), top: share(y, HEIGHT), width: share(w, WIDTH), height: share(h, HEIGHT), opacity: i ? DARK : 1 }}>
        <mask id={`villa-room-${id}`} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}><polygon points={glass} fill="#fff" filter="url(#villa-edge)" />{glow && <g clipPath="url(#villa-ceilings)"><polygon points={glow} fill="#fff" filter="url(#villa-spill)" /></g>}</mask>
        <g clipPath="url(#villa-all)"><g mask={`url(#villa-room-${id})`}><Villa filter="url(#villa-on)" /></g></g>
      </svg>)}
    </div>
  </div>;
}
