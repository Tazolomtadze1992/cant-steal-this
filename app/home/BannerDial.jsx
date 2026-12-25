'use client';

// The banner's DialKit panel (BannerPanel.jsx), in the browser only.
import dynamic from 'next/dynamic';

const BannerPanel = dynamic(() => import('./BannerPanel'), { ssr: false });
export default function BannerDial(props) { return <BannerPanel {...props} />; }
