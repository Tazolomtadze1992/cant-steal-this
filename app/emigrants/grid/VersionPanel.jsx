'use client';

// What is still open on the page: its navigation, whether transfers and rates are on it, and the looks of the products.
import { useDialKit } from 'dialkit';
import { useEffect } from 'react';
import { FIRST, IDS, writeLink } from './share-link.mjs';

const saved = { persist: { storage: 'sessionStorage' } };
// Ours, one of three ways to mark its two levels, or the pills marketing asked for (Header.jsx, nav-looks.css)
const NAVIGATIONS = [{ value: 'ours', label: 'Ours' }, { value: 'line', label: '1 White line' }, { value: 'plate', label: '2 Soft plate' }, { value: 'strip', label: '3 Segments on top' }, { value: 'pills', label: '4 Pills' }];
const RANGE = [{ value: 'app', label: '6C In the app' }, { value: 'transfers', label: '6C + Transfers card' }, { value: 'five', label: '7 Five by name' }, { value: 'open', label: '4 Rows that open' },
  // the five cards in the ways other companies fill theirs (../range/Bentos.jsx), 25 Dec 2026
  { value: 'mix', label: '7A Mixed, like Qonto' },
  { value: 'photos', label: '7B Life photos, like Starling' },
  { value: 'object', label: '7C One object, like SumUp' },
];

export default function VersionPanel({ onNavigation, onTransfers, onRange }) {
  const { navigation } = useDialKit('Page', { navigation: { type: 'select', default: FIRST.page.navigation, options: NAVIGATIONS } }, { id: IDS.page, ...saved });
  const { transfers } = useDialKit('Section 3', { transfers: FIRST.transfers.transfers }, { id: IDS.transfers, ...saved });
  const { look } = useDialKit('Section 4', { look: { type: 'select', default: FIRST.range.look, options: RANGE } }, { id: IDS.range, ...saved });
  useEffect(() => { onNavigation(navigation); writeLink('page', { navigation }); }, [navigation, onNavigation]);
  useEffect(() => { onTransfers(transfers); writeLink('transfers', { transfers }); }, [transfers, onTransfers]);
  useEffect(() => { onRange(look); writeLink('range', { look }); }, [look, onRange]);
  return null;
}
