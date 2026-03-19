import { GOLD } from "../../constants";

// ── Section wrapper ──────────────────────────────
export function Section({ children, style = {} }) {
  return (
    <section
      style={{
        position: "relative",
        zIndex: 3,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 1.5rem",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

// ── Small gold label (e.g. "✦ kenangan kita ✦") ──
export function SectionLabel({ children }) {
  return (
    <div
      style={{
        fontSize: "0.68rem",
        letterSpacing: "5px",
        textTransform: "uppercase",
        color: GOLD,
        marginBottom: "1.5rem",
        fontFamily: "'Lato', sans-serif",
        fontWeight: 300,
      }}
    >
      {children}
    </div>
  );
}

// ── Horizontal gold gradient divider ─────────────
export function GoldDivider({ width = 50 }) {
  return (
    <div
      style={{
        width,
        height: 1,
        background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
        margin: "1.5rem auto",
      }}
    />
  );
}
