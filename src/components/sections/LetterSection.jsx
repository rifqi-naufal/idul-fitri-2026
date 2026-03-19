import { GOLD, GOLD_LIGHT } from "../../constants";
import { Section, SectionLabel, GoldDivider } from "../ui";

export default function LetterSection() {
  return (
    <Section>
      <SectionLabel>✦ sepucuk surat ✦</SectionLabel>

      <div
        style={{
          background:
            "linear-gradient(150deg, rgba(26,16,48,0.95) 0%, rgba(14,24,40,0.98) 100%)",
          border: "1px solid rgba(200,149,42,0.3)",
          borderRadius: 20,
          maxWidth: 580,
          width: "100%",
          padding: "clamp(1.6rem,5vw,3rem) clamp(1.2rem,5vw,2.5rem)",
          position: "relative",
          boxShadow:
            "0 0 60px rgba(200,149,42,0.08), inset 0 0 40px rgba(200,149,42,0.03)",
        }}
      >
        {/* Corner ornaments */}
        <span
          style={{
            position: "absolute",
            top: 16,
            left: 20,
            color: "rgba(200,149,42,0.35)",
            fontSize: "1.2rem",
          }}
        >
          ✦
        </span>
        <span
          style={{
            position: "absolute",
            bottom: 16,
            right: 20,
            color: "rgba(200,149,42,0.35)",
            fontSize: "1.2rem",
          }}
        >
          ✦
        </span>

        {/* Ornament row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: "1.8rem",
          }}
        >
          <div
            style={{
              flex: 1,
              height: 1,
              background:
                "linear-gradient(90deg,  transparent, rgba(200,149,42,0.4))",
            }}
          />
          <span style={{ fontSize: "1.4rem", color: GOLD }}>☽</span>
          <div
            style={{
              flex: 1,
              height: 1,
              background:
                "linear-gradient(270deg, transparent, rgba(200,149,42,0.4))",
            }}
          />
        </div>

        {/* Salutation */}
        <p
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: "1rem",
            color: GOLD_LIGHT,
            fontStyle: "italic",
            textAlign: "center",
            marginBottom: "1.4rem",
          }}
        >
          For My Beautiful Girl (MBG) 😘😘😘,
        </p>

        {/* Body */}
        <div
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: "clamp(1.05rem,2.5vw,1.2rem)",
            lineHeight: 2,
            color: "rgba(255,255,255,0.88)",
            textAlign: "center",
            marginBottom: "1.4rem",
          }}
        >
          Di antara doa dan takbir yang menggema, ada namamu yang
          <br />
          selalu kusebut.
          <br />
          Mohon maaf lahir &amp; batin, sayang. 🌙
          <br />
          Semoga di tahun berikutnya bisa ngerayain
          <br />
          di satu atap ya cantik 💛
        </div>

        <GoldDivider />
      </div>
    </Section>
  );
}
