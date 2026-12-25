// The page's last section: the questions of /loans/digital-loan with the emigrants' own. The answers are from credobank.ge
// (the card's price and delivery from its own page, 25 Dec 2026) and from what this page says; the bank confirms them before launch.
import l from '../../loans/digital-loan/layouts.module.css';
import { Faq, Section } from '../../loans/digital-loan/parts';
import { CARD_URL, PHONE } from '../emigrants-data.mjs';

const QUESTIONS = [
  { q: 'რა დოკუმენტი მჭირდება ანგარიშის გასახსნელად?', a: 'მხოლოდ საქართველოს მოქალაქის მოქმედი პირადობის მოწმობა ან პასპორტი. ბანკირს ვიდეოზარის დროს აჩვენებ.' },
  { q: 'ბარათს საზღვარგარეთ გამომიგზავნით?', a: 'კი. მიწოდება საზღვარგარეთ 179 ₾ ღირს, საქართველოში კი უფასოა. თავად ბარათი 10 ₾-⁠ია. ციფრულ ბარათს Mycredo-⁠ში გაააქტიურებ.', link: { href: CARD_URL, label: 'ბარათის პირობები' } },
  { q: 'შემიძლია სესხის აღება საზღვარგარეთიდან?', a: 'კი. იპოთეკურ სესხს სრულიად დისტანციურად აიღებ, სამომხმარებლოს კი ხელფასის ან გზავნილების საფუძველზე.' },
  { q: 'როგორ მივიღო ჩემს სახელზე გამოგზავნილი თანხა?', a: 'ვიდეობანკინგით: ბანკირი თანხას პირდაპირ შენს ანგარიშზე ჩარიცხავს.' },
  { q: 'როგორ დაგიკავშირდეთ საზღვარგარეთიდან?', a: `დარეკე ნომერზე ${PHONE.replaceAll(' ', '\u00a0')}, მოგვწერე WhatsApp-⁠ში ან Telegram-⁠ში, ან დაჯავშნე ვიდეოზარი.` },
];

export default function Questions() {
  return <div className={l.questions} id="faq"><Section title="ხშირი კითხვები"><Faq items={QUESTIONS} /></Section></div>;
}
