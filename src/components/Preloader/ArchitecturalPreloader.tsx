import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useCriticalAssetLoader } from "../../hooks/useCriticalAssetLoader";
import ArchitecturalBlueprint from "./ArchitecturalBlueprint";
import GoldenFlowPaths from "./GoldenFlowPaths";
import GoldenDustCanvas from "./GoldenDustCanvas";
import LiquidGoldLogo from "./LiquidGoldLogo";
import "./ArchitecturalPreloader.css";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);

function setElemTransform(
  root: HTMLElement,
  selector: string,
  progress: number,
  fromX: number,
  fromY: number,
  fromScale = 1,
  fromRot = 0
) {
  const e = easeOut(progress);
  root.querySelectorAll<SVGGElement>(selector).forEach((el) => {
    const x = fromX * (1 - e);
    const y = fromY * (1 - e);
    const s = fromScale + (1 - fromScale) * e;
    const r = fromRot * (1 - e);
    el.style.opacity = `${clamp01(e * 1.15)}`;
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${s.toFixed(3)}) rotate(${r.toFixed(1)}deg)`;
  });
}

export default function ArchitecturalPreloader() {
  const { shouldRender, isCriticalReady, isReducedMotion } =
    useCriticalAssetLoader();

  const [isRemoved, setIsRemoved] = useState(false);
  const [dustActive, setDustActive] = useState(false);
  const [logoRect, setLogoRect] = useState<DOMRect | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(max-width: 767px)").matches;
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const exitStartedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = () => setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleProgress = useCallback((p: number) => {
    const root = rootRef.current;
    if (!root) return;

    // 1. Structural & guide lines draw early (0.00 -> 0.38)
    const structP = clamp01(p / 0.38);
    root
      .querySelectorAll<SVGGeometryElement>(".apl-bp-struct, .apl-bp-struct *, .apl-bp-guide, .apl-bp-guide *")
      .forEach((el) => {
        el.style.strokeDasharray = "100";
        el.style.strokeDashoffset = `${(1 - structP) * 100}`;
      });

    // 2. Top-Left: Living Room Assembly (clearly visible from start, gentle settle)
    setElemTransform(root, ".apl-c-tl-floor", 0.35 + p * 0.65, 0, 0, 0.94);
    setElemTransform(root, ".apl-c-tl-wall", 0.4 + p * 0.6, -10, 0, 1);
    setElemTransform(root, ".apl-c-tl-sofa", 0.3 + p * 0.7, -12, 8, 0.96);
    setElemTransform(root, ".apl-c-tl-table", 0.25 + p * 0.75, 0, 12, 0.95);
    setElemTransform(root, ".apl-c-tl-cushions", 0.25 + p * 0.75, 0, -6, 0.94);

    // 3. Top-Right: Kitchen & Dining Assembly
    setElemTransform(root, ".apl-c-tr-cabinet", 0.35 + p * 0.65, 14, 0, 1);
    setElemTransform(root, ".apl-c-tr-counter", 0.3 + p * 0.7, 0, -8, 1);
    setElemTransform(root, ".apl-c-tr-table", 0.3 + p * 0.7, 0, 10, 0.94);
    setElemTransform(root, ".apl-c-tr-chairs", 0.25 + p * 0.75, 8, 0, 0.95);
    setElemTransform(root, ".apl-c-tr-pendant", 0.3 + p * 0.7, 0, -14, 1);

    // 4. Bottom-Left: Material Composition
    setElemTransform(root, ".apl-c-bl-walnut", 0.35 + p * 0.65, -14, 8, 0.95, -3);
    setElemTransform(root, ".apl-c-bl-marble", 0.3 + p * 0.7, -8, 12, 0.95, 3);
    setElemTransform(root, ".apl-c-bl-sage", 0.25 + p * 0.75, 10, 10, 0.95, -2);
    setElemTransform(root, ".apl-c-bl-beige", 0.25 + p * 0.75, 12, 6, 0.94, 2);

    // 5. Bottom-Right: Interior Elevation Assembly
    setElemTransform(root, ".apl-c-br-panel", 0.35 + p * 0.65, 0, 10, 0.97);
    setElemTransform(root, ".apl-c-br-arch", 0.3 + p * 0.7, 0, 14, 0.95);
    setElemTransform(root, ".apl-c-br-console", 0.25 + p * 0.75, 12, 0, 0.96);
    setElemTransform(root, ".apl-c-br-pendant", 0.25 + p * 0.75, 0, -12, 1);
    setElemTransform(root, ".apl-c-br-glow", 0.2 + p * 0.8, 0, 0, 0.85);

    // 6. Golden streams travel from established corners into centered logo (0.18 -> 0.88)
    const streamTravel = clamp01((p - 0.18) / 0.68);
    const streamFade = p > 0.86 ? clamp01(1 - (p - 0.86) / 0.14) : 1;
    root.querySelectorAll<SVGPathElement>(".apl-stream-path").forEach((el) => {
      el.style.strokeDasharray = "38 100";
      el.style.strokeDashoffset = `${38 - streamTravel * 138}`;
      el.style.opacity = `${streamFade}`;
    });

    // 7. Warm golden halo intensifies subtly behind centered logo
    const halo = root.querySelector<HTMLDivElement>(".apl-halo");
    if (halo) {
      halo.style.opacity = `${0.3 + p * 0.7}`;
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

    const holdMs = isReducedMotion ? 160 : 520;
    exitTimerRef.current = window.setTimeout(() => {
      const root = rootRef.current;
      if (!root || isReducedMotion) {
        setIsRemoved(true);
        return;
      }

      const logoEl = stageRef.current?.querySelector(".apl-logo");
      if (logoEl) {
        setLogoRect(logoEl.getBoundingClientRect());
        setDustActive(true);
      }

      const tl = gsap.timeline();

      // Erode the underlying logo organically in sync with Canvas golden dust
      root.querySelectorAll<SVGCircleElement>(".apl-erode-blob").forEach((blob) => {
        const maxR = Number(blob.dataset.maxR || 110);
        const delay = Number(blob.dataset.delay || 0);
        tl.to(
          blob,
          {
            attr: { r: maxR },
            duration: 0.95,
            ease: "power2.inOut",
          },
          delay
        );
      });

      // Fade the white architectural canvas & corner elements slowly
      tl.to(
        root,
        {
          opacity: 0,
          duration: 1.05,
          ease: "power2.inOut",
        },
        0.28
      );
    }, holdMs);
  }, [isReducedMotion]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      if (rootRef.current) {
        gsap.killTweensOf(rootRef.current.querySelectorAll("*"));
      }
    };
  }, []);

  if (isRemoved) {
    return null;
  }

  return (
    <>
      {shouldRender && (
        <div
          ref={rootRef}
          className="apl-root"
          role="presentation"
          aria-live="polite"
        >
          <div className="apl-panel apl-panel--left" aria-hidden="true">
            <ArchitecturalBlueprint side="left" isMobile={isMobile} />
          </div>

          <div className="apl-panel apl-panel--right" aria-hidden="true">
            <ArchitecturalBlueprint side="right" isMobile={isMobile} />
          </div>

          <GoldenFlowPaths isMobile={isMobile} />
          <div className="apl-halo" aria-hidden="true" />

          <div ref={stageRef} className="apl-stage">
            <LiquidGoldLogo
              isCriticalReady={isCriticalReady}
              isReducedMotion={isReducedMotion}
              onProgress={handleProgress}
              onComplete={handleComplete}
            />
            <div ref={statusRef} className="apl-status" role="status">
              Crafting your space
            </div>
          </div>
        </div>
      )}

      <GoldenDustCanvas
        active={dustActive}
        targetRect={logoRect}
        onFinished={() => setIsRemoved(true)}
      />
    </>
  );
}
