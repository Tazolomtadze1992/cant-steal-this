'use client';

import { useEffect, useRef } from 'react';
import { LOGO, RADIUS, TILE, TOP } from '../../lib/dayavi-slice-model.mjs';
import { BLUE, CORAL, LETTERS } from './dayavi-letters.mjs';

// The designer's logo. The cursor cuts it, the halves part and close again. With motion reduced it is just the logo.
export default function DayaviSliceLogo() {
  const root = useRef(null), canvas = useRef(null), logo = useRef(null);
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let engine = null, off = false;
    const start = async () => {
      engine?.dispose(); engine = null;
      if (calm.matches) return;
      const { createDayaviSlice } = await import('../../lib/dayavi-slice.mjs');
      if (!off && !calm.matches && !engine) engine = createDayaviSlice({ root: root.current, canvas: canvas.current, logo: logo.current });
    };
    start(); calm.addEventListener('change', start);
    return () => { off = true; calm.removeEventListener('change', start); engine?.dispose(); };
  }, []);
  return <div ref={root} className="dayavi-particle-art dayavi-slice-art" role="img" aria-label="და-ყა-ვის ლოგო">
    <div className="dayavi-particle-light" aria-hidden="true" />
    <svg ref={logo} className="dayavi-slice-logo" viewBox={`${LOGO.x} ${LOGO.y} ${LOGO.width} ${LOGO.height}`} aria-hidden="true">
      {[37.9, 228.07, 419.54].map((x, i) => <g key={x}>
        <rect x={x} y={TOP} width={TILE} height={TILE} rx={RADIUS} fill={i === 1 ? CORAL : BLUE} />
        {LETTERS[i].map(d => <path key={d} d={d} fill="#fff" />)}
      </g>)}
    </svg>
    <canvas ref={canvas} className="dayavi-particle-canvas" aria-hidden="true" />
  </div>;
}
