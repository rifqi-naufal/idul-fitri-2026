import { useEffect } from "react";

export function useStarfield(canvasRef) {
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;

    const ctx = c.getContext("2d");
    let stars = [];
    let raf;

    const resize = () => {
      c.width  = window.innerWidth;
      c.height = window.innerHeight;
      stars = Array.from({ length: 130 }, () => ({
        x:  Math.random() * c.width,
        y:  Math.random() * c.height * 0.88,
        r:  Math.random() * 1.6 + 0.3,
        a:  Math.random(),
        da: (Math.random() * 0.008 + 0.002) * (Math.random() > 0.5 ? 1 : -1),
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      stars.forEach((s) => {
        s.a = Math.max(0.08, Math.min(1, s.a + s.da));
        if (s.a <= 0.08 || s.a >= 1) s.da *= -1;
        ctx.globalAlpha = s.a;
        ctx.fillStyle   = "#fff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [canvasRef]);
}
