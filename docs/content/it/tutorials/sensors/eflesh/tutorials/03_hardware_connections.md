---
title: "Passo 03: collegare l'hardware (soluzioni: ESP32-S3 e QT Py/SAMD21 ufficiale)"
description: "Collegare la PCB 5X, l'alimentazione e il PC per la scheda di controllo selezionata."
---

# Passo 03: collegare l'hardware (soluzioni: ESP32-S3 e QT Py/SAMD21 ufficiale)

> **Obiettivo**: Collegare la PCB 5X, l'alimentazione e il PC per la scheda di controllo selezionata.
>
> **Prima di iniziare**: Completare il Passo 02 e preparare la PCB 5X, la scheda di controllo, il cavo e il cavo dati USB.
>
> **Stato di completamento**: È selezionata una soluzione con controller, il cablaggio è stato verificato e il PC rileva la porta seriale corrispondente.

[Torna all'indice dei tutorial](README.md)

## 4. Collegamenti hardware

Nei comandi seguenti, `COMx` è un segnaposto per la porta seriale effettiva mostrata in Gestione dispositivi, ad esempio `COM3`. La configurazione fornita usa `port: null` e non preseleziona una porta per un computer specifico.

### 4.1 ESP32-S3 Super Mini

Usare i pin I²C predefiniti della variante `esp32s3` di Arduino:

| PCB 5X J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **Solo 3.3 V; mai 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

Verificare i nomi dei segnali e l'ordine dei pin invece di affidarsi al colore dei fili. Il firmware fornito comunica tramite USB nativo con ID dispositivo `VID:PID=303A:1001`. Spegnere prima di sostituire la PCB 5X.

### 4.2 QT Py SAMD21 ufficiale

Usare un Adafruit QT Py SAMD21 (prodotto 4600) o un Trinket M0. Collegare la PCB 5X alla scheda con un cavo Qwiic/STEMMA e la scheda al PC con USB-C. In questa soluzione, il firmware usa automaticamente il percorso `SERIAL_PORT_USBVIRTUAL` ufficiale.

## Verifiche di completamento

- [ ] È selezionata la soluzione ESP32-S3 Super Mini o quella ufficiale QT Py/SAMD21
- [ ] Sono stati controllati i pin I²C, la massa comune e l'alimentazione a 3.3 V
- [ ] È stata identificata la porta seriale locale effettiva ed è stato confermato che COMx è solo un segnaposto

## Passo successivo

- Tutorial successivo: [Passo 04: compilare e caricare il firmware per entrambe le soluzioni](04_build_and_flash.md)
- Tutorial precedente: [Passo 02: preparare l'ambiente di esecuzione e i limiti di sicurezza](02_environment_and_safety.md)
