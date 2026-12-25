---
title: "Paso 13: Usar las herramientas de estructura de Blender y los recursos oficiales de microestructura"
description: "Comprender los scripts para piezas estándar, piezas divididas, componentes SO-101, vistas previas y comprobaciones de geometría, además de los recursos de microestructura del proyecto original."
---

# Paso 13: Usar las herramientas de estructura de Blender y los recursos oficiales de microestructura

> **Objetivo**: Comprender los scripts para piezas estándar, piezas divididas, componentes SO-101, vistas previas y comprobaciones de geometría, además de los recursos de microestructura del proyecto original.
>
> **Antes de empezar**: Completar el Paso 01. La investigación estructural requiere Blender y los modelos de entrada correspondientes.
>
> **Al finalizar**: Seleccionar el script de estructura y el verificador correctos, y reconocer que se requieren comprobaciones en el software de laminado antes de fabricar.

[Volver al índice de tutoriales](README.md)

## 13. Herramientas de estructura en Blender (uso para desarrolladores)

La recolección de datos, la inferencia y la notificación de deslizamiento del día a día no requieren Blender. Los scripts siguientes modifican estructuras, comprueban la geometría del conjunto y requieren Blender. `lattice.obj` es un marcador de posición para el archivo OBJ de celosía real; `out\...` es un directorio de salida de ejemplo.

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py`: crea cuatro alojamientos para imanes, la base y la ranura para la placa, y exporta STL, Blend y vistas previas. `--pouch-z`, `--slot-width` y `--slot-depth` ajustan la estructura.
- `make_split_parts.py`: crea la celosía superior, la bandeja inferior, la muesca para el cable y la vista previa de la sección.
- `make_so101_pad.py`, `make_so101_jaw.py` y `make_so101_adapter.py`: crean almohadillas, mordazas y placas adaptadoras SO-101.
- `render_preview.py`: genera vistas previas a partir de un modelo estructural existente.
- `check_axes.py`, `check_slot.py` y `check_split.py`: comprueban la orientación de importación, la ranura para la placa, la bandeja inferior, la muesca para el cable y el ajuste de las piezas divididas.

Los scripts generan prototipos estructurales. Antes de imprimir, compruebe en el software de laminado las paredes finas, los voladizos, los soportes, la polaridad de los imanes y las tolerancias de montaje de la placa.

## 14. Recursos de microestructura

`microstructure/` contiene el flujo de trabajo de eFlesh para generar e imprimir microestructuras. `cut-cell.ipynb` y `regular.ipynb` dependen de herramientas de C++/CGAL/Eigen compiladas en Linux. Se usa Blender o TinkerCAD para añadir alojamientos para imanes, y OrcaSlicer con TPU 95A para imprimir. Las descargas oficiales de STL que el proyecto original ofrece por separado no forman parte de este árbol de código fuente y no se garantiza que coincidan con la estructura del producto eFlesh actual.

## Comprobaciones finales

- [ ] Se confirma que el flujo de datos y la inferencia diarios no requieren Blender
- [ ] Se pueden seleccionar los scripts de estructura según sus entradas y salidas
- [ ] Se entiende que estas geometrías son prototipos estructurales que aún requieren revisión antes de imprimir

## Siguiente paso

- Tutorial siguiente: [Paso 14: Solución de problemas y referencia de comandos](14_troubleshooting_reference.md)
- Tutorial anterior: [Paso 12: Comprender el entrenamiento de deslizamiento y el código de investigación VisuoSkin del proyecto original](12_upstream_research.md)
