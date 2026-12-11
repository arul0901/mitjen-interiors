import { useEffect, useRef, useState } from "react";
import { ArrowRight, Quote, Star } from "lucide-react";
import AboutAtelierHero from "../components/AboutAtelierHero";
import MaterialsGallery from "../components/MaterialsGallery";
import ProjectsReflectOurRange from "../components/ProjectsReflectOurRange/ProjectsReflectOurRange";
import ArchitecturalCtaBanner from "../components/ArchitecturalCtaBanner";
import { useInquiry } from "../context/useInquiry";
import heroSlide5 from "../assets/home/hero-slide-5.jpg";
import heroSlide4 from "../assets/home/hero-slide-4.jpg";
import roomLiving1280 from "../assets/home/room-living-1280.webp";
import roomWardrobe1280 from "../assets/home/room-wardrobe-1280.webp";
import spaceFoyer1280 from "../assets/home/space-foyer-1280.webp";
import commercialHospitalityImg from "../assets/home/commercial-hospitality.jpg";
import "../styles/HomeEditorial.css";

interface TestimonialCardItem {
  id: string;
  quote: string;
  name: string;
  project: string;
  category: string;
}

const ABOUT_TESTIMONIALS: TestimonialCardItem[] = [
  {
    id: "t-1",
    quote:
      "The 2D layouts and 3D visualisations helped us see every wardrobe, ceiling detail, and lighting angle before site work started. Execution was well coordinated and delivered with clean finishing.",
    name: "Prithvi R.",
    project: "Royal Nesto, Neelambur · Coimbatore",
    category: "Residential Villa",
  },
  {
    id: "t-2",
    quote:
      "Mitjen Interiors planned our showroom display zones and billing counter around actual customer movement. The custom joinery and lighting made our products stand out immediately.",
    name: "Karthik S.",
    project: "RS Puram · Coimbatore",
    category: "Commercial Showroom",
  },
  {
    id: "t-3",
    quote:
      "From reception and executive cabins to acoustically balanced conference rooms, the team handled both design and turnkey execution with clear communication at every milestone.",
    name: "Aravind M.",
    project: "Avinashi Road · Coimbatore",
    category: "Corporate Office",
  },
];

interface CheckerTile {
  id: string;
  orderClass: string;
  kind: "photo" | "card";
  tone?: "light" | "dark" | "slate";
  title?: string;
  desc?: string;
  scope?: string;
  image?: string;
  alt?: string;
}

const CHECKERBOARD_TILES: CheckerTile[] = [
  {
    id: "photo-1",
    orderClass: "is-t1",
    kind: "photo",
    image: roomLiving1280,
    alt: "Contemporary living room with fluted timber wall and natural daylight",
  },
  {
    id: "card-1",
    orderClass: "is-t2",
    kind: "card",
    tone: "light",
    title: "Spatial Planning & Flow",
    desc: "Unlock effortless movement, natural light, and balanced furniture zoning tailored to how your family lives.",
    scope: "Full Home",
  },
  {
    id: "photo-2",
    orderClass: "is-t3",
    kind: "photo",
    image: roomWardrobe1280,
    alt: "Custom walk-in wardrobe joinery with warm lighting",
  },
  {
    id: "card-2",
    orderClass: "is-t4",
    kind: "card",
    tone: "dark",
    title: "Precision Factory Joinery",
    desc: "Engineered cabinetry, fluted timber walls, and stone counters fabricated to millimetre tolerances.",
    scope: "Wardrobe",
  },
  {
    id: "card-3",
    orderClass: "is-t5",
    kind: "card",
    tone: "slate",
    title: "Tactile Stone & Veneers",
    desc: "Curated Italian PU, architectural veneers, and natural stone palettes selected for timeless warmth.",
    scope: "Full Home",
  },
  {
    id: "photo-3",
    orderClass: "is-t6",
    kind: "photo",
    image: spaceFoyer1280,
    alt: "Sculptural foyer console with travertine and fluted oak",
  },
  {
    id: "card-4",
    orderClass: "is-t7",
    kind: "card",
    tone: "light",
    title: "45-Day Move-in Guarantee",
    desc: "Explore milestone-tracked execution, transparent itemised BOQs, and a flat 10-year warranty.",
    scope: "Full Home",
  },
  {
    id: "photo-4",
    orderClass: "is-t8",
    kind: "photo",
    image: commercialHospitalityImg,
    alt: "Boutique hospitality lounge with marble counter and timber ceiling",
  },
];

interface AboutMetricCounterProps {
  value: number;
  suffix: string;
  label: string;
}

function AboutMetricCounter({ value, suffix, label }: AboutMetricCounterProps) {
  const [count, setCount] = useState(0);
  const valueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = valueRef.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setCount(value);
      return;
    }

    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        observer.disconnect();

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setCount(value);
          return;
        }

        const startTime = performance.now();
        const duration = 1400;
        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(value * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <div className="hl-metric-card">
      <span
        ref={valueRef}
        className="hl-metric-value"
        aria-label={`${value}${suffix}`}
      >
        {count}{suffix}
      </span>
      <span className="hl-metric-label">{label}</span>
    </div>
  );
}

export default function About() {
  const { openInquiry } = useInquiry();

  useEffect(() => {
    document.title = "About Us | Mitjen Interiors";
  }, []);

  return (
    <main className="hl-page">
      {/* 1. Architectural Atelier Hero */}
      <AboutAtelierHero
        lightTheme
        eyebrow="About Mitjen Studio"
        title="Calm, enduring"
        accentWord="spaces."
        subtitle="Bespoke architecture, custom millwork, and turnkey execution—crafted for residences and flagship spaces."
        image={heroSlide5}
        imageAlt="Grand contemporary villa foyer and lounge by Mitjen Interiors"
        ctaLabel="Book Consultation"
        secondaryLabel="Explore Portfolio"
        secondaryTo="/projects"
      />

      {/* 2. Studio Story & Metrics */}
      <section className="hl-inner-section">
        <div className="hl-container hl-split-story">
          <div className="hl-story-media">
            <img
              src={heroSlide4}
              alt="Custom slatted teak bedroom suite crafted by Mitjen Interiors"
              loading="eager"
              decoding="sync"
            />
          </div>

          <div>
            <span className="hl-story-kicker">Architecture &amp; Craft</span>
            <h2 className="hl-story-heading">
              Bespoke interiors engineered from concept to handover.
            </h2>
            <p className="hl-story-copy">
              We believe great interiors should never feel rushed or uncertain. Our
              architects, interior designers, and site engineers manage every phase
              under one roof—from spatial layout and material curation to factory
              joinery and final styling.
            </p>
            <p className="hl-story-copy">
              With clear milestone schedules and itemised estimates, you always know
              what is being built, what materials are arriving, and when you move in.
            </p>

            <div className="hl-metrics-strip">
              <AboutMetricCounter key="move-in" value={45} suffix=" Days" label="Move-in Guarantee" />
              <AboutMetricCounter key="warranty" value={10} suffix=" Years" label="Flat Warranty" />
              <AboutMetricCounter key="joinery" value={100} suffix="%" label="Custom Joinery" />
            </div>

            <button
              type="button"
              className="hl-btn-primary"
              onClick={() => openInquiry("Full Home")}
            >
              <span>Talk to a Designer</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. 8-Tile Checkerboard Showcase (All Devices Optimised) */}
      <section className="hl-inner-section is-tinted" aria-label="How we craft spaces">
        <div className="hl-container">
          <div className="hl-checker-shell">
            <div className="hl-checker-grid">
              {CHECKERBOARD_TILES.map((tile) =>
                tile.kind === "photo" ? (
                  <div
                    key={tile.id}
                    className={`hl-checker-tile hl-checker-photo ${tile.orderClass}`}
                  >
                    <img
                      src={tile.image}
                      alt={tile.alt}
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                ) : (
                  <article
                    key={tile.id}
                    className={`hl-checker-tile hl-checker-card is-${tile.tone} ${tile.orderClass}`}
                  >
                    <h3 className="hl-checker-title">{tile.title}</h3>
                    <div className="hl-checker-bottom">
                      <p className="hl-checker-desc">{tile.desc}</p>
                      <button
                        type="button"
                        className="hl-checker-link"
                        onClick={() => openInquiry(tile.scope || "Full Home")}
                      >
                        More Information
                      </button>
                    </div>
                  </article>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Material Craftsmanship Gallery */}
      <MaterialsGallery />

      {/* 5. Featured Projects Showcase */}
      <ProjectsReflectOurRange />

      {/* 5.5 Client Testimonials */}
      <section className="hl-inner-section hl-about-testimonials-section" aria-labelledby="about-testimonials-heading">
        <div className="hl-container">
          <div className="hl-about-testimonials-head">
            <span className="hl-about-kicker">Client Voices · Coimbatore</span>
            <h2 id="about-testimonials-heading" className="hl-about-title">
              What Our Clients Say
            </h2>
            <p className="hl-about-testimonials-sub">
              Homeowners, retail founders, and corporate teams share their experience working with Mitjen Interiors.
            </p>
          </div>

          <div className="hl-about-testimonials-grid">
            {ABOUT_TESTIMONIALS.map((item) => (
              <article key={item.id} className="hl-about-testimonial-card">
                <div className="hl-about-testimonial-top">
                  <span className="hl-about-testimonial-tag">{item.category}</span>
                  <div className="hl-about-testimonial-stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <Star key={sIdx} size={14} fill="#b59833" stroke="#b59833" aria-hidden="true" />
                    ))}
                  </div>
                </div>
                <Quote size={22} className="hl-about-testimonial-quote-icon" aria-hidden="true" />
                <p className="hl-about-testimonial-text">{item.quote}</p>
                <div className="hl-about-testimonial-author">
                  <strong>{item.name}</strong>
                  <span>{item.project}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Shared Architectural CTA Banner */}
      <ArchitecturalCtaBanner />
    </main>
  );
}
