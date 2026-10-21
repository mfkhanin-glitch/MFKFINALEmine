'use client';

import { useEffect, useRef } from 'react';

export function HomeArabesque() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = canvas?.closest<HTMLElement>('.home-page');
    if (!canvas || !root) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    let generation = 0;
    const mobile = window.matchMedia('(max-width: 800px), (max-width: 1024px) and (pointer: coarse)');

    async function mount() {
      const current = ++generation;
      cleanup?.();
      cleanup = undefined;
      // Resizing the bitmap clears the previous mode immediately, including its transform.
      canvas!.width = canvas!.width;
      canvas!.style.transform = '';
      delete canvas!.dataset.arabesqueReady;
      const touch = mobile.matches;
      canvas!.dataset.arabesqueMode = touch ? 'off' : 'scroll';
      if (touch) return;
      try {
        const renderer = (await import('@/lib/scroll-arabesque')).mountScrollArabesque;
        if (!disposed && current === generation) cleanup = renderer(canvas!, root!);
      } catch { /* This decorative layer must never block the page. */ }
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void mount();
      mobile.addEventListener('change', mount);
    }, { rootMargin: '360px' });
    observer.observe(root);
    return () => { disposed = true; observer.disconnect(); mobile.removeEventListener('change', mount); cleanup?.(); };
  }, []);

  return <div className="home-arabesque" aria-hidden="true"><canvas ref={canvasRef} className="home-arabesque-canvas" /></div>;
}
