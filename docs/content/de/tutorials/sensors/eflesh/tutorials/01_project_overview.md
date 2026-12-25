---
title: "Schritt 01: eFlesh-System und Anwendungsbereich verstehen"
description: "Signalweg des Systems, Einstiegspunkte der Funktionen und Anwendungsbereich verstehen."
---

# Schritt 01: eFlesh-System und Anwendungsbereich verstehen

> **Ziel**: Signalweg des Systems, Einstiegspunkte der Funktionen und Anwendungsbereich verstehen.
>
> **Voraussetzungen**: Keine. Lesen Sie zuerst diesen Schritt; eine Hardwareverbindung ist nicht erforderlich.
>
> **Abschlusszustand**: Sie können erklären, wie Signale von den Magnetsensoren zum PC gelangen, und kennen Zweck und Grenzen jeder Funktion.

[Zurück zur Tutorial-Übersicht](README.md)

Dieses Projekt ist eine lokale Implementierung des Open-Source-Ansatzes **eFlesh** zur magnetischen taktilen Sensorik. Dieses Handbuch richtet sich an Kunden und Anwender im Alltag und erläutert Verkabelung, das Flashen der Firmware, Datenerfassung, Kalibrierung, Modellausgaben und Schlupfmeldungen. Die ursprünglichen eFlesh-Autoren, die Veröffentlichung, die Lizenz und die Dateinamen bleiben erhalten.

## 1. Funktionen und Anwendungsbereich

| Funktion | Einstiegspunkt | Verwendung |
|---|---|---|
| ESP32-S3-Controller-Variante | `esp32s3_supermini` | Mit dem Produkt gelieferte lokale Variante; zeichnet mit einer festen Rate von 100 Hz auf |
| Offizielle QT-Py-Variante | `qt_py_samd21` | Für Adafruit QT Py SAMD21 oder den offiziell unterstützten Trinket M0; nutzt den offiziellen USB-Serialpfad und das offizielle Timing |
| Auslesen der Magnetsignale | `check_eflesh_stream.py` | Liest fünf MLX90393-Sensoren aus und gibt 15 Magnetachsen sowie fünf Temperaturfelder aus |
| CSV-Erfassung | `capture_tactile.py` | Speichert Empfangszeitpunkt, Label, Achsendaten und Rauschstatistiken |
| Live-Visualisierung | `visualizer/viz_eflesh.py` | Zeigt magnetische Änderungen an fünf Sensorpositionen und unterstützt das Setzen einer neuen Basislinie |
| Nullastkalibrierung | `calibrate_eflesh.py` | Aktualisiert die Nullast-Basislinie und behält die aktuelle Kanalzuordnung bei |
| Reaktion in Normalenrichtung | `run_characterization.py --model normal` | Zeigt die relative Reaktion in Normalenrichtung auf Krafteinwirkung; kein Wert in Newton oder Gramm |
| Räumliche Reaktion | `run_characterization.py --model spatial` | Nur zur Beobachtung in der Forschung; nicht für Positionierung, Abstandsmessung oder kalibrierte Koordinaten |
| Schlupfmeldung | `run_slip.py` | Gibt auf dem PC einen Alarm bei mechanischer Störung aus. Auch starke Krafteinwirkungen können ihn auslösen. Er ist kein Nachweis für tatsächlichen Schlupf und darf keinen Greifer direkt steuern |
| Scherkraftfunktion | Offizieller Trainings-Workflow | Das offizielle Modell benötigt 30 Eingaben und kann nicht direkt mit einem 5X-PCB betrieben werden |
| Modelltraining | `characterization/train.py` | Entwicklernutzung; trainiert Modelle für Normalenrichtung, räumliche Reaktion oder Scherkraft neu |
| Strukturwerkzeuge | `scripts/make_*.py` | Entwicklernutzung; erfordern Blender und erzeugen Magnettaschen, Basen, geteilte Teile und SO-101-Komponenten |
| Mikrostrukturressourcen | `microstructure/` | Upstream-Entwicklungsressourcen für die Erzeugung und den Druck von Mikrostrukturen |

Die Ausgabe in Normalenrichtung und die räumliche Ausgabe sind Modellwerte ohne Umrechnung in physikalische Maßeinheiten. Für den Produkteinsatz stützen Sie sich auf relative Änderungen und die Bedienhinweise in diesem Handbuch.

## 2. Systemkomponenten

```text
contact or deformation
→ TPU 95A structure and four encapsulated N52 magnets
→ 5X magnetic sensor PCB with five MLX90393 devices
→ ESP32-S3 or official QT Py SAMD21
→ serial data at 115200 baud
→ PC application
```

Jeder Frame enthält fünf `float32`-Gruppen: `t, x, y, z`. `t` ist die Chiptemperatur, `x/y/z` sind die Magnetachsen. Die Modelle auf dem PC verwenden die 15 Magnetachsen und nicht die Temperatur.

## Abschlusskontrolle

- [ ] Beide Controller-Varianten sind identifiziert: ESP32-S3 und offizielles QT Py/SAMD21
- [ ] Der Weg der 15 Magnetachsen vom 5X-PCB zum PC-Programm ist verstanden
- [ ] Zweck und Ausgabegrenzen jeder Funktion sind verstanden

## Nächster Schritt

- Nächstes Tutorial: [Schritt 02: Laufzeitumgebung und Sicherheitsgrenzen vorbereiten](02_environment_and_safety.md)
