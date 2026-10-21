"use client";

import { useEffect, useId, useRef } from 'react';

const STORE_MAP = 'https://www.google.com/maps/dir//MF.Khan+International+Rednam+Gardens+Visakhapatnam/@17.7199676,83.3040824,17z';

export function DeliveryGlobe() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pinRef = useRef<HTMLAnchorElement>(null);
  const controlRef = useRef<HTMLDivElement>(null);
  const helpId = useId();

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const pin = pinRef.current;
    const control = controlRef.current;
    if (!stage || !canvas || !pin || !control) return;

    const controller = new AbortController();
    let dispose: (() => void) | undefined;
    const preload = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      preload.disconnect();
      import('@/lib/delivery-globe').then(async ({ createDeliveryGlobe }) => {
        if (controller.signal.aborted) return;
        const cleanup = await createDeliveryGlobe(stage, canvas, pin, control, controller.signal);
        if (controller.signal.aborted) cleanup?.();
        else dispose = cleanup;
      }).catch(() => {
        // Keep the geographic poster and the store directions if animation cannot load.
      });
    }, { rootMargin: '280px' });
    preload.observe(stage);

    return () => {
      controller.abort();
      preload.disconnect();
      dispose?.();
    };
  }, []);

  return (
    <figure className="delivery-globe" aria-label="Flights from our Visakhapatnam flagship to destinations around the world">
      <div className="delivery-globe-stage" ref={stageRef}>
        <img className="delivery-globe-poster" src="/globe/vizag-globe.svg" alt="" width="520" height="450" loading="lazy" decoding="async" />
        <canvas ref={canvasRef} className="delivery-globe-canvas" aria-hidden="true" />
        <div ref={controlRef} className="delivery-globe-control" tabIndex={-1} role="group" aria-label="Rotate the globe" aria-describedby={helpId} data-lenis-prevent-touch />
        <a ref={pinRef} className="delivery-globe-pin" href={STORE_MAP} target="_blank" rel="noopener noreferrer">
          <span className="delivery-globe-pin-label">VIZAG<span> OUR FLAGSHIP</span></span>
          <span className="sr-only"> — open MF.Khan International store directions</span>
          <span className="delivery-globe-pin-stem" />
          <span className="delivery-globe-pin-dot" />
        </a>
      </div>
      <figcaption className="delivery-globe-caption">
        <span className="delivery-globe-origin">From Vizag, to the world</span>
        <p>Delivering Worldwide</p>
        <a className="delivery-globe-map-link" href={STORE_MAP} target="_blank" rel="noopener noreferrer">Open in Maps</a>
        <div className="delivery-globe-controls">
          <span id={helpId}>Drag to explore<span className="sr-only">. Use the arrow keys to rotate. Press Home to return to Vizag.</span></span>
        </div>
      </figcaption>
    </figure>
  );
}
