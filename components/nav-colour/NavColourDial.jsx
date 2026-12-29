'use client';

// The DialKit switch for the menu bar's colour (NavColourPanel.jsx), in the browser only. Its styles come with app/layout.jsx, for the pages without a footer too.
import dynamic from 'next/dynamic';

const NavColourPanel = dynamic(() => import('./NavColourPanel'), { ssr: false });
export default function NavColourDial() { return <NavColourPanel />; }
