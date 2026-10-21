"use client";

import { useSyncExternalStore } from 'react';
import { isFullMotionEnabled } from '@/lib/motion-preference';

const query = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => !isFullMotionEnabled() && window.matchMedia(query).matches,
    () => false,
  );
}
