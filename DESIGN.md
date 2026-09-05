---
name: Panel de Vuelo Nocturno
description: A matte instrument panel where six luminous readings agree with each other and earn a recruiter's trust in one sweep.
colors:
  panel: "#0b0d0f"
  panel-raised: "#14171a"
  panel-lit: "#16191d"
  face: "#0f1114"
  plate: "#2a2d31"
  bezel: "#1b1f23"
  screw-head: "#3c4147"
  lum: "#f2f5f5"
  lum-dim: "#9aa3a7"
  lum-faint: "#7a8488"
  radium: "#7cff9e"
  radium-dim: "#3d7f52"
  caution: "#ffb000"
  warning: "#ff3b30"
typography:
  display:
    fontFamily: "Saira Condensed, sans-serif"
    fontSize: "clamp(3.25rem, 1.9rem + 6.2vw, 7rem)"
    fontWeight: 700
    lineHeight: "1.02"
    letterSpacing: "-0.005em"
    textTransform: "uppercase"
  headline:
    fontFamily: "Saira Condensed, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2.6vw, 3.25rem)"
    fontWeight: 700
    lineHeight: "1.02"
    textTransform: "uppercase"
  title:
    fontFamily: "Saira Condensed, sans-serif"
    fontSize: "clamp(1.25rem, 1.05rem + 0.9vw, 1.625rem)"
    fontWeight: 700
    lineHeight: "1.02"
    letterSpacing: "0.05em"
    textTransform: "uppercase"
  mark:
    fontFamily: "Saira Condensed, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 700
    letterSpacing: "0.26em"
    textTransform: "uppercase"
  body:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: "1.65"
  input:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "1rem"
    fontWeight: 400
  placard:
    fontFamily: "Saira Condensed, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    letterSpacing: "0.16em"
    textTransform: "uppercase"
  micro:
    fontFamily: "Saira Condensed, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    letterSpacing: "0.2em"
    textTransform: "uppercase"
rounded:
  plate: "4px"
  panel: "10px"
  bezel: "50%"
spacing:
  2xs: "0.25rem"
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "2rem"
  xl: "3.5rem"
  2xl: "6rem"
  gutter: "clamp(1rem, 0.3rem + 3.2vw, 3.5rem)"
motion:
  ease-instrument: "cubic-bezier(0.16, 1, 0.3, 1)"
  dur-sweep: "900ms"
  dur-state: "220ms"
components:
  btn-primary:
    backgroundColor: "transparent"
    textColor: "{colors.radium}"
    border: "1px solid {colors.radium-dim}"
    rounded: "{rounded.plate}"
    padding: "0.85rem 1.4rem"
  btn-primary-hover:
    backgroundColor: "color-mix(in srgb, {colors.radium} 12%, transparent)"
    border: "1px solid {colors.radium}"
  btn-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.lum}"
    border: "1px solid {colors.plate}"
  btn-secondary-hover:
    backgroundColor: "{colors.lum}"
    textColor: "{colors.panel}"
  instrument:
    bezel: "conic-gradient, 4px ring, {rounded.bezel}"
    face: "radial-gradient({colors.panel-lit} → {colors.face})"
    mount: "four {colors.screw-head} screws at the corners"
  placard-plate:
    backgroundColor: "{colors.face}"
    textColor: "{colors.lum}"
    border: "1px solid {colors.plate}"
    rounded: "{rounded.plate}"
  lamp:
    textColor: "{colors.radium}"
    border: "1px solid {colors.radium-dim}"
    light: "7px dot, {colors.radium}, 8px glow"
  panel-card:
    backgroundColor: "{colors.panel-raised}"
    border: "1px solid {colors.plate}"
    rounded: "{rounded.panel}"
  input:
    backgroundColor: "{colors.face}"
    textColor: "{colors.lum}"
    border: "1px solid {colors.plate}"
    fontSize: "1rem"
  input-focus:
    border: "1px solid {colors.radium}"
---

# Design System: Panel de Vuelo Nocturno

## 1. Overview

**Creative North Star: "The Night Panel"**

This system is a small aircraft's instrument cluster at night: a matte black panel, luminous markings, and six readings that agree with each other. Outside the glass there is nothing to see — trust comes entirely from instruments that are legible, calm, and internally consistent. That is the argument the portfolio makes about its owner.

The register is sober, not spectacular. A night panel is the opposite of flashy: every glowing thing on it is glowing because it means something. Radium green is never decoration; it marks a live, true, or interactive state. Amber means "noted, not yet" — it is how the system tells the truth about things still in progress instead of hiding them.

**Key characteristics:**
- Matte panel ground lit from above, with instruments physically mounted on it (bezels, screws, engraved placards)
- One luminous green for live state and interaction; one amber for honest caveats; everything else is grayscale marking
- Two faces only: a condensed grotesk for engraved placards and headings, a monospace for every value and every line of prose
- Every instrument carries exactly one reading, and every reading is a fact that can be verified elsewhere
- Depth comes from real hardware language — bezel rings, inset highlights, screw heads — never from blur or glass

### Named rules

**The One Reading Rule.** An instrument reports one truth and no more. If a panel needs to say two things, it gets two instruments. This is what keeps a six-pack scannable at a glance instead of becoming a dashboard.

**The No Invented Metric Rule.** Nothing on this panel displays a number the product cannot verify. Readings are states and orientations (`FULL-STACK`, `3/3 EN LÍNEA`, `EN FORMACIÓN`), never fabricated counts, percentages, or scores. A gauge with an invented value is the hero-metric template wearing a bezel.

## 2. Colors

Two-layer system: a near-black panel stack that recedes completely, and luminous marks that carry every meaning.

### Ground
- **Panel** (`#0b0d0f`): the page. The matte surface everything mounts to.
- **Panel raised** (`#14171a`): any card, bay, or band lifted off the panel.
- **Panel lit** (`#16191d`): the top of a gradient where panel light falls — cluster background, instrument face center.
- **Face** (`#0f1114`): the anti-reflective inside of an instrument, and input fields.
- **Plate** (`#2a2d31`): every hairline border in the system.
- **Bezel** (`#1b1f23`) and **screw head** (`#3c4147`): hardware only.

### Marks
- **Luminous white** (`#f2f5f5`): headings, values, primary text. 17.8:1 on panel.
- **Dim** (`#9aa3a7`): body prose and placard labels. 7.6:1 on panel, 7.0:1 on raised.
- **Faint** (`#7a8488`): input placeholders only. 4.9:1 on face — the floor, deliberately.
- **Radium green** (`#7cff9e`): live state, interactive affordance, focus ring. 15.4:1 on panel.
- **Radium dim** (`#3d7f52`): resting borders on green controls. 4.0:1 — above the 3:1 non-text bar.
- **Caution amber** (`#ffb000`): honest caveats and recoverable errors. 10.6:1 on panel.
- **Warning red** (`#ff3b30`): reserved for hard failure. Not currently used; do not spend it on anything recoverable.

### Named rules

**The Lit-Means-Live Rule.** Radium green appears only where something is genuinely live, true, or interactive. A green element that is decorative breaks the panel's only promise — that a lit mark means something.

**The Amber-Is-Honesty Rule.** Amber marks things that are true but incomplete: skills in training, a submission that failed and can be retried. It never marks danger, and it is never softened into a second brand accent.

## 3. Typography

**Placards:** Saira Condensed — condensed, squarish, engraved. Every heading, label, button, and placard, always uppercase and letterspaced.

**Data:** JetBrains Mono — every value, every readout, and all body prose. Monospace here is not a "technical" costume; it is the panel's actual register for measurement and record, and it keeps tabular readouts aligned.

### Hierarchy
- **Display** (`--text-display`, 700, `clamp(3.25rem → 7rem)`): the name in the hero. Appears once.
- **Headline** (`--text-headline`, 700, `clamp(2rem → 3.25rem)`): section titles.
- **Title** (`--text-title`, 700, `clamp(1.25rem → 1.625rem)`): project names and log roles.
- **Mark** (`--text-mark`, 1.35rem, `0.26em` tracking): the CAHR wordmark and hero social glyphs.
- **Body** (`--text-body`, 0.9375rem, mono, 1.65): all prose, capped at 46–70ch by context.
- **Placard** (`--text-placard`, 0.8125rem, `0.16em`): labels, buttons, nav, form labels.
- **Micro** (`--text-micro`, 0.6875rem, `0.2em`): instrument placards, status lamps, project codes.

Form inputs override to `1rem` regardless of scale — iOS Safari force-zooms a focused field under 16px.

### Named rules

**The Two-Voice Rule.** Saira Condensed engraves, JetBrains Mono reports. A label is never mono; a value is never condensed. Introducing a third face breaks the panel.

## 4. Elevation

Depth is hardware, not light. An instrument reads as mounted because it has a bezel ring, four screw heads, and an inset top highlight — not because it has a drop shadow. The only shadows in the system sit under genuinely raised objects: the cluster (`0 24px 60px -30px`) and each bezel (`0 6px 16px -6px`).

**The Hardware-Not-Halo Rule.** Reach for a bezel, a hairline, or an inset highlight before a shadow. A colored glow is permitted in exactly one place: a lit lamp or engaged switch dot, where the glow *is* the meaning.

## 5. Components

- **Instrument:** square mount with four screws, conic-gradient bezel ring, radial-gradient face, SVG art absolutely positioned inside, short reading in mono, engraved placard plate below. Always 1:1.
- **Six-pack:** six instruments on their own gradient sub-panel, laid out `repeat(auto-fit, minmax(7.5rem, 1fr))` so the column count follows available width rather than a breakpoint — 3×2 at full width, 2×3 on a phone.
- **Buttons:** outlined rectangles at `4px`. Primary is radium on a dim green border and fills to 12% green when engaged, with its dot lighting up. Secondary is white-on-plate and inverts to a solid white fill.
- **Status lamp:** a bordered plate with a 7px radium dot and an 8px glow. Used only for verifiable live state.
- **Bay (project):** two-column panel, screenshot on one side behind a slight darkening filter that clears on hover, readouts on the other. Alternates sides via `reverse`.
- **Readout (`dl`):** label left in placard caps, value right in mono, hairline between rows. Stacks to two lines under 560px.
- **Log entry:** a code column and a body column, separated by hairlines. No cards.
- **Inputs:** face-colored, plate border, radium border on focus, no glow.

## 6. Do's and Don'ts

### Do
- **Do** give each new instrument exactly one verifiable reading.
- **Do** build depth from bezels, hairlines, and screws.
- **Do** use amber when the honest answer is "not yet."
- **Do** keep all prose in mono — it is the panel's reading voice, not a code affectation.
- **Do** derive translucent fills with `color-mix()` from `--radium` or `--caution` so the hue has one source.

### Don't
- **Don't** display a number the product cannot verify. No counts of commits, years, or projects delivered.
- **Don't** light something green that is not live or interactive.
- **Don't** add a third typeface, or set body copy in the condensed face.
- **Don't** add glass, blur, or gradient text — this panel is matte, and its only gradients are the light falling on it.
- **Don't** introduce a second accent hue. Emphasis comes from luminance and size.
- **Don't** let an instrument grow past a 1:1 bezel or lose its placard; the plate is what makes the reading legible.
- **Don't** animate anything by snapping. Motion is damped (`--ease-instrument`), and a needle never jumps.
