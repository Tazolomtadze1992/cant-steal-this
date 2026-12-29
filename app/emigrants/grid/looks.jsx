'use client';

// What is still being tried on the page, picked in DialKit (VersionPanel.jsx). Once one is picked, its context goes away.
// The page's older designs, the Swiss grid and the one before it, were removed on 25 Dec 2026; they are in git at 4a4aab2.
import { createContext } from 'react';

// The navigation over the page: 'ours', 'line', 'plate', 'strip' or 'pills' (Header.jsx)
export const NavigationLook = createContext('ours');

// Transfers and currency rates are off unless DialKit turns them on (his ask, 23 Dec 2026)
export const TransfersShown = createContext(false);

// The three steps: 'white', on the page; 'block', the same layout in a light gray block; 'monzo', the title over the steps and the picture
// and the picked step on a white card, as Monzo has its own (Tazo sent it and made it the default, 26 Dec 2026). ../steps/Steps.jsx
export const StepsGround = createContext('monzo');

// What the calculator stands on: 'white', the page; 'card', a light gray block with the white card in it; 'flat', the gray block alone.
// Asked for by Tazo after Monzo, which mixes open sections with ones in a block (26 Dec 2026). ../calculators/CalculatorSection.jsx
export const CalculatorGround = createContext('white');

// Products and services: 'object', five cards with one real thing each. The others are still being tried (../range/Range.jsx)
export const RangeLook = createContext('object');
