/** Keep the iPhone's extra video area above the first reachable page position. */
export function maintainHeroOpening() {
  const header = document.querySelector<HTMLElement>('.site-header[data-home="true"]');
  if (!header) return;
  let minimumScroll = parseFloat(getComputedStyle(header).top) || 0;
  if (minimumScroll <= 0) return;

  const root = document.documentElement;
  root.dataset.heroScrollBoundary = 'true';
  let firstFrame = 0;
  let secondFrame = 0;
  let lastTouch: { x: number; y: number } | null = null;

  function pageIsLocked() {
    return document.body.hasAttribute('data-scroll-locked')
      || getComputedStyle(document.body).overflow === 'hidden'
      || (window.visualViewport?.scale ?? 1) > 1.01;
  }

  function enforceBoundary() {
    if (!pageIsLocked() && window.scrollY < minimumScroll) {
      window.scrollTo({ top: minimumScroll, behavior: 'instant' });
    }
  }

  function scheduleBoundary() {
    cancelAnimationFrame(firstFrame);
    cancelAnimationFrame(secondFrame);
    firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(enforceBoundary);
    });
  }

  function updateBoundary() {
    minimumScroll = parseFloat(getComputedStyle(header!).top) || 0;
    scheduleBoundary();
  }

  function hasInnerScroll(target: EventTarget | null) {
    if (!(target instanceof Element)) return false;
    if (target.closest('[role="dialog"], [data-lenis-prevent-touch], input, textarea, select, [contenteditable="true"]')) return true;
    for (let node: Element | null = target; node && node !== document.body; node = node.parentElement) {
      if (node.scrollTop > 0 && node.scrollHeight > node.clientHeight + 1
        && /auto|scroll/.test(getComputedStyle(node).overflowY)) return true;
    }
    return false;
  }

  function onTouchStart(event: TouchEvent) {
    lastTouch = event.touches.length === 1
      ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
      : null;
  }

  function onTouchMove(event: TouchEvent) {
    if (event.touches.length !== 1) { lastTouch = null; return; }
    const touch = event.touches[0];
    const previous = lastTouch;
    lastTouch = { x: touch.clientX, y: touch.clientY };
    if (!previous || pageIsLocked() || hasInnerScroll(event.target)) return;
    const downwardDrag = touch.clientY - previous.y;
    if (downwardDrag <= 0 || Math.abs(touch.clientX - previous.x) > downwardDrag) return;
    if (downwardDrag > window.scrollY - minimumScroll && event.cancelable) {
      event.preventDefault();
      window.scrollTo({ top: minimumScroll, behavior: 'instant' });
    }
  }

  function onTouchEnd() { lastTouch = null; }

  function onWheel(event: WheelEvent) {
    if (event.ctrlKey || event.deltaY >= 0 || Math.abs(event.deltaX) > Math.abs(event.deltaY)
      || pageIsLocked() || hasInnerScroll(event.target)) return;
    const distance = -event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
    if (distance > window.scrollY - minimumScroll && event.cancelable) {
      event.preventDefault();
      window.scrollTo({ top: minimumScroll, behavior: 'instant' });
    }
  }

  // Reapply the boundary after a menu releases its scroll lock or Safari restores a page.
  const observer = new MutationObserver(scheduleBoundary);
  observer.observe(document.body, { attributes: true, attributeFilter: ['data-scroll-locked', 'style'] });
  window.addEventListener('scroll', enforceBoundary, { passive: true });
  window.addEventListener('resize', updateBoundary);
  window.addEventListener('pageshow', updateBoundary);
  window.addEventListener('load', scheduleBoundary, { once: true });
  window.visualViewport?.addEventListener('resize', updateBoundary);
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('touchcancel', onTouchEnd, { passive: true });
  window.addEventListener('wheel', onWheel, { passive: false });
  scheduleBoundary();

  return () => {
    cancelAnimationFrame(firstFrame);
    cancelAnimationFrame(secondFrame);
    observer.disconnect();
    delete root.dataset.heroScrollBoundary;
    window.removeEventListener('scroll', enforceBoundary);
    window.removeEventListener('resize', updateBoundary);
    window.removeEventListener('pageshow', updateBoundary);
    window.removeEventListener('load', scheduleBoundary);
    window.visualViewport?.removeEventListener('resize', updateBoundary);
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('touchend', onTouchEnd);
    window.removeEventListener('touchcancel', onTouchEnd);
    window.removeEventListener('wheel', onWheel);
  };
}
