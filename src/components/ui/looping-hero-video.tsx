'use client';

import { useEffect, useRef, useState } from 'react';

const MOBILE_MEDIA = '(max-width: 800px), (max-width: 1024px) and (pointer: coarse)';
const MOBILE_LANDSCAPE_MEDIA = '(max-width: 800px) and (orientation: landscape), (max-width: 1024px) and (pointer: coarse) and (orientation: landscape)';

export function LoopingHeroVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionFallback, setMotionFallback] = useState<string | null>(null);
  const [fallbackReady, setFallbackReady] = useState(false);
  const [videoImages, setVideoImages] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;
    let visible = true;
    let disposed = false;
    let pageActive = true;
    let playbackCheck = 0;
    let resumeTime = 0;
    const sourceQueries = [MOBILE_MEDIA, MOBILE_LANDSCAPE_MEDIA].map(query => window.matchMedia(query));
    const selectedVideoSource = () => Array.from(video.querySelectorAll('source')).find(source => !source.media || window.matchMedia(source.media).matches)?.src;
    let selectedSource = selectedVideoSource();
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('webkit-playsinline', '');

    function showMotionFallback() {
      if (disposed) return;
      // Set the matching src before the image is inserted. WebKit can request
      // an img's default src before its picture sources are attached.
      const source = selectedVideoSource() || '/videos/atelier-hero-desktop-six-clips-fast.mp4';
      setMotionFallback(source.replace('/videos/', '/images/').replace(/(?:-fast)?\.mp4$/, '-motion.webp'));
    }

    function onPlaying() {
      if (disposed || video!.paused) return;
      setMotionFallback(null);
      setFallbackReady(false);
    }

    function syncPlayback() {
      if (disposed) return;
      window.clearTimeout(playbackCheck);
      playbackCheck = 0;
      if (visible && pageActive && document.visibilityState === 'visible') {
        // This is a silent background film, never an interactive media player.
        if (!video!.muted) video!.muted = true;
        if (video!.controls) video!.controls = false;
        if (!video!.playsInline) video!.playsInline = true;
        if (!video!.autoplay) video!.autoplay = true;
        if (video!.paused || video!.ended) void video!.play().catch((error: DOMException) => {
          // A retry cannot override Safari's autoplay policy. Keep the same
          // clips moving as an animated image until native playback is allowed.
          if (error.name === 'NotAllowedError' || error.name === 'NotSupportedError') showMotionFallback();
        });
        // Some browser interruptions do not produce a useful playback event.
        // Check only while the film is visible, without reloading its source.
        playbackCheck = window.setTimeout(syncPlayback, 1200);
      } else if (!video!.paused) video!.pause();
    }

    function wakePlayback() {
      if (disposed) return;
      const bounds = container!.getBoundingClientRect();
      visible = bounds.bottom > 0 && bounds.top < window.innerHeight;
      syncPlayback();
    }

    function onPageShow() {
      pageActive = true;
      wakePlayback();
    }

    function onPageHide() {
      pageActive = false;
      syncPlayback();
    }

    function restorePosition() {
      if (disposed) return;
      if (resumeTime > 0 && Number.isFinite(video!.duration)) {
        video!.currentTime = Math.min(resumeTime, Math.max(0, video!.duration - .1));
      }
      syncPlayback();
    }

    function updateSource() {
      const nextSource = selectedVideoSource();
      if (nextSource === selectedSource) return;
      selectedSource = nextSource;
      if (video!.readyState > 0) resumeTime = video!.currentTime;
      video!.removeEventListener('loadedmetadata', restorePosition);
      video!.addEventListener('loadedmetadata', restorePosition, { once: true });
      // Video sources need an explicit reload when their media query changes.
      video!.load();
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncPlayback(); });
    const playbackEvents = ['loadeddata', 'canplay', 'pause', 'ended', 'volumechange', 'webkitendfullscreen', 'leavepictureinpicture'];
    const gestureEvents = ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'click', 'keydown'];
    observer.observe(container);
    video.addEventListener('playing', onPlaying);
    video.addEventListener('error', showMotionFallback);
    playbackEvents.forEach(event => video.addEventListener(event, syncPlayback));
    // Capture keeps recovery available even when a menu or another control
    // handles the gesture. Passive listeners leave scrolling and clicks intact.
    gestureEvents.forEach(event => document.addEventListener(event, wakePlayback, { capture: true, passive: true }));
    document.addEventListener('visibilitychange', wakePlayback);
    window.addEventListener('pageshow', onPageShow);
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('focus', onPageShow);
    sourceQueries.forEach(query => query.addEventListener('change', updateSource));
    wakePlayback();
    return () => {
      disposed = true;
      window.clearTimeout(playbackCheck);
      observer.disconnect();
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('error', showMotionFallback);
      playbackEvents.forEach(event => video.removeEventListener(event, syncPlayback));
      gestureEvents.forEach(event => document.removeEventListener(event, wakePlayback, true));
      document.removeEventListener('visibilitychange', wakePlayback);
      window.removeEventListener('pageshow', onPageShow);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('focus', onPageShow);
      sourceQueries.forEach(query => query.removeEventListener('change', updateSource));
      video.removeEventListener('loadedmetadata', restorePosition);
      video.pause();
    };
  }, []);

  return <div ref={containerRef} className="craft-hero-film" aria-hidden="true"
    data-motion-fallback={motionFallback ? fallbackReady ? 'ready' : 'loading' : undefined}>
    <picture>
      <source media={MOBILE_LANDSCAPE_MEDIA} srcSet="/images/atelier-hero-mobile-landscape-306-309-310-poster.webp" />
      <source media={MOBILE_MEDIA} srcSet="/images/atelier-hero-mobile-portrait-306-309-310-poster.webp" />
      <img src="/images/atelier-hero-desktop-six-clips-poster.webp" alt="" width={1600} height={900}
        fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
    </picture>
    <video ref={videoRef} autoPlay loop muted playsInline
      preload="auto" controls={false} disablePictureInPicture disableRemotePlayback
      controlsList="nodownload nofullscreen noremoteplayback noplaybackrate" tabIndex={-1}
      className="absolute inset-0 h-full w-full object-cover">
      <source media={MOBILE_LANDSCAPE_MEDIA} src="/videos/atelier-hero-mobile-landscape-306-309-310.mp4" type="video/mp4" />
      <source media={MOBILE_MEDIA} src="/videos/atelier-hero-mobile-portrait-306-309-310.mp4" type="video/mp4" />
      <source src="/videos/atelier-hero-desktop-six-clips-fast.mp4" type="video/mp4" />
    </video>
    {motionFallback && <picture className="craft-hero-motion">
      {/* Safari can display the original MP4 as a noninteractive animated image.
          Other engines select the matching animated WebP, only when needed. */}
      {videoImages && <>
        <source media={MOBILE_LANDSCAPE_MEDIA} srcSet="/videos/atelier-hero-mobile-landscape-306-309-310.mp4" type="video/mp4" />
        <source media={MOBILE_MEDIA} srcSet="/videos/atelier-hero-mobile-portrait-306-309-310.mp4" type="video/mp4" />
        <source srcSet="/videos/atelier-hero-desktop-six-clips-fast.mp4" type="video/mp4" />
      </>}
      <source media={MOBILE_LANDSCAPE_MEDIA} srcSet="/images/atelier-hero-mobile-landscape-306-309-310-motion.webp" type="image/webp" />
      <source media={MOBILE_MEDIA} srcSet="/images/atelier-hero-mobile-portrait-306-309-310-motion.webp" type="image/webp" />
      <img src={motionFallback} alt="" width={1600} height={900}
        fetchPriority="high" decoding="async" draggable={false}
        onLoad={() => setFallbackReady(true)} onError={() => setVideoImages(false)}
        className="absolute inset-0 h-full w-full object-cover" />
    </picture>}
  </div>;
}
