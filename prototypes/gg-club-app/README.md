# Gains & Growth Club – App-Prototyp

Klickbarer Prototyp einer Web-App für den Gains & Growth Club, zum Zeigen und Entscheiden mit Tamara. Kein Backend: Die Inhalte stehen in `app.js`, und was man anklickt, bleibt nur im Browser des Geräts (localStorage).

Der Ordner liegt außerhalb des Hugo-Builds und landet **nicht** auf tamara-feelgood.at. Bereitgestellt wird er separat. Jeder statische Webserver reicht, auch über einen Unterordner.

## Ansehen

```sh
npx serve prototypes/gg-club-app
# oder
python -m http.server -d prototypes/gg-club-app 8080
```

Am Handy über den Link öffnen und dann „Zum Home-Bildschirm“ wählen: Die App startet mit dem G&G-Icon und ohne Browserleiste. Für die Installation braucht es HTTPS, lokal geht es auch ohne.

## Was drin ist

- **Mitglied** (Andrea): Tabs Heute · Phasen · Live-Calls · Material
  - Erster Einstieg in Woche 1: Willkommen von Tamara → Runde → Gewohnheiten für Phase 1 wählen
  - Habit-Tracker auf „Heute“: Vorschläge je Phase + eigene, täglich abhaken, kein Streak. Nur das Mitglied sieht ihn.
  - Wenn eine neue Phase öffnet: neue Vorschläge, bisherige Gewohnheiten behalten oder entfernen
  - Fragen für den Live-Call, wahlweise mit Namen oder anonym. Nur Tamara sieht sie.
- **Coach** (Tamara): Tabs Live-Calls (Termin, Zoom-Link, Aufzeichnung, Fragen abhaken) · Mitglieder der Runde
- **Demo-Knopf** oben rechts: Rolle, Zeitpunkt (Woche 1 / Woche 5 / Nach dem Club), offene Fragen, Demo zurücksetzen

Alles in **[eckigen Klammern]** ist erfunden und wird gelb markiert, wie auf der Landing-Page.

## Fragen an Tamara

Dieselbe Liste steht im Demo-Panel (`OPEN_QUESTIONS` in `app.js`).

1. Feste Runde mit gemeinsamem Start – oder laufender Einstieg? (Der Prototyp nimmt eine feste Runde an.)
2. Wann startet die Frühjahrsrunde 2027 genau?
3. Bis wann bleiben Videos und Aufzeichnungen nach dem Club zugänglich?
4. An welchem Wochentag und um wie viel Uhr finden die Live-Calls statt?
5. Wie lang werden die Videos je Phase?
6. Welches Boost-Material gibt es je Phase konkret?
7. Passen die Gewohnheits-Vorschläge je Phase – was fehlt, was fliegt raus?
8. Wie lautet deine Begrüßung beim ersten Öffnen der App?

## Bewusst nicht drin

Wochen-Check-in, Community, Zyklus-Tracking, Ankündigungen von Tamara, Inhalte selbst verwalten, Offline-Betrieb. Begriffe: siehe `GLOSSARY.md` im Repo-Root.
