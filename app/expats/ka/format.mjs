// Numbers as the page's language writes them: 10 000 and 6 200,00, 20,4% in Georgian, 10,000 and 6,200.00, 20.4% in English
export const money = (value, decimals = 0, lang = 'ka') => {
  const text = new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value);
  return lang === 'en' ? text : text.replace(/,/g, '\u00a0').replace('.', ',');
};
export const percent = (rate, lang = 'ka') => { const text = (rate * 100).toFixed(1).replace(/\.0$/, ''); return `${lang === 'en' ? text : text.replace('.', ',')}%`; };
