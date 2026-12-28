# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primär: Frauen, die Tamara noch nicht kennen und Begleitung für Körper, Stress und Gesundheit suchen – mehr Kraft im Alltag, weniger Verspannungen, besseres Körpergefühl, Vorbeugung von Altersthemen. Sie kommen suchend und vorsichtig, oft mit Erfahrung aus Fitnessstudio, YouTube-Videos oder anderen Trainer*innen, die nicht gepasst haben. Sie wollen zuerst Vertrauen fassen.

Weitere Besucherinnen: Bestandskundinnen und Instagram-Follower (@feelgood_tamara), Teilnehmerinnen der Pilates-Kurse in Marchtrenk, Interessierte an Events (z. B. Move & Transform, Linz).

## Product Purpose

Website von Tamara Dörr – Personal Training & Coaching „#feelgood“. Die Seite soll Frauen zum **kostenlosen, unverbindlichen Kennenlerngespräch (ca. 15 Min.)** bringen. Alle anderen Inhalte führen dorthin. Erfolg = Anfrage über Kontaktformular oder WhatsApp.

## Positioning

- Ganzheitlich: Training + ERPSE-Ernährungswissen + Wissen zu Entspannung, Stressmanagement, Nervensystem und Traumaentstehung (TRE®-Providerin).
- Ausschließlich für Frauen – jeden Alters, ausdrücklich auch Seniorinnen.
- Körperakzeptanz und Versorgung statt Restriktion; „ohne falsche Versprechen“.
- Über 20 Jahre Erfahrung, zertifiziert, Betreuung in 4 Sprachen.
- „Bei mir geht’s um dich als Gesamtpaket – nicht nur um deine Hülle.“

## Operating Context

- Arbeitet fast ausschließlich virtuell (Zoom, Video, schriftlicher Plan); dazu Pilates vor Ort im Studio Marchtrenk und Events.
- Angebote: Personal Training (Einzeleinheit), Packages Basic / Support / ERPSE, #feelgood Fitness Welt (kostenlose Videos), digitale Workshops, TRE®, Pilates Marchtrenk.
- Kontakt: Kontaktformular (/kontakt), WhatsApp (+43 650 2825968), info@tamara-feelgood.at.

## Capabilities and Constraints

- Hugo-Site ohne Theme und ohne Fremd-Frameworks (kein Bootstrap, kein jQuery): Layouts unter `layouts/`, CSS in `assets/css/custom.css`, Verhalten in `assets/js/site.js`. Hosting über Netlify. Das frühere Theme „Mono“ wurde 2026-11-21 entfernt, ebenso die Seiten Fitness Welt und Workshops (Weiterleitung auf die Startseite, Inhalte in der Git-Historie).
- Startseite muss behalten: zeitgesteuertes Event-Banner (blendet sich nach Eventdatum automatisch aus), Brevo-Newsletterformular, Referenzen aus `data/fitness/references/data.json`.
- Kontaktformular und Newsletter laufen über Drittanbieter (Brevo, Turnstile) – Markup dieser Formulare nur kosmetisch ändern.

## Brand Commitments

CI 2026 (verbindlich, von der Kundin):

- Farben: Pink #E50076, Rosa #FD83D2, Lila #BAB6EF, G&G Helllila #DDCDFA, Akzent Orange #FA8357, Schriftfarbe #313939.
- Schriften Postings: Headline Big TAN Ashford, Headline Subline Biro Script Plus, Text HK Grotesk Pro.
- Schriften G&G: Headline Big TAN Ashford, Text HK Grotesk Pro.
- Web: Statt HK Grotesk Pro wird Hanken Grotesk (freie Version derselben Schrift, von Google Fonts, selbst gehostet unter `static/fonts/`) verwendet – Entscheidung 2026-11-21.
- Hashtag-Marke „#feelgood“ (z. B. „#feelgood PERSONAL TRAINING“).
- Logo: weiße Wortmarke „#FEELGOOD TAMARA – fitness & more“ (`static/img/logo_new.png`).
- Ton: persönlich, Du-Form, warm, ehrlich, mit Energie und Humor.

## Evidence on Hand

- Sieben echte Kundinnen-Stimmen (`data/fitness/references/data.json`), ohne Namen.
- Qualifikationen (`layouts/_partials/about-me.html`, `content/aboutme.md`).
- Fotos von Tamara und Angebotsbilder in `static/images/` (überwiegend schwarz-weiß).
- Preise auf den Unterseiten (z. B. Einzeleinheit € 85,00).
- Nicht vorhanden und nicht erfinden: Kundinnenzahlen, Erfolgsquoten, Presse, Namen zu Referenzen.

## Product Principles

1. Vertrauen vor Verkauf: Erst Tamara als Mensch und ihre Haltung, dann Angebote.
2. Ein nächster Schritt: Das Kennenlerngespräch ist immer erreichbar und kostet nichts.
3. Ehrlich statt Versprechen: keine Transformations-Hypes, keine Vorher/Nachher-Rhetorik.
4. Ganzheitlich zeigen, nicht aufzählen: Körper, Ernährung, Nervensystem gehören zusammen.
5. Frauen in jedem Alter und Körper sollen sich gemeint fühlen.

## Open Decisions

- G&G: Teil der CI, Bedeutung und Einsatz auf der Website noch offen.
- Webfont-Dateien von TAN Ashford und Biro Script Plus fehlen noch (Web-Lizenz bei der Kundin anfragen; Ersatzschrift Playfair Display aktiv).
