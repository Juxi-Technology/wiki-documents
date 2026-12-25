---
title: "Paso 04: Compilar y grabar el firmware para ambas rutas"
description: "Compilar el mismo firmware para las rutas ESP32-S3 y QT Py/SAMD21 oficial y grabar después la placa seleccionada."
---

# Paso 04: Compilar y grabar el firmware para ambas rutas

> **Objetivo**: Compilar el mismo firmware para las rutas ESP32-S3 y QT Py/SAMD21 oficial y grabar después la placa seleccionada.
>
> **Antes de empezar**: Completar el Paso 03. Disponer de PlatformIO y del soporte de placa necesario, y haber identificado el puerto local real.
>
> **Al finalizar**: El entorno de destino completa la compilación, la placa seleccionada está grabada y el protocolo serie funciona a 115200 baudios.

[Volver al índice de tutoriales](README.md)

## 5. Compilación y grabación

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

Ambas placas usan el mismo código fuente de firmware; el entorno de compilación selecciona la implementación correspondiente.

ESP32-S3 usa `boards/esp32s3_supermini.json` con 4 MB de memoria Flash y particiones `default.csv`. Use el entorno `esp32s3_supermini` suministrado con el proyecto. No lo sustituya por una configuración genérica de 8 MB o sin PSRAM.

Tras la grabación, ambas rutas usan 115200 baudios. ESP32-S3 emite a unos 100 Hz. La ruta oficial QT Py conserva su temporización original.

## Comprobaciones finales

- [ ] El entorno de ESP32-S3 compila correctamente
- [ ] El entorno oficial de QT Py/SAMD21 compila correctamente
- [ ] La ruta prevista está grabada

## Siguiente paso

- Tutorial siguiente: [Paso 05: Verificar el primer flujo de datos y la visualización en tiempo real](05_stream_and_visualize.md)
- Tutorial anterior: [Paso 03: Conectar el hardware (rutas ESP32-S3 y QT Py/SAMD21 oficial)](03_hardware_connections.md)
