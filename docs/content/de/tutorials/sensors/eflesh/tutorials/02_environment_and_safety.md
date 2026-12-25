---
title: "Schritt 02: Laufzeitumgebung und Sicherheitsgrenzen vorbereiten"
description: "PC-Abhängigkeiten installieren und Sicherheitsgrenzen für Stromversorgung, Magnete und Modellausgaben prüfen."
---

# Schritt 02: Laufzeitumgebung und Sicherheitsgrenzen vorbereiten

> **Ziel**: PC-Abhängigkeiten installieren und Grenzen für Stromversorgung, Magnete und Modellausgaben prüfen.
>
> **Voraussetzungen**: Schließen Sie Schritt 01 ab und machen Sie sich mit den Systemkomponenten vertraut.
>
> **Abschlusszustand**: Die Abhängigkeiten auf dem PC sind installiert, VDD ist bekannt: nur 3,3 V, niemals 5 V, und die Modellausgaben lassen sich korrekt interpretieren.

[Zurück zur Tutorial-Übersicht](README.md)

## 3. PC-Umgebung

Windows wird unterstützt. Python 3.10 wird empfohlen. Installieren Sie:

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

Für Firmware-Builds ist PlatformIO 6 erforderlich. PlatformIO lädt die benötigte Plattform, das Framework und den Compiler beim ersten Build herunter. Blender-Skripte erfordern eine separate Blender-Installation und laufen in Blenders Python-Umgebung.

## 16. Sicherheit und Einschränkungen

- Verbinden Sie VDD **nur mit 3,3 V**, niemals mit 5 V.
- N52-Magnete sind gekapselt und benötigen keine Stromversorgung. Zerlegen, erhitzen oder durchstechen Sie sie nicht. Halten Sie sie von Kindern, Magnetkarten, medizinischen Implantaten und feldempfindlichen Geräten fern.
- Motoren, magnetische Encoder, Lautsprecher, starke Magnetwerkzeuge und ferromagnetische Materialien können die Messwerte stören.
- Die Reaktion in Normalenrichtung ist kein kalibrierter Wert in Newton oder Gramm. Die räumliche Reaktion ist keine Grundlage für Positionierung oder Dimensionsmessung. Ein Schlupfalarm allein ist kein Nachweis für tatsächlichen Schlupf und darf nicht als Steuersignal für einen Aktor verwendet werden.
- Inferenz auf dem Board, Schlupfalarme auf dem Board, Wi-Fi/BLE-Datenübertragung und Greifersteuerung werden nicht bereitgestellt.

## Abschlusskontrolle

- [ ] Python und die Abhängigkeiten auf dem PC sind installiert
- [ ] VDD ist bestätigt: nur 3,3 V, niemals 5 V
- [ ] Die Ausgabe des Modells für die Normalenrichtung ist nachweislich kein kalibrierter Wert in N oder g

## Nächster Schritt

- Nächstes Tutorial: [Schritt 03: Hardware anschließen (Varianten ESP32-S3 und offizielles QT Py/SAMD21)](03_hardware_connections.md)
- Vorheriges Tutorial: [Schritt 01: eFlesh-System und Anwendungsbereich verstehen](01_project_overview.md)
