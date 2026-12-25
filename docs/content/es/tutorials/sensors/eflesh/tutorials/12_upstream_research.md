---
title: "Paso 12: Comprender el entrenamiento de deslizamiento y el código de investigación VisuoSkin del proyecto original"
description: "Identificar qué código pertenece a proyectos de investigación originales y qué infraestructura externa de robot y entrenamiento requieren."
---

# Paso 12: Comprender el entrenamiento de deslizamiento y el código de investigación VisuoSkin del proyecto original

> **Objetivo**: Identificar qué código pertenece a proyectos de investigación originales y qué infraestructura externa de robot y entrenamiento requieren.
>
> **Antes de empezar**: Completar el Paso 01. Esta es una ruta de investigación opcional y no requiere un entorno de robot ya existente.
>
> **Al finalizar**: Queda claro que la demostración de deslizamiento del proyecto original y VisuoSkin no son funciones de un solo clic para la configuración actual de ESP32-S3 con un solo flujo de datos.

[Volver al índice de tutoriales](README.md)

## 12. Recursos de investigación del proyecto original y desarrollo de estructuras

La demostración de robot de `slip_detection/` requiere un robot Stretch, cámaras, servicios AnySkin/reskin, `openteach` y otra infraestructura externa. `visuoskin/` es un módulo independiente de investigación de políticas visuotáctiles. Su configuración predeterminada requiere cuatro vistas de cámara, dos sensores táctiles de 15 dimensiones, demostraciones con xArm y una GPU, y no incluye pesos de política listos para usar. Estos recursos son para desarrolladores y no forman parte de la operación diaria.

## Comprobaciones finales

- [ ] Se comprenden los servicios externos y las dependencias que requiere la demostración de Stretch
- [ ] Se comprenden los requisitos predeterminados de VisuoSkin: varias cámaras, dos sensores táctiles y datos de robot
- [ ] El código sin puntos de control de políticas no se considera una función lista para desplegar

## Siguiente paso

- Tutorial siguiente: [Paso 13: Usar las herramientas de estructura de Blender y los recursos oficiales de microestructura](13_structure_and_microstructure.md)
- Tutorial anterior: [Paso 11: Entrenar los modelos oficiales de caracterización](11_characterization_training.md)
