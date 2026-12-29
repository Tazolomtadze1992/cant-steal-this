'use client';

// Review only: the looks of the homepage's product cards, the names are in looks.mjs. Each is a component of its own.
import { L6, L61, L62, L63, L64, L65, L66, L6C, L7 } from './Light';
import { L18 } from './Corners';

const LOOKS = { l6: L6, l6c: L6C, l61: L61, l62: L62, l63: L63, l64: L64, l65: L65, l66: L66, l7: L7, l18: L18 };

export default function Bento({ look, loan, onLoan }) {
  const Look = LOOKS[look];
  return <div data-look={look}><Look loan={loan} onLoan={onLoan} /></div>;
}
