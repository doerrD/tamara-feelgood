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
  ink-deep: "#1F2525"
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
  reading-body:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.06rem"
    fontWeight: 400
    lineHeight: 1.75
  fact-text:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 400
    lineHeight: 1.55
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
  subpage-head:
    backgroundColor: "{colors.lila}"
    textColor: "{colors.ink}"
  package-section-tint:
    backgroundColor: "{colors.helllila}"
    textColor: "{colors.ink}"
  guide-row:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.row}"
    padding: "20px 16px"
  color-key:
    rounded: "{rounded.segment}"
    width: "22px"
    height: "10px"
  price-row:
    textColor: "{colors.ink}"
    padding: "14px 0"
  check-disc:
    rounded: "{rounded.circle}"
    size: "26px"
    padding: "4px"
  funfact-row:
    textColor: "{colors.ink}"
    typography: "{typography.fact-text}"
    padding: "20px 0"
  story-mark:
    textColor: "{colors.pink}"
    width: "180px"
  story-text:
    textColor: "{colors.ink}"
    typography: "{typography.reading-body}"
    width: "40em"
  story-statement:
    textColor: "{colors.ink}"
    typography: "{typography.quote}"
  page-head:
    backgroundColor: "{colors.lila}"
    textColor: "{colors.ink}"
  prose-column:
    textColor: "{colors.ink}"
    typography: "{typography.reading-body}"
    width: "68ch"
  legal-counter:
    textColor: "{colors.pink}"
  textarea-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
    height: "112px"
  success-note:
    backgroundColor: "{colors.helllila}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "14px 16px"
  units-row:
    textColor: "{colors.ink}"
    padding: "18px 0"
  date-row:
    textColor: "{colors.ink}"
    padding: "12px 0"
  next-date-pill:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  site-header:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.white}"
    height: "84px"
  header-cta:
    backgroundColor: "{colors.white}"
    textColor: "{colors.pink}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
  mobile-menu:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.white}"
    padding: "24px clamp(20px, 4.5vw, 72px) 40px"
  site-footer:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.white}"
    padding: "clamp(64px, 8vw, 104px) 0 32px"
---

# Design System: Tamara feelgood

## Overview

**Creative North Star: "Fifteen Warm Minutes"**

The system is built around the CI 2026 palette laid down as full-bleed colour fields, one field per section: Lila for the entry, for client voices, for the head of every subpage and for the closing contact section, white for reading, Helllila and white alternating under a run of same-kind content sections (the package sections), Pink for the closing call, Orange for the event band and the newsletter. Large, regular-weight Ashford headlines sit directly on those fields, each followed by a small lowercase script subline in Tamara's voice. Body copy is a friendly grotesk at comfortable reading lengths. Density is low: sections breathe on 80 to 160px of vertical padding, and each one carries a single idea.

The form language is soft and personal. Everything interactive is a pill, every photo of a person is a circle or an arch, and the one true container (the enquiry card) is white with a large 28px radius. Structured information (offers, prices, inclusions, facts) is set as ruled lists, never as tiles or cards. The recurring ornament is the 15-segment scale: fifteen short rounded bars in three phase colours, standing for the free 15-minute first conversation. It fills in once on load in the hero, fills once more as a miniature when the closing section scrolls into view, and doubles as the carousel pager.

Depth comes from colour fields first. Shadows appear only on the enquiry card and as a hover lift on buttons, always tinted toward the brand wine, never neutral grey.

Fonts: the licensed CI faces (TAN Ashford, Biro Script Plus) are wired through `data/brandfonts.yaml` and load automatically once their woff2 files are placed in `static/fonts/`. Until then Playfair Display stands in for Ashford and for the script; the display and script stacks list the CI face first. The text face is Hanken Grotesk, used in place of HK Grotesk Pro by decision. Hanken Grotesk and Playfair Display are self-hosted from their Google Fonts release (variable woff2, latin and latin-ext subsets, in `static/fonts/`); `assets/css/brand-fonts.css` declares all faces and is concatenated into the single CSS bundle, and the latin files of both are preloaded. No request goes to Google.

Coverage: the system is live on the homepage (`layouts/home.html`), the Personal Training page (`layouts/personaltraining/single.html`), the TRE page (`layouts/tre/single.html`), the About me page (`layouts/aboutme/single.html`), the contact page (`layouts/kontakt/single.html`), the Marchtrenk Pilates page (`layouts/marchtrenk/single.html`, content in `data/marchtrenk.yaml`) and the reading pages: Impressum (`layouts/impressum/single.html`), Datenschutz (`layouts/privacy/single.html`), and AGB and /danke/ through `layouts/default/single.html`. Home, Personal Training, TRE, About me and Marchtrenk share the enquiry form partial, home and TRE share the voices partial, and the reading pages share the slim page head partial (`page-head.html`). The site header and footer are the system's own partials (`_partials/header.html`, `_partials/footer.html`) on every page. There is no theme and no framework any more: `assets/css/custom.css` opens with its own base layer (replacing the former Bootstrap reboot and theme defaults), and `assets/js/site.js` carries all behaviour (voices carousel, scroll-to-top, closing-scale fill, form sending and the contact form's fetch submit). Fitness Welt and Workshops were removed and redirect to the homepage.

**Key Characteristics:**
- Full-bleed CI colour fields, one per section, flat, no gradients.
- Ashford display at weight 400 only, followed by a lowercase script subline.
- Pills for actions and choices, circles and arches for people, a 28px-radius white card for the form.
- Ruled lists (2px ink top rule, hairline rows) for offers, prices, inclusions, facts, contact details and numbered legal sections; the enquiry card stays the only card.
- The 15-segment scale as the system's signature ornament.
- Strict text-on-colour pairing: white text only on Pink, ink text on the light fields.

## Colors

A warm, saturated pink-and-violet palette with an orange accent, carried on flat fields and a single dark grey-green ink.

### Primary
- **Feelgood Pink** (#E50076): action and navigation. Primary buttons, the header bar, mobile menu and footer, selected chips, focus outlines, the closing-section field, script sublines on white, the story marks beside long-form text. Its darker press state is **Deep Pink** (#C80067, `--tf-pink-deep`): button hover and the hover of Pink text on white (light button, header pill). **Pink Blush** (#FDE6F6, `--tf-pink-tint`) is the chip hover tint.

### Secondary
- **Rosa** (#FD83D2): retired as a field after the client feedback of December 2026 ("weniger Rosa, mehr Lila"). The token stays defined but no section, scale or tone uses it; Lila took over the hero, the contact sections and the text selection.
- **Lila** (#BAB6EF): the client-voices field and the page-head field of every subpage (by user decision); also the ring/hover colour of package rows and one of the four package tones.

### Tertiary
- **Orange** (#FA8357): the accent field, used sparingly: the time-limited event band above the hero and the newsletter section. Always with ink text.
- **G&G Helllila** (#DDCDFA): the quietest field. A full section field where a page runs several content sections of the same kind (package sections alternate Helllila and white, starting with Helllila), and the fill of the qualification pills in the about section.

### Neutral
- **Feelgood Ink** (#313939): all text on white and on the light fields, the dark middle phase of the scale, input borders, the rule above the offer list. **Deep Ink** (#1F2525, `--tf-ink-deep`) is its hover state on ink fills (scroll-to-top button).
- **Muted Ink** (#5C6464): secondary text on white only (optional-field hints, package notes on white); 6:1 on white. On Helllila and every other coloured field the same notes switch to Feelgood Ink.
- **White** (#FFFFFF): reading sections, the enquiry card, text on Pink.

### Named Rules
**The Contrast Pairing Rule.** White text appears only on Pink. On Rosa, Lila, Helllila and Orange, text is always Feelgood Ink. Pink text appears only on white. When a pink element sits on a light field, it is a filled pink shape with white text (button), never pink type.

**The One Field Per Section Rule.** Each section is one flat CI colour, edge to edge. Colour changes happen at section boundaries, not inside them; the legacy gradient classes were flattened to solid Pink, and gradients stay out.

**The Accent Stays Rare Rule.** Orange appears as at most a thin band and one late section per page.

**The Package Tone Rule.** An item that recurs across a page (a package) owns one CI colour, set per item as a tone pair: Lila, Helllila or Orange with ink, or Pink with white. The tone appears only as small marks (the colour key, check discs) and as the hover fill of its guide row. It never becomes the section field; the field follows the page rhythm (Helllila / white). A single section with tone marks (an info checklist, a lone price list) picks one tone the same way.

## Typography

**Display Font:** TAN Ashford (active fallback: Playfair Display, then Georgia)
**Subline Font:** Biro Script Plus (active fallback: Playfair Display, then Georgia)
**Body Font:** Hanken Grotesk (Google Fonts; the free release of the CI face HK Grotesk Pro, chosen for the web on 2026-11-21), then Helvetica Neue, Arial

**Character:** A high-contrast editorial serif at large sizes against an open, friendly grotesk; the script adds Tamara's handwritten aside.

### Hierarchy
- **Display** (400, clamp(3rem, 7.2vw, 6.5rem), 0.95): the hero headline and the subpage head title (clamp(2.6rem, 12vw, 3.4rem) under 620px); a slightly smaller step (clamp(2.6rem, 6vw, 5.25rem)) for the closing headline on Pink, the contact headline at the end of a subpage and the form headline on the contact page; a smaller step again (clamp(2.6rem, 6vw, 4.75rem)) for the title in the slim page head of reading pages. Balanced wrapping.
- **Headline** (400, clamp(2.25rem, 4.4vw, 3.75rem), 1.02): section headings, including package titles (balanced wrapping).
- **Title** (400, clamp(1.6rem, 2.6vw, 2.3rem), 1.05): offer row titles; the form card title at 2.2rem (1.85rem on mobile).
- **Quote** (400, clamp(1.5rem, 2.8vw, 2.4rem), 1.25): client quotes, pulled highlights (line-height 1.2, max 24em), the story statement (clamp(1.6rem, 2.8vw, 2.4rem), line-height 1.2, balanced), the about statement (one step smaller) and the contact statement (clamp(1.5rem, 2.4vw, 2rem), line-height 1.2, max 22em, balanced, under a 2px ink rule). Quotes longer than about 420 characters switch to body grotesk at clamp(1.05rem, 1.4vw, 1.25rem), 1.65, max 68ch.
- **Script** (400, clamp(1.5rem, 2.6vw, 2.4rem), 1.1): lowercase sublines directly under a headline. Pink on white, white on Pink, ink on Rosa, Lila and Orange. The subpage-head subline wraps balanced.
- **Lead** (400, 1.3rem, 1.5): the opening paragraph under a section heading; the hero lead runs clamp(1.1rem, 1.4vw, 1.3rem) at max 34em.
- **Body** (400, 16px, 1.65): running text at the shared measure, max 68ch (`--measure`), so lines stay within 65–75 characters. Running text (paragraphs, list items, definitions, quotes) wraps with `text-wrap: pretty`, so no single word is left alone on the last line; headings keep `balance`.
- **Reading body** (400, 1.06rem, 1.75): long-form personal story text in the story rail (max 40em, 1.4rem between paragraphs) and legal prose (max 68ch, 1.2rem between paragraphs). Deliberately a step above Body for sustained reading.
- **Prose heading** (display face, 400, clamp(1.5rem, 2.4vw, 1.9rem), 1.2): section headings inside legal prose; balanced wrapping and automatic hyphenation, so long German compounds break instead of overflowing.
- **Legal counter** (display face, 400, 1.7rem, 1.2, Pink, lining figures): the number of each top-level legal section.
- **Page meta** (Body at 700, Ink, lining figures): one metadata line under the slim page head title, such as "Stand: 01.03.2024".
- **Menu link** (display face, 400, clamp(1.7rem, 7vw, 2.2rem), 1.1, white): the links of the full-screen mobile menu.
- **Fact text** (400, 1.08rem, 1.55): the rows of the fun-facts list; short standalone statements read a touch larger than Body.
- **Story mark** (display face, 400, clamp(1.6rem, 2.4vw, 2.1rem), 1.1, Pink): the year or word set in the margin of the story rail.
- **Price figure** (display face, 400, 1.6rem in the head, clamp(1.7rem, 2.4vw, 2.1rem) in package lists, 1.35rem in the head on mobile, line-height 1, no wrap): the value column of the ruled price list.
- **Unit time** (display face, 400, clamp(2.6rem, 5vw, 4rem), line-height 1, lining figures): the class times in the units list, with the unit name beside it in the display face at clamp(1.5rem, 2.4vw, 2rem) and the weekday below it in body grotesk at 0.95rem.
- **Date row** (body, 1.08rem, lining and tabular figures): the course-date list; the next date in 700. Dates are written short in German, weekday and month abbreviated ("Mo, 23. Nov"), formatted in the template.
- **Label** (700, 0.95rem): form labels and the chip legend; buttons use the same weight at 1.08rem. Price-list labels and small list titles ("Das ist dabei", or an intro sentence standing as list title) run 700 at 1.05rem, line-height 1.4; the "from" price in guide rows is 700 at body size; the package "fit" line is body text in 700; the contact head question ("Du bist hier richtig, wenn…") is 700 at 1.15rem. Header links and footer column titles run 700 at 1rem, the header pill 700 at 0.98rem (0.92rem at 620px), the footer bottom bar body at 0.95rem.

### Named Rules
**The Regular Ashford Rule.** Ashford is set at weight 400 only, with -0.01em tracking at display sizes. Hierarchy comes from size, not weight.

**The Script Whisper Rule.** Script is always a short lowercase subline directly beneath a headline (in the footer, beneath the logo), never a heading by itself and never body text.

**The Plain Metadata Rule.** Metadata (a "Stand: …" date, a version) is never set in script. It sits in the page meta line: Ink, 700, lining figures.

**The Lining Figures Rule.** Numbers that do structural work (legal section counters, metadata dates, class times, course dates, progress counts) use lining figures (`font-variant-numeric: lining-nums`), so the display fallback's old-style figures never wobble on the line.

**The Sentence Case Rule.** Buttons, chips, links and labels in the new component language are sentence case (the Brevo button is forced to `text-transform: none` to match).

**The Small Registered Mark Rule.** A ® inside display or headline type (hero and contact titles, section headings) is set as a small raised superscript at 0.42em with no line-height of its own, so it never pushes the line apart. In body text, labels and buttons the font's own ® stays as it is.

## Layout

Single-column flow of full-bleed sections; content sits in a centred container (max 1320px) with a fluid gutter (clamp(20px, 4.5vw, 72px)). Sections pad clamp(80px, 11vw, 160px) top and bottom. The fixed Pink header is 84px tall (76px under 620px), and the first section adds that height to its top padding. The gutter is exposed globally as `--fg-gutter`.

Grids are asymmetric two-column splits: hero copy against a 360 to 480px form column, about at 5:7 (portrait : copy), newsletter at 5:6. Offers are a full-width ruled list, not cards: each row is image, title, text, arrow (96px / 5fr / 6fr / 48px).

Subpages open with a Lila head instead of a full-image header: top padding is the nav height plus clamp(48px, 6vw, 88px), bottom clamp(64px, 8vw, 112px), copy and arch photo split 7:5. Package sections split 6:5 (text, fit line, price list and button | inclusion checklist and notes). Guide rows use the offer-row grid with a key in place of the image: 22px / 5fr / 6fr / auto (price) / 48px. An info section uses the same 6:5 split (text and note | list title and checklist). A page with only one price list sets it as a single column (max 680px) instead of a split. A long fact list without intro text runs full width in two columns (column gap clamp(32px, 5vw, 72px), 32 to 48px below the heading); the fun-facts list uses the same two-column grid. Long-form story text runs as a rail: a 180px mark column and a reading column of max 40em, gap clamp(24px, 4vw, 56px).

A course-dates section stacks its blocks (clamp(40px, 5vw, 64px) apart); each block splits 6:5 (date list | progress side, gap clamp(32px, 6vw, 104px), the side padded 2.2rem from the top to sit level with the list rule). At 820px a block drops to one column with the side above the list. A page without packages still alternates white and Helllila between its head and its Lila close; Marchtrenk runs Lila head, white, Helllila, white, Helllila, Lila.

Reading pages (legal, thanks) open with the slim page head instead: Lila, top padding the nav height plus clamp(40px, 5vw, 72px), bottom clamp(40px, 5vw, 64px), title and optional subline and meta line only, no photo and no grid. The white prose section below starts at clamp(56px, 7vw, 96px). The prose column runs at max 68ch; the wide variant (max 64em) carries the two-column Impressum, whose columns (gap clamp(32px, 5vw, 72px)) sit under a 2px ink rule.

The contact page reuses the subpage head grid (7:5) on Lila, with the copy on the left and a direct-contact column on the right in place of the photo (vertically centred, items aligned to the top). Its form section follows on Helllila (so it does not merge with the Lila head) with the hero grid (copy | form card), aligned to the top.

Responsive steps: at 1080px the hero stacks and offer rows collapse to image + title/text + arrow; at 820px about and newsletter stack, two-column checklists and the fun-facts list drop to one column, and the story rail stacks each mark above its paragraph, left-aligned (empty marks hidden); at 620px the form card moves directly under the hero intro (the scale and phases follow it), phases become a single column, and offer images shrink to 56px. Guide rows collapse at 1080px to key | title, text and price stacked | arrow. At 900px the subpage head and package sections stack to one column, the head photo moving above the copy as a 360px square; at 620px the photo sits directly under title and script subline, centred, max 300px at 4:5, with lead, intro, prices and button following. Also at 620px the voices carousel drops its arrows and their side padding, leaving swipe and the pager. At 720px the Impressum columns stack and legal sections reduce their counter indent from 3rem to 2.2rem. On the contact page the direct-contact column stretches to full width at 900px and at 620px follows the head copy with 40px above it; also at 620px the two-up name row in the form drops to one column and the topic chips run full width.

Header and footer: the header row sits in the 1320px container with the gutter (logo left, links, pill, gap clamp(16px, 2.4vw, 36px)); at 1200px the six links collapse into the menu toggle, at 380px the header pill is hidden. The footer grid runs brand column against three link columns (4fr / 2.6fr / 2.6fr / 2.6fr, gap 40px clamp(24px, 4vw, 56px)); at 1080px the brand column spans the top over three columns, at 620px everything stacks. The bottom bar sits clamp(48px, 6vw, 72px) below the grid.

Internal rhythm: 8px between chips and pills, 12px between fields in a two-up row, 16px between form fields, 28px row gaps, 40px before action groups.

## Elevation & Depth

Mostly flat; depth is carried by the change of colour field between sections. Shadows are reserved for the enquiry card and for hover lift on buttons, and they are tinted with the brand wine or pink rather than neutral grey.

### Shadow Vocabulary
- **Card lift** (`box-shadow: 0 24px 60px -24px rgba(122, 0, 63, 0.35)`): the white enquiry card on Lila. The only resting shadow.
- **Pink hover glow** (`box-shadow: 0 12px 24px -10px rgba(229, 0, 118, 0.6)`): primary button hover/focus, together with a 2px rise.
- **Light hover glow** (`box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.35)`): white button on Pink, hover/focus.
- **Header pill glow** (`box-shadow: 0 8px 18px -10px rgba(0, 0, 0, 0.45)`): the white header pill on hover/focus, with a 1px rise; a smaller cut of the light hover glow for the bar.
- **Photo ring** (`box-shadow: 0 0 0 4px #fff, 0 0 0 8px <row colour>`): a double ring around round offer images, in the row's CI colour.

### Named Rules
**The Flat-At-Rest Rule.** Only the enquiry card casts a shadow at rest. Everything else lifts only on hover or focus.

## Shapes

Soft and round throughout. Pills (999px) for every action, choice chip, fact tag and the Brevo button; 12px for text fields; 16px for the hover fill of offer rows; 28px for the enquiry card (22px on mobile). People are shown in circles (form portrait with a 6px white border overlapping the card's top edge, round offer images) or as an arch (portrait with a full round top and 28px bottom corners). The arch is also the subpage head photo. The only small radius is the 3px of scale segments, carousel dots and the colour key (itself one scale segment), which keeps them reading as bars. Check marks sit in full circles. The form success note uses the field radius (12px).

## Components

### Buttons
Confident, round, and lifted on hover.
- **Shape:** full pill (999px).
- **Primary:** Feelgood Pink fill, white 700 text at 1.08rem, padding 18px 28px; full width inside the form.
- **Hover / Focus:** Deep Pink fill, 2px rise, pink glow; transition 0.2s on cubic-bezier(0.16, 1, 0.3, 1).
- **Light:** white fill, Pink text, for use on the Pink field (closing section, mobile menu, footer); hover deepens the text to Deep Pink and adds a dark glow.

### Text links
Ink, 700, underlined with a 2px Pink underline at 6px offset, followed by the inline SVG arrow, which slides 4px right on hover. On Pink the link and its underline are white. Small inline links (consent, WhatsApp alternative) are ink with a plain 3px-offset underline. In legal prose, links are Ink (400) with a 2px Pink underline at 4px offset, turn Pink on hover, and break anywhere so long URLs never overflow. On Lila (the contact list), links are Ink with a 2px Ink underline at 4px offset that thickens to 3px on hover: Pink stays off the coloured field, per the Contrast Pairing Rule.

### Chips
- **Style:** white with a 2px Pink border, ink text at 0.95rem, padding 8px 15px, pill.
- **State:** hover tints to Pink Blush; checked fills Pink with white text (0.18s colour transition); keyboard focus draws a 2px ink outline.
- **Choice type:** checkbox chips for multiple choice (topics on the homepage form), radio chips for single choice (package on the Personal Training form, plus "Weiß ich noch nicht"). Both share one visual; the input type carries the semantics. A package button preselects its radio chip. In the contact card the chips run full width at 620px and below.
- **Fact pills:** non-interactive Helllila pills (7px 14px, 0.92rem) for qualifications.

### Cards / Containers
- **Corner Style:** 28px (22px on mobile).
- **Background:** white, on the Lila field.
- **Shadow Strategy:** card lift (see Elevation).
- **Border:** none.
- **Internal Padding:** 40px 36px 32px (32px 22px 26px on mobile).
- The enquiry card is the only card in the system; offers, prices and inclusions are lists, not cards. It is one shared partial (`kennenlernen-form.html`), always on Lila (Helllila on Kontakt); a page passes its form name and, optionally, a package list that swaps the topic chips for package chips, a legend for that choice, a card title and a button text (defaults: "Welches Paket interessiert dich?", "Lass uns kennenlernen", "Kennenlerngespräch anfragen"). Marchtrenk uses them for a trial-lesson card with the class times as radio chips. Card titles hyphenate automatically so a long title never overflows beside the portrait. The contact page carries the same card inline for the legacy Netlify form "registrierung", whose field names, IDs and values are frozen for the existing Ajax script and hash preselection; it adds a two-up name row and a textarea, and keeps the title clear of the portrait (120px right padding).

### Inputs / Fields
- **Style:** 52px tall, white, 2px ink border, 12px radius, 16px horizontal padding, 1rem grotesk. Labels sit above in Label style.
- **Textarea:** the same treatment as the text field (2px ink border, 12px radius, white), min-height 112px, padding 12px 16px, line-height 1.5, vertical resize only.
- **Optional hint:** "(optional)" inside the label in 400 Muted Ink (white card only).
- **Focus:** border turns Pink plus a solid 2px Pink outline at 2px offset (fields and textarea alike); a faint halo alone would miss the 3:1 focus contrast.
- **Success note:** after sending, a Helllila panel (12px radius, 14px 16px padding, 16px above) with Ink 700 text, announced through a polite live region.
- **Checkbox:** native, 20px, accent colour Pink. The privacy-consent checkbox is required in every form of our own (enquiry form and contact form), by client decision.
- **Third-party forms (Brevo):** restyled cosmetically to match: 2px ink 12px-radius fields on white, pill button, ink required marker.

### Navigation
Five items, in this order: Personal Training, Pilates Marchtrenk, TRE®, About me, Kontakt. Fitness Welt and Workshops are left out by user decision. Links mark the current page with `aria-current="page"`. Global focus outline is 2px Pink at 3px offset; on every Pink surface (header, mobile menu, footer, closing section) it is white.

### Site Header
A fixed Feelgood Pink bar, 84px tall (76px at 620px), content in the 1320px container. The white single-colour version of the 2026 logo (heart figure, #FEELGOOD / TAMARA / FITNESS & MORE; `logo_2026_white_small.png`, 56px high, 48px at 620px; the full-colour `logo_2026.png` is used for structured data) sits left and links home. Links are white, text face 700 at 1rem, sentence case; hover and the current page draw a 2px white underline (a bottom border, 0.2s). On the right a white pill, "Kennenlernen" (Pink 700 text, 11px 22px; 9px 16px at 620px), hover deepens the text to Deep Pink with a 1px rise and the header pill glow. The pill jumps to the current page's form: `#kennenlernen` on home, Personal Fitness Coaching, TRE and About Me, `#schnuppern` on Marchtrenk, `#formular` on Kontakt, otherwise `/#kennenlernen`. Nav items: Personal Fitness Coaching, Gains & Growth Club, Pilates Marchtrenk, TRE®, About Me, Kontakt. At 1200px the links give way to a 44px menu toggle: two white 22px lines that turn into an X when open (0.25s). At 380px the pill is hidden.

### Mobile Menu
A full-screen Pink panel below the header bar (scrolls on its own). Links in the display face (Menu link), white, on a 2px white rule (90%) with 35%-white hairlines between rows, 14px vertical padding; "Startseite" comes first, then the six nav items, the current page underlined (2px, 6px offset). Below: the light pill "Kennenlerngespräch anfragen" at full width (same form target as the header pill) and a white bold underlined WhatsApp link. Opening moves focus to the first link and locks page scroll; Escape closes and returns focus to the toggle; following a link or widening past 1200px closes it. The toggle carries `aria-expanded` and a visually hidden label that switches between "Menü öffnen" and "Menü schließen".

### Site Footer
A Feelgood Pink field with white text, padded clamp(64px, 8vw, 104px) on top and 32px below. A brand column (logo at 220px, a white script sign-off "ich freu mich auf dich" at clamp(1.4rem, 1.9vw, 1.8rem) without wrapping, the light pill to the homepage form) sits beside three link columns: Angebote, Über mich & Kontakt (About me, Kontakt, then mailto, tel and WhatsApp links), Rechtliches. Column titles are 700 at 1rem above a 2px white rule (90%); links are white with a 1px 45%-white underline (a bottom border) that turns solid white on hover. The bottom bar, over a 45%-white hairline, carries "© year Tamara Dörr" (the year from the build) and the social links as text (Instagram, YouTube, Spotify), no icons. A scroll-to-top button (44px Feelgood Ink circle, white arrow turned up, fixed 20px from the bottom right) fades in after one viewport of scrolling.

### The 15-Segment Scale (signature)
Fifteen equal bars in a grid (5px gap, 30px tall, max 720px; 22px tall and 3px gap on mobile) with 3px corners, grouped into three phases of five. On Lila or Helllila: Pink, Orange, White. On Pink (mini, 14px tall, max 420px): White, Orange, Lila. In the hero the bars rise once on load (scaleY 0.3 to 1, 520ms, 55ms stagger, cubic-bezier(0.16, 1, 0.3, 1)), and each of the three phase texts fades up 8px (480ms) as its group of five starts to rise (425 / 700 / 975ms). The mini scale repeats the rise once when 60% of it is in view (420ms, 40ms stagger), armed by script only, so without JS or with reduced motion it stays still. A still variant (14px tall, 4px gap, max 420px, 32px above, no animation, Pink / Orange / White) sits under the lead in the contact form section. A three-column phase list sits under the hero scale, aligned to the three groups. A progress variant uses the still scale with one segment per item instead of fifteen (flex row, max 420px, no top margin): past segments Ink, the next one Pink, the rest White, on Helllila; the script colours it, it stays `aria-hidden`, and a text count line carries the meaning. The carousel pager reuses the vocabulary: 32px-wide buttons with a 24px-high hit area, each drawing a 10px bar (3px corners, 25% ink track; the active bar fills left to right with solid ink in 420ms, hover turns the track solid ink) vertically centred inside it, 4px apart. The scale bars themselves are decorative and `aria-hidden`; the pager buttons stay interactive and keyboard-focusable.

### Offer Row (signature)
A ruled list (2px ink rule on top, 25%-ink hairlines between rows). Each row carries its CI colour in a custom property: the round image is ringed in that colour, and on hover/focus the whole row fills with it (16px radius), its content shifts 12px right (6px on mobile; a transform, so no layout work per frame) while the arrow column stays put, and the arrow slides 6px right. A Pink row switches its text to white on hover, following the Contrast Pairing Rule.

### Guide Row
The offer-row variant used as a page's index of packages: colour key, title (Title style), short text, "ab €" price in bold, arrow, linking to the package section. On hover/focus the row fills with its tone and text and key switch to the tone ink (white on Pink), with the offer row's indent and arrow slide.

### Colour Key
A 22 by 10px bar with 3px corners, filled with the item's tone: literally one scale segment, never a dot or radio-like circle. It marks a package in the guide row and in front of each package price label. Decorative, `aria-hidden`.

### Ruled Price List
A definition list on a 2px ink top rule with 30%-ink hairlines between rows (14px vertical padding). Left: label in 700 with an optional detail or note in 400 (a package note breaks to its own line at 0.9rem, indented past the key; several notes stack one per line); right: the value in the display face (Price figure), optionally followed by a unit ("pro Modul") in body grotesk at 0.95rem. Used for base prices in the subpage head (max 560px) and for package prices (max 520px, with colour key). It replaced the earlier price tiles.

### Checklist
"Das ist dabei" inclusions: a list on a 2px ink top rule with 20%-ink hairlines, each row a 26px check disc (tone fill, inline SVG check from `icon-check.html` in the tone ink) beside the text at line-height 1.5.
- **Two-column variant:** the full-width form for a long fact list without intro text ("Auf einen Blick" on About me, Pink tone on white): the same rows in two columns, one column at 820px and below.

### Fun-Facts List
A ruled list for short personal facts on Helllila: 2px ink top rule, Ink-at-25% hairline under each row, rows padded 20px 0 in Fact text. Two columns, one at 820px. No markers, no discs; the rule and hairlines carry the structure.

### Story Rail (signature)
Long-form personal story set as rows of mark and paragraph. The mark column (180px) holds a Pink display-face word or year taken verbatim from its paragraph, right-aligned against the reading column (Reading body, max 40em). Marks are sparse (paragraphs without one leave the column empty) and must read chronologically forward down the rail. At 820px each mark stacks above its paragraph, left-aligned, and empty marks are hidden.

### Story Statement
A sentence lifted out of the story as a large statement inside the reading column: display face at Quote scale (line-height 1.2), a 2px ink rule above it (1.2rem padding), balanced wrapping. When the statement repeats a sentence already in the paragraph, the statement row is `aria-hidden` (front-matter `repeat = true`) so screen readers hear it once; a statement that exists only as the statement stays exposed.

### Package Section
One section per package, field alternating Helllila / white. Left: Headline title, intro, a bold fit line, the ruled price list and the primary button ("Kennenlerngespräch zu diesem Paket"). Right: small bold list title, checklist, then notes at 0.92rem (Muted Ink on white, Ink on Helllila).

### Info Section
A white section for "what this helps with" content that sits outside the packages, with one tone (Lila on TRE) for its check discs. Left: Headline, intro text, then a "Wichtig" note in Feelgood Ink, separated by a 30%-ink hairline above it, with a bold "Wichtig:" label. Right: the intro sentence as the list title (Label, line-height 1.4), then the checklist.

### Single-Column Price Section
The variant for a page with only one price list: a single column (max 680px) on the field the page rhythm gives it (Helllila on TRE, white on Marchtrenk) holding the Headline, the full-width ruled price list with colour keys in the section tone, notes, and the primary button. A requirements note may follow the list in the "Wichtig" note style (bold label), 1.6rem above and 2rem below; directly under a ruled list it drops its own hairline, since the list's last hairline already closes it.

### Units List
Recurring class slots as a ruled list: 2px ink top rule, 25%-ink hairline under each row, rows padded 18px 0. Each row sets the time in the display face (Unit time, min-width 4.2em) on a shared baseline with the unit name, the weekday in small body grotesk beneath the name. It sits in the package grid's main column; the side carries the base facts (place, duration) as a ruled list with body-grotesk values.

### Course Dates (data-driven)
Course blocks and their dates live in a data file; the template renders them and a small script marks state against today. Each block is a date list beside a progress side.
- **Date list:** a small bold block title, then an ordered list on a 2px ink rule with 25%-ink hairlines (rows 12px 0, Date row style).
- **Past:** struck through (1px) at 0.8 opacity, plus a visually hidden "(vorbei)" for screen readers.
- **Next:** 700, with a Pink pill "nächster Termin" (white 700 at 0.85rem, 4px 12px) and `aria-current="date"`. A filled pink shape with white text, per the Contrast Pairing Rule.
- **Side:** the progress scale (one segment per date), a bold count line "x von n Terminen vorbei" (lining figures, hidden until the script fills it), and a summary (weekday, times, place) under a 30%-ink hairline.
- **Finished blocks** are hidden by the script; when none remain, a single empty-state line appears instead.
- **Hero tie-in:** the subpage head's base list carries a "Nächster Termin" row that the script fills with the next date; without JavaScript the row stays hidden.

### Visually Hidden Text
A shared helper hides text visually while keeping it for screen readers (1px clipped box, no wrap). Use it for state that is otherwise only shown visually, such as "(vorbei)" on a struck-through date.

### Voices Carousel
One shared partial (`voices.html`) on the Lila field, used by home and TRE; a page passes the items, the heading and an id. Each item has Text, an optional Highlight and an optional Name. A single-line Text is set in „…“ quotes; a multi-line Text is Markdown (the rich variant: paragraphs and bullet lists with 1rem spacing, no added quotes). The Highlight is a verbatim sentence from the text, set above it in the display face as the pull line in „…“; a cut sentence ends in "…". The name follows as the caption. One voice shows at a time (the next slides in 12px with a fade, 360ms); the last wraps to the first. Navigation: prev/next as the system arrow in 44px round ink buttons beside the text (56px side padding, a 10% ink fill on hover), the pager as the scale-segment bar row (see the 15-Segment Scale), the arrow keys, and swipe on touch. The script builds it from plain markup, so without JS all voices stand stacked. At 620px and below the arrows are hidden and the side padding removed.

### Slim Page Head
The head of reading pages (legal, thanks), one partial (`page-head.html`): a Lila field with the display title at the page-head step, an optional lowercase script subline (Script Whisper Rule), and an optional meta line (Page meta, Plain Metadata Rule). No photo, lead or button; the text below carries the page.

### Legal Prose
The reading column for legal and utility text: Reading body in Ink at max 68ch, Prose headings in the display face, paragraphs and lists 1.2rem apart, bullet lists indented 1.25em with 0.35rem between items. Links follow the prose link treatment (see Text links). Legal wording is untouched; only frame and typography change. The wide variant (max 64em) holds the two-column Impressum.

### Numbered Legal Sections
Top-level numbered sections (AGB, Datenschutz) as a ruled list: a 2px ink top rule, a 25%-ink hairline under each section, sections padded 1.6rem 0 1.4rem with a 3rem left indent (2.2rem at 720px). The counter (Legal counter) hangs in the indent; the browser's own list marker is removed. Each section opens with a real h2 (Prose heading, no top margin), so the outline is navigable. Nested sub-points stay an ordinary numbered list, indented 1.25em, 0.6rem apart. In Markdown the titles are written as `1. ## Title`.

### Contact Head
The contact page's Lila head: display title, script subline, a bold question, the lead, and a statement in the display face under a 2px ink rule. Beside it, the direct-contact column: a small bold list title, the primary pill button for WhatsApp (block-level, 1.6rem above the list), then a ruled list (the base-price list structure) of Telefon, E-Mail and Instagram, label left, value right in body grotesk at 1rem, wrapping, links underlined in Ink.

### Event Band
A thin Orange band directly under the nav, shown only until the event end date (client-side check). Ashford event title at 1.5rem, date and place in body, and a bold underlined ink link with the arrow.

## Do's and Don'ts

### Do:
- **Do** reference the CI colours through the `--tf-*` custom properties, never raw hex in new rules.
- **Do** give each section one flat CI field and pick text colour by the Contrast Pairing Rule: white only on Pink (#E50076), ink (#313939) on Rosa, Lila, Helllila and Orange, Pink text only on white.
- **Do** follow every display or headline with a short lowercase script subline when the section needs a personal aside.
- **Do** use pills (999px) for actions and choices, circles or the arch for people, and 28px for the one white card.
- **Do** reuse the 15-segment scale (5/5/5 phases) as the ornament for anything about the first conversation or for progress and paging.
- **Do** use the inline SVG arrow (`icon-arrow.html`, currentColor, 1em) for directional links and the inline SVG check (`icon-check.html`) for inclusions.
- **Do** open subpages with a Lila head: title, script subline, lead, optional ruled base prices, button, arch photo.
- **Do** give recurring items a tone pair (`--tone` / `--tone-ink`) and show it only through the colour key, check discs and row hover fill.
- **Do** set prices as the ruled price list with the value in the display face.
- **Do** set long-form personal text as the story rail: Reading body at max 40em, Pink display-face marks taken from the text and running chronologically forward.
- **Do** set ® in display and headline type as the small raised superscript (0.42em); leave it alone in body text.
- **Do** open reading pages (legal, thanks) with the slim page head and set their text in the legal prose column (max 68ch); number top-level legal sections with the Pink display-face counter and real h2 titles.
- **Do** put metadata such as "Stand: …" in the page meta line (Ink 700, lining figures).
- **Do** keep changeable schedules (course dates, times, prices) in a data file and derive past / next state from today in the page, with a text equivalent for every visual state.
- **Do** give every page with an enquiry form a stable anchor on its form section (`#kennenlernen`, `#schnuppern`, `#formular`) and point the header pill at it.
- **Do** honour `prefers-reduced-motion`: the scale animation and button/row transitions switch off.
- **Do** keep motion to one signature (scale + phases) and its echo, plus feedback: subpage arch photos rise in once on load (clip-path inset from the bottom with the arch radii, 760ms, slight 1.06 scale settle); the mobile menu drops from the header (clip-path, 320ms) with its links following as a list (35ms stagger); chips press to 0.96 on click; a submitting form's button deepens to #C80067, reads "Wird gesendet" and shows a white spinner. All spatial motion sits under `prefers-reduced-motion: no-preference`; no scroll reveals on ordinary sections.

### Don't:
- **Don't** put white text on Rosa, Lila, Helllila or Orange, or pink text on any coloured field.
- **Don't** use gradients, neutral grey drop shadows or a resting shadow on anything but the enquiry card.
- **Don't** set Ashford bold; size carries the hierarchy.
- **Don't** use the script face for headings, buttons, body copy or metadata.
- **Don't** uppercase buttons, chips or links in the new component language.
- **Don't** build offers as equal-sized image cards; they are a ruled list of rows.
- **Don't** put prices in tiles, boxes or cards; the enquiry card stays the only card.
- **Don't** use Muted Ink on Helllila or any coloured field; use Feelgood Ink.
- **Don't** turn a package tone into a section field.
- **Don't** use more than a band plus one section of Orange on a page.
