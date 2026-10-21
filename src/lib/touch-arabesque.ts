import { clamp, curve, lengthOf, volute, type Point } from './arabesque-geometry';

type Tendril = { path: Path2D; length: number; start: number; duration: number; weight: number; bounds: Bounds };
type Bud = { kind: 'shoot' | 'curl' | 'tip'; anchor: Point; heading: number; start: number; depth: number; size: number };
type Bounds = { left: number; right: number; top: number; bottom: number };
type Bloom = {
  x: number; y: number; born: number; reach: number;
  tendrils: Tendril[]; buds: Bud[]; occupied: Point[]; duration: number;
  cursor: Point; lastSprout: Point; sprouted: number; cursorHeading: number;
  stoppedAge?: number;
};
type Gesture = { born: number; blooms: Bloom[]; released: number | null; rewindFrom: number; rewindDuration: number };
const SPEED = 88; // CSS pixels per second, independent of the screen's refresh rate.
const MAX_GROWTH_DEPTH = 256;
const MAX_GROWTH_TENDRILS = 3000;
const MAX_BLOOM_TENDRILS = MAX_GROWTH_TENDRILS + 40;
const MATURE_SHOOTS = 3;
const between = (minimum: number, maximum: number) => minimum + Math.random() * (maximum - minimum);
const project = (point: Point, distance: number, angle: number): Point => ({
  x: point.x + Math.cos(angle) * distance, y: point.y + Math.sin(angle) * distance,
});

function addTendril(bloom: Bloom, points: Point[], start: number, duration: number, weight: number) {
  const path = new Path2D();
  points.forEach((point, index) => {
    if (index) path.lineTo(point.x, point.y); else path.moveTo(point.x, point.y);
  });
  const length = lengthOf(points);
  const bounds = points.reduce((box, point) => ({ left: Math.min(box.left, point.x), right: Math.max(box.right, point.x),
    top: Math.min(box.top, point.y), bottom: Math.max(box.bottom, point.y) }),
  { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity });
  bloom.tendrils.push({ path, length, start, duration, weight, bounds });
  bloom.duration = Math.max(bloom.duration, start + duration);
  bloom.occupied.push(points[points.length - 1]);
  return length;
}

const inside = (point: Point, bounds: Bounds) => point.x >= bounds.left && point.x <= bounds.right && point.y >= bounds.top && point.y <= bounds.bottom;
const contain = (point: Point, bounds: Bounds): Point => ({
  x: Math.max(bounds.left, Math.min(bounds.right, point.x)), y: Math.max(bounds.top, Math.min(bounds.bottom, point.y)),
});

function roomAhead(point: Point, angle: number, bounds: Bounds) {
  const x = Math.cos(angle), y = Math.sin(angle);
  return Math.min(x > .001 ? (bounds.right - point.x) / x : x < -.001 ? (bounds.left - point.x) / x : Infinity,
    y > .001 ? (bounds.bottom - point.y) / y : y < -.001 ? (bounds.top - point.y) / y : Infinity);
}

function chooseHeading(anchor: Point, heading: number, extent: number, bounds: Bounds, flow: number, occupied: Point[]) {
  let best = heading, bestScore = -Infinity;
  for (let candidate = 0; candidate < 24; candidate++) {
    const angle = heading + candidate * Math.PI / 12 + between(-.08, .08);
    const room = roomAhead(anchor, angle, bounds);
    const end = project(anchor, Math.min(extent, Math.max(0, room)), angle);
    const clearance = Math.min(end.x - bounds.left, bounds.right - end.x, end.y - bounds.top, bounds.bottom - end.y);
    const crowding = occupied.reduce((sum, point) => sum + Math.exp(-((point.x - end.x) ** 2 + (point.y - end.y) ** 2) / 1600), 0);
    // Prefer open space and the current scroll direction, with room to curl before an edge.
    const score = Math.min(room / 220, 1) * 1.5 + Math.min(clearance / 45, 1) * .45
      + Math.cos(angle - heading) * .65 + Math.sin(angle) * flow * 1.8
      - Math.max(0, extent - room) / extent * 4 - crowding * .38 + between(0, .32);
    if (score > bestScore) { best = angle; bestScore = score; }
  }
  return best;
}

function makeBuds(): Bud[] {
  const roots = Math.random() < .8 ? 3 : 4;
  const rotation = Math.random() * Math.PI * 2;
  return Array.from({ length: roots }, (_, arm) => ({ kind: 'shoot', anchor: { x: 0, y: 0 },
    heading: rotation + arm * Math.PI * 2 / roots + between(-.35, .35),
    start: arm === 0 ? 0 : between(30, 150), depth: 0, size: between(.8, 1.2),
  })).sort((a, b) => a.start - b.start) as Bud[];
}

function extendGrowth(bloom: Bloom, age: number, bounds: Bounds, flow: number) {
  if (!bloom.buds.length || bloom.buds[0].start > age) return;
  const add = (points: Point[], start: number, duration: number, weight: number) => addTendril(bloom, points, start, duration, weight);
  const curl = (anchor: Point, radius: number, heading: number, side: number, winding: number) =>
    volute({ x: 0, y: 0 }, radius, 1, winding).map(point => ({
      x: anchor.x + point.x * Math.cos(heading) - point.y * side * Math.sin(heading),
      y: anchor.y + point.x * Math.sin(heading) + point.y * side * Math.cos(heading),
    }));

  // Generate just the next piece when its parent reaches the fork. A changed touch
  // position or scroll direction can therefore steer future growth without reshaping old curls.
  for (let step = 0; step < 8 && bloom.buds.length && bloom.buds[0].start <= age; step++) {
    if (bloom.tendrils.length >= MAX_GROWTH_TENDRILS) { bloom.buds = []; break; }
    const bud = bloom.buds.shift()!;
    const { anchor, heading, start, depth, size } = bud;
    if (!inside(anchor, bounds)) continue;
    if (bud.kind === 'shoot') {
      let extent = bloom.reach * (depth === 0 ? between(.04, .075) : between(.085, .17)) * size;
      const aim = chooseHeading(anchor, heading, extent, bounds, flow, bloom.occupied);
      extent = Math.min(extent, roomAhead(anchor, aim, bounds) * .85);
      if (extent < 9) continue;
      const endHeading = aim + between(-.55, .55);
      const end = project(anchor, extent, aim);
      const stem = curve(anchor, contain(project(anchor, extent * .5, heading), bounds),
        contain(project(end, -extent * .4, endHeading), bounds), end, 32);
      const length = lengthOf(stem);
      const duration = length / (SPEED * between(.8, 1.3)) * 1000;
      add(stem, start, duration, Math.max(.48, .78 - depth * .04));
      const index = Math.round(between(.4, .78) * (stem.length - 1));
      const tangent = Math.atan2(stem[index + 1].y - stem[index].y, stem[index + 1].x - stem[index].x);
      const forkStart = start + lengthOf(stem.slice(0, index + 1)) / length * duration;
      bloom.buds.push({ kind: 'curl', anchor: stem[index], heading: tangent, start: forkStart, depth, size: extent * between(.25, .45) });
      // Establish the full, branching shape first, then let a few leading shoots
      // keep exploring. Long holds keep spreading without multiplying every tip.
      const continuing = depth < 7 || bloom.buds.filter(next => next.kind === 'shoot').length < MATURE_SHOOTS;
      if (depth < MAX_GROWTH_DEPTH && continuing) {
        const endTangent = Math.atan2(end.y - stem[stem.length - 2].y, end.x - stem[stem.length - 2].x);
        bloom.buds.push({ kind: 'shoot', anchor: end, heading: endTangent, start: start + duration, depth: depth + 1,
          size: Math.max(.7, Math.min(1.3, size * between(.94, 1.06))) });
        if (depth < 2 && Math.random() < (depth === 0 ? .7 : .25)) {
          bloom.buds.push({ kind: 'shoot', anchor: stem[index], heading: tangent + (Math.random() < .5 ? -1 : 1) * between(.7, 1.4),
            start: forkStart, depth: depth + 1, size: size * between(.75, .95) });
        }
      } else {
        bloom.buds.push({ kind: 'curl', anchor: end, heading: endHeading, start: start + duration, depth, size: extent * .4 });
      }
    } else {
      let radius = size;
      const side = Math.random() < .5 ? -1 : 1;
      const aim = chooseHeading(anchor, heading, radius * 2.8, bounds, flow, bloom.occupied) - side * .5;
      const winding = Math.random() < .2 ? -1 : 1;
      let points = curl(anchor, radius, aim, side, winding);
      while (radius > 4 && !points.every(point => inside(point, bounds))) {
        radius *= .75;
        points = curl(anchor, radius, aim, side, winding);
      }
      if (radius <= 4) continue;
      const duration = 450 + radius * between(15, 25);
      const length = add(points, start, duration, bud.kind === 'tip' ? .7 : 1);
      if (bud.kind === 'curl' && radius > 13 && Math.random() < .5) {
        const index = Math.floor(between(38, 65));
        bloom.buds.push({ kind: 'tip', anchor: points[index], heading: aim + between(-.8, .8),
          start: start + lengthOf(points.slice(0, index + 1)) / length * duration, depth, size: radius * between(.35, .55) });
      }
    }
    bloom.buds.sort((a, b) => a.start - b.start);
  }
}

export function mountTouchArabesque(canvas: HTMLCanvasElement, root: HTMLElement) {
  const context = canvas.getContext('2d');
  if (!context) return () => {};
  let width = 0, height = 0, rootHeight = 0, rootTop = 0, rootLeft = 0, heroBottom = 0;
  let frame = 0, disposed = false, needsLayout = true;
  let finger: { id: number; x: number; y: number } | null = null;
  let active: Bloom | null = null;
  let gesture: Gesture | null = null;
  let gestures: Gesture[] = [];
  let previousScroll = window.scrollY, scrollFlow = 0, flowUpdated = 0;

  function layout() {
    const bounds = root.getBoundingClientRect();
    width = Math.round(bounds.width);
    height = Math.ceil(window.innerHeight + 100);
    rootHeight = Math.ceil(bounds.height);
    rootTop = bounds.top + window.scrollY;
    rootLeft = bounds.left;
    const hero = root.querySelector<HTMLElement>('.craft-hero');
    heroBottom = hero ? hero.getBoundingClientRect().bottom + window.scrollY - rootTop : 0;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    needsLayout = false;
  }

  function positionFinger(now: number) {
    if (!finger) return;
    const x = finger.x - rootLeft, y = finger.y + window.scrollY - rootTop;
    if (active && active.tendrils.length >= MAX_BLOOM_TENDRILS) {
      // Keep long gestures bounded while the newest growth continues from the finger.
      active.stoppedAge = now - active.born;
      active.buds = [];
      active = null;
    }
    if (!active && y >= heroBottom && y < rootHeight) {
      const reach = Math.min(820, Math.max(420, Math.hypot(width, window.innerHeight) * .65));
      active = { x, y, born: now, reach, tendrils: [], buds: makeBuds(), occupied: [], duration: 0,
        cursor: { x: 0, y: 0 }, lastSprout: { x: 0, y: 0 }, sprouted: 0, cursorHeading: 0 };
      if (!gesture) {
        gesture = { born: now, blooms: [], released: null, rewindFrom: now, rewindDuration: 0 };
        gestures.push(gesture);
      }
      gesture.blooms.push(active);
    }
    if (active) {
      const next = { x: x - active.x, y: y - active.y };
      const distance = Math.hypot(next.x - active.cursor.x, next.y - active.cursor.y);
      if (distance >= 3) {
        const heading = Math.atan2(next.y - active.cursor.y, next.x - active.cursor.x);
        const age = now - active.born;
        // The growing tip follows the finger; existing ink stays attached to the page.
        // Branches sprout along the trail; its timeline also lets it unwind on release.
        addTendril(active, curve(active.cursor, project(active.cursor, distance * .3, active.cursorHeading || heading),
          project(next, -distance * .3, heading), next, 8), Math.max(0, age - 60), 60, .62);
        active.cursor = next;
        active.cursorHeading = heading;
        if (Math.hypot(next.x - active.lastSprout.x, next.y - active.lastSprout.y) >= 28 && age - active.sprouted >= 100) {
          active.buds.push({ kind: 'shoot', anchor: next, heading: heading + between(-1.1, 1.1), start: age, depth: 1, size: between(.85, 1.1) });
          active.buds.sort((a, b) => a.start - b.start);
          active.lastSprout = next;
          active.sprouted = age;
        }
      }
    }
  }

  function draw(now: number) {
    frame = 0;
    if (disposed || document.hidden || !canvas.isConnected) return;
    if (needsLayout) layout();
    positionFinger(now);
    if (active && finger) {
      const viewport = window.visualViewport;
      const top = Math.max((viewport?.offsetTop ?? 0) + 14, heroBottom + rootTop - window.scrollY + 14);
      const bottom = Math.min((viewport?.offsetTop ?? 0) + (viewport?.height ?? window.innerHeight) - 14, rootHeight + rootTop - window.scrollY - 14);
      const originY = active.y + rootTop - window.scrollY;
      const bounds = { left: Math.min(active.cursor.x, 14 - active.x), right: Math.max(active.cursor.x, width - 14 - active.x),
        top: Math.min(active.cursor.y, top - originY), bottom: Math.max(active.cursor.y, bottom - originY) };
      extendGrowth(active, now - active.born, bounds, scrollFlow * Math.exp(-(now - flowUpdated) / 1600));
    }
    const offset = Math.max(0, Math.min(window.scrollY - rootTop, Math.max(0, rootHeight - height)));
    canvas.style.transform = `translate3d(0, ${offset}px, 0)`;
    context!.clearRect(0, 0, width, height);
    context!.save();
    context!.translate(0, -offset);
    // Keep the homepage film clear; other routes can draw from the top of the page.
    context!.beginPath();
    context!.rect(0, heroBottom, width, Math.max(0, rootHeight - heroBottom));
    context!.clip();
    context!.strokeStyle = '#E8E0D0';
    context!.lineCap = 'round';
    context!.lineJoin = 'round';
    let animating = false;
    gestures = gestures.filter(trail => trail.released === null || now - trail.released < trail.rewindDuration);
    for (const trail of gestures) {
      let time = now;
      if (trail.released !== null) {
        const progress = clamp((now - trail.released) / trail.rewindDuration);
        const eased = progress * progress * (3 - 2 * progress);
        time = trail.rewindFrom - (trail.rewindFrom - trail.born) * eased;
        animating = true;
      }
      for (const bloom of trail.blooms) {
        const age = Math.min(time - bloom.born, bloom.stoppedAge ?? Infinity);
        if (bloom === active && (age < bloom.duration || bloom.buds.length)) animating = true;
        if (age <= 0) continue;
        context!.save();
        context!.translate(bloom.x, bloom.y);
        context!.setLineDash([]);
        context!.lineDashOffset = 0;
        let dashed = false, previousWeight = -1;
        for (const tendril of bloom.tendrils) {
          if (bloom.y + tendril.bounds.bottom < offset - 2 || bloom.y + tendril.bounds.top > offset + height + 2
            || bloom.x + tendril.bounds.right < -2 || bloom.x + tendril.bounds.left > width + 2) continue;
          const progress = clamp((age - tendril.start) / tendril.duration);
          if (progress <= 0) continue;
          if (tendril.weight !== previousWeight) {
            context!.globalAlpha = .24 * tendril.weight;
            context!.lineWidth = tendril.weight === 1 ? 1.3 : 1.1;
            previousWeight = tendril.weight;
          }
          // Completed curls are solid strokes. Only the live tips need dash clipping;
          // avoiding thousands of full-length dashes keeps extended holds inexpensive.
          if (progress < 1) {
            context!.setLineDash([tendril.length, tendril.length]);
            context!.lineDashOffset = tendril.length * (1 - progress);
            dashed = true;
          } else if (dashed) {
            context!.setLineDash([]);
            context!.lineDashOffset = 0;
            dashed = false;
          }
          context!.stroke(tendril.path);
        }
        context!.restore();
      }
    }
    context!.restore();
    if (canvas.dataset.arabesqueReady !== 'true') canvas.dataset.arabesqueReady = 'true';
    if (animating && window.scrollY < rootTop + rootHeight && window.scrollY + window.innerHeight > rootTop) schedule();
  }

  function schedule() { if (!disposed && !frame && !document.hidden) frame = requestAnimationFrame(draw); }
  function onScroll() {
    const delta = window.scrollY - previousScroll;
    previousScroll = window.scrollY;
    if (finger && Math.abs(delta) > .5) {
      scrollFlow = scrollFlow * .25 + Math.sign(delta) * .75;
      flowUpdated = performance.now();
    }
    schedule();
  }
  function resize() { needsLayout = true; schedule(); }
  function release() {
    const now = performance.now();
    if (active && finger) positionFinger(now);
    if (gesture) {
      gesture.released = now;
      gesture.rewindFrom = Math.max(gesture.born, ...gesture.blooms.map(bloom =>
        bloom.born + Math.min(now - bloom.born, bloom.stoppedAge ?? Infinity, bloom.duration)));
      gesture.rewindDuration = Math.min(2400, Math.max(600, (gesture.rewindFrom - gesture.born) * .65));
      gesture.blooms.forEach(bloom => { bloom.buds = []; });
      gesture = null;
    }
    active = null;
    finger = null;
    scrollFlow = 0;
    schedule();
  }
  function onTouchStart(event: TouchEvent) {
    if (event.touches.length !== 1) { release(); return; }
    if (!(event.target instanceof Element) || !root.contains(event.target)
      || event.target.closest('input, textarea, select, [contenteditable="true"], [role="dialog"], [data-lenis-prevent-touch], .delivery-globe-stage')) return;
    const touch = event.touches[0];
    finger = { id: touch.identifier, x: touch.clientX, y: touch.clientY };
    schedule();
  }
  function onTouchMove(event: TouchEvent) {
    if (!finger) return;
    if (event.touches.length !== 1) { release(); return; }
    const touch = Array.from(event.touches).find(item => item.identifier === finger!.id);
    if (!touch) { release(); return; }
    finger.x = touch.clientX;
    finger.y = touch.clientY;
    schedule();
  }
  function onTouchEnd(event: TouchEvent) {
    const touch = finger && Array.from(event.changedTouches).find(item => item.identifier === finger!.id);
    if (finger && touch) { finger.x = touch.clientX; finger.y = touch.clientY; }
    release();
  }
  function onVisibilityChange() {
    if (document.hidden) {
      release();
      cancelAnimationFrame(frame);
      frame = 0;
      finger = null;
      active = null;
      gestures = [];
      context!.clearRect(0, 0, width, height);
    } else schedule();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(root);
  // Passive Touch Events keep tracking during native scrolling, when Pointer Events can be cancelled.
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: true });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('touchcancel', onTouchEnd, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', resize);
  window.addEventListener('blur', release);
  window.visualViewport?.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', onVisibilityChange);
  schedule();
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('touchend', onTouchEnd);
    window.removeEventListener('touchcancel', onTouchEnd);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', resize);
    window.removeEventListener('blur', release);
    window.visualViewport?.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', onVisibilityChange);
  };
}
