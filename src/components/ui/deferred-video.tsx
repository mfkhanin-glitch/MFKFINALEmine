'use client';

import { useEffect, useRef } from 'react';

interface DeferredVideoProps {
  src: string;
  poster: string;
  className?: string;
}

export function DeferredVideo({ src, poster, className }: DeferredVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let visible = false;
    let loaded = false;
    function syncPlayback() {
      if (loaded && visible && document.visibilityState === 'visible') {
        void video!.play().catch(() => {});
      } else video!.pause();
    }
    const nearby = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      loaded = true;
      video.poster = poster;
      video.src = src;
      video.load();
      syncPlayback();
      nearby.disconnect();
    }, { rootMargin: '300px' });
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    nearby.observe(video);
    viewport.observe(video);
    video.addEventListener('canplay', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      nearby.disconnect();
      viewport.disconnect();
      video.removeEventListener('canplay', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, [src, poster]);

  return <video ref={videoRef} loop muted playsInline preload="none" className={className} />;
}
