import { useRef, useCallback, useEffect } from "react";

const FW_COLORS = [
  "#f5d06e", "#ffd700", "#c8952a",
  "#ff6b9d", "#a8e063", "#89f7fe",
  "#fff",    "#ffb347",
];

function randomColor() {
  return FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
}

export function useFireworks(canvasRef) {
  const particlesRef = useRef([]);
  const rafRef       = useRef(null);
  const runningRef   = useRef(false);

  // Resize canvas to match viewport
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [canvasRef]);

  const animate = useCallback(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");

    ctx.clearRect(0, 0, c.width, c.height);
    particlesRef.current = particlesRef.current.filter((p) => p.a > 0.02);

    particlesRef.current.forEach((p) => {
      p.x  += p.vx;
      p.y  += p.vy;
      p.vy += 0.06;   // gravity
      p.a  -= 0.018;  // fade
      ctx.globalAlpha = p.a;
      ctx.fillStyle   = p.col;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;

    if (particlesRef.current.length) {
      rafRef.current = requestAnimationFrame(animate);
    } else {
      runningRef.current = false;
    }
  }, [canvasRef]);

  const launch = useCallback(
    (count = 6) => {
      const c = canvasRef.current;
      if (!c) return;

      let i = 0;
      const iv = setInterval(() => {
        const n = 55 + Math.floor(Math.random() * 20);
        const x = Math.random() * c.width  * 0.7 + c.width  * 0.15;
        const y = Math.random() * c.height * 0.5 + 60;

        for (let j = 0; j < n; j++) {
          const angle = ((Math.PI * 2) / n) * j + Math.random() * 0.3;
          const spd   = Math.random() * 5 + 1.5;
          particlesRef.current.push({
            x, y,
            vx:  Math.cos(angle) * spd,
            vy:  Math.sin(angle) * spd,
            a:   1,
            col: randomColor(),
            r:   Math.random() * 2.5 + 0.8,
          });
        }

        if (++i >= count) clearInterval(iv);
      }, 320);

      if (!runningRef.current) {
        runningRef.current = true;
        animate();
      }
    },
    [animate, canvasRef]
  );

  return { launch };
}
