import { clamp, curve, lengthOf, volute, type Point } from './arabesque-geometry';

type Tendril = { path: Path2D; length: number; start: number; duration: number; weight: number };
type Vine = { top: number; bottom: number; tendrils: Tendril[] };

function makeVine(width: number, top: number, height: number, side: number, seed: number): Vine {
  // Fixed seeds keep the drawing stable across scrolls and repeat visits.
  let state = seed;
  const random = () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };
  const reach = Math.min(300, Math.max(155, width * .22));
  const edge = width < 600 ? 6 : 22;
  const x = side === 1 ? edge : width - edge;
  const trunk = curve({ x, y: top }, { x: x + side * reach * .45, y: top + height * .25 },
    { x: x - side * reach * .28, y: top + height * .66 }, { x: x + side * reach * .12, y: top + height }, 60);
  const tendrils: Tendril[] = [];
  const add = (points: Point[], start: number, duration: number, weight: number) => {
    const path = new Path2D();
    path.moveTo(points[0].x, points[0].y);
    points.slice(1).forEach(point => path.lineTo(point.x, point.y));
    const length = lengthOf(points);
    tendrils.push({ path, length, start, duration, weight });
    return length;
  };
  const trunkLength = add(trunk, 0, .72, 1);
  [.13, .41, .7].forEach((position, index) => {
    const anchorIndex = Math.round(position * (trunk.length - 1));
    const start = lengthOf(trunk.slice(0, anchorIndex + 1)) / trunkLength * .72;
    const radius = reach * (.28 + random() * .12);
    const branch = volute(trunk[anchorIndex], radius, side, side * (index === 1 ? -1 : 1));
    const branchLength = add(branch, start, .24, .85);
    const forkIndex = 43 + Math.floor(random() * 12);
    const forkStart = start + lengthOf(branch.slice(0, forkIndex + 1)) / branchLength * .24;
    add(volute(branch[forkIndex], radius * (.32 + random() * .13), side, -side), forkStart, .16, .62);
  });
  return { top: top - reach * .35, bottom: top + height + reach * .35, tendrils };
}

export function mountScrollArabesque(canvas: HTMLCanvasElement, root: HTMLElement) {
  const context = canvas.getContext('2d');
  if (!context) return () => {};
  let width = 0, height = 0, rootHeight = 0, rootTop = 0, frame = 0, disposed = false;
  let vines: Vine[] = [];
  let needsLayout = true;
  let ink: CanvasGradient;

  function layout() {
    const bounds = root.getBoundingClientRect();
    width = Math.round(bounds.width);
    height = Math.ceil(window.innerHeight + 100);
    rootHeight = Math.ceil(bounds.height);
    rootTop = bounds.top + window.scrollY;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    ink = context!.createLinearGradient(0, 0, width, 0);
    ink.addColorStop(0, 'rgba(232, 224, 208, .27)');
    ink.addColorStop(.3, 'rgba(232, 224, 208, .12)');
    ink.addColorStop(.5, 'rgba(232, 224, 208, .035)');
    ink.addColorStop(.7, 'rgba(232, 224, 208, .12)');
    ink.addColorStop(1, 'rgba(232, 224, 208, .27)');
    const hero = root.querySelector<HTMLElement>('.craft-hero');
    const start = (hero?.offsetHeight ?? window.innerHeight) + 32;
    const spacing = width < 600 ? 480 : 610;
    vines = [];
    for (let y = start, band = 0; y < rootHeight; y += spacing, band++) {
      vines.push(makeVine(width, y, spacing * .9, 1, 1940 + band * 31));
      vines.push(makeVine(width, y + spacing * .24, spacing * .88, -1, 7281 + band * 47));
    }
    needsLayout = false;
  }

  function draw() {
    frame = 0;
    if (disposed || document.hidden) return;
    if (needsLayout) layout();
    if (window.scrollY > rootTop + rootHeight || window.scrollY + window.innerHeight < rootTop) return;
    const offset = Math.max(0, Math.min(window.scrollY - rootTop, Math.max(0, rootHeight - height)));
    canvas.style.transform = `translate3d(0, ${offset}px, 0)`;
    context!.clearRect(0, 0, width, height);
    context!.save();
    context!.translate(0, -offset);
    context!.strokeStyle = ink;
    context!.lineCap = 'round';
    context!.lineJoin = 'round';
    for (const vine of vines) {
      if (vine.bottom < offset || vine.top > offset + height) continue;
      const growth = clamp((window.scrollY - rootTop + window.innerHeight * .88 - vine.top) / (vine.bottom - vine.top + window.innerHeight * .22));
      for (const tendril of vine.tendrils) {
        const progress = clamp((growth - tendril.start) / tendril.duration);
        if (progress <= 0) continue;
        context!.globalAlpha = tendril.weight;
        context!.lineWidth = tendril.weight === 1 ? 1.1 : .85;
        context!.setLineDash([tendril.length, tendril.length]);
        context!.lineDashOffset = tendril.length * (1 - progress);
        context!.stroke(tendril.path);
      }
    }
    context!.restore();
    if (canvas.dataset.arabesqueReady !== 'true') canvas.dataset.arabesqueReady = 'true';
  }

  function schedule() { if (!disposed && !frame && !document.hidden) frame = requestAnimationFrame(draw); }
  function resize() { needsLayout = true; schedule(); }
  const observer = new ResizeObserver(resize);
  observer.observe(root);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', resize);
  window.visualViewport?.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', schedule);
  schedule();
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', resize);
    window.visualViewport?.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', schedule);
  };
}
