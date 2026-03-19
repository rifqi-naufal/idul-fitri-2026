const COLORS = [
  "rgba(200,149,42,0.5)",
  "rgba(245,208,110,0.4)",
  "rgba(255,255,255,0.25)",
];

// Generated once (stable across renders — no state needed)
const ITEMS = Array.from({ length: 10 }, (_, i) => ({
  id:       i,
  size:     Math.random() * 3 + 1,
  left:     `${Math.random() * 100}%`,
  color:    COLORS[i % COLORS.length],
  duration: `${Math.random() * 14 + 12}s`,
  delay:    `${Math.random() * 10}s`,
}));

export default function Particles() {
  return (
    <div
      style={{
        position: "fixed", inset: 0,
        zIndex: 0, pointerEvents: "none", overflow: "hidden",
      }}
    >
      <style>{`
        @keyframes driftUp {
          0%   { transform: translateY(100vh) rotate(0deg);   opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 0.5; }
          100% { transform: translateY(-10vh) rotate(720deg); opacity: 0; }
        }
      `}</style>

      {ITEMS.map((p) => (
        <div
          key={p.id}
          style={{
            position:        "absolute",
            borderRadius:    "50%",
            width:           p.size,
            height:          p.size,
            left:            p.left,
            background:      p.color,
            animation:       `driftUp ${p.duration} linear infinite`,
            animationDelay:  p.delay,
          }}
        />
      ))}
    </div>
  );
}
