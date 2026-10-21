import Lenis from 'lenis';

export function startSmoothScroll() {
  // Let touch devices use native document scrolling, as on the original site.
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const lenis = new Lenis({
    autoRaf: true,
    smoothWheel: true,
    lerp: .085,
    wheelMultiplier: 1,
    syncTouch: false,
    respectReducedMotion: false,
    anchors: true,
    stopInertiaOnNavigate: true,
    allowNestedScroll: true,
    prevent: node => node.hasAttribute('data-lenis-prevent') || node.getAttribute('role') === 'dialog',
  });

  // Radix dialogs lock the body; keep the page stopped while their own content scrolls.
  function syncLock() {
    const locked = document.body.hasAttribute('data-scroll-locked') || getComputedStyle(document.body).overflow === 'hidden';
    if (locked && !lenis.isStopped) lenis.stop();
    else if (!locked && lenis.isStopped) lenis.start();
  }
  const observer = new MutationObserver(syncLock);
  observer.observe(document.body, { attributes: true, attributeFilter: ['data-scroll-locked', 'style', 'class'] });
  function interruptForKeyboard(event: KeyboardEvent) {
    if (!['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) return;
    if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    if (!lenis.isStopped) { lenis.stop(); lenis.start(); }
  }
  window.addEventListener('keydown', interruptForKeyboard);
  syncLock();
  return () => { observer.disconnect(); window.removeEventListener('keydown', interruptForKeyboard); lenis.destroy(); };
}
