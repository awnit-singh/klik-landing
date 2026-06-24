import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact — Klik",
  description: "Get in touch with the Klik team.",
};

export default function ContactPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "var(--cream-100)",
        color: "var(--ink-700)",
        fontFamily: "var(--font-body)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <header style={{ padding: "20px 7vw" }}>
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--coral-500)",
            fontSize: 38,
            lineHeight: 1,
            textDecoration: "none",
          }}
        >
          Klik
        </Link>
      </header>

      <section
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px 7vw 80px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 560,
            background: "var(--white)",
            border: "2px solid var(--cream-200)",
            borderRadius: 24,
            boxShadow: "var(--shadow-card)",
            padding: "44px 40px",
          }}
        >
          <h1
            className="klik-h2"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--coral-500)",
              fontSize: 46,
              margin: 0,
            }}
          >
            Get in touch
          </h1>
          <p
            style={{
              color: "var(--ink-500)",
              fontSize: 17,
              lineHeight: 1.5,
              margin: "10px 0 30px",
            }}
          >
            Have a question about Klik? Drop us a note and we’ll get back to you.
          </p>

          <ContactForm />

          <div style={{ marginTop: 28 }}>
            <Link
              href="/"
              className="navlink"
              style={{ color: "var(--ink-500)", fontWeight: 700, fontSize: 15 }}
            >
              ← Back to home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
