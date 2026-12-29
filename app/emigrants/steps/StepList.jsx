'use client';

// `steps`, `ms`: /expats has its own four and more time for each.
// The three steps as buttons that drive the picture (Steps.jsx): short rows of icon and name, of which only the picked one opens to its
// text, with a thin line down its left that fills as its timer.
import LiveIcon from '../../../components/LiveIcon';
import { STEPS, STEP_MS } from './shared';
import s from './step-list.module.css';

export default function StepList({ active, onPick, onEnd, running, still, steps = STEPS, ms = STEP_MS }) {
  const timer = { style: { animationDuration: `${ms}ms`, animationPlayState: running ? 'running' : 'paused' }, onAnimationEnd: e => { e.stopPropagation(); onEnd(); } };
  return <ol className={s.list}>
    {steps.map((step, i) => {
      const on = i === active;
      return <li key={step.id} data-on={on || undefined}>
        <button type="button" className={s.step} aria-pressed={on} onClick={() => onPick(i)}>
          <span className={s.top}><LiveIcon kind={step.icon} size={24} /><strong>{step.title}</strong></span>
        </button>
        <div className={s.fold} aria-hidden={!on}><div>
          <p className={s.text}><span className={s.line} aria-hidden="true">{on && !still && <i className={s.fill} {...timer} />}</span>{step.detail}</p>
        </div></div>
      </li>;
    })}
  </ol>;
}
