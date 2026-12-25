---
title: "Paso 10: Usar la notificación de deslizamiento y entender el alcance de las alertas"
description: "Ejecutar la función de notificación de deslizamiento y comprender que una alerta solo indica una perturbación mecánica."
---

# Paso 10: Usar la notificación de deslizamiento y entender el alcance de las alertas

> **Objetivo**: Ejecutar la función de notificación de deslizamiento y comprender que una alerta solo indica una perturbación mecánica.
>
> **Antes de empezar**: Completar el Paso 07, con el sistema calibrado y el archivo del clasificador de deslizamiento disponible.
>
> **Al finalizar**: La función de notificación de deslizamiento se ejecuta; las alertas no controlan una pinza ni demuestran por sí solas un deslizamiento real.

[Volver al índice de tutoriales](README.md)

## 10. Notificación de deslizamiento

```powershell
python scripts\run_slip.py --port COMx --seconds 10 --csv data\live_slip.csv
```

El programa lee 15 ejes magnéticos, aplica suavizado y una ventana temporal, y emite una notificación de deslizamiento en el PC. Cuando se activa una alerta, la terminal imprime `SLIP ALARM` y registra el resultado en el archivo CSV indicado.

Uso:

- Esta función indica un cambio rápido del estado de contacto. No debe seguir generando alertas mientras el objeto esté quieto o se sostenga con normalidad.
- Las presiones fuertes, las liberaciones rápidas o los impactos también pueden activar una alerta. Una alerta indica que se detectó una perturbación apreciable; por sí sola no demuestra que un objeto se esté deslizando.
- El programa no se conecta a una pinza ni la controla. No use su alerta directamente para abrir una pinza, activar una parada de emergencia ni accionar otro actuador.
- Para una tarea de agarre concreta, observe el comportamiento de las alertas con la velocidad, la fuerza y el material de contacto reales antes de decidir si usarla.

## Comprobaciones finales

- [ ] El script lee la configuración y completa la inferencia a 50 Hz
- [ ] Se entiende que las presiones fuertes también activan alarmas
- [ ] La alarma no está conectada directamente a un actuador

## Siguiente paso

- Tutorial siguiente: [Paso 11: Entrenar los modelos oficiales de caracterización](11_characterization_training.md)
- Tutorial anterior: [Paso 09: Ejecutar la inferencia de fuerza normal y posición espacial](09_model_inference.md)
