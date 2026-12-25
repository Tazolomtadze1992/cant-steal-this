// What the homepage's banner shows, one by one: products and running offers in turn, as BOG and TBC do (Tazo, 24 Dec 2026).
// Words are the ones these pages already use. `offer`: its title and end come from promo-bank.json, and it leaves when it ends.
import { heroCampaign } from '../emigrants/emigrants-data.mjs';
import { lede, title } from '../loans/digital-loan/digital-data.mjs';

// Two photos are MJ Pro by ciguleva (mjpro.ai): AI-made, free for own projects, credited. Each one's page stands above it.
// All five are in public/assets/banner, so the banner works without internet (25 Dec 2026).

export const SLIDES = [
  // Tazo's photo, and his pick for the first place (25 Dec 2026)
  { id: 'digital', title, text: lede, href: '/loans/digital-loan', photo: { src: '/assets/banner/digital-loan.webp', at: '60% 50%', alt: 'მოცინარი ქალი დივანზე, ტელეფონით ხელში' } },
  // Tazo's photo, 25 Dec 2026, in place of the კარტლისი offer, and second at his word. The text is the bank's own, credobank.ge/products/student-loan
  { id: 'student', title: 'სტუდენტური სესხი', text: 'მიიღე მხოლოდ სტუდენტური მოწმობის საფუძველზე და დაიწყე გადახდა სწავლის დასრულებიდან 6\u00a0თვის შემდეგ.', href: 'https://credobank.ge/products/student-loan',
    photo: { src: '/assets/banner/student-loan.webp', at: '50% 36%', alt: 'მოღიმარი წითურთმიანი გოგონა' } },
  // https://mjpro.ai/image/collections/beauty/Street_style_moment_--chaos_20_--ar_34_--exp_10_--raw_--sref__2fca7f08-2a4c-4f6e-8322-73c8877310f5_0
  { id: 'dayavi', offer: 'b13', text: 'წინასწარ მოითხოვე და-ყა-ვის ლიმიტი, ნებისმიერი ტიპის შემოსავლით.', photo: { src: '/assets/banner/dayavi.webp', at: '50% 48%', alt: 'ღიმილიანი ქალი ახალი პალტოთი და ხელჩანთით' } },
  // Tazo's pick, 25 Dec 2026. Alexander Popovkin, unsplash.com/photos/kl_eo34ypec (free Unsplash licence)
  { id: 'auto', title: 'ავტო სესხი', text: 'შეიძინე ახალი ან მეორადი ავტომობილი მარტივი პირობებით და მართე განაცხადი შენთვის მოსახერხებლად.', href: '/auto-loan',
    photo: { src: '/assets/banner/auto-loan.webp', alt: 'ავტომობილი ყაზბეგის გზაზე, უკან მყინვარწვერი' } },
  // https://mjpro.ai/image/collections/beauty/gen_z_having_fun_against_a_blown-out_sky._--chaos_20_--ar_125_5bc9f7b0-5c58-40ef-acee-68ba50bf8d0e_1
  { id: 'emigrants', title: heroCampaign.title, text: 'გახსენი ანგარიში საზღვარგარეთიდან, ერთი ვიდეოზარით.', href: '/emigrants', photo: { src: '/assets/banner/emigrants.webp', at: '50% 40%', alt: 'მოცინარი გოგონა, რომელსაც ახლობელი ეხუტება' } },
];
