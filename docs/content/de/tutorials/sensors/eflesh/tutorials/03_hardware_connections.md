---
title: "Schritt 03: Hardware anschließen (Varianten ESP32-S3 und offizielles QT Py/SAMD21)"
description: "5X-PCB, Stromversorgung und PC für die gewählte Controllerplatine anschließen."
---

# Schritt 03: Hardware anschließen (Varianten ESP32-S3 und offizielles QT Py/SAMD21)

> **Ziel**: Das 5X-PCB, die Stromversorgung und den PC für die gewählte Controllerplatine verbinden.
>
> **Voraussetzungen**: Schließen Sie Schritt 02 ab und legen Sie 5X-PCB, Controllerplatine, Kabel und USB-Datenkabel bereit.
>
> **Abschlusszustand**: Eine Controller-Variante ist gewählt, die Verkabelung ist geprüft und der PC erkennt den entsprechenden seriellen Port.

[Zurück zur Tutorial-Übersicht](README.md)

## 4. Hardwareanschlüsse

In den folgenden Befehlen ist `COMx` ein Platzhalter für den tatsächlichen seriellen Port, der im Geräte-Manager angezeigt wird, zum Beispiel `COM3`. Die mitgelieferte Konfiguration verwendet `port: null` und legt keinen Port für einen bestimmten Computer im Voraus fest.

### 4.1 ESP32-S3 Super Mini

Verwenden Sie die Standard-I²C-Pins der Arduino-Variante `esp32s3`:

| 5X-PCB J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **Nur 3,3 V; niemals 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

Prüfen Sie die Signalnamen und die Pin-Reihenfolge, statt sich auf die Kabelfarbe zu verlassen. Die mitgelieferte Firmware kommuniziert über natives USB mit der Geräte-ID `VID:PID=303A:1001`. Schalten Sie das Gerät aus, bevor Sie das 5X-PCB ersetzen.

### 4.2 Offizielle QT-Py-SAMD21-Variante

Verwenden Sie ein Adafruit QT Py SAMD21 (Produkt 4600) oder ein Trinket M0. Verbinden Sie das 5X-PCB über ein Qwiic/STEMMA-Kabel mit der Platine und verbinden Sie die Platine per USB-C mit dem PC. In dieser Variante verwendet die Firmware automatisch den offiziellen Pfad `SERIAL_PORT_USBVIRTUAL`.

## Abschlusskontrolle

- [ ] Die Variante ESP32-S3 Super Mini oder das offizielle QT Py/SAMD21 ist gewählt
- [ ] I²C-Pins, gemeinsame Masse und 3,3-V-Stromversorgung wurden geprüft
- [ ] Der tatsächliche lokale serielle Port ist identifiziert und COMx ist als reiner Platzhalter bestätigt

## Nächster Schritt

- Nächstes Tutorial: [Schritt 04: Firmware für beide Varianten bauen und flashen](04_build_and_flash.md)
- Vorheriges Tutorial: [Schritt 02: Laufzeitumgebung und Sicherheitsgrenzen vorbereiten](02_environment_and_safety.md)
