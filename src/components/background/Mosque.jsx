export default function Mosque() {
  return (
    <div
      style={{
        position:  "fixed",
        bottom:    0,
        left:      "50%",
        transform: "translateX(-50%)",
        width:     "100%",
        maxWidth:  900,
        zIndex:    1,
        pointerEvents: "none",
        opacity:   0.9,
      }}
    >
      <svg
        viewBox="0 0 900 280"
        preserveAspectRatio="xMidYMax meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ground */}
        <rect x="0" y="240" width="900" height="40" fill="#060a15" />

        {/* main body */}
        <rect x="250" y="140" width="400" height="100" fill="#060a15" />

        {/* domes */}
        <ellipse cx="450" cy="140" rx="100" ry="80"  fill="#060a15" />
        <ellipse cx="310" cy="180" rx="60"  ry="45"  fill="#060a15" />
        <ellipse cx="590" cy="180" rx="60"  ry="45"  fill="#060a15" />

        {/* tall minarets */}
        <rect    x="180" y="80"  width="22" height="160" fill="#060a15" />
        <polygon points="180,80 202,80 191,50"           fill="#060a15" />
        <circle  cx="191" cy="48" r="5" fill="rgba(200,149,42,0.6)" />

        <rect    x="698" y="80"  width="22" height="160" fill="#060a15" />
        <polygon points="698,80 720,80 709,50"            fill="#060a15" />
        <circle  cx="709" cy="48" r="5" fill="rgba(200,149,42,0.6)" />

        {/* short minarets */}
        <rect    x="240" y="130" width="14" height="110" fill="#060a15" />
        <polygon points="240,130 254,130 247,112"         fill="#060a15" />
        <rect    x="646" y="130" width="14" height="110" fill="#060a15" />
        <polygon points="646,130 660,130 653,112"         fill="#060a15" />

        {/* crescent on main dome */}
        <text x="450" y="75" textAnchor="middle" fontSize="28" fill="rgba(200,149,42,0.55)">
          ☽
        </text>

        {/* ground glow */}
        <rect x="0" y="235" width="900" height="6" fill="rgba(200,149,42,0.07)" />
      </svg>
    </div>
  );
}
