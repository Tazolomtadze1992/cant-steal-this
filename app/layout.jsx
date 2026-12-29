import './globals.css';
import '../components/nav-colour/nav-colour.css';
import './bento-hover.css';
import './card-ribbon.css';
import './navigation.css';
export const metadata = {
  title: 'კრედო ბანკი · Website redesign',
  description: 'Credo Bank homepage design prototype.'
};
export default function RootLayout({ children }) {
  return <html lang="ka" data-scroll-behavior="smooth" data-phone="new" data-bar="site" data-main-button="site" data-second="coral">
    <head>
      {/* the page is in Georgian, so its letters come first */}
      <link rel="preload" href="/assets/georgian.woff2" as="font" type="font/woff2" crossOrigin="anonymous" fetchPriority="high" />
      <link rel="preload" href="/assets/georgian-caps.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/assets/inter/InterVariable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    </head>
    {/* Extensions such as Grammarly write their own attributes on <body> before React starts. Only this tag's attributes are let off, not what is inside. */}
    <body suppressHydrationWarning>{children}</body>
  </html>;
}
