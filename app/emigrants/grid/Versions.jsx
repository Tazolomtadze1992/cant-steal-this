'use client';

// Holds what DialKit picks for the page (looks.jsx, VersionPanel.jsx), and the buttons being tried (../buttons).
import { useState } from 'react';
import Buttons from '../buttons/Buttons';
import Dials from './Dials';
import { CalculatorGround, NavigationLook, RangeLook, StepsGround, TransfersShown } from './looks';

export default function Versions({ children }) {
  const [navigation, setNavigation] = useState('ours');
  const [transfers, setTransfers] = useState(false);
  const [range, setRange] = useState('object');
  const [ground, setGround] = useState('white');
  const [steps, setSteps] = useState('monzo');
  const [buttons, setButtons] = useState({ look: null, colour: 'var(--blue-500)', tray: true });
  return <NavigationLook value={navigation}><TransfersShown value={transfers}><RangeLook value={range}>
    <StepsGround value={steps}><CalculatorGround value={ground}><Buttons {...buttons}>{children}</Buttons></CalculatorGround></StepsGround>
    <Dials onNavigation={setNavigation} onTransfers={setTransfers} onRange={setRange} onSteps={setSteps} onGround={setGround} onButtons={setButtons} />
  </RangeLook></TransfersShown></NavigationLook>;
}
