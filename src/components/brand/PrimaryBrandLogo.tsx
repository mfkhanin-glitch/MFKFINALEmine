"use client";

import React, { useEffect, useId, useRef } from 'react';
import Image from 'next/image';

interface PrimaryBrandLogoProps {
  className?: string;
  interactive?: boolean;
}

export function PrimaryBrandLogo({ className = "", interactive = false }: PrimaryBrandLogoProps) {
  const stageRef = useRef<HTMLSpanElement>(null);
  const hintId = useId();

  useEffect(() => {
    const stage = stageRef.current;
    const control = stage?.closest<HTMLElement>('button, a');
    if (!interactive || !stage || !control) return;
    const description = control.getAttribute('aria-describedby');
    let animation: Animation | null = null;

    function glow() {
      const current = getComputedStyle(stage!).filter;
      animation?.cancel();
      stage!.dataset.brandGlowing = 'true';
      const pulse = stage!.animate([
        { filter: current === 'none' ? 'brightness(1)' : current },
        { filter: 'brightness(1.28) drop-shadow(0 0 5px rgba(255,231,171,.85)) drop-shadow(0 0 15px rgba(196,172,94,.42))', offset: .25 },
        { filter: control!.matches(':focus-visible') ? 'brightness(1.12)' : 'brightness(1)' },
      ], { duration: 1100, easing: 'cubic-bezier(.22,.61,.36,1)' });
      animation = pulse;
      pulse.onfinish = () => {
        if (animation !== pulse) return;
        delete stage!.dataset.brandGlowing;
        animation = null;
      };
    }

    control.setAttribute('aria-describedby', [description, hintId].filter(Boolean).join(' '));
    control.addEventListener('click', glow);
    stage.dataset.brandGlowReady = 'true';

    return () => {
      animation?.cancel();
      control.removeEventListener('click', glow);
      delete stage.dataset.brandGlowing;
      delete stage.dataset.brandGlowReady;
      if (description) control.setAttribute('aria-describedby', description);
      else control.removeAttribute('aria-describedby');
    };
  }, [interactive, hintId]);

  return (
    <span
      ref={stageRef}
      className={`relative inline-flex items-center justify-center select-none ${interactive ? 'brand-logo-interactive' : 'overflow-hidden'} ${className}`}
    >
      <Image
        src="/images/mfk-logo-transparent.png"
        alt="MF.Khan International"
        width={1168}
        height={393}
        quality={95}
        priority
        draggable={false}
        sizes="(min-width: 1536px) 190px, 170px"
        className="w-auto h-[38px] sm:h-[42px] md:h-[46px] lg:h-[50px] object-contain block pointer-events-none drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]"
      />
      <span className="brand-underline-glint" aria-hidden="true" />
      {interactive && (
        <span id={hintId} className="sr-only">
          Tap, click, or press Enter to return to the homepage with a gold glow.
        </span>
      )}
    </span>
  );
}
