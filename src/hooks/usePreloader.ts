import { useEffect, useState } from "react";

const SESSION_KEY = "mitijen_preloader_seen";
const MAX_WAIT_MS = 2850;
const MIN_DISPLAY_MS = 1450;

export interface PreloaderState {
  shouldRender: boolean;
  isCriticalReady: boolean;
  isReducedMotion: boolean;
}

export function usePreloader(): PreloaderState {
  const [isReducedMotion] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const [shouldRender, setShouldRender] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return true;
    }
  });

  const [isCriticalReady, setIsCriticalReady] = useState<boolean>(false);

  useEffect(() => {
    if (!shouldRender) return;

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }

    let cancelled = false;
    const startTime = performance.now();

    const markReady = () => {
      if (cancelled) return;
      const elapsed = performance.now() - startTime;
      const remainingMin = isReducedMotion ? 0 : Math.max(0, MIN_DISPLAY_MS - elapsed);

      window.setTimeout(() => {
        if (!cancelled) {
          setIsCriticalReady(true);
        }
      }, remainingMin);
    };

    // Real critical-asset readiness: fonts + eager above-the-fold images + document load
    const fontsPromise: Promise<unknown> =
      document.fonts?.ready ?? Promise.resolve();

    const eagerImages = Array.from(
      document.querySelectorAll<HTMLImageElement>(
        'img[loading="eager"], img[fetchpriority="high"], header img'
      )
    );

    const imagesPromise = Promise.all(
      eagerImages.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise<void>((resolve) => {
          const done = () => resolve();
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
        });
      })
    );

    const windowLoadPromise =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            window.addEventListener("load", () => resolve(), { once: true });
          });

    Promise.all([fontsPromise, imagesPromise, windowLoadPromise]).then(markReady);

    // Hard cap at ~2.85s so the loader never blocks longer than ~3 seconds
    const maxCapTimer = window.setTimeout(() => {
      if (!cancelled) {
        setIsCriticalReady(true);
      }
    }, MAX_WAIT_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(maxCapTimer);
    };
  }, [shouldRender, isReducedMotion]);

  return {
    shouldRender,
    isCriticalReady,
    isReducedMotion,
  };
}
