---
name: Tamara feelgood
description: Personal training and coaching for women; CI 2026 colour fields, Ashford display type and the 15-segment scale.
colors:
  pink: "#E50076"
  pink-deep: "#C80067"
  pink-tint: "#FDE6F6"
  rosa: "#FD83D2"
  lila: "#BAB6EF"
  helllila: "#DDCDFA"
  orange: "#FA8357"
  ink: "#313939"
  ink-muted: "#5C6464"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "TAN Ashford, Playfair Display, Georgia, serif"
    fontSize: "clamp(3rem, 7.2vw, 6.5rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "TAN Ashford, Playfair Display, Georgia, serif"
    fontSize: "clamp(2.25rem, 4.4vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  title:
    fontFamily: "TAN Ashford, Playfair Display, Georgia, serif"
    fontSize: "clamp(1.6rem, 2.6vw, 2.3rem)"
    fontWeight: 400
    lineHeight: 1.05
  quote:
    fontFamily: "TAN Ashford, Playfair Display, Georgia, serif"
    fontSize: "clamp(1.5rem, 2.8vw, 2.4rem)"
    fontWeight: 400
    lineHeight: 1.25
  script:
    fontFamily: "Biro Script Plus, Playfair Display, Georgia, serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.4rem)"
    fontWeight: 400
    lineHeight: 1.1
  lead:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1.4
rounded:
  segment: "3px"
  field: "12px"
  row: "16px"
  card: "28px"
  pill: "999px"
  arch: "999px 999px 28px 28px"
  circle: "50%"
spacing:
  chip-gap: "8px"
  stack: "16px"
  inline: "28px"
  block: "40px"
  gutter: "clamp(20px, 4.5vw, 72px)"
  section: "clamp(80px, 11vw, 160px)"
  container: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "18px 28px"
  button-primary-hover:
    backgroundColor: "{colors.pink-deep}"
    textColor: "{colors.white}"
  button-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.pink}"
    rounded: "{rounded.pill}"
    padding: "18px 28px"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 15px"
  chip-hover:
    backgroundColor: "{colors.pink-tint}"
  chip-selected:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.white}"
  fact-pill:
    backgroundColor: "{colors.helllila}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "7px 14px"
  input-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0 16px"
    height: "52px"
  form-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "40px 36px 32px"
  offer-row:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.row}"
    padding: "20px 16px"
  scale-segment:
    rounded: "{rounded.segment}"
    height: "30px"
---

# Design System: Tamara feelgood

## Overview

**Creative North Star: "Fifteen Warm Minutes"**

The system is built around the CI 2026 palette laid down as full-bleed colour fields, one field per section: Rosa for the entry, white for reading, Lila for client voices, Pink for the closing call, Orange for the event band and the newsletter. Large, regular-weight Ashford headlines sit directly on those fields, each followed by a small lowercase script subline in Tamara's voice. Body copy is a friendly grotesk at comfortable reading lengths. Density is low: sections breathe on 80 to 160px of vertical padding, and each one carries a single idea.

The form language is soft and personal. Everything interactive is a pill, every photo of a person is a circle or an arch, and the one true container (the enquiry card) is white with a large 28px radius. The recurring ornament is the 15-segment scale: fifteen short rounded bars in three phase colours, standing for the free 15-minute first conversation. It fills in once on load in the hero, comes back as a still miniature in the closing section, and doubles as the carousel pager.

Depth comes from colour fields first. Shadows appear only on the enquiry card and as a hover lift on buttons, always tinted toward the brand wine, never neutral grey.

Fonts: the licensed CI faces (TAN Ashford, Biro Script Plus) are wired through `data/brandfonts.yaml` and load automatically once their woff2 files are placed in `static/fonts/`. Until then Playfair Display stands in for Ashford and for the script; the display and script stacks list the CI face first. The text face is Hanken Grotesk from Google Fonts, used in place of HK Grotesk Pro by decision.

**Key Characteristics:**
- Full-bleed CI colour fields, one per section, flat, no gradients.
- Ashford display at weight 400 only, followed by a lowercase script subline.
- Pills for actions and choices, circles and arches for people, a 28px-radius white card for the form.
- The 15-segment scale as the system's signature ornament.
- Strict text-on-colour pairing: white text only on Pink, ink text on the light fields.

## Colors

A warm, saturated pink-and-violet palette with an orange accent, carried on flat fields and a single dark grey-green ink.

### Primary
- **Feelgood Pink** (#E50076): action and navigation. Primary buttons, the nav bar and footer, selected chips, focus outlines, the closing-section field, script sublines on white. Its darker press state is **Deep Pink** (#C80067), used only for button hover. **Pink Blush** (#FDE6F6) is the chip hover tint.

### Secondary
- **Rosa** (#FD83D2): the entry field. The hero is a full Rosa ground; it also fills the "future" segments of the mini scale on Pink and is the text-selection colour.
- **Lila** (#BAB6EF): the client-voices field and the ring/hover colour of package rows.

### Tertiary
- **Orange** (#FA8357): the accent field, used sparingly: the time-limited event band above the hero and the newsletter section. Always with ink text.
- **G&G Helllila** (#DDCDFA): the quietest field, used for the qualification pills in the about section. Its broader role in the CI (G&G) is still open.

### Neutral
- **Feelgood Ink** (#313939): all text on white and on the light fields, the dark middle phase of the scale, input borders, the rule above the offer list.
- **Muted Ink** (#5C6464): secondary text on white only (optional-field hints); 6:1 on white.
- **White** (#FFFFFF): reading sections, the enquiry card, text on Pink.

### Named Rules
**The Contrast Pairing Rule.** White text appears only on Pink. On Rosa, Lila, Helllila and Orange, text is always Feelgood Ink. Pink text appears only on white. When a pink element sits on a light field, it is a filled pink shape with white text (button), never pink type.

**The One Field Per Section Rule.** Each section is one flat CI colour, edge to edge. Colour changes happen at section boundaries, not inside them; the legacy gradient classes were flattened to solid Pink, and gradients stay out.

**The Accent Stays Rare Rule.** Orange appears as at most a thin band and one late section per page.

## Typography

**Display Font:** TAN Ashford (active fallback: Playfair Display, then Georgia)
**Subline Font:** Biro Script Plus (active fallback: Playfair Display, then Georgia)
**Body Font:** Hanken Grotesk (Google Fonts; the free release of the CI face HK Grotesk Pro, chosen for the web on 2026-11-21), then Helvetica Neue, Arial

**Character:** A high-contrast editorial serif at large sizes against an open, friendly grotesk; the script adds Tamara's handwritten aside.

### Hierarchy
- **Display** (400, clamp(3rem, 7.2vw, 6.5rem), 0.95): the hero headline; a slightly smaller step (clamp(2.6rem, 6vw, 5.25rem)) for the closing headline on Pink. Balanced wrapping.
- **Headline** (400, clamp(2.25rem, 4.4vw, 3.75rem), 1.02): section headings.
- **Title** (400, clamp(1.6rem, 2.6vw, 2.3rem), 1.05): offer row titles; the form card title at 2.2rem (1.85rem on mobile).
- **Quote** (400, clamp(1.5rem, 2.8vw, 2.4rem), 1.25): client quotes, pulled highlights, and the about statement (one step smaller). Quotes longer than about 420 characters switch to body grotesk at clamp(1.05rem, 1.4vw, 1.25rem), 1.65, max 46em.
- **Script** (400, clamp(1.5rem, 2.6vw, 2.4rem), 1.1): lowercase sublines directly under a headline. Pink on white, white on Pink, ink on Rosa and Orange.
- **Lead** (400, 1.3rem, 1.5): the opening paragraph under a section heading; the hero lead runs clamp(1.1rem, 1.4vw, 1.3rem) at max 34em.
- **Body** (400, 16px, 1.65): running text at max 38em.
- **Label** (700, 0.95rem): form labels and the chip legend; buttons use the same weight at 1.08rem.

### Named Rules
**The Regular Ashford Rule.** Ashford is set at weight 400 only, with -0.01em tracking at display sizes. Hierarchy comes from size, not weight.

**The Script Whisper Rule.** Script is always a short lowercase subline directly beneath a headline, never a heading by itself and never body text.

**The Sentence Case Rule.** Buttons, chips, links and labels in the new component language are sentence case (the Brevo button is forced to `text-transform: none` to match).

## Layout

Single-column flow of full-bleed sections; content sits in a centred container (max 1320px) with a fluid gutter (clamp(20px, 4.5vw, 72px)). Sections pad clamp(80px, 11vw, 160px) top and bottom. The fixed pink nav is 84px tall (76px under 620px), and the first section adds that height to its top padding.

Grids are asymmetric two-column splits: hero copy against a 360 to 480px form column, about at 5:7 (portrait : copy), newsletter at 5:6. Offers are a full-width ruled list, not cards: each row is image, title, text, arrow (96px / 5fr / 6fr / 48px).

Responsive steps: at 1080px the hero stacks and offer rows collapse to image + title/text + arrow; at 820px about and newsletter stack; at 620px the form card moves directly under the hero intro (the scale and phases follow it), phases become a single column, and offer images shrink to 56px.

Internal rhythm: 8px between chips and pills, 16px between form fields, 28px row gaps, 40px before action groups.

## Elevation & Depth

Mostly flat; depth is carried by the change of colour field between sections. Shadows are reserved for the enquiry card and for hover lift on buttons, and they are tinted with the brand wine or pink rather than neutral grey.

### Shadow Vocabulary
- **Card lift** (`box-shadow: 0 24px 60px -24px rgba(122, 0, 63, 0.35)`): the white enquiry card on Rosa. The only resting shadow.
- **Pink hover glow** (`box-shadow: 0 12px 24px -10px rgba(229, 0, 118, 0.6)`): primary button hover/focus, together with a 2px rise.
- **Light hover glow** (`box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.35)`): white button on Pink, hover/focus.
- **Field focus halo** (`box-shadow: 0 0 0 4px rgba(229, 0, 118, 0.18)`): text inputs on focus, with a Pink border.
- **Photo ring** (`box-shadow: 0 0 0 4px #fff, 0 0 0 8px <row colour>`): a double ring around round offer images, in the row's CI colour.

### Named Rules
**The Flat-At-Rest Rule.** Only the enquiry card casts a shadow at rest. Everything else lifts only on hover or focus.

## Shapes

Soft and round throughout. Pills (999px) for every action, choice chip, fact tag and the Brevo button; 12px for text fields; 16px for the hover fill of offer rows; 28px for the enquiry card (22px on mobile). People are shown in circles (form portrait with a 6px white border overlapping the card's top edge, round offer images) or as an arch (portrait with a full round top and 28px bottom corners). The only small radius is the 3px of scale segments and carousel dots, which keeps them reading as bars.

## Components

### Buttons
Confident, round, and lifted on hover.
- **Shape:** full pill (999px).
- **Primary:** Feelgood Pink fill, white 700 text at 1.08rem, padding 18px 28px; full width inside the form.
- **Hover / Focus:** Deep Pink fill, 2px rise, pink glow; transition 0.2s on cubic-bezier(0.16, 1, 0.3, 1).
- **Light:** white fill, Pink text, for use on the Pink field; hover deepens the text to #B30060 and adds a dark glow.

### Text links
Ink, 700, underlined with a 2px Pink underline at 6px offset, followed by the inline SVG arrow, which slides 4px right on hover. On Pink the link and its underline are white. Small inline links (consent, WhatsApp alternative) are ink with a plain 3px-offset underline.

### Chips
- **Style:** white with a 2px Pink border, ink text at 0.95rem, padding 8px 15px, pill.
- **State:** hover tints to Pink Blush; checked fills Pink with white text (0.18s colour transition); keyboard focus draws a 2px ink outline. Chips are visually styled checkboxes, so multiple selection is allowed.
- **Fact pills:** non-interactive Helllila pills (7px 14px, 0.92rem) for qualifications.

### Cards / Containers
- **Corner Style:** 28px (22px on mobile).
- **Background:** white, on the Rosa field.
- **Shadow Strategy:** card lift (see Elevation).
- **Border:** none.
- **Internal Padding:** 40px 36px 32px (32px 22px 26px on mobile).
- The enquiry card is the only card in the system; offers are a list, not cards.

### Inputs / Fields
- **Style:** 52px tall, white, 2px ink border, 12px radius, 16px horizontal padding, 1rem grotesk. Labels sit above in Label style.
- **Focus:** border turns Pink plus the 4px pink halo.
- **Checkbox:** native, 20px, accent colour Pink.
- **Third-party forms (Brevo):** restyled cosmetically to match: 2px ink 12px-radius fields on white, pill button, ink required marker.

### Navigation
The inherited theme nav, recoloured: a fixed Feelgood Pink bar with the white wordmark logo (60px) and white bold uppercase links; the mobile menu opens on the same Pink with white burger lines. Global focus outline is 2px Pink at 3px offset (white inside the Pink closing section).

### The 15-Segment Scale (signature)
Fifteen equal bars in a grid (5px gap, 30px tall, max 720px; 22px tall and 3px gap on mobile) with 3px corners, grouped into three phases of five. On Rosa: Pink, Ink, White. On Pink (mini, 14px tall, max 420px): White, translucent white (45%), Rosa. In the hero the bars rise once on load (scaleY 0.3 to 1, 520ms, 55ms stagger, cubic-bezier(0.16, 1, 0.3, 1)); the mini scale is still. A three-column phase list sits under the hero scale, aligned to the three groups. The carousel pager reuses the vocabulary: 32 by 10px bars, 3px corners, 25% ink, active bar solid ink. Decorative, `aria-hidden`.

### Offer Row (signature)
A ruled list (2px ink rule on top, 25%-ink hairlines between rows). Each row carries its CI colour in a custom property: the round image is ringed in that colour, and on hover/focus the whole row fills with it (16px radius), indents 12px, and the arrow slides 6px right. A Pink row switches its text to white on hover, following the Contrast Pairing Rule.

### Event Band
A thin Orange band directly under the nav, shown only until the event end date (client-side check). Ashford event title at 1.5rem, date and place in body, and a bold underlined ink link with the arrow.

## Do's and Don'ts

### Do:
- **Do** reference the CI colours through the `--tf-*` custom properties, never raw hex in new rules.
- **Do** give each section one flat CI field and pick text colour by the Contrast Pairing Rule: white only on Pink (#E50076), ink (#313939) on Rosa, Lila, Helllila and Orange, Pink text only on white.
- **Do** follow every display or headline with a short lowercase script subline when the section needs a personal aside.
- **Do** use pills (999px) for actions and choices, circles or the arch for people, and 28px for the one white card.
- **Do** reuse the 15-segment scale (5/5/5 phases) as the ornament for anything about the first conversation or for progress and paging.
- **Do** use the inline SVG arrow (`icon-arrow.html`, currentColor, 1em) for directional links.
- **Do** honour `prefers-reduced-motion`: the scale animation and button/row transitions switch off.

### Don't:
- **Don't** put white text on Rosa, Lila, Helllila or Orange, or pink text on any coloured field.
- **Don't** use gradients, neutral grey drop shadows or a resting shadow on anything but the enquiry card.
- **Don't** set Ashford bold; size carries the hierarchy.
- **Don't** use the script face for headings, buttons or body copy.
- **Don't** uppercase buttons, chips or links in the new component language.
- **Don't** build offers as equal-sized image cards; they are a ruled list of rows.
- **Don't** use more than a band plus one section of Orange on a page.
