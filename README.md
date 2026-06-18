# Cafe de Fleur — Lowcountry Coffee House

A beautiful, fully responsive marketing website for a neighborhood coffee shop in
historic downtown Summerville, SC. Inspired by Cafe de Fleur and revamped with a
refreshed **Southern / Charleston Lowcountry** identity — haint-blue and
Charleston-green accents, palmetto motifs, sweet-tea and front-porch hospitality.

**Static, zero build step, no external image assets** — all art is inline SVG/CSS,
so it renders identically online or offline. The only network dependency is Google
Fonts, which degrades gracefully to system fonts.

## Pages

| File | Page |
|------|------|
| `index.html` | Home — hero, Lowcountry strip, offerings, menu highlights, about, location, testimonials, order CTA |
| `menu.html`  | Full menu — espresso, signature & seasonal, coffee bar, tea & Lowcountry sips, Saffron Bakery pastries, quick bites |
| `about.html` | Our Story — woman-owned, Charleston voice, values |
| `visit.html` | Visit & Order — location, hours (today highlighted), order channels, catering, FAQ, weekly waitlist |
| `styles.css` | Full design system (no framework) |
| `script.js`  | Sticky nav, mobile menu, scroll reveals, hours highlight, waitlist validation |

## Run locally

```bash
# from this folder
python3 -m http.server 8080
# then open http://localhost:8080
```

Or just open `index.html` in a browser.

## Deploy

This is a plain static site — it works on any static host:

- **GitHub Pages:** Settings → Pages → Branch `main` / root → Save.
- **Vercel:** Import the repo at vercel.com. `vercel.json` already configures a
  static deploy (no build). Or run `vercel deploy`.
- **Netlify / Cloudflare Pages:** drag-and-drop this folder, or connect the repo
  (no build command, publish directory = root).

## Customize before launch

All copy, hours, address, phone, and prices are **placeholders** — swap in the real
business details. Point the "Order Now" / "Start an Online Order" buttons at your
ordering provider (Toast, Square, Clover, etc.), and wire the waitlist form in
`script.js` to your email service (Mailchimp, ConvertKit, a serverless endpoint).
Colors and fonts live in the `:root` block of `styles.css`.
