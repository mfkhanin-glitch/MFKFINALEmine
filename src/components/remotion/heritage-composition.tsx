'use client';

import Image from 'next/image';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { heritageChapters, HISTORY_CHAPTER_FRAMES, HISTORY_ARCHIVE_END, HISTORY_IDENTITY_START } from '@/lib/heritage-timeline';
import { FounderComposition } from './founder-composition';

export type HeritageCompositionProps = { reducedMotion: boolean };

/** Every visual is derived from the current frame; the Player never runs a clock. */
function ArchiveComposition({ reducedMotion }: HeritageCompositionProps) {
  const frame = Math.min(useCurrentFrame(), HISTORY_ARCHIVE_END);
  const { width, height } = useVideoConfig();
  const mobile = width < 700;
  const compact = height < 600;
  const motion = reducedMotion ? 0 : 1;

  return (
    <AbsoluteFill className="history-composition" aria-hidden="true">
      {heritageChapters.map((chapter, index) => {
        const local = frame - index * HISTORY_CHAPTER_FRAMES;
        const opacity = interpolate(Math.abs(local), [0, 36, 84, 120], [1, 1, 0, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const travel = Math.sign(local) * Math.max(0, Math.min(90, Math.abs(local) - 30)) * motion;
        const photoReveal = reducedMotion ? 1 : interpolate(local, [-100, -30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const copyReveal = interpolate(local, [-62, -25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return (
          <AbsoluteFill key={chapter.year} className="history-chapter" data-year={chapter.year} style={{ opacity, visibility: opacity === 0 ? 'hidden' : 'visible' }}>
            <div className="history-ghost-year" style={{ fontSize: mobile ? width * .31 : Math.min(width * .2, height * .39), top: mobile ? '22%' : '24%', transform: `translateX(${-travel * .3}px)` }}>{chapter.year}</div>
            <figure className="history-photo history-photo-primary" style={{ clipPath: `inset(${(1 - photoReveal) * 100}% 0 0)`, transform: `translate3d(${-travel * .4}px, ${travel * .12}px, 0) rotate(${travel * .025}deg) scale(${1 + Math.abs(travel) * .0002})` }}>
              <div className="history-photo-image"><Image src={chapter.image} alt={chapter.alt} fill sizes="(max-width: 699px) 70vw, 42vw" quality={85} loading="eager" draggable={false} /></div>
              <figcaption>{chapter.caption}</figcaption>
            </figure>
            <figure className="history-photo history-photo-secondary" style={{ transform: `translate3d(${travel * .8}px, ${-travel * .23}px, 0) rotate(${(5 - travel * .045) * motion}deg)` }}>
              <div className="history-photo-image"><Image src={chapter.secondary} alt="" fill sizes="(max-width: 699px) 32vw, 22vw" quality={85} loading="eager" draggable={false} /></div>
            </figure>
            <div className="history-chapter-copy" style={{ fontSize: compact ? 14 : undefined }}>
              <p className="history-chapter-label">{chapter.label}</p>
              <p className="history-chapter-year">{chapter.year}</p>
              <p className="history-chapter-description" style={{ opacity: copyReveal }}>{chapter.text}</p>
            </div>
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
}

export function HeritageComposition({ reducedMotion }: HeritageCompositionProps) {
  const frame = useCurrentFrame();
  const transition = interpolate(frame, [HISTORY_ARCHIVE_END, HISTORY_IDENTITY_START], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const motion = reducedMotion ? 0 : 1;
  return <AbsoluteFill className="history-master">
    <AbsoluteFill className="history-founder-reveal" style={{ visibility: transition === 0 ? 'hidden' : 'visible', transform: `translateY(${(1 - transition) * 12 * motion}%)` }}><FounderComposition reducedMotion={reducedMotion} /></AbsoluteFill>
    <AbsoluteFill className="history-archive-exit" style={{ opacity: reducedMotion ? 1 - transition : 1, visibility: transition === 1 ? 'hidden' : 'visible', transform: `translateY(${-transition * 100 * motion}%)` }}><ArchiveComposition reducedMotion={reducedMotion} /></AbsoluteFill>
  </AbsoluteFill>;
}
