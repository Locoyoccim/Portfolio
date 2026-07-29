---
name: Carlos Portafolio
description: A dark, blueprint-precise developer portfolio where signal blue draws every line of structure.
colors:
  blueprint-blue: "#0073cc"
  blueprint-black: "#000000"
  frost-white: "#e0effe"
  tinted-panel-blue: "#0074cc8a"
  star-white: "#ffffff"
typography:
  display:
    fontFamily: "Alegreya, serif"
    fontSize: "clamp(2.1875rem, 1.5rem + 3.1vw, 2.875rem)"
    fontWeight: 400
    lineHeight: "1.1"
    letterSpacing: "0"
  headline:
    fontFamily: "Alegreya, serif"
    fontSize: "2.375rem"
    fontWeight: 400
    lineHeight: "1.15"
    letterSpacing: "3px"
  title:
    fontFamily: "Alegreya, serif"
    fontSize: "clamp(1.3125rem, 0.85rem + 2vw, 1.75rem)"
    fontWeight: 700
    lineHeight: "1.2"
    letterSpacing: "0"
  lead:
    fontFamily: "Alegreya, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "0"
  body:
    fontFamily: "Alegreya, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "0"
  small:
    fontFamily: "Alegreya, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.5"
    letterSpacing: "0"
  caption:
    fontFamily: "Alegreya, serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.4"
    letterSpacing: "0"
rounded:
  sm: "5px"
  md: "10px"
  pill: "34px"
  blob: "80px"
  full: "50%"
spacing:
  2xs: "5px"
  xs: "10px"
  sm: "20px"
  md: "32px"
  lg: "50px"
  xl: "80px"
  2xl: "110px"
  gutter: "200px"
components:
  button-primary:
    backgroundColor: "transparent"
    textColor: "{colors.frost-white}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
    width: "150px"
  button-primary-hover:
    backgroundColor: "{colors.blueprint-blue}"
    textColor: "{colors.frost-white}"
  nav-pill:
    backgroundColor: "transparent"
    textColor: "{colors.frost-white}"
    typography: "{typography.lead}"
    rounded: "{rounded.md}"
    height: "45px"
    width: "140px"
  nav-pill-hover:
    backgroundColor: "{colors.blueprint-blue}"
    textColor: "{colors.frost-white}"
  card-project:
    backgroundColor: "{colors.tinted-panel-blue}"
    rounded: "{rounded.md}"
  card-experience:
    backgroundColor: "{colors.tinted-panel-blue}"
    rounded: "{rounded.blob}"
    padding: "80px 20px"
---

# Design System: Carlos Portafolio

## 1. Overview

**Creative North Star: "The Blueprint"**

This system reads like a technical schematic rendered at night: a black canvas, precise blue lines, and structure that never apologizes for being visible. Signal blue (`#0073cc`) is the only accent, and it does double duty as both the wayfinding color (titles, links, hover states) and the literal border/ink that draws every card, pill, and panel. Depth comes from line weight and translucent blue fills, not shadows — this is a drafting-table aesthetic, not a glass-and-blur one.

The personality is confident and polished, tech-minimal per the brand line in PRODUCT.md — a recruiter should feel they're looking at someone who builds precise, considered software. Within that restraint, the system allows itself two playful, tactile moments: the scramble-text name reveal and the hover-reveal skill icon tooltips. Those are the handshake; everything else is schematic.

This system explicitly rejects gradient-text titles, glassmorphism panels, and generic SaaS card grids — the structure here is drawn with borders and fills, not simulated with blur.

**Key Characteristics:**
- Pure black canvas with signal-blue ink for structure and hierarchy
- Borders and translucent blue fills carry depth; shadows are rare and used sparingly
- A single serif typeface (Alegreya) spans display through body — no secondary font
- Two tactile interactive signatures: scramble-text reveal, hover-reveal skill icons
- A two-beat spacing rhythm: 80px between major theme sections, 50px within one — the gap itself tells you whether you've changed topics
- Generous, asymmetric page gutter (200px on desktop down to 20px on mobile)

### Named Rules
**The Two-Beat Rhythm Rule.** `--space-xl` (80px) is reserved exclusively for the gap between major theme sections (Proyectos → Tecnologías → Experiencia). Everything within one section — heading to content, card to card, entry to entry — uses `--space-lg` (50px) or tighter. The gap size itself signals whether you're still in the same topic or have moved to a new one; collapsing the two into one value is what made the page feel monotonous before this fix.

## 2. Colors

A two-color system by design: blueprint black for the canvas, signal blue for everything that matters. Frost white carries body text so it never competes with the blue accent.

### Primary
- **Blueprint Blue** (`#0073cc`): Section titles, links, active nav pill, card/panel borders, focus rings, the logo badge. This is the only saturated color in the system — it marks "this is structure" or "this is interactive" wherever it appears.

### Neutral
- **Blueprint Black** (`#000000`): Page and navbar background. The canvas the blueprint is drawn on.
- **Frost White** (`#e0effe`): Body copy, contact details, nav labels, icon color. A faint blue tint keeps it from reading as stark white against the black canvas.
- **Tinted Panel Blue** (`#0074cc8a`, blue at ~54% opacity): Fill for project cards, the experience panel, the footer form band, and skill-name tooltips. This is how "panel" is distinguished from "canvas" without introducing a second hue.
- **Star White** (`#ffffff`): Reserved for the ambient star-field background animation only — never used for UI text or surfaces.

### Named Rules
**The One Ink Rule.** Blue is the only accent color in the system. If something needs a second color for emphasis, the answer is weight or size, not a new hue.

## 3. Typography

**Display Font:** Alegreya, serif (Google Fonts, with system serif fallback)

**Character:** A single humanist serif carries the entire type scale, from the 46px name reveal down to 14px fine print. Italics and letter-spacing (not a second typeface) do the work of signaling "this is a heading."

### Hierarchy

Root is the browser default (16px = 1rem); every step below is a `rem` token defined once in `colors.css` and consumed everywhere via `var(--text-*)` — no component hardcodes a pixel size.

- **Display** (`--text-display`, 400, `clamp(2.1875rem, 1.5rem + 3.1vw, 2.875rem)` — 35px→46px fluid, uppercase, 15px word-spacing): The name reveal in the hero — appears once, with the scramble-text interaction. Scales smoothly with viewport instead of jumping at a single breakpoint.
- **Headline** (`--text-headline`, 400, 2.375rem/38px, italic, 3px letter-spacing): Section titles (PROYECTOS, TECNOLOGÍAS, EXPERIENCIA) — centered, all-caps by convention, fixed size (this one doesn't need to shrink — the container centers it at any width).
- **Title** (`--text-title`, 700, `clamp(1.3125rem, 0.85rem + 2vw, 1.75rem)` — 21px→28px fluid): Experience entry job titles.
- **Lead** (`--text-lead`, 400, 1.5rem/24px): The mid-emphasis step — nav items, the CTA button label, the About description paragraph, the footer contact line. Anything that needs to read slightly heavier than body without becoming a heading.
- **Body** (`--text-body`, 400, 1.25rem/20px, line-height 1.6): Base paragraph copy, project descriptions, contact details, skill tooltips — capped at `max-width: 65ch` wherever it runs as a paragraph, so no line of prose over-extends on wide viewports.
- **Small** (`--text-small`, 400, 1rem/16px): Form fields (email/message inputs), compact mobile text where the title/headline steps would crowd a narrow screen.
- **Caption** (`--text-caption`, 400, 0.875rem/14px): Fine print — form validation messages.

Icon glyphs sized via `font-size` on `<i>` elements (nav hamburger/close, social/project link icons) are **not** part of this scale — they're component-specific dimensions (`2.25rem`–`3.625rem`), kept separate so resizing the type ramp never accidentally resizes an icon.

### Named Rules
**The Single-Voice Rule.** One typeface for the entire system. Hierarchy comes from size, weight, italics, and letter-spacing — never from switching fonts.

**The Seven-Step Rule.** Every text element maps to one of the seven `--text-*` tokens above. A new one-off size is a sign something needs to reuse an existing step, not that the scale needs an eighth.

## 4. Elevation

This system is drawn, not lit. Depth comes almost entirely from 5px blue borders and translucent blue fills rather than drop shadows — cards and panels look like they're outlined in ink, not lifted off the page. The one exception is the mobile navigation drawer, which uses a soft blue glow to separate itself from page content when it overlays the canvas.

### Shadow Vocabulary
- **Nav overlay glow** (`box-shadow: 0px 30px 55px var(--Tittles)`): Used only on the mobile navigation drawer when it opens, to separate it from the page behind it.

### Named Rules
**The Ink-Not-Light Rule.** Structure is drawn with borders and blue fills first. Reach for a shadow only when an element genuinely overlays other content (like the mobile nav drawer) — never as decoration on a resting card.

## 5. Components

Components lean playful and tactile where the content invites it (skill icons, the profile photo) and precise/structural everywhere else (nav, cards, panels) — borders and fills are drawn with intent, not softened with blur or gradient.

### Buttons
- **Shape:** Rounded rectangle (10px radius)
- **Primary (footer submit):** Transparent background, 3px frost-white border, frost-white text, 150×40px
- **Hover:** Fills solid blueprint-blue with bold frost-white text — same inversion language as the nav-pill hover, verified ≥3:1 contrast at this size/weight

### Nav Pills
- **Shape:** Rounded rectangle (10px radius), 140×45px
- **Default:** Transparent background, frost-white text
- **Hover:** A solid blueprint-blue fill slides in from the left over 0.5s, text stays frost-white — the signature "reveal" interaction
- **Logo badge:** Solid blueprint-blue pill (34px radius), frost-white italic wordmark

### Cards / Panels
- **Project cards:** Tinted-panel-blue fill, 5px solid blueprint-blue border, 10px corner radius, image bleeds to the card edge
- **Experience panel:** Same fill and border treatment, but at an 80px "blob" radius — the softest shape in the system, reserved for this one section
- **Skill tooltip:** Tinted-panel-blue fill, 8px radius, appears on hover above the skill icon with a matching-color pointer arrow

### Inputs / Fields
- **Style:** Frost-white fill, 5px radius, no border at rest
- **Focus:** 3px solid blueprint-blue outline

### Navigation
- **Style:** Fixed, full-width, black background, pill-style items with the blue reveal-on-hover treatment described above
- **Mobile:** Collapses to a hamburger trigger; the options list becomes a full-width overlay drawer with the nav-overlay glow shadow

### Page Sections
- Each major theme (Proyectos, Tecnologías, Experiencia) is wrapped in its own `<section>` with `gap: var(--space-lg)` internally. The page's outer `.sub_container` only sees these three sections as its direct children, so its `gap: var(--space-xl)` beats exclusively at section boundaries — see the Two-Beat Rhythm Rule in Overview.

### Skill Icons (signature component)
- On hover, a tinted-panel-blue name tag scales in above the icon (framer-motion `whileHover`/`whileInView` for the entrance and hover-scale, no drag). This is the system's clearest expression of "playful and tactile" — treat it as the personality anchor when adding new interactive elements.

## 6. Do's and Don'ts

### Do:
- **Do** keep blueprint blue as the only saturated accent — new UI should reuse `#0073cc`, not introduce a second hue.
- **Do** draw depth with 5px borders and tinted-panel-blue fills before reaching for a shadow.
- **Do** keep the scramble-text reveal and hover-reveal skill tooltips as the system's playful signature — don't dilute them by adding more decorative motion elsewhere.
- **Do** use Alegreya at every level of the type scale; vary size, weight, and italics instead of introducing a second font.

### Don't:
- **Don't** use gradient text or background-clip text effects — titles are solid blueprint blue, full stop.
- **Don't** add glassmorphism or blur-based panels — the panel language here is a solid border + translucent fill, not frosted glass.
- **Don't** build identical same-sized card grids for new content — the project cards already alternate direction (`reverse` layout) specifically to avoid this.
- **Don't** add a second accent hue "for variety" — per the One Ink Rule, everything that needs emphasis gets blueprint blue, weight, or size, not a new color.
- **Don't** ship a hover state that reduces contrast against the black canvas — every hover/active state must stay verified-legible (≥3:1 for large/bold text, ≥4.5:1 otherwise) against `#000000`.
- **Don't** introduce a font-size outside the seven `--text-*` tokens — reuse the nearest step rather than adding a one-off value.
- **Don't** use `--space-xl` (80px) for anything other than a section-to-section break, and don't use it for within-section spacing — that's exactly the collapse that made the page feel monotonous (see Overview's Two-Beat Rhythm Rule).
