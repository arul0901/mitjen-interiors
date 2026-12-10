import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/Mobile3DCardCarousel.css';

gsap.registerPlugin(ScrollTrigger);

export interface Mobile3DCardItem {
  title: string;
  description: string;
}

interface Mobile3DCardCarouselProps {
  items: Mobile3DCardItem[];
}

export const Mobile3DCardCarousel: React.FC<Mobile3DCardCarouselProps> = ({ items }) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const dotsRef = useRef<HTMLDivElement | null>(null);

  const activeIdxRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const isInViewRef = useRef(false);
  const autoplayTimerRef = useRef<number | null>(null);
  const resumeTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const [isReducedMotion, setIsReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (items.length === 0 || isReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(max-width: 767px)', () => {
      const stage = stageRef.current;
      const section = sectionRef.current;
      if (!stage || !section) return;

      const cardEls = Array.from(stage.querySelectorAll<HTMLElement>('.m3d-card'));
      const total = cardEls.length;
      if (total === 0) return;

      const getSlotProps = (rel: number) => {
        if (rel === 0) {
          return {
            y: 0,
            z: 0,
            scale: 1,
            rotateX: 0,
            opacity: 1,
            zIndex: 10,
            transformOrigin: 'center center',
          };
        }
        if (rel === 1) {
          return {
            y: -34,
            z: -40,
            scale: 0.94,
            rotateX: 3,
            opacity: 0.95,
            zIndex: 8,
            transformOrigin: 'center top',
          };
        }
        if (rel === 2) {
          return {
            y: -64,
            z: -80,
            scale: 0.88,
            rotateX: 6,
            opacity: 0.8,
            zIndex: 6,
            transformOrigin: 'center top',
          };
        }
        return {
          y: -88,
          z: -115,
          scale: 0.82,
          rotateX: 9,
          opacity: 0,
          zIndex: rel === 3 ? 4 : 1,
          transformOrigin: 'center top',
        };
      };

      const updateIndicators = (idx: number) => {
        if (counterRef.current) {
          counterRef.current.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
        }
        if (dotsRef.current) {
          const dots = dotsRef.current.querySelectorAll('.m3d-dot');
          dots.forEach((dot, dIdx) => {
            dot.classList.toggle('is-active', dIdx === idx);
          });
        }
      };

      const layoutInstant = (centerIdx: number) => {
        cardEls.forEach((el, i) => {
          const rel = (i - centerIdx + total) % total;
          const props = getSlotProps(rel);
          gsap.set(el, {
            y: props.y,
            z: props.z,
            scale: props.scale,
            rotateX: props.rotateX,
            opacity: props.opacity,
            zIndex: props.zIndex,
            transformOrigin: props.transformOrigin,
          });
        });
        updateIndicators(centerIdx);
      };

      layoutInstant(activeIdxRef.current);

      const clearTimers = () => {
        if (autoplayTimerRef.current !== null) {
          window.clearTimeout(autoplayTimerRef.current);
          autoplayTimerRef.current = null;
        }
        if (resumeTimerRef.current !== null) {
          window.clearTimeout(resumeTimerRef.current);
          resumeTimerRef.current = null;
        }
      };

      const scheduleAutoplay = () => {
        clearTimers();
        if (!isInViewRef.current) return;
        autoplayTimerRef.current = window.setTimeout(() => {
          stepTo(1);
        }, 2000);
      };

      const stepTo = (dir: 1 | -1) => {
        if (isAnimatingRef.current) return;
        isAnimatingRef.current = true;

        const prevIdx = activeIdxRef.current;
        const nextIdx = (prevIdx + dir + total) % total;
        activeIdxRef.current = nextIdx;
        updateIndicators(nextIdx);

        const tl = gsap.timeline({
          onComplete: () => {
            layoutInstant(nextIdx);
            isAnimatingRef.current = false;
            scheduleAutoplay();
          },
          onInterrupt: () => {
            isAnimatingRef.current = false;
          },
        });

        cardEls.forEach((el, i) => {
          const oldRel = (i - prevIdx + total) % total;
          const newRel = (i - nextIdx + total) % total;
          const target = getSlotProps(newRel);

          if (dir === 1 && oldRel === 0) {
            // Smoothly tilt outgoing card away and fade out without protruding below the stack
            gsap.set(el, { z: 12, zIndex: 11, transformOrigin: 'center center' });
            tl.to(
              el,
              {
                y: -14,
                z: 28,
                rotateX: 36,
                scale: 0.91,
                opacity: 0,
                duration: 0.62,
                ease: 'power2.inOut',
              },
              0,
            ).set(
              el,
              {
                y: target.y,
                z: target.z,
                rotateX: target.rotateX,
                scale: target.scale,
                opacity: target.opacity,
                zIndex: target.zIndex,
                transformOrigin: target.transformOrigin,
              },
              0.65,
            );
          } else if (dir === -1 && newRel === 0) {
            // Incoming previous card rises smoothly into foreground
            gsap.set(el, {
              y: -14,
              z: 28,
              rotateX: 36,
              scale: 0.91,
              opacity: 0,
              zIndex: 11,
              transformOrigin: 'center center',
            });
            tl.to(
              el,
              {
                y: target.y,
                z: target.z,
                scale: target.scale,
                rotateX: target.rotateX,
                opacity: target.opacity,
                duration: 0.85,
                ease: 'power3.out',
              },
              0.04,
            );
          } else {
            gsap.set(el, { zIndex: target.zIndex });
            tl.to(
              el,
              {
                y: target.y,
                z: target.z,
                scale: target.scale,
                rotateX: target.rotateX,
                opacity: target.opacity,
                transformOrigin: target.transformOrigin,
                duration: 0.92,
                ease: 'power3.inOut',
              },
              0.06,
            );
          }
        });
      };

      const setInView = (visible: boolean) => {
        if (visible === isInViewRef.current) return;
        isInViewRef.current = visible;
        if (visible) {
          scheduleAutoplay();
        } else {
          clearTimers();
        }
      };

      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top 92%',
        end: 'bottom 8%',
        onEnter: () => setInView(true),
        onEnterBack: () => setInView(true),
        onLeave: () => setInView(false),
        onLeaveBack: () => setInView(false),
      });

      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setInView(entry.isIntersecting);
          }
        },
        { threshold: 0.15 },
      );
      io.observe(section);

      if (st.isActive) {
        setInView(true);
      }

      const onTouchStart = (e: TouchEvent) => {
        touchStartYRef.current = e.touches[0]?.clientY ?? null;
        touchStartXRef.current = e.touches[0]?.clientX ?? null;
        clearTimers();
      };

      const onTouchEnd = (e: TouchEvent) => {
        const startY = touchStartYRef.current;
        const startX = touchStartXRef.current;
        const endY = e.changedTouches[0]?.clientY;
        const endX = e.changedTouches[0]?.clientX;
        touchStartYRef.current = null;
        touchStartXRef.current = null;

        let didSwipe = false;
        if (startY !== null && startX !== null && endY !== undefined && endX !== undefined) {
          const dy = endY - startY;
          const dx = endX - startX;
          if (Math.abs(dy) >= 34 && Math.abs(dy) > Math.abs(dx)) {
            didSwipe = true;
            stepTo(dy < 0 ? 1 : -1);
          }
        }

        if (didSwipe) {
          resumeTimerRef.current = window.setTimeout(() => {
            scheduleAutoplay();
          }, 2200);
        } else {
          scheduleAutoplay();
        }
      };

      stage.addEventListener('touchstart', onTouchStart, { passive: true });
      stage.addEventListener('touchend', onTouchEnd, { passive: true });

      return () => {
        clearTimers();
        io.disconnect();
        st.kill();
        stage.removeEventListener('touchstart', onTouchStart);
        stage.removeEventListener('touchend', onTouchEnd);
        gsap.set(cardEls, { clearProps: 'all' });
      };
    });

    return () => {
      mm.revert();
    };
  }, [items, isReducedMotion]);

  if (items.length === 0) return null;

  return (
    <div
      ref={sectionRef}
      className={`m3d-section${isReducedMotion ? ' m3d-section--reduced' : ''}`}
      aria-label="Why Consider Mitjen Interiors"
    >
      <div className="m3d-stage-wrap">
        <div ref={stageRef} className="m3d-stage">
          {items.map((item, idx) => {
            const isAccent = idx === 0 || idx === 4 || idx === 8;
            return (
              <article
                key={item.title}
                className={`m3d-card${isAccent ? ' m3d-card--accent' : ''}`}
              >
                <div className="m3d-card-face">
                  <span className="m3d-card-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="m3d-card-title">{item.title}</h3>
                  <p className="m3d-card-desc">{item.description}</p>
                </div>
                <div className="m3d-card-face m3d-card-back" aria-hidden="true">
                  <span className="m3d-card-back-mark">MITJEN INTERIORS</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="m3d-footer" aria-live="polite">
        <span ref={counterRef} className="m3d-counter">
          01 / {String(items.length).padStart(2, '0')}
        </span>
        <div ref={dotsRef} className="m3d-dots" aria-hidden="true">
          {items.map((item, idx) => (
            <span
              key={item.title}
              className={`m3d-dot${idx === 0 ? ' is-active' : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Mobile3DCardCarousel;
