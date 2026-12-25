---
title: "Paso 14: Solución de problemas y referencia de comandos"
description: "Diagnosticar síntomas frecuentes y consultar en un solo lugar los comandos de cada etapa."
---

# Paso 14: Solución de problemas y referencia de comandos

> **Objetivo**: Diagnosticar síntomas frecuentes y consultar en un solo lugar los comandos de cada etapa.
>
> **Antes de empezar**: Completar en orden hasta la etapa actual y, cuando aparezca un problema, consultar la entrada correspondiente.
>
> **Al finalizar**: Comprobar primero la alimentación, el cableado, el puerto y la velocidad en baudios antes de diagnosticar problemas de firmware, línea base o modelos.

[Volver al índice de tutoriales](README.md)

## 15. Problemas frecuentes

| Síntoma | Comprobación y acción |
|---|---|
| No hay puerto COM | Compruebe el cable de datos y el modo USB. El Administrador de dispositivos de Windows debería mostrar un dispositivo serie USB con `303A:1001`. Use `esptool chip_id` para consultar el chip en modo de solo lectura. |
| El puerto existe, pero no llegan datos | Confirme que ningún otro software use el puerto y que esté grabado el firmware de este proyecto. Para ESP32-S3, use USB CDC On Boot o la UART correcta. |
| La frecuencia de tramas no es de 100 Hz | Confirme que ESP32-S3 usa el entorno `esp32s3_supermini` y la definición de placa incluida con el proyecto. |
| Algunos canales siguen en cero o todos parecen anómalos | Apague y compruebe los 3.3 V, GND, SDA/SCL, los conectores y las conexiones de los sensores. |
| Hay ruido o la línea base presenta una deriva lenta | Deje que se caliente durante varios minutos, mantenga el conjunto sin carga e inmóvil y vuelva a calibrar. Mantenga las manos, los objetos ferromagnéticos y las herramientas magnéticas potentes alejados durante el uso. |
| La dirección normal o espacial parece incorrecta | Compruebe el orden y los signos en `scripts/eflesh_runtime_config.json`. Confirme que no han cambiado la orientación de la placa, la polaridad de los imanes ni el orden del cableado. |
| La salida normal es ligeramente negativa sin carga | El modelo tiene un desplazamiento sin carga. Vuelva a calibrar sin carga y en condiciones estables. La salida no es un valor de fuerza calibrado. |
| La salida espacial cambia bruscamente | La entrada está fuera del rango adecuado del modelo espacial. Reduzca la fuerza de presión. La salida espacial es solo para observación con fines de investigación. |
| La notificación de deslizamiento aparece en reposo o durante presiones fuertes | En reposo, compruebe primero las conexiones y la línea base. Durante presiones fuertes, la alerta es una notificación de perturbación y no demuestra un deslizamiento real. |

## 17. Índice de comandos

```powershell
cd eFlesh
mkdir data -Force
python scripts\check_eflesh_stream.py --port COMx --seconds 5
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\capture.csv --label test
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25
python scripts\run_slip.py --port COMx --seconds 0
python visualizer\viz_eflesh.py --port COMx
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

Este repositorio es la versión de ingeniería local de eFlesh. El artículo, el código, la licencia y los nombres de archivo de los modelos originales de eFlesh siguen acreditados a sus fuentes.

## Comprobaciones finales

- [ ] Los problemas serie se comprueban primero en el Administrador de dispositivos y se descartan los puertos ocupados
- [ ] Los problemas de datos se comprueban primero revisando los 3.3 V, el cableado y la inicialización de los sensores
- [ ] Cada COMx de los comandos copiados se sustituyó por el puerto local real

## Siguiente paso

- Ha llegado al final de la serie ordenada; vuelva al [índice de tutoriales](README.md) o consulte [Solución de problemas y comandos](14_troubleshooting_reference.md).
- Tutorial anterior: [Paso 13: Usar las herramientas de estructura de Blender y los recursos oficiales de microestructura](13_structure_and_microstructure.md)
