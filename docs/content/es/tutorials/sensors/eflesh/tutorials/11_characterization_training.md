---
title: "Paso 11: Entrenar los modelos oficiales de caracterización"
description: "Comprender los comandos de entrenamiento de los modelos normal, espacial y de fuerza cortante, sus requisitos de datos y sus límites de aplicabilidad."
---

# Paso 11: Entrenar los modelos oficiales de caracterización

> **Objetivo**: Comprender los comandos de entrenamiento de los modelos normal, espacial y de fuerza cortante, sus requisitos de datos y sus límites de aplicabilidad.
>
> **Antes de empezar**: Completar el Paso 09, instalar las dependencias de entrenamiento y hacer una copia de seguridad de los pesos existentes.
>
> **Al finalizar**: Los modelos se pueden volver a entrenar con los conjuntos de datos indicados, y se comprenden los límites de las salidas y los tipos de modelo aplicables.

[Volver al índice de tutoriales](README.md)

## 11. Entrenamiento de modelos (uso para desarrolladores)

El entrenamiento de modelos no es necesario para el uso diario. Para volver a entrenar con datos personalizados, use `characterization/train.py`. Haga primero una copia de seguridad de los pesos existentes en el directorio `artifacts`.

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

El entrenador lee `states.csv` y `sensor_post_baselines.csv` y guarda `eflesh_<mode>_mlp128.pt`.

- `normal` usa 15 entradas y genera una respuesta normal relativa.
- `spatial` usa 15 entradas y genera una respuesta espacial de tres ejes para uso en investigación.
- Los datos oficiales de `shear` usan 30 entradas. Una sola placa 5X no puede entrenar ni ejecutar directamente el modelo oficial de fuerza cortante; se requieren dos entradas táctiles o una estructura de modelo modificada.

## Comprobaciones finales

- [ ] Se hizo una copia de seguridad de los pesos existentes antes de volver a entrenar
- [ ] El modo seleccionado coincide con las dimensiones de entrada
- [ ] Se entiende que spatial es solo para investigación y que shear requiere una entrada de 30 dimensiones

## Siguiente paso

- Tutorial siguiente: [Paso 12: Comprender el entrenamiento de deslizamiento y el código de investigación VisuoSkin del proyecto original](12_upstream_research.md)
- Tutorial anterior: [Paso 10: Usar la notificación de deslizamiento y entender el alcance de las alertas](10_slip_detection.md)
