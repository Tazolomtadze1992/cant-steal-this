'use client';

// Review only: the homepage's product bento in other looks, in the page's DialKit panel and in the address (?bento=l6&loan=g). Asked for on 26 Dec 2026:
// the old one is "too subtle" beside the photos, the film and the emigrants cards. Once picked, keep that look and remove the rest with this file.
import { useDialKit } from 'dialkit';
import { useEffect, useLayoutEffect, useState } from 'react';
import DialTips from '../../../components/DialTips';
import { FIRST, LOAN_FIRST, LOANS, LOOKS } from './looks.mjs';

const ID = 'home-bento-3';
const TIPS = {
  Bento: 'ხუთი პროდუქტის ბარათი მთავარ გვერდზე, ბანერის ქვემოთ.',
  'Bento/Look': '16: ნათელი ვერსია, და-ყა-ვის ორი ფოტოთი, 1B და 1C. Option 1, 2, 3: იგივე ბარათები სხვა რიგით, ქალი ზემოთ მარცხნივ, კაცი ქვემოთ მარჯვნივ; იპოთეკა ოთახის ფოტოთი, განაკვეთით ან გასაღებით. გვერდი იხსნება ვერსიით Option 1 + money. Money, wide globe, globe ball: პირველი ვარიანტი, სადაც გზავნილების ბარათი იცვლება: თანხა ევროდან ლარში, გლობუსი ფართო ბარათში ან პატარა გლობუსი ნაცრისფერზე. 17: ერთი მარჯნისფერი ბარათი. 18: წითელი ბარათი და მარჯნისფერი და-ყა-ვი მოპირდაპირე კუთხეებში, შუაში ღია ფერები. Before: ძველი ბარათები.',
  'Bento/Loan photo': 'ფოტო ბარათზე „ციფრული სესხი“ (მხოლოდ 16 ვერსიაში). H: ქალი მარჯნისფერ სვიტერში, მშვიდი ღიმილით; before: იგივე ქალი ძველი სახით, მარჯნისფერ ან წითელ სვიტერში. G: ქალი ფერადი სახლების ფონზე. Before: ბანერის გოგონა.',
};
const askedLoan = () => { const loan = new URLSearchParams(location.search).get('loan'); return LOANS.some(l => l.value === loan) ? loan : null; };
const asked = () => { const look = new URLSearchParams(location.search).get('bento'); return LOOKS.some(l => l.value === look) ? look : null; };

// Before the panel starts: a look in the address goes where DialKit keeps the saved one
function readLink() {
  const look = asked() ?? FIRST, loanPhoto = askedLoan() ?? LOAN_FIRST;
  if (asked() || askedLoan()) try { sessionStorage.setItem(`dialkit:${ID}`, JSON.stringify({ version: 1, values: { look, loanPhoto }, baseValues: { look, loanPhoto }, presets: [], activePresetId: null })); } catch { /* storage is off: the page opens on the default */ }
}

function Panel({ onPick, onLoan }) {
  useState(readLink);
  const { look, loanPhoto } = useDialKit('Bento', { look: { type: 'select', options: LOOKS, default: FIRST }, loanPhoto: { type: 'select', options: LOANS, default: LOAN_FIRST } }, { id: ID, persist: { storage: 'sessionStorage' } });
  useLayoutEffect(() => onPick(look), [look, onPick]);
  useLayoutEffect(() => onLoan(loanPhoto), [loanPhoto, onLoan]);
  useEffect(() => {
    const url = new URL(location.href);
    if (look === FIRST) url.searchParams.delete('bento'); else url.searchParams.set('bento', look);
    if (loanPhoto === LOAN_FIRST) url.searchParams.delete('loan'); else url.searchParams.set('loan', loanPhoto);
    if (url.href !== location.href) history.replaceState(null, '', url);
  }, [look, loanPhoto]);
  return <DialTips tips={TIPS} />;
}

// ?embed=1 hides the panels, the look in the address still counts
function Shown({ onPick, onLoan }) { useLayoutEffect(() => { onPick(asked() ?? FIRST); onLoan(askedLoan() ?? LOAN_FIRST); }, [onPick, onLoan]); return null; }

export default function BentoPanel({ onPick, onLoan }) {
  const [embed] = useState(() => new URLSearchParams(location.search).get('embed') === '1');
  return embed ? <Shown onPick={onPick} onLoan={onLoan} /> : <Panel onPick={onPick} onLoan={onLoan} />;
}
