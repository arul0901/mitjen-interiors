import { Link } from "react-router-dom";

interface ArchitecturalCtaBannerProps {
  title?: string;
  ctaLabel?: string;
  ctaTo?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function ArchitecturalCtaBanner({
  title = "LET'S BRING YOUR SPACE TO LIFE",
  ctaLabel = "START YOUR PROJECT",
  ctaTo = "/contact",
  secondaryLabel,
  secondaryHref,
}: ArchitecturalCtaBannerProps) {
  return (
    <section
      className="cs_cta_style_2 cs_primary_bg position-relative"
      data-src="/assets/img/cta-bg2.webp"
      style={{
        backgroundImage: 'url("/assets/img/cta-bg2.webp")',
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
      }}
      aria-label="Call to action - Let's bring your space to life"
    >
      <div className="cs_cta_overlay position-absolute" aria-hidden="true" />
      <div className="container">
        <div className="cs_cta_content cs_center_column text-center">
          <div className="cs_logo_text_wrapper cs_center cs_radius_100 cs_mb_40 position-relative">
            <div className="cs_text_logo position-absolute">
              <img
                src="/assets/img/logo-text.svg"
                alt="Mitjen Architectural Design badge"
              />
            </div>
            <span
              className="cs_arrow_icon cs_center cs_radius_100 position-absolute"
              aria-hidden="true"
            >
              <svg
                width={22}
                height={12}
                viewBox="0 0 24 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 6H23M23 6L17.5 1M23 6L17.5 11"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>

          <h2 className="cs_cta_title cs_fs_96 cs_bold cs_white_color cs_mb_60 cs_mb_lg_40">
            {title}
          </h2>

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px" }}>
            <Link
              to={ctaTo}
              aria-label="Start your project with Mitjen Interiors"
              className="cs_btn_style_1 cs_fs_14 cs_bold cs_primary_font cs_radius_50"
            >
              <span>{ctaLabel}</span>
              <span
                className="cs_btn_icon cs_radius_100 cs_center"
                aria-hidden="true"
              >
                <svg
                  width={13}
                  height={13}
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 7H13M13 7L7.5 1.5M13 7L7.5 12.5"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
            {secondaryLabel && secondaryHref && (
              <a
                href={secondaryHref}
                className="cs_btn_style_1 cs_fs_14 cs_bold cs_primary_font cs_radius_50"
                style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.45)", color: "#ffffff" }}
              >
                <span>{secondaryLabel}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
