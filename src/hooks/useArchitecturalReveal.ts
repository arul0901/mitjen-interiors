import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP + ScrollTrigger multidirectional slow-motion assembly system.
 * Supports hero mount choreography (`data-arch-hero`), directional scroll reveals
 * (`data-arch-anim="left|right|up|stagger"`), and per-element `data-arch-delay`.
 */
export function useArchitecturalReveal(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const { isMobile } = context.conditions as {
          isDesktop: boolean;
          isMobile: boolean;
        };
        const distX = isMobile ? 20 : 64;
        const distY = isMobile ? 18 : 38;

        const ctx = gsap.context(() => {
          // 0. Immediate Hero Mount Choreography
          const heroLeft = root.querySelector<HTMLElement>("[data-arch-hero='left']");
          const heroRight = root.querySelector<HTMLElement>("[data-arch-hero='right']");
          if (heroLeft) {
            const heroLines = heroLeft.querySelectorAll<HTMLElement>(".hl-hero-h1 > span");
            if (heroLines.length) {
              gsap.from(heroLines, {
                y: isMobile ? 22 : 42,
                opacity: 0.08,
                duration: 1.2,
                stagger: 0.14,
                ease: "power3.out",
                clearProps: "transform,opacity",
              });
            } else {
              gsap.from(heroLeft, {
                x: -distX,
                opacity: 0.1,
                duration: 1.15,
                ease: "power3.out",
                clearProps: "transform,opacity",
              });
            }
          }
          if (heroRight) {
            gsap.from(heroRight, {
              y: distY,
              opacity: 0.1,
              duration: 1.15,
              delay: 0.16,
              ease: "power3.out",
              clearProps: "transform,opacity",
            });
          }

          const getDelay = (el: HTMLElement) =>
            Number(el.getAttribute("data-arch-delay") || 0);

          const cleanups: Array<() => void> = [];
          const pendingReveals = new Map<Element, () => void>();

          const triggerReveal = (el: Element) => {
            const reveal = pendingReveals.get(el);
            if (!reveal) return;
            pendingReveals.delete(el);
            observer?.unobserve(el);
            reveal();
          };

          const observer =
            typeof IntersectionObserver !== "undefined"
              ? new IntersectionObserver(
                  (entries) => {
                    entries.forEach((entry) => {
                      if (
                        entry.isIntersecting ||
                        entry.boundingClientRect.top < window.innerHeight * 0.96
                      ) {
                        triggerReveal(entry.target);
                      }
                    });
                  },
                  {
                    rootMargin: "0px 0px -4% 0px",
                    threshold: 0.01,
                  }
                )
              : null;

          const registerReveal = (el: Element, revealFn: () => void) => {
            if (!observer) {
              revealFn();
              return;
            }
            pendingReveals.set(el, revealFn);
            observer.observe(el);
          };

          root.querySelectorAll<HTMLElement>("[data-arch-anim='left']").forEach((el) => {
            gsap.set(el, { x: -distX, opacity: 0.08 });
            registerReveal(el, () => {
              gsap.to(el, {
                x: 0,
                opacity: 1,
                duration: 1.1,
                delay: getDelay(el),
                ease: "power3.out",
                clearProps: "transform,opacity",
              });
            });
          });

          root.querySelectorAll<HTMLElement>("[data-arch-anim='right']").forEach((el) => {
            gsap.set(el, { x: distX, opacity: 0.08 });
            registerReveal(el, () => {
              gsap.to(el, {
                x: 0,
                opacity: 1,
                duration: 1.1,
                delay: getDelay(el),
                ease: "power3.out",
                clearProps: "transform,opacity",
              });
            });
          });

          root.querySelectorAll<HTMLElement>("[data-arch-anim='up']").forEach((el) => {
            gsap.set(el, { y: distY, opacity: 0.08 });
            registerReveal(el, () => {
              gsap.to(el, {
                y: 0,
                opacity: 1,
                duration: 1.05,
                delay: getDelay(el),
                ease: "power3.out",
                clearProps: "transform,opacity",
              });
            });
          });

          root.querySelectorAll<HTMLElement>("[data-arch-anim='stagger']").forEach((group) => {
            const items = group.querySelectorAll<HTMLElement>("[data-arch-item]");
            if (!items.length) return;
            gsap.set(items, { y: isMobile ? 16 : 32, opacity: 0.08 });
            registerReveal(group, () => {
              gsap.to(items, {
                y: 0,
                opacity: 1,
                duration: 0.95,
                stagger: 0.12,
                delay: getDelay(group),
                ease: "power3.out",
                clearProps: "transform,opacity",
              });
            });
          });

          const checkVisibleReveals = () => {
            const thresholdY = window.innerHeight * 0.96;
            Array.from(pendingReveals.keys()).forEach((el) => {
              if (el.getBoundingClientRect().top < thresholdY) {
                triggerReveal(el);
              }
            });
          };

          const rafId = window.requestAnimationFrame(checkVisibleReveals);
          const fallbackTimer = window.setTimeout(checkVisibleReveals, 300);

          cleanups.push(() => {
            window.cancelAnimationFrame(rafId);
            window.clearTimeout(fallbackTimer);
            observer?.disconnect();
            pendingReveals.clear();
          });

          // 5. GSAP "Uno Reverse" Hover Choreography on Why Choose Us boxes
          // Default: photo + scrim + white typography visible; Hover: fades to clean light architectural card
          root.querySelectorAll<HTMLElement>("[data-why-card]").forEach((card) => {
            const img = card.querySelector<HTMLElement>(".hl-why-bg-img");
            const scrim = card.querySelector<HTMLElement>(".hl-why-scrim");
            const icon = card.querySelector<HTMLElement>(".hl-why-icon");
            const title = card.querySelector<HTMLElement>(".hl-why-title");
            if (!img || !scrim) return;

            const tl = gsap.timeline({ paused: true });
            tl.to(card, { y: -6, duration: 0.45, ease: "power3.out" }, 0)
              .to(img, { opacity: 0, scale: 1.08, duration: 0.65, ease: "power3.out" }, 0)
              .to(scrim, { opacity: 0, duration: 0.5, ease: "power2.out" }, 0)
              .to(
                icon,
                {
                  backgroundColor: "transparent",
                  color: "#C8792C",
                  scale: 1.08,
                  duration: 0.4,
                  ease: "power3.out",
                },
                0
              )
              .to(title, { color: "#241810", duration: 0.4, ease: "power2.out" }, 0);

            const onEnter = () => tl.play();
            const onLeave = () => tl.reverse();
            card.addEventListener("mouseenter", onEnter);
            card.addEventListener("mouseleave", onLeave);
            card.addEventListener("focusin", onEnter);
            card.addEventListener("focusout", onLeave);

            cleanups.push(() => {
              card.removeEventListener("mouseenter", onEnter);
              card.removeEventListener("mouseleave", onLeave);
              card.removeEventListener("focusin", onEnter);
              card.removeEventListener("focusout", onLeave);
              tl.kill();
            });
          });

          // 6. Living Icon Wave + Hover Micro-Animation on End-to-End Solutions
          const solutionIcons = root.querySelectorAll<HTMLElement>(
            "[data-solution-card] .hl-solution-icon"
          );
          if (solutionIcons.length) {
            gsap.to(solutionIcons, {
              y: -3,
              scale: 1.05,
              duration: 2.1,
              ease: "sine.inOut",
              stagger: {
                each: 0.2,
                repeat: -1,
                yoyo: true,
              },
            });
          }

          root.querySelectorAll<HTMLElement>("[data-solution-card]").forEach((card) => {
            const iconWrap = card.querySelector<HTMLElement>(".hl-solution-icon");
            const svg = card.querySelector<HTMLElement>(".hl-solution-icon svg");
            if (!iconWrap || !svg) return;

            const hoverTl = gsap.timeline({ paused: true });
            hoverTl
              .to(card, { y: -5, duration: 0.35, ease: "power3.out" }, 0)
              .to(
                iconWrap,
                {
                  backgroundColor: "#C8792C",
                  color: "#F8F3EA",
                  scale: 1.12,
                  duration: 0.35,
                  ease: "power3.out",
                },
                0
              )
              .to(svg, { rotate: 8, scale: 1.08, duration: 0.35, ease: "power3.out" }, 0);

            const onEnter = () => hoverTl.play();
            const onLeave = () => hoverTl.reverse();
            card.addEventListener("mouseenter", onEnter);
            card.addEventListener("mouseleave", onLeave);
            card.addEventListener("focusin", onEnter);
            card.addEventListener("focusout", onLeave);

            cleanups.push(() => {
              card.removeEventListener("mouseenter", onEnter);
              card.removeEventListener("mouseleave", onLeave);
              card.removeEventListener("focusin", onEnter);
              card.removeEventListener("focusout", onLeave);
              hoverTl.kill();
            });
          });

          return () => {
            cleanups.forEach((fn) => fn());
          };
        }, root);

        const refreshTimer = window.setTimeout(() => {
          ScrollTrigger.refresh();
        }, 250);

        return () => {
          window.clearTimeout(refreshTimer);
          ctx.revert();
        };
      }
    );

    return () => mm.revert();
  }, [containerRef]);
}
