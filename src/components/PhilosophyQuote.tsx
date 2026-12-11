import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../styles/PhilosophyQuote.css";

gsap.registerPlugin(ScrollTrigger);

const quoteWords = [
  { text: "A", tone: "muted" },
  { text: "space", tone: "ink" },
  { text: "is", tone: "muted" },
  { text: "not", tone: "muted" },
  { text: "just", tone: "muted" },
  { text: "designed", tone: "accent" },
  { text: "to", tone: "muted" },
  { text: "look", tone: "muted" },
  { text: "beautiful;", tone: "accent", breakAfter: true },
  { text: "it", tone: "muted" },
  { text: "should", tone: "muted" },
  { text: "make", tone: "muted" },
  { text: "every", tone: "ink" },
  { text: "moment", tone: "accent", italic: true },
  { text: "feel", tone: "muted" },
  { text: "meaningful.", tone: "accent", italic: true },
];

export default function PhilosophyQuote() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const markRef = useRef<HTMLSpanElement | null>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const mark = markRef.current;
    const words = wordRefs.current.filter(Boolean) as HTMLSpanElement[];

    if (!section || !mark || words.length === 0) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(words, { opacity: 1, y: 0 });
        gsap.set(mark, { opacity: 0.08, y: 0 });
        return;
      }

      gsap.set(words, { opacity: 0.22, y: 18 });
      gsap.set(mark, { opacity: 0.06, y: 0 });

      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          end: "bottom 42%",
          scrub: 1.15,
        },
      });

      reveal.to(words, { opacity: 1, y: 0, stagger: 0.08, ease: "none" }, 0);
      reveal.to(mark, { opacity: 0.11, y: -42, ease: "none" }, 0);
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section className="philosophy-quote" ref={sectionRef} aria-label="Design philosophy">
      <span className="philosophy-quote-mark" ref={markRef} aria-hidden="true">
        “
      </span>
      <div className="philosophy-quote-inner">
       
        <blockquote className="philosophy-quote-text">
          {quoteWords.map((word, index) => (
            <span key={`${word.text}-${index}`}>
              <span
                ref={(element) => {
                  wordRefs.current[index] = element;
                }}
                className={`philosophy-quote-word philosophy-quote-word--${word.tone}${
                  word.italic ? " philosophy-quote-word--italic" : ""
                }`}
              >
                {word.text}
              </span>{" "}
              {word.breakAfter && <br className="philosophy-quote-break" />}
            </span>
          ))}
        </blockquote>
      </div>
    </section>
  );
}
