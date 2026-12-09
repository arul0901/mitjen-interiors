import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useInquiry } from "../context/useInquiry";
import heroSlide2 from "../assets/home/hero-slide-2.jpg";

interface EditorialPageHeroProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  ctaLabel?: string;
  ctaScope?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export default function EditorialPageHero({
  eyebrow,
  title,
  accentWord,
  subtitle,
  image = heroSlide2,
  imageAlt = "Mitjen Interiors bespoke architectural interior",
  ctaLabel = "Book Free Consultation",
  ctaScope = "Full Home",
  secondaryLabel,
  secondaryTo,
}: EditorialPageHeroProps) {
  const { openInquiry } = useInquiry();

  return (
    <section className="hl-subhero" aria-label={title}>
      <img
        src={image}
        alt={imageAlt}
        className="hl-subhero-bg"
        loading="eager"
        decoding="sync"
      />
      <div className="hl-subhero-overlay" aria-hidden="true" />
      <div className="hl-container hl-subhero-inner">
        <span className="hl-subhero-pill">
          <span className="hl-subhero-pill-dot" aria-hidden="true" />
          {eyebrow}
        </span>
        <h1 className="hl-subhero-title">
          {title}
          {accentWord ? (
            <>
              {" "}
              <em>{accentWord}</em>
            </>
          ) : null}
        </h1>
        <p className="hl-subhero-sub">{subtitle}</p>
        <div className="hl-subhero-actions">
          <button
            type="button"
            className="hl-btn-primary"
            onClick={() => openInquiry(ctaScope)}
          >
            <span>{ctaLabel}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          {secondaryLabel && secondaryTo && (
            <Link to={secondaryTo} className="hl-subhero-btn-ghost">
              <span>{secondaryLabel}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
