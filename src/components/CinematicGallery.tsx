import { useEffect, useRef, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import type { GridPhotoCard } from "../data/homeEditorialData";
import "../styles/CinematicGallery.css";

interface CinematicGalleryProps {
  items: GridPhotoCard[];
  eyebrow?: string;
  title?: string;
  highlight?: string;
  description?: string;
  headingId?: string;
  hint?: string;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const wrap = (value: number, cycle: number) => {
  const wrapped = ((value + cycle / 2) % cycle + cycle) % cycle;
  return wrapped - cycle / 2;
};

export default function CinematicGallery({
  items,
  eyebrow = "Materiality & Precision",
  title = "Spaces We",
  highlight = "Craft",
  description = "Spatial thinking used to test clarity and intent before decisions are locked.",
  headingId = "spaces-gallery-heading",
  hint = "Drag to explore",
}: CinematicGalleryProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const lastTimeRef = useRef(0);
  const dimensionsRef = useRef({ width: 0, step: 220, cycle: 1100 });
  const isDraggingRef = useRef(false);
  const isVisibleRef = useRef(true);
  const wasDraggedRef = useRef(false);
  const pointerRef = useRef({ x: 0, time: 0 });

  useEffect(() => {
    const stage = stageRef.current;
    const section = sectionRef.current;
    if (!stage || !section || items.length === 0) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motionState = { reduced: reducedMotion.matches };
    const baseSpeed = () => (window.innerWidth < 768 ? -13 : -22);

    const measure = () => {
      const card = cardRefs.current.find(Boolean);
      if (!card) return;
      const styles = window.getComputedStyle(card);
      const gap = Number.parseFloat(window.getComputedStyle(stage).columnGap) || 14;
      const width = card.getBoundingClientRect().width;
      const step = width + gap;
      dimensionsRef.current = {
        width: stage.getBoundingClientRect().width,
        step,
        cycle: step * items.length,
      };
      if (lastTimeRef.current === 0) {
        offsetRef.current = -step * Math.floor(items.length / 2);
      }
      // Keep the browser from treating the cards as text-like inline content.
      card.style.setProperty("--gallery-card-height", styles.height);
    };

    const render = () => {
      const { step, cycle } = dimensionsRef.current;
      if (!step || !cycle) return;

      const halfCycle = cycle / 2;
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const x = wrap(index * step + offsetRef.current, cycle);
        const normalizedDistance = clamp(Math.abs(x) / halfCycle, 0, 1);
        const curve = normalizedDistance * normalizedDistance;
        const rotation = clamp(-x / step, -2.5, 2.5) * 16;
        const scale = 1 - curve * 0.2;
        const depth = (1 - normalizedDistance) * 100;
        const y = curve * 22;
        const opacity = 1 - normalizedDistance * 0.28;

        card.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), ${depth.toFixed(2)}px) rotateY(${rotation.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(Math.round((1 - normalizedDistance) * 100));
        card.setAttribute("aria-hidden", normalizedDistance > 0.94 ? "true" : "false");
      });
    };

    const tick = (time: number) => {
      const delta = lastTimeRef.current ? Math.min((time - lastTimeRef.current) / 1000, 0.05) : 0;
      lastTimeRef.current = time;

      if (isVisibleRef.current && !isDraggingRef.current) {
        const targetSpeed = motionState.reduced ? 0 : baseSpeed();
        velocityRef.current += (targetSpeed - velocityRef.current) * Math.min(1, delta * 2.2);
        offsetRef.current += velocityRef.current * delta;
      }

      render();
    };

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      motionState.reduced = event.matches;
    };

    const onResize = () => measure();
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(stage);
    measure();
    render();
    reducedMotion.addEventListener("change", onMotionPreferenceChange);
    gsap.ticker.add(tick);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { rootMargin: "160px 0px" },
    );
    intersectionObserver.observe(section);

    return () => {
      gsap.ticker.remove(tick);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      reducedMotion.removeEventListener("change", onMotionPreferenceChange);
    };
  }, [items.length]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    isDraggingRef.current = true;
    wasDraggedRef.current = false;
    pointerRef.current = { x: event.clientX, time: performance.now() };
    velocityRef.current = 0;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const now = performance.now();
    const deltaX = event.clientX - pointerRef.current.x;
    const deltaTime = Math.max(now - pointerRef.current.time, 8);
    if (Math.abs(deltaX) > 3) wasDraggedRef.current = true;
    offsetRef.current += deltaX;
    velocityRef.current = (deltaX / deltaTime) * 1000;
    pointerRef.current = { x: event.clientX, time: now };
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    event.currentTarget.releasePointerCapture(event.pointerId);
  };

  return (
    <section
      ref={sectionRef}
      className="cinematic-gallery-section"
      aria-labelledby={headingId}
    >
      <div className="cinematic-gallery-heading">
        <p className="cinematic-gallery-kicker">{eyebrow}</p>
        <h2 id={headingId}>
          {title} <span>{highlight}</span>
        </h2>
        <p className="cinematic-gallery-description">
          {description}
        </p>
      </div>

      <div
        ref={stageRef}
        className="cinematic-gallery-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDragStart={(event) => event.preventDefault()}
        aria-label="Continuously moving spaces gallery. Drag to explore."
      >
        <div className="cinematic-gallery-track">
          {items.map((item, index) => (
            <Link
              key={item.id}
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
              to={item.href}
              className="cinematic-gallery-card"
              onClick={(event) => {
                if (wasDraggedRef.current) {
                  event.preventDefault();
                  wasDraggedRef.current = false;
                }
              }}
            >
              <img
                src={item.src}
                srcSet={item.srcSet}
                sizes="(max-width: 767px) 64vw, clamp(165px, 20vw, 280px)"
                width={768}
                height={576}
                alt={item.alt}
                loading={index < 3 ? "eager" : "lazy"}
                decoding="async"
              />
              <span className="cinematic-gallery-card-caption">
                <small>{String(index + 1).padStart(2, "0")}</small>
                <strong>{item.title}</strong>
              </span>
            </Link>
          ))}
        </div>
      </div>
      <p className="cinematic-gallery-hint">{hint} <span aria-hidden="true">↔</span></p>
    </section>
  );
}
