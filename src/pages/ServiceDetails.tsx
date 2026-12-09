import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Compass, Layers, ShieldCheck, Sparkles } from "lucide-react";
import EditorialPageHero from "../components/EditorialPageHero";
import ArchitecturalCtaBanner from "../components/ArchitecturalCtaBanner";
import { useInquiry } from "../context/useInquiry";
import heroSlide2 from "../assets/home/hero-slide-2.jpg";
import heroSlide4 from "../assets/home/hero-slide-4.jpg";
import "../styles/HomeEditorial.css";

const SERVICE_FEATURES = [
  {
    icon: Compass,
    title: "Spatial Planning & Flow",
    text: "Tailored room layouts, ergonomic clearances, and custom storage zoning for effortless everyday living.",
  },
  {
    icon: Layers,
    title: "Custom Millwork & Joinery",
    text: "Precision factory-finished kitchens, wardrobes, TV consoles, and wall panelling built to fit your site.",
  },
  {
    icon: Sparkles,
    title: "Lighting & False Ceilings",
    text: "Layered ambient, task, and accent lighting integrated into clean gypsum and timber ceiling profiles.",
  },
  {
    icon: ShieldCheck,
    title: "Single-Point Handover",
    text: "Dedicated project supervision, quality checks at every stage, and a flat 10-year warranty.",
  },
];

const KEY_DELIVERABLES = [
  "Detailed floor plans, elevations, and electrical schematics",
  "Curated material boards with veneer, stone, and hardware samples",
  "Moisture-resistant marine/BWP plywood cores & German hardware",
  "Transparent itemised quotation with zero hidden escalations",
  "Factory-finished installation completed on a 45-day schedule",
  "Dedicated post-handover support and 10-year warranty coverage",
];

export default function ServiceDetails() {
  const { openInquiry } = useInquiry();

  useEffect(() => {
    document.title = "Service Details | Mitjen Interiors";
  }, []);

  return (
    <main className="hl-page">
      <EditorialPageHero
        eyebrow="Turnkey Interior Architecture"
        title="Precision design,"
        accentWord="delivered end to end."
        subtitle="From initial space planning and material curation to factory joinery and final styling, every detail is handled under one roof."
        image={heroSlide2}
        imageAlt="Bespoke living room interior with fluted timber wall"
        ctaLabel="Book Free Consultation"
        secondaryLabel="View Portfolio"
        secondaryTo="/projects"
      />

      <section className="hl-inner-section">
        <div className="hl-container hl-split-story">
          <div className="hl-story-media">
            <img
              src={heroSlide4}
              alt="Custom bedroom millwork and lighting by Mitjen Interiors"
              loading="lazy"
            />
          </div>

          <div>
            <span className="hl-story-kicker">Design &amp; Execution</span>
            <h2 className="hl-story-heading">
              Crafted around your lifestyle, budget, and timeline.
            </h2>
            <p className="hl-story-copy">
              Every project begins with a deep understanding of how you live or work.
              Our design team aligns layout efficiency, natural light, and timeless
              materials before fabrication begins.
            </p>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: "0 0 24px 0",
                display: "grid",
                gap: "10px",
              }}
            >
              {KEY_DELIVERABLES.map((point) => (
                <li
                  key={point}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    fontSize: "0.94rem",
                    color: "#3f3b36",
                  }}
                >
                  <CheckCircle2
                    size={18}
                    style={{ color: "#9c822a", flexShrink: 0, marginTop: 2 }}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="hl-subhero-actions">
              <button
                type="button"
                className="hl-btn-primary"
                onClick={() => openInquiry("Full Home")}
              >
                <span>Request Estimate</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <Link to="/services" className="hl-estimate-cta">
                <span>All Services</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="hl-inner-section is-tinted">
        <div className="hl-container">
          <div className="hl-section-head">
            <h2 className="hl-section-title">Core Capabilities</h2>
            <p className="hl-section-sub">
              Integrated architectural and interior craftsmanship at every touchpoint.
            </p>
          </div>

          <div
            className="hl-pillar-grid"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}
          >
            {SERVICE_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="hl-pillar-card">
                  <span className="hl-pillar-icon" aria-hidden="true">
                    <Icon size={24} strokeWidth={1.6} />
                  </span>
                  <h3 className="hl-pillar-title">{item.title}</h3>
                  <p className="hl-pillar-text">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ArchitecturalCtaBanner />
    </main>
  );
}
