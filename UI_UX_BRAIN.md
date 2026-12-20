# SAGAR SOLVES — UI/UX Visual Brain (Kora System)

> **Single Source of Truth** modeled pixel-for-pixel on **Kora (`https://kora.framer.media/`)** for `sagarsolves.pages.dev`.

---

## 1. Color System (Exact Kora Palette)

| Token / Role | Hex / RGB | Usage |
| :--- | :--- | :--- |
| **Warm Ivory Canvas** | `#FCFCFA` (`rgb(252, 252, 250)`) | Main page background, floating nav pill, case card, footer inner card |
| **Soft Stone Surface** | `#F4F3EE` | Secondary cards, Before card, FAQ rows, feature tags |
| **Mint Emerald Accent** | `#5DC39B` (`rgb(93, 195, 155)`) | Primary CTA buttons, progress/bar highlights, footer frame & oversized wordmark |
| **Charcoal Dark** | `#242424` (`rgb(36, 36, 36)`) | Primary text ink, dark Pricing section, dark After card, top-right CTA pill |
| **Muted Charcoal** | `#616161` (`rgb(97, 97, 97)`) | Secondary copy, subtitles, metadata |
| **Hero Cream White** | `#FFFFFA` (`rgb(255, 255, 250)`) | Hero headline & text over atmospheric/dark surfaces |

---

## 2. Typography (`Manrope`)
- **Primary Font:** `Manrope` (`400`, `500`, `600`, `700`) via Google Fonts.
- **Scale:**
  - Hero `H1` / Statement `H2`: `80px` (`400` weight, `-0.03em` tracking, `1.05` line-height)
  - Section Display (`Components.`, `FAQ`): `96px–120px` (`400` weight, `-0.04em` tracking)
  - Sub-headings (`Before / After`, `Pricing`): `40px–45px` (`400` weight, `-0.025em` tracking)
  - Card Titles: `28px–30px` (`500` weight)
  - Body & Controls: `14px–16px` (`400` / `500` weight)

---

## 3. Navigation & Layout Rules
- **Kora Split Header (`Navbar.tsx`):**
  - Left floating white pill (`#FCFCFA`): Brand mark + `Sagar Solves`, `Home`, `UI Kit`, `Links`, `Studio`.
  - Right floating dark pill (`#242424`): `Get UI Kit` + Sagar's avatar.
- **Zero AI Slop:** No spinning windmills/worms, no fake rotary dials, no fake 3-person agency team, no pulsing status dots, no generic agency FAQs.
