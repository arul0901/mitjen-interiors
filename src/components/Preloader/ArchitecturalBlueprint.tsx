interface PanelBlueprintProps {
  side: "left" | "right";
  isMobile: boolean;
}

export default function ArchitecturalBlueprint({
  side,
  isMobile,
}: PanelBlueprintProps) {
  if (isMobile) {
    return (
      <svg
        className="apl-panel-svg apl-blueprint-svg"
        viewBox="0 0 218 844"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="m-walnut" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9e7450" />
            <stop offset="55%" stopColor="#855e3d" />
            <stop offset="100%" stopColor="#69482d" />
          </linearGradient>
          <linearGradient id="m-marble" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e8e1d6" />
            <stop offset="55%" stopColor="#d7ccbc" />
            <stop offset="100%" stopColor="#c6b8a5" />
          </linearGradient>
          <linearGradient id="m-linen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d5c0a7" />
            <stop offset="100%" stopColor="#b89d80" />
          </linearGradient>
          <linearGradient id="m-sage" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#adb29c" />
            <stop offset="100%" stopColor="#878d75" />
          </linearGradient>
          <linearGradient id="m-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f5df9d" />
            <stop offset="50%" stopColor="#c49a43" />
            <stop offset="100%" stopColor="#8b6521" />
          </linearGradient>
          <radialGradient id="m-light-cone" cx="50%" cy="15%" r="80%">
            <stop offset="0%" stopColor="#f9e6ad" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#e4ca85" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#e4ca85" stopOpacity="0" />
          </radialGradient>
        </defs>

        {side === "left" ? (
          <g>
            <path
              className="apl-struct-line apl-bp-struct"
              d="M 218 26 L 16 26 L 16 818 L 218 818"
              pathLength={100}
            />
            <g className="apl-c-tl-floor" style={{ transformOrigin: "34px 120px" }}>
              <rect x="34" y="64" width="132" height="72" rx="2" fill="url(#m-marble)" stroke="#756451" strokeWidth="0.9" />
              <rect x="44" y="72" width="110" height="56" rx="2" fill="#e4ddd2" stroke="#b5a693" strokeWidth="0.7" strokeDasharray="2 2" />
            </g>
            <g className="apl-c-tl-sofa" style={{ transformOrigin: "80px 96px" }}>
              <rect x="48" y="80" width="84" height="28" rx="4" fill="#3a2f25" fillOpacity="0.14" />
              <rect x="46" y="76" width="84" height="28" rx="4" fill="url(#m-linen)" stroke="#756451" strokeWidth="1" />
              <rect x="52" y="80" width="22" height="14" rx="2" fill="url(#m-sage)" />
              <rect x="78" y="80" width="22" height="14" rx="2" fill="url(#m-sage)" />
            </g>
            <g className="apl-c-tl-table" style={{ transformOrigin: "90px 120px" }}>
              <rect x="68" y="115" width="44" height="18" rx="2" fill="#3a2f25" fillOpacity="0.16" />
              <rect x="66" y="112" width="44" height="18" rx="2" fill="url(#m-walnut)" stroke="#5c422c" strokeWidth="0.9" />
            </g>

            <g className="apl-c-bl-walnut" style={{ transformOrigin: "62px 720px" }}>
              <rect x="39" y="696" width="52" height="62" rx="2" fill="#3a2f25" fillOpacity="0.14" />
              <rect x="36" y="692" width="52" height="62" rx="2" fill="url(#m-walnut)" stroke="#5c422c" strokeWidth="0.9" />
            </g>
            <g className="apl-c-bl-marble" style={{ transformOrigin: "106px 730px" }}>
              <rect x="79" y="708" width="54" height="58" rx="2" fill="#3a2f25" fillOpacity="0.12" />
              <rect x="76" y="704" width="54" height="58" rx="2" fill="url(#m-marble)" stroke="#756451" strokeWidth="0.9" />
            </g>
            <g className="apl-c-bl-sage" style={{ transformOrigin: "144px 740px" }}>
              <rect x="121" y="720" width="46" height="50" rx="2" fill="#3a2f25" fillOpacity="0.12" />
              <rect x="118" y="716" width="46" height="50" rx="2" fill="url(#m-sage)" stroke="#636855" strokeWidth="0.9" />
            </g>
          </g>
        ) : (
          <g>
            <path
              className="apl-struct-line apl-bp-struct"
              d="M 0 26 L 202 26 L 202 818 L 0 818"
              pathLength={100}
            />
            <g className="apl-c-tr-pendant" style={{ transformOrigin: "120px 60px" }}>
              <line x1="120" y1="26" x2="120" y2="74" stroke="#5c4e3e" strokeWidth="1.1" />
              <path d="M 94 94 C 94 76, 146 76, 146 94 Z" fill="url(#m-brass)" stroke="#755b27" strokeWidth="0.9" />
            </g>
            <g className="apl-c-tr-table" style={{ transformOrigin: "120px 132px" }}>
              <rect x="76" y="118" width="92" height="32" rx="3" fill="#3a2f25" fillOpacity="0.14" />
              <rect x="74" y="114" width="92" height="32" rx="3" fill="url(#m-linen)" stroke="#756451" strokeWidth="1" />
            </g>

            <g className="apl-c-br-arch" style={{ transformOrigin: "118px 760px" }}>
              <path d="M 78 764 L 78 686 A 40 40 0 0 1 158 686 L 158 764 Z" fill="url(#m-marble)" stroke="#756451" strokeWidth="1" />
              <ellipse cx="118" cy="712" rx="34" ry="28" fill="url(#m-light-cone)" />
            </g>
            <g className="apl-c-br-console" style={{ transformOrigin: "118px 748px" }}>
              <rect x="66" y="740" width="108" height="28" rx="2" fill="#3a2f25" fillOpacity="0.16" />
              <rect x="64" y="736" width="108" height="28" rx="2" fill="url(#m-walnut)" stroke="#5c422c" strokeWidth="0.9" />
            </g>
          </g>
        )}
      </svg>
    );
  }

  return (
    <svg
      className="apl-panel-svg apl-blueprint-svg"
      viewBox="0 0 806 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        {/* Realistic Walnut Wood */}
        <linearGradient id="d-walnut" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a37852" />
          <stop offset="48%" stopColor="#855e3d" />
          <stop offset="100%" stopColor="#654429" />
        </linearGradient>
        {/* Realistic Travertine / Marble */}
        <linearGradient id="d-travertine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ebe4d9" />
          <stop offset="52%" stopColor="#d8cdbd" />
          <stop offset="100%" stopColor="#c6b8a5" />
        </linearGradient>
        {/* Realistic Warm Linen Upholstery */}
        <linearGradient id="d-linen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d7c2aa" />
          <stop offset="65%" stopColor="#c4ab8e" />
          <stop offset="100%" stopColor="#ae9375" />
        </linearGradient>
        {/* Realistic Sage Boucle */}
        <linearGradient id="d-sage" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#aeb49e" />
          <stop offset="100%" stopColor="#858c73" />
        </linearGradient>
        {/* Realistic Brushed Antique Brass */}
        <linearGradient id="d-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fae5a5" />
          <stop offset="40%" stopColor="#d1a64f" />
          <stop offset="78%" stopColor="#a37a2b" />
          <stop offset="100%" stopColor="#7a591c" />
        </linearGradient>
        {/* Warm Pendant Light Cone */}
        <radialGradient id="d-light-cone" cx="50%" cy="15%" r="80%">
          <stop offset="0%" stopColor="#f9e6ad" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#e4ca85" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#e4ca85" stopOpacity="0" />
        </radialGradient>
      </defs>

      {side === "left" ? (
        <g>
          {/* Construction guides */}
          <g className="apl-guide-line apl-bp-guide">
            <line x1="0" y1="290" x2="720" y2="290" pathLength={100} />
            <line x1="0" y1="610" x2="720" y2="610" pathLength={100} />
            <line x1="360" y1="0" x2="360" y2="900" pathLength={100} />
          </g>

          {/* Outer structural wall */}
          <path
            className="apl-struct-line apl-bp-struct"
            d="M 740 48 L 52 48 L 52 852 L 740 852"
            pathLength={100}
          />

          {/* TOP-LEFT: Realistic Living Room Assembly */}
          <g className="apl-c-tl-floor" style={{ transformOrigin: "84px 160px" }}>
            <rect x="84" y="76" width="252" height="184" rx="2" fill="url(#d-travertine)" stroke="#8b7965" strokeWidth="1" />
            {/* Subtle woven area rug */}
            <rect x="136" y="128" width="166" height="114" rx="2" fill="#e4ddd2" stroke="#b5a693" strokeWidth="0.8" strokeDasharray="2 2" />
          </g>
          <g className="apl-c-tl-wall" style={{ transformOrigin: "210px 76px" }}>
            <path d="M 84 76 L 336 76 L 336 140" fill="none" stroke="#6d5c4a" strokeWidth="2.4" />
          </g>
          <g className="apl-c-tl-sofa" style={{ transformOrigin: "180px 135px" }}>
            {/* Contact shadow */}
            <path d="M 106 101 L 272 101 L 272 149 L 156 149 L 156 237 L 106 237 Z" fill="#3a2e22" fillOpacity="0.14" />
            {/* Upholstered L-sofa */}
            <path
              d="M 102 96 L 268 96 L 268 144 L 152 144 L 152 232 L 102 232 Z"
              fill="url(#d-linen)"
              stroke="#6d5c4a"
              strokeWidth="1.1"
            />
            {/* Inner piping seam */}
            <path
              d="M 108 102 L 262 102 M 108 102 L 108 226"
              fill="none"
              stroke="#f5efe6"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
          </g>
          <g className="apl-c-tl-cushions" style={{ transformOrigin: "180px 120px" }}>
            <rect x="112" y="104" width="38" height="20" rx="4" fill="url(#d-sage)" stroke="#626854" strokeWidth="0.8" />
            <rect x="158" y="104" width="38" height="20" rx="4" fill="url(#d-sage)" stroke="#626854" strokeWidth="0.8" />
            <rect x="204" y="104" width="38" height="20" rx="4" fill="url(#d-brass)" stroke="#755b27" strokeWidth="0.8" />
          </g>
          <g className="apl-c-tl-table" style={{ transformOrigin: "225px 198px" }}>
            <rect x="186" y="179" width="86" height="48" rx="3" fill="#3a2e22" fillOpacity="0.16" />
            <rect x="182" y="174" width="86" height="48" rx="3" fill="url(#d-walnut)" stroke="#593d25" strokeWidth="1" />
            {/* Brass tray & ceramic cup */}
            <circle cx="225" cy="198" r="10" fill="url(#d-brass)" fillOpacity="0.9" />
            <circle cx="225" cy="198" r="4" fill="#f7f2ea" />
          </g>

          {/* BOTTOM-LEFT: Realistic Material Composition Board */}
          <g className="apl-c-bl-walnut" style={{ transformOrigin: "130px 710px" }}>
            <rect x="91" y="658" width="88" height="114" rx="2" fill="#3a2e22" fillOpacity="0.15" />
            <rect x="86" y="652" width="88" height="114" rx="2" fill="url(#d-walnut)" stroke="#593d25" strokeWidth="1" />
            <line x1="104" y1="666" x2="104" y2="754" stroke="#4a311c" strokeOpacity="0.32" strokeWidth="1" />
            <line x1="126" y1="666" x2="126" y2="754" stroke="#4a311c" strokeOpacity="0.24" strokeWidth="0.8" />
            <line x1="148" y1="666" x2="148" y2="754" stroke="#4a311c" strokeOpacity="0.3" strokeWidth="1" />
          </g>
          <g className="apl-c-bl-marble" style={{ transformOrigin: "205px 725px" }}>
            <rect x="165" y="678" width="92" height="106" rx="2" fill="#3a2e22" fillOpacity="0.13" />
            <rect x="160" y="672" width="92" height="106" rx="2" fill="url(#d-travertine)" stroke="#8b7965" strokeWidth="1" />
            <path d="M 168 724 Q 204 694 244 732" fill="none" stroke="#8b7965" strokeOpacity="0.35" strokeWidth="1.1" />
            <path d="M 176 748 Q 214 736 240 760" fill="none" stroke="#8b7965" strokeOpacity="0.22" strokeWidth="0.8" />
          </g>
          <g className="apl-c-bl-sage" style={{ transformOrigin: "268px 742px" }}>
            <rect x="233" y="704" width="76" height="86" rx="2" fill="#3a2e22" fillOpacity="0.12" />
            <rect x="228" y="698" width="76" height="86" rx="2" fill="url(#d-sage)" stroke="#626854" strokeWidth="1" />
          </g>
          <g className="apl-c-bl-beige" style={{ transformOrigin: "296px 768px" }}>
            <rect x="270" y="743" width="66" height="60" rx="2" fill="#3a2e22" fillOpacity="0.12" />
            <rect x="266" y="738" width="66" height="60" rx="2" fill="url(#d-linen)" stroke="#756451" strokeWidth="1" />
            <circle cx="299" cy="768" r="11" fill="url(#d-brass)" stroke="#755b27" strokeWidth="0.9" />
          </g>
        </g>
      ) : (
        <g>
          {/* Construction guides */}
          <g className="apl-guide-line apl-bp-guide">
            <line x1="86" y1="290" x2="806" y2="290" pathLength={100} />
            <line x1="86" y1="610" x2="806" y2="610" pathLength={100} />
            <line x1="446" y1="0" x2="446" y2="900" pathLength={100} />
          </g>

          {/* Outer structural wall */}
          <path
            className="apl-struct-line apl-bp-struct"
            d="M 66 48 L 754 48 L 754 852 L 66 852"
            pathLength={100}
          />

          {/* TOP-RIGHT: Realistic Kitchen & Dining Assembly */}
          <g className="apl-c-tr-cabinet" style={{ transformOrigin: "610px 92px" }}>
            <rect x="496" y="77" width="228" height="40" rx="2" fill="#3a2e22" fillOpacity="0.14" />
            <rect x="492" y="72" width="228" height="40" rx="2" fill="url(#d-walnut)" stroke="#593d25" strokeWidth="1" />
            {/* Fluted cabinetry lines */}
            <line x1="548" y1="74" x2="548" y2="110" stroke="#4a311c" strokeOpacity="0.35" strokeWidth="0.9" />
            <line x1="606" y1="74" x2="606" y2="110" stroke="#4a311c" strokeOpacity="0.35" strokeWidth="0.9" />
            <line x1="664" y1="74" x2="664" y2="110" stroke="#4a311c" strokeOpacity="0.35" strokeWidth="0.9" />
          </g>
          <g className="apl-c-tr-counter" style={{ transformOrigin: "610px 124px" }}>
            <rect x="492" y="114" width="228" height="16" rx="1" fill="url(#d-travertine)" stroke="#8b7965" strokeWidth="1" />
          </g>
          <g className="apl-c-tr-chairs" style={{ transformOrigin: "606px 206px" }}>
            <rect x="546" y="160" width="32" height="14" rx="3" fill="url(#d-sage)" stroke="#626854" strokeWidth="0.9" />
            <rect x="634" y="160" width="32" height="14" rx="3" fill="url(#d-sage)" stroke="#626854" strokeWidth="0.9" />
            <rect x="546" y="242" width="32" height="14" rx="3" fill="url(#d-sage)" stroke="#626854" strokeWidth="0.9" />
            <rect x="634" y="242" width="32" height="14" rx="3" fill="url(#d-sage)" stroke="#626854" strokeWidth="0.9" />
          </g>
          <g className="apl-c-tr-table" style={{ transformOrigin: "606px 208px" }}>
            <rect x="534" y="183" width="152" height="60" rx="4" fill="#3a2e22" fillOpacity="0.14" />
            <rect x="530" y="178" width="152" height="60" rx="4" fill="url(#d-linen)" stroke="#756451" strokeWidth="1" />
          </g>
          <g className="apl-c-tr-pendant" style={{ transformOrigin: "606px 72px" }}>
            <line x1="606" y1="48" x2="606" y2="148" stroke="#5c4e3e" strokeWidth="1.2" />
            <circle cx="606" cy="154" r="9" fill="url(#d-brass)" stroke="#755b27" strokeWidth="0.9" />
          </g>

          {/* BOTTOM-RIGHT: Realistic Interior Elevation Assembly */}
          <g className="apl-c-br-panel" style={{ transformOrigin: "606px 730px" }}>
            <rect x="490" y="646" width="232" height="166" rx="2" fill="url(#d-linen)" fillOpacity="0.45" stroke="#8b7965" strokeWidth="1" />
          </g>
          <g className="apl-c-br-arch" style={{ transformOrigin: "606px 812px" }}>
            <path
              d="M 548 812 L 548 708 A 58 58 0 0 1 664 708 L 664 812 Z"
              fill="url(#d-travertine)"
              stroke="#756451"
              strokeWidth="1.1"
            />
          </g>
          <g className="apl-c-br-glow" style={{ transformOrigin: "606px 706px" }}>
            <ellipse cx="606" cy="738" rx="52" ry="42" fill="url(#d-light-cone)" />
          </g>
          <g className="apl-c-br-pendant" style={{ transformOrigin: "606px 646px" }}>
            <line x1="606" y1="646" x2="606" y2="692" stroke="#5c4e3e" strokeWidth="1.1" />
            <path d="M 580 708 C 580 692, 632 692, 632 708 Z" fill="url(#d-brass)" stroke="#755b27" strokeWidth="0.9" />
          </g>
          <g className="apl-c-br-console" style={{ transformOrigin: "606px 786px" }}>
            <rect x="528" y="773" width="164" height="36" rx="2" fill="#3a2e22" fillOpacity="0.16" />
            <rect x="524" y="768" width="164" height="36" rx="2" fill="url(#d-walnut)" stroke="#593d25" strokeWidth="1" />
          </g>
        </g>
      )}
    </svg>
  );
}
