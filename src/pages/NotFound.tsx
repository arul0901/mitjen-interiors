import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useInquiry } from "../context/useInquiry";
import "../styles/HomeEditorial.css";

export default function NotFound() {
  const location = useLocation();
  const { openInquiry } = useInquiry();
  const [dropKey, setDropKey] = useState(0);

  useEffect(() => {
    document.title = "404 — Wrong URL | Mitjen Interiors";
  }, []);

  const wrongPath =
    location.pathname.length > 32
      ? `${location.pathname.slice(0, 32)}…`
      : location.pathname;

  return (
    <main className="hl-page hl-fall-404-page" aria-labelledby="fall-404-title">
      <div className="hl-fall-404-wrap">
        {/* Live Falling Interior Scene */}
        <div
          key={dropKey}
          className="hl-fall-stage"
          onClick={() => setDropKey((k) => k + 1)}
          role="img"
          aria-label="Animated falling architectural frame and pendant lamp for 404 wrong URL"
          title="Click to replay fall animation"
        >
          <svg
            viewBox="0 0 420 250"
            className="hl-fall-svg"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="fallLampBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#b59833" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#b59833" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Swinging Brass Pendant Lamp + Flickering Light Beam */}
            <g className="hl-fall-lamp">
              <line
                x1="210"
                y1="0"
                x2="210"
                y2="46"
                stroke="#181715"
                strokeWidth="2"
              />
              <polygon
                points="196,62 224,62 276,214 144,214"
                fill="url(#fallLampBeam)"
                className="hl-fall-beam"
              />
              <path
                d="M190 62 C190 48, 230 48, 230 62 Z"
                fill="#b59833"
                stroke="#181715"
                strokeWidth="2"
              />
              <circle
                cx="210"
                cy="64"
                r="4"
                fill="#fff7dc"
                className="hl-fall-bulb"
              />
            </g>

            {/* Left "4" (Mounted cleanly on the wall) */}
            <text
              x="92"
              y="148"
              textAnchor="middle"
              className="hl-fall-num"
              fill="#b59833"
            >
              4
            </text>

            {/* Center "0" Frame (Tilts & hangs crooked after the crash) */}
            <g className="hl-fall-center-zero">
              <circle
                cx="210"
                cy="38"
                r="3"
                fill="#181715"
              />
              <line
                x1="210"
                y1="41"
                x2="210"
                y2="68"
                stroke="#181715"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <text
                x="210"
                y="148"
                textAnchor="middle"
                className="hl-fall-num"
                fill="#181715"
              >
                0
              </text>
            </g>

            {/* Right "4" — Unhooks, falls with gravity, and bounces on the floor! */}
            <g className="hl-fall-right-four">
              {/* Loose wall nail left behind */}
              <circle cx="322" cy="58" r="2.5" fill="#9c822a" opacity="0.7" />
            </g>
            <g className="hl-fall-drop-piece">
              <text
                x="322"
                y="148"
                textAnchor="middle"
                className="hl-fall-num"
                fill="#b59833"
              >
                4
              </text>
            </g>

            {/* Little Potted Plant that tips slightly on impact */}
            <g className="hl-fall-plant">
              {/* Pot */}
              <polygon
                points="356,192 380,192 376,214 360,214"
                fill="#181715"
              />
              <rect
                x="354"
                y="189"
                width="28"
                height="4"
                rx="1.5"
                fill="#9c822a"
              />
              {/* Leaves */}
              <path
                d="M368 189 C366 174, 355 168, 352 158 C362 162, 368 172, 368 189 Z"
                fill="#b59833"
              />
              <path
                d="M368 189 C370 171, 380 163, 386 155 C382 169, 374 176, 368 189 Z"
                fill="#9c822a"
              />
            </g>

            {/* Impact Dust Puffs when "4" hits the floor */}
            <g className="hl-fall-dust" fill="#b59833">
              <circle cx="292" cy="210" r="4" />
              <circle cx="302" cy="204" r="3" />
              <circle cx="348" cy="210" r="4" />
              <circle cx="340" cy="203" r="2.5" />
            </g>

            {/* Clean Architectural Floor Line */}
            <line
              x1="44"
              y1="215"
              x2="394"
              y2="215"
              stroke="#181715"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Wrong URL Callout Pill */}
        <div className="hl-fall-url-pill">
          <span className="hl-subhero-pill-dot" aria-hidden="true" />
          <span>Wrong URL:</span>
          <code>{wrongPath}</code>
        </div>

        <h1 id="fall-404-title" className="hl-fall-title">
          Oops — you&apos;re on the <em>wrong URL.</em>
        </h1>

        <p className="hl-fall-sub">
          Looks like this room isn&apos;t on our floor plan. Please go back to
          the home page to continue exploring Mitjen Interiors.
        </p>

        <div className="hl-fall-actions">
          <Link to="/" className="hl-btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Go Back to Home</span>
          </Link>

          <button
            type="button"
            className="hl-fall-btn-outline"
            onClick={() => openInquiry("Full Home")}
          >
            <span>Book Free Consultation</span>
          </button>

          <button
            type="button"
            className="hl-fall-replay-btn"
            onClick={() => setDropKey((k) => k + 1)}
            aria-label="Replay falling animation"
            title="Replay animation"
          >
            <RotateCcw size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
