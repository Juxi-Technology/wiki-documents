---
title: "Passo 04: compilare e caricare il firmware per entrambe le soluzioni"
description: "Compilare lo stesso firmware per entrambe le soluzioni, ESP32-S3 e QT Py/SAMD21 ufficiale, poi caricarlo sulla scheda selezionata."
---

# Passo 04: compilare e caricare il firmware per entrambe le soluzioni

> **Obiettivo**: Compilare lo stesso firmware per entrambe le soluzioni, ESP32-S3 e QT Py/SAMD21 ufficiale, poi caricarlo sulla scheda selezionata.
>
> **Prima di iniziare**: Completare il Passo 03. PlatformIO e il supporto necessario per la scheda sono disponibili e la porta locale effettiva è stata identificata.
>
> **Stato di completamento**: L'ambiente di destinazione completa la compilazione, il firmware viene caricato sulla scheda selezionata e il protocollo seriale è a 115200 baud.

[Torna all'indice dei tutorial](README.md)

## 5. Compilazione e caricamento

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

Entrambe le schede usano lo stesso codice sorgente del firmware; l'ambiente di build seleziona l'implementazione corrispondente.

ESP32-S3 usa `boards/esp32s3_supermini.json` con 4 MB di Flash e partizioni `default.csv`. Usare l'ambiente `esp32s3_supermini` fornito con il progetto. Non sostituirlo con una configurazione generica da 8 MB o senza PSRAM.

Dopo il caricamento, entrambe le soluzioni comunicano a 115200 baud. ESP32-S3 trasmette a circa 100 Hz. La soluzione ufficiale QT Py mantiene la temporizzazione originale.

## Verifiche di completamento

- [ ] L'ambiente ESP32-S3 si compila
- [ ] L'ambiente ufficiale QT Py/SAMD21 si compila
- [ ] Il firmware della soluzione prevista è stato caricato

## Passo successivo

- Tutorial successivo: [Passo 05: verificare il primo flusso e la visualizzazione in tempo reale](05_stream_and_visualize.md)
- Tutorial precedente: [Passo 03: collegare l'hardware (soluzioni: ESP32-S3 e QT Py/SAMD21 ufficiale)](03_hardware_connections.md)
