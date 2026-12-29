'use client';

// A page in two languages. The site is written in Georgian; a page that also has English (/expats) wraps itself in LangProvider, and the shared
// parts inside it ask useLang(). Without a provider everything is Georgian, as before.
//   const { t, data, lang } = useLang();
//   t('სახელი', 'First name')    the English stands beside the Georgian
//   t(item.label), data(list)    words that come from data are looked up in the page's own list (`words`: { Georgian: English })
//   other: where the header's language button leads: { href, short, name, lang }
import { createContext, useContext, useEffect, useMemo } from 'react';

const KA = { lang: 'ka', other: null, t: ka => ka, data: x => x };
const Lang = createContext(KA);
export const useLang = () => useContext(Lang);

const plain = x => Array.isArray(x) || Object.getPrototypeOf(x) === Object.prototype;
/** Words, and lists and objects of them, in English. The same list always gives the same answer, so it can stand in a hook's dependencies. */
function translator(words) {
  const kept = new WeakMap();
  return function data(x) {
    if (typeof x === 'string') return words[x] ?? x;
    if (!x || typeof x !== 'object' || !plain(x)) return x;
    if (!kept.has(x)) kept.set(x, Array.isArray(x) ? x.map(data) : Object.fromEntries(Object.entries(x).map(([key, value]) => [key, data(value)])));
    return kept.get(x);
  };
}

export function LangProvider({ lang, words, other, children }) {
  const value = useMemo(() => {
    if (lang !== 'en') return { ...KA, other };
    const data = translator(words);
    return { lang, other, data, t: (ka, en) => en ?? data(ka) };
  }, [lang, words, other]);
  // Windows and menus are drawn at the end of <body>, outside the page's own `lang`
  useEffect(() => {
    const html = document.documentElement, was = html.lang;
    html.lang = lang;
    return () => { html.lang = was; };
  }, [lang]);
  return <Lang.Provider value={value}>{children}</Lang.Provider>;
}
