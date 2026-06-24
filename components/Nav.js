const links = [
  { href: "#how", label: "How it works" },
  { href: "#why", label: "Why Klik" },
  { href: "#library", label: "Figurines" },
];

export default function Nav() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "20px 7vw",
        background: "rgba(255,249,230,.82)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
    >
      <a
        href="#top"
        style={{
          fontFamily: "var(--font-display)",
          color: "var(--coral-500)",
          fontSize: 38,
          lineHeight: 1,
          textDecoration: "none",
        }}
      >
        Klik
      </a>
      <div
        className="klik-nav-links"
        style={{ display: "flex", alignItems: "center", gap: 34 }}
      >
        {links.map((l) => (
          <a
            key={l.href}
            className="navlink"
            href={l.href}
            style={{
              color: "var(--ink-700)",
              fontWeight: 700,
              fontSize: 16,
            }}
          >
            {l.label}
          </a>
        ))}
        <button
          className="btnp"
          style={{
            fontSize: 16,
            background: "var(--coral-500)",
            color: "#fff",
            border: "2px solid var(--coral-500)",
            borderRadius: 999,
            padding: "11px 24px",
          }}
        >
          Pre-order
        </button>
      </div>
    </nav>
  );
}
