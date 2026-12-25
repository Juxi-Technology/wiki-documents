---
title: "Paso 06: Capturar e inspeccionar datos en CSV"
description: "Guardar las marcas de tiempo, las etiquetas y todos los campos de los sensores trama a trama y usar las estadísticas de ruido para evaluar la calidad de la señal."
---

# Paso 06: Capturar e inspeccionar datos en CSV

> **Objetivo**: Guardar las marcas de tiempo, las etiquetas y todos los campos de los sensores trama a trama y usar las estadísticas de ruido para evaluar la calidad de la señal.
>
> **Antes de empezar**: Completar el Paso 05, con un flujo estable y el puerto serie local real identificado.
>
> **Al finalizar**: Se genera un archivo CSV con las columnas esperadas y se pueden interpretar el número de tramas, la frecuencia y las estadísticas de ruido de cada sensor.

[Volver al índice de tutoriales](README.md)

## 7. Captura de datos en CSV

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

Las columnas son `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`. `time` registra el instante en que el PC recibió la trama.

Al finalizar, el programa indica el número de tramas, la frecuencia y la duración, y muestra la media inicial, la media final y la desviación estándar de cada eje. Use estos valores para comprobar el ruido en reposo y la deriva de la línea base.

## Comprobaciones finales

- [ ] El CSV contiene el tiempo, la etiqueta y t/x/y/z para S0–S4
- [ ] La frecuencia indicada es de unos 100 Hz
- [ ] El ruido en reposo y la deriva se pueden evaluar a partir de las estadísticas

## Siguiente paso

- Tutorial siguiente: [Paso 07: Registrar la línea base sin carga y verificar la asignación actual](07_calibration_and_mapping.md)
- Tutorial anterior: [Paso 05: Verificar el primer flujo de datos y la visualización en tiempo real](05_stream_and_visualize.md)
