---
version: 1
slug: "layouts-kontakt-single-html"
primary_target: "layouts/kontakt/single.html"
related_targets: ["layouts/impressum/single.html","layouts/privacy/single.html","layouts/default/single.html"]
---

# Kontakt + Rechtsseiten (layouts/kontakt/single.html, layouts/impressum/single.html, layouts/privacy/single.html, layouts/default/single.html)

Kontakt: Mode Operate/Persuade (Anfrage). Rechtsseiten (Impressum, Datenschutz, AGB; default-Layout auch für /danke/): Mode Read. Erweiterung der etablierten Welt (DESIGN.md), kein Concept-Roll.

Kontakt: Lila-Kopf (Titel, Subline aus dem Seitentitel „#feelgood Fitness mit Tamara“, „Du bist hier richtig, wenn…“ + Absatz wörtlich, Großbuchstaben-Satz als Statement in Satzschreibung „Ladies, Fitness ist viel mehr als Abnehmen oder Wettkampf. Let me show you!“) | Direktkontakt (WhatsApp-Button, linierte Liste Telefon/E-Mail/Instagram – Daten aus Impressum/Footer). Formular auf Rosa: bestehendes Netlify-Formular „registrierung“ mit unveränderten Feldnamen/IDs/Werten und dem Ajax-Versand (seit 2026-11-21 in assets/js/site.js über `data-ajax-form`, ohne jQuery; Hash-Vorauswahl über IDs, Fehlermeldung inline statt alert); Checkboxen als Chips, Labels statt Placeholder, Erfolgsmeldung #success im System-Stil; action ohne JS jetzt /danke/ (vorher nicht existierendes /registrierung/erfolg).
Rechtsseiten: schlanker Lila-Kopf (Partial page-head.html, AGB mit „Stand“ als Meta-Zeile (Ink 700, keine Script-Schrift)), Lesespalte max. 44em, nummerierte Abschnitte mit Pink-Ziffern, Rechtstexte unverändert (nur Rahmen/Typografie; Impressum-Spalten responsiv).

Neue/umformulierte Texte (offenlegen): Überschrift „Am schnellsten erreichst du mich“, Formular-Kopf „Oder nutze das Kontaktformular“ (aus „oder nutze das Kontaktformular:“), Subline „ich melde mich so schnell wie möglich“ (aus der Erfolgsmeldung), Satz „Kreuz an, was dich interessiert – das kostenlose Kennenlerngespräch (ca. 15 Min.) ist immer der einfachste Start.“, Kartentitel „Schreib mir“, Legende „Was interessiert dich?“, gekürzte Checkbox-Labels („Kennenlerngespräch (ca. 15 Min.) – kostenlos“, „Eines deiner Packages“, „TRE® Session – € 85,00“, „#feelgood Fitness Welt – bis auf Widerruf kostenlos“), Großbuchstaben-Statement in Satzschreibung.
