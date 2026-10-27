# KI-Wissensmanagement — Komplettkurs

Web-Fassung des NeuralNautic-Vortrags *KI-Wissensmanagement — Wissen sichern.
Auffindbar machen. Für jede KI nutzbar.* (31 Folien, ca. 20 Minuten,
NeuralNautic · spring.gate BDM-Profis).

Der komplette Inhalt des Decks als Langform-Scrollseite: die fünf Kapitel von der
Ausgangslage über RAG-Technik und Pipeline-Umsetzung bis zur Monetarisierung —
inklusive aller Sprechernotizen, die sich im Header ein- und ausblenden lassen.

## Aufbau

Statisches HTML/CSS/JS. Kein Build, keine Abhängigkeiten, kein `node_modules`.

```
index.html      alle Kapitel
styles.css      Design-Tokens + Layout
app.js          Scrollspy, Fortschritt, Reveal, Notizen-Toggle, Burger
assets/         Logos und Hintergrund
vercel.json     Static-Header und Caching
```

Lokal ansehen: Datei im Browser öffnen oder `python -m http.server` im Ordner starten.

## Corporate Design

Web-Palette der Marke NeuralNautic, ausgelesen aus
`Ressourcen/Brand-Assets/neuralnautic/BRAND.md` und
`Projekte/neural-nautic-live/app/globals.css`:

| Rolle | Wert |
|---|---|
| Petrol, tief | `#061419` |
| Petrol | `#0A2028` / `#0E2B36` |
| Cyan (Akzent) | `#3FD4E0` |
| Aqua | `#6FEFF5` |
| Mint (Signal ok) | `#6FEFC7` |
| Schrift | Inter · Italiana · Cormorant Garamond · JetBrains Mono |

**Nicht** die Dokumentpalette (Palatino / Deep Teal `#0A4A4A`) — BRAND.md trennt
beide Paletten ausdrücklich.

Die Logos in `assets/` stammen unverändert aus der zentralen Ablage
`ObsidianVault/Ressourcen/Brand-Assets/neuralnautic/`. Sie werden nicht nachgebaut,
nicht umgefärbt und nicht neu generiert. Stern seit 27.10.2026:
`nn-stern-2026-10-kompass.png` (Kopf, Kapitelmarken, Footer); `favicon.ico` und
`nn-stern-kompass-apple-180.png` aus `neuralnautic/abgeleitet/`. Die Gold-Fassung des alten
Sterns an den Kapitelanfängen ist ersetzt, eine Gold-Fassung des neuen Sterns gibt es nicht.

## Diagramme

Alle Pipelines, Vergleiche, Tabellen und Balken sind als HTML/CSS/SVG in der
Web-Palette neu gebaut, nicht aus dem Deck exportiert. Die PPTX-Grafiken laufen auf
der hellen Dokumentpalette und würden auf dem dunklen Petrol als weiße Blöcke stehen.

## Quellenlage

Alle Studienzahlen stammen 1:1 aus dem zugrunde liegenden Videokurs
(Atlassian 2025, McKinsey State of AI, Statistisches Bundesamt,
KfW-Nachfolgemonitoring) und wurden **nicht gegengeprüft**. Die Workflow- und
Datenbankansichten sind Nachbauten zur Erklärung, keine Screenshots produktiver
Systeme. Beides steht so auch im Footer der Seite.

## Deployment

Vercel, verbunden mit diesem GitHub-Repo. Jeder Push auf `main` deployt automatisch
(ca. 1 Minute). Keine CLI-Direkt-Deploys — sonst laufen GitHub und Live-Stand
auseinander.
