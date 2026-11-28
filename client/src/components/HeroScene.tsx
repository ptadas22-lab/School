const MASCOT = "/images/hopebuddy.webp";

const stars = [
  [150, 120, 7],
  [262, 92, 5],
  [330, 150, 8],
  [210, 190, 4],
  [400, 210, 5],
  [120, 230, 4],
  [300, 250, 4],
  [450, 140, 4],
] as const;

function Star({ x, y, r }: { x: number; y: number; r: number }) {
  const s = r;
  return (
    <path
      className="hs-star"
      d={`M${x} ${y - s}L${x + s * 0.3} ${y - s * 0.3}L${x + s} ${y}L${x + s * 0.3} ${y + s * 0.3}L${x} ${y + s}L${x - s * 0.3} ${y + s * 0.3}L${x - s} ${y}L${x - s * 0.3} ${y - s * 0.3}Z`}
    />
  );
}

function Pine({ x, y, h }: { x: number; y: number; h: number }) {
  const w = h * 0.42;
  return (
    <g className="hs-pine">
      <rect x={x - 3} y={y - 6} width="6" height="14" className="hs-trunk" />
      <path d={`M${x} ${y - h}L${x + w} ${y - h * 0.38}H${x - w}Z`} />
      <path d={`M${x} ${y - h * 0.7}L${x + w * 1.2} ${y}H${x - w * 1.2}Z`} />
    </g>
  );
}

/**
 * Night-time hero illustration: HopeBuddy on a hill under the stars,
 * inside an organic blob, with floating badges.
 */
export default function HeroScene() {
  return (
    <div className="hs">
      <svg
        className="hs-svg"
        viewBox="0 0 560 560"
        role="img"
        aria-label="HopeBuddy, a coral heart with a green sprout, waving on a grassy hill under a starry night sky"
      >
        <defs>
          <clipPath id="hs-blob">
            <path d="M286 34c92-6 178 46 214 128 30 70 22 136 34 206 12 76-34 150-110 168-70 16-120-20-196-14-82 6-150 4-190-62-34-56-6-118-8-184-2-70-24-122 14-176C82 46 190 40 286 34Z" />
          </clipPath>
          <radialGradient id="hs-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFE7A8" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FFE7A8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* back sand blob, peeking out top-right */}
        <ellipse className="hs-sand" cx="440" cy="70" rx="70" ry="52" />

        <g clipPath="url(#hs-blob)">
          <rect width="560" height="560" className="hs-sky" />
          {/* milky way swirl */}
          <path
            className="hs-swirl"
            d="M330 40c-40 60 40 90 0 150s30 90 10 140"
            fill="none"
            strokeWidth="26"
            strokeLinecap="round"
          />
          {stars.map(([x, y, r]) => (
            <Star key={`${x}-${y}`} x={x} y={y} r={r} />
          ))}
          <circle cx="110" cy="320" r="2" className="hs-dot" />
          <circle cx="470" cy="300" r="2" className="hs-dot" />
          <circle cx="380" cy="80" r="2" className="hs-dot" />

          {/* hills */}
          <path
            className="hs-hill-back"
            d="M0 340c80-40 160-50 240-30s170 10 320-40v290H0Z"
          />
          <Pine x={70} y={330} h={110} />
          <Pine x={118} y={322} h={80} />
          <Pine x={470} y={300} h={120} />
          <Pine x={515} y={310} h={84} />
          <path
            className="hs-hill-front"
            d="M0 410c90-36 190-44 290-24s180 16 270-14v188H0Z"
          />
          {/* soft light behind mascot */}
          <circle cx="285" cy="330" r="150" fill="url(#hs-glow)" />
          {/* grass tufts */}
          <path
            className="hs-tuft"
            d="M150 450l6-16 4 16M420 440l5-14 5 14M205 500l5-13 4 13M380 505l6-15 4 15"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <ellipse className="hs-shadow" cx="285" cy="478" rx="92" ry="14" />
          <image
            href={MASCOT}
            x="170"
            y="216"
            width="232"
            height="232"
            preserveAspectRatio="xMidYMid meet"
          />
        </g>

        {/* round badge, top right */}
        <g transform="translate(470 118)">
          <circle r="62" className="hs-badge" />
          <circle r="44" className="hs-badge-ring" fill="none" />
          <path
            className="hs-moon"
            d="M8 -22a24 24 0 1 0 14 40a20 20 0 1 1 -14 -40Z"
          />
          <defs>
            <path id="hs-badge-text" d="M0 0m-50 0a50 50 0 1 1 100 0a50 50 0 1 1 -100 0" />
          </defs>
          <text className="hs-badge-text">
            <textPath href="#hs-badge-text" startOffset="0">
              CALM · CURIOUS · CARED FOR · EVERY DAY ·
            </textPath>
          </text>
        </g>

        {/* sparkles outside the blob */}
        <path
          className="hs-sparkle"
          d="M40 260v24M28 272h24M520 470v18M511 479h18M206 20v16M198 28h16"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          className="hs-doodle"
          d="M536 360c14 10-10 22 4 32s-10 22 4 32"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <span className="hs-bubble" aria-hidden="true">
        Pause &amp;
        <br />
        play
      </span>
      <span className="hs-pill">Every day can begin gently.</span>
    </div>
  );
}
