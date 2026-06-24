// The signature coral speech-bubble testimonial (with a rotated tail).
export default function Testimonial() {
  return (
    <section
      style={{
        padding: "96px 7vw",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div style={{ position: "relative", maxWidth: 620, width: "100%" }}>
        <div
          style={{
            background: "#fff",
            border: "2px solid var(--coral-500)",
            borderRadius: 6,
            padding: "48px 44px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--coral-500)",
              fontSize: 38,
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            &ldquo;Awi chachu is the best.&rdquo;
          </p>
          <p
            style={{
              margin: "26px 0 0",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: ".04em",
              textTransform: "uppercase",
              color: "var(--ink-500)",
            }}
          >
            — Nivaaj, Chief Product Tester &amp; my nephew (age 3)
          </p>
        </div>
        {/* speech-bubble tail */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 48,
            bottom: -13,
            width: 24,
            height: 24,
            background: "#fff",
            borderRight: "2px solid var(--coral-500)",
            borderBottom: "2px solid var(--coral-500)",
            transform: "rotate(45deg)",
          }}
        />
      </div>
    </section>
  );
}
