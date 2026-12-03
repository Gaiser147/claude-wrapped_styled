---
name: Claude Wrapped
description: A year with Claude, told as a 9:16 swipe-through story that glows like a heat map and listens to its own soundtrack.
colors:
  charcoal: "#1B1B1B"
  stage-black: "#151515"
  surround-black: "#0E0E0E"
  control-dark: "#1E1E1E"
  bone-white: "#F7F6F2"
  wrapped-green: "#1ED760"
  lime: "#CDEE7C"
  lavender: "#A8A4FF"
  coral: "#FF8F85"
  cyan: "#8DEBF0"
  receipt-paper: "#F2F0E8"
  receipt-ink: "#161616"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "8.6cqw"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "\"wdth\" 125"
  numeral:
    fontFamily: "Archivo, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "22cqw"
    fontWeight: 850
    lineHeight: 0.9
    letterSpacing: "-0.03em"
    fontFeature: "\"tnum\""
    fontVariation: "\"wdth\" 125"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "6.4cqw"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.015em"
    fontVariation: "\"wdth\" 125"
  title:
    fontFamily: "Archivo, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "4.6cqw"
    fontWeight: 500
    lineHeight: 1.25
  body:
    fontFamily: "Archivo, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "4.2cqw"
    fontWeight: 450
    lineHeight: 1.32
  label:
    fontFamily: "Archivo, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "3.3cqw"
    fontWeight: 500
    lineHeight: 1.1
  mono:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, Liberation Mono, monospace"
    fontSize: "4.3cqw"
    fontWeight: 500
    lineHeight: 1.45
rounded:
  stage: "22px"
  card: "3cqw"
  panel: "4cqw"
  pill: "99cqw"
  round: "50%"
spacing:
  xs: "2cqw"
  sm: "4cqw"
  md: "7cqw"
  row: "3.6cqw"
  gutter: "7cqw"
components:
  button-start:
    backgroundColor: "{colors.wrapped-green}"
    textColor: "#111111"
    rounded: "{rounded.pill}"
    padding: "4.4cqw 9cqw"
  button-option:
    backgroundColor: "{colors.control-dark}"
    rounded: "{rounded.pill}"
    padding: "4.4cqw 6cqw"
  button-option-right:
    backgroundColor: "{colors.wrapped-green}"
    textColor: "#111111"
  button-icon:
    backgroundColor: "{colors.control-dark}"
    textColor: "{colors.bone-white}"
    rounded: "{rounded.round}"
    size: "14cqw"
  button-icon-primary:
    backgroundColor: "{colors.wrapped-green}"
    textColor: "#111111"
    rounded: "{rounded.round}"
    size: "17cqw"
  chrome-button:
    textColor: "{colors.bone-white}"
    rounded: "{rounded.round}"
    size: "10.4cqw"
  now-playing-pill:
    textColor: "{colors.bone-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2.5cqw 4.6cqw"
  terminal:
    textColor: "{colors.bone-white}"
    typography: "{typography.mono}"
    rounded: "{rounded.panel}"
  receipt:
    backgroundColor: "{colors.receipt-paper}"
    textColor: "{colors.receipt-ink}"
    padding: "5.4cqw 5.4cqw 7cqw"
---

# Design System: Claude Wrapped

## Overview

**Creative North Star: "The Heat Map That Listens"**

Every screen is a charcoal field whose edges burn. A tiny noise-driven heat field (72x128 px) is rendered live, mapped through a thermal colour ramp, then stretched and blurred into soft banded glows that ripple inward from the edges or outward from a point, and swell on every kick drum of the generated soundtrack. Over it, fine film grain jitters in steps. One centered statement sits in the cool dark middle, set in extended heavy Archivo in that slide's single pastel accent, with white reserved for the number or name that matters.

The system is a 9:16 stage, sized by container-query width (cqw) so a phone and a desktop frame scale identically, and the 1080x1920 share card and share video are drawn from the same ground, glow ramps, grain and type. It is dense with numbers but never a dashboard: each number is staged as one reveal (rise, pop, blur-in, count-up), and lists read as ruled rankings, not tables.

The direction follows the owner's binding reference (Spotify Wrapped 2026: dark ground, green with neon accents, heavy grain, wave ripples, audio-reactive shapes) without borrowing any logo. The rejected predecessor was cut-paper confetti: flat colour blocks and stickers.

**Key Characteristics:**
- Charcoal ground, live blurred thermal glow at the edges, animated grain over everything.
- One pastel accent per slide; bone white for the single emphasis; green only for the go/make action.
- Archivo at full width (wdth 125) and 800 to 850 weight for display; normal width for body.
- Centered composition, hairline-ruled lists, pill and circle controls, no cards-with-shadows grid.
- Motion is the medium: staggered reveals, glows that breathe with the music, honoured by reduced-motion.

## Colors

A neutral charcoal night lit from the edges by saturated thermal glows, with one soft pastel voice per slide.

### Primary
- **Wrapped Green** (wrapped-green): the action colour. Only the "Let's go" start pill, the primary make-a-video circle, the correct quiz answer, focus rings, text selection and video progress. Text on it is near-black (#111).

### Secondary (slide accents, one per slide)
- **Lime** (lime): cover, intro, top model, biggest day, the bill. Warmest, most celebratory.
- **Lavender** (lavender): quiz, hours, model tease, languages, clock, top percent.
- **Coral** (coral): prompts, projects, genres, receipts, personality tease.
- **Cyan** (cyan): first prompt, Claude app, toolbox, your-year story.

The accent is set once per slide (`--ac`, inherited as `currentColor`) and drives headlines, list hairlines, terminal border tint and chart marks. The personality slide snaps the personality's own colour to the nearest of these four by hue.

### Tertiary (glow ramps)
Glow is a colour ramp, not a flat fill. Three ramps, outer rim to hot core:
- **Thermal**: deep green #2F8F2A, green #49B83A, red #EE5B52, violet #8E80FF, aqua #59D8E2, ice #DDFBFF.
- **Aurora**: indigo #3A22B8, violet #7464FF, aqua #5CD9E6, leaf #8CC83C, pale lime #D9FF9E.
- **Ember**: oxblood #7A2A22, coral-red #E8544A, green #3FD46C, blue #3A86FF, ice #B4F4FF.

Low heat fades to transparent, so the charcoal always shows through the centre.

### Neutral
- **Charcoal** (charcoal): the ground of the share card and video, and the halo colour behind slide text.
- **Stage Black** (stage-black): the stage base, under glow and grain.
- **Surround Black** (surround-black): the page outside the stage on desktop, washed by a faint blurred backdrop.
- **Control Dark** (control-dark): fill of quiz pills and end-screen icon buttons.
- **Bone White** (bone-white): emphasis words, big numerals, chrome icons, progress fill.
- **Receipt Paper / Receipt Ink**: the thermal receipt only.

### Named Rules
**The One Voice Rule.** A slide speaks in exactly one pastel accent. Bone white is the emphasis inside it; a second pastel never appears as text on the same slide.

**The Green Means Go Rule.** Wrapped Green marks an action or a correct result, never a heading or decoration.

## Typography

**Display Font:** Archivo variable (self-hosted, inlined as woff2 at build time; weight 100 to 900, width 62 to 125), with Helvetica Neue, Arial fallback
**Body Font:** Archivo at normal width
**Label/Mono Font:** system monospace (ui-monospace, SF Mono, Menlo, Consolas) for the terminal and the receipt

**Character:** Extended, heavy and tightly tracked for statements and numbers, so a single line fills the frame like a poster; normal-width Archivo at 450 to 500 keeps the supporting sentences friendly and quick.

### Hierarchy
- **Display** (800, wdth 125, 8.6cqw, 1.02): slide statements; the cover title runs at 12.5cqw. A body-weight name line may sit above it at half size.
- **Numeral** (850, wdth 125, up to 22cqw, 0.9, tabular): the hero number, sized down by string length so it always fits.
- **Headline** (800, wdth 125, 6.4cqw, 1.08): secondary statements and list item names (6.2cqw in rankings).
- **Title** (500, 4.6cqw, 1.25): the line that explains a number.
- **Body** (450, 4.2cqw, 1.32): sentences, captions, Claude-written notes.
- **Label** (500 with 800 uppercase section name, 3.3cqw): the now-playing pill only.
- **Mono** (500, 4.3cqw terminal / 3.1cqw receipt).

All display and body text uses `text-wrap: balance` or `pretty`; numbers use tabular figures.

### Named Rules
**The Full-Width Rule.** Anything that is a statement or a number is set at wdth 125. Normal width is for sentences only.

## Layout

A single 9:16 stage, at most 940px tall with a 22px radius on desktop and full-bleed 100dvh on phones (below 640px wide or 520px tall). Every internal measurement is in cqw of the stage. Slides pad 21cqw top (room for chrome), 7cqw sides, 12cqw bottom (room for the progress line).

Content is a centered vertical column. Flexible spacers push a statement to the optical middle, or split a slide into headline top / evidence middle / footnote bottom. Vertical rhythm steps are 2, 4 and 7cqw. Lists span the full content width. Desktop adds round previous/next buttons outside the stage, hidden below 900px.

## Elevation & Depth

Depth comes from light, not shadow. The glow sits behind content, grain sits above everything (soft-light at 0.5 plus a 0.07 normal layer), and text holds against the glow with a soft charcoal halo (text-shadow in charcoal, 3cqw and 1cqw). Translucent dark surfaces with backdrop blur (chrome, terminal, personality code tiles) float over the glow. True shadows are limited to three objects: the stage itself on desktop, the receipt (it is paper), and the share card inside the video.

### Shadow Vocabulary
- **Stage lift** (`box-shadow: 0 40px 120px -20px rgba(0,0,0,.85), 0 0 0 1px rgba(255,255,255,.05)`): the desktop stage frame.
- **Paper drop** (`box-shadow: 0 5cqw 12cqw -4cqw rgba(0,0,0,.7)`): the receipt.
- **Text halo** (`text-shadow: 0 0 3cqw rgba(27,27,27,.85), 0 0 1cqw rgba(27,27,27,.6)`): all slide text, never on controls.

### Named Rules
**The Light-Not-Shadow Rule.** A surface earns separation from blur and translucency over the glow, not from a drop shadow.

## Shapes

Two shapes do almost everything: the full pill (99cqw radius) and the circle. Panels that hold content (terminal, code tiles, share card image) use gentle 3 to 4cqw corners. Lists have no containers at all, only 1px hairlines in the accent. The receipt is the one hard-edged object, with a zigzag tear cut by a mask. Icons are stroked SVG line icons, 2px stroke, round caps and joins.

## Components

### Buttons
- **Start pill:** Wrapped Green, near-black text, extended 800 at 5.4cqw with a play glyph; scales 1.04 on hover. The only text button with a fill.
- **Quiz option:** dark pill (control-dark) with a 0.45cqw accent border and extended numerals; scales 1.02 on hover. The right answer turns green with a check; wrong answers fade to 0.35 and shake.
- **Focus:** 0.6cqw Wrapped Green outline, 0.6 to 0.8cqw offset, on every control.

### Chrome
- **Round buttons** (back, pause, sound): 10.4cqw circles of rgba(20,20,20,.55) with 10px backdrop blur, bone-white line icons.
- **Now-playing pill:** centered between them, same translucent material, carrying the uppercase section name and the year.
- **Progress:** one hairline bar at the bottom, bone white at 0.28 track, solid fill.

### Ranked list
Ruled rows: top border then a 1px accent hairline under each row. Row = rank numeral (400), extended 800 name with an optional small subline, value or a small play triangle on the right. The top row's name and numeral go bone white. A compact variant shrinks names to 4.8cqw. Stat lines use the same rules with a big white extended numeral left and a label right.

### Terminal
Translucent near-black panel (rgba(14,14,14,.72), blur 6px), accent-tinted hairline border, three muted dots in the title bar, monospace text typed out with an accent block cursor.

### Thermal Receipt
Off-white paper, monospace ink, centered uppercase tracked header, dashed rules, line items with tabular values, a drawn barcode and a zigzag torn bottom. Prints in with a downward clip reveal.

### End-screen icon row
Icon-only circles: a 17cqw green primary (make video, with a progress ring and a ready badge) and 14cqw dark circles with a translucent bone-white border (share, save, replay). Accessible names live in aria-label and title. Accent swatches above re-theme the share card.

### Share card and video
1080x1920 canvas in the same world: charcoal ground, a still frame of the chosen glow ramp blurred, per-pixel grain, extended Archivo title in the theme accent, a ruled personality panel and stat blocks. The video replays a compressed story with the live soundtrack.

## Do's and Don'ts

### Do:
- **Do** give each slide one accent from lime, lavender, coral, cyan, and set emphasis in bone white.
- **Do** pair the accent with a glow ramp (thermal, aurora or ember) and let the glow occupy edges or rings, keeping the centre dark for text.
- **Do** set statements and numbers in Archivo at wdth 125, 800 or heavier, centered.
- **Do** rule lists with 1px accent hairlines and let the top item go white.
- **Do** size everything in cqw of the stage so the share card, video and live slides stay one system.
- **Do** keep Claude-written copy (copy.json) to words; every number comes from the computed data.
- **Do** keep the AIS lockup untouched and the unofficial-fan-project line on the end screen.

### Don't:
- **Don't** use Wrapped Green for headings, decoration or a slide accent; it marks actions and correct answers.
- **Don't** put two pastel accents in text on one slide.
- **Don't** wrap content in shadowed cards; separate with hairlines, translucency and blur.
- **Don't** let the glow cover the centre of a text slide.
- **Don't** use Spotify's or Anthropic's logos, or return to flat cut-paper colour blocks and stickers.
