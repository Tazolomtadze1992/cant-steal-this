// Is a centre open now, in Tbilisi's time and by its usual hours. Public holidays are not known here.
import { useEffect, useState } from 'react';
import { HOURS } from './branches-data.mjs';

const DAY = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const NAMES = ['კვირას', 'ორშაბათს', 'სამშაბათს', 'ოთხშაბათს', 'ხუთშაბათს', 'პარასკევს', 'შაბათს'];
const minutes = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

function read() {
  const at = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tbilisi', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(p => [p.type, p.value]));
  return { day: DAY[at.weekday], minute: Number(at.hour) * 60 + Number(at.minute) };
}

// null until the page is in the browser, so the server's page and the first one here are the same
export function useTbilisi() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const tick = () => setNow(read());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return now;
}

const DAYS_EN = ['on Sunday', 'on Monday', 'on Tuesday', 'on Wednesday', 'on Thursday', 'on Friday', 'on Saturday'];

// `t`: from useLang
export function openText(kind, { day, minute }, t = ka => ka) {
  const { days } = HOURS[kind], today = days[day];
  if (today && minute >= minutes(today[0]) && minute < minutes(today[1])) return { open: true, text: t(`ახლა ღიაა, ${today[1]}-მდე`, `Open now, until ${today[1]}`) };
  if (today && minute < minutes(today[0])) return { text: t(`დაკეტილია, გაიხსნება ${today[0]}-ზე`, `Closed, opens at ${today[0]}`) };
  const next = [1, 2, 3, 4, 5, 6, 7].find(k => days[(day + k) % 7]), to = (day + next) % 7;
  return { text: t(`დაკეტილია, გაიხსნება ${next === 1 ? 'ხვალ' : NAMES[to]} ${days[to][0]}-ზე`, `Closed, opens ${next === 1 ? 'tomorrow' : DAYS_EN[to]} at ${days[to][0]}`) };
}
