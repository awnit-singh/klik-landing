import { figurines } from "./data";

export default function Figurines() {
  return (
    <section
      id="library"
      style={{ padding: "40px 7vw 96px", textAlign: "center" }}
    >
      <h2
        className="klik-h2"
        style={{
          fontFamily: "var(--font-display)",
          color: "var(--coral-500)",
          fontSize: 48,
          margin: "0 0 8px",
        }}
      >
        A growing figurine collection
      </h2>
      <p
        style={{
          fontFamily: "var(--font-display)",
          color: "var(--green-500)",
          fontSize: 26,
          margin: "0 0 48px",
        }}
      >
        Safe, bounded stories — curated by you
      </p>
      <div
        className="klik-grid-4"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 24,
          maxWidth: 1080,
          margin: "0 auto",
        }}
      >
        {figurines.map((c) => (
          <div
            key={c.title}
            className="fcard"
            style={{
              background: "#fff",
              border: "2px solid var(--blue-500)",
              borderRadius: 6,
              padding: 0,
              overflow: "hidden",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <div
              style={{
                height: 130,
                background:
                  "repeating-linear-gradient(135deg,#FBF1D6,#FBF1D6 12px,#FFF4D6 12px,#FFF4D6 24px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <i
                className={c.icon}
                style={{ color: "var(--coral-500)", fontSize: 40 }}
              />
            </div>
            <div style={{ padding: "18px 16px", textAlign: "left" }}>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--ink-900)",
                  fontSize: 22,
                }}
              >
                {c.title}
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: "var(--ink-500)",
                  marginTop: 2,
                }}
              >
                {c.meta}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
