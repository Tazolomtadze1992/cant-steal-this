'use client';

// /expats is in English; ?lang=ka is the same page in Georgian (29 Dec 2026). The header's language button goes from one to the other.
import { LangProvider } from '../../../components/lang';
import words from './words-en.mjs';

const OTHER = {
  en: { href: '/expats?lang=ka', short: 'KA', name: 'ქართული', lang: 'ka' },
  ka: { href: '/expats', short: 'EN', name: 'English', lang: 'en' },
};

export default function ExpatsLang({ lang, children }) {
  return <LangProvider lang={lang} words={words} other={OTHER[lang]}>{children}</LangProvider>;
}
