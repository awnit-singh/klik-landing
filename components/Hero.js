export default function Hero() {
  return (
    <header
      style={{
        position: "relative",
        padding: "90px 7vw 110px",
        overflow: "hidden",
      }}
    >
      {/* floating organic blobs */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: 440,
          height: 380,
          background: "var(--green-100)",
          borderRadius: "42% 58% 63% 37% / 48% 42% 58% 52%",
          right: -90,
          top: -80,
          animation: "floaty 9s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: 360,
          height: 320,
          background: "var(--coral-100)",
          borderRadius: "55% 45% 38% 62% / 52% 58% 42% 48%",
          left: -120,
          bottom: -120,
          animation: "floaty 11s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: 160,
          top: 120,
          width: 160,
          height: 160,
          border: "3px solid var(--blue-500)",
          borderRadius: "50%",
          opacity: 0.55,
          animation: "floaty 7s ease-in-out infinite",
        }}
      />

      <div
        className="reveal"
        style={{ position: "relative", maxWidth: 660 }}
      >
        <div
          style={{
            display: "inline-block",
            fontWeight: 700,
            fontSize: 13,
            letterSpacing: ".08em",
            textTransform: "uppercase",
            color: "var(--green-500)",
            background: "var(--green-100)",
            padding: "6px 14px",
            borderRadius: 999,
            marginBottom: 26,
          }}
        >
          Now taking pre-orders
        </div>
        <h1
          className="klik-hero-title"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--coral-500)",
            fontSize: 84,
            lineHeight: 1.02,
            margin: 0,
          }}
        >
          Tangible media for the digital generation.
        </h1>
        <p
          style={{
            fontSize: 21,
            lineHeight: 1.55,
            color: "var(--ink-700)",
            maxWidth: 540,
            margin: "26px 0 0",
          }}
        >
          A physical media player that gives kids autonomy and parents peace of
          mind. When the story ends, the show ends — no infinite scroll, no
          meltdowns, no arguments.
        </p>
        <div
          style={{
            display: "flex",
            gap: 16,
            alignItems: "center",
            marginTop: 38,
            flexWrap: "wrap",
          }}
        >
          <button
            className="btnp"
            style={{
              fontSize: 18,
              background: "var(--coral-500)",
              color: "#fff",
              border: "2px solid var(--coral-500)",
              borderRadius: 999,
              padding: "15px 34px",
            }}
          >
            Pre-order the console
          </button>
          <button
            className="btnp"
            style={{
              fontSize: 18,
              background: "transparent",
              color: "var(--coral-500)",
              border: "2px solid var(--coral-500)",
              borderRadius: 999,
              padding: "15px 30px",
            }}
          >
            Watch the film
          </button>
        </div>
        <div
          style={{
            display: "flex",
            gap: 8,
            alignItems: "center",
            marginTop: 26,
            color: "var(--ink-500)",
            fontSize: 15,
            fontWeight: 600,
          }}
        >
          <i
            className="ph-fill ph-shield-check"
            style={{ color: "var(--green-500)", fontSize: 20 }}
          />
          No ads · No algorithms · No data collection
        </div>
      </div>

      {/* product placeholder */}
      <div
        className="reveal"
        style={{ position: "relative", margin: "64px auto 0", maxWidth: 920 }}
      >
        <div
          style={{
            position: "relative",
            height: 340,
            background:
              "repeating-linear-gradient(135deg,#FBF1D6,#FBF1D6 14px,#FFF4D6 14px,#FFF4D6 28px)",
            border: "2px solid var(--coral-500)",
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontFamily: "ui-monospace,monospace",
              fontSize: 14,
              color: "#B07A55",
              letterSpacing: ".04em",
            }}
          >
            [ hero product shot — the Klik console + NFC figurines ]
          </span>
        </div>
      </div>
    </header>
  );
}
