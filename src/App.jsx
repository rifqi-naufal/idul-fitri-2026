import { useRef, useEffect } from "react";
import { NAVY } from "./constants";

// Hooks
import { useFireworks } from "./hooks/useFireworks";

// Background
import Starfield from "./components/background/Starfield";
import Particles from "./components/background/Particles";
import Moon from "./components/background/Moon";
import Lantern from "./components/background/Lantern";
import Mosque from "./components/background/Mosque";

// Sections
import HeroSection from "./components/sections/HeroSection";
import LetterSection from "./components/sections/LetterSection";
import HugSection from "./components/sections/HugSection";
import THRTicketSection from "./components/sections/THRTicketSection";

export default function App() {
  const fwCanvasRef = useRef(null);
  const { launch } = useFireworks(fwCanvasRef);

  // Fireworks on first load
  useEffect(() => {
    const t = setTimeout(() => launch(5), 1200);
    return () => clearTimeout(t);
  }, [launch]);

  return (
    <div
      style={{
        background: NAVY,
        minHeight: "100vh",
        color: "#fff",
        overflowX: "hidden",
      }}
    >
      {/* ── Global styles ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Lato:wght@300;400&display=swap');
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        ::-webkit-scrollbar       { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0e1a; }
        ::-webkit-scrollbar-thumb { background: #c8952a; border-radius: 2px; }
      `}</style>

      {/* ── Background layer ── */}
      <Starfield />
      <Particles />
      <Moon />
      <Lantern
        style={{ top: 80, left: 20 }}
        color="#cc3c18"
        size={44}
        delay="0s"
      />
      <Lantern
        style={{ top: 150, right: 30 }}
        color="#c8952a"
        size={36}
        delay="0.8s"
      />
      <Lantern
        style={{ top: 280, left: 55 }}
        color="#0e7a50"
        size={28}
        delay="0.4s"
      />
      <Lantern
        style={{ top: 110, left: "42%" }}
        color="#d4401a"
        size={22}
        delay="1.2s"
      />
      <Mosque />

      {/* ── Fireworks canvas ── */}
      <canvas
        ref={fwCanvasRef}
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 100,
        }}
      />

      {/* ── Page sections ── */}
      <HeroSection />
      <LetterSection />
      <HugSection onHug={() => launch(6)} />
      <THRTicketSection />

      {/* ── Footer ── */}
      <footer
        style={{
          position: "relative",
          zIndex: 3,
          textAlign: "center",
          padding: "1.5rem",
          fontSize: "0.68rem",
          color: "rgba(200,149,42,0.3)",
          letterSpacing: 2,
          fontFamily: "'Lato',sans-serif",
        }}
      >
        ✦ &nbsp; Dibuat dengan cinta &nbsp; · &nbsp; Idul Fitri 1447 H &nbsp; ✦
      </footer>
    </div>
  );
}
