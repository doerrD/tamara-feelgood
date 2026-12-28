---
version: 1
slug: "layouts-marchtrenk-single-html"
primary_target: "layouts/marchtrenk/single.html"
related_targets: ["data/marchtrenk.yaml"]
---

# Pilates in Marchtrenk (layouts/marchtrenk/single.html)

Mode: Persuade/Operate (lokaler Kurs: Zeiten, Termine, Preise, Schnupperstunde). Erweiterung der etablierten Welt (DESIGN.md), kein Concept-Roll.

Entscheidungen der Nutzerin (2026-11-21): veraltete Absätze („Kursblock ‚Sommer‘ bis 24.08. … Schubertpark …“, „Ab Herbst gibt es wieder 2 Einheiten …“) gestrichen; Inhalte und Termine in data/marchtrenk.yaml; vergangene Termine werden per Script ausgegraut (durchgestrichen), abgelaufene Kursblöcke ausgeblendet, nächster Termin markiert; Schnupperstunde-Formular am Seitenende (Netlify „schnupperstunde-marchtrenk“, Auswahl 18 Uhr / 19 Uhr) + WhatsApp.

Aufbau: Kopf Lila (Titel „Pilates in Marchtrenk“ wie Startseite, Subline „#feelgood in Marchtrenk“ = alter Titel, Intro wörtlich, Basisliste Schnupperstunde/Einheiten, CTA, Bogen-Foto) → Einheiten (weiß; große Uhrzeiten als linierte Liste | Ort mit Maps-Link, Dauer, Schnupper-Satz) → Termine (Helllila; Kursblöcke zweispaltig, Datumsliste) → Preise (weiß; linierte Preisliste mit Farbschlüssel Pink | Voraussetzungen als Wichtig-Notiz) → Pilates (Lila, Text wörtlich) → Schnupperstunde (Rosa; Überschrift = vorhandener Satz „Komm vorbei und probiere es aus!“, Ort/Zeiten, Formular).
Formular-Partial erweitert um legend/title/button.
Review-Runde 1: Preise einspaltig mit Button, Pilates auf Helllila, Termine als Liste | Fortschritt (7 Segmente, „x von 7 Terminen vorbei“) + Zusammenfassung, vergangene Termine 0.8 + „(vorbei)“ für Screenreader, Wochentag „montags“, Hero-Zeile „Nächster Termin“ (per Script), Satz „Komm vorbei …/Schnupperstunde ist jederzeit kostenlos möglich“ nur noch im Abschluss (Überschrift + Subline wörtlich). Neue Texte: „Nächster Termin“, „x von 7 Terminen vorbei“, „montags“, Badge „nächster Termin“, Leertext „Die nächsten Termine folgen bald – frag mich gerne direkt.“, Legende „Welche Einheit passt dir?“, Kartentitel/Button „Schnupperstunde anfragen“, Datumsformat „Mo, 23. Nov“. Preise umformatiert: „92 € / pro Modul“ → „€ 92 pro Modul“, „18 € / Stunde“ → „€ 18 pro Stunde“.
