import { useRef } from "react";
import { useStarfield } from "../../hooks/useStarfield";

export default function Starfield() {
  const ref = useRef(null);
  useStarfield(ref);

  return (
    <canvas
      ref={ref}
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
    />
  );
}
