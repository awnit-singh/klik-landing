const cards = [
  {
    border: "var(--blue-500)",
    icon: "ph-fill ph-hourglass",
    title: "Finite experiences",
    body: "Each figurine plays one finite story. No infinite scroll and no autoplay to bypass a child's natural stop signal.",
  },
  {
    border: "var(--green-500)",
    icon: "ph-fill ph-hand-pointing",
    title: "Child-led play",
    body: "Built for little hands. Kids choose and play their own content without navigating a single menu.",
  },
  {
    border: "var(--yellow-500)",
    icon: "ph-fill ph-heart",
    title: "Parent peace of mind",
    body: "Parents curate the available figurines. No complex controls, no ads, nothing to bypass.",
  },
];

export default function Why() {
  return (
    <section id="why" style={{ padding: "96px 7vw", textAlign: "center" }}>
      <h2
        className="klik-h2"
        style={{
          fontFamily: "var(--font-display)",
          color: "var(--coral-500)",
          fontSize: 52,
          margin: 0,
        }}
      >
        The screen time battle is exhausting
      </h2>
      <p
        style={{
          fontFamily: "var(--font-display)",
          color: "var(--green-500)",
          fontSize: 28,
          margin: "8px 0 60px",
        }}
      >
        Klik gives families a kinder way to play
      </p>
      <div
        className="klik-grid-3"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 30,
          maxWidth: 1080,
          margin: "0 auto",
        }}
      >
        {cards.map((c) => (
          <div
            key={c.title}
            className="fcard"
            style={{
              background: "#fff",
              border: `2px solid ${c.border}`,
              borderRadius: 6,
              padding: "34px 28px",
              textAlign: "left",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <i
              className={c.icon}
              style={{ color: "var(--coral-500)", fontSize: 46 }}
            />
            <h3
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--ink-900)",
                fontSize: 27,
                margin: "18px 0 10px",
              }}
            >
              {c.title}
            </h3>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.55,
                color: "var(--ink-500)",
                margin: 0,
              }}
            >
              {c.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
