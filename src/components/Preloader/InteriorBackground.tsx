export default function InteriorBackground() {
  return (
    <>
      <div className="mpl-bg-grid" aria-hidden="true" />

      <svg
        className="mpl-bg-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {/* Outer architectural room frame & wall divisions */}
        <rect
          className="mpl-bp-line mpl-bp-draw"
          x="56"
          y="48"
          width="1328"
          height="804"
          pathLength={100}
          opacity="0.16"
        />
        <rect
          className="mpl-bp-guide"
          x="92"
          y="84"
          width="1256"
          height="732"
          opacity="0.12"
        />

        {/* Subtle geometric wall panel divisions */}
        <line
          className="mpl-bp-line mpl-bp-draw"
          x1="360"
          y1="48"
          x2="360"
          y2="852"
          pathLength={100}
          opacity="0.09"
        />
        <line
          className="mpl-bp-line mpl-bp-draw"
          x1="1080"
          y1="48"
          x2="1080"
          y2="852"
          pathLength={100}
          opacity="0.09"
        />
        <line
          className="mpl-bp-guide"
          x1="56"
          y1="670"
          x2="1384"
          y2="670"
          opacity="0.1"
        />

        {/* Left interior line art: minimal pendant light */}
        <g className="mpl-interior-art mpl-interior-reveal mpl-interior-side" opacity="0.14">
          <line x1="210" y1="48" x2="210" y2="218" />
          <circle cx="210" cy="224" r="6" />
          <path d="M 164 268 C 164 238, 256 238, 256 268 Z" />
          <line x1="176" y1="276" x2="244" y2="276" strokeDasharray="3 4" />
        </g>

        {/* Right interior line art: minimal arched wall niche & console silhouette */}
        <g className="mpl-interior-art mpl-interior-reveal mpl-interior-side" opacity="0.14">
          <path d="M 1185 670 L 1185 370 A 55 55 0 0 1 1295 370 L 1295 670" />
          <line x1="1158" y1="565" x2="1322" y2="565" />
          <line x1="1178" y1="565" x2="1178" y2="670" />
          <line x1="1302" y1="565" x2="1302" y2="670" />
          <circle cx="1240" cy="542" r="14" />
        </g>

        {/* Delicate architectural drafting cross-markers & alignment nodes */}
        <g className="mpl-draft-mark mpl-draft-fade" opacity="0.22">
          {/* Top-left */}
          <line x1="84" y1="84" x2="100" y2="84" />
          <line x1="92" y1="76" x2="92" y2="92" />
          {/* Top-right */}
          <line x1="1340" y1="84" x2="1356" y2="84" />
          <line x1="1348" y1="76" x2="1348" y2="92" />
          {/* Bottom-left */}
          <line x1="84" y1="816" x2="100" y2="816" />
          <line x1="92" y1="808" x2="92" y2="824" />
          {/* Bottom-right */}
          <line x1="1340" y1="816" x2="1356" y2="816" />
          <line x1="1348" y1="808" x2="1348" y2="824" />
          {/* Center axis ticks */}
          <line x1="720" y1="36" x2="720" y2="60" />
          <line x1="720" y1="840" x2="720" y2="864" />
        </g>
      </svg>

      <div className="mpl-halo" aria-hidden="true" />
    </>
  );
}
