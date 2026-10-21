'use client';

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from 'react';
import { makeHeroArabesque } from '@/lib/hero-arabesque';

export function HeroArabesque() {
  const rootRef = useRef<HTMLDivElement>(null);
  const id = useId().replaceAll(':', '');
  const [size, setSize] = useState({ width: 0, height: 0, top: 0 });
  const drawing = useMemo(() => size.width ? makeHeroArabesque(size.width, size.height, size.top) : null, [size]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let visible = true;
    const playback = () => { root.dataset.playing = String(visible && !document.hidden); };
    const header = document.querySelector<HTMLElement>('.site-header[data-home="true"]');
    const resize = new ResizeObserver(() => {
      const bounds = root.getBoundingClientRect();
      const width = Math.round(bounds.width), height = Math.round(bounds.height);
      const top = Math.max(0, Math.round((header?.getBoundingClientRect().bottom ?? bounds.top) - bounds.top));
      setSize(previous => previous.width === width && previous.height === height && previous.top === top ? previous : { width, height, top });
    });
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; playback(); });
    resize.observe(root);
    if (header) resize.observe(header);
    visibility.observe(root);
    document.addEventListener('visibilitychange', playback);
    playback();
    return () => {
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', playback);
    };
  }, []);

  return <div ref={rootRef} className="craft-hero-arabesque" aria-hidden="true">
    {drawing && <svg width="100%" height="100%" viewBox={`0 0 ${size.width} ${size.height}`} focusable="false"
      style={{ '--arabesque-finish': `${drawing.finish}s`, '--arabesque-sweep': `${size.width * 1.75}px` } as CSSProperties}>
      <defs>
        <g id={`${id}-pattern`} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {drawing.ornaments.map((ornament, index) => <path key={index} id={`${id}-path-${index}`}
            d={ornament.d} data-corner={ornament.corner} pathLength={1} strokeWidth={ornament.weight > .8 ? 1.8 : 1.5}
            strokeOpacity={ornament.weight} vectorEffect="non-scaling-stroke" />)}
        </g>
        <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x={0} y={0} width={size.width} height={size.height}>
          <use href={`#${id}-pattern`} stroke="white" />
        </mask>
        <linearGradient id={`${id}-gleam`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C5A45A" stopOpacity="0" />
          <stop offset="32%" stopColor="#D4AF62" stopOpacity=".24" />
          <stop offset="55%" stopColor="#F5DF9C" stopOpacity=".9" />
          <stop offset="72%" stopColor="#D4AF62" stopOpacity=".3" />
          <stop offset="100%" stopColor="#C5A45A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="hero-arabesque-gold" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {drawing.ornaments.map((ornament, index) => <use key={index} href={`#${id}-path-${index}`}
          className="hero-arabesque-draw"
          style={{ '--arabesque-delay': `${ornament.delay}s`, '--arabesque-duration': `${ornament.duration}s` } as CSSProperties} />)}
      </g>
      <g mask={`url(#${id}-mask)`}>
        <rect className="hero-arabesque-gleam" x={-size.width * .36} y={0} width={size.width * .34}
          height={size.height} fill={`url(#${id}-gleam)`} />
      </g>
    </svg>}
  </div>;
}
