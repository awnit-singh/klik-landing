const steps = [
  {
    n: "1",
    bg: "var(--coral-500)",
    title: "Curate the library",
    body: "Pick the figurines you trust. Each one is a finite, bounded experience you've approved.",
  },
  {
    n: "2",
    bg: "var(--green-500)",
    title: "Klik it in",
    body: "Your child taps a figurine on the console and the story begins. Tactile, satisfying, theirs.",
  },
  {
    n: "3",
    bg: "var(--blue-500)",
    title: "When it ends, it ends",
    body: "The show finishes on its own. No negotiation, no tantrum — the boundary is physical.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      style={{
        position: "relative",
        padding: "96px 7vw",
        background: "var(--cream-200)",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: 300,
          height: 280,
          background: "var(--coral-100)",
          borderRadius: "55% 45% 38% 62% / 52% 58% 42% 48%",
          right: -90,
          top: 40,
          opacity: 0.7,
        }}
      />
      <h2
        className="klik-h2"
        style={{
          fontFamily: "var(--font-display)",
          color: "var(--coral-500)",
          fontSize: 52,
          margin: "0 0 60px",
          textAlign: "center",
          position: "relative",
        }}
      >
        How Klik works
      </h2>
      <div
        className="klik-grid-3"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 48,
          maxWidth: 1040,
          margin: "0 auto",
          position: "relative",
        }}
      >
        {steps.map((s) => (
          <div key={s.n} style={{ textAlign: "center" }}>
            <div
              style={{
                width: 70,
                height: 70,
                margin: "0 auto",
                background: s.bg,
                color: "#fff",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-display)",
                fontSize: 34,
              }}
            >
              {s.n}
            </div>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--ink-900)",
                fontSize: 26,
                margin: "20px 0 8px",
              }}
            >
              {s.title}
            </h3>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.5,
                color: "var(--ink-500)",
                margin: 0,
              }}
            >
              {s.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
