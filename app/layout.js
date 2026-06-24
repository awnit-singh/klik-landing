import "./globals.css";

export const metadata = {
  title: "Klik — Tangible media for the digital generation",
  description:
    "A physical media player that gives kids autonomy and parents peace of mind. Tap an NFC figurine on the console and a finite story begins — no infinite scroll, no algorithms, no data collection.",
  openGraph: {
    title: "Klik — Tangible media for the digital generation",
    description:
      "A physical media player that gives kids autonomy and parents peace of mind.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFF9E6",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Nunito:ital,wght@0,400;0,600;0,700;0,800;1,400&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/fill/style.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
