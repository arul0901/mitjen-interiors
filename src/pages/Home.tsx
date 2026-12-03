import { useState } from "react";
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
  PROPERTY_CITIES,
  WHY_CHOOSE_ITEMS,
} from "../data/homeEditorialData";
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
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    whatsapp: true,
    city: "",
  });
  const [submitStatus, setSubmitStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const [activeMoveStep, setActiveMoveStep] = useState(0);

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim()) {
      setSubmitStatus({
        type: "error",
        message: "Please enter your name and mobile number.",
      });
      return;
    }

    setSubmitStatus({ type: "submitting", message: "" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "4b7f8d38-2f73-4f16-a01e-2fa6d462335b",
          subject: `Mitijen Design Session Request — ${formState.city || "Coimbatore"}`,
          from_name: "Mitijen Homepage Lead",
          name: formState.name.trim(),
          phone: formState.phone.trim(),
          city: formState.city || "Not specified",
          whatsapp_updates: formState.whatsapp ? "Yes" : "No",
          message: `3D Design Session request from ${formState.name.trim()} (${formState.phone.trim()}) in ${formState.city || "Coimbatore"}.`,
        }),
      });

      if (response.status === 429) {
        const retryAfter = response.headers.get("Retry-After");
        const mins = retryAfter ? Math.max(1, Math.ceil(Number(retryAfter) / 60)) : 10;
        setSubmitStatus({
          type: "error",
          message: `Too many requests. Please wait ~${mins} min and try again.`,
        });
        return;
      }

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === false) {
        setSubmitStatus({
          type: "error",
          message: data.message || "Could not submit right now. Please try again.",
        });
        return;
      }

      setSubmitStatus({
        type: "success",
        message: "Request received! A Mitijen designer will contact you shortly.",
      });
      setFormState({ name: "", phone: "", whatsapp: true, city: "" });
    } catch {
      setSubmitStatus({
        type: "error",
        message: "Network error. Please try again or call our studio.",
      });
    }
  };

  const currentMoveStep = MOVE_IN_STEPS[activeMoveStep];

  return (
    <main className="hl-page">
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
          <div className="hl-hero-copy">
            <h1 className="hl-hero-h1">
              <span>{HERO_MEDIA.headlineTop}</span>
              <span className="hl-hero-h1-light">{HERO_MEDIA.headlineBottom}</span>
            </h1>
          </div>

          <div className="hl-lead-card" id="hero-lead-form">
            <h2 className="hl-lead-title">Meet a designer</h2>
            <form onSubmit={handleHeroSubmit} className="hl-lead-form" noValidate>
              <label className="hl-sr-only" htmlFor="hl-name">
                Enter your name
              </label>
              <input
                id="hl-name"
                type="text"
                placeholder="Enter your name"
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                className="hl-input"
                required
              />

              <div className="hl-phone-row">
                <span className="hl-phone-code" aria-label="India country code">
                  🇮🇳 +91
                </span>
                <label className="hl-sr-only" htmlFor="hl-phone">
                  Enter your mobile number
                </label>
                <input
                  id="hl-phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="Enter your mobile number"
                  value={formState.phone}
                  onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
                  className="hl-input hl-phone-input"
                  required
                />
              </div>

              <div className="hl-toggle-row">
                <span className="hl-toggle-label">Send me updates on WhatsApp</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={formState.whatsapp}
                  aria-label="Send me updates on WhatsApp"
                  className={`hl-switch ${formState.whatsapp ? "is-on" : ""}`}
                  onClick={() =>
                    setFormState((s) => ({ ...s, whatsapp: !s.whatsapp }))
                  }
                >
                  <span className="hl-switch-thumb" />
                </button>
              </div>

              <label className="hl-sr-only" htmlFor="hl-city">
                Select your property city
              </label>
              <select
                id="hl-city"
                value={formState.city}
                onChange={(e) => setFormState((s) => ({ ...s, city: e.target.value }))}
                className="hl-select"
              >
                <option value="">Select your property city</option>
                {PROPERTY_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="hl-submit-btn"
                disabled={submitStatus.type === "submitting"}
              >
                <span>
                  {submitStatus.type === "submitting"
                    ? "Booking..."
                    : "Book 3D Design Session"}
                </span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              {submitStatus.type !== "idle" && submitStatus.message && (
                <p
                  className={`hl-form-feedback ${
                    submitStatus.type === "error" ? "is-error" : "is-success"
                  }`}
                  role="status"
                >
                  {submitStatus.message}
                </p>
              )}

              <p className="hl-lead-legal">
                By submitting, you agree to our{" "}
                <Link to="/contact">privacy policy</Link> and{" "}
                <Link to="/contact">terms of use</Link>.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* 2. Why Choose Us */}
      <section className="hl-why-section" aria-labelledby="why-choose-heading">
        <div className="hl-container">
          <h2 id="why-choose-heading" className="hl-section-title hl-center">
            Why Choose Us
          </h2>
          <div className="hl-why-grid">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div key={item.id} className="hl-why-card">
                  <div className="hl-why-icon">
                    <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3 className="hl-why-title">{item.title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Image-Led Interior Grids */}
      {CATEGORY_GRIDS.map((section) => (
        <section
          key={section.id}
          className="hl-carousel-section"
          aria-labelledby={`grid-${section.id}`}
        >
          <div className="hl-container">
            <div className="hl-row-head">
              <h2 id={`grid-${section.id}`} className="hl-row-title">
                {section.title}
              </h2>
              <Link to={section.seeAllHref} className="hl-see-all">
                See All
              </Link>
            </div>

            <div className="hl-photo-grid">
              {section.items.map((item) => (
                <Link key={item.id} to={item.href} className="hl-card">
                  <div className="hl-card-media">
                    <img
                      src={item.src}
                      srcSet={item.srcSet}
                      sizes="(max-width: 767px) 46vw, 23vw"
                      width={768}
                      height={576}
                      alt={item.alt}
                      className="hl-card-img"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="hl-card-body">
                    <h3 className="hl-card-title">{item.title}</h3>
                    <p className="hl-card-sub">{item.tag}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* 4. Get an Estimate */}
      <section className="hl-estimate-section" aria-labelledby="estimate-heading">
        <div className="hl-container">
          <h2 id="estimate-heading" className="hl-section-title hl-center">
            Get an estimate for your Home.
          </h2>
          <div className="hl-estimate-grid">
            {ESTIMATE_CARDS.map((card) => (
              <div key={card.id} className="hl-estimate-card">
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
                <Link to={card.href} className="hl-btn-primary">
                  <span>{card.cta}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. From Design to Move-In (6-Step Interactive Stepper) */}
      <section className="hl-movein-section" aria-labelledby="movein-heading">
        <div className="hl-container">
          <h2 id="movein-heading" className="hl-section-title hl-center">
            From Design to Move-In
          </h2>

          <div className="hl-stepper" role="tablist" aria-label="Project milestones">
            {MOVE_IN_STEPS.map((item, idx) => {
              const isActive = idx === activeMoveStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`hl-step-dot ${isActive ? "is-active" : ""}`}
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
              <div className="hl-movein-text">
                <span className="hl-movein-kicker">
                  Step {currentMoveStep.step} of {MOVE_IN_STEPS.length}
                </span>
                <h3 className="hl-movein-title">{currentMoveStep.title}</h3>
                <p className="hl-movein-desc">{currentMoveStep.description}</p>
              </div>
              <div className="hl-movein-media">
                <img
                  key={currentMoveStep.step}
                  src={currentMoveStep.src}
                  srcSet={currentMoveStep.srcSet}
                  sizes="(max-width: 767px) 90vw, 420px"
                  width={768}
                  height={576}
                  alt={currentMoveStep.alt}
                  className="hl-movein-img"
                  loading="lazy"
                  decoding="async"
                />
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
        <div className="hl-luxe-card">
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
          <h2 id="solutions-heading" className="hl-section-title hl-center">
            End-to-end interior solutions
          </h2>
          <div className="hl-solutions-grid">
            {END_TO_END_SOLUTIONS.map((item, idx) => {
              const Icon = SOLUTION_ICONS[idx % SOLUTION_ICONS.length];
              return (
                <Link key={item.id} to="/services" className="hl-solution-item">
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
      <section className="hl-closing-section" aria-label="Meet a designer">
        <div className="hl-container hl-closing-inner">
          <div>
            <h2 className="hl-closing-title">
              Confused Between Styles, Layouts, and Costs?
            </h2>
            <p className="hl-closing-sub">
              Book a free 3D design session and itemised estimate.
            </p>
          </div>
          <Link to="/contact" className="hl-btn-primary">
            <span>Meet a Designer</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
