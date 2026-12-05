---
name: Shed
description: Photo cleaner for iPhone. Warm near-black ground, a 3D desert-titanium iPhone carrying real screenshots, rounded heavy type, and the app's composition bar as the measuring device.
colors:
  coral: "#f24e4e"
  burnt-orange: "#dc7623"
  ember-link: "#ff8a5c"
  apricot: "#ffb38a"
  mint: "#4fd1c5"
  ground: "#080401"
  panel: "#100703"
  panel-raised: "#1a0d07"
  soft-white: "#f7f7fb"
  light-gray: "#a8aaae"
  faint-gray: "#898b90"
  charcoal-line: "#313132"
typography:
  display:
    fontFamily: "ui-rounded, SF Pro Rounded, Nunito, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.75rem, 4.6vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "ui-rounded, SF Pro Rounded, Nunito, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.25rem, 4.4vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  figure:
    fontFamily: "ui-rounded, SF Pro Rounded, Nunito, system-ui, -apple-system, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontFeature: "tnum"
  title:
    fontFamily: "ui-rounded, SF Pro Rounded, Nunito, system-ui, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
rounded:
  focus: "6px"
  bar: "5px"
  badge: "10px"
  meter-narrow: "16px"
  card: "20px"
  panel: "22px"
  icon: "22%"
  pill: "999px"
spacing:
  hairline: "3px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "56px"
  gutter: "clamp(20px, 5vw, 72px)"
  frame: "1280px"
  section: "clamp(96px, 16vh, 168px)"
  nav: "64px"
components:
  store-badge:
    rounded: "{rounded.badge}"
    height: "54px"
  store-badge-closing:
    rounded: "{rounded.badge}"
    height: "60px"
  nav-bar:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.light-gray}"
    height: "{spacing.nav}"
    padding: "0 {spacing.gutter}"
  nav-link-active:
    textColor: "{colors.soft-white}"
  library-meter:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.soft-white}"
    rounded: "{rounded.panel}"
    padding: "20px 22px 18px"
    width: "min(30rem, 36vw)"
  composition-bar-segment:
    backgroundColor: "{colors.coral}"
    rounded: "{rounded.bar}"
    height: "10px"
  ledger-row:
    textColor: "{colors.light-gray}"
    typography: "{typography.title}"
    padding: "22px 0"
  contact-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.soft-white}"
    rounded: "{rounded.card}"
    padding: "28px"
  beat-panel-narrow:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.card}"
    padding: "18px 18px 20px"
  faq-summary:
    textColor: "{colors.soft-white}"
    typography: "{typography.title}"
    padding: "20px 0"
---

# Design System: Shed

## Overview

**Creative North Star: "The Warm Darkroom"**

Shed's world is the app's own, carried to the web unchanged: a warm near-black room where the heat comes from coral and burnt orange, spent on data (the library's makeup) and on the app's own screenshots. Everything else is soft white text, cool grays and hairline rules on brown-black. The surfaces read like a ledger lit by a single lamp: dense facts, tabular numerals, thin dividers, no decoration that isn't a measurement.

The product is the hero. A 3D iPhone in desert titanium, built in code and lit by a warm studio, carries the real screenshots; the hero beside it is plain description, not a slogan over a number. Rounded heavy headings (SF Pro Rounded, falling back to self-hosted Nunito 700/800) carry the voice of the app's own `.rounded` system font; body copy stays in the plain system face. The app's composition bar is the measuring device, inside a quiet meter panel in the story and as a thin rule under each reading-page title.

Motion is one flight and one scrubbed sequence: the hero phone flies into the story with one full turn, then each chapter's screen cross-fades in as its copy settles while the meter counts down. Later phones only turn a little as they scroll past. The logo blooms: its two copies swing out from behind the kept photo and their remove badges appear. Reduced motion keeps every phone in place, switches chapters discretely and shows the logo already fanned.

**Key Characteristics:**
- Dark-only, warm-black ground; `color-scheme: dark`.
- A 3D iPhone carrying real screenshots, with the flat dark frame as its fallback.
- Descriptive hero: headline, one plain paragraph, the badge.
- Rounded heavy display type with tabular numerals for every size figure.
- Hairline-ruled lists (ledger, facts, steps, FAQ) instead of cards.

## Colors

A warm black palette with two hot data colours, an apricot third, and a single cool accent for space given back.

### Primary
- **Coral** (#f24e4e): the Photos segment of the composition bar; text-selection tint and tap highlight (at reduced alpha); the warm radial glow behind the hero and story phones; the coral strip in the 3D phone's studio that warms its titanium edges.
- **Burnt Orange** (#dc7623): the Videos segment; numerals of the numbered steps.

### Secondary
- **Ember Link** (#ff8a5c): inline links and the 2px focus ring. A lighter orange than the data colours so links stay legible on the ground at body size. Links turn soft white on hover.
- **Apricot** (#ffb38a): the Screenshots segment of the composition bar and its legend dot. Third member of the bar's warm triad.

### Tertiary
- **Mint** (#4fd1c5): space given back, and nothing else on the web surface: per-chapter deltas and the outlined Freed segment and legend ring (16% fill, 75% inset stroke). Mint is native to the app (kept and freed states in Clean-Up and the clearing screen).

### Neutral
- **Ground** (#080401): page background, nav backdrop (at 68 to 82% alpha), theme-color meta.
- **Panel** (#100703): the privacy section band, the meter panel, the narrow-screen chapter panels and the support contact card. Bordered by a warm brown hairline (#22140c to #2a1a12).
- **Panel Raised** (#1a0d07): app tier retained in the token set; reserved for a surface sitting on a panel.
- **Soft White** (#f7f7fb): headings, the meter figure, active nav, emphasized values.
- **Light Gray** (#a8aaae): secondary copy, ledes, nav links at rest, legend text.
- **Faint Gray** (#898b90): captions, footer, size sub-labels, the meter note. Lighter than the app's muted gray so it holds contrast on the web at small sizes.
- **Charcoal Line** (#313132): every hairline divider (ledger, facts, steps, FAQ, footer).

### Named Rules
**The Gradient Stays in the App Rule.** The coral-to-orange gradient appears only where the app draws it (its screenshots and icon). Headings, numbers, buttons and panels on the page use solid colours; the App Store badge is Apple's own black artwork.

**The Mint Means Freed Rule.** On the web, mint marks space returned to the person. It never colours a category, a heading or a link.

## Typography

**Display Font:** ui-rounded / SF Pro Rounded (with self-hosted Nunito 700 and 800, then system-ui)
**Body Font:** the system face (-apple-system, BlinkMacSystemFont, system-ui)

**Character:** Rounded heavy headings and numerals give the warmth and confidence of the app's own rounded system type; the plain system body keeps long passages quiet and native.

### Hierarchy
- **Display** (800, clamp(2.75rem, 4.6vw, 4.75rem), line-height 1, -0.03em): the hero H1 only, solid soft white, each sentence on its own line; clamp(2.375rem, 11vw, 3.25rem) on narrow screens.
- **Headline** (800, clamp(2.25rem, 4.4vw, 4rem), 1.05, -0.02em): section titles, max 16ch, balanced wrap. Story headings run a step smaller (clamp(2rem, 3.2vw, 3rem); 1.5rem on narrow screens).
- **Figure** (800, 1.875rem, tabular): the library size in the meter; 1.25rem on narrow screens.
- **Title** (800 or 700, 1.125 to 1.5rem): ledger rows, reading-page H2s, FAQ questions, fact labels, step names. Always the rounded face.
- **Lede** (400, 1.1875rem, light gray): the sentence under a headline, max 38rem. The hero lede runs clamp(1.125rem, 1.35vw, 1.3125rem), max 33rem.
- **Body** (400, 1.0625rem, 1.6): paragraphs, max 44rem on reading pages; reading-page paragraphs sit at #d9dade.
- **Label** (400, 0.8125 to 0.875rem, tabular): sizes, legends, captions, footer. The narrow meter legend drops to 0.6875rem.

### Named Rules
**The Tabular Figures Rule.** Every size, count or delta uses tabular numerals so values can change in place without the line jittering.

**The Rounded Voice Rule.** Headings and numbers are always the rounded display face; body copy is never set in it.

## Layout

Edge gutter is fluid (clamp(20px, 5vw, 72px), widened to the safe-area inset when larger); the hero and story hold to a 1280px frame on wide screens. Post-story sections pad vertically by clamp(96px, 16vh, 168px) and hold content to 1180px; reading pages center a 44rem column under a 64px fixed nav. Two-column sections (privacy, look closer) split roughly 1.15:0.85 or 0.9:1.1 with clamp gaps (40 to 110px) and collapse to one column at 860px, with the image moved above the text in the privacy band.

The hero is a full-height two-column grid: copy left (max 36rem), the phone right at 74svh tall, turned towards the copy. Below 860px it stacks, copy first.

The story is a 100svh sticky stage. Wide screens: the phone centred in the left column at 72svh, the meter panel pinned to the bottom of the right column (min(30rem, 36vw)), and each chapter's copy rising up the same column to rest midway between the nav and the meter (`--settle`), then leaving as the next arrives. Narrow screens: the meter across the top, the phone under it, and each chapter's copy in a panel resting just under the phone; the next panel pushes the last one up. The meter's measured height is fed back as `--meter-h`.

Lists are ruled rows rather than grids of boxes: the ledger is a three-column grid (name, description, right-aligned size) that folds to name/size over description on narrow screens.

### Named Rules
**The Clear Phone Rule.** Nothing sits on top of the phone. Copy fades before it reaches it, the meter waits until it has landed, and layouts keep them in separate columns or rows.

## Elevation & Depth

Flat by default; depth comes from tonal bands (ground to panel), warm hairlines and the one lit object, the phone. The 3D phone is lit by a warm studio (a soft white key above left, a pale strip behind, a coral strip on the right edge) through physically based materials, so its titanium picks up the page's warmth. A soft coral radial glow (13 to 15% alpha) sits behind the hero and story phones, and the nav uses a translucent ground with a saturate-and-blur backdrop that gains a hairline once the page scrolls.

### Shadow Vocabulary
- **Device** (`0 0 0 1px #3d3632, 0 40px 90px -20px rgba(0,0,0,0.85), 0 12px 30px -12px rgba(0,0,0,0.6)`): the flat phone frame (the fallback without WebGL).
- **Logo drop** (`drop-shadow(0 22px 26px rgba(0,0,0,0.55))`): the large logo in the closing section.

### Named Rules
**The Objects Cast Shadows Rule.** Only things that exist physically (the phone, an app icon) cast shadows or carry lighting. Panels, rows and text sit flat.

## Shapes

Gently rounded throughout, never sharp and never bubbly. Data marks are fully rounded pills (5px on the 10px meter bar, 4px on the 8px reading-page bar, circular legend and ledger dots). Containers use generous 20 to 22px radii (16px for the narrow meter); the badge and skip link 10px; the focus ring 6px. The logo's photos use the app icon's continuous-feeling corners. The 3D phone's corners ease into its straight edges like Apple hardware, with a pill-shaped island; the flat frame scales its corners from its own width (17% outer, 14% screen). Indicators (FAQ chevron) are drawn from CSS borders, not glyphs.

## Components

### App Store Badge
Apple's official "Download on the App Store" artwork, self-hosted, 54px high (60px in the closing section, 48px on the narrow hero).
- **Hover:** lifts 1px over 0.2s on the expo-out curve; **Active:** returns and dims to 85%.
- **Coming soon:** until a real store URL is set, a rounded 700-weight light-gray note sits under it, the hero badge jumps to the closing section, and the closing badge is not a link (no hover).

### Navigation
- Fixed 64px bar, brand (the 32px-high logo plus rounded 700 wordmark) left, links right in 0.9375rem light gray, turning soft white on hover or `aria-current`.
- Translucent ground with backdrop blur; a hairline appears after 8px of scroll. "How it works" hides below 860px.

### Logo
- The app icon's artwork without its background: three copies of one sunset photo fanned 12° about a pivot below them, the kept photo solid and upright in front, the two copies at 50% with faint colourless remove badges (40%). Inline SVG (`.logo`), 32px high in the nav and 190 to 240px wide in the closing section; `assets/logo.svg` is the favicon, with `icon.png` (the full icon) as the apple-touch-icon and fallback.
- **Bloom:** the copies swing out from 0° to ±12° with a slight overshoot (0.9s, `cubic-bezier(0.22, 1.25, 0.36, 1)`) as they fade in, the kept photo settles from 94%, then the badges pop in after 0.6s. The nav logo blooms just after the page appears; the closing logo when it scrolls into view. Hover opens the fan to ±17°. Without JavaScript or with reduced motion it simply shows fanned.

### Phone (signature)
- A 3D iPhone drawn with three.js 0.170.0 (self-hosted in `docs/assets/vendor/`, MIT) on one fixed, transparent canvas over the page. Every flat phone marked `data-slot` is a placeholder: the 3D phone takes its centre and height, and its `data-yaw`, `data-pitch` and `data-roll` (degrees) set the angle.
- Model: desert-titanium frame and side buttons, frosted sand back glass with a three-lens camera plateau, black cover glass with a fresnel sheen and a faint reflected band, island, and the screenshot at its exact 760 x 1652 proportions.
- Motion: the hero phone flies to the story with one full turn; its screen cross-fades to each chapter's screenshot. Phones below the story turn a little as they scroll past; the Look closer phone cross-fades from the viewer to the Info panel.
- Fallback: without WebGL 2 or module scripts, or if the phone isn't ready within 6 seconds, the flat frame stays: dark bronze-to-black gradient bezel, 1px warm outline, device shadow, black island.

### Library Meter
- Panel fill, warm hairline (#24150d), 22px radius. "Library" in light gray and the size in the rounded Figure style on one line; the composition bar beneath (coral photos, burnt-orange videos, apricot screenshots, outlined mint Freed, 3px apart, flex-grown by size so widths are literal proportions); a tabular legend.
- Appears only once the phone has landed in the story.
- On reading pages, a static 8px bar (58/27/15) rules the title block.

### Ruled Lists (ledger, facts, honest steps, FAQ)
- Rows divided by charcoal hairlines, 18 to 22px vertical padding, rounded title on the left, light-gray description, faint tabular size at right.
- Ledger rows carry a 12px collection dot in the app's per-collection colour.
- Honest steps use large burnt-orange rounded counters.
- FAQ uses native details/summary with a CSS chevron that rotates over 0.25s; summary warms to #ffd2bd on hover.

### Cards / Containers
- **Meter panel:** see Library Meter. The only boxed container on the wide home page.
- **Narrow chapter panel:** panel fill, #2a1a12 hairline, 20px radius, resting under the phone.
- **Contact card:** panel fill, warm brown hairline (#22140c), 20px radius, 28px padding.

### Focus
Every interactive element shows a 2px ember-link outline offset 3px with a 6px radius. A skip link (soft white pill, ground text) appears on focus.

## Do's and Don'ts

### Do:
- **Do** keep the ground warm near-black (#080401) and lift sections only to panel (#100703) with a warm hairline.
- **Do** set every number in the rounded 800 face with tabular figures.
- **Do** use the composition bar's coral / burnt-orange / apricot triad when showing a library's makeup, and mint only for what has been freed.
- **Do** show the product through real screenshots on the phone.
- **Do** divide lists with charcoal hairlines rather than boxing each item.
- **Do** drop the flight and turning under reduced motion and switch chapters discretely.

### Don't:
- **Don't** apply the coral-to-orange gradient to headings, numbers, buttons, borders or panels; it stays in the app.
- **Don't** put a giant number or a full-width bar in the hero; the hero describes the app.
- **Don't** let copy, the meter or any panel overlap the phone.
- **Don't** introduce a light theme or light panels; the product is dark-only.
- **Don't** use mint for categories, links or decoration.
- **Don't** replace the official App Store badge with a custom button.
