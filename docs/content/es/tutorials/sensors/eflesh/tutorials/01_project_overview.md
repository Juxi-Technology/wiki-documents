---
title: "Paso 01: Comprender el sistema eFlesh y su alcance de uso"
description: "Comprender la cadena de señal del sistema, los puntos de entrada de cada función y el alcance de uso."
---

# Paso 01: Comprender el sistema eFlesh y su alcance de uso

> **Objetivo**: Comprender la cadena de señal del sistema, los puntos de entrada de cada función y el alcance de uso.
>
> **Antes de empezar**: Ninguno. Lea este paso primero; no hace falta conectar hardware.
>
> **Al finalizar**: Explicar cómo las señales pasan de los sensores magnéticos al PC y comprender la finalidad y los límites de cada función.

[Volver al índice de tutoriales](README.md)

Este proyecto es una implementación local del enfoque de detección táctil magnética **eFlesh** de código abierto. Esta guía está destinada a clientes y usuarios habituales y explica el cableado, la grabación del firmware, la captura de datos, la calibración, las salidas de los modelos y las notificaciones de deslizamiento. Se conservan los autores originales, el artículo, la licencia y los nombres de archivo de eFlesh.

## 1. Funciones y alcance

| Función | Punto de entrada | Uso |
|---|---|---|
| Ruta del controlador ESP32-S3 | `esp32s3_supermini` | Ruta local suministrada con el producto; registra a una frecuencia fija de 100 Hz |
| Ruta oficial QT Py | `qt_py_samd21` | Para Adafruit QT Py SAMD21 o Trinket M0 con soporte oficial; usa la ruta y la temporización serie USB oficiales |
| Lectura de señal magnética | `check_eflesh_stream.py` | Lee cinco dispositivos MLX90393 y genera 15 ejes magnéticos más cinco campos de temperatura |
| Captura de CSV | `capture_tactile.py` | Guarda el instante de recepción, la etiqueta, los datos de los ejes y las estadísticas de ruido |
| Visualización en tiempo real | `visualizer/viz_eflesh.py` | Muestra los cambios magnéticos en cinco posiciones de sensor y permite restablecer la línea base |
| Calibración sin carga | `calibrate_eflesh.py` | Actualiza la línea base sin carga y conserva la asignación de canales actual |
| Respuesta normal | `run_characterization.py --model normal` | Muestra la respuesta normal relativa a la presión; no es un valor en newtons ni gramos |
| Respuesta espacial | `run_characterization.py --model spatial` | Solo para observación con fines de investigación; no se debe usar para posicionamiento, medición de distancias ni coordenadas calibradas |
| Notificación de deslizamiento | `run_slip.py` | Proporciona una alerta en el PC ante perturbaciones mecánicas. Las presiones fuertes también pueden activarla. No confirma un deslizamiento real y no debe controlar una pinza directamente |
| Función de fuerza cortante | Flujo de trabajo de entrenamiento oficial | El modelo oficial requiere 30 entradas y no se puede ejecutar directamente con una sola placa 5X |
| Entrenamiento de modelos | `characterization/train.py` | Uso para desarrolladores; vuelve a entrenar modelos normal, espacial o de fuerza cortante |
| Herramientas de estructura | `scripts/make_*.py` | Uso para desarrolladores; requieren Blender y generan alojamientos para imanes, bases, piezas divididas y componentes SO-101 |
| Recursos de microestructura | `microstructure/` | Recursos de desarrollo del proyecto original para la generación e impresión de microestructuras |

Las salidas normal y espacial son valores del modelo sin conversión a unidades de medida físicas. Para el uso del producto, guíese por los cambios relativos y las indicaciones de uso de este manual.

## 2. Componentes del sistema

```text
contact or deformation
→ TPU 95A structure and four encapsulated N52 magnets
→ 5X magnetic sensor PCB with five MLX90393 devices
→ ESP32-S3 or official QT Py SAMD21
→ serial data at 115200 baud
→ PC application
```

Cada trama contiene cinco grupos `float32`: `t, x, y, z`. `t` es la temperatura del chip y `x/y/z` son los ejes magnéticos. Los modelos del PC usan los 15 ejes magnéticos y no usan la temperatura.

## Comprobaciones finales

- [ ] Se identifican ambas rutas de controlador: ESP32-S3 y QT Py/SAMD21 oficial
- [ ] Se comprende el recorrido de los 15 ejes magnéticos desde la placa 5X hasta el programa del PC
- [ ] Se comprenden la finalidad y los límites de salida de cada función

## Siguiente paso

- Tutorial siguiente: [Paso 02: Preparar el entorno de ejecución y los límites de seguridad](02_environment_and_safety.md)
