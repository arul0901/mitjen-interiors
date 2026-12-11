import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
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
  HERO_SLIDES,
  LUXE_SHOWCASE,
  MOVE_IN_STEPS,
  WHY_CHOOSE_ITEMS,
} from "../data/homeEditorialData";
import DesignSessionFormCard from "../components/DesignSessionFormCard";
import ArchitecturalCtaBanner from "../components/ArchitecturalCtaBanner";
import commercialRetailImg from "../assets/home/commercial-retail.jpg";
import commercialHospitalityImg from "../assets/home/commercial-hospitality.jpg";
import commercialCorporateImg from "../assets/home/commercial-corporate.jpg";
import roomLiving1280 from "../assets/home/room-living-1280.webp";
import CinematicGallery from "../components/CinematicGallery";
import PhilosophyQuote from "../components/PhilosophyQuote";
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

  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [activeCommercialIdx, setActiveCommercialIdx] = useState(0);

  const commercialSpaces = [
    {
      num: "01",
      tag: "Retail & Showrooms",
      title: "Flagship Retail Boutiques",
      shortDesc: "Travertine plinths, fluted oak shelving & display lighting",
      desc: "Honed stone display plinths, custom fluted oak fixtures, and architectural lighting designed to elevate customer dwell time.",
      image: commercialRetailImg,
      to: "/services/commercial-interior-design",
    },
    {
      num: "02",
      tag: "Cafés & Lounges",
      title: "Boutique Hospitality",
      shortDesc: "Veined marble counters, timber ceilings & banquette seating",
      desc: "Monolithic marble bars, acoustic timber ceilings, and inviting banquette seating engineered for memorable guest experiences.",
      image: commercialHospitalityImg,
      to: "/services/commercial-interior-design",
    },
    {
      num: "03",
      tag: "Offices & Boardrooms",
      title: "Corporate Workspaces",
      shortDesc: "Acoustic walnut panelling & frameless glass suites",
      desc: "Acoustic walnut panelling, ergonomic executive suites, and frameless glass meeting rooms delivered on tight timelines.",
      image: commercialCorporateImg,
      to: "/services/corporate-interior-design",
    },
  ];
  const activeCommercial = commercialSpaces[activeCommercialIdx];

  useEffect(() => {
    document.title = "Mitjen Interiors — Luxury Residential & Commercial Interiors";
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const heroTimer = window.setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4800);
    return () => {
      window.clearInterval(heroTimer);
    };
  }, []);

  const roomsSection = CATEGORY_GRIDS[0];
  const bentoRooms = roomsSection.items.slice(0, 5);
  const spacesSection = CATEGORY_GRIDS[1];
  const solutionsRow1 = END_TO_END_SOLUTIONS.slice(0, 5);
  const solutionsRow2 = END_TO_END_SOLUTIONS.slice(5, 10);

  return (
    <main className="hl-page" ref={pageRef}>
      {/* 1. Hero Section with Cinematic Slow-Mo Background Slideshow & Untouched Form */}
      <section className="hl-hero" aria-label="Book a design session">
        <div className="hl-hero-bg-stack" aria-hidden="true">
          {HERO_SLIDES.map((slide, idx) => (
            <picture
              key={slide.id}
              className={`hl-hero-picture hl-hero-bg-slide ${
                idx === activeHeroSlide ? "is-active" : ""
              }`}
            >
              {slide.mobileSrcSet && (
                <source
                  media="(max-width: 767px)"
                  srcSet={slide.mobileSrcSet}
                  sizes="100vw"
                />
              )}
              <img
                src={slide.src}
                srcSet={slide.srcSet}
                sizes="100vw"
                width={1920}
                height={1080}
                alt={idx === 0 ? slide.alt : ""}
                className="hl-hero-img"
                loading="eager"
                decoding={idx === 0 ? "sync" : "async"}
                fetchPriority={idx === 0 ? "high" : "low"}
              />
            </picture>
          ))}
        </div>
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

      {/* 1.5 About Mitjen Interiors */}
      <section className="hl-about-section" aria-labelledby="about-mitjen-heading">
        <div className="hl-container">
          <div className="hl-about-grid">
            <div className="hl-about-copy">
              <span className="hl-about-kicker" data-arch-anim="left">
                Coimbatore · Interior Design &amp; Execution
              </span>
              <h2
                id="about-mitjen-heading"
                className="hl-about-title"
                data-arch-anim="up"
              >
                About Mitjen Interiors
              </h2>
              <p className="hl-about-lead" data-arch-anim="up" data-arch-delay="0.06">
                Led by V. Saravana Kumar, Mitjen Interiors is a Coimbatore-based interior design and turnkey execution studio creating thoughtful spaces for homes, retail showrooms, and corporate workplaces.
              </p>
              <p className="hl-about-body" data-arch-anim="up" data-arch-delay="0.12">
                With over 15 years of brand experience and 2,000+ completed projects, we bring together practical space planning, 2D and 3D visualisation, custom furniture crafted with German machinery and CNC capabilities, and coordinated turnkey delivery.
              </p>

              <div className="hl-about-stats" data-arch-anim="stagger">
                <div className="hl-about-stat" data-arch-item>
                  <strong>15+ Years</strong>
                  <span>Brand Experience</span>
                </div>
                <div className="hl-about-stat" data-arch-item>
                  <strong>2,000+</strong>
                  <span>Projects Handled</span>
                </div>
                <div className="hl-about-stat" data-arch-item>
                  <strong>2D / 3D &amp; CNC</strong>
                  <span>German Machinery</span>
                </div>
              </div>

              <div className="hl-about-actions" data-arch-anim="up" data-arch-delay="0.18">
                <Link to="/about" className="hl-about-btn-primary">
                  <span>Explore Our Studio</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => openInquiry("Home — About Mitjen Consultation")}
                  className="hl-about-btn-outline"
                >
                  Book a Consultation
                </button>
              </div>
            </div>

            <div className="hl-about-media" data-arch-anim="up" data-arch-delay="0.1">
              <div className="hl-about-img-frame">
                <img
                  src={roomLiving1280}
                  width={1280}
                  height={960}
                  alt="Contemporary interior living space crafted by Mitjen Interiors in Coimbatore"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="hl-about-badge">
                <span className="hl-about-badge-dot" aria-hidden="true" />
                <span>Turnkey Residential, Commercial &amp; Corporate Interiors</span>
              </div>
            </div>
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
      <PhilosophyQuote />

     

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

      {/* 5. From Design to Move-In — Cinematic 3D infinite gallery */}
      <CinematicGallery
        items={MOVE_IN_STEPS.map((step) => ({
          id: `move-in-${step.step}`,
          title: step.title,
          tag: step.description,
          src: step.src,
          srcSet: step.srcSet,
          alt: step.alt,
          href: "/contact",
        }))}
        eyebrow="A considered journey"
        title="From Design to"
        highlight="Move-In"
        description="Every decision, from first sketch to final handover, is shaped with clarity and intent."
        headingId="movein-gallery-heading"
        hint="Drag through the process"
      />

      {/* 6. Introducing Mitjen Luxe */}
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

      {/* 6b. Dedicated Commercial & Corporate Spaces — Editorial Split Showcase */}
      <section
        className="hl-comm-section"
        aria-labelledby="commercial-home-heading"
      >
        <div className="hl-container">
          <div className="arch-rooms-header" style={{ marginBottom: 28 }}>
            <div>
              <p className="arch-rooms-kicker" data-arch-anim="left">
                Built For Brand &amp; Experience
              </p>
              <h2
                id="commercial-home-heading"
                className="arch-rooms-heading"
                data-arch-anim="up"
                data-arch-delay="0.1"
              >
                <span className="arch-rooms-heading-top">Commercial</span>{" "}
                <span className="arch-rooms-heading-bot">Spaces</span>
              </h2>
            </div>
            <button
              type="button"
              className="hl-btn-primary"
              data-arch-anim="right"
              data-arch-delay="0.16"
              onClick={() => openInquiry("Commercial")}
            >
              <span>Plan a Commercial Space</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="hl-comm-grid">
            {/* Left: Featured Active Commercial Visual */}
            <Link
              to={activeCommercial.to}
              className="hl-comm-feature"
              aria-label={activeCommercial.title}
            >
              <img
                key={activeCommercial.num}
                src={activeCommercial.image}
                alt={activeCommercial.title}
                className="hl-comm-feature-img"
                loading="eager"
                decoding="async"
              />
              <div className="hl-comm-feature-scrim" aria-hidden="true" />
              <div className="hl-comm-feature-overlay">
                <span className="hl-comm-feature-badge">
                  {activeCommercial.num} · {activeCommercial.tag}
                </span>
                <h3 className="hl-comm-feature-title">
                  {activeCommercial.title}
                </h3>
                <p className="hl-comm-feature-desc">
                  {activeCommercial.desc}
                </p>
                <span className="hl-comm-feature-cta">
                  <span>Explore Space</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>

            {/* Right: Interactive Typology Selector List */}
            <div className="hl-comm-panel">
              <div className="hl-comm-list" role="tablist" aria-label="Commercial space types">
                {commercialSpaces.map((item, idx) => {
                  const isActive = idx === activeCommercialIdx;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`hl-comm-tab ${isActive ? "is-active" : ""}`}
                      onClick={() => setActiveCommercialIdx(idx)}
                      onMouseEnter={() => setActiveCommercialIdx(idx)}
                    >
                      <span className="hl-comm-tab-thumb">
                        <img src={item.image} alt="" loading="eager" />
                      </span>
                      <span className="hl-comm-tab-copy">
                        <span className="hl-comm-tab-meta">
                          {item.num} · {item.tag}
                        </span>
                        <span className="hl-comm-tab-title">{item.title}</span>
                        <span className="hl-comm-tab-sub">{item.shortDesc}</span>
                      </span>
                      <ArrowRight
                        size={16}
                        className="hl-comm-tab-arrow"
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="hl-comm-footer-card">
                <div>
                  <span className="hl-comm-footer-kicker">Turnkey Commercial Delivery</span>
                  <p className="hl-comm-footer-text">
                    Fixed-timeline fit-outs engineered for retail, cafés, and corporate teams.
                  </p>
                </div>
                <Link
                  to="/services/commercial-interior-design"
                  className="hl-comm-footer-link"
                >
                  <span>View All</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. End-to-End Interior Solutions — 2-Line Opposite Smooth Marquee */}
      <section className="hl-solutions-section" aria-labelledby="solutions-heading">
        <div className="hl-container">
          <h2 id="solutions-heading" className="hl-section-title hl-center" data-arch-anim="up">
            End-to-end interior solutions
          </h2>
        </div>

        <div className="hl-solutions-marquee" data-arch-anim="up" data-arch-delay="0.1">
          {/* Line 1: Smoothly scrolling RIGHT */}
          <div className="hl-marquee-row">
            <div className="hl-marquee-track is-right">
              {[...solutionsRow1, ...solutionsRow1].map((item, idx) => {
                const Icon = SOLUTION_ICONS[idx % 5];
                return (
                  <Link
                    key={`r1-${item.id}-${idx}`}
                    to="/services"
                    className="hl-solution-item hl-marquee-card"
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

          {/* Line 2: Smoothly scrolling LEFT */}
          <div className="hl-marquee-row">
            <div className="hl-marquee-track is-left">
              {[...solutionsRow2, ...solutionsRow2].map((item, idx) => {
                const Icon = SOLUTION_ICONS[5 + (idx % 5)];
                return (
                  <Link
                    key={`r2-${item.id}-${idx}`}
                    to="/services"
                    className="hl-solution-item hl-marquee-card"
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

      {/* 8. Architectural CTA Banner */}
      <ArchitecturalCtaBanner />
    </main>
  );
}
