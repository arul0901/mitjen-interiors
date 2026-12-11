import { useEffect } from "react";
import { ArrowRight, ExternalLink, Quote, Star } from "lucide-react";
import AboutAtelierHero from "../components/AboutAtelierHero";
import MaterialsGallery from "../components/MaterialsGallery";
import ProjectsReflectOurRange from "../components/ProjectsReflectOurRange/ProjectsReflectOurRange";
import ArchitecturalCtaBanner from "../components/ArchitecturalCtaBanner";
import { useInquiry } from "../context/useInquiry";
import heroSlide5 from "../assets/home/hero-slide-5.jpg";
import heroSlide4 from "../assets/home/hero-slide-4.jpg";
import "../styles/HomeEditorial.css";

interface ExpertiseItem {
  num: string;
  title: string;
  desc: string;
}

const ABOUT_EXPERTISE: ExpertiseItem[] = [
  {
    num: "01",
    title: "Advanced German Machinery",
    desc: "Modern German machinery supports precise production and consistent detailing across interior components.",
  },
  {
    num: "02",
    title: "CNC Precision Detailing",
    desc: "CNC technology enables accurate cutting and intricate detailing for custom interior elements.",
  },
  {
    num: "03",
    title: "Custom Furniture & Joinery",
    desc: "Purpose-made furniture and joinery bring practical functionality and a cohesive look to interior spaces.",
  },
  {
    num: "04",
    title: "2D & 3D Design Visualisation",
    desc: "Detailed design visualisations help communicate layouts, finishes and design concepts before execution.",
  },
];

const CORE_VALUES = [
  {
    label: "Integrity",
    desc: "Building professional relationships through honesty and transparency.",
  },
  {
    label: "Quality",
    desc: "Maintaining high standards in materials, workmanship and finishing.",
  },
  {
    label: "Innovation",
    desc: "Embracing new ideas, technologies and improved methods.",
  },
  {
    label: "Client Commitment",
    desc: "Respecting individual requirements and project expectations.",
  },
];

interface DetailPillarItem {
  tag: string;
  title: string;
  desc: string;
}

const DETAILS_DEFINE_RESULT: DetailPillarItem[] = [
  {
    tag: "01 · PLANNING",
    title: "A Clear Sense of Order",
    desc: "Well-considered layouts bring structure to each interior, ensuring that spaces are organised around their intended use.",
  },
  {
    tag: "02 · CUSTOM WORK",
    title: "Made Around the Project",
    desc: "Custom furniture, storage and built-in elements are developed to suit the space, its dimensions and individual requirements.",
  },
  {
    tag: "03 · FINISHES",
    title: "The Character Is in the Details",
    desc: "Textures, surfaces and material combinations bring depth, consistency and character to the overall interior.",
  },
  {
    tag: "04 · PRECISION",
    title: "Accuracy in Every Detail",
    desc: "Careful measurements, accurate cutting and precise joinery contribute to clean lines and refined finishes.",
  },
];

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

export default function About() {
  const { openInquiry } = useInquiry();

  useEffect(() => {
    document.title = "About Us | Mitjen Interiors";
  }, []);

  return (
    <main className="hl-page">
      {/* 1. ABOUT MITJEN INTERIORS Hero */}
      <AboutAtelierHero
        eyebrow="ABOUT MITJEN INTERIORS"
        title="Designed with Purpose."
        accentWord="Built with Precision."
        subtitle="Mitjen Interiors combines thoughtful design, technical expertise and skilled craftsmanship to create spaces with purpose, character and lasting appeal."
        image={heroSlide5}
        imageAlt="Grand contemporary villa foyer and lounge by Mitjen Interiors"
        ctaLabel="GET IN TOUCH"
        secondaryLabel="OUR STORY"
        secondaryTo="#our-story"
        pillars={[
          { value: "15+ Years", label: "Industry Experience" },
          { value: "2,000+", label: "Projects Completed" },
          { value: "Turnkey Execution", label: "End-to-End Project Management" },
        ]}
      />

      {/* 2. OUR STORY & Highlight Cards */}
      <section id="our-story" className="hl-inner-section">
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
            <span className="hl-story-kicker">OUR STORY</span>
            <h2 className="hl-story-heading">
              Experience That Shapes Every Detail.
            </h2>
            <p className="hl-story-copy">
              Mitjen Interiors brings over 15 years of industry experience to
              interior design and execution. Led by V. Saravana Kumar, the
              company combines creative thinking, technical expertise and
              skilled craftsmanship to create interiors with purpose and
              character.
            </p>

            <div className="hl-metrics-strip">
              <div className="hl-metric-card">
                <span className="hl-metric-value">15+ Years</span>
                <span className="hl-metric-label">Industry Experience</span>
              </div>
              <div className="hl-metric-card">
                <span className="hl-metric-value">2,000+</span>
                <span className="hl-metric-label">Projects Completed</span>
              </div>
              <div className="hl-metric-card">
                <span className="hl-metric-value">Turnkey Execution</span>
                <span className="hl-metric-label">End-to-End Project Management</span>
              </div>
            </div>

            <button
              type="button"
              className="hl-btn-primary"
              onClick={() => openInquiry("Full Home")}
            >
              <span>DISCUSS NOW</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. OUR EXPERTISE — 4 Content Cards */}
      <section className="hl-inner-section is-tinted" aria-labelledby="about-expertise-heading">
        <div className="hl-container">
          <div className="hl-about-section-head">
            <span className="hl-about-kicker">OUR EXPERTISE</span>
            <h2 id="about-expertise-heading" className="hl-about-title">
              Expertise That Goes Beyond Design.
            </h2>
            <p className="hl-about-section-sub">
              At Mitjen Interiors, advanced technology and custom-built solutions
              come together to turn complex interior requirements into precisely
              crafted results.
            </p>
          </div>

          <div className="hl-about-expertise-grid">
            {ABOUT_EXPERTISE.map((item) => (
              <article key={item.num} className="hl-about-expertise-card">
                <span className="hl-about-expertise-num">{item.num}.</span>
                <h3 className="hl-about-expertise-title">{item.title}</h3>
                <p className="hl-about-expertise-desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHAT DRIVES MITJEN INTERIORS — 3-Slot Vision, Mission & Core Values */}
      <section className="hl-inner-section" aria-labelledby="about-vmv-heading">
        <div className="hl-container">
          <div className="hl-about-section-head is-centered">
            <span className="hl-about-kicker">WHAT DRIVES MITJEN INTERIORS</span>
            <h2 id="about-vmv-heading" className="hl-about-title">
              Our Vision, Mission &amp; Core Values
            </h2>
          </div>

          <div className="hl-about-vmv-grid">
            <article className="hl-about-vmv-card">
              <span className="hl-about-vmv-kicker">01 · Purpose</span>
              <h3 className="hl-about-vmv-title">Our Vision</h3>
              <p className="hl-about-vmv-text">
                To become a recognised name in the interior design industry
                through distinctive spaces, progressive ideas and consistently
                high standards of execution.
              </p>
            </article>

            <article className="hl-about-vmv-card is-dark">
              <span className="hl-about-vmv-kicker">02 · Direction</span>
              <h3 className="hl-about-vmv-title">Our Mission</h3>
              <p className="hl-about-vmv-text">
                To transform client requirements into well-planned interiors by
                combining creative design, technical capabilities and efficient
                project execution.
              </p>
            </article>

            <article className="hl-about-vmv-card">
              <span className="hl-about-vmv-kicker">03 · Principles</span>
              <h3 className="hl-about-vmv-title">Our Core Values</h3>
              <ul className="hl-about-vmv-list">
                {CORE_VALUES.map((val) => (
                  <li key={val.label}>
                    <strong>{val.label}:</strong> {val.desc}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Mid-Page Consultation Band */}
      <section className="hl-inner-section is-tinted" aria-label="Discuss your interior ideas">
        <div className="hl-container">
          <div className="hl-about-mid-cta">
            <div>
              <h2 className="hl-about-mid-cta-title">Have ideas in Mind?</h2>
              <p className="hl-about-mid-cta-copy">
                Let&apos;s discuss your ideas, understand your requirements and
                find the right way to bring your ideas to life.
              </p>
            </div>
            <button
              type="button"
              className="hl-btn-primary"
              onClick={() => openInquiry("Full Home")}
            >
              <span>GET IN TOUCH</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. THE DETAILS DEFINE THE RESULT. */}
      <section className="hl-inner-section" aria-labelledby="about-details-heading">
        <div className="hl-container">
          <div className="hl-about-section-head">
            <span className="hl-about-kicker">Craftsmanship Standards</span>
            <h2 id="about-details-heading" className="hl-about-title">
              THE DETAILS DEFINE THE RESULT.
            </h2>
            <p className="hl-about-section-sub">
              Every finished interior reflects a series of carefully considered
              elements. From custom-built features to surface finishes, each
              detail contributes to the overall look, function and character of
              the space.
            </p>
          </div>

          <div className="hl-about-details-grid">
            {DETAILS_DEFINE_RESULT.map((item) => (
              <article key={item.tag} className="hl-about-detail-card">
                <span className="hl-about-detail-tag">{item.tag}</span>
                <h3 className="hl-about-detail-title">{item.title}</h3>
                <p className="hl-about-detail-desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Material Craftsmanship Gallery */}
      <MaterialsGallery />

      {/* 8. Featured Projects Showcase */}
      <ProjectsReflectOurRange />

      {/* 9. Client Testimonials */}
      <section className="hl-inner-section hl-about-testimonials-section" aria-labelledby="about-testimonials-heading">
        <div className="hl-container">
          <div className="hl-about-testimonials-head">
            <span className="hl-about-kicker">Client Voices · Coimbatore</span>
            <h2 id="about-testimonials-heading" className="hl-about-title">
              What Our Clients Say
            </h2>
            <p className="hl-about-testimonials-sub">
              Homeowners, retail founders, and corporate teams share their
              experience working with Mitjen Interiors.
            </p>
            <a
              href="https://share.google/SUvplv2D2t80IsGfI"
              target="_blank"
              rel="noopener noreferrer"
              className="hl-about-google-link"
            >
              <span>View Google Profile &amp; Reviews</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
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

      {/* 10. Shared Architectural CTA Banner */}
      <ArchitecturalCtaBanner title="Let's Bring Your Dream Space to Life with Mitjen" />
    </main>
  );
}
