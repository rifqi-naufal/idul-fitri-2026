import { useState } from "react";
import { TICKET_DETAILS, TICKET_CODE, GOLD, GOLD_LIGHT } from "../../constants";
import { Section, SectionLabel } from "../ui";

// ── Confetti burst (rendered on claim) ───────────
const CONFETTI_COLORS = [
  "#f5d06e",
  "#c8952a",
  "#ff6b9d",
  "#a8e063",
  "#89f7fe",
  "#fff",
];

function Confetti() {
  return (
    <>
      {Array.from({ length: 18 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "fixed",
            left: `${Math.random() * 100}%`,
            top: "-20px",
            width: `${Math.random() * 8 + 4}px`,
            height: `${Math.random() * 14 + 6}px`,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            background:
              CONFETTI_COLORS[
                Math.floor(Math.random() * CONFETTI_COLORS.length)
              ],
            animation: `confettiFall ${Math.random() * 2 + 2}s ease ${Math.random() * 0.5}s forwards`,
            zIndex: 300,
            pointerEvents: "none",
          }}
        />
      ))}
    </>
  );
}

// ── Perforated divider ────────────────────────────
function PerforatedLine() {
  return (
    <div style={{ position: "relative", margin: "1.4rem -1.6rem" }}>
      <div
        style={{
          borderTop: "2px dashed rgba(200,149,42,0.3)",
          margin: "0 20px",
        }}
      />
      {["left", "right"].map((side) => (
        <div
          key={side}
          style={{
            position: "absolute",
            [side]: -12,
            top: "50%",
            transform: "translateY(-50%)",
            width: 24,
            height: 24,
            borderRadius: "50%",
            background: "#0a0e1a",
            border: "1.5px solid rgba(200,149,42,0.3)",
          }}
        />
      ))}
    </div>
  );
}

// ── Claimed stamp ─────────────────────────────────
function ClaimedStamp() {
  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          display: "block",
          border: "3px solid #2ecc71",
          borderRadius: 8,
          padding: "8px 24px",
          fontFamily: "'Lato',sans-serif",
          fontWeight: 700,
          fontSize: "1.1rem",
          color: "#2ecc71",
          letterSpacing: 3,
          textTransform: "uppercase",
          transform: "rotate(-6deg)",
          animation: "stampIn 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards",
          boxShadow: "0 0 0 2px rgba(46,204,113,0.2)",
          marginBottom: "0.8rem",
        }}
      >
        ✓ SUDAH DIKLAIM!
      </div>
      <div
        style={{
          fontFamily: "'Cormorant Garamond',serif",
          fontStyle: "italic",
          color: "rgba(255,255,255,0.6)",
          fontSize: "0.9rem",
        }}
      >
        Jangan lupa datang ya, aku tunggu! 🌙💛
      </div>
      <div
        style={{
          fontFamily: "'Cormorant Garamond',serif",
          fontSize: "0.85rem",
          color: "rgba(200,149,42,0.6)",
          marginTop: "0.4rem",
          fontStyle: "italic",
        }}
      >
        Kabarin dulu sebelum berangkat ya sayang ☺️
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────
export default function THRTicketSection() {
  const [claimed, setClaimed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleClaim = () => {
    setClaimed(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 4000);
  };

  return (
    <>
      <style>{`
        @keyframes ticketIn    { from{opacity:0;transform:translateY(40px) scale(.95);}to{opacity:1;transform:translateY(0) scale(1);} }
        @keyframes shimmerGold { 0%{background-position:-200% center;}100%{background-position:200% center;} }
        @keyframes stampIn     { from{opacity:0;transform:scale(2) rotate(-15deg);}to{opacity:1;transform:scale(1) rotate(-12deg);} }
        @keyframes bounce      { 0%,100%{transform:translateY(0);}50%{transform:translateY(-6px);} }
        @keyframes confettiFall{ 0%{transform:translateY(-20px) rotate(0);opacity:1;}100%{transform:translateY(100vh) rotate(720deg);opacity:0;} }
        .claim-btn:hover  { transform: scale(1.04) !important; box-shadow: 0 8px 40px rgba(200,149,42,0.6) !important; }
        .claim-btn:active { transform: scale(0.97) !important; }
      `}</style>

      <Section style={{ paddingBottom: "6rem" }}>
        <SectionLabel>✦ hadiah spesial untukmu ✦</SectionLabel>

        <p
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: "clamp(1.3rem,4vw,1.8rem)",
            color: GOLD_LIGHT,
            textAlign: "center",
            marginBottom: "0.5rem",
            fontStyle: "italic",
          }}
        >
          THR Lebaran 2026 🎁
        </p>
        <p
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: "1rem",
            color: "rgba(255,255,255,0.5)",
            textAlign: "center",
            marginBottom: "2.5rem",
          }}
        >
          ada sesuatu yang sudah aku siapkan untuk kamu
        </p>

        {/* Ticket wrapper */}
        <div
          style={{
            maxWidth: 480,
            width: "100%",
            animation: "ticketIn .8s cubic-bezier(.34,1.56,.64,1) .3s both",
            position: "relative",
          }}
        >
          {showConfetti && <Confetti />}

          {/* Card */}
          <div
            style={{
              background:
                "linear-gradient(135deg,#1a1030 0%,#0e1828 50%,#1a1030 100%)",
              border: "1.5px solid rgba(200,149,42,.45)",
              borderRadius: 20,
              overflow: "hidden",
              boxShadow: "0 20px 60px rgba(0,0,0,.5)",
            }}
          >
            {/* Gold header */}
            <div
              style={{
                background:
                  "linear-gradient(90deg,#c8952a,#f5d06e,#e8b84b,#c8952a)",
                backgroundSize: "200% 100%",
                animation: "shimmerGold 3s linear infinite",
                padding: "14px 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  color: "#1a0f00",
                }}
              >
                🎟️ TIKET THR LEBARAN
              </span>
              <span
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: "#1a0f00",
                  letterSpacing: 1,
                }}
              >
                1447 H
              </span>
            </div>

            <div style={{ padding: "1.8rem 1.6rem" }}>
              {/* Hero */}
              <div style={{ textAlign: "center", marginBottom: "1.6rem" }}>
                <div
                  style={{
                    fontSize: "3rem",
                    marginBottom: "0.5rem",
                    animation: "bounce 2s ease-in-out infinite",
                  }}
                >
                  🎁
                </div>
                <div
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: "clamp(1.1rem,3.5vw,1.4rem)",
                    color: GOLD_LIGHT,
                    fontStyle: "italic",
                    marginBottom: "0.4rem",
                  }}
                >
                  Screenshoot Ticket ini!
                </div>
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond',serif",
                    fontSize: "0.95rem",
                    color: "rgba(255,255,255,.6)",
                    lineHeight: 1.7,
                  }}
                >
                  Tunjukkan ss untuk claim thr.
                  <br />
                  <strong style={{ color: GOLD_LIGHT }}>
                    - Berlaku satu kali reedem -
                  </strong>
                </div>
              </div>

              <PerforatedLine />

              {/* Detail grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "14px 24px",
                  marginBottom: "1.4rem",
                }}
              >
                {TICKET_DETAILS.map((row) => (
                  <div key={row.label}>
                    <div
                      style={{
                        fontSize: "0.62rem",
                        letterSpacing: 2,
                        textTransform: "uppercase",
                        color: "rgba(200,149,42,.5)",
                        marginBottom: 3,
                      }}
                    >
                      {row.label}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond',serif",
                        fontSize: "0.98rem",
                        color: "#fff",
                      }}
                    >
                      {row.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Address box */}
              <div
                style={{
                  background: "rgba(200,149,42,.07)",
                  border: "1px solid rgba(200,149,42,.2)",
                  borderRadius: 12,
                  padding: "14px 16px",
                  marginBottom: "1.4rem",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "0.62rem",
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: "rgba(200,149,42,.5)",
                    marginBottom: 6,
                  }}
                >
                  📍 Lokasi Klaim THR
                </div>
                <div
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: "1rem",
                    color: GOLD_LIGHT,
                    fontStyle: "italic",
                    marginBottom: 4,
                  }}
                >
                  Rumahku yang selalu terbuka untukmu
                </div>
                <div
                  style={{
                    fontSize: "0.8rem",
                    color: "rgba(255,255,255,.5)",
                    fontFamily: "'Cormorant Garamond',serif",
                  }}
                >
                  Datang kapan saja saat Lebaran 🌙
                  <br />
                </div>
              </div>

              {/* Ticket code */}
              <div style={{ textAlign: "center", marginBottom: "1.4rem" }}>
                <div
                  style={{
                    fontSize: "0.6rem",
                    letterSpacing: 3,
                    textTransform: "uppercase",
                    color: "rgba(200,149,42,.4)",
                    marginBottom: 4,
                  }}
                >
                  Kode Tiket
                </div>
                <div
                  style={{
                    fontFamily: "monospace",
                    fontSize: "0.9rem",
                    letterSpacing: 3,
                    color: GOLD,
                    background: "rgba(200,149,42,.08)",
                    padding: "6px 16px",
                    borderRadius: 6,
                    display: "inline-block",
                    border: "1px solid rgba(200,149,42,.15)",
                  }}
                >
                  {TICKET_CODE}
                </div>
              </div>

              {/* Claim / stamp */}
              {!claimed ? (
                <button
                  className="claim-btn"
                  onClick={handleClaim}
                  style={{
                    width: "100%",
                    background: `linear-gradient(135deg, ${GOLD}, ${GOLD_LIGHT})`,
                    color: "#1a0f00",
                    border: "none",
                    padding: "14px 0",
                    borderRadius: 50,
                    fontFamily: "'Playfair Display',serif",
                    fontSize: "1.05rem",
                    fontStyle: "italic",
                    cursor: "pointer",
                    letterSpacing: "0.5px",
                    transition: "transform .2s, box-shadow .2s",
                    boxShadow: "0 4px 24px rgba(200,149,42,.35)",
                  }}
                >
                  ✨ Klaim THR Sekarang
                </button>
              ) : (
                <ClaimedStamp />
              )}
            </div>

            {/* Bottom strip */}
            <div
              style={{
                background:
                  "linear-gradient(90deg,rgba(200,149,42,.4),rgba(245,208,110,.6),rgba(200,149,42,.4))",
                height: 4,
              }}
            />
          </div>

          {/* Drop shadow */}
          <div
            style={{
              position: "absolute",
              bottom: -15,
              left: "10%",
              right: "10%",
              height: 30,
              background: "rgba(200,149,42,.08)",
              borderRadius: "50%",
              filter: "blur(10px)",
            }}
          />
        </div>
      </Section>
    </>
  );
}
