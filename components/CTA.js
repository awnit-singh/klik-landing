export default function CTA() {
  return (
    <section style={{ position: "relative", padding: "30px 7vw 110px" }}>
      <div
        style={{
          position: "relative",
          maxWidth: 1080,
          margin: "0 auto",
          background: "var(--coral-500)",
          borderRadius: 24,
          padding: "72px 56px",
          textAlign: "center",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            width: 240,
            height: 220,
            background: "rgba(255,255,255,.10)",
            borderRadius: "42% 58% 63% 37% / 48% 42% 58% 52%",
            right: -50,
            top: -40,
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            width: 200,
            height: 190,
            background: "rgba(255,255,255,.10)",
            borderRadius: "55% 45% 38% 62% / 52% 58% 42% 48%",
            left: -40,
            bottom: -50,
          }}
        />
        <h2
          className="klik-cta-title"
          style={{
            fontFamily: "var(--font-display)",
            color: "#fff",
            fontSize: 56,
            margin: 0,
            position: "relative",
          }}
        >
          Bring back tactile joy to the living room
        </h2>
        <p
          style={{
            color: "#FFE6D9",
            fontSize: 19,
            lineHeight: 1.5,
            maxWidth: 560,
            margin: "18px auto 34px",
            position: "relative",
          }}
        >
          Reserve your Klik console today. Ships with a starter set of figurines
          and our curation app.
        </p>
        <div
          style={{
            display: "flex",
            gap: 14,
            justifyContent: "center",
            position: "relative",
            flexWrap: "wrap",
          }}
        >
          <button
            className="btnp"
            style={{
              fontSize: 18,
              background: "#fff",
              color: "var(--coral-500)",
              border: "2px solid #fff",
              borderRadius: 999,
              padding: "15px 36px",
            }}
          >
            Pre-order — $100
          </button>
          <button
            className="btnp"
            style={{
              fontSize: 18,
              background: "transparent",
              color: "#fff",
              border: "2px solid #fff",
              borderRadius: 999,
              padding: "15px 30px",
            }}
          >
            Join the waitlist
          </button>
        </div>
      </div>
    </section>
  );
}
