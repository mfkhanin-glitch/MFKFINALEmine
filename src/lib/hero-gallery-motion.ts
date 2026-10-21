export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function heroGalleryPose(index: number, position: number, width: number, count: number) {
  const distance = ((index - position + count / 2) % count + count) % count - count / 2;
  const depth = Math.min(Math.abs(distance), 2);
  const angle = distance * .82;
  const spread = clamp(width * .48, 170, 680);
  return {
    transform: `translate(-50%, -50%) translate3d(${Math.sin(angle) * spread}px, ${depth * depth * 22}px, ${-depth * 220}px) rotateY(${-distance * 18}deg) rotateZ(${distance * 2}deg) scale(${1.08 - depth * .16})`,
    opacity: clamp(1 - depth * .58, 0, 1),
    brightness: 1 - depth * .24,
    zIndex: 20 - Math.round(depth * 5),
  };
}

export const HERO_GALLERY_FRACTION = 9 / 17;

function ease(value: number) {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}

export function heroPositionFromProgress(progress: number, count: number) {
  const raw = clamp(progress, 0, 1) * (count - 1);
  const whole = Math.floor(raw);
  return whole + ease((raw - whole - .12) / .76);
}

export function heroScrollPosition(top: number, height: number, frameHeight: number, count: number) {
  return heroPositionFromProgress(clamp(-top / Math.max(1, height - frameHeight), 0, 1), count);
}

export function heroOpeningPose(progress: number) {
  return { imageScale: 1.1 - .1 * ease(progress / .4) };
}

/** Reveal the cutting footage, hold it open, then settle the seam at the bottom. */
export function heroFilmPose(progress: number) {
  const reveal = ease((progress - .12) / .38);
  const exit = ease((progress - .93) / .07);
  const centre = 50 + exit * 49.8;
  const slope = 22 * (1 - exit);
  const half = 48 * reveal * (1 - exit);
  const left = centre + slope;
  const right = centre - slope;
  return {
    clipPath: `polygon(0 ${left - half}%, 100% ${right - half}%, 100% ${right + half}%, 0 ${left + half}%)`,
    upperSeam: `M0 ${(left - half) * 10} L1000 ${(right - half) * 10}`,
    lowerSeam: `M0 ${(left + half) * 10} L1000 ${(right + half) * 10}`,
    line: ease((progress - .08) / .12),
    exit,
    handoff: ease((progress - .12) / .38),
  };
}
