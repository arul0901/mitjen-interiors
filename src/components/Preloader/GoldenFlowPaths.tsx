interface GoldenFlowPathsProps {
  isMobile: boolean;
}

export default function GoldenFlowPaths({ isMobile }: GoldenFlowPathsProps) {
  if (isMobile) {
    return (
      <svg
        className="apl-svg-layer apl-flow-svg"
        viewBox="0 0 390 844"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="apl-gold-stream-m1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#98702f" stopOpacity="0.15" />
            <stop offset="55%" stopColor="#b18a42" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#e4ca85" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="apl-gold-stream-m2" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#98702f" stopOpacity="0.15" />
            <stop offset="55%" stopColor="#b18a42" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#e4ca85" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Stream 1: Upper-left pathway into centered logo */}
        <path
          className="apl-flow-stream apl-stream-path"
          d="M 20 210 L 128 210 Q 152 210 152 234 L 152 382 Q 152 406 176 406 L 195 406"
          stroke="url(#apl-gold-stream-m1)"
          pathLength={100}
        />

        {/* Stream 2: Lower-right pathway into centered logo */}
        <path
          className="apl-flow-stream apl-stream-path"
          d="M 370 640 L 262 640 Q 238 640 238 616 L 238 456 Q 238 432 214 432 L 195 432"
          stroke="url(#apl-gold-stream-m2)"
          pathLength={100}
        />
      </svg>
    );
  }

  return (
    <svg
      className="apl-svg-layer apl-flow-svg"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="apl-gold-ul" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#98702f" stopOpacity="0.1" />
          <stop offset="55%" stopColor="#b18a42" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#e4ca85" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id="apl-gold-ll" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#98702f" stopOpacity="0.1" />
          <stop offset="55%" stopColor="#b18a42" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#e4ca85" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id="apl-gold-ur" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#98702f" stopOpacity="0.1" />
          <stop offset="55%" stopColor="#b18a42" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#e4ca85" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id="apl-gold-lr" x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#98702f" stopOpacity="0.1" />
          <stop offset="55%" stopColor="#b18a42" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#e4ca85" stopOpacity="0.98" />
        </linearGradient>
      </defs>

      {/* 1. Upper-left architectural pathway */}
      <path
        className="apl-flow-stream apl-stream-path"
        d="M 56 180 L 336 180 Q 360 180 360 204 L 360 396 Q 360 420 384 420 L 535 420"
        stroke="url(#apl-gold-ul)"
        pathLength={100}
      />

      {/* 2. Lower-left room boundary */}
      <path
        className="apl-flow-stream apl-stream-path"
        d="M 56 590 L 336 590 Q 360 590 360 566 L 360 474 Q 360 450 384 450 L 535 450"
        stroke="url(#apl-gold-ll)"
        pathLength={100}
      />

      {/* 3. Upper-right interior layout */}
      <path
        className="apl-flow-stream apl-stream-path"
        d="M 1384 310 L 1104 310 Q 1080 310 1080 334 L 1080 396 Q 1080 420 1056 420 L 905 420"
        stroke="url(#apl-gold-ur)"
        pathLength={100}
      />

      {/* 4. Lower-right circulation pathway */}
      <path
        className="apl-flow-stream apl-stream-path"
        d="M 1384 600 L 1104 600 Q 1080 600 1080 576 L 1080 474 Q 1080 450 1056 450 L 905 450"
        stroke="url(#apl-gold-lr)"
        pathLength={100}
      />
    </svg>
  );
}
