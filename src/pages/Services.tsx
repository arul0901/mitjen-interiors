import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Compass, Layers, Sparkles } from "lucide-react";
import EditorialPageHero from "../components/EditorialPageHero";
import DisciplinesOfSpace from "../components/DisciplinesOfSpace";
import ArchitecturalCtaBanner from "../components/ArchitecturalCtaBanner";
import heroSlide2 from "../assets/home/hero-slide-2.jpg";
import heroSlide3 from "../assets/home/hero-slide-3.jpg";
import heroSlide5 from "../assets/home/hero-slide-5.jpg";
import "../styles/HomeEditorial.css";
import "../styles/ServicesOverview.css";

const CORE_SERVICES = [
  {
    tag: "Homes & Villas",
    title: "Residential Interior Design",
    desc: "Modular kitchens, walk-in wardrobes, living rooms, and bespoke bedrooms tailored to your daily rhythm.",
    image: heroSlide2,
    to: "/services/residential-interior-design",
  },
  {
    tag: "Boutiques & Hospitality",
    title: "Commercial & Retail",
    desc: "High-impact showrooms, cafés, and flagship retail stores crafted for brand presence and customer flow.",
    image: heroSlide3,
    to: "/services/commercial-interior-design",
  },
  {
    tag: "Offices & Studios",
    title: "Corporate Workspaces",
    desc: "Acoustic boardrooms, collaborative work lounges, and ergonomic executive suites built on schedule.",
    image: heroSlide5,
    to: "/services/corporate-interior-design",
  },
];

const DELIVERY_PILLARS = [
  {
    icon: Compass,
    title: "Space Planning & Layouts",
    text: "Circulation studies, furniture zoning, and electrical/plumbing coordination before work begins.",
  },
  {
    icon: Layers,
    title: "Material & Finish Curation",
    text: "Architectural veneers, natural stone, fluted glass, and Italian PU finishes selected in person.",
  },
  {
    icon: Sparkles,
    title: "Turnkey Execution",
    text: "Single-point supervision covering civil works, false ceilings, lighting, and precision millwork.",
  },
];

export default function Services() {
  useEffect(() => {
    document.title = "Services | Mitjen Interiors";
  }, []);

  return (
    <main className="hl-page services-overview-page">
      <EditorialPageHero
        eyebrow="End-to-End Services"
        title="Thoughtful interiors,"
        accentWord="built to last."
        subtitle="From private residences to flagship retail and corporate offices, we handle concept design, factory joinery, and turnkey handover."
        image={heroSlide3}
        imageAlt="Bespoke modular kitchen and architectural island by Mitjen Interiors"
        ctaLabel="Book Free Consultation"
        secondaryLabel="View Projects"
        secondaryTo="/projects"
      />

      <section className="hl-inner-section services-pathways-section">
        <div className="hl-container">
          <div className="hl-section-head">
            <h2 className="hl-section-title">Our Core Specialisations</h2>
            <p className="hl-section-sub">
              Explore dedicated design and execution services tailored to your space.
            </p>
          </div>

          <div className="hl-service-cards-grid services-pathways-grid">
            {CORE_SERVICES.map((service, index) => (
              <Link key={service.to} to={service.to} className="hl-service-card services-pathway-card">
                <div className="hl-service-card-media services-pathway-media">
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <span className="services-pathway-tag">{service.tag}</span>
                  <span className="services-pathway-index" aria-hidden="true">0{index + 1}</span>
                </div>
                <div className="hl-service-card-body">
                  <h3 className="hl-service-card-title">{service.title}</h3>
                  <p className="hl-service-card-desc">{service.desc}</p>
                  <span className="hl-service-card-link">
                    <span>Explore Service</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="hl-inner-section is-tinted services-delivery-section">
        <div className="hl-container">
          <div className="hl-section-head">
            <h2 className="hl-section-title">What Every Project Includes</h2>
            <p className="hl-section-sub">
              Clear deliverables, transparent pricing, and a 45-day move-in guarantee.
            </p>
          </div>

          <div className="hl-pillar-grid">
            {DELIVERY_PILLARS.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="hl-pillar-card">
                  <span className="services-pillar-index" aria-hidden="true">
                    0{index + 1}
                  </span>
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

      <DisciplinesOfSpace className="services-overview-disciplines" />

      <section className="hl-inner-section services-assurance-section">
        <div className="hl-container">
          <div className="hl-section-head">
            <h2 className="hl-section-title">Confidence at every stage</h2>
            <p className="hl-section-sub">
              Clear commitments, careful cost planning, and workmanship backed for the long term.
            </p>
          </div>

          <div className="hl-metrics-strip services-proof-grid">
            <article className="hl-metric-card services-proof-card">
              <span className="services-proof-kicker">Transparent costing</span>
              <span className="hl-metric-value">
                <CheckCircle2 size={22} style={{ verticalAlign: "middle", marginRight: 6 }} />
                Itemised BOQ
              </span>
              <span className="hl-metric-label">No hidden costs or mid-project surprises</span>
            </article>
            <article className="hl-metric-card services-proof-card">
              <span className="services-proof-kicker">Built for durability</span>
              <span className="hl-metric-value">10 Years</span>
              <span className="hl-metric-label">Flat warranty on modular woodwork</span>
            </article>
            <article className="hl-metric-card services-proof-card">
              <span className="services-proof-kicker">Planned handover</span>
              <span className="hl-metric-value">45 Days</span>
              <span className="hl-metric-label">Committed installation &amp; handover</span>
            </article>
          </div>
        </div>
      </section>

      <ArchitecturalCtaBanner />
    </main>
  );
}
