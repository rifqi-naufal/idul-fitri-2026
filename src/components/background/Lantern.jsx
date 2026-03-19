/**
 * Lantern
 * Props:
 *   style       – positioning (top, left, right, bottom)
 *   color       – main body fill   (default "#cc3c18")
 *   stringColor – string & cap     (default "#c8952a")
 *   size        – width in px      (default 44)
 *   delay       – animation delay  (default "0s")
 */
export default function Lantern({
  style       = {},
  color       = "#cc3c18",
  stringColor = "#c8952a",
  size        = 44,
  delay       = "0s",
}) {
  return (
    <>
      <style>{`
        @keyframes lanternSway {
          from { transform: rotate(-6deg) translateY(0); }
          to   { transform: rotate( 6deg) translateY(-14px); }
        }
      `}</style>

      <div style={{ position: "fixed", zIndex: 2, pointerEvents: "none", ...style }}>
        <svg
          width={size}
          height={size * 1.55}
          viewBox="0 0 44 68"
          style={{
            animation:       "lanternSway 3.5s ease-in-out infinite alternate",
            animationDelay:  delay,
            transformOrigin: "top center",
          }}
        >
          {/* string */}
          <line x1="22" y1="0"  x2="22" y2="10" stroke={stringColor} strokeWidth="1.5" />
          {/* cap */}
          <rect x="16" y="10" width="12" height="8" rx="2" fill="#a07020" opacity="0.9" />
          {/* body */}
          <ellipse cx="22" cy="36" rx="16" ry="24" fill={color}               opacity="0.92" />
          {/* inner glow */}
          <ellipse cx="22" cy="36" rx="9"  ry="14" fill="rgba(255,190,60,0.22)" />
          {/* base */}
          <ellipse cx="22" cy="60" rx="12" ry="5"  fill={stringColor}          opacity="0.6" />
          {/* tassels */}
          <line x1="16" y1="62" x2="13" y2="68" stroke={stringColor} strokeWidth="1.2" />
          <line x1="28" y1="62" x2="31" y2="68" stroke={stringColor} strokeWidth="1.2" />
        </svg>
      </div>
    </>
  );
}
