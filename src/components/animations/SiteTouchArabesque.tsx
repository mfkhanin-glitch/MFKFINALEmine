'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export function SiteTouchArabesque() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = canvas?.closest<HTMLElement>('.site-entrance');
    if (!canvas || !root) return;
    const mobile = window.matchMedia('(max-width: 800px), (max-width: 1024px) and (pointer: coarse)');
    let cleanup: (() => void) | undefined;
    let generation = 0;
    let disposed = false;
    async function mount() {
      const current = ++generation;
      cleanup?.();
      cleanup = undefined;
      canvas!.width = canvas!.width;
      canvas!.style.transform = '';
      delete canvas!.dataset.arabesqueReady;
      root!.toggleAttribute('data-site-touch', mobile.matches);
      canvas!.dataset.arabesqueMode = mobile.matches ? 'touch' : 'off';
      if (!mobile.matches) return;
      try {
        const { mountTouchArabesque } = await import('@/lib/touch-arabesque');
        if (!disposed && generation === current) cleanup = mountTouchArabesque(canvas!, root!);
      } catch { /* Decoration must never block navigation or content. */ }
    }
    void mount();
    mobile.addEventListener('change', mount);
    return () => {
      disposed = true;
      mobile.removeEventListener('change', mount);
      cleanup?.();
      root.removeAttribute('data-site-touch');
    };
  }, [pathname]);

  return <div className="site-touch-arabesque" aria-hidden="true"><canvas ref={canvasRef} className="site-touch-arabesque-canvas" /></div>;
}
