import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useInquiry } from "../context/useInquiry";
import heroSlide5 from "../assets/home/hero-slide-5.jpg";
import "../styles/AboutAtelierHero.css";

interface StudioPillar {
  value: string;
  label: string;
}

interface AboutAtelierHeroProps {
  lightTheme?: boolean;
  eyebrow?: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  ctaLabel?: string;
  ctaScope?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  pillars?: StudioPillar[];
}

const DEFAULT_PILLARS: StudioPillar[] = [
  { value: "140+", label: "Bespoke Residences & Flagships" },
  { value: "10 Yrs", label: "Structural & Millwork Warranty" },
  { value: "End-to-End", label: "Architecture to Turnkey Handover" },
];

export default function AboutAtelierHero({
  lightTheme = false,
  eyebrow = "About Mitjen Studio",
  title,
  accentWord,
  subtitle,
  image = heroSlide5,
  imageAlt = "Grand contemporary villa foyer and lounge by Mitjen Interiors",
  ctaLabel = "Book Consultation",
  ctaScope = "Full Home",
  secondaryLabel = "Explore Projects",
  secondaryTo = "/projects",
  pillars = DEFAULT_PILLARS,
}: AboutAtelierHeroProps) {
  const { openInquiry } = useInquiry();
  const heroRef = useRef<HTMLElement>(null);
  const pillarGridRef = useRef<HTMLDivElement>(null);
  const [activePillarIndex, setActivePillarIndex] = useState(0);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".aah-bg-img",
        { scale: 1.07 },
        { scale: 1, duration: 1.35, ease: "power3.out", overwrite: "auto" }
      );
      gsap.fromTo(
        ".aah-reveal",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.1,
          overwrite: "auto",
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className={`aah-hero ${lightTheme ? "aah-hero-light" : ""}`}
      aria-label={title}
    >
      <div className="aah-media-wrap">
        <img
          src={image}
          alt={imageAlt}
          className="aah-bg-img"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
      </div>

      <div className="aah-scrim" aria-hidden="true" />
      <div className="aah-frame-line" aria-hidden="true" />

      <div className="aah-container">
        <div className="aah-main">
          <span className="aah-eyebrow aah-reveal">
            <span className="aah-eyebrow-rule" aria-hidden="true" />
            {eyebrow}
          </span>

          <h1 className="aah-title aah-reveal">
            {title}
            {accentWord && (
              <span className="aah-title-accent">{accentWord}</span>
            )}
          </h1>

          <p className="aah-subtitle aah-reveal">{subtitle}</p>

          <div className="aah-actions aah-reveal">
            <button
              type="button"
              className="aah-btn-primary"
              onClick={() => openInquiry(ctaScope)}
            >
              {ctaLabel}
              <ArrowRight size={16} />
            </button>

            {secondaryLabel && secondaryTo && (
              secondaryTo.startsWith("#") ? (
                <a href={secondaryTo} className="aah-link-secondary">
                  {secondaryLabel}
                  <ArrowRight size={14} />
                </a>
              ) : (
                <Link to={secondaryTo} className="aah-link-secondary">
                  {secondaryLabel}
                  <ArrowRight size={14} />
                </Link>
              )
            )}
          </div>
        </div>
      </div>

      {pillars.length > 0 && (
        <div className="aah-pillar-bar aah-reveal">
          <div className="aah-container">
            <div
              className="aah-pillar-grid"
              ref={pillarGridRef}
              onScroll={(event) => {
                const slideWidth = event.currentTarget.clientWidth + 12;
                setActivePillarIndex(
                  Math.min(
                    pillars.length - 1,
                    Math.round(event.currentTarget.scrollLeft / slideWidth)
                  )
                );
              }}
            >
              {pillars.map((item) => (
                <div key={item.label} className="aah-pillar-item">
                  <span className="aah-pillar-value">{item.value}</span>
                  <span className="aah-pillar-label">{item.label}</span>
                </div>
              ))}
            </div>
            <div className="aah-pillar-pagination" aria-label="Studio highlights">
              {pillars.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  className={`aah-pillar-dot ${activePillarIndex === index ? "is-active" : ""}`}
                  aria-label={`Show highlight ${index + 1}: ${item.label}`}
                  aria-pressed={activePillarIndex === index}
                  onClick={() => {
                    const slide = pillarGridRef.current?.children[index] as HTMLElement | undefined;
                    slide?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
                    setActivePillarIndex(index);
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
