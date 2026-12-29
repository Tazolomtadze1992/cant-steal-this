'use client';

// Review only: the looks of the homepage's product cards, the names are in looks.mjs. Each is a component of its own.
import { L6, L6C, L7 } from './Light';
import { L18 } from './Corners';

const LOOKS = { l6: L6, l6c: L6C, l7: L7, l18: L18 };

export default function Bento({ look, onLoan }) {
  const Look = LOOKS[look];
  return <div data-look={look}><Look onLoan={onLoan} /></div>;
}
