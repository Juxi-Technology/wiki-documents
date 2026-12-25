---
title: "Schritt 04: Firmware für beide Varianten bauen und flashen"
description: "Dieselbe Firmware für die Varianten ESP32-S3 und offizielles QT Py/SAMD21 bauen und anschließend die gewählte Platine flashen."
---

# Schritt 04: Firmware für beide Varianten bauen und flashen

> **Ziel**: Dieselbe Firmware für die Varianten ESP32-S3 und offizielles QT Py/SAMD21 bauen und anschließend die gewählte Platine flashen.
>
> **Voraussetzungen**: Schließen Sie Schritt 03 ab. PlatformIO und die erforderliche Board-Unterstützung sind verfügbar, und der tatsächliche lokale Port ist identifiziert.
>
> **Abschlusszustand**: Der Build der Zielumgebung ist abgeschlossen, die gewählte Platine ist geflasht und das serielle Protokoll arbeitet mit 115200 Baud.

[Zurück zur Tutorial-Übersicht](README.md)

## 5. Build und Flashen

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

Beide Platinen verwenden denselben Firmware-Quellcode; die Build-Umgebung wählt die passende Implementierung aus.

ESP32-S3 verwendet `boards/esp32s3_supermini.json` mit 4 MB Flash und den `default.csv`-Partitionen. Verwenden Sie die mit dem Projekt gelieferte Umgebung `esp32s3_supermini`. Ersetzen Sie sie nicht durch eine generische 8-MB-Konfiguration oder eine Konfiguration ohne PSRAM.

Nach dem Flashen verwenden beide Varianten 115200 Baud. ESP32-S3 liefert Daten mit etwa 100 Hz. Die offizielle QT-Py-Variante behält ihr ursprüngliches Timing.

## Abschlusskontrolle

- [ ] Die ESP32-S3-Umgebung lässt sich bauen
- [ ] Die Umgebung für das offizielle QT Py/SAMD21 lässt sich bauen
- [ ] Die gewünschte Variante ist geflasht

## Nächster Schritt

- Nächstes Tutorial: [Schritt 05: Ersten Datenstrom und Live-Visualisierung prüfen](05_stream_and_visualize.md)
- Vorheriges Tutorial: [Schritt 03: Hardware anschließen (Varianten ESP32-S3 und offizielles QT Py/SAMD21)](03_hardware_connections.md)
