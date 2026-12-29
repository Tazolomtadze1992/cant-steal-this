'use client';

// The booking form's questions (Booking.jsx)
import { useId, useState, useSyncExternalStore } from 'react';
import Button from '../../../components/Button';
import Field, { FieldBox, FieldError } from '../../../components/Field';
import Flag from '../../../components/Flag';
import Select from '../../../components/Select';
import { RadioSwitch } from '../../../components/Switch';
import TickBox from '../../../components/TickBox';
import { Caret } from '../../../components/icons';
import { useLang } from '../../../components/lang';
import { PRIVACY_URL, countries as COUNTRIES, phoneCodes, topics as TOPICS } from '../emigrants-data.mjs';
import { clockCountry } from './clock-country.mjs';
import When, { fits, inTbilisi } from './When';
import f from './booking.module.css';

const same = list => list.map(x => [x, x]);
export const CHANNELS = [{ id: 'phone', label: 'ტელეფონი', by: 'ტელეფონით', en: 'by phone' }, { id: 'whatsapp', label: 'WhatsApp', by: 'WhatsApp-ზე', en: 'on WhatsApp' }, { id: 'telegram', label: 'Telegram', by: 'Telegram-ზე', en: 'on Telegram' }];
const OFFSETS = Array.from({ length: 27 }, (_, i) => i - 12);
const utcLabel = n => `UTC${n === 0 ? '' : n > 0 ? `+${n}` : `−${-n}`}`;

const never = () => () => {};
// The answers the form works with. The rest (name, number) stays in the fields themselves.
export function useBooking({ topics: asked = TOPICS, countries: lived = COUNTRIES } = {}) {
  const { data, lang } = useLang(), topics = data(asked), countries = data(lived);
  const [topic, setTopic] = useState('');
  const [countryId, setCountryId] = useState('');
  const [ownCode, setCodeId] = useState(''); // the phone's own country, once it is picked in the phone field
  const here = useSyncExternalStore(never, clockCountry, () => 'ge'); // the server doesn't know it
  const [offset, setOffset] = useState(2);
  const [channel, setChannel] = useState('phone');
  const [day, setDay] = useState(null);
  const [from, setFrom] = useState('');
  const country = countries.find(c => c.id === countryId);
  const utc = country ? country.utc ?? offset : undefined;
  // Another country after the hour: if the bankers don't work then, the hour is asked again
  const lost = Boolean(country && from) && !fits(day, from, utc);
  return {
    topics, countries, topic, setTopic, countryId, setCountryId, codeId: ownCode || (phoneCodes.some(c => c.id === countryId) ? countryId : here), setCodeId, offset, setOffset, channel, setChannel, day, from: lost ? '' : from, lost, country, utc,
    setWhen: (day, time) => { setDay(day); setFrom(time); },
    tbilisi: country && from && !lost ? inTbilisi(day, from, utc, lang) : '',
  };
}

// A field for a set of radios
function Choice({ label, children }) {
  const id = useId();
  return <Field as="div" role="radiogroup" labelId={id} aria-labelledby={id} label={label}>{children}</Field>;
}
export const Name = () => { const { t } = useLang(); return <Field label={t('სახელი', 'First name')} error={t('ჩაწერე სახელი', 'Enter your first name')}>{described => <input name="name" autoComplete="given-name" required placeholder=" " {...described} />}</Field>; };
export const Surname = () => { const { t } = useLang(); return <Field label={t('გვარი', 'Last name')} error={t('ჩაწერე გვარი', 'Enter your last name')}>{described => <input name="surname" autoComplete="family-name" required placeholder=" " {...described} />}</Field>; };
// A country's flag before its name; "another country" has none, so its name keeps the same place
const flag = id => id === 'other' ? <i className={f.noFlag} /> : <Flag id={id} />;
export const Country = ({ b }) => { const { t } = useLang(); return <Field label={t('ქვეყანა, სადაც ცხოვრობ', 'Country you live in')} error={t('ქვეყანა ჯერ არ აგირჩევია', 'Choose a country')}>{described => <Select {...described} before={flag} name="country" required value={b.countryId} onChange={b.setCountryId} placeholder={t('აირჩიე ქვეყანა', 'Choose a country')} options={b.countries.map(c => [c.id, c.name])} />}
</Field>; };
// The code of the country above, until another is picked here: many keep a Georgian or an old number. Before that, of the country the
// computer's clock is set to, as Revolut and Telegram fill it in from where you are: there is always a flag and a code, never an empty place.
const CODES = { ka: phoneCodes.map(c => [c.id, c.name, c.dial]) };
// The browser knows the English names; Turkey is said in more than one way, so it has its own here
function codesIn(lang) {
  if (!CODES[lang]) { const names = new Intl.DisplayNames(['en'], { type: 'region' }); CODES[lang] = phoneCodes.map(c => [c.id, c.id === 'tr' ? 'Turkey' : names.of(c.id.toUpperCase()), c.dial]).sort((a, b) => a[1].localeCompare(b[1], 'en')); }
  return CODES[lang];
}
export function Phone({ b }) {
  const { t, lang } = useLang(), id = useId(), code = phoneCodes.find(c => c.id === b.codeId);
  // A whole number, pasted or filled in by the browser, brings its own code
  function whole(event) {
    const el = event.target, digits = el.value.replace(/^\s*00/, '+').replace(/[^\d+]/g, '');
    if (!digits.startsWith('+') || digits.length < 9) return;
    const own = [code, ...phoneCodes].filter(c => digits.startsWith(c.dial)).sort((a, z) => z.dial.length - a.dial.length)[0];
    if (!own) return;
    if (own !== code) b.setCodeId(own.id);
    el.value = digits.slice(own.dial.length);
  }
  return <Field as="div" label={t('ტელეფონი', 'Phone')} labelFor={id} error={t('ჩაწერე ტელეფონის ნომერი', 'Enter your phone number')}>{described => <FieldBox>
    <span className={f.code}>
      <span aria-hidden="true"><Flag id={code.id} />{code.dial}<Caret down /></span>
      <Select name="phone-code" aria-label={t('ქვეყნის კოდი', 'Country code')} autoComplete="off" value={code.id} onChange={b.setCodeId} options={codesIn(lang)} before={flag} />
    </span>
    <input {...described} id={id} name="phone" type="tel" autoComplete="tel" inputMode="tel" required placeholder=" " onChange={whole} />
  </FieldBox>}</Field>;
}
export const Topic = ({ b }) => { const { t } = useLang(); return <Field label={t('საკითხი', 'Topic')} error={t('საკითხი ჯერ არ აგირჩევია', 'Choose a topic')}>{described => <Select {...described} name="topic" required value={b.topic} onChange={b.setTopic} placeholder={t('აირჩიე საკითხი', 'Choose a topic')} options={same(b.topics)} />}
</Field>; };
export const Channel = ({ b }) => { const { t } = useLang(); return <Choice label={t('როგორ დაგიკავშირდეთ?', 'How should we contact you?')}>
  <RadioSwitch options={CHANNELS.map(c => c.id === 'phone' ? { ...c, label: t(c.label, 'Phone') } : c)} name="channel" value={b.channel} onChange={b.setChannel} />
  <Extra b={b} />
</Choice>; };
// Telegram finds you by a username, so it asks for one; WhatsApp and a call use the phone below. It opens right under the
// answers, so what you pressed stays where it is.
function Extra({ b }) {
  const { t } = useLang(), id = useId(), open = b.channel === 'telegram';
  return <div className={f.extra} data-open={open || undefined}><div>
    <input name="telegram" autoComplete="off" placeholder={t('Telegram-ის მომხმარებელი', 'Telegram username')} aria-label={t('Telegram-ის მომხმარებელი', 'Telegram username')} aria-describedby={id} pattern="@?[A-Za-z0-9_]{5,32}" required disabled={!open} />
    <FieldError id={id}>{t('მინიმუმ 5 ლათინური ასო ან ციფრი', 'At least 5 Latin letters or digits')}</FieldError>
  </div></div>;
}
export const Zone = ({ b }) => { const { t } = useLang(); return b.countryId === 'other' && <Select aria-label={t('შენი დროის სარტყელი', 'Your time zone')} value={String(b.offset)} onChange={n => b.setOffset(Number(n))} options={OFFSETS.map(n => [String(n), utcLabel(n)])} />; };
export const Time = ({ b }) => { const { t } = useLang(); return <When label={t('სასურველი დრო, შენი დროით', 'Preferred time, in your time zone')} day={b.day} time={b.from} utc={b.utc} wrong={b.lost}
  error={b.lost ? t('ამ დროს ბანკირები არ მუშაობენ', 'Bankers do not work at this time') : t('დრო ჯერ არ აგირჩევია', 'Choose a time')} onChange={b.setWhen} />; };
export const Consent = () => { const { t, lang } = useLang(); return <TickBox required error={t('განაცხადს შენი თანხმობა სჭირდება', 'The request needs your consent')}>{lang === 'en' ? <>I confirm that the information I have given is accurate, and I agree to Credo Bank <a href={PRIVACY_URL} target="_blank" rel="noreferrer">processing my personal data</a>.</> : <>ვადასტურებ, რომ მოწოდებული ინფორმაცია ზუსტია და ვეთანხმები კრედო ბანკის მიერ ჩემი <a href={PRIVACY_URL} target="_blank" rel="noreferrer">პერსონალური მონაცემების დამუშავებას</a>.</>}</TickBox>; };
export const Send = () => <Button type="submit" className={f.send}>{useLang().t('დაჯავშნე ვიდეოზარი', 'Book a video call')}</Button>;
