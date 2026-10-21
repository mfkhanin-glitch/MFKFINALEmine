import { isFullMotionEnabled } from './motion-preference';

/** Smooth visual scrubbing without intercepting wheel, touch or keyboard scrolling.
 * Work is scheduled only while catching up, and settles within 180ms of input. */
export function createScrollScrubber(render: (value: number) => void, epsilon = .0001) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current: number | undefined;
  let target = 0;
  let raf = 0;
  let previousTime: number | undefined;
  let elapsed = 0;

  function stop() {
    window.cancelAnimationFrame(raf);
    raf = 0;
    previousTime = undefined;
  }
  function tick(time: number) {
    raf = 0;
    const dt = previousTime === undefined ? 16 : Math.max(1, Math.min(64, time - previousTime));
    previousTime = time;
    elapsed += dt;
    current = current! + (target - current!) * (1 - Math.exp(-dt / 42));
    if ((!isFullMotionEnabled() && media.matches) || elapsed >= 180 || Math.abs(target - current) < epsilon) {
      current = target;
      previousTime = undefined;
      render(current);
      return;
    }
    render(current);
    raf = window.requestAnimationFrame(tick);
  }
  function to(value: number, immediate = false) {
    if (value !== target) elapsed = 0;
    target = value;
    // Lenis already interpolates page position; do not add a second layer of lag.
    const pageIsSmoothed = document.documentElement?.classList.contains('lenis');
    if (current === undefined || immediate || pageIsSmoothed || (!isFullMotionEnabled() && media.matches) || document.visibilityState === 'hidden') {
      stop(); current = value; render(value); return;
    }
    if (current === target) { render(target); return; }
    if (!raf) raf = window.requestAnimationFrame(tick);
  }
  function preferenceChanged() { to(target, true); }
  media.addEventListener('change', preferenceChanged);
  return { to, destroy() { stop(); media.removeEventListener('change', preferenceChanged); } };
}
