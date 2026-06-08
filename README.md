# CO₂-Füllanzeige (Sodastream)

Eine elegante, interaktive Web-App zur Berechnung und Visualisierung des Füllstands von Sodastream CO₂-Zylindern anhand des gemessenen Gesamtgewichts. Optimiert für die Nutzung auf Mobilgeräten (insb. iPhone/Safari) und bereit zur Veröffentlichung auf GitHub Pages.

![App Screenshot](icon.png)

## Features

- **Formelbasierte Berechnung**: Berechnet den präzisen Füllstand über deine Formel `(Gewicht - Leergewicht) / CO2-Netto-Kapazität`.
  - Das Leergewicht der leeren Flasche wird aus der `eingeprägten Tara + 50g` (Ventilkopf) berechnet.
  - Die CO₂-Kapazität wird aus `Vollgewicht - Leergewicht` berechnet.
- **Lebendige Visualisierung**: Ein liebevoll gestalteter SVG-Zylinder mit animierten Wellen und einem blubbernden Füllstand, der sich dynamisch anpasst.
- **iPhone / Safari Optimiert**: 
  - Volle PWA-Unterstützung (Progressive Web App). Kann als App auf dem Homescreen installiert werden.
  - Funktioniert komplett offline dank Service Worker.
  - Verhindert lästiges Auto-Zoomen bei Eingabefeldern unter iOS.
  - Unterstützt die iOS Safe-Area (Notch & Home-Indikator).
- **Zylinder-Einstellungen**: 
  - **Eingeprägte Tara (g)**: Vom Flaschenhals ablesbarer Wert (z. B. 680g). Die App rechnet automatisch 50g für das Ventil dazu (Leergewicht = 730g).
  - **Vollgewicht (g)**: Das Gewicht des vollen Zylinders (z. B. 1155g). Das Netto-CO₂ (z. B. 425g) wird daraus abgeleitet.
- **Messverlauf**: Speichert deine Messungen mit Zeitstempel direkt im Browser (`localStorage`).

---

## Veröffentlichung auf GitHub Pages (Kostenloses Hosting)

Um die App auf deinem iPhone nutzen zu können, kannst du sie in wenigen Schritten kostenlos über GitHub Pages hosten:

1. **GitHub-Repository erstellen**:
   - Logge dich auf [GitHub](https://github.com) ein.
   - Erstelle ein neues, öffentliches Repository (z. B. mit dem Namen `co2-anzeige`).

2. **Dateien hochladen**:
   - Lade die Dateien dieses Ordners (`index.html`, `styles.css`, `app.js`, `manifest.json`, `sw.js`, `icon.png`, `README.md`) in das Repository hoch.
   - Alternativ per Git in der Konsole:
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/DEIN-BENUTZERNAME/co2-anzeige.git
     git push -u origin main
     ```

3. **GitHub Pages aktivieren**:
   - Gehe in deinem GitHub-Repository auf **Settings** (Einstellungen) -> **Pages**.
   - Wähle unter *Build and deployment* -> *Source* den Punkt **Deploy from a branch**.
   - Wähle als Branch **`main`** (und `/root` Ordner) und klicke auf **Save** (Speichern).
   - Nach 1-2 Minuten ist deine App unter `https://DEIN-BENUTZERNAME.github.io/co2-anzeige/` erreichbar.

---

## Installation auf dem iPhone (Safari)

Sobald die App auf GitHub Pages online ist:

1. Öffne den Link (z. B. `https://DEIN-BENUTZERNAME.github.io/co2-anzeige/`) in **Safari** auf deinem iPhone.
2. Tippe unten in der Menüleiste auf das **Teilen-Symbol** (Viereck mit Pfeil nach oben).
3. Scrolle etwas nach unten und wähle **"Zum Home-Bildschirm"** (Add to Home Screen).
4. Vergib einen Namen (z. B. "CO2-Anzeige") und tippe oben rechts auf **"Hinzufügen"**.

**Ergebnis**: Die App erscheint nun mit einem eigenen Icon auf deinem Homescreen. Wenn du sie öffnest, läuft sie im Vollbildmodus (ohne Browser-Suchleiste) und steht dir dank Offline-Caching auch ohne Internetverbindung zur Verfügung.
