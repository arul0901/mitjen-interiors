import { useEffect, useRef } from "react";
import mitijenLogo from "../../assets/mitijen-logo.webp";

interface GoldenDustCanvasProps {
  active: boolean;
  targetRect: DOMRect | null;
  onFinished: () => void;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  erodeAt: number;
  life: number;
  maxLife: number;
  phase: number;
  active: boolean;
}

const GOLD_PALETTE = ["#B18A42", "#E4CA85", "#98702F", "#F4E3B5"];

export default function GoldenDustCanvas({
  active,
  targetRect,
  onFinished,
}: GoldenDustCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onFinishedRef = useRef(onFinished);
  onFinishedRef.current = onFinished;

  useEffect(() => {
    if (!active || !targetRect || targetRect.width === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) {
      onFinishedRef.current();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    canvas.style.width = `${vw}px`;
    canvas.style.height = `${vh}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isMobile = vw < 768;
    const isTablet = vw >= 768 && vw < 1024;
    const maxParticles = isMobile ? 550 : isTablet ? 1100 : 2000;

    let rafId = 0;
    let cancelled = false;

    const img = new Image();
    img.src = mitijenLogo;

    const startParticles = () => {
      if (cancelled) return;

      // Sample non-transparent logo pixels on an offscreen canvas
      const sampleW = isMobile ? 160 : 240;
      const sampleH = Math.max(44, Math.round((sampleW * targetRect.height) / targetRect.width));
      const off = document.createElement("canvas");
      off.width = sampleW;
      off.height = sampleH;
      const offCtx = off.getContext("2d");
      if (!offCtx) {
        onFinishedRef.current();
        return;
      }

      offCtx.drawImage(img, 0, 0, sampleW, sampleH);
      const { data } = offCtx.getImageData(0, 0, sampleW, sampleH);

      const candidates: Array<{ nx: number; ny: number; r: number; g: number; b: number }> = [];
      for (let py = 0; py < sampleH; py++) {
        for (let px = 0; px < sampleW; px++) {
          const idx = (py * sampleW + px) * 4;
          if (data[idx + 3] > 90) {
            candidates.push({
              nx: px / sampleW,
              ny: py / sampleH,
              r: data[idx],
              g: data[idx + 1],
              b: data[idx + 2],
            });
          }
        }
      }

      if (candidates.length === 0) {
        onFinishedRef.current();
        return;
      }

      const step = Math.max(1, Math.floor(candidates.length / maxParticles));
      const particles: DustParticle[] = [];

      for (let i = 0; i < candidates.length && particles.length < maxParticles; i += step) {
        const c = candidates[i];
        const x = targetRect.left + c.nx * targetRect.width;
        const y = targetRect.top + c.ny * targetRect.height;

        // Irregular organic erosion threshold (0.0 -> 0.65)
        const noise =
          0.5 +
          0.28 * Math.sin(c.nx * 11.3 + c.ny * 7.1) +
          0.22 * Math.cos(c.nx * 19.7 - c.ny * 13.4);
        const erodeAt = Math.max(0, Math.min(0.62, noise * 0.62));

        const dir = c.nx < 0.5 ? -1 : 1;
        const speedScale = isMobile ? 0.45 : 0.68;
        const vx = dir * (28 + (i % 7) * 9) * speedScale;
        const vy = (-14 - (i % 5) * 7) * speedScale;

        particles.push({
          x,
          y,
          vx,
          vy,
          size: (0.6 + (i % 5) * 0.38) * (isMobile ? 0.9 : 1),
          color: i % 3 === 0 ? GOLD_PALETTE[i % GOLD_PALETTE.length] : `rgb(${c.r},${c.g},${c.b})`,
          erodeAt,
          life: 0,
          maxLife: 0.85 + (i % 6) * 0.08,
          phase: (i * 0.73) % (Math.PI * 2),
          active: false,
        });
      }

      const startTime = performance.now();
      let lastTime = startTime;
      const totalDuration = 1.45;

      const tick = (now: number) => {
        if (cancelled) return;
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        const elapsed = (now - startTime) / 1000;
        const progress = Math.min(1, elapsed / totalDuration);

        ctx.clearRect(0, 0, vw, vh);

        let anyAlive = false;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (!p.active && progress >= p.erodeAt) {
            p.active = true;
          }
          if (!p.active) {
            anyAlive = true;
            continue;
          }

          p.life += dt;
          if (p.life >= p.maxLife) continue;
          anyAlive = true;

          const t = p.life / p.maxLife;
          const turbX = Math.sin(elapsed * 6.5 + p.phase) * 14 * dt;
          const turbY = Math.cos(elapsed * 5.2 + p.phase) * 10 * dt;

          p.x += p.vx * dt + turbX;
          p.y += p.vy * dt + turbY;

          const alpha = Math.max(0, 1 - t * t);
          const radius = Math.max(0.25, p.size * (1 - t * 0.65));

          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, radius, radius);
        }

        ctx.globalAlpha = 1;

        if (progress < 1 || anyAlive) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          onFinishedRef.current();
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    if (img.complete) {
      startParticles();
    } else {
      img.addEventListener("load", startParticles, { once: true });
      img.addEventListener("error", () => onFinishedRef.current(), { once: true });
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [active, targetRect]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 6,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    />
  );
}
