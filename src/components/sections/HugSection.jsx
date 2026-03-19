import { useState } from "react";
import { GOLD, GOLD_LIGHT } from "../../constants";
import { Section } from "../ui";

const GIFT_MESSAGES = [
  { text: "Ada sedikit kejutan kecil untukmu 🎁", hearts: ["🎁", "💛", "✨"] },
  { text: "Hadiah kecil dari hati yang besar 🎀", hearts: ["🎀", "🌙", "💛"] },
  { text: "Kecil hadiahnya, besar rasanya 🌟", hearts: ["🌟", "💛", "🎊"] },
  {
    text: "Semoga suka ya, aku pilihkan khusus 😊",
    hearts: ["💛", "🎁", "⭐"],
  },
  { text: "Ini untukmu, dengan sepenuh hati 💛", hearts: ["💛", "✨", "🌙"] },
];

export default function HugSection({ onHug }) {
  const [idx, setIdx] = useState(0);
  const [current, setCurrent] = useState(null);
  const [key, setKey] = useState(0);

  const handleClick = () => {
    setCurrent(GIFT_MESSAGES[idx % GIFT_MESSAGES.length]);
    setIdx((i) => i + 1);
    setKey((k) => k + 1);
    onHug();
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sacramento&display=swap');

        @keyframes btnPulse {
          0%,100% { box-shadow: 0 6px 28px rgba(200,149,42,0.35); }
          50%     { box-shadow: 0 6px 48px rgba(200,149,42,0.60); }
        }
        @keyframes msgIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes iconFloat {
          0%   { opacity: 0; transform: translateY(0) scale(0.8); }
          40%  { opacity: 1; transform: translateY(-10px) scale(1.2); }
          100% { opacity: 0; transform: translateY(-28px) scale(0.9); }
        }
        @keyframes giftWiggle {
          0%,100% { transform: rotate(-5deg) scale(1); }
          50%     { transform: rotate(5deg) scale(1.1); }
        }
        @keyframes ribbonPulse {
          0%,100% { opacity: 0.4; }
          50%     { opacity: 1; }
        }
        .gift-btn { transition: transform 0.2s, box-shadow 0.2s !important; }
        .gift-btn:hover  { transform: scale(1.05) !important; box-shadow: 0 10px 40px rgba(200,149,42,0.55) !important; }
        .gift-btn:active { transform: scale(0.97) !important; }
      `}</style>

      <Section style={{ textAlign: "center", gap: 0 }}>
        {/* eyebrow */}
        <div
          style={{
            fontSize: "0.62rem",
            letterSpacing: "6px",
            textTransform: "uppercase",
            color: "rgba(200,149,42,0.5)",
            fontFamily: "'Lato',sans-serif",
            fontWeight: 300,
            marginBottom: "1.6rem",
          }}
        >
          ✦ &nbsp; hadiah kecil dariku &nbsp; ✦
        </div>

        {/* animated gift icon */}
        <div
          style={{
            fontSize: "3.2rem",
            marginBottom: "1rem",
            animation: "giftWiggle 3s ease-in-out infinite",
            display: "inline-block",
            filter: "drop-shadow(0 4px 14px rgba(200,149,42,0.45))",
          }}
        >
          🎁
        </div>

        {/* title */}
        <h2
          style={{
            fontFamily: "'Sacramento',cursive",
            fontSize: "clamp(2.8rem,8vw,4rem)",
            fontWeight: 400,
            color: GOLD_LIGHT,
            lineHeight: 1.1,
            marginBottom: "0.5rem",
            textShadow: "0 0 30px rgba(245,208,110,0.25)",
            letterSpacing: "1px",
          }}
        >
          Ada Sesuatu Untukmu
        </h2>

        {/* subtitle */}
        <p
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: "clamp(0.95rem,2.5vw,1.1rem)",
            fontStyle: "italic",
            color: "rgba(255,255,255,0.45)",
            marginBottom: "0.5rem",
            letterSpacing: "0.5px",
          }}
        >
          kecil hadiahnya, tapi tulus dari hati
        </p>

        {/* ribbon divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            marginBottom: "2rem",
          }}
        >
          <div
            style={{
              width: 40,
              height: 1,
              background: `linear-gradient(90deg, transparent, ${GOLD})`,
              animation: "ribbonPulse 2s ease-in-out infinite",
            }}
          />
          <span
            style={{
              fontSize: "0.8rem",
              color: GOLD,
              animation: "ribbonPulse 2s ease-in-out infinite 0.5s",
            }}
          >
            ❧
          </span>
          <div
            style={{
              width: 40,
              height: 1,
              background: `linear-gradient(270deg, transparent, ${GOLD})`,
              animation: "ribbonPulse 2s ease-in-out infinite",
            }}
          />
        </div>

        {/* CTA button */}
        <button
          className="gift-btn"
          onClick={handleClick}
          style={{
            background: `linear-gradient(135deg, ${GOLD}, ${GOLD_LIGHT}, ${GOLD})`,
            backgroundSize: "200% 100%",
            color: "#1a0f00",
            border: "none",
            padding: "15px 44px",
            borderRadius: 50,
            fontFamily: "'Sacramento',cursive",
            fontSize: "1.5rem",
            cursor: "pointer",
            letterSpacing: "1px",
            animation: "btnPulse 2.5s ease-in-out infinite",
            boxShadow: "0 6px 28px rgba(200,149,42,0.35)",
          }}
        >
          🎀 Buka Hadiahnya
        </button>

        {/* response */}
        {current && (
          <div
            key={key}
            style={{
              marginTop: "2rem",
              minHeight: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", gap: 10 }}>
              {current.hearts.map((h, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: "1.4rem",
                    animation: "iconFloat 1.4s ease forwards",
                    animationDelay: `${i * 0.18}s`,
                    opacity: 0,
                    display: "inline-block",
                  }}
                >
                  {h}
                </span>
              ))}
            </div>
            <div
              style={{
                fontFamily: "'Sacramento',cursive",
                fontSize: "clamp(1.5rem,4vw,2rem)",
                color: GOLD_LIGHT,
                animation: "msgIn 0.6s ease forwards",
                letterSpacing: "0.5px",
                textShadow: "0 0 20px rgba(245,208,110,0.3)",
              }}
            >
              {current.text}
            </div>
          </div>
        )}
      </Section>
    </>
  );
}
