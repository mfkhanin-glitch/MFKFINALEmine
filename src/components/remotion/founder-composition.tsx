'use client';

import Image from 'next/image';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { HISTORY_IDENTITY_START } from '@/lib/heritage-timeline';
import { BIOGRAPHY_START } from '@/lib/heritage-biography';
import { BiographyComposition } from './biography-composition';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const principles = [
  { word: 'Quality', text: 'He selected the fabrics and personally checked the quality of every garment.' },
  { word: 'Accounts', text: 'He managed the accounts as well as the day-to-day running of the shop.' },
  { word: 'Customers', text: 'He advised customers directly on their choice of fabric and fit.' },
];

/** An archival portrait and moving typography, entirely controlled by scroll. */
export function FounderComposition({ reducedMotion }: { reducedMotion: boolean }) {
  const frame = Math.max(0, useCurrentFrame() - HISTORY_IDENTITY_START);
  const motion = reducedMotion ? 0 : 1;
  const introduction = interpolate(frame, [145, 195], [1, 0], clamp);
  const farewell = interpolate(frame, [560, 610], [0, 1], clamp);
  const drift = interpolate(frame, [0, BIOGRAPHY_START], [0, 1], clamp);

  return <AbsoluteFill className="founder-editorial" aria-hidden="true" data-founder-frame={frame}>
    <figure className="founder-portrait" style={{ transform: `translate3d(0, ${-drift * 18 * motion}px, 0)` }}>
      <div className="founder-portrait-window">
        <Image src="/images/archive/faizulla-khan.jpg" alt="Original family portrait of Mohammed Faizulla Khan" fill sizes="(max-width: 699px) 70vw, 38vw" quality={85} loading="eager" style={{ transform: `scale(${1.06 - drift * .06 * motion})` }} />
      </div>
      <figcaption>Mohammed Faizulla Khan, founder, 1940</figcaption>
    </figure>
    <div className="founder-editorial-copy founder-introduction" style={{ opacity: introduction, visibility: introduction === 0 ? 'hidden' : 'visible', transform: `translateY(${(1 - introduction) * -24 * motion}px)` }}>
      <h3>{['Faizulla', 'Khan.'].map((name, index) => {
        const reveal = interpolate(frame, [index * 24, 80 + index * 24], [0, 1], clamp);
        return <span className="founder-name-window" key={name}><span style={{ transform: `translateY(${(1 - reveal) * 105 * motion}%)` }}>{name}</span></span>;
      })}</h3>
      <p>In 1935, he travelled from Panja to Kakinada with 100 rupees. There, he worked in textiles and learned about fabrics, sourcing, and quality control.</p>
    </div>
    {principles.map((principle, index) => {
      const local = frame - (190 + index * 120);
      const enter = interpolate(local, [0, 30], [0, 1], clamp);
      const leave = interpolate(local, [95, 120], [0, 1], clamp);
      const opacity = enter * (1 - leave);
      return <div className="founder-editorial-copy founder-principle" data-principle={index} key={principle.word} style={{ opacity, visibility: opacity === 0 ? 'hidden' : 'visible' }}>
        <p style={{ transform: `translateY(${((1 - enter) * 16 - leave * 16) * motion}px)` }}>{principle.text}</p>
      </div>;
    })}
    <div className="founder-editorial-copy founder-statement" style={{ opacity: farewell, visibility: farewell === 0 ? 'hidden' : 'visible', transform: `translateY(${(1 - farewell) * 24 * motion}px)` }}>
      <p>In 1940, he opened MFKHAN &amp; Co. at Kurupam Market. Every garment carried his personal approval.</p>
    </div>
    <BiographyComposition frame={frame - BIOGRAPHY_START} reducedMotion={reducedMotion} />
  </AbsoluteFill>;
}
