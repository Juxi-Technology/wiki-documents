---
title: "Paso 05: Verificar el primer flujo de datos y la visualización en tiempo real"
description: "Confirmar que el PC recibe tramas de 5 sensores a unos 100 Hz y observar los cambios magnéticos en Pygame."
---

# Paso 05: Verificar el primer flujo de datos y la visualización en tiempo real

> **Objetivo**: Confirmar que el PC recibe tramas de 5 sensores a unos 100 Hz y observar los cambios magnéticos en Pygame.
>
> **Antes de empezar**: Completar el Paso 04. La ruta seleccionada está grabada y conectada al PC, y su puerto serie está libre.
>
> **Al finalizar**: La comprobación del flujo indica unos 100 Hz y valores medios para los cinco sensores; la visualización se abre y permite restablecer la línea base.

[Volver al índice de tutoriales](README.md)

## 6. Lectura de datos y visualización en tiempo real

Ejecute desde la raíz del proyecto:

```powershell
cd eFlesh

# Check data reading
python scripts\check_eflesh_stream.py --port COMx --seconds 5

# Open live visualization
python visualizer\viz_eflesh.py --port COMx
```

El lector muestra el puerto, la frecuencia de tramas, el rango de valores y las medias de temperatura y de X/Y/Z para S0–S4. Un flujo normal de ESP32-S3 es de unos 100 Hz, y los cinco sensores deben mostrar valores normales, sin periodos prolongados en cero ni cifras anómalas fijas.

La ventana de visualización muestra los cambios magnéticos en cinco posiciones de sensor: las líneas verdes indican cambios XY, los círculos rojos indican cambios en Z y aparece `No Contact` cuando el cambio total es pequeño. Haga clic en la ventana o pulse `B` para capturar una nueva línea base. Cierre la ventana para detener el programa. Cierre cualquier otro software que use el puerto serie antes de iniciar el visualizador.

## Comprobaciones finales

- [ ] La frecuencia del flujo es de unos 100 Hz
- [ ] S0–S4 muestran valores normales en los ejes magnéticos
- [ ] Al hacer clic en la ventana o pulsar B se adquiere una nueva línea base

## Siguiente paso

- Tutorial siguiente: [Paso 06: Capturar e inspeccionar datos en CSV](06_capture_csv.md)
- Tutorial anterior: [Paso 04: Compilar y grabar el firmware para ambas rutas](04_build_and_flash.md)
