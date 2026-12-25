---
title: "Schritt 06: CSV-Daten erfassen und prüfen"
description: "Zeitstempel, Labels und alle Sensorfelder pro Frame speichern und die Signalqualität anhand der Rauschstatistiken bewerten."
---

# Schritt 06: CSV-Daten erfassen und prüfen

> **Ziel**: Zeitstempel, Labels und alle Sensorfelder für jeden Frame speichern und die Signalqualität anschließend anhand der Rauschstatistiken bewerten.
>
> **Voraussetzungen**: Schließen Sie Schritt 05 ab; der Datenstrom ist stabil und der tatsächliche lokale serielle Port ist bekannt.
>
> **Abschlusszustand**: Eine CSV-Datei mit den erwarteten Spalten ist erzeugt; Frame-Anzahl, Rate und Rauschstatistiken pro Sensor lassen sich interpretieren.

[Zurück zur Tutorial-Übersicht](README.md)

## 7. CSV-Daten erfassen

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

Die Spalten sind `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`. `time` erfasst, wann der PC den Frame empfangen hat.

Am Ende meldet das Programm Frame-Anzahl, Rate und Dauer und listet den Mittelwert zu Beginn, den Mittelwert am Ende sowie die Standardabweichung für jede Achse auf. Mit diesen Werten prüfen Sie das Rauschen im Ruhezustand und die Drift der Basislinie.

## Abschlusskontrolle

- [ ] Die CSV enthält Zeit, Label und t/x/y/z für S0–S4
- [ ] Die gemeldete Rate beträgt etwa 100 Hz
- [ ] Rauschen im Ruhezustand und Drift lassen sich anhand der Statistiken bewerten

## Nächster Schritt

- Nächstes Tutorial: [Schritt 07: Nullast-Basislinie aufzeichnen und aktuelle Zuordnung prüfen](07_calibration_and_mapping.md)
- Vorheriges Tutorial: [Schritt 05: Ersten Datenstrom und Live-Visualisierung prüfen](05_stream_and_visualize.md)
