'use client';

// The page's DialKit panel (TypePanel.jsx), in the browser only. ?embed=1 leaves it out, for presenting.
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const TypePanel = dynamic(() => import('./TypePanel'), { ssr: false });
export default function TypeDial() {
  const [shown, setShown] = useState(false);
  useEffect(() => setShown(new URLSearchParams(location.search).get('embed') !== '1'), []);
  return shown && <TypePanel />;
}
