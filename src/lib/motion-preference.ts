/** The site owner explicitly enables its animation experience independently of OS settings. */
export function isFullMotionEnabled() {
  return typeof document !== 'undefined' && document.documentElement?.dataset.motion === 'full';
}
