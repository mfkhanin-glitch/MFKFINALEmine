'use client';

import Image from 'next/image';
import { AbsoluteFill, interpolate } from 'remotion';
import { BIOGRAPHY_CHAPTER_FRAMES, heritageBiography } from '@/lib/heritage-biography';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export function BiographyComposition({ frame, reducedMotion }: { frame: number; reducedMotion: boolean }) {
  return <AbsoluteFill className="biography-composition" aria-hidden="true">
    {heritageBiography.map((chapter, index) => {
      const local = frame - index * BIOGRAPHY_CHAPTER_FRAMES;
      const reveal = interpolate(local, [0, 60], [0, 1], clamp);
      const read = interpolate(local, [45, 295], [0, 1], clamp);
      const edge = -14 + reveal * 114;
      return <AbsoluteFill key={chapter.label} className="biography-page" data-biography={index}
        style={{ zIndex: index, visibility: local < 0 || local > BIOGRAPHY_CHAPTER_FRAMES + 65 ? 'hidden' : 'visible', clipPath: reducedMotion ? 'none' : `polygon(0 0, ${edge}% 0, ${edge + 14}% 100%, 0 100%)`, opacity: reducedMotion ? reveal : 1 }}>
        <div className="biography-portrait" style={{ transform: `scale(${reducedMotion ? 1 : 1.08 - read * .08})` }}><Image src={chapter.image} alt={chapter.alt} fill sizes="(max-width: 699px) 65vw, 50vw" quality={85} loading="eager" /></div>
        <div className="biography-portrait-shade" />
        <div className="biography-name-ghost" style={{ transform: `translateY(${reducedMotion ? 0 : -read * 40}px)` }}>KHAN</div>
        <div className="biography-copy"><p className="atelier-kicker">{chapter.label}</p>{chapter.name && <h3>{chapter.name}</h3>}
          <div className="biography-prose">{chapter.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        </div>
        {!reducedMotion && <div className="biography-fold" style={{ left: `${edge}%`, opacity: Math.sin(reveal * Math.PI) }} />}
      </AbsoluteFill>;
    })}
  </AbsoluteFill>;
}
