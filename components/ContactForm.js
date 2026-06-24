"use client";

import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldWrap = { display: "flex", flexDirection: "column", gap: 7 };
const labelStyle = {
  fontSize: 15,
  fontWeight: 700,
  color: "var(--ink-700)",
};
const errorStyle = {
  fontSize: 13.5,
  fontWeight: 600,
  color: "var(--coral-600)",
};

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [serverError, setServerError] = useState("");

  function update(field) {
    return (e) => {
      const value = e.target.value;
      setForm((f) => ({ ...f, [field]: value }));
      if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    };
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(form.email.trim()))
      next.email = "That doesn’t look like a valid email address.";
    if (!form.message.trim()) next.message = "Please write your message.";
    return next;
  }

  async function onSubmit(e) {
    e.preventDefault();
    setServerError("");
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setServerError(err.message || "Something went wrong. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div style={{ textAlign: "center", padding: "12px 0" }}>
        <div
          aria-hidden="true"
          style={{
            width: 64,
            height: 64,
            margin: "0 auto 18px",
            borderRadius: "var(--radius-pill)",
            background: "var(--green-100)",
            color: "var(--green-500)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 34,
          }}
        >
          <i className="ph-fill ph-check-circle" />
        </div>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--coral-500)",
            fontSize: 30,
            margin: "0 0 8px",
          }}
        >
          Message sent!
        </h2>
        <p style={{ color: "var(--ink-500)", fontSize: 16, margin: "0 0 24px" }}>
          Thanks for reaching out — we’ll get back to you soon.
        </p>
        <button
          type="button"
          className="btnp"
          onClick={() => setStatus("idle")}
          style={{
            fontSize: 16,
            background: "transparent",
            color: "var(--coral-500)",
            border: "2px solid var(--coral-500)",
            borderRadius: "var(--radius-pill)",
            padding: "11px 28px",
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} noValidate style={{ display: "grid", gap: 20 }}>
      <div style={fieldWrap}>
        <label htmlFor="name" style={labelStyle}>
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          value={form.name}
          onChange={update("name")}
          aria-invalid={errors.name ? "true" : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={`kf-input${errors.name ? " kf-input--error" : ""}`}
        />
        {errors.name && (
          <span id="name-error" style={errorStyle}>
            {errors.name}
          </span>
        )}
      </div>

      <div style={fieldWrap}>
        <label htmlFor="email" style={labelStyle}>
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={update("email")}
          aria-invalid={errors.email ? "true" : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`kf-input${errors.email ? " kf-input--error" : ""}`}
        />
        {errors.email && (
          <span id="email-error" style={errorStyle}>
            {errors.email}
          </span>
        )}
      </div>

      <div style={fieldWrap}>
        <label htmlFor="message" style={labelStyle}>
          Your query
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="How can we help?"
          value={form.message}
          onChange={update("message")}
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`kf-input${errors.message ? " kf-input--error" : ""}`}
          style={{ resize: "vertical", minHeight: 140 }}
        />
        {errors.message && (
          <span id="message-error" style={errorStyle}>
            {errors.message}
          </span>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          style={{
            background: "var(--coral-100)",
            color: "var(--coral-600)",
            fontSize: 14.5,
            fontWeight: 600,
            borderRadius: "var(--radius-md)",
            padding: "12px 16px",
          }}
        >
          {serverError}
        </div>
      )}

      <button
        type="submit"
        className="btnp"
        disabled={sending}
        style={{
          fontSize: 18,
          background: "var(--coral-500)",
          color: "#fff",
          border: "2px solid var(--coral-500)",
          borderRadius: "var(--radius-pill)",
          padding: "15px 36px",
          opacity: sending ? 0.7 : 1,
          cursor: sending ? "default" : "pointer",
        }}
      >
        {sending ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
