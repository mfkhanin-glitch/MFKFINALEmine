import { curve, lengthOf, volute, type Point } from './arabesque-geometry';

type Ornament = { d: string; delay: number; duration: number; weight: number; corner: string };

export function makeHeroArabesque(width: number, height: number, headerBottom = 0) {
  const ornaments: Ornament[] = [];
  const inset = Math.max(12, Math.min(24, width * .03));
  const armX = Math.min(340, width * .32);
  const armY = Math.min(235, (height - headerBottom) * .24);

  // Each corner has its own seed, with two arms growing along the adjoining edges.
  // The middle of every edge stays open; no vertical border connects the corners.
  for (const [sideX, sideY, initialSeed, corner] of [
    [1, 1, 1940, 'top-left'], [-1, 1, 7281, 'top-right'],
    [1, -1, 8603, 'bottom-left'], [-1, -1, 12287, 'bottom-right'],
  ] as const) {
    let seed: number = initialSeed;
    const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    const origin = { x: sideX === 1 ? inset : width - inset, y: sideY === 1 ? headerBottom + inset : height - inset };
    const add = (points: Point[], delay: number, duration: number, weight: number) => {
      ornaments.push({
        d: points.map((point, index) => `${index ? 'L' : 'M'}${(origin.x + sideX * point.x).toFixed(1)},${(origin.y + sideY * point.y).toFixed(1)}`).join(' '),
        delay, duration, weight, corner,
      });
      return lengthOf(points);
    };
    const delay = .4 + random() * .25;
    const root = { x: 6, y: 6 };
    const cornerRadius = Math.min(armX, armY) * (.15 + random() * .025);
    add(volute(root, cornerRadius, 1, random() < .5 ? -1 : 1), delay, 1.3, .94);

    for (const vertical of [false, true]) {
      const span = (vertical ? armY : armX) * (.9 + random() * .1);
      const local = (along: number, inward: number): Point => vertical ? { x: inward, y: along } : { x: along, y: inward };
      const trunk = curve(root, local(span * .23, -5), local(span * .67, 19 + random() * 8), local(span, 3 + random() * 5), 52);
      const trunkDelay = delay + (vertical ? .12 : 0);
      const trunkDuration = 2.6 + random() * .3;
      const trunkLength = add(trunk, trunkDelay, trunkDuration, .72);
      for (let branch = 0; branch < 3; branch++) {
        const fraction = .2 + branch * .26 + (random() - .5) * .055;
        const index = Math.round(fraction * (trunk.length - 1));
        const radius = Math.min(span * (.1 + random() * .045), Math.min(armX, armY) * .22);
        const winding = random() < .4 ? -1 : 1;
        const points = volute(trunk[index], radius, 1, winding);
        const branchDelay = trunkDelay + lengthOf(trunk.slice(0, index + 1)) / trunkLength * trunkDuration;
        const duration = .8 + random() * .35;
        const branchLength = add(points, branchDelay, duration, .85 + random() * .15);
        const fork = 36 + Math.floor(random() * 20);
        const forkDelay = branchDelay + lengthOf(points.slice(0, fork + 1)) / branchLength * duration;
        add(volute(points[fork], radius * (.32 + random() * .15), 1, -winding), forkDelay, .6 + random() * .2, .62);
      }
    }
  }

  return { ornaments, finish: Math.max(...ornaments.map(ornament => ornament.delay + ornament.duration)) + .3 };
}
