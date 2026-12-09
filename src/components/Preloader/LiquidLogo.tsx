import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import mitijenLogo from "../../assets/mitijen-logo.webp";

const MITIJEN_LOGO_URL = `url(${mitijenLogo})`;

interface LiquidLogoProps {
  isCriticalReady: boolean;
  isReducedMotion: boolean;
  onProgress?: (progress: number) => void;
  onComplete?: () => void;
}

function surfacePath(t: number, phase: number, amp: number, offset: number): string {
  const f = (x: number) =>
    offset +
    amp *
      (Math.sin(x * 0.027 - t * 3.1 + phase) * 0.68 +
        Math.sin(x * 0.049 + t * 1.85 + phase * 0.6) * 0.25 +
        Math.sin(x * 0.011 - t * 1.2) * 0.25);

  const df = (x: number) =>
    amp *
    (0.027 * Math.cos(x * 0.027 - t * 3.1 + phase) * 0.68 +
      0.049 * Math.cos(x * 0.049 + t * 1.85 + phase * 0.6) * 0.25 +
      0.011 * Math.cos(x * 0.011 - t * 1.2) * 0.25);

  let x = -12;
  let d = `M${x} ${f(x).toFixed(2)}`;
  for (; x < 532; x += 16) {
    const n = x + 16;
    const h = 16 / 3;
    d += ` C${(x + h).toFixed(2)} ${(f(x) + df(x) * h).toFixed(2)} ${(n - h).toFixed(2)} ${(f(n) - df(n) * h).toFixed(2)} ${n} ${f(n).toFixed(2)}`;
  }
  return d;
}

const closeWave = (d: string) => `${d} L532 340 L-12 340 Z`;

export default function LiquidLogo({
  isCriticalReady,
  isReducedMotion,
  onProgress,
  onComplete,
}: LiquidLogoProps) {
  const levelRef = useRef<SVGGElement>(null);
  const backRef = useRef<SVGPathElement>(null);
  const midRef = useRef<SVGPathElement>(null);
  const frontRef = useRef<SVGPathElement>(null);
  const clipRef = useRef<SVGPathElement>(null);
  const rimRef = useRef<SVGPathElement>(null);
  const reflectRef = useRef<SVGRectElement>(null);

  const readyRef = useRef(isCriticalReady);
  readyRef.current = isCriticalReady;

  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (isReducedMotion) {
      onProgressRef.current?.(1);
      onCompleteRef.current?.();
      return;
    }

    let rafId = 0;
    let progress = 0;
    let lastTime = performance.now();
    const startTime = lastTime;
    let completed = false;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      // Smooth progress: advances organically toward 0.88 while waiting,
      // then accelerates smoothly to 1.0 once critical assets are ready.
      if (readyRef.current) {
        progress = Math.min(1, progress + dt * 1.35);
      } else {
        const ceiling = 0.86;
        progress = Math.min(ceiling, progress + (ceiling - progress) * dt * 1.45 + dt * 0.14);
      }

      const ease = progress * progress * (3 - 2 * progress);
      const y = 151 - 166 * (0.75 * progress + 0.25 * ease);
      const amp =
        7.6 *
        Math.min(1, progress * 8) *
        Math.pow(Math.max(0, Math.min(1, (1 - progress) * 4)), 0.7);

      levelRef.current?.setAttribute("transform", `translate(0 ${y.toFixed(2)})`);

      const a = surfacePath(elapsed * 0.76, 2.6, amp * 0.95, -4);
      const b = surfacePath(elapsed * 0.91, 1.45, amp * 0.85, -1.6);
      const c = surfacePath(elapsed, 0, amp, 1.3);

      backRef.current?.setAttribute("d", closeWave(a));
      midRef.current?.setAttribute("d", closeWave(b));
      frontRef.current?.setAttribute("d", closeWave(c));
      clipRef.current?.setAttribute("d", closeWave(c));
      rimRef.current?.setAttribute("d", c);
      reflectRef.current?.setAttribute(
        "transform",
        `translate(${(-30 + ((elapsed * 108) % 640)).toFixed(2)} 0)`
      );

      onProgressRef.current?.(progress);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else if (!completed) {
        completed = true;
        onCompleteRef.current?.();
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isReducedMotion]);

  const maskStyle = {
    maskImage: MITIJEN_LOGO_URL,
    WebkitMaskImage: MITIJEN_LOGO_URL,
  } as CSSProperties;

  const bgStyle = {
    backgroundImage: MITIJEN_LOGO_URL,
  } as CSSProperties;

  return (
    <div
      className="mpl-logo"
      role="img"
      aria-label="Mitijen Interiors logo filling with liquid gold"
    >
      <div className="mpl-base" style={bgStyle} aria-hidden="true" />

      {!isReducedMotion && (
        <div className="mpl-liquid" style={maskStyle} aria-hidden="true">
          <svg viewBox="0 0 518 140" preserveAspectRatio="none">
            <defs>
              <linearGradient id="mpl-rear" x1="0" y1="0" x2="0.9" y2="1">
                <stop stopColor="#e4c47b" />
                <stop offset="0.32" stopColor="#9e6f2e" />
                <stop offset="1" stopColor="#513418" />
              </linearGradient>
              <linearGradient id="mpl-middle" x1="0" y1="0" x2="0.9" y2="1">
                <stop stopColor="#b88a40" />
                <stop offset="0.32" stopColor="#e7c47b" />
                <stop offset="1" stopColor="#8a5c27" />
              </linearGradient>
              <linearGradient
                id="mpl-metal"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="32"
                y2="154"
              >
                <stop stopColor="#fce8ab" />
                <stop offset="0.08" stopColor="#d3a44d" />
                <stop offset="0.23" stopColor="#9e6c29" />
                <stop offset="0.46" stopColor="#e6c57d" />
                <stop offset="0.62" stopColor="#f4d58d" />
                <stop offset="0.83" stopColor="#b17a35" />
                <stop offset="1" stopColor="#77501f" />
              </linearGradient>
              <linearGradient id="mpl-reflection" x1="0" y1="0" x2="1" y2="0.18">
                <stop stopColor="#fff4cc" stopOpacity="0" />
                <stop offset="0.35" stopColor="#fff4cc" stopOpacity="0.04" />
                <stop offset="0.5" stopColor="#fff4cc" stopOpacity="0.32" />
                <stop offset="0.65" stopColor="#fff4cc" stopOpacity="0.04" />
                <stop offset="1" stopColor="#fff4cc" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="mpl-rim">
                <stop stopColor="#fff0b9" stopOpacity="0.3" />
                <stop offset="0.35" stopColor="#fff6d5" stopOpacity="0.9" />
                <stop offset="0.7" stopColor="#f3cd7d" stopOpacity="0.5" />
                <stop offset="1" stopColor="#fff0b9" stopOpacity="0.3" />
              </linearGradient>
              <clipPath id="mpl-fluidClip">
                <path ref={clipRef} />
              </clipPath>
            </defs>

            <g ref={levelRef}>
              <path ref={backRef} fill="url(#mpl-rear)" />
              <path ref={midRef} fill="url(#mpl-middle)" />
              <path ref={frontRef} fill="url(#mpl-metal)" />
              <g clipPath="url(#mpl-fluidClip)">
                <rect
                  ref={reflectRef}
                  x="-180"
                  y="-20"
                  width="210"
                  height="240"
                  fill="url(#mpl-reflection)"
                />
              </g>
              <path
                ref={rimRef}
                fill="none"
                stroke="url(#mpl-rim)"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.8"
              />
            </g>
          </svg>
        </div>
      )}

      <div className="mpl-original" style={bgStyle} aria-hidden="true" />
      <div className="mpl-shine" style={maskStyle} aria-hidden="true" />
    </div>
  );
}
