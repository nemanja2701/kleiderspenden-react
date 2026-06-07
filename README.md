# Kleiderspenden-Portal (React + Vite)

Gemeinnütziges Portal zur Registrierung von Kleiderspenden im Apple-Stil.
Spender:innen entscheiden selbst, in welche Krisenregion ihre Spende geht.

## Schnellstart

Voraussetzung: [Node.js](https://nodejs.org) ab Version 18.

```bash
npm install      # Abhängigkeiten installieren
npm run dev      # Entwicklungsserver starten (http://localhost:5173)
```

Für eine Produktionsversion:

```bash
npm run build    # erzeugt den Ordner dist/
npm run preview  # Produktions-Build lokal ansehen
```

## In VS Code öffnen

1. Diesen Ordner (`kleiderspenden-react`) per **Datei → Ordner öffnen…** öffnen.
2. Im integrierten Terminal (`Strg + ö` / `Ctrl + ~`) `npm install` und dann `npm run dev` ausführen.
3. Den angezeigten Link (http://localhost:5173) im Browser öffnen.

## Projektstruktur

```
kleiderspenden-react/
├── index.html              # HTML-Einstieg (Vite)
├── package.json            # Abhängigkeiten & Skripte
├── vite.config.js          # Vite + React-Plugin
└── src/
    ├── main.jsx            # Einstiegspunkt, rendert <App>
    ├── App.jsx             # Wurzelkomponente, App-State + LocalStorage
    ├── index.css           # Design-System (Apple-Stil), responsive
    ├── config.js           # Konstanten: Geschäftsstelle, Krisengebiete, Kleidungsarten
    ├── icons.jsx           # SVG-Icons (statt Emoji/FontAwesome)
    └── components/
        ├── Header.jsx       # Logo, Titel, Navigation
        ├── Hero.jsx         # Einführungstext
        ├── DonationForm.jsx # Formular inkl. Validierung (PLZ-Regel)
        ├── SuccessView.jsx  # Bestätigungsseite
        ├── Overview.jsx     # Übersicht gespeicherter Spenden (LocalStorage)
        ├── Contact.jsx      # Kontaktbereich
        └── Footer.jsx       # Impressum / Datenschutz / Copyright
```

## Funktionen

- **Übergabeart wählbar:** Geschäftsstelle (ohne Adresse) oder Abholung (mit Adresse).
- **Validierung:** Pflichtfelder; bei Abholung muss die PLZ in der Region der
  Geschäftsstelle liegen (erste zwei Ziffern = `20`, Hamburg). Anpassbar in `src/config.js`.
- **Erfolgsseite:** zeigt Art der Kleidung, Krisengebiet, Ort sowie automatisch
  erzeugtes Datum und Uhrzeit.
- **LocalStorage:** registrierte Spenden bleiben im Browser erhalten und werden
  in der Übersicht angezeigt.
- **Apple-Design:** Systemschrift, Karten, dezente Schatten, Dark Mode,
  Animationen, Mobile-First & responsive.

> Hinweis: Dies ist eine Demo. Daten werden ausschließlich lokal im Browser
> gespeichert und nicht an einen Server gesendet.
