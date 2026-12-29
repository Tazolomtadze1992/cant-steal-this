"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ARROW_BLUE, ARROW_CORAL, EXP, EXP_VIEWBOX, ICON_VIEWBOX } from "./logo-parts.mjs";
import { VIDEO_CALL_HREF } from "./data.mjs";
import { createCubes, createFaceScan } from "./openAccountScenes.mjs";
import Button from "../../../components/Button";
import { useLang } from "../../../components/lang";
import SectionHeading from "../../../components/SectionHeading";
import { PlayPause } from "../../../components/icons";
import StepList from "../../emigrants/steps/StepList";
import { useInView, useReducedMotion } from "../../emigrants/steps/shared";
import s from "../../emigrants/steps/steps-section.module.css";
import pg from "./page.module.css";
import v from "./open-account.module.css";

/* The block is /emigrants' steps (../../emigrants/steps): a gray plate, the picked step on white, the picture beside it. The dialog in the picture
   plays the expats' own four steps. */
const CARPET = "/assets/expats/carpet.svg";
const STEP_MS = 6200;
const CALLBACK_HREF = "#banker";

const STEPS = [
  { id: "call", icon: "calendar", title: "დაიწყე ან დაჯავშნე ზარი", titleEn: "Start or book a call", detail: "დაიწყე ვიდეოზარი ახლავე ან დაჯავშნე სასურველ დროს.", detailEn: "Start a video call now or book one for a time that suits you." },
  { id: "details", icon: "form", title: "შეიყვანე მონაცემები", titleEn: "Enter your details", detail: "შეიყვანე მონაცემები და დაეთანხმე ზარის ჩაწერას.", detailEn: "Enter your details and agree to the call being recorded." },
  { id: "verify", icon: "face", title: "დაადასტურე ვინაობა კამერით", titleEn: "Verify your identity on camera", detail: "კრედოს სპეციალისტი შეამოწმებს პასპორტს და დაადასტურებს შენს ვინაობას.", detailEn: "A Credo specialist checks your passport and verifies your identity." },
  { id: "account", icon: "card", title: "მიიღე ანგარიში და ბარათი", titleEn: "Get your account and card", detail: "შენი ანგარიში გახსნილია. ციფრულ ბარათს მაშინვე მიიღებ.", detailEn: "Your account is open. You get a digital card right away." },
];

/* ───── small parts ───── */

const I = ({ d, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const Check = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12 4.5 4.5L19 7" />
  </svg>
);

const Arrows = ({ className }) => (
  <svg className={className} viewBox={ICON_VIEWBOX} aria-hidden="true">
    <path data-arrow="coral" d={ARROW_CORAL} />
    <path data-arrow="blue" d={ARROW_BLUE} />
  </svg>
);

/* The expat card in miniature, from Credo-website's offers BankCard (kind "expat") */
function MiniCard() {
  return (
    <span className={v.miniCard} aria-hidden="true">
      <span className={v.card}>
        <span className={v.cardMedallion}>
          <img src={CARPET} alt="" draggable="false" />
          <Arrows className={v.cardArrows} />
        </span>
        <span className={v.cardTop}>
          <span>Credo Bank</span>
          <svg className={v.cardExp} viewBox={EXP_VIEWBOX} aria-hidden="true">
            {EXP.map((d) => (
              <path key={d.slice(0, 24)} d={d} />
            ))}
          </svg>
        </span>
        <span className={v.cardChip} />
        <span className={v.cardFoot}>
          <span>•••• 2026</span>
        </span>
        <span className={v.cardSheen} />
      </span>
    </span>
  );
}

/* ───── the dialog's four panels ───── */

const VIDEO = "M3.5 7.5h10v9h-10zM13.5 10.5l5-2.5v8l-5-2.5";
const CAL = "M4.5 6h15v13.5h-15zM4.5 10h15M8.5 4v4M15.5 4v4";
const COPY = "M8 8h11v11H8zM5 15V5h10";
const DAYS = [["ორშ", "Mon", 23], ["სამ", "Tue", 24], ["ოთხ", "Wed", 25], ["ხუთ", "Thu", 26], ["პარ", "Fri", 27]];
const SLOTS = ["10:00", "11:30", "14:00", "16:30"];
const FIELDS = [
  ["სრული სახელი", "Full name", "Sam Taylor"],
  ["მოქალაქეობა", "Citizenship", "გაერთიანებული სამეფო", "United Kingdom"],
  ["პასპორტის ნომერი", "Passport number", "•••• •••• 4821"],
  ["ელფოსტა", "Email", "sam@example.com"],
];

function BookPanel() {
  const { t } = useLang();
  return (
    <>
      <header className={v.mHead}>
        <h3>{t("ვიდეობანკინგი", "Video banking")}</h3>
        <p>{t("ესაუბრე კრედოს სპეციალისტს ინგლისურად.", "Talk to a Credo specialist in English.")}</p>
      </header>
      <div className={v.choice}>
        <span className={v.tile}>
          <I d={VIDEO} />
          <b>{t("ახლავე დაწყება", "Start now")}</b>
          <small>{t("პირველი თავისუფალი სპეციალისტი", "The first available specialist")}</small>
        </span>
        <span className={v.tile} data-pick>
          <I d={CAL} />
          <b>{t("დროის დაჯავშნა", "Book a time")}</b>
          <small>{t("შენთვის მოსახერხებელი დრო", "A time that suits you")}</small>
        </span>
      </div>
      <p className={v.mLabel}>{t("ნოემბერი", "November")}</p>
      <div className={v.days}>
        {DAYS.map(([d, en, n]) => (
          <span key={n} data-pick={n === 26 || undefined}>
            <small>{t(d, en)}</small>
            {n}
          </span>
        ))}
      </div>
      <div className={v.slots}>
        {SLOTS.map((slot) => (
          <span key={slot} data-pick={slot === "14:00" || undefined}>
            {slot}
          </span>
        ))}
      </div>
      <footer className={v.mFoot}>
        <span className={v.zone}>
          {t("14:00 თბილისში", "14:00 in Tbilisi")} · <b>{t("11:00 ბერლინში", "11:00 in Berlin")}</b>
        </span>
        <span className={v.mBtn} data-press>
          <span>{t("დაჯავშნე ზარი", "Book the call")}</span>
          <span>
            <Check size={14} />
            {t("დაჯავშნილია", "Booked")}
          </span>
        </span>
      </footer>
    </>
  );
}

function DetailsPanel() {
  const { t } = useLang();
  return (
    <>
      <header className={v.mHead}>
        <h3>{t("შენი მონაცემები", "Your details")}</h3>
        <p>{t("როგორც პასპორტშია.", "As in your passport.")}</p>
      </header>
      <div className={v.fields}>
        {FIELDS.map(([k, en, val, valEn], i) => (
          <span key={k} className={v.input} style={{ "--i": i } }>
            <small>{t(k, en)}</small>
            <span>
              <span>{t(val, valEn ?? val)}</span>
            </span>
          </span>
        ))}
      </div>
      <span className={v.consent}>
        <i>
          <Check size={12} />
        </i>
        {t("ვეთანხმები ვიდეოზარის ჩაწერას", "I agree to the video call being recorded")}
      </span>
      <footer className={v.mFoot}>
        <span className={v.zone}>{t("ნაბიჯი 2 / 4", "Step 2 of 4")}</span>
        <span className={v.mBtn} data-press data-late>
          <span>{t("გაგრძელება", "Continue")}</span>
          <span>{t("გაგრძელება", "Continue")}</span>
        </span>
      </footer>
    </>
  );
}

function VerifyPanel({ play }) {
  const { t } = useLang();
  const canvas = useRef(null);
  const scene = useRef(null);
  useEffect(() => {
    scene.current = createFaceScan(canvas.current);
    return () => scene.current?.destroy();
  }, []);
  useEffect(() => {
    if (play) scene.current?.play();
    else scene.current?.rest();
  }, [play]);
  return (
    <>
      <header className={v.mHead}>
        <h3>{t("ვინაობის დადასტურება", "Identity check")}</h3>
        <p>{t("აჩვენე პასპორტი, როცა სპეციალისტი გთხოვს.", "Show your passport when the specialist asks.")}</p>
      </header>
      <div className={v.feed}>
        <canvas ref={canvas} aria-hidden="true" />
        <span className={v.rec}>
          <i />
          {t("ჩაწერა", "Recording")}
        </span>
        <span className={v.agent}>
          <span className={v.agentMark}>
            <img src={CARPET} alt="" />
            <Arrows className={v.agentArrows} />
          </span>
          {t("კრედოს სპეციალისტი", "Credo specialist")}
        </span>
      </div>
      <ul className={v.checks}>
        <li style={{ "--d": "1.6s" } }>
          <span className={v.spin} />
          <Check size={14} />
          {t("პასპორტი შემოწმდა", "Passport checked")}
        </li>
        <li style={{ "--d": "3.4s" } }>
          <span className={v.spin} />
          <Check size={14} />
          {t("ვინაობა დადასტურდა", "Identity verified")}
        </li>
      </ul>
    </>
  );
}

function AccountPanel() {
  const { t } = useLang();
  return (
    <>
      <header className={`${v.mHead} ${v.done}`}>
        <span className={v.badge}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7.5" pathLength="1" />
          </svg>
        </span>
        <h3>{t("კეთილი იყოს შენი მობრძანება კრედო ბანკში", "Welcome to Credo Bank")}</h3>
        <p>{t("შენი მრავალვალუტიანი ანგარიში გახსნილია.", "Your multi-currency account is open.")}</p>
      </header>
      <div className={v.iban} style={{ "--d": ".35s" } }>
        <small>{t("ანგარიშის ნომერი", "Account number")}</small>
        <span>GE29 CD00 0000 0123 4567 89</span>
        <I d={COPY} size={16} />
      </div>
      <div className={v.ccy} style={{ "--d": ".5s" } }>
        {[["GEL", "₾"], ["USD", "$"], ["EUR", "€"]].map(([code, sym]) => (
          <span key={code}>
            <i>{sym}</i>
            {code}
          </span>
        ))}
      </div>
      <div className={v.cardRow} style={{ "--d": ".7s" } }>
        <MiniCard />
        <span>
          <b>{t("ციფრული Visa ბარათი", "Digital Visa card")}</b>
          <small>{t("მყისიერად გაიცემა Mycredo-ში", "Issued instantly in Mycredo")}</small>
        </span>
      </div>
      <footer className={v.mFoot}>
        <span className={v.zone}>{t("Mycredo მზადაა", "Mycredo is ready")}</span>
        <span className={v.mBtn}>
          <span>{t("გახსენი Mycredo", "Open Mycredo")}</span>
          <span>{t("გახსენი Mycredo", "Open Mycredo")}</span>
        </span>
      </footer>
    </>
  );
}

const PANELS = [BookPanel, DetailsPanel, VerifyPanel, AccountPanel];

/* ───── the block ───── */

export default function OpenAccount({ className }) {
  const { t } = useLang(), steps = STEPS.map(x => ({ ...x, title: t(x.title, x.titleEn), detail: t(x.detail, x.detailEn) }));
  const [stage, inView] = useInView(), reduce = useReducedMotion();
  const [step, setStep] = useState(0), [paused, setPaused] = useState(false);
  const play = inView && !reduce && !paused;

  // the cubes drift while the stage is on screen
  const canvas = useRef(null), cubes = useRef(null);
  useEffect(() => {
    cubes.current = createCubes(canvas.current);
    return () => cubes.current?.destroy();
  }, []);
  useEffect(() => { if (play) cubes.current?.start(); else cubes.current?.stop(); }, [play]);

  // the dialog grows and shrinks to each panel
  const inner = useRef(null), [height, setHeight] = useState(null);
  useLayoutEffect(() => {
    const el = inner.current, ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [step]);

  const Panel = PANELS[step];
  return <section className={className} id="onboarding" aria-labelledby="onboarding-title">
    <div className={s.side} data-ground="monzo">
      <div className={s.above}><div className={pg.headed}>
        <SectionHeading id="onboarding-title" title={t("გახსენი ანგარიში მსოფლიოს ნებისმიერი წერტილიდან", "Open an account from anywhere in the world")} alone />
        <p>{t("საკმარისია უცხოური პასპორტი და ერთი ვიდეოზარი.", "All you need is a foreign passport and one video call.")}</p>
      </div></div>
      <div className={s.left}>
        <StepList steps={steps} ms={STEP_MS} active={step} running={inView && !paused} still={reduce} onEnd={() => setStep(i => (i + 1) % STEPS.length)} onPick={i => { setStep(i); setPaused(false); }} />
        <div className={s.ctas}><Button href={VIDEO_CALL_HREF}>{t("დაიწყე ვიდეოზარი", "Start a video call")}</Button><Button variant="secondary" href="#banker">{t("მოითხოვე ზარი", "Request a call")}</Button></div>
      </div>
      <div className={s.picture}><div className={`${s.stage} ${v.stage}`} ref={stage}>
        <canvas ref={canvas} className={s.cubes} aria-hidden="true" />
        <div className={v.modal} style={{ height: height ?? undefined }} aria-hidden="true">
          <div ref={inner} className={v.modalInner} key={step} data-play={(inView && !reduce) || undefined} data-held={paused || undefined}><Panel play={inView && !reduce} /></div>
        </div>
        {!reduce && <button type="button" className={s.pause} onClick={() => setPaused(was => !was)}><PlayPause paused={paused} />{paused ? t("გაგრძელება", "Resume") : t("პაუზა", "Pause")}</button>}
      </div></div>
    </div>
  </section>;
}
