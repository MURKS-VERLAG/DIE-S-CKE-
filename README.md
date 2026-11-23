# MURKS ART STUDIO – GitHub Pages Test

## Installation
1. Alle Dateien und den Ordner `assets` in ein GitHub-Repository hochladen (Struktur beibehalten).
2. In GitHub **Settings → Pages → Build and deployment → Deploy from a branch**, Branch `main`, Folder `/ (root)` wählen.
3. Die angezeigte GitHub-Pages-Adresse öffnen.

## Bedienung
- Galerie mit dem Button unten rechts; Pfeile oder Pfeiltasten wechseln Bilder.
- **Farbflächen** öffnet den Editor. Fläche auswählen, Farbe und Deckkraft einstellen, im Bild ziehen.
- Neue Fläche: Eckpunkte anklicken, mit Doppelklick abschließen.
- **PNG exportieren** erzeugt ein 2508 × 2508 px Bild mit Pergamentgrund.
- **JSON exportieren** sichert die Daten inklusive der Farbebenen.

## Wichtig zur Datenbank
Die Beispielbilder stehen im GitHub-Repository in `assets/`, die Metadaten in `gallery.json`. Neue Bilder über `+ Bild hinzufügen` werden zunächst **nur lokal im jeweiligen Browser** gespeichert (localStorage). GitHub Pages ist statisch: Die Webseite kann ohne zusätzliche GitHub-Authentifizierung oder Backend **nicht selbst in das Repository schreiben**. Für dauerhafte geräteübergreifende Galerie: Bilddateien in `assets/` committen und `gallery.json` erweitern; Browserdaten bei Bedarf aus dem JSON-Export übertragen. Große Bilder können den Browser-Speicher überfüllen.

## Bildvorbereitung
Das Testbild wurde aus dem Original abgeleitet: Weißflächen wurden transparent gemacht, die schwarzen Outlines blieben erhalten. Die ursprüngliche Datei wird nicht überschrieben. Farbflächen sind bewusst grob und können über Konturen hinausgehen.


## Version 0.2 – Grobe Collage
Acht bewusst grobe Polygonflächen inklusive weißer Cremefläche und überragendem Kakaodreieck. Neue lokale Speicherversion `murks-gallery-v2`, damit die neue Gestaltung beim ersten Aufruf sichtbar ist. Bei späteren Änderungen wird lokal gespeichert.


## Version 0.3 – Fehlerbehebung
Neue Speicherkennung murks-gallery-v3: alte lokale Formen werden nicht mehr geladen. Im Editor lassen sich die Standardformen mit 'Standardformen laden' wiederherstellen. CSS/JS mit Cache-Version 3. Bitte alle Dateien inklusive gallery.json ersetzen.
