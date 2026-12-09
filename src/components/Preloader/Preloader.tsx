import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { usePreloader } from "../../hooks/usePreloader";
import InteriorBackground from "./InteriorBackground";
import LiquidLogo from "./LiquidLogo";
import "./Preloader.css";

export default function Preloader() {
  const { shouldRender, isCriticalReady, isReducedMotion } = usePreloader();
  const [isRemoved, setIsRemoved] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const exitStartedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);

  const handleProgress = useCallback((p: number) => {
    const root = rootRef.current;
    if (!root) return;

    if (barRef.current) {
      barRef.current.style.transform = `scaleX(${p})`;
    }

    // Progressively draw blueprint layout lines (0 -> 1)
    const draws = root.querySelectorAll<SVGGeometryElement>(".mpl-bp-draw");
    draws.forEach((el) => {
      el.style.strokeDasharray = "100";
      el.style.strokeDashoffset = `${(1 - p) * 100}`;
    });

    // Gently reveal interior line-art silhouettes as design matures
    const interiors = root.querySelectorAll<SVGGElement>(".mpl-interior-reveal");
    interiors.forEach((el) => {
      el.style.opacity = `${0.04 + p * 0.14}`;
    });

    // Drafting marks fade softly as blueprint becomes finished identity
    const drafts = root.querySelectorAll<SVGGElement>(".mpl-draft-fade");
    drafts.forEach((el) => {
      el.style.opacity = `${Math.max(0.05, 0.24 * (1 - p * 0.72))}`;
    });

    // Warm golden ambient halo intensifies behind centered logo
    const halo = root.querySelector<HTMLDivElement>(".mpl-halo");
    if (halo) {
      halo.style.opacity = `${0.38 + p * 0.62}`;
      halo.style.transform = `translate(-50%, -50%) scale(${0.92 + p * 0.1})`;
    }
  }, []);

  const handleComplete = useCallback(() => {
    if (exitStartedRef.current) return;
    exitStartedRef.current = true;

    stageRef.current?.classList.add("is-done");
    if (statusRef.current) {
      statusRef.current.textContent = "Space ready";
    }

    const holdMs = isReducedMotion ? 160 : 460;
    exitTimerRef.current = window.setTimeout(() => {
      const root = rootRef.current;
      if (!root) {
        setIsRemoved(true);
        return;
      }

      if (isReducedMotion) {
        setIsRemoved(true);
        return;
      }

      gsap.to(root, {
        opacity: 0,
        yPercent: -3,
        duration: 0.52,
        ease: "power3.inOut",
        onComplete: () => {
          setIsRemoved(true);
        },
      });
    }, holdMs);
  }, [isReducedMotion]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      if (rootRef.current) {
        gsap.killTweensOf(rootRef.current);
      }
    };
  }, []);

  if (!shouldRender || isRemoved) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      className="mpl-root"
      role="presentation"
      aria-live="polite"
    >
      <InteriorBackground />

      <div ref={stageRef} className="mpl-stage">
        <LiquidLogo
          isCriticalReady={isCriticalReady}
          isReducedMotion={isReducedMotion}
          onProgress={handleProgress}
          onComplete={handleComplete}
        />
        <div ref={statusRef} className="mpl-status" role="status">
          Crafting your space
        </div>
        <div className="mpl-track" aria-hidden="true">
          <div ref={barRef} className="mpl-bar" />
        </div>
      </div>
    </div>
  );
}
