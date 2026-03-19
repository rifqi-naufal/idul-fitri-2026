export default function Moon() {
  return (
    <>
      <style>{`
        @keyframes moonPulse {
          from { box-shadow: 0 0 30px 8px  rgba(245,208,110,0.20), 0 0  60px 20px rgba(245,208,110,0.08); }
          to   { box-shadow: 0 0 55px 18px rgba(245,208,110,0.40), 0 0 110px 40px rgba(245,208,110,0.18); }
        }
      `}</style>
      <div
        style={{
          position:     "fixed",
          top:          40,
          right:        60,
          width:        90,
          height:       90,
          borderRadius: "50%",
          background:   "radial-gradient(circle at 38% 38%, #fffbe6, #f7dc8a 40%, #e8b84b)",
          animation:    "moonPulse 5s ease-in-out infinite alternate",
          zIndex:       1,
        }}
      />
    </>
  );
}
