import { useEffect, useState } from "react";

const MAX_BLOCK_MS = 2850;
let hasShownThisPageLoad = false;

export interface CriticalAssetState {
  shouldRender: boolean;
  isCriticalReady: boolean;
  isReducedMotion: boolean;
}

export function useCriticalAssetLoader(): CriticalAssetState {
  const [isReducedMotion] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const [shouldRender] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return !hasShownThisPageLoad;
  });

  const [isCriticalReady, setIsCriticalReady] = useState<boolean>(false);

  useEffect(() => {
    if (!shouldRender) return;

    hasShownThisPageLoad = true;

    let cancelled = false;

    const markReady = () => {
      if (!cancelled) {
        setIsCriticalReady(true);
      }
    };

    const fontsReady: Promise<unknown> =
      document.fonts?.ready ?? Promise.resolve();

    const eagerImages = Array.from(
      document.querySelectorAll<HTMLImageElement>(
        'img[loading="eager"], img[fetchpriority="high"], header img'
      )
    );

    const imagesReady = Promise.all(
      eagerImages.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise<void>((resolve) => {
          const done = () => resolve();
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
        });
      })
    );

    const docReady =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            window.addEventListener("load", () => resolve(), { once: true });
          });

    Promise.all([fontsReady, imagesReady, docReady]).then(markReady);

    const maxCapTimer = window.setTimeout(() => {
      if (!cancelled) {
        setIsCriticalReady(true);
      }
    }, MAX_BLOCK_MS);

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
