'use client';

import { useEffect, useId, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { isEthnicWear } from '@/lib/tailoring-cursor';

// Matching vertices let the two bow wings unfold into the two halves of a tie.
const BOW_LEFT = [23, 13, 6, 6, 5, 16, 6, 26, 23, 19];
const BOW_RIGHT = [25, 13, 42, 6, 43, 16, 42, 26, 25, 19];
const TIE_LEFT = [24, 18, 20, 22, 17, 43, 24, 50, 24, 29];
const TIE_RIGHT = [24, 18, 28, 22, 31, 43, 24, 50, 24, 29];
const NATIVE_CURSOR_TARGETS = 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), iframe, [data-native-cursor]';

export function TailoringCursor() {
  const pathname = usePathname();
  const route = useRef(pathname);
  const cursorRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<SVGPolygonElement>(null);
  const rightRef = useRef<SVGPolygonElement>(null);
  const shineRef = useRef<SVGLinearGradientElement>(null);
  const refreshRef = useRef<(() => void) | null>(null);
  const gradientId = useId();
  const clothId = `${gradientId}-cloth`;
  const whiteId = `${gradientId}-white`;
  const shearsId = `${gradientId}-shears`;

  useEffect(() => {
    route.current = pathname;
    refreshRef.current?.();
  }, [pathname]);

  useEffect(() => {
    const cursor = cursorRef.current, left = leftRef.current, right = rightRef.current;
    if (!cursor || !left || !right) return;
    const root = document.documentElement;
    const mouse = matchMedia('(any-hover: hover) and (any-pointer: fine)');
    const forcedColors = matchMedia('(forced-colors: active)');
    let x = 0, y = 0, positioned = false, visible = false, held = false;
    let frame = 0, releaseTimer = 0, lastTime = 0, progress = 0, target = 0;
    let paintedProgress = -1;
    let kind: 'bow-tie' | 'pagadi' | 'scissors' = 'bow-tie';
    let snips: Animation[] = [];
    const blades = cursor.querySelectorAll<SVGGElement>('[data-scissor-blade]');
    const threads = cursor.querySelectorAll<SVGPathElement>('[data-scissor-thread]');

    function snip() {
      snips.forEach(animation => animation.cancel());
      snips = [...blades].map((blade, index) => {
        const angle = index === 0 ? 25 : -27;
        return blade.animate([
          { transform: 'rotate(0deg)', offset: 0 },
          { transform: `rotate(${angle}deg)`, offset: .22 },
          { transform: 'rotate(0deg)', offset: .44 },
          { transform: `rotate(${angle}deg)`, offset: .66 },
          { transform: 'rotate(0deg)', offset: 1 },
        ], { duration: 480, easing: 'cubic-bezier(.4,0,.2,1)' });
      });
      threads.forEach((thread, index) => {
        snips.push(thread.animate([
          { opacity: 0, transform: 'translate(0,0)', offset: 0 },
          { opacity: .85, transform: 'translate(0,0)', offset: .15 },
          { opacity: .85, transform: `translate(${index ? 3 : -3}px,2px)`, offset: .3 },
          { opacity: 0, transform: `translate(${index ? 6 : -6}px,6px)`, offset: 1 },
        ], { duration: 480, easing: 'ease-out' }));
      });
    }

    function draw(now: number) {
      frame = 0;
      cursor!.style.transform = `translate3d(${x - 18}px, ${y - 12}px, 0)`;
      // Animate directly without React renders; only visible shears keep a
      // frame loop running so their gold highlight can travel across the metal.
      const delta = lastTime ? Math.min(50, now - lastTime) : 16;
      lastTime = now;
      progress += (target - progress) * (1 - Math.exp(-delta / 52));
      if (Math.abs(target - progress) < .002) progress = target;
      if (paintedProgress !== progress) {
        for (const [element, bow, tie] of [[left, BOW_LEFT, TIE_LEFT], [right, BOW_RIGHT, TIE_RIGHT]] as const) {
          element!.setAttribute('points', bow.map((value, index) => (value + (tie[index] - value) * progress).toFixed(2)).join(' '));
        }
        paintedProgress = progress;
      }
      if (kind === 'scissors') shineRef.current?.setAttribute('gradientTransform', `translate(${(now % 2800 / 2800 * 88).toFixed(2)} 0)`);
      if (progress !== target || kind === 'scissors') frame = requestAnimationFrame(draw);
      else lastTime = 0;
    }
    function schedule() {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    }
    function setVisible(next: boolean) {
      if (visible === next) return;
      visible = next;
      cursor!.dataset.visible = String(next);
      if (next) {
        root.dataset.tailoringCursor = 'true';
        schedule();
      } else {
        delete root.dataset.tailoringCursor;
        cancelAnimationFrame(frame); frame = lastTime = 0;
      }
    }
    function updateTarget() {
      target = held && kind === 'bow-tie' ? 1 : 0;
      cursor!.dataset.pressed = String(held);
      schedule();
    }
    function refresh() {
      if (!positioned || !mouse.matches || forcedColors.matches || document.hidden) {
        setVisible(false);
        return;
      }
      const element = document.elementFromPoint(x, y);
      if (!element || element.closest(NATIVE_CURSOR_TARGETS)) {
        setVisible(false);
        return;
      }
      const link = element.closest<HTMLAnchorElement>('a[href]');
      const customTailoring = route.current.startsWith('/custom-tailoring')
        || Boolean(document.querySelector('[data-cursor-page="scissors"]'))
        || Boolean(link?.pathname.startsWith('/custom-tailoring'));
      const ethnic = isEthnicWear(route.current) || Boolean(document.querySelector('[data-cursor-page="pagadi"]'))
          || Boolean(link && isEthnicWear(link.pathname));
      kind = customTailoring ? 'scissors' : ethnic ? 'pagadi' : 'bow-tie';
      cursor!.dataset.kind = kind;
      setVisible(true);
      updateTarget();
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse') { hide(); return; }
      x = event.clientX; y = event.clientY; positioned = true;
      refresh();
      schedule();
    }
    function down(event: PointerEvent) {
      if (event.pointerType !== 'mouse') { hide(); return; }
      if (event.button !== 0) return;
      clearTimeout(releaseTimer);
      held = true;
      move(event);
      if (visible && kind === 'scissors') snip();
    }
    function up(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      // Keep a quick click visible long enough to see the tie unfold.
      clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(() => { held = false; updateTarget(); }, 220);
    }
    function hide() {
      positioned = held = false;
      clearTimeout(releaseTimer);
      snips.forEach(animation => animation.cancel());
      snips = [];
      progress = target = 0;
      cursor!.dataset.pressed = 'false';
      setVisible(false);
    }
    function leave(event: PointerEvent) { if (!event.relatedTarget) hide(); }
    function visibility() { if (document.hidden) hide(); }
    function key(event: KeyboardEvent) { if (event.key === 'Tab') hide(); }
    function cancel() { held = false; clearTimeout(releaseTimer); updateTarget(); }

    refreshRef.current = refresh;
    document.addEventListener('pointermove', move, { passive: true, capture: true });
    document.addEventListener('pointerdown', down, { passive: true, capture: true });
    document.addEventListener('pointerup', up, { passive: true, capture: true });
    document.addEventListener('pointercancel', cancel, true);
    document.addEventListener('pointerout', leave, true);
    document.addEventListener('visibilitychange', visibility);
    document.addEventListener('keydown', key, true);
    document.addEventListener('scroll', refresh, { passive: true, capture: true });
    window.addEventListener('blur', hide);
    mouse.addEventListener('change', refresh);
    forcedColors.addEventListener('change', refresh);
    return () => {
      hide(); refreshRef.current = null;
      document.removeEventListener('pointermove', move, true);
      document.removeEventListener('pointerdown', down, true);
      document.removeEventListener('pointerup', up, true);
      document.removeEventListener('pointercancel', cancel, true);
      document.removeEventListener('pointerout', leave, true);
      document.removeEventListener('visibilitychange', visibility);
      document.removeEventListener('keydown', key, true);
      document.removeEventListener('scroll', refresh, true);
      window.removeEventListener('blur', hide);
      mouse.removeEventListener('change', refresh);
      forcedColors.removeEventListener('change', refresh);
    };
  }, []);

  return (
    <div ref={cursorRef} className="tailoring-cursor" data-kind="bow-tie" aria-hidden="true">
      <svg viewBox="0 0 48 56" focusable="false">
        <defs>
          <linearGradient id={clothId} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#f7e9bd" /><stop offset=".42" stopColor="#d2b465" /><stop offset="1" stopColor="#9b7432" />
          </linearGradient>
          <linearGradient id={whiteId} x1="0" y1="0" x2=".7" y2="1">
            <stop stopColor="#ffffff" /><stop offset=".6" stopColor="#f7f7f7" /><stop offset="1" stopColor="#d6d6d6" />
          </linearGradient>
          <linearGradient ref={shineRef} id={shearsId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="88" y2="0" spreadMethod="repeat">
            <stop stopColor="#b48a3a" /><stop offset=".28" stopColor="#d9b66a" />
            <stop offset=".45" stopColor="#c39640" /><stop offset=".49" stopColor="#fff2c5" />
            <stop offset=".53" stopColor="#d6af5e" /><stop offset=".7" stopColor="#bd903c" /><stop offset="1" stopColor="#b48a3a" />
          </linearGradient>
        </defs>
        <g className="tailoring-cursor-bow" fill={`url(#${clothId})`} stroke="#3c2514" strokeWidth="1.1" strokeLinejoin="round">
          <polygon ref={leftRef} points={BOW_LEFT.join(' ')} />
          <polygon ref={rightRef} points={BOW_RIGHT.join(' ')} />
          <path d="M20 11 Q24 10 28 11 L27 21 Q24 23 21 21Z" />
          <path d="M22 12L22.5 19" fill="none" stroke="#fff3d0" strokeWidth=".8" />
        </g>
        <g className="tailoring-cursor-pagadi" stroke="#969696" strokeWidth=".9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M35 22 Q42 28 37 41 L32 38 Q37 31 31 27Z" fill="#e4e4e4" />
          <path d="M6 24 C3 17 8 7 19 7 C24 1 35 5 39 11 Q45 15 42 26 Q25 34 8 27Z" fill={`url(#${whiteId})`} />
          <path d="M8 25 Q26 20 39 11 M7 20 Q23 16 34 7 M10 13 Q23 11 28 6 M10 28 Q28 26 41 18 M20 8 Q19 16 12 23" fill="none" stroke="#b1b1b1" />
          <path d="M9 26 Q26 28 42 23 L41 28 Q25 34 9 29Z" fill="#ffffff" />
          <path d="M25 14 Q31 8 28 3 Q35 6 29 16" fill="#ffffff" />
          <path d="M25 13 L29 17 L25 22 L21 17Z" fill="#ededed" stroke="#777777" />
          <circle cx="25" cy="17" r="1.15" fill="#ffffff" stroke="none" />
        </g>
        <g className="tailoring-cursor-scissors" strokeLinecap="round" strokeLinejoin="round">
          <path data-scissor-thread="" d="M7 11 Q14 9 23 11" fill="none" stroke="#e8d5a0" strokeWidth="1.1" opacity="0" />
          <path data-scissor-thread="" d="M25 11 Q33 13 41 11" fill="none" stroke="#e8d5a0" strokeWidth="1.1" opacity="0" />
          {/* Long beveled blades, bent shanks, and unequal grips form tailor's shears. */}
          <g data-scissor-blade="">
            <path d="M24 29 C20 22 15 9 12 2 C17 6 23 17 28 23 L28 27Z" fill={`url(#${shearsId})`} stroke="#725020" strokeWidth=".65" />
            <path d="M12.8 4 L24.2 26" fill="none" stroke="#fff0bd" strokeWidth=".55" />
            <path d="M25 25 C29 26 31 30 34 31 C41 28 46 32 47 38 C49 45 44 52 38 53 C33 54 29 50 29 44 C29 39 31 36 30 33 L23 29Z M35 36 C32 38 32 44 34 47 C36 50 40 49 42 46 C45 42 44 37 41 35 C39 34 36 34 35 36Z" fill={`url(#${shearsId})`} fillRule="evenodd" stroke="#785422" strokeWidth=".7" />
            <path d="M35 32 C41 30 45 35 45.5 39" fill="none" stroke="#f8e4ab" strokeWidth=".65" />
          </g>
          <g data-scissor-blade="">
            <path d="M24 29 C28 22 34 9 37 3 C32 7 25 18 20 23 L20 27Z" fill={`url(#${shearsId})`} stroke="#725020" strokeWidth=".65" />
            <path d="M36 5 L23.8 26" fill="none" stroke="#fff0bd" strokeWidth=".55" />
            <path d="M22 25 L17 29 C13 29 7 30 4 35 C0 40 2 47 7 49 C13 51 19 47 19 42 C19 38 17 35 19 32 L26 28Z M9 35 C5 37 5 42 8 44 C11 46 15 43 15 40 C15 36 12 33 9 35Z" fill={`url(#${shearsId})`} fillRule="evenodd" stroke="#785422" strokeWidth=".7" />
            <path d="M4.5 36 C6 32 12 30 15 31" fill="none" stroke="#f8e4ab" strokeWidth=".65" />
          </g>
          <circle cx="24" cy="27" r="3" fill={`url(#${shearsId})`} stroke="#765320" strokeWidth=".7" />
          <path d="M22.2 25.5 A2.3 2.3 0 0 1 25.6 25.5 M22.8 28.2 L25.2 25.8" fill="none" stroke="#fff0bd" strokeWidth=".65" />
        </g>
      </svg>
    </div>
  );
}
