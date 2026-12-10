import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ServicePageData } from '../data/servicesData';
import { SEO } from './common/SEO';
import { Breadcrumbs } from './common/Breadcrumbs';
import { ArchitecturalIcon } from './common/ArchitecturalIcon';
import { Mobile3DCardCarousel } from './Mobile3DCardCarousel';
import { useInquiry } from '../context/useInquiry';
import '../styles/ServicePage.css';

interface CustomSpacesSection {
  title: string;
  paragraphs: string[];
  cards: Array<{
    title: string;
    paragraphs: string[];
    listHeading?: string;
    listItems?: string[];
    closingParagraph?: string;
  }>;
  note?: string;
}

interface CustomSupportSection {
  title: string;
  intro: string;
  subHeading?: string;
  cards: Array<{
    title: string;
    description: string;
  }>;
  note?: string;
}

interface CustomComparisonSection {
  title: string;
  intro: string;
  introParagraphs?: string[];
  tableHeading?: string;
  headers?: string[];
  rows?: string[][];
  cards?: Array<{ title: string; description: string }>;
  swippable?: boolean;
  stacked?: boolean;
  processSteps?: Array<{ step: string; title: string; description: string }>;
  featuredProject?: {
    title: string;
    propertyType: string;
    rooms: string;
    description: string;
    image: string;
    link: string;
    ctaText: string;
  };
  outro: string[];
  checklistHeading?: string;
  checklistItems?: Array<string | { label: string; text: string }>;
  note?: string;
}

interface CustomProcessSection {
  title: string;
  paragraphs: string[];
  listHeading?: string;
  items: Array<string | { label: string; text: string }>;
  note: string;
}

interface CustomBottomCta {
  title: string;
  paragraphs: string[];
  addressHeading: string;
  address: string;
  primaryCtaText: string;
  secondaryCtaText: string;
}

interface ServicePageTemplateProps {
  data: ServicePageData;
  hideLeadImage?: boolean;
  customSpacesSection?: CustomSpacesSection;
  customSupportSection?: CustomSupportSection;
  customComparisonSection?: CustomComparisonSection;
  customProcessSection?: CustomProcessSection;
  customExtraSections?: CustomComparisonSection[];
  customBottomCta?: CustomBottomCta;
}

export const ServicePageTemplate: React.FC<ServicePageTemplateProps> = ({
  data,
  hideLeadImage,
  customSpacesSection,
  customSupportSection,
  customComparisonSection,
  customProcessSection,
  customExtraSections,
  customBottomCta,
}) => {
  const { openInquiry } = useInquiry();
  const location = useLocation();
  const sidebarRef = useRef<HTMLElement | null>(null);
  const stickyInnerRef = useRef<HTMLDivElement | null>(null);
  const mistakesTrackRef = useRef<HTMLDivElement | null>(null);
  const mistakesSplitRef = useRef<HTMLDivElement | null>(null);
  const stackedGridRef = useRef<HTMLDivElement | null>(null);

  // Guarantee sticky left sidebar lock on desktop even with Lenis / overflow wrappers
  useEffect(() => {
    const updateSticky = () => {
      const aside = sidebarRef.current;
      const inner = stickyInnerRef.current;
      if (!aside || !inner) return;

      if (window.innerWidth < 1025) {
        inner.style.position = '';
        inner.style.top = '';
        inner.style.bottom = '';
        inner.style.left = '';
        inner.style.width = '';
        return;
      }

      const asideRect = aside.getBoundingClientRect();
      const innerHeight = inner.offsetHeight;
      const topOffset = 84;

      if (asideRect.top >= topOffset) {
        inner.style.position = 'static';
        inner.style.top = '';
        inner.style.bottom = '';
        inner.style.left = '';
        inner.style.width = '';
      } else if (asideRect.bottom <= topOffset + innerHeight) {
        inner.style.position = 'absolute';
        inner.style.top = 'auto';
        inner.style.bottom = '0px';
        inner.style.left = '0px';
        inner.style.width = `${asideRect.width}px`;
      } else {
        inner.style.position = 'fixed';
        inner.style.top = `${topOffset}px`;
        inner.style.bottom = 'auto';
        inner.style.left = `${asideRect.left}px`;
        inner.style.width = `${asideRect.width}px`;
      }

      // Advance through all 8 mistakes smoothly as the section scrolls through the viewport (no extra height)
      const trackEl = mistakesTrackRef.current;
      if (trackEl && window.innerWidth >= 821) {
        const rect = trackEl.getBoundingClientRect();
        const vh = window.innerHeight;
        const startY = vh * 0.75;
        const endY = vh * 0.15;
        if (rect.top <= startY && rect.bottom >= endY) {
          const totalSteps = Number(trackEl.dataset.steps || '8');
          const progress = Math.min(0.999, Math.max(0, (startY - rect.top) / (startY - endY + rect.height * 0.35)));
          const nextIdx = Math.min(totalSteps - 1, Math.max(0, Math.floor(progress * totalSteps)));
          setActiveMistakeIdx((prev) => (prev === nextIdx ? prev : nextIdx));
        }
      }
    };

    updateSticky();
    window.addEventListener('scroll', updateSticky, { passive: true });
    window.addEventListener('resize', updateSticky, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateSticky);
      window.removeEventListener('resize', updateSticky);
    };
  }, [data.slug]);

  // Mobile-only (<= 640px) scroll-linked stacking motion for .clinic-spaces-grid--stacked
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const clearInline = () => {
      const grid = stackedGridRef.current;
      if (!grid) return;
      grid.querySelectorAll<HTMLElement>('.clinic-space-card').forEach((card) => {
        card.style.transform = '';
        card.style.opacity = '';
      });
    };

    const updateMobileStack = () => {
      const grid = stackedGridRef.current;
      if (!grid || !mq.matches || reducedMq.matches) {
        clearInline();
        return;
      }

      const cards = Array.from(grid.querySelectorAll<HTMLElement>('.clinic-space-card'));
      cards.forEach((card, idx) => {
        const nextCard = cards[idx + 1];
        if (!nextCard) {
          card.style.transform = 'scale(1) rotate(0deg)';
          card.style.opacity = '1';
          return;
        }
        const cardTop = 82 + idx * 10;
        const nextRect = nextCard.getBoundingClientRect();
        const overlapRange = 180;
        const raw = (cardTop + card.offsetHeight - nextRect.top) / overlapRange;
        const progress = Math.min(1, Math.max(0, raw));
        const scale = 1 - progress * 0.045;
        const tilt = (idx % 2 === 0 ? -1 : 1) * (1 - progress) * 1.2;
        const opacity = 1 - progress * 0.12;
        card.style.transform = `scale(${scale.toFixed(4)}) rotate(${tilt.toFixed(2)}deg)`;
        card.style.opacity = `${opacity.toFixed(3)}`;
      });
    };

    const setup = () => {
      if (mq.matches && !reducedMq.matches) {
        updateMobileStack();
        window.addEventListener('scroll', updateMobileStack, { passive: true });
        document.addEventListener('scroll', updateMobileStack, { passive: true, capture: true });
        window.addEventListener('touchmove', updateMobileStack, { passive: true });
      } else {
        window.removeEventListener('scroll', updateMobileStack);
        document.removeEventListener('scroll', updateMobileStack, true);
        window.removeEventListener('touchmove', updateMobileStack);
        clearInline();
      }
    };

    setup();
    mq.addEventListener('change', setup);
    reducedMq.addEventListener('change', setup);

    return () => {
      window.removeEventListener('scroll', updateMobileStack);
      document.removeEventListener('scroll', updateMobileStack, true);
      window.removeEventListener('touchmove', updateMobileStack);
      mq.removeEventListener('change', setup);
      reducedMq.removeEventListener('change', setup);
      clearInline();
    };
  }, [data.slug]);

  // Accordion state for FAQs (first item open by default)
  const [openFaqIndexes, setOpenFaqIndexes] = useState<number[]>([0]);
  const [activeMistakeIdx, setActiveMistakeIdx] = useState(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const serviceNavItems = useMemo(() => [
    { name: 'Residential Interior Design', path: '/services/residential-interior-design' },
    { name: 'Commercial Interior Design', path: '/services/commercial-interior-design' },
    { name: 'Corporate Interior Design', path: '/services/corporate-interior-design' },
  ], []);

  useEffect(() => {
    if (location.hash) {
      const hash = location.hash.replace('#', '');
      const el = document.getElementById(hash) || document.getElementById(`res-${hash}`) || document.getElementById(`corp-${hash}`) || document.getElementById(`com-${hash}`);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }, [location.hash, location.pathname]);

  const guidanceTopics = [
    { icon: 'spatial-flow', title: 'Living & dining spatial flow & entertainment walls' },
    { icon: 'kitchen', title: 'Ergonomic modular kitchen planning & pantries' },
    { icon: 'bedroom', title: 'Restful master bedroom suites & acoustic serenity' },
    { icon: 'wardrobe', title: 'Custom floor-to-ceiling walk-in wardrobes' },
    { icon: 'lighting', title: 'Architectural cove lighting & false ceiling design' },
    { icon: 'materials', title: 'Tactile veneers, natural stone & finish palettes' },
    { icon: 'scale', title: 'Space-saving solutions for compact apartments' },
    { icon: 'execution', title: 'Turnkey civil execution & single-point handover' },
  ];

  const challengeTriggers = [
    { icon: 'storage', title: 'Difficulty planning wardrobe storage or feeling cluttered' },
    { icon: 'sunlight', title: 'Dark rooms, poor airflow or awkward pillar placements' },
    { icon: 'budget', title: 'Uncertainty about carpentry budgets & cost escalations' },
    { icon: 'durability', title: 'Concerns about plywood swelling, moisture or termites' },
    { icon: 'electrical', title: 'Confusion around electrical switches & plumbing positions' },
    { icon: 'cohesion', title: 'Worry that different rooms won’t match or feel cohesive' },
  ];


  // Turnkey Guarantees
  const studioGuarantees = [
    {
      icon: '01',
      title: 'Fixed-Price Contract Guarantee',
      desc: 'Itemized Bill of Quantities (BOQ) with guaranteed zero mid-project price escalation or hidden material markups.'
    },
    {
      icon: '02',
      title: 'Guaranteed On-Time Handover',
      desc: 'Committed handover date backed by milestone-driven project management and weekly photographic site reporting.'
    },
    {
      icon: '03',
      title: '10-Year Joinery & Hardware Warranty',
      desc: 'Comprehensive structural warranty on all factory-fabricated modular cabinetry, soft-close hinges, and runners.'
    },
    {
      icon: '04',
      title: 'Direct Architect Site Supervision',
      desc: 'Single point of contact: our senior interior architects personally inspect civil, electrical, and finishing work.'
    }
  ];

  // SEO Schemas
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: typeof window !== 'undefined' ? window.location.origin : 'https://mitijeninteriors.com'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: `${typeof window !== 'undefined' ? window.location.origin : 'https://mitijeninteriors.com'}/#services`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${data.category} Interior Design`,
        item: `${typeof window !== 'undefined' ? window.location.origin : 'https://mitijeninteriors.com'}${data.seo.canonical}`
      }
    ]
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: data.seo.h1,
    description: data.seo.description,
    provider: {
      '@type': 'Organization',
      name: 'Mitjen Interiors',
      url: typeof window !== 'undefined' ? window.location.origin : 'https://mitijeninteriors.com'
    },
    serviceType: `${data.category} Interior Architecture & Design`,
    url: `${typeof window !== 'undefined' ? window.location.origin : 'https://mitijeninteriors.com'}${data.seo.canonical}`
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqsSection.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  return (
    <article className="arch-service-page" itemScope itemType="https://schema.org/ItemPage">
      <SEO
        title={data.seo.title}
        description={data.seo.description}
        canonical={data.seo.canonical}
        ogImage={data.seo.ogImage}
        schema={[breadcrumbSchema, serviceSchema, faqSchema]}
      />

      {/* ====================================================================
          1. ARCHITECTURAL EDITORIAL HERO (Clean Minimal Canopy)
          ==================================================================== */}
      <section className="arch-serv-hero arch-serv-hero-minimal" aria-label={`${data.category} Interior Architecture Header`}>
        <div className="arch-serv-hero-bg">
          <img
            src={data.hero.bgImage}
            alt={`${data.category} Interior Design — Mitjen Interiors`}
            loading="eager"
            fetchPriority="high"
          />
          <div className="arch-serv-hero-scrim" />
        </div>

        <div className="arch-serv-hero-inner">
          <div className="arch-serv-hero-top">
            <span className="arch-serv-pill">
              <span className="arch-serv-pill-dot" />
              <span>MITJEN INTERIORS · {data.category.toUpperCase()} PRACTICE</span>
            </span>

            <Breadcrumbs
              items={[
                { label: 'Home', path: '/' },
                { label: 'Services', path: '/#services' },
                { label: `${data.category} Interior Architecture` }
              ]}
            />
          </div>

          <p className="arch-serv-hero-title arch-serv-hero-title-clean">
            {data.category} Interior Design
          </p>
        </div>
      </section>

      {/* ====================================================================
          2. TWO-COLUMN DITTO SPREAD: Left Nav Sidebar + Right Main Content
          ==================================================================== */}
      <div className="arch-page-container clinic-layout-container">
        <div className="arch-page-grid clinic-grid">

          {/* ==================================================================
              LEFT COLUMN: Services Navigation Stack + Sticky Consultation Box
              ================================================================== */}
          <aside ref={sidebarRef} className="clinic-sidebar" aria-label="Services Navigation and Advisory">
            <div ref={stickyInnerRef} className="clinic-sticky-sidebar">
              {/* Vertical Services Navigation Stack */}
              <nav className="clinic-services-nav" aria-label="Our Interior Practices">
                {serviceNavItems.map((item) => {
                  const isHashItem = item.path.includes('#');
                  const itemHash = isHashItem ? item.path.split('#')[1] : '';
                  const isActive = isHashItem
                    ? location.hash === `#${itemHash}`
                    : location.pathname === item.path && !location.hash;
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`clinic-nav-card ${isActive ? 'is-active' : ''}`}
                    >
                      <span className="clinic-nav-text">{item.name}</span>
                      <span className="clinic-nav-arrow" aria-hidden="true">›</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Consultation Card */}
              <div className="clinic-inquiry-box">
                <div className="clinic-inquiry-badge">
                  <span className="clinic-inquiry-dot" />
                  <span>DIRECT STUDIO ADVISORY</span>
                </div>

                <h3 className="clinic-inquiry-title" style={{ color: '#ffffff' }}>
                  Commission Your Interior Transformation
                </h3>

                <p className="clinic-inquiry-text">
                  Meet directly with our senior interior architects. We analyze your floor plan, evaluate daylighting paths, and provide transparent budgetary projections.
                </p>

                <div className="clinic-inquiry-phone-wrap">
                  <span className="clinic-phone-label">STUDIO DIRECT LINE</span>
                  <a href="tel:+919444328555" className="clinic-phone-link">
                    +91 94443 28555
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => openInquiry(`${data.category} — Private Consultation`)}
                  className="clinic-inquiry-submit-btn"
                >
                  Book Private Consultation
                </button>

                <div className="clinic-inquiry-meta">
                  <span>In-person studio visit in Coimbatore</span>
                  <span>·</span>
                  <span>Virtual 3D consultation available</span>
                </div>
              </div>

              {/* Studio Guarantees */}

            </div>
          </aside>

          {/* ==================================================================
              RIGHT COLUMN: Exact Children's Clinic Content Rhythm
              ================================================================== */}
          <main className="clinic-main-content">
            {/* Mobile Quick Practice Switcher (Visible on mobile/tablet) */}
            <div className="clinic-mobile-practice-bar" aria-label="Practice Navigation">
              <span className="clinic-mobile-practice-label">Select Practice</span>
              <div className="clinic-mobile-practice-chips">
                {serviceNavItems.slice(0, 3).map((item) => {
                  const isActive =
                    location.pathname === item.path ||
                    (item.path.startsWith('/services/residential') && location.pathname.includes('residential') && !location.hash);
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`clinic-mobile-chip ${isActive ? 'is-active' : ''}`}
                    >
                      {item.name.replace(' Interior Design', '')}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Top Large Feature Image */}
            {!hideLeadImage && (
              <div className="clinic-lead-media">
                <img
                  src={data.hero.bgImage}
                  alt={`${data.category} Interior Design — Mitjen Interiors`}
                  loading="eager"
                />
              </div>
            )}

            {/* Section 1: Overview & Intro */}
            <section className="clinic-content-section">
              <h1 className="clinic-section-title">
                {(() => {
                  const h1Text = data.seo.h1 || data.hero.headline;
                  if (h1Text.endsWith(' Coimbatore')) {
                    return (
                      <>
                        {h1Text.slice(0, -' Coimbatore'.length)}
                        <br />
                        Coimbatore
                      </>
                    );
                  }
                  return h1Text;
                })()}
              </h1>

              {data.overview.title && data.overview.title !== (data.seo.h1 || data.hero.headline) && (
                <h2 className="clinic-overview-h2">
                  {data.overview.title.includes('Your Business ') ? (
                    <>
                      {data.overview.title.slice(
                        0,
                        data.overview.title.indexOf('Your Business ') + 'Your Business'.length,
                      )}
                      <br />
                      {data.overview.title.slice(
                        data.overview.title.indexOf('Your Business ') + 'Your Business '.length,
                      )}
                    </>
                  ) : (
                    data.overview.title
                  )}
                </h2>
              )}

              <p className="clinic-lead-text">
                {data.overview.leadParagraph}
              </p>

              <div className="clinic-body-text">
                {data.overview.bodyParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Callout Box with Left Accent Border */}
              <div className="clinic-callout-box">
                <h3 className="clinic-callout-title">
                  Planning your {data.category.toLowerCase()} interiors or taking handover of a new property?
                </h3>
                <p className="clinic-callout-desc">
                  Get personalized design guidance based on your floor plan, spatial flow, and project requirements.
                </p>
                <div className="clinic-callout-actions">
                  <button type="button" onClick={() => openInquiry(`${data.category} — Plan Consultation`)} className="clinic-btn-primary">
                    {data.hero.primaryCtaText}
                  </button>
                  <a href="tel:+919444328555" className="clinic-btn-outline">
                    {data.hero.secondaryCtaText}
                  </a>
                </div>
              </div>
            </section>

            {/* Section 2: What Can It Help With? */}
            {customSpacesSection ? (
              <section className="clinic-content-section">
                <h2 className="clinic-section-title">
                  <span className="clinic-dash">—</span> {customSpacesSection.title}
                </h2>
                {customSpacesSection.paragraphs.map((p, idx) => (
                  <p key={idx} className="clinic-body-intro" style={{ marginBottom: idx === 0 ? 12 : 0 }}>
                    {p}
                  </p>
                ))}
                <div className="clinic-spaces-grid">
                  {customSpacesSection.cards.map((card) => (
                    <article key={card.title} className="clinic-space-card">
                      <h3 className="clinic-space-card-title">{card.title}</h3>
                      {card.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                      {card.listHeading && (
                        <p className="clinic-space-card-list-heading">{card.listHeading}</p>
                      )}
                      {card.listItems && card.listItems.length > 0 && (
                        <ul className="clinic-space-card-list">
                          {card.listItems.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      )}
                      {card.closingParagraph && <p>{card.closingParagraph}</p>}
                    </article>
                  ))}
                </div>
                {customSpacesSection.note && (
                  <p className="clinic-note-box">{customSpacesSection.note}</p>
                )}
              </section>
            ) : (
              <section className="clinic-content-section">
                <h2 className="clinic-section-title">
                  <span className="clinic-dash">—</span> {data.category} Interior Design in Coimbatore: What Can It Help With?
                </h2>

                <p className="clinic-body-intro">
                  Professional interior architecture helps clients understand their floor plan and address layout, storage, and lighting before execution begins.
                </p>

                <div className="clinic-guidance-box">
                  <h4 className="clinic-guidance-heading">
                    {data.category} interior design may include guidance related to:
                  </h4>
                  <div className="clinic-pill-grid">
                    {guidanceTopics.map((g, idx) => (
                      <div key={idx} className="clinic-pill-card">
                        <span className="clinic-pill-icon">
                          <ArchitecturalIcon name={g.icon} size={20} />
                        </span>
                        <span className="clinic-pill-text">{g.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Section 3: When Should You Seek Support? */}
            {customSupportSection ? (
              <section className="clinic-content-section">
                <h2 className="clinic-section-title">
                  <span className="clinic-dash">—</span> {customSupportSection.title}
                </h2>
                <p className="clinic-body-intro">{customSupportSection.intro}</p>
                {customSupportSection.subHeading && (
                  <p className="clinic-body-intro" style={{ fontWeight: 600, color: '#141414', marginTop: 8 }}>
                    {customSupportSection.subHeading}
                  </p>
                )}
                <div className="clinic-properties-grid">
                  {customSupportSection.cards.map((card) => (
                    <article key={card.title} className="clinic-space-card">
                      <h3 className="clinic-space-card-title">{card.title}</h3>
                      <p>{card.description}</p>
                    </article>
                  ))}
                </div>
                {customSupportSection.note && (
                  <p className="clinic-note-box">{customSupportSection.note}</p>
                )}
              </section>
            ) : (
              <section className="clinic-content-section">
                <h2 className="clinic-section-title">
                  <span className="clinic-dash">—</span> Interior Challenges That Need Professional Guidance
                </h2>

                <p className="clinic-body-intro">
                  Every space has unique structural parameters. Rather than risking carpenter guesswork, unexpected cost spikes, or poor material choices, an architectural consultation addresses these concerns early.
                </p>

                <div className="clinic-guidance-box">
                  <h4 className="clinic-guidance-heading">
                    You may consider seeking interior design support if you have:
                  </h4>
                  <div className="clinic-pill-grid">
                    {challengeTriggers.map((c, idx) => (
                      <div key={idx} className="clinic-pill-card">
                        <span className="clinic-pill-icon">
                          <ArchitecturalIcon name={c.icon} size={20} />
                        </span>
                        <span className="clinic-pill-text">{c.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Section 4: What Does Support Include? */}
            {customComparisonSection ? (
              <section id="deliverables" className="clinic-content-section">
                <h2 className="clinic-section-title">
                  <span className="clinic-dash">—</span> {customComparisonSection.title}
                </h2>
                <p className="clinic-body-intro">{customComparisonSection.intro}</p>
                {customComparisonSection.introParagraphs?.map((p, idx) => (
                  <p key={idx} className="clinic-body-intro" style={{ marginTop: 10 }}>
                    {p}
                  </p>
                ))}
                {customComparisonSection.cards && customComparisonSection.cards.length > 0 && (
                  <div className="clinic-properties-grid">
                    {customComparisonSection.cards.map((card) => (
                      <article key={card.title} className="clinic-space-card">
                        <h3 className="clinic-space-card-title">{card.title}</h3>
                        <p>{card.description}</p>
                      </article>
                    ))}
                  </div>
                )}
                {customComparisonSection.headers && customComparisonSection.rows && (
                  <div className="clinic-table-wrap">
                    <table className="clinic-table">
                      <thead>
                        <tr>
                          {customComparisonSection.headers.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {customComparisonSection.rows.map((row, idx) => (
                          <tr key={idx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} data-label={customComparisonSection.headers?.[cIdx] ?? ''}>
                                {cIdx === 0 ? <strong>{cell}</strong> : cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {customComparisonSection.outro.map((p, idx) => (
                  <p key={idx} className="clinic-body-intro" style={{ marginTop: idx === 0 ? 20 : 12, marginBottom: 0 }}>
                    {p}
                  </p>
                ))}
                {customComparisonSection.note && (
                  <p className="clinic-note-box">{customComparisonSection.note}</p>
                )}
              </section>
            ) : (
              <section id="deliverables" className="clinic-content-section">
                <h2 className="clinic-section-title">
                  <span className="clinic-dash">—</span> What Does Our {data.category} Interior Design Include?
                </h2>

                <p className="clinic-body-intro">
                  Comprehensive turnkey services planned around your exact living spaces:
                </p>

                <div className="clinic-scope-list">
                  {data.servicesSection.cards.map((card) => (
                    <div key={card.id} id={card.id} className="clinic-scope-item">
                      <span id={card.id.replace(/^(res|com|corp)-/, '')} style={{ position: 'relative', top: '-80px', display: 'block', visibility: 'hidden' }} />
                      <h3 className="clinic-scope-heading">{card.title}</h3>
                      <p className="clinic-scope-text">{card.description}</p>
                      <ul className="clinic-feature-bullets">
                        {card.features.map((feat, fIdx) => (
                          <li key={fIdx}>
                            <span className="clinic-bullet-check">✓</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Section 5: Step-by-Step 4-Stage Process */}
            {customProcessSection ? (
              <section className="clinic-content-section">
                <h2 className="clinic-section-title">
                  <span className="clinic-dash">—</span> {customProcessSection.title}
                </h2>
                {customProcessSection.paragraphs.map((p, idx) => (
                  <p key={idx} className="clinic-body-intro" style={{ marginBottom: idx === 0 ? 12 : 18 }}>
                    {p}
                  </p>
                ))}
                <div className="clinic-guidance-box">
                  {customProcessSection.listHeading && (
                    <h4 className="clinic-guidance-heading">{customProcessSection.listHeading}</h4>
                  )}
                  <ul className="clinic-feature-bullets">
                    {customProcessSection.items.map((item, idx) => (
                      <li key={idx}>
                        <span className="clinic-bullet-check">✓</span>
                        <span>
                          {typeof item === 'string' ? (
                            item
                          ) : (
                            <>
                              <strong>{item.label}:</strong> {item.text}
                            </>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="clinic-note-box">{customProcessSection.note}</p>
              </section>
            ) : (
              <section className="clinic-content-section">
                <h2 className="clinic-section-title">
                  <span className="clinic-dash">—</span> Our Step-by-Step 4-Stage Process
                </h2>

                <p className="clinic-body-intro">
                  A structured, predictable journey that turns your initial ideas into an impeccably completed home:
                </p>

                <div className="clinic-process-grid">
                  {data.processSection.steps.map((st) => (
                    <div key={st.step} className="clinic-process-card">
                      <span className="clinic-process-badge">{st.step}</span>
                      <h3 className="clinic-process-title">{st.title}</h3>
                      <p className="clinic-process-desc">{st.description}</p>
                      <div className="clinic-process-deliv">
                        <strong>Deliverable:</strong> {st.deliverables}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {customExtraSections?.map((sec) => (
              <section key={sec.title} className="clinic-content-section">
                <h2 className="clinic-section-title">
                  <span className="clinic-dash">—</span> {sec.title}
                </h2>
                <p className="clinic-body-intro" style={{ marginBottom: sec.introParagraphs?.length ? 12 : undefined }}>
                  {sec.intro}
                </p>
                {sec.introParagraphs?.map((p, idx) => (
                  <p key={idx} className="clinic-body-intro" style={{ marginBottom: 12 }}>
                    {p}
                  </p>
                ))}
                {sec.tableHeading && (
                  <h3 className="clinic-scope-heading" style={{ marginTop: 22, marginBottom: 0, textAlign: 'center' }}>
                    {sec.tableHeading}
                  </h3>
                )}
                {sec.headers && sec.rows && (
                  <div className="clinic-table-wrap">
                    <table className="clinic-table">
                      <thead>
                        <tr>
                          {sec.headers.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.rows.map((row, idx) => (
                          <tr key={idx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} data-label={sec.headers?.[cIdx] ?? ''}>
                                {cIdx === 0 ? <strong>{cell}</strong> : cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {sec.cards && sec.cards.length > 0 && (
                  sec.swippable ? (
                    <div
                      ref={mistakesTrackRef}
                      data-steps={sec.cards.length}
                      className="clinic-mistakes-scroll-track"
                    >
                      <div ref={mistakesSplitRef}>
                        <div className="clinic-mistakes-split">
                          <div className="clinic-mistakes-list" role="tablist" aria-label={sec.title}>
                            {sec.cards.map((card, mIdx) => {
                              const cleanTitle = card.title.replace(/^\d+\.\s*/, '');
                              const isActive = activeMistakeIdx === mIdx;
                              return (
                                <button
                                  key={card.title}
                                  type="button"
                                  role="tab"
                                  aria-selected={isActive}
                                  className={`clinic-mistake-tab${isActive ? ' is-active' : ''}`}
                                  onClick={() => setActiveMistakeIdx(mIdx)}
                                >
                                  <span className="clinic-mistake-num">
                                    {String(mIdx + 1).padStart(2, '0')}
                                  </span>
                                  <span>{cleanTitle}</span>
                                </button>
                              );
                            })}
                          </div>
                          {(() => {
                            const current = sec.cards[activeMistakeIdx] ?? sec.cards[0];
                            return (
                              <div className="clinic-mistake-detail" role="tabpanel">
                                <div>
                                  <span className="clinic-mistake-badge">
                                    Mistake {String(activeMistakeIdx + 1).padStart(2, '0')} of {String(sec.cards.length).padStart(2, '0')}
                                  </span>
                                  <h3 className="clinic-mistake-detail-title">
                                    {current.title.replace(/^\d+\.\s*/, '')}
                                  </h3>
                                  <p className="clinic-mistake-detail-desc">{current.description}</p>
                                </div>
                                <div className="clinic-mistake-nav">
                                  <button
                                    type="button"
                                    className="clinic-mistake-nav-btn"
                                    disabled={activeMistakeIdx === 0}
                                    onClick={() => setActiveMistakeIdx((i) => Math.max(0, i - 1))}
                                    aria-label="Previous mistake"
                                  >
                                    <ArrowLeft size={18} strokeWidth={2} />
                                  </button>
                                  <button
                                    type="button"
                                    className="clinic-mistake-nav-btn"
                                    disabled={activeMistakeIdx === sec.cards.length - 1}
                                    onClick={() => setActiveMistakeIdx((i) => Math.min(sec.cards!.length - 1, i + 1))}
                                    aria-label="Next mistake"
                                  >
                                    <ArrowRight size={18} strokeWidth={2} />
                                  </button>
                                </div>
                              </div>
                            );
                          })()}
                        </div>
                        {!sec.swippable && sec.note && <p className="clinic-note-box">{sec.note}</p>}
                      </div>
                    </div>
                  ) : (
                    <>
                      {sec.stacked && <Mobile3DCardCarousel items={sec.cards} />}
                      <div
                        ref={sec.stacked ? stackedGridRef : undefined}
                        className={`clinic-spaces-grid${sec.stacked ? ' clinic-spaces-grid--stacked' : ''}`}
                      >
                        {sec.cards.map((card) => (
                          <article key={card.title} className="clinic-space-card">
                            <h3 className="clinic-space-card-title">{card.title}</h3>
                            <p>{card.description}</p>
                          </article>
                        ))}
                      </div>
                    </>
                  )
                )}
                {sec.processSteps && sec.processSteps.length > 0 && (
                  <div className="clinic-process-grid" style={{ marginTop: 22 }}>
                    {sec.processSteps.map((st) => (
                      <div key={st.step} className="clinic-process-card">
                        <span className="clinic-process-badge">{st.step}</span>
                        <h3 className="clinic-process-title">{st.title}</h3>
                        <p className="clinic-process-desc" style={{ marginBottom: 0 }}>{st.description}</p>
                      </div>
                    ))}
                  </div>
                )}
                {sec.featuredProject && (
                  <div className="clinic-project-feature">
                    <img
                      src={sec.featuredProject.image}
                      alt={sec.featuredProject.title}
                      className="clinic-project-feature-img"
                      loading="lazy"
                    />
                    <div className="clinic-project-feature-body">
                      <div className="clinic-project-feature-meta">
                        {sec.featuredProject.propertyType}
                      </div>
                      <h3 className="clinic-space-card-title">{sec.featuredProject.title}</h3>
                      <p style={{ fontSize: 15, lineHeight: 1.65, color: '#4A463E', marginBottom: 18 }}>
                        {sec.featuredProject.description}
                      </p>
                      <Link to={sec.featuredProject.link} className="clinic-btn-primary" style={{ display: 'inline-flex', textDecoration: 'none' }}>
                        {sec.featuredProject.ctaText}
                      </Link>
                    </div>
                  </div>
                )}
                {sec.outro.map((p, idx) => (
                  <p key={idx} className="clinic-body-intro" style={{ marginTop: idx === 0 ? 20 : 12, marginBottom: 0 }}>
                    {p}
                  </p>
                ))}
                {sec.checklistItems && sec.checklistItems.length > 0 && (
                  <div className="clinic-guidance-box" style={{ marginTop: 24 }}>
                    {sec.checklistHeading && (
                      <h4 className="clinic-guidance-heading">{sec.checklistHeading}</h4>
                    )}
                    <ul className="clinic-feature-bullets">
                      {sec.checklistItems.map((item, idx) => (
                        <li key={idx}>
                          <span className="clinic-bullet-check">✓</span>
                          {typeof item === 'string' ? (
                            <span>{item}</span>
                          ) : (
                            <span>
                              <strong>{item.label}:</strong> {item.text}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {!sec.swippable && sec.note && <p className="clinic-note-box">{sec.note}</p>}
              </section>
            ))}

            {/* Section 6: Frequently Asked Questions */}
            <section className="clinic-content-section">
              <h2 className="clinic-section-title">
                <span className="clinic-dash">—</span> Frequently Asked Questions
              </h2>

              <div className="clinic-faq-accordion">
                {data.faqsSection.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndexes.includes(idx);
                  return (
                    <div key={idx} className={`clinic-faq-row ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        className="clinic-faq-btn"
                        onClick={() => toggleFaq(idx)}
                        aria-expanded={isOpen}
                      >
                        <span className="clinic-faq-question">{faq.question}</span>
                        <span className="clinic-faq-icon" aria-hidden="true">
                          {isOpen ? '—' : '+'}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="clinic-faq-answer">
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Section 7: Bottom Callout Banner */}
            {customBottomCta ? (
              <div className="clinic-bottom-cta">
                <h3 className="clinic-bottom-title" style={{ color: '#141414' }}>
                  {customBottomCta.title}
                </h3>
                {customBottomCta.paragraphs.map((p, idx) => (
                  <p key={idx} className="clinic-bottom-desc" style={{ marginBottom: 12 }}>
                    {p}
                  </p>
                ))}
                <div style={{ margin: '18px 0 24px' }}>
                  <p style={{ margin: '0 0 6px', fontWeight: 700, color: '#8A7222', fontSize: 15 }}>
                    {customBottomCta.addressHeading}
                  </p>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: '#4A463E' }}>
                    {customBottomCta.address}
                  </p>
                </div>
                <div className="clinic-callout-actions">
                  <button
                    type="button"
                    onClick={() => openInquiry(`${data.category} — ${customBottomCta.primaryCtaText}`)}
                    className="clinic-btn-primary"
                  >
                    {customBottomCta.primaryCtaText}
                  </button>
                  <button
                    type="button"
                    onClick={() => openInquiry(`${data.category} — ${customBottomCta.secondaryCtaText}`)}
                    className="clinic-btn-outline"
                  >
                    {customBottomCta.secondaryCtaText}
                  </button>
                </div>
              </div>
            ) : (
              <div className="clinic-bottom-cta">
                <h3 className="clinic-bottom-title" style={{ color: '#ffffff' }}>
                  Ready to Commission Your Interior Transformation?
                </h3>
                <p className="clinic-bottom-desc">
                  Meet directly with our senior interior architects in Coimbatore or book a virtual 3D design consultation.
                </p>
                <div className="clinic-callout-actions">
                  <button type="button" onClick={() => openInquiry(`${data.category} — Schedule Consultation`)} className="clinic-btn-primary">
                    Schedule Consultation
                  </button>
                  <a href="tel:+919444328555" className="clinic-btn-outline">
                    Call +91 94443 28555
                  </a>
                </div>
              </div>
            )}

          </main>

        </div>
      </div>



    </article>
  );
};

export default ServicePageTemplate;
