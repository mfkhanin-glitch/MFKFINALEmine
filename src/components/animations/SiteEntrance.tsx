'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

export function SiteEntrance({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const previousPath = useRef(pathname);

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    const container = containerRef.current;
    if (!container) return;

    // Fade the existing shell without remounting navigation, wishlist state, or the footer.
    container.getAnimations().forEach(animation => animation.cancel());
    const entrance = container.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 1100,
      easing: 'cubic-bezier(.22, .61, .36, 1)',
    });
    return () => entrance.cancel();
  }, [pathname]);

  return (
    <div ref={containerRef} className="site-entrance flex min-h-screen flex-col">
      {children}
    </div>
  );
}
