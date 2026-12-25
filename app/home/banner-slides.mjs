// What the homepage's banner shows, one by one: products and running offers in turn, as BOG and TBC do (Tazo, 24 Dec 2026).
// Words are the ones these pages already use. `offer`: its title and end come from promo-bank.json, and it leaves when it ends.
import { heroCampaign } from '../emigrants/emigrants-data.mjs';
import { lede, title } from '../loans/digital-loan/digital-data.mjs';

// Tazo's picks for და-ყა-ვი, auto loan and emigrants, 25 Dec 2026: Credo's orange-red or blue is in every picture.
// DRAFTS: those three are small previews of other people's Midjourney pictures (each one's page stands above it). Make our own before this page goes live, under the same names in public/assets/banner-draft.
// All five are in the project, so the banner works without internet.

export const SLIDES = [
  // Tazo's photo, and his pick for the first place (25 Dec 2026)
  { id: 'digital', title, text: lede, href: '/loans/digital-loan', photo: { src: '/assets/banner/digital-loan.webp', at: '60% 50%', alt: 'მოცინარი ქალი დივანზე, ტელეფონით ხელში' } },
  // Tazo's photo, 25 Dec 2026, in place of the კარტლისი offer, and second at his word. The text is the bank's own, credobank.ge/products/student-loan
  { id: 'student', title: 'სტუდენტური სესხი', text: 'მიიღე მხოლოდ სტუდენტური მოწმობის საფუძველზე და დაიწყე გადახდა სწავლის დასრულებიდან 6\u00a0თვის შემდეგ.', href: 'https://credobank.ge/products/student-loan',
    photo: { src: '/assets/banner/student-loan.webp', at: '50% 36%', alt: 'მოღიმარი წითურთმიანი გოგონა' } },
  // Draft: midjourney.com/jobs/39a41615-23eb-4091-b87e-21ac7afac674. The card is blank, ours can carry the Credo card
  { id: 'dayavi', offer: 'b13', text: 'წინასწარ მოითხოვე და-ყა-ვის ლიმიტი, ნებისმიერი ტიპის შემოსავლით.', photo: { src: '/assets/banner-draft/dayavi.webp', at: '50% 40%', alt: 'ორი მოცინარი ქალი, ხელში ბარათით' } },
  // Draft: midjourney.com/jobs/97aeae62-4d39-4ff8-8648-36a5d5b684ff. No seat belts on, ours must have them. The Kazbegi road before it is still in public/assets/banner
  { id: 'auto', title: 'ავტო სესხი', text: 'შეიძინე ახალი ან მეორადი ავტომობილი მარტივი პირობებით და მართე განაცხადი შენთვის მოსახერხებლად.', href: '/auto-loan',
    photo: { src: '/assets/banner-draft/auto-loan.webp', at: '50% 60%', alt: 'მოღიმარი წყვილი ავტომობილში, მთის გზაზე' } },
  // Draft: midjourney.com/jobs/4d5813f4-9206-4640-bff6-a1b51068a580
  { id: 'emigrants', title: heroCampaign.title, text: 'გახსენი ანგარიში საზღვარგარეთიდან, ერთი ვიდეოზარით.', href: '/emigrants', photo: { src: '/assets/banner-draft/emigrants.webp', at: '50% 50%', alt: 'მოცინარი ოჯახი სელფის იღებს' } },
];
