import { GOLD, GOLD_LIGHT } from "../../constants";
import { Section } from "../ui";

const ITEMS = [
  {
    delay: "0.3s",
    render: () => (
      <span style={{ fontSize: "clamp(0.68rem,2vw,0.82rem)", letterSpacing: 5, color: GOLD, fontFamily: "'Lato',sans-serif", fontWeight: 300, textTransform: "uppercase" }}>
        1447 H · 2026 M
      </span>
    ),
  },
  {
    delay: "0.6s",
    render: () => (
      <span style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.8rem,6vw,3rem)", color: GOLD_LIGHT, textShadow: "0 0 28px rgba(245,208,110,0.35)", display: "block", margin: "0.4rem 0 0.2rem" }}>
        عيد الفطر المبارك
      </span>
    ),
  },
  {
    delay: "0.9s",
    render: () => (
      <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2rem,8vw,4.5rem)", fontWeight: 700, lineHeight: 1.1, margin: 0 }}>
        Selamat <span style={{ color: GOLD_LIGHT }}>Idul Fitri</span>
      </h1>
    ),
  },
  {
    delay: "1.1s",
    render: () => (
      <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(4rem,14vw,8rem)", fontWeight: 300, color: "rgba(200,149,42,0.1)", letterSpacing: 8, lineHeight: 1, margin: "-0.4rem 0 0.4rem", userSelect: "none" }}>
        2026
      </div>
    ),
  },
  {
    delay: "1.3s",
    render: () => (
      <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: "clamp(1rem,3vw,1.25rem)", color: "rgba(255,255,255,0.55)", margin: 0 }}>
        Minal Aidin Wal Faizin, Mohon Maaf Lahir &amp; Batin
      </p>
    ),
  },
];

export default function HeroSection() {
  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(1); }
          50%      { opacity: 0.8; transform: scaleY(1.1); }
        }
      `}</style>

      <Section style={{ textAlign: "center", gap: 0 }}>
        {ITEMS.map((item, i) => (
          <div key={i} style={{ opacity: 0, animation: `fadeUp 0.8s ease ${item.delay} forwards` }}>
            {item.render()}
          </div>
        ))}

        {/* Scroll cue */}
        <div style={{ marginTop: "3rem", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0, animation: "fadeUp 0.8s ease 1.8s forwards" }}>
          <span style={{ fontSize: "0.68rem", letterSpacing: 3, color: "rgba(200,149,42,0.5)", textTransform: "uppercase" }}>
            ada pesan untukmu
          </span>
          <div style={{ width: 1, height: 50, background: `linear-gradient(to bottom, ${GOLD}, transparent)`, animation: "scrollPulse 2s ease-in-out infinite" }} />
        </div>
      </Section>
    </>
  );
}
