import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  DoorOpen,
  Hammer,
  Layers,
  Lightbulb,
  Palette,
  ShieldCheck,
  Sofa,
  Sparkles,
  Tv,
  UtensilsCrossed,
} from "lucide-react";
import {
  CATEGORY_GRIDS,
  END_TO_END_SOLUTIONS,
  ESTIMATE_CARDS,
  HERO_MEDIA,
  LUXE_SHOWCASE,
  MOVE_IN_STEPS,
  WHY_CHOOSE_ITEMS,
} from "../data/homeEditorialData";
import DesignSessionFormCard from "../components/DesignSessionFormCard";
import { useInquiry } from "../context/useInquiry";
import { useArchitecturalReveal } from "../hooks/useArchitecturalReveal";
import "../styles/HomeEditorial.css";

const WHY_ICONS = [Clock, ShieldCheck, CheckCircle2, Hammer];
const SOLUTION_ICONS = [
  UtensilsCrossed,
  Layers,
  Award,
  Sofa,
  Tv,
  BookOpen,
  Sparkles,
  Lightbulb,
  Palette,
  DoorOpen,
];

export default function Home() {
  const pageRef = useRef<HTMLElement | null>(null);
  useArchitecturalReveal(pageRef);
  const { openInquiry } = useInquiry();

  const [activeMoveStep, setActiveMoveStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveMoveStep((prev) => (prev + 1) % MOVE_IN_STEPS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const currentMoveStep = MOVE_IN_STEPS[activeMoveStep];
  const roomsSection = CATEGORY_GRIDS[0];
  const bentoRooms = roomsSection.items.slice(0, 5);
  const spacesSection = CATEGORY_GRIDS[1];

  return (
    <main className="hl-page" ref={pageRef}>
      {/* 1. Hero Section with Lead Capture Card */}
      <section className="hl-hero" aria-label="Book a design session">
        <picture className="hl-hero-picture">
          <source
            media="(max-width: 767px)"
            srcSet={HERO_MEDIA.mobileSrcSet}
            sizes="100vw"
          />
          <img
            src={HERO_MEDIA.desktopSrc}
            srcSet={HERO_MEDIA.desktopSrcSet}
            sizes="100vw"
            width={1920}
            height={1080}
            alt={HERO_MEDIA.alt}
            className="hl-hero-img"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
          />
        </picture>
        <div className="hl-hero-overlay" aria-hidden="true" />

        <div className="hl-container hl-hero-inner">
          <div className="hl-hero-copy" data-arch-hero="left">
            <h1 className="hl-hero-h1">
              <span>{HERO_MEDIA.headlineTop}</span>
              <span className="hl-hero-h1-light">{HERO_MEDIA.headlineBottom}</span>
            </h1>
          </div>

          <div data-arch-hero="right">
            <DesignSessionFormCard id="hero-lead-form" />
          </div>
        </div>
      </section>

      {/* 2. Why Choose Us */}
      <section className="hl-why-section" aria-labelledby="why-choose-heading">
        <div className="hl-container">
          <h2 id="why-choose-heading" className="hl-section-title hl-center" data-arch-anim="up">
            Why Choose Us
          </h2>
          <div className="hl-why-grid" data-arch-anim="stagger">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div key={item.id} className="hl-why-card" data-arch-item data-why-card>
                  <img
                    src={item.src}
                    width={480}
                    height={360}
                    alt={item.alt}
                    className="hl-why-bg-img"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="hl-why-scrim" aria-hidden="true" />
                  <div className="hl-why-content">
                    <div className="hl-why-icon">
                      <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <h3 className="hl-why-title">{item.title}</h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Architectural Bento Grid — "Interiors for Every Room" (Image 5 Layout) */}
      <section
        className="arch-rooms-section"
        aria-labelledby={`grid-${roomsSection.id}`}
      >
        <div className="hl-container">
          <div className="arch-rooms-header">
            <p className="arch-rooms-kicker" data-arch-anim="left">
              Crafted for Everyday Living
            </p>
            <h2
              id={`grid-${roomsSection.id}`}
              className="arch-rooms-heading"
              data-arch-anim="up"
              data-arch-delay="0.1"
            >
              <span className="arch-rooms-heading-top">Interiors For</span>
              <span className="arch-rooms-heading-bot">Every Room</span>
            </h2>
            <Link
              to={roomsSection.seeAllHref}
              className="hl-see-all arch-rooms-see-all"
              data-arch-anim="right"
              data-arch-delay="0.16"
            >
              See All
            </Link>
          </div>

          <div className="bento5-grid" data-arch-anim="stagger">
            {bentoRooms.map((item, idx) => (
              <Link
                key={item.id}
                to={item.href}
                className={`bento5-tile is-slot-${idx + 1}`}
                data-arch-item
              >
                <img
                  src={item.src}
                  srcSet={item.srcSet}
                  sizes={
                    idx === 4
                      ? "(max-width: 767px) 94vw, 32vw"
                      : "(max-width: 767px) 46vw, 32vw"
                  }
                  width={768}
                  height={576}
                  alt={item.alt}
                  className="bento5-img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="bento5-overlay">
                  <span className="bento5-num">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="bento5-title">{item.title}</h3>
                  <p className="bento5-sub">{item.tag}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3b. Spaces We Craft — Matching 3-Column 5-Photo Bento Grid */}
      <section
        className="arch-rooms-section arch-spaces-section"
        aria-labelledby={`grid-${spacesSection.id}`}
      >
        <div className="hl-container">
          <div className="arch-rooms-header">
            <p className="arch-rooms-kicker" data-arch-anim="left">
              Materiality &amp; Precision
            </p>
            <h2
              id={`grid-${spacesSection.id}`}
              className="arch-rooms-heading"
              data-arch-anim="up"
              data-arch-delay="0.1"
            >
              <span className="arch-rooms-heading-top">Spaces We</span>
              <span className="arch-rooms-heading-bot">Craft</span>
            </h2>
            <Link
              to={spacesSection.seeAllHref}
              className="hl-see-all arch-rooms-see-all"
              data-arch-anim="right"
              data-arch-delay="0.16"
            >
              See All
            </Link>
          </div>

          <div className="bento5-grid bento5-alt-grid" data-arch-anim="stagger">
            {spacesSection.items.map((item, idx) => (
              <Link
                key={item.id}
                to={item.href}
                className={`bento5-tile is-slot-${idx + 1}`}
                data-arch-item
              >
                <img
                  src={item.src}
                  srcSet={item.srcSet}
                  sizes={
                    idx === 0
                      ? "(max-width: 767px) 94vw, 32vw"
                      : "(max-width: 767px) 46vw, 32vw"
                  }
                  width={768}
                  height={576}
                  alt={item.alt}
                  className="bento5-img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="bento5-overlay">
                  <span className="bento5-num">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="bento5-title">{item.title}</h3>
                  <p className="bento5-sub">{item.tag}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Get an Estimate */}
      <section className="hl-estimate-section" aria-labelledby="estimate-heading">
        <div className="hl-container">
          <h2 id="estimate-heading" className="hl-section-title hl-center" data-arch-anim="up">
            Get an estimate for your Home.
          </h2>
          <div className="hl-estimate-grid">
            {ESTIMATE_CARDS.map((card, idx) => (
              <div
                key={card.id}
                className="hl-estimate-card"
                data-arch-anim={idx % 2 === 0 ? "left" : "right"}
              >
                <div className="hl-estimate-top">
                  <img
                    src={card.src}
                    width={96}
                    height={72}
                    alt={card.alt}
                    className="hl-estimate-thumb"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <h3 className="hl-estimate-title">{card.title}</h3>
                    <p className="hl-estimate-desc">{card.description}</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="hl-btn-primary"
                  onClick={() => openInquiry(card.title)}
                >
                  <span>{card.cta}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. From Design to Move-In (Infinite Cinematic Slow-Mo Stepper) */}
      <section
        className="hl-movein-section"
        aria-labelledby="movein-heading"
        data-arch-anim="up"
      >
        <div className="hl-container">
          <h2 id="movein-heading" className="hl-section-title hl-center">
            From Design to Move-In
          </h2>

          <div className="hl-stepper" role="tablist" aria-label="Project milestones">
            <div className="hl-stepper-track" aria-hidden="true">
              <div
                className="hl-stepper-fill"
                style={{
                  width: `${(activeMoveStep / (MOVE_IN_STEPS.length - 1)) * 100}%`,
                }}
              />
            </div>
            {MOVE_IN_STEPS.map((item, idx) => {
              const isActive = idx === activeMoveStep;
              const isCompleted = idx < activeMoveStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`hl-step-dot ${isActive ? "is-active" : ""} ${
                    isCompleted ? "is-done" : ""
                  }`}
                  onClick={() => setActiveMoveStep(idx)}
                >
                  {item.step}
                </button>
              );
            })}
          </div>

          <div className="hl-movein-stage">
            <button
              type="button"
              className="hl-stage-arrow"
              aria-label="Previous milestone"
              onClick={() =>
                setActiveMoveStep((prev) =>
                  prev === 0 ? MOVE_IN_STEPS.length - 1 : prev - 1
                )
              }
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>

            <div className="hl-movein-content">
              <div className="hl-movein-text" key={`text-${currentMoveStep.step}`}>
                <span className="hl-movein-kicker">
                  Step {currentMoveStep.step} of {MOVE_IN_STEPS.length}
                </span>
                <h3 className="hl-movein-title">{currentMoveStep.title}</h3>
                <p className="hl-movein-desc">{currentMoveStep.description}</p>
              </div>
              <div className="hl-movein-media">
                {MOVE_IN_STEPS.map((stepItem, idx) => (
                  <img
                    key={stepItem.step}
                    src={stepItem.src}
                    srcSet={stepItem.srcSet}
                    sizes="(max-width: 767px) 90vw, 420px"
                    width={768}
                    height={576}
                    alt={stepItem.alt}
                    className={`hl-movein-img ${
                      idx === activeMoveStep ? "is-active" : ""
                    }`}
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              className="hl-stage-arrow"
              aria-label="Next milestone"
              onClick={() =>
                setActiveMoveStep((prev) =>
                  prev === MOVE_IN_STEPS.length - 1 ? 0 : prev + 1
                )
              }
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Introducing Mitijen Luxe */}
      <section className="hl-luxe-section" aria-labelledby="luxe-heading">
        <div className="hl-luxe-strip" aria-hidden="true">
          {LUXE_SHOWCASE.images.map((img, idx) => (
            <img
              key={idx}
              src={img.src}
              width={768}
              height={576}
              alt=""
              className="hl-luxe-bg-img"
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
        <div className="hl-luxe-card" data-arch-anim="up" data-arch-delay="0.1">
          <p className="hl-luxe-eyebrow">{LUXE_SHOWCASE.eyebrow}</p>
          <h2 id="luxe-heading" className="hl-luxe-title">
            {LUXE_SHOWCASE.title}
          </h2>
          <p className="hl-luxe-sub">{LUXE_SHOWCASE.subtitle}</p>
          <Link to={LUXE_SHOWCASE.href} className="hl-luxe-btn">
            {LUXE_SHOWCASE.cta}
          </Link>
        </div>
      </section>

      {/* 7. End-to-End Interior Solutions */}
      <section className="hl-solutions-section" aria-labelledby="solutions-heading">
        <div className="hl-container">
          <h2 id="solutions-heading" className="hl-section-title hl-center" data-arch-anim="up">
            End-to-end interior solutions
          </h2>
          <div className="hl-solutions-grid" data-arch-anim="stagger">
            {END_TO_END_SOLUTIONS.map((item, idx) => {
              const Icon = SOLUTION_ICONS[idx % SOLUTION_ICONS.length];
              return (
                <Link
                  key={item.id}
                  to="/services"
                  className="hl-solution-item"
                  data-arch-item
                  data-solution-card
                >
                  <span className="hl-solution-icon">
                    <Icon size={26} strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <span className="hl-solution-label">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Closing Consultation Banner */}
      {/* <section className="hl-closing-section" aria-label="Meet a designer">
        <div className="hl-container hl-closing-inner">
          <div data-arch-anim="left">
            <h2 className="hl-closing-title">
              Confused Between Styles, Layouts, and Costs?
            </h2>
            <p className="hl-closing-sub">
              Book a free 3D design session and itemised estimate.
            </p>
          </div>
          <button
            type="button"
            className="hl-btn-primary"
            data-arch-anim="right"
            data-arch-delay="0.15"
            onClick={() => openInquiry("Full Home")}
          >
            <span>Meet a Designer</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </section> */}
    </main>
  );
}
