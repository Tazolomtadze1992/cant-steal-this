'use client';

import { useEffect, useState } from 'react';
import OriginalSplitPlan from './split-versions/v1-plan';
import DayaviParticleLogo from './split-versions/v2-particle-logo';
import DayaviSliceLogo from './split-versions/v3-slice-logo';

export default function SplitPayment({ version }) {
  const [selected, setSelected] = useState(version || 'slice');
  useEffect(() => {
    if (version) { setSelected(version); return; }
    const requested = new URLSearchParams(window.location.search).get('dayavi');
    if (['original', 'particles', 'slice'].includes(requested)) setSelected(requested);
  }, [version]);
  return <div className="dayavi-artwork" data-dayavi-version={selected}>
    {selected === 'original' ? <OriginalSplitPlan /> : selected === 'particles' ? <DayaviParticleLogo /> : <DayaviSliceLogo />}
  </div>;
}
