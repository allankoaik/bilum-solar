# Design reference: solarretailers.com.au

Measured on 2026-12-08 at a 1440x900 desktop viewport (Playwright, computed styles + DOM).
This is a study of the *visual system* only. The landing page in this folder uses its own
fictional brand, copy, logo and colours, and doesn't reuse any of the site's text or images.

## 1. Colour

The site defines its tokens as CSS custom properties on `:root`.

| Role | Hex | Where |
|---|---|---|
| Page background ("paper") | `#fffdf6` | `body`, header, plain sections |
| Surface alt ("cream") | `#fff6e0` | hero band, alternating sections, text on dark |
| Cream border | `#f1e3bc` | 1px rules between cream and paper sections |
| Card | `#ffffff` | cards, quote form |
| Ink (text, dark bands) | `#1a2330` | headings, body text, stats band, footer, CTA panel |
| Muted text | `#5b6b7f` | lead paragraphs, card copy, eyebrows |
| Primary accent | `#f26b3a` | pill buttons, step numbers, logo, decorative sun |
| Primary on accent | `#1a2330` | button text is **ink, not white**, on orange |
| Accent dark | `#8a3210` | small category labels on cards |
| Green (accreditation) | `#136843` / `#2fb67c`, bg `#c9eedd` | trust badges, ticks |
| Blue (accreditation) | `#17618a` | second badge type |
| Border | `#1a2330` at 14% alpha | hairlines, card rings |
| Input border | `#1a2330` at 22% alpha | text inputs |
| Focus ring | `#3aa8e0` | `--ring` |

Overall feel: warm off-white paper, cream bands, one hot accent, deep navy-ink for contrast
blocks. Only one saturated colour on the page.

## 2. Typography

- **Family:** Inter (400, 500, 600, 700, 800), fallback `"Helvetica Neue", Arial, system-ui`.
- **Base:** 16px / 24px (1.5), colour ink.

| Element | Size | Weight | Line height | Letter spacing |
|---|---|---|---|---|
| H1 (hero) | 70.4px (4.4rem) | 800 | 71.8px (1.02) | -2.1px (-0.03em) |
| H2 section | 35.2px (2.2rem), `clamp(1.6rem, 3vw, 2.2rem)` | 800 | 1.5 | -0.88px (-0.025em) |
| H2 on dark band | 41.6px (2.6rem), `clamp(1.8rem, 3.6vw, 2.6rem)` | 800 | 1.25 | -0.025em |
| H3 card title | 20px | 800 | 28px | -0.5px |
| Lead paragraph | 18px | 400 | 28px | normal |
| Body / card copy | 16px | 400 | 24px | normal |
| Nav link | 16px | 600 | 24px | normal |
| Button | 15.2–16px | 700 | 1.2–1.5 | normal |
| Eyebrow label | 12px | 700 | 18px | 1.2px (0.1em), uppercase |
| Stat numbers | ~41.6px | 800 | tight | -0.025em |

Headings are heavy (800) and tightly tracked; everything else is calm. Body copy in muted slate.

## 3. Spacing, radius, shadow

- **Container:** `max-width: 1180px` with `32px` side padding, so content is 1116px wide, starting at x=154 on a 1440 screen.
- **Section padding:** 56–64px top/bottom on light sections (`py-14`/`py-16`), 80px on the dark stats band.
- **Hero band:** ~916px tall; H1 starts ~80px under the header.
- **Gaps:** 30–32px between cards in a 3-column grid; 40px under section headings.
- **Radius:** cards and the quote form `24px`; selectable tiles `14px`; inputs `12px`; buttons and search `999px` (full pill); badges ~6px.
- **Shadows:** almost none. Cards use a 1px ring (`0 0 0 1px` ink at 10%). The quote form adds one soft drop: `0 18px 50px -24px rgb(26 35 48 / .35)`.
- **Buttons:** pill, `2px solid` ink border, accent fill, ink text, padding ~11px 19–28px, min-height 44–50px. Secondary button = ink fill + cream text.

## 4. Layout, section by section

1. **Utility bar:** 38px ink strip, one right-aligned link in cream.
2. **Header (sticky, 77px):** logo left, 6 nav items (600 weight, chevron dropdowns, mega-menus in 3 columns), round accent search button, pill CTA right. Paper background, 1px bottom border.
3. **Hero (cream):** 2 columns. Left ~540px: eyebrow with a small 3-stripe mark, giant 4-line H1, 18px lead, a 2x2 tick checklist, then a small text link with an arrow. Right 520px: white quote card (24px radius) with a 2x2 grid of checkbox tiles (icon + label), a postcode field and pill submit button. Behind the card: a large striped half-sun, partly cropped off the right edge.
4. **Icon stats row:** 4 columns of illustrated icons + numbers along the bottom of the hero.
5. **How it works (paper):** eyebrow + H2 with a decorative rule running to the right edge (thin ink line ending in accent stripes). 3 cards in a row, each a numbered accent circle, H3 and muted copy.
6. **Search band (cream):** eyebrow, H2, lead, full-pill search input and chip filters.
7. **Map (paper):** H2 + lead left, ink pill button right, full-width bordered map.
8. **Featured cards:** profile card with logo, name, "featured" tag, location, green/blue accreditation badges, cream service chips, then "View profile →" link.
9. **Dark stats band (ink):** H2 + paragraph on the left (~450px), 4 stat columns on the right, each with a round cream icon, a big number and a small label. Faint sun graphic in the corner.
10. **Location links (cream):** columns of text links.
11. **Guides (paper):** H2 + "View all" link, prev/next round buttons, 3 article cards (photo top, accent-dark uppercase category, H3, 3-line clamp, date).
12. **CTA panel:** ink rounded panel (24px radius) inside the container, cream H2 left, accent pill button right.
13. **Footer (ink):** logo + short about text in the left column, 3 link columns (headings are small uppercase cream-muted eyebrows with the stripe mark, links 600 weight), bottom row with acknowledgement text, copyright and legal links. Faint sun graphic bottom right.

## 5. Signature details worth keeping (in my own form)

- Eyebrow label with a tiny stripe mark before it.
- H2 followed by a hairline that runs out to the container edge, ending in the accent colour.
- Ink text on the accent button (better contrast than white on orange).
- Alternating paper / cream / ink bands to pace the page.
- One big, warm, abstract sun shape as the only "illustration" in the hero.

## 6. Accessibility notes from the reference

- Skip link present ("Skip to content").
- Ink on accent: about 5.9:1. Muted `#5b6b7f` on cream: about 5:1. Both pass AA.
- 12px uppercase eyebrows are small; keep them short and never the only label.
