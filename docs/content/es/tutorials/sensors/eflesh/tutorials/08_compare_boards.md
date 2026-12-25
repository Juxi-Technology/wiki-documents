---
title: "Paso 08: Comparar líneas base de campo cero entre placas 5X"
description: "Al sustituir una placa 5X, comparar los desplazamientos, la temperatura, el ruido y la correlación de las placas mediante instantáneas independientes."
---

# Paso 08: Comparar líneas base de campo cero entre placas 5X

> **Objetivo**: Al sustituir una placa 5X, comparar los desplazamientos, la temperatura, el ruido y la correlación de las placas mediante instantáneas independientes.
>
> **Antes de empezar**: Completar el Paso 07 y preparar instantáneas sin carga de dos placas. Realice este paso al sustituir una placa, no en cada inicio.
>
> **Al finalizar**: Se genera un resultado de comparación de campo cero para ambas placas y se comprende que la correlación no sustituye la confirmación de las direcciones de presión.

[Volver al índice de tutoriales](README.md)

## 8. Calibración y sustitución de hardware

### 8.3 Comparar datos de campo cero de distintas placas 5X

Para comparar dos placas, guarde una instantánea independiente para cada una y no modifique la configuración de ejecución activa:

```powershell
# Save a snapshot after empty-load calibration
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# Power off, swap boards, power on, and warm up; save the new board to a separate snapshot
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# Compare zero-field data
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

El resultado muestra los desplazamientos de campo cero, el ruido, la temperatura y la correlación de cada sensor. Esta herramienta solo compara datos sin carga y no determina las direcciones de presión. Antes de ejecutar la inferencia en una placa nueva, vuelva a calibrarla y confirme la asignación direccional.

## Comprobaciones finales

- [ ] Cada placa tiene su propia instantánea
- [ ] El informe incluye desplazamientos, temperatura, RMS de ruido y correlación
- [ ] No se usa ninguna instantánea antigua para la inferencia normal en una placa de sustitución

## Siguiente paso

- Tutorial siguiente: [Paso 09: Ejecutar la inferencia de fuerza normal y posición espacial](09_model_inference.md)
- Tutorial anterior: [Paso 07: Registrar la línea base sin carga y verificar la asignación actual](07_calibration_and_mapping.md)
