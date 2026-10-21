'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import type { PlayerRef } from '@remotion/player';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { createScrollScrubber } from '@/lib/scroll-scrubber';
import { heritageBiography } from '@/lib/heritage-biography';
import { heritageChapters, HISTORY_CHAPTER_FRAMES, HISTORY_ARCHIVE_END, historyFrameFromScroll } from '@/lib/heritage-timeline';

const ArchivePlayer = dynamic(() => import('@/components/remotion/heritage-player').then(module => module.HeritagePlayer), { ssr: false });

export function HeritageTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<PlayerRef>(null);
  const drawRef = useRef<() => void>(() => {});
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const phaseRef = useRef(false);
  const [identity, setIdentity] = useState(false);
  const [size, setSize] = useState({ width: 1440, height: 900 });
  const reducedMotion = useReducedMotion();
  const onReady = useCallback(() => { setReady(true); drawRef.current(); }, []);

  useEffect(() => {
    const section = sectionRef.current!;
    const frame = frameRef.current!;
    let animation = 0;
    const scrubber = createScrollScrubber((value) => {
      const nextFrame = Math.round(value);
      const player = playerRef.current;
      if (player && player.getCurrentFrame() !== nextFrame) player.seekTo(nextFrame);
      const isIdentity = nextFrame > HISTORY_ARCHIVE_END + 45;
      if (isIdentity !== phaseRef.current) { phaseRef.current = isIdentity; setIdentity(isIdentity); }
      const next = Math.min(heritageChapters.length - 1, Math.round(nextFrame / HISTORY_CHAPTER_FRAMES));
      if (next !== activeRef.current) { activeRef.current = next; setActive(next); }
    }, .1);
    function draw() {
      animation = 0;
      const rect = section.getBoundingClientRect();
      scrubber.to(historyFrameFromScroll(rect.top, rect.height, frame.offsetHeight), rect.bottom <= 0 || rect.top >= window.innerHeight);
    }
    function schedule() { if (!animation) animation = window.requestAnimationFrame(draw); }
    function measure() {
      const width = Math.max(1, frame.clientWidth);
      const height = Math.max(1, frame.offsetHeight);
      setSize(previous => previous.width === width && previous.height === height ? previous : { width, height });
      schedule();
    }
    drawRef.current = draw;
    measure();
    draw();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    resize?.observe(frame);
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setEnabled(true); observer?.disconnect(); }
    }, { rootMargin: '600px' });
    if (observer) observer.observe(section); else setEnabled(true);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      resize?.disconnect(); observer?.disconnect(); window.cancelAnimationFrame(animation);
      scrubber.destroy();
      drawRef.current = () => {};
    };
  }, []);

  const first = heritageChapters[0];
  return <section ref={sectionRef} id="history" className="history-timeline surface-ink" aria-labelledby="history-heading">
    <div ref={frameRef} className="history-frame" data-identity={identity}>
      <header className="history-heading"><h2 id="history-heading">{identity ? <>Who is <em>MF.Khan?</em></> : <>The MF.Khan <em>story.</em></>}</h2></header>
      <div className="history-scene" aria-hidden="true">
        <div className="history-static-scene" hidden={ready}>
          <figure className="history-photo history-photo-primary"><div className="history-photo-image"><Image src={first.image} alt="" fill sizes="(max-width: 699px) 70vw, 42vw" quality={85} /></div><figcaption>{first.caption}</figcaption></figure>
          <div className="history-chapter-copy"><p className="history-chapter-label">{first.label}</p><p className="history-chapter-year">{first.year}</p><p className="history-chapter-description">{first.text}</p></div>
        </div>
        {enabled && <ArchivePlayer playerRef={playerRef} width={size.width} height={size.height} reducedMotion={reducedMotion} onReady={onReady} />}
      </div>
      <footer className="history-footer" data-identity={identity}>
        <div className="history-year-track" hidden={identity} aria-hidden="true">{heritageChapters.map((chapter, index) => <span key={chapter.year} data-active={index === active}>{chapter.year}</span>)}</div>
      </footer>
    </div>
    <ol className="sr-only">{heritageChapters.map(chapter => <li key={chapter.year}><h3>{chapter.year}: {chapter.label}</h3><p>{chapter.text}</p><p>{chapter.caption}</p></li>)}</ol>
    <article className="sr-only"><h3>Who is MF.Khan?</h3>{heritageBiography.map(chapter => <section key={chapter.label}><h4>{chapter.name || chapter.label}</h4>{chapter.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>)}</article>
  </section>;
}
