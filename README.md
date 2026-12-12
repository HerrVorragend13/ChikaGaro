# ChikaGaro – chikagaro.art

Statische Website (HTML/CSS/JS, kein Build-Schritt), gehostet über Vercel.

## Bilder hinzufügen
1. Bild in den Ordner `bilder/` hochladen (am besten als `.jpg` oder `.webp`, ca. 2000 px lange Kante).
2. In `js/bilder.js` eine Zeile ergänzen:
   `{ datei: "mein-bild.jpg", titel: "Mein Titel" },`
3. Committen – Vercel stellt die Änderung automatisch online.

Die Platzhalter `bilder/platzhalter-*.svg` können gelöscht werden, sobald eigene Bilder drin sind (auch aus `bilder.js` entfernen).

## Struktur
- `index.html` – Startseite (zeigt die ersten 3 Bilder)
- `galerie.html` – alle Bilder mit Vollbildansicht
- `ueber-mich.html`, `kontakt.html`
- `impressum.html`, `datenschutz.html` – **Platzhalter, vor dem Livegang ausfüllen!**
- `css/style.css` – Gestaltung
- `js/bilder.js` – Bilderliste
- `js/galerie.js` – Galerie-Logik

## Gestaltung
- Schriften lokal in `fonts/` (Shippori Mincho, Zen Kaku Gothic New, Kanji-Teilmenge aus Noto Serif JP) – keine Verbindung zu Google Fonts.
- Neue Kanji müssen in `fonts/kanji-subset.woff2` ergänzt werden (pyftsubset).
- Stempel-Logo 地下画廊 = „Chika Garō“, Galerie im Keller.
