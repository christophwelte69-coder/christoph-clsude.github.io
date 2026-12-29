# Statik-Projektverwaltung

- Aufruf immer über `statik/` (leitet auf die neueste Version weiter).
- `Statik-Projektverwaltung_29.html` – Projektverwaltung (App-Icon, GitHub-Sicherung der Projektdaten).
- Lastweiterleitung (ab Version 25/26): Positionen übernehmen Lasten verknüpft aus anderen Positionen; Fenster »Lastweiterleitung« mit Verknüpfungsbild, Auslastungen, Querschnittsänderung in der Tabelle und Vorschau (η vorher → nachher) vor dem Übernehmen.
- `programme/` – die Bemessungsprogramme als einzelne HTML-Dateien. `programme/index.json` enthält je Programm
  Kennung, Datei und Versionskennung `v`. Beim Start lädt die Verwaltung jedes Programm neu, dessen `v` sich geändert hat.
  Für ein Update genügt es, die Programmdatei zu ersetzen und `v` in `index.json` zu ändern.
- Projektdaten liegen im Browser (IndexedDB) und werden – wenn eingerichtet – automatisch in ein privates Daten-Repository gesichert.
