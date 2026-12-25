---
title: "Paso 02: Preparar el entorno de ejecución y los límites de seguridad"
description: "Instalar las dependencias del PC y revisar los límites de seguridad de la alimentación, los imanes y las salidas de los modelos."
---

# Paso 02: Preparar el entorno de ejecución y los límites de seguridad

> **Objetivo**: Instalar las dependencias del PC y revisar los límites de seguridad de la alimentación, los imanes y las salidas de los modelos.
>
> **Antes de empezar**: Completar el Paso 01 y comprender los componentes del sistema.
>
> **Al finalizar**: Las dependencias del PC están instaladas, se comprende que VDD es solo de 3.3 V y se pueden interpretar correctamente las salidas de los modelos.

[Volver al índice de tutoriales](README.md)

## 3. Entorno del PC

Se admite Windows. Se recomienda Python 3.10. Instale:

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

La compilación del firmware requiere PlatformIO 6. PlatformIO descarga la plataforma, el framework y el compilador necesarios en la primera compilación. Los scripts de Blender requieren una instalación independiente de Blender y se ejecutan en el entorno Python de Blender.

## 16. Seguridad y limitaciones

- Conecte VDD solo a **3.3 V**, nunca a 5 V.
- Los imanes N52 están encapsulados y no necesitan alimentación. No los desmonte, no los caliente ni los perfore. Manténgalos lejos de los niños, las tarjetas magnéticas, los implantes médicos y los dispositivos sensibles al campo magnético.
- Los motores, los codificadores magnéticos, los altavoces, las herramientas magnéticas potentes y los materiales ferromagnéticos pueden alterar las lecturas.
- La respuesta normal no es un valor calibrado en newtons ni gramos. La respuesta espacial no sirve de base para el posicionamiento ni la medición dimensional. Una alerta de deslizamiento por sí sola no demuestra un deslizamiento real y no debe usarse como señal de control de un actuador.
- No se incluyen la inferencia de modelos en la placa, las alarmas de deslizamiento en la placa, la transferencia de datos por Wi-Fi/BLE ni el control de pinza.

## Comprobaciones finales

- [ ] Python y las dependencias del PC están instalados
- [ ] Se confirma que VDD es solo de 3.3 V, nunca de 5 V
- [ ] Se confirma que la salida del modelo normal no es un valor calibrado en N ni g

## Siguiente paso

- Tutorial siguiente: [Paso 03: Conectar el hardware (rutas ESP32-S3 y QT Py/SAMD21 oficial)](03_hardware_connections.md)
- Tutorial anterior: [Paso 01: Comprender el sistema eFlesh y su alcance de uso](01_project_overview.md)
