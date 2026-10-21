'use client';

import { useEffect, useState } from 'react';
import { SiteLoadingMark } from '@/components/brand/SiteLoadingMark';

export function SiteLoader() {
  const [leaving, setLeaving] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Reveal as soon as the opening has an image. Never wait for the whole film.
    const poster = document.querySelector<HTMLImageElement>('.craft-hero-film picture img');
    const video = document.querySelector<HTMLVideoElement>('.craft-hero-film video');
    let finished = false;
    let removeTimer: ReturnType<typeof setTimeout> | undefined;
    const reveal = () => {
      if (finished) return;
      finished = true;
      setLeaving(true);
      removeTimer = setTimeout(() => setVisible(false), 850);
    };
    const frame = requestAnimationFrame(() => {
      if (!poster || (poster.complete && poster.naturalWidth > 0) || (video && video.readyState >= 2)) reveal();
    });
    poster?.addEventListener('load', reveal);
    poster?.addEventListener('error', reveal);
    video?.addEventListener('loadeddata', reveal);
    const fallback = setTimeout(reveal, 3500);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(fallback);
      clearTimeout(removeTimer);
      poster?.removeEventListener('load', reveal);
      poster?.removeEventListener('error', reveal);
      video?.removeEventListener('loadeddata', reveal);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      id="site-loader"
      role="status"
      aria-label="Loading MF.Khan International"
      aria-hidden={leaving || undefined}
      data-leaving={leaving || undefined}
      style={{ position: 'fixed', inset: 0, zIndex: 2147483000, display: 'grid', placeItems: 'center', background: '#1a0505', color: '#f5f0e5', pointerEvents: 'none' }}
    >
      <SiteLoadingMark />
    </div>
  );
}
