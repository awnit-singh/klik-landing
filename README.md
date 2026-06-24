# Klik — Landing page

A Next.js (App Router) implementation of the **Klik Landing** design exported
from Claude Design. Klik is a physical media player for kids: tap an NFC
figurine on the console and a finite, parent-curated story plays — no infinite
scroll, no algorithms, no data collection.

This recreates `project/Klik Landing.dc.html` from the design bundle one level
up. The original is a single-file HTML/CSS prototype rendered through a small
React runtime (`support.js`); here it's rebuilt as idiomatic React components
with the design language preserved pixel-for-pixel.

## Design language

Distilled into CSS custom properties in `app/globals.css` (from the bundle's
`tokens/`):

- **Surfaces** — cream canvas (`#FFF9E6`), deeper cream sections (`#FBF1D6`)
- **Accents** — coral `#F1683C` (brand/headings/CTA), green `#7CC576`,
  blue `#64B5F6`, yellow `#FBC02D`
- **Type** — *Patrick Hand* (hand-drawn display) over *Nunito* (rounded body),
  loaded from Google Fonts
- **Icons** — Phosphor (Fill) in coral, via the CDN stylesheet
- **Shapes** — floating organic blobs, 2px paper-cutout card strokes, a coral
  speech-bubble testimonial, pill buttons
- **Motion** — `floaty` blob drift and a `fadeUp` hero reveal (both disabled
  under `prefers-reduced-motion`)

## Structure

```
app/
  layout.js      root layout — fonts, Phosphor stylesheet, metadata
  page.js        composes the sections
  globals.css    design tokens, keyframes, hover/responsive rules
components/
  Nav, Hero, Why, HowItWorks, Testimonial, Figurines, CTA, Footer
  Blob.js        signature organic shape
  data.js        the figurine collection
```

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Notes on fidelity to the brief

Per the final turns of the design chat, this build:

- **omits** the "Built on real demand" stats section (the testimonial is kept,
  centered), and
- frames the product around **NFC figurines** (not cassettes) throughout — nav,
  hero, features, the "tap a figurine on the console" step, and the collection
  grid (Sleepy Fox, Conductor Bear, Coral the Whale, Builder Bunny).

Fonts and icons are substitutes the design assistant chose (Patrick Hand +
Nunito; Phosphor Fill) because the deck's original faces/glyphs weren't
embedded. Swap them here if the licensed brand assets become available.
