# CentureLead AI: front-end (public files)

`live/` is a snapshot of the publicly served front-end of https://app.centuretech.in, taken 28 Nov 2026:

| File | What it is |
|---|---|
| `index.html` | Sign-up / sign-in and the full app (single file, one `<style>` block, inline scripts) |
| `product.html` | Product page |
| `pricing.html` | Pricing page |
| `acq.js` | Acquisition (UTM) tracking |
| `ga.js` | Google Analytics loader |
| `brand/` | Icons |

The server-side code (API, database, integrations) is **not** in this repository.
Design changes here are CSS/markup only and must not change any `id`, `name`, form field or script.
