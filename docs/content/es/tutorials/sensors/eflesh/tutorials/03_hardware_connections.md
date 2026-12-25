---
title: "Paso 03: Conectar el hardware (rutas ESP32-S3 y QT Py/SAMD21 oficial)"
description: "Conectar la placa 5X, la alimentación y el PC para la placa controladora seleccionada."
---

# Paso 03: Conectar el hardware (rutas ESP32-S3 y QT Py/SAMD21 oficial)

> **Objetivo**: Conectar la placa 5X, la alimentación y el PC para la placa controladora seleccionada.
>
> **Antes de empezar**: Completar el Paso 02 y preparar la placa 5X, la placa controladora, el cable y el cable de datos USB.
>
> **Al finalizar**: Se ha seleccionado una ruta de controlador, se ha comprobado el cableado y el PC detecta el puerto serie correspondiente.

[Volver al índice de tutoriales](README.md)

## 4. Conexiones de hardware

En los comandos siguientes, `COMx` es un marcador de posición para el puerto serie real que aparece en el Administrador de dispositivos, por ejemplo `COM3`. La configuración suministrada usa `port: null` y no preselecciona un puerto para un equipo concreto.

### 4.1 ESP32-S3 Super Mini

Use los pines I²C predeterminados de la variante `esp32s3` de Arduino:

| J1 de la placa 5X | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **Solo 3.3 V; nunca 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

Verifique los nombres de las señales y el orden de los pines en lugar de basarse en el color de los cables. El firmware suministrado se comunica mediante USB nativo con el ID de dispositivo `VID:PID=303A:1001`. Apague el sistema antes de sustituir la placa 5X.

### 4.2 QT Py SAMD21 oficial

Use una Adafruit QT Py SAMD21 (producto 4600) o una Trinket M0. Conecte la placa 5X a la placa controladora con un cable Qwiic/STEMMA y conecte la placa al PC con USB-C. En esta ruta, el firmware usa automáticamente la ruta oficial `SERIAL_PORT_USBVIRTUAL`.

## Comprobaciones finales

- [ ] Se ha seleccionado la ruta ESP32-S3 Super Mini o QT Py/SAMD21 oficial
- [ ] Se comprobaron los pines I²C, la masa común y la alimentación de 3.3 V
- [ ] Se identificó el puerto serie local real y se confirmó que COMx es solo un marcador de posición

## Siguiente paso

- Tutorial siguiente: [Paso 04: Compilar y grabar el firmware para ambas rutas](04_build_and_flash.md)
- Tutorial anterior: [Paso 02: Preparar el entorno de ejecución y los límites de seguridad](02_environment_and_safety.md)
