---
title: "Tutoriales paso a paso de eFlesh"
description: "Esta serie presenta las instrucciones de uso en 14 tutoriales ordenados. Cada lección indica su objetivo, sus requisitos previos, el procedimiento y las comprobaciones finales."
---

# Tutoriales paso a paso de eFlesh

Esta serie presenta las instrucciones de uso en 14 tutoriales ordenados. Cada lección indica su objetivo, sus requisitos previos, el procedimiento y las comprobaciones finales. El manual completo es la [Guía del usuario de eFlesh](../eFlesh_User_Guide.md).

Ejecute todos los comandos desde la raíz del proyecto `eFlesh`. `COMx` es un marcador de posición para el puerto serie y debe sustituirse por el puerto local real antes de ejecutar. La configuración suministrada usa `port: null` y no preselecciona ningún puerto.

Elija la ruta de controlador en el Paso 03. Tras seleccionar ESP32-S3 Super Mini o QT Py/SAMD21 oficial, compile y grabe el entorno correspondiente en el Paso 04.

| Orden | Tutorial | Objetivo de aprendizaje | Cuándo usarlo |
|---|---|---|---|
| 01 | [Sistema y alcance de uso](01_project_overview.md) | Comprender la cadena de señal, los puntos de entrada y el alcance de uso | Obligatorio |
| 02 | [Entorno y seguridad](02_environment_and_safety.md) | Instalar las dependencias del PC y revisar la seguridad y los límites de las salidas | Obligatorio |
| 03 | [Conexiones de hardware](03_hardware_connections.md) | Cablear ESP32-S3 o QT Py/SAMD21 oficial | Obligatorio; elija una ruta |
| 04 | [Compilación y grabación](04_build_and_flash.md) | Compilar y grabar el entorno seleccionado | Obligatorio |
| 05 | [Lectura de datos y visualización](05_stream_and_visualize.md) | Ver datos en tiempo real y confirmar que la conexión con el PC funciona | Obligatorio |
| 06 | [Captura de CSV](06_capture_csv.md) | Guardar datos y revisar las estadísticas de ruido | Recomendado |
| 07 | [Calibración sin carga y asignación actual](07_calibration_and_mapping.md) | Actualizar la línea base sin carga y conservar la asignación actual | Obligatorio tras cambios en el conjunto o deriva |
| 08 | [Comparación de campo cero al sustituir una placa](08_compare_boards.md) | Comparar datos sin carga de distintas placas 5X | Al sustituir una placa |
| 09 | [Respuestas normal y espacial](09_model_inference.md) | Ejecutar modelos e interpretar correctamente las salidas | Al usar la inferencia |
| 10 | [Notificación de deslizamiento](10_slip_detection.md) | Ejecutar la función de notificación y entender el alcance de sus alertas | Cuando sea necesario |
| 11 | [Entrenamiento de modelos](11_characterization_training.md) | Volver a entrenar modelos con datos personalizados | Uso para desarrolladores |
| 12 | [Recursos de investigación y desarrollo de estructuras](12_upstream_research.md) | Revisar los requisitos de las demostraciones de robot y VisuoSkin | Referencia para desarrolladores |
| 13 | [Herramientas de estructura y microestructura](13_structure_and_microstructure.md) | Usar scripts de Blender y recursos de microestructura | Uso para desarrolladores |
| 14 | [Problemas frecuentes y referencia de comandos](14_troubleshooting_reference.md) | Resolver problemas frecuentes y consultar comandos | Referencia |

## Orden sugerido

- **Uso básico**: 01 → 02 → 03 → 04 → 05.
- **Captura de datos y uso de modelos**: 01 → 02 → 03 → 04 → 05 → 06 → 07 → 09.
- **Sustituir una placa 5X**: complete el 07, ejecute el 08 y, después, vuelva a calibrar y confirme las direcciones de presión.
- **Notificación de deslizamiento**: complete el 07 y pase al 10.
- **Desarrollo y entrenamiento**: termine 01–05 y use 11–13 según sea necesario.
- **Solución de problemas**: consulte el 14.

