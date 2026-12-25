---
title: "Paso 09: Ejecutar la inferencia de fuerza normal y posición espacial"
description: "Cargar los puntos de control MLP128 en el PC y comprender el significado, el estado y los límites de ambos tipos de salida."
---

# Paso 09: Ejecutar la inferencia de fuerza normal y posición espacial

> **Objetivo**: Cargar los puntos de control MLP128 en el PC y comprender el significado, el estado y los límites de ambos tipos de salida.
>
> **Antes de empezar**: Completar el Paso 07. La configuración de ejecución y los puntos de control de los modelos deben estar disponibles, y el puerto local real debe estar indicado.
>
> **Al finalizar**: La inferencia se ejecuta y puede guardar CSV; la salida normal se usa como respuesta relativa y la salida espacial es solo para observación con fines de investigación.

[Volver al índice de tutoriales](README.md)

## 9. Respuestas normal y espacial

```powershell
# Run normal and spatial models until Ctrl+C
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25 --csv data\live_characterization.csv

# Run for 10 seconds
python scripts\run_characterization.py --port COMx --model both --seconds 10
```

Para usar solo el modelo normal, cambie `--model both` por `--model normal`. Para usar solo el modelo espacial, use `--model spatial`.

El programa lee 15 ejes magnéticos, aplica el orden y los signos configurados, resta la línea base sin carga y genera una respuesta normal unidimensional o una respuesta espacial tridimensional. Los modelos se ejecutan en el PC; la placa de desarrollo solo adquiere las señales magnéticas.

- **Respuesta normal**: el valor aumenta durante la presión y disminuye tras soltarla. No se convierte a newtons ni gramos. Úsela para la dirección de la presión y el cambio relativo, no como un valor de fuerza calibrado.
- **Respuesta espacial**: la salida es un cambio `x/y/z` en tres ejes para observación con fines de investigación. No se ha establecido una correspondencia fiable entre la posición y el valor numérico. No la use para medición dimensional, posicionamiento preciso ni control en lazo cerrado.

Cuando se especifica `--csv`, el archivo de predicciones contiene el tiempo, 15 deltas mapeados, la salida normal y la salida espacial `x/y/z`.

## Comprobaciones finales

- [ ] El modo normal o both se ejecuta
- [ ] El CSV contiene el tiempo, 15 deltas mapeados y las salidas del modelo
- [ ] La salida normal no se interpreta como N/g y la salida espacial no se trata como coordenadas calibradas

## Siguiente paso

- Tutorial siguiente: [Paso 10: Usar la notificación de deslizamiento y entender el alcance de las alertas](10_slip_detection.md)
- Tutorial anterior: [Paso 08: Comparar líneas base de campo cero entre placas 5X](08_compare_boards.md)
