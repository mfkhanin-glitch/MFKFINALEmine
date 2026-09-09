"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { safeSessionStorage } from "@/lib/safeStorage";
import { PrimaryBrandLogo } from "@/components/brand/PrimaryBrandLogo";

/**
 * @file LoadingScreen.tsx
 * A minimal luxury loading experience centered on the brand logo.
 * Preloads and decodes the brand logo before display so that first-time mobile
 * visitors never experience an empty maroon screen while assets download.
 */
export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [showLogo, setShowLogo] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Skip loader if already seen in this session
    const hasLoaded = safeSessionStorage.getItem("mfk_loaded_v4");
    if (hasLoaded) {
      setLoading(false);
      window.dispatchEvent(new Event('loadingComplete'));
      return;
    }

    let isMounted = true;

    // Trigger loading sequence
    const sequence = async () => {
      // 1. Ensure logo image is decoded before fading in (max 1.2s timeout so slow networks aren't blocked)
      try {
        if (typeof window !== "undefined") {
          const img = new window.Image();
          img.src = "/images/mfk-logo-transparent.png";
          if (img.decode) {
            await Promise.race([
              img.decode(),
              new Promise((resolve) => setTimeout(resolve, 1200))
            ]);
          } else if (!img.complete) {
            await Promise.race([
              new Promise((resolve) => {
                img.onload = resolve;
                img.onerror = resolve;
              }),
              new Promise((resolve) => setTimeout(resolve, 1200))
            ]);
          }
        }
      } catch {
        // Continue gracefully on any error
      }

      if (!isMounted) return;

      // 2. Reveal logo smoothly
      setShowLogo(true);

      // 3. Logo visibility duration with gleaming underline bar (~900ms)
      await new Promise((resolve) => setTimeout(resolve, 900));
      if (!isMounted) return;

      setFadeOut(true);

      // 4. Final transition out (600ms)
      await new Promise((resolve) => setTimeout(resolve, 600));
      if (!isMounted) return;

      setLoading(false);
      safeSessionStorage.setItem("mfk_loaded_v4", "true");
      window.dispatchEvent(new Event('loadingComplete'));
    };

    sequence();

    return () => {
      isMounted = false;
    };
  }, []);

  if (!loading) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[9999] bg-black flex items-center justify-center transition-opacity duration-800 ease-in-out",
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      )}
    >
      <div
        className={cn(
          "relative transition-opacity duration-700 ease-in-out flex flex-col items-center justify-center p-6",
          showLogo ? "opacity-100" : "opacity-0"
        )}
      >
        <PrimaryBrandLogo className="scale-125 sm:scale-150" />
      </div>
    </div>
  );
}
