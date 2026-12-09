import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import EditorialPageHero from "../components/EditorialPageHero";
import ArchitecturalCtaBanner from "../components/ArchitecturalCtaBanner";
import { useInquiry } from "../context/useInquiry";
import heroSlide4 from "../assets/home/hero-slide-4.jpg";
import "../styles/HomeEditorial.css";

const FAQ_ITEMS = [
  {
    question: "What interior design services does Mitjen Interiors offer?",
    answer:
      "We provide end-to-end turnkey interior design and execution for residences, retail showrooms, and corporate workspaces—covering spatial planning, modular kitchens, custom wardrobes, wall panelling, lighting, false ceilings, and final installation.",
  },
  {
    question: "How does your 45-day move-in guarantee work?",
    answer:
      "Once your design sign-off, material selections, and itemised quotation are approved, our factory fabrication and on-site execution run on a tracked milestone schedule so modular installations are completed within 45 days.",
  },
  {
    question: "What is covered under the flat 10-year warranty?",
    answer:
      "Our 10-year warranty covers structural integrity, moisture-resistant BWP/marine plywood cores, factory edge-banding, and certified soft-close hardware against manufacturing defects.",
  },
  {
    question: "How do you price projects and prevent hidden costs?",
    answer:
      "You receive a transparent, itemised bill of quantities (BOQ) specifying exact materials, finishes, hardware brands, and dimensions before fabrication starts—ensuring zero surprise add-ons mid-project.",
  },
  {
    question: "Can I customise finishes, hardware, and layouts?",
    answer:
      "Yes. Every kitchen, wardrobe, media wall, and study unit is custom-engineered to your site dimensions and finish preferences—from Italian PU and architectural veneers to fluted glass and natural stone.",
  },
  {
    question: "How do I book a consultation with your design team?",
    answer:
      "Click Book Free Consultation anywhere on our site or visit our Contact page to share your floor plan, property scope, and preferred timeline. A senior designer will schedule a session with you.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { openInquiry } = useInquiry();

  useEffect(() => {
    document.title = "Frequently Asked Questions | Mitjen Interiors";
  }, []);

  return (
    <main className="hl-page">
      <EditorialPageHero
        eyebrow="Frequently Asked Questions"
        title="Clear answers for"
        accentWord="every design stage."
        subtitle="Everything you need to know about our design process, materials, timelines, pricing transparency, and 10-year warranty."
        image={heroSlide4}
        imageAlt="Bespoke bedroom millwork by Mitjen Interiors"
        ctaLabel="Book Free Consultation"
        secondaryLabel="Contact Studio"
        secondaryTo="/contact"
      />

      <section className="hl-inner-section is-tinted">
        <div className="hl-container hl-faq-layout">
          <div>
            <div className="hl-section-head" style={{ textAlign: "left", marginBottom: 24 }}>
              <span className="hl-story-kicker">Your Questions Answered</span>
              <h2 className="hl-story-heading" style={{ marginBottom: 0 }}>
                Process, timelines &amp; quality assurance.
              </h2>
            </div>

            <div className="hl-faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.question}
                    className={`hl-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="hl-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        size={20}
                        className="hl-faq-icon"
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && <div className="hl-faq-panel">{item.answer}</div>}
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="hl-faq-aside-card">
            <span className="hl-story-kicker">Personalised Guidance</span>
            <h3 className="hl-pillar-title" style={{ fontSize: "1.6rem", marginBottom: 10 }}>
              Still have a specific question?
            </h3>
            <p className="hl-pillar-text" style={{ marginBottom: 20 }}>
              Share your floor plan or project scope with a senior interior designer and
              get a clear timeline and itemised estimate.
            </p>
            <button
              type="button"
              className="hl-btn-primary"
              style={{ width: "100%", justifyContent: "center" }}
              onClick={() => openInquiry("Full Home")}
            >
              <span>Book Free Consultation</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </aside>
        </div>
      </section>

      <ArchitecturalCtaBanner />
    </main>
  );
}
