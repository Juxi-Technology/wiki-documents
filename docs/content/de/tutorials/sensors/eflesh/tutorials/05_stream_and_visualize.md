---
title: "Schritt 05: Ersten Datenstrom und Live-Visualisierung prüfen"
description: "Bestätigen, dass der PC Frames von fünf Sensoren mit etwa 100 Hz empfängt, und magnetische Änderungen in Pygame beobachten."
---

# Schritt 05: Ersten Datenstrom und Live-Visualisierung prüfen

> **Ziel**: Bestätigen, dass der PC Frames von fünf Sensoren mit etwa 100 Hz empfängt, und magnetische Änderungen in Pygame beobachten.
>
> **Voraussetzungen**: Schließen Sie Schritt 04 ab. Die gewählte Variante ist geflasht, mit dem PC verbunden und ihr serieller Port ist frei.
>
> **Abschlusszustand**: Die Datenstromprüfung meldet etwa 100 Hz und Mittelwerte für alle fünf Sensoren; die Visualisierung öffnet sich und kann die Basislinie neu setzen.

[Zurück zur Tutorial-Übersicht](README.md)

## 6. Datenauslese und Live-Visualisierung

Führen Sie die folgenden Befehle im Projektstammverzeichnis aus:

```powershell
cd eFlesh

# Check data reading
python scripts\check_eflesh_stream.py --port COMx --seconds 5

# Open live visualization
python visualizer\viz_eflesh.py --port COMx
```

Das Leseprogramm zeigt Port, Framerate, Wertebereich sowie die Mittelwerte von Temperatur und X/Y/Z für S0–S4 an. Ein normaler ESP32-S3-Datenstrom liegt bei etwa 100 Hz, und alle fünf Sensoren sollten normale Werte liefern, ohne längere Phasen mit Nullwerten oder dauerhaft auffällige Werte.

Das Visualisierungsfenster zeigt magnetische Änderungen an fünf Sensorpositionen: Grüne Linien zeigen XY-Änderungen, rote Kreise zeigen Z-Änderungen, und `No Contact` erscheint, wenn die Gesamtänderung klein ist. Klicken Sie in das Fenster oder drücken Sie `B`, um eine neue Basislinie zu setzen. Schließen Sie das Fenster, um das Programm zu beenden. Beenden Sie vor dem Start der Visualisierung andere Programme, die den seriellen Port verwenden.

## Abschlusskontrolle

- [ ] Die Datenrate beträgt etwa 100 Hz
- [ ] S0–S4 zeigen alle normale Magnetachsenwerte
- [ ] Durch Klicken in das Fenster oder Drücken der Taste B wird eine neue Basislinie erfasst

## Nächster Schritt

- Nächstes Tutorial: [Schritt 06: CSV-Daten erfassen und prüfen](06_capture_csv.md)
- Vorheriges Tutorial: [Schritt 04: Firmware für beide Varianten bauen und flashen](04_build_and_flash.md)
