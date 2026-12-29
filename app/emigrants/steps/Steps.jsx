'use client';

// The three steps of becoming a customer, as on /expats and accessgrid.com: the steps (StepList) on the left drive the picture, a
// white window on a gray plate with slow wireframe cubes around it. Below a laptop's width the picture is on top.
import { use, useState } from 'react';
import Button from '../../../components/Button';
import { PlayPause } from '../../../components/icons';
import { StepsGround } from '../grid/looks';
import BookCall, { VideoGuides } from '../sections/BookCall';
import { BookingScene, CardScene, FaceScene } from './scenes';
import { STEPS, useInView, useReducedMotion } from './shared';
import { createCubes } from '../../expats/video/cubes.mjs';
import { useScene } from '../../expats/video/shared';
import StepList from './StepList';
import s from './steps-section.module.css';

const SCENES = [BookingScene, FaceScene, CardScene];

export default function Steps({ heading }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const [ref, inView] = useInView();
  const ground = use(StepsGround), above = ground === 'monzo'; // the title in a row of its own, over the steps and the picture
  const running = !paused && inView;
  // One column holds the whole story from the picture's top to its foot: the title, the steps, the two ways to start (book a call
  // now in its window, or ask for one in the form below) and the three short guides. On a phone the picture comes right after the title.
  return <div className={s.side} data-ground={ground === 'white' ? undefined : ground}>
    {above && <div className={s.above}>{heading}</div>}
    <div className={s.left}>
      {!above && heading}
      <StepList active={active} running={running} still={reduce} onEnd={() => setActive(i => (i + 1) % STEPS.length)} onPick={i => { setActive(i); setPaused(false); }} />
      <div className={s.ctas}><BookCall /><Button variant="secondary" href="#booking">მოითხოვე ვიდეოზარი</Button></div>
      <VideoGuides className={s.videos} />
    </div>
    <div className={s.picture}><div className={s.stage} ref={ref}>
      <Cubes run={running} still={reduce} />
      <div className={s.window}>{SCENES.map((Scene, i) => <div key={i} className={s.scene} data-active={i === active} aria-hidden={i !== active}><Scene play={i === active} held={paused || !inView} /></div>)}</div>
      {!reduce && <button type="button" className={s.pause} onClick={() => setPaused(p => !p)}>
        <PlayPause paused={paused} />
        {paused ? 'გაგრძელება' : 'პაუზა'}
      </button>}
    </div></div>
  </div>;
}

// The cubes from /expats (accessgrid.com's backdrop), drawn on their own canvas behind the window; still when motion is reduced
function Cubes({ run, still }) {
  const ref = useScene(createCubes, 0, run, still);
  return <canvas ref={ref} className={s.cubes} aria-hidden="true" />;
}
