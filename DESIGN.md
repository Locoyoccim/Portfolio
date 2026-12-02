---
name: Graphite & Titanium Copper Edition
description: A quiet engineering spec sheet in porcelain and graphite, with copper as the one accent, that lets real product screenshots carry the proof.
colors:
  graphite: "#17191b"
  graphite-raised: "#22272a"
  gunmetal: "#292e31"
  steel: "#687277"
  slate-text: "#50595d"
  titanium: "#b8c0c2"
  concrete: "#c9c7c0"
  cement: "#e5e2db"
  porcelain: "#f3f1eb"
  white: "#ffffff"
  copper: "#b8734f"
  copper-light: "#d19a78"
  copper-deep: "#875039"
  brick: "#9b2f2a"
  brick-light: "#ec8a80"
typography:
  display:
    fontFamily: "Sora Variable, sans-serif"
    fontSize: "clamp(2.25rem, 1.58rem + 2.96vw, 4rem)"
    fontWeight: 700
    lineHeight: "1.1"
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Sora Variable, sans-serif"
    fontSize: "clamp(1.75rem, 1.42rem + 1.48vw, 2.75rem)"
    fontWeight: 700
    lineHeight: "1.1"
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Sora Variable, sans-serif"
    fontSize: "clamp(1.375rem, 1.21rem + 0.74vw, 1.875rem)"
    fontWeight: 600
    lineHeight: "1.1"
  body:
    fontFamily: "Inter Variable, sans-serif"
    fontSize: "clamp(1rem, 0.96rem + 0.19vw, 1.125rem)"
    fontWeight: 400
    lineHeight: "1.6"
  small:
    fontFamily: "Inter Variable, sans-serif"
    fontSize: "clamp(0.875rem, 0.85rem + 0.1vw, 0.9375rem)"
    fontWeight: 400
  mono:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, Liberation Mono, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
spacing:
  scale: ["0.25rem", "0.5rem", "0.75rem", "1rem", "1.5rem", "2rem", "3rem", "4rem", "clamp(4rem, 2.67rem + 5.93vw, 8rem)"]
  container: "75rem"
  measure: "62ch"
radius:
  sm: "2px"
  md: "4px"
  lg: "6px"
---

# Design System: Graphite & Titanium Copper Edition

## 1. Overview

The V2 portfolio reads like the spec sheet of a well-made tool: neutral ground, precise type, thin rules, and one warm metal accent. The product screenshots (demo data only) are the loudest thing on every page; the interface around them stays quiet.

Source of truth for values is the code: `src/styles/tokens/primitives.css`, `semantic.css`, `type.css`, `space.css`, `motion.css`. Components only use the semantic layer.

### Named rules

- **One accent.** Copper is the only accent and means "you can act here" (links, primary buttons, current nav item, focus). It is never decoration on a container.
- **Errors are not copper.** Form errors use `--color-danger` (brick) plus an icon and words, so an error never looks clickable.
- **Proof over ornament.** No glassmorphism, decorative gradients, glows or stock photos of people. Screenshots, diagrams and plain facts carry the page.
- **Say it once.** Facts that apply to every project (private code, demo data) are said once per page, not on every card.

## 2. Colors

Light theme is the default (porcelain); dark is graphite. `[data-theme]` is set before first paint.

| Role | Light | Dark |
|---|---|---|
| Background | porcelain | graphite |
| Surface (cards, inputs) | white | graphite-raised |
| Surface 2 (bands, footer) | cement | gunmetal |
| Text | graphite (15.61:1) | porcelain (15.61:1) |
| Muted text | slate-text (6.35:1) | titanium (9.53:1) |
| Accent (text, buttons) | copper-deep (5.74:1) | copper-light (7.22:1) |
| Accent decor (non-text) | copper | copper |
| Danger (form errors) | brick (6.56:1) | brick-light (7.15:1) |
| Control borders | steel (≥3:1) | titanium |
| Dividers inside a surface-2 band | concrete | steel 50% over gunmetal (1.67:1) |

Ratios are against the background unless noted in `semantic.css`. In dark, the default border (gunmetal) equals surface 2, so the footer, the owner band and callouts set `--color-border` to `--color-border-on-surface-2`; any new surface-2 block must do the same.

## 3. Typography

- **Sora** (display): headings, eyebrows, nav, buttons. Tight tracking (-0.025em), line height 1.1.
- **Inter** (body): paragraphs, tables, form text. Line height 1.6, measure 62ch.
- **System monospace** (`--font-mono`: ui-monospace, SF Mono, Menlo, Consolas, Liberation Mono; no download): blueprint labels and metadata only — stack tags, dates on Experience, section indexes, protocol labels in diagrams. Never for prose or headings. The named faces matter: `ui-monospace` alone works only in Safari and everything else falls back to Courier.
- **Micro step** `--text-xs` (0.8125rem, fixed): mono labels only (tags, section index). Everything readable as text starts at `--text-sm`.
- SVG diagram labels are sized in viewBox units (11–15px), so they scale with the drawing, not with the root font size.
- Fluid scale from 360px to 1440px viewports: `--text-sm` to `--text-3xl`.
- The hero H1 has its own clamp (2rem → 3.5rem) and max 20ch, so it stays within three lines.

## 4. Layout and elevation

- Container max 75rem, fluid gutter. Breakpoints at 30, 40, 48 and 64rem.
- Flat surfaces: elevation is a 1px border plus a surface step, never a shadow.
- Radius is small (2/4/6px). Large blocks that span the viewport (the owner band, the footer) have no radius.
- Sticky header is 4rem; anchors use a global `scroll-margin-top` that clears it. Its bottom line uses `--color-border-on-surface-2` so it still shows in dark. The browser bar (`theme-color`) follows the chosen theme.

## 5. Components

- **Hero**: name and role eyebrow, H1 about what he builds, lead with the hospitality background, two actions (projects, contact), and the system blueprint (`SystemBlueprint.astro`): the real architecture pieces of both products, with a vertical layout under 48rem.
- **Blueprint language** (site-wide, from the hero): section heads carry a full-width dimension line with end ticks and a mono index (01, 02…); screenshot frames, the contact card and callouts carry copper registration marks on two corners; in interactive cards the marks close into a full copper frame on hover or focus.
- **Buttons**: primary fills with graphite from the left; secondary gets its border drawn clockwise in copper; quiet grows an underline from the left. The main hero CTA (`signal`) also runs a dot along its bottom edge on hover. Keyboard focus shows the same state as hover; pointer hover only applies on devices that can hover, so a tap never leaves a button stuck.
- **Navbar**: links and the language switch draw a 2px copper line under the label from the left on hover or focus (the current page keeps it drawn) and turn copper; the theme toggle and menu button frames turn copper, and the theme icon turns a little (moon tilts, sun spins). No background fills.
- **ProductFeature / WebExperienceCard**: screenshot, title, tagline, status and stack only. Website cards drop the status when it is "in production", since the section lead already says so. The full facts table lives on the Projects page and in the case study header.
- **ProjectMeta**: a definition list (status, role, client, period, stack, infrastructure). Infrastructure (Docker, Caddy, Netlify) is kept apart from the application stack.
- **OwnerBand**: full-width cement band on Home for restaurant owners, with a link to nexomesa.app and a WhatsApp button.
- **Case study**: two-column header on wide screens (title left, facts right), sticky table of contents that marks the current section, architecture diagram drawn twice: wide, and a vertical layout under 48rem (`narrow` in `case-studies.ts`), so it never scrolls sideways on a phone.
- **Figure**: on Projects and the case studies a screenshot opens the viewer (`Lightbox.astro`) without leaving the page ("Ampliar" shows under 64rem). In cards (Home features, website cards) the picture is a hidden second link to the case study or the live site instead, so a click never lands on an image file. A `narrow` capture (same screen taken on a phone) replaces the desktop one under 48rem; never stand in a different screen.
- **Lightbox**: a native `<dialog>`, always graphite so the capture is the brightest thing on screen. It steps through every figure of the same project (buttons, ← →, or a swipe) with a "2 de 4" count, the alt text as caption, and "Ver a tamaño real" (half the capture's pixels, scrollable) only where that shows more than the fitted picture. Esc, ✕ or a click on the dark area closes it and focus returns to the screenshot. Without JS the link opens the file.
- **ContactCta**: one card per page, with a question written for that page (Experience asks whether you are hiring; a case study offers more detail).
- **Contact form**: email and message required; phone/WhatsApp and business optional. Inline errors tied with `aria-describedby`, a live region for success, a summary for network failure.
- **Footer**: cement/gunmetal band with the full name, role and place (the place never splits), contact links (email, WhatsApp, GitHub, LinkedIn), the main nav (two columns under 48rem) and a bottom row with © and the language switch.
- **About**: lead (role, place, hospitality years), then the story, without a facts card that repeats them; stack and education below.
- **Favicon** (`public/favicon.svg`, `favicon.ico` 16+32, `favicon-32.png`): "CH" in porcelain on a graphite tile over a copper dimension line with end ticks, drawn on the 32px grid so strokes land on whole pixels.
- **404**: bilingual, links to both case studies, Projects and Experience; no CTA.

## 6. Motion

GSAP + ScrollTrigger, in `src/scripts/motion-gsap.ts`. `BaseLayout` loads only a small `motion.ts`, which fetches GSAP as a separate chunk when the visitor allows motion and the page opts in; with reduced motion it is never downloaded. Components opt in with data attributes (`data-depth`, `data-reveal`, `data-parallax`, `data-rule`, `data-line`, `data-stagger`, `data-timeline`, `data-steps`, `data-progress`).

- **Hero blueprint**: boxes rise and lines draw in on load; then faint dots flow along every line, a request packet loops Interface → Caddy → API → PostgreSQL and back over NOTIFY/SSE (8 s), and the print agent polls every 2 s. CSS only, paused off screen.
- **Lines**: every structural 1px separator is marked `data-line` (top/bottom) and grows from the left the first time it is reached, in a short cascade per list. The border itself stays the no-JS / reduced-motion state.
- **Constant flow, only where there is a path**: the hero blueprint, the case-study architecture diagram (one packet per edge in turn) and the Experience timeline (a dot travelling down the track). Nowhere else. Each of the three carries a "Pausar animación" button (`LoopToggle`, WCAG 2.2.2); one choice pauses all of them site-wide and is remembered.
- **Never dim text with opacity**: a state that is "not reached yet" (case-study steps) changes colour to muted text, which still passes contrast.
- **Screenshot frames**: open bottom-up with `clip-path` the first time they enter, and the picture drifts ±1.5% inside its frame (scale 1.03, so the screenshot's edges and small text survive).
- **Sequences**: dimension rules draw from the left, Capabilities and the owner band rise in order, the Experience timeline fills with scroll, case-study steps light up as they pass, and a 2px copper bar tracks reading progress.
- **Feedback**: button press, form errors, success check, menu, TOC bar, theme crossfade, cross-page fade.
- **Durations** come from `motion.css` tokens (`--dur-fast` 120, `--dur-base` 220, `--dur-slow` 400, `--dur-slower` 600 ms), which drop to 0 under reduced motion; only staged draw-ins (diagram, lines) keep their own timings.
- **Rules**: only transform, opacity and clip-path; no pinning or scroll-jacking; everything is visible without JS and static under `prefers-reduced-motion` (via `gsap.matchMedia`). CSS "before" states live under `.has-motion`.

## 7. Do's and Don'ts

### Do
- Use real screenshots with demo or seed data, with alt text that says what is on screen. Sources live in `src/assets/projects` at full capture resolution (2880px desktop, lossless WebP for app UI), generated from the PNGs in `capturas/`; never re-save a lossy export as the source. Small slots (Home features, project and case-study galleries) use a `crop` of the same capture: the main area at 16:10 with about 30px of air, still showing everything the alt text describes; the full screen stays for the wide lead images.
- Keep every claim backed by the code or the content files; results need evidence or the build fails.
- Check both themes and 390px / 1440px widths before shipping.

### Don't
- Add a second accent hue, gradients, glows or glass effects.
- Pin sections, hijack scroll or animate the H1 / hero image from invisible.
- Repeat the same badge or note on every card.
- Put a copper top border on a rounded card, or use copper for errors.
- Invent metrics, users, clients or response times.
