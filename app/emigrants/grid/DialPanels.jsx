'use client';

// DialKit on /emigrants: what is still open on the page (VersionPanel.jsx). The buttons' test (../buttons) and the layouts of the last two sections
// are put away; /emigrants?dials=all brings them back. Shift + G and Shift + F work with or without them.
import { DialRoot } from 'dialkit';
import 'dialkit/styles.css';
import { useState } from 'react';
import DialTips from '../../../components/DialTips';
import ButtonPanel from '../buttons/ButtonPanel';
import ColumnsView from './ColumnsView';
import { TIPS } from './dial-tips.mjs';
import LayoutPanel from './LayoutPanel';
import { readLink } from './share-link.mjs';
import SpacingView from './SpacingView';
import VersionPanel from './VersionPanel';

export default function DialPanels({ onNavigation, onTransfers, onRange, onSteps, onGround, onButtons }) {
  useState(readLink); // once, before the panels below look for their saved picks
  // loaded in the browser only (Dials.jsx), so the address is there
  const all = new URLSearchParams(location.search).get('dials') === 'all';
  return <>
    <VersionPanel onNavigation={onNavigation} onTransfers={onTransfers} onRange={onRange} onSteps={onSteps} onGround={onGround} />
    {all && <><ButtonPanel onButtons={onButtons} /><LayoutPanel /></>}
    <ColumnsView />
    <SpacingView />
    {/* Every DialRoot of the site is without `productionEnabled`: the panels show with `npm run dev` only, never on the live site (25 Dec 2026) */}
    <DialRoot position="bottom-right" theme="light" />
    <DialTips tips={TIPS} />
  </>;
}
