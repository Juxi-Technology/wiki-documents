---
title: "Paso 07: Registrar la línea base sin carga y verificar la asignación actual"
description: "Actualizar la línea base sin carga y sin contacto, conservando la asignación de canales actual."
---

# Paso 07: Registrar la línea base sin carga y verificar la asignación actual

> **Objetivo**: Actualizar la línea base sin carga y sin contacto, conservando la asignación de canales actual.
>
> **Antes de empezar**: Completar el Paso 05. Retire todo contacto, deje que el conjunto se caliente y manténgalo inmóvil.
>
> **Al finalizar**: La línea base sin carga se actualiza en la configuración, sin que una suposición sobrescriba el orden ni los signos de la asignación.

[Volver al índice de tutoriales](README.md)

## 8. Calibración y sustitución de hardware

### 8.1 Calibración sin carga

Retire todo contacto, mantenga el conjunto inmóvil y deje que se caliente durante unos minutos antes de ejecutar:

```powershell
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
```

`--no-suggest` conserva el orden y los signos actuales de los canales y solo actualiza el puerto, la línea base sin carga y las estadísticas de calibración. Vuelva a ejecutar la calibración sin carga después de cambiar el puerto del PC, de dejar que la estructura alcance una temperatura estable o de corregir la deriva de la línea base.

### 8.2 Asignación de canales y sustitución de la placa

El archivo `scripts/eflesh_runtime_config.json` suministrado ya contiene el orden de canales, los signos XYZ y la línea base sin carga de la unidad ensamblada. La inferencia normal y la espacial usan directamente esta configuración.

Si se sustituye la placa 5X o cambia la orientación de la placa, la polaridad de los imanes, el orden del cableado o el orden de direcciones de los sensores, vuelva a confirmar la asignación de canales y las direcciones de presión. No use directamente la configuración de una placa anterior para la inferencia en una placa nueva.

## Comprobaciones finales

- [ ] El conjunto estaba sin carga y permaneció inmóvil durante la captura
- [ ] La calibración sigue mostrando la asignación [2,3,4,0,1] y los signos [+1,-1,-1]
- [ ] La configuración guardó la nueva línea base y las estadísticas de ruido y temperatura

## Siguiente paso

- Tutorial siguiente: [Paso 08: Comparar líneas base de campo cero entre placas 5X](08_compare_boards.md)
- Tutorial anterior: [Paso 06: Capturar e inspeccionar datos en CSV](06_capture_csv.md)
