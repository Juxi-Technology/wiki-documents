---
title: "Guía del usuario de eFlesh"
description: "Este proyecto es una implementación local del enfoque de detección táctil magnética eFlesh de código abierto. Esta guía está dirigida a clientes y usuarios habituales y explica el cableado, la grabación del firmware, la captura de datos, la calibración, las salidas de los modelos y las notificaciones de deslizamiento."
---

# Guía del usuario de eFlesh

Ruta oficial QT Py/SAMD21 y ruta local ESP32-S3 Super Mini

> Tutoriales paso a paso: [Índice ordenado de tutoriales](tutorials/README.md)

Este proyecto es una implementación local del enfoque de detección táctil magnética **eFlesh** de código abierto. Esta guía está destinada a clientes y usuarios habituales y explica el cableado, la grabación del firmware, la captura de datos, la calibración, las salidas de los modelos y las notificaciones de deslizamiento. Se conservan los autores originales, el artículo, la licencia y los nombres de archivo de eFlesh.

## 1. Funciones y alcance

| Función | Punto de entrada | Uso |
|---|---|---|
| Ruta del controlador ESP32-S3 | `esp32s3_supermini` | Ruta local suministrada con el producto; registra a una frecuencia fija de 100 Hz |
| Ruta oficial QT Py | `qt_py_samd21` | Para Adafruit QT Py SAMD21 o Trinket M0 con soporte oficial; usa la ruta y la temporización serie USB oficiales |
| Lectura de señal magnética | `check_eflesh_stream.py` | Lee cinco dispositivos MLX90393 y genera 15 ejes magnéticos más cinco campos de temperatura |
| Captura de CSV | `capture_tactile.py` | Guarda el instante de recepción, la etiqueta, los datos de los ejes y las estadísticas de ruido |
| Visualización en tiempo real | `visualizer/viz_eflesh.py` | Muestra los cambios magnéticos en cinco posiciones de sensor y permite restablecer la línea base |
| Calibración sin carga | `calibrate_eflesh.py` | Actualiza la línea base sin carga y conserva la asignación de canales actual |
| Respuesta normal | `run_characterization.py --model normal` | Muestra la respuesta normal relativa a la presión; no es un valor en newtons ni gramos |
| Respuesta espacial | `run_characterization.py --model spatial` | Solo para observación con fines de investigación; no se debe usar para posicionamiento, medición de distancias ni coordenadas calibradas |
| Notificación de deslizamiento | `run_slip.py` | Proporciona una alerta en el PC ante perturbaciones mecánicas. Las presiones fuertes también pueden activarla. No confirma un deslizamiento real y no debe controlar una pinza directamente |
| Función de fuerza cortante | Flujo de trabajo de entrenamiento oficial | El modelo oficial requiere 30 entradas y no se puede ejecutar directamente con una sola placa 5X |
| Entrenamiento de modelos | `characterization/train.py` | Uso para desarrolladores; vuelve a entrenar modelos normal, espacial o de fuerza cortante |
| Herramientas de estructura | `scripts/make_*.py` | Uso para desarrolladores; requieren Blender y generan alojamientos para imanes, bases, piezas divididas y componentes SO-101 |
| Recursos de microestructura | `microstructure/` | Recursos de desarrollo del proyecto original para la generación e impresión de microestructuras |

Las salidas normal y espacial son valores del modelo sin conversión a unidades de medida físicas. Para el uso del producto, guíese por los cambios relativos y las indicaciones de uso de este manual.

## 2. Componentes del sistema

```text
contact or deformation
→ TPU 95A structure and four encapsulated N52 magnets
→ 5X magnetic sensor PCB with five MLX90393 devices
→ ESP32-S3 or official QT Py SAMD21
→ serial data at 115200 baud
→ PC application
```

Cada trama contiene cinco grupos `float32`: `t, x, y, z`. `t` es la temperatura del chip y `x/y/z` son los ejes magnéticos. Los modelos del PC usan los 15 ejes magnéticos y no usan la temperatura.

## 3. Entorno del PC

Se admite Windows. Se recomienda Python 3.10. Instale:

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

La compilación del firmware requiere PlatformIO 6. PlatformIO descarga la plataforma, el framework y el compilador necesarios en la primera compilación. Los scripts de Blender requieren una instalación independiente de Blender y se ejecutan en el entorno Python de Blender.

## 4. Conexiones de hardware

En los comandos siguientes, `COMx` es un marcador de posición para el puerto serie real que aparece en el Administrador de dispositivos, por ejemplo `COM3`. La configuración suministrada usa `port: null` y no preselecciona un puerto para un equipo concreto.

### 4.1 ESP32-S3 Super Mini

Use los pines I²C predeterminados de la variante `esp32s3` de Arduino:

| J1 de la placa 5X | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **Solo 3.3 V; nunca 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

Verifique los nombres de las señales y el orden de los pines en lugar de basarse en el color de los cables. El firmware suministrado se comunica mediante USB nativo con el ID de dispositivo `VID:PID=303A:1001`. Apague el sistema antes de sustituir la placa 5X.

### 4.2 QT Py SAMD21 oficial

Use una Adafruit QT Py SAMD21 (producto 4600) o una Trinket M0. Conecte la placa 5X a la placa controladora con un cable Qwiic/STEMMA y conecte la placa al PC con USB-C. En esta ruta, el firmware usa automáticamente la ruta oficial `SERIAL_PORT_USBVIRTUAL`.

## 5. Compilación y grabación

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

Ambas placas usan el mismo código fuente de firmware; el entorno de compilación selecciona la implementación correspondiente.

ESP32-S3 usa `boards/esp32s3_supermini.json` con 4 MB de memoria Flash y particiones `default.csv`. Use el entorno `esp32s3_supermini` suministrado con el proyecto. No lo sustituya por una configuración genérica de 8 MB o sin PSRAM.

Tras la grabación, ambas rutas usan 115200 baudios. ESP32-S3 emite a unos 100 Hz. La ruta oficial QT Py conserva su temporización original.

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

## 7. Captura de datos en CSV

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

Las columnas son `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`. `time` registra el instante en que el PC recibió la trama.

Al finalizar, el programa indica el número de tramas, la frecuencia y la duración, y muestra la media inicial, la media final y la desviación estándar de cada eje. Use estos valores para comprobar el ruido en reposo y la deriva de la línea base.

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

## 9. Respuestas normal y espacial

```powershell
# Run normal and spatial models until Ctrl+C
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25 --csv data\live_characterization.csv

# Run for 10 seconds
python scripts\run_characterization.py --port COMx --model both --seconds 10
```

Para usar solo el modelo normal, cambie `--model both` por `--model normal`. Para usar solo el modelo espacial, use `--model spatial`.

El programa lee 15 ejes magnéticos, aplica el orden y los signos configurados, resta la línea base sin carga y genera una respuesta normal unidimensional o una respuesta espacial tridimensional. Los modelos se ejecutan en el PC; la placa de desarrollo solo adquiere las señales magnéticas.

- **Respuesta normal**: el valor aumenta durante la presión y disminuye tras soltarla. No se convierte a newtons ni gramos. Úsela para la dirección de la presión y el cambio relativo, no como un valor de fuerza calibrado.
- **Respuesta espacial**: la salida es un cambio `x/y/z` en tres ejes para observación con fines de investigación. No se ha establecido una correspondencia fiable entre la posición y el valor numérico. No la use para medición dimensional, posicionamiento preciso ni control en lazo cerrado.

Cuando se especifica `--csv`, el archivo de predicciones contiene el tiempo, 15 deltas mapeados, la salida normal y la salida espacial `x/y/z`.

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

## 12. Recursos de investigación del proyecto original y desarrollo de estructuras

La demostración de robot de `slip_detection/` requiere un robot Stretch, cámaras, servicios AnySkin/reskin, `openteach` y otra infraestructura externa. `visuoskin/` es un módulo independiente de investigación de políticas visuotáctiles. Su configuración predeterminada requiere cuatro vistas de cámara, dos sensores táctiles de 15 dimensiones, demostraciones con xArm y una GPU, y no incluye pesos de política listos para usar. Estos recursos son para desarrolladores y no forman parte de la operación diaria.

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

## 16. Seguridad y limitaciones

- Conecte VDD solo a **3.3 V**, nunca a 5 V.
- Los imanes N52 están encapsulados y no necesitan alimentación. No los desmonte, no los caliente ni los perfore. Manténgalos lejos de los niños, las tarjetas magnéticas, los implantes médicos y los dispositivos sensibles al campo magnético.
- Los motores, los codificadores magnéticos, los altavoces, las herramientas magnéticas potentes y los materiales ferromagnéticos pueden alterar las lecturas.
- La respuesta normal no es un valor calibrado en newtons ni gramos. La respuesta espacial no sirve de base para el posicionamiento ni la medición dimensional. Una alerta de deslizamiento por sí sola no demuestra un deslizamiento real y no debe usarse como señal de control de un actuador.
- No se incluyen la inferencia de modelos en la placa, las alarmas de deslizamiento en la placa, la transferencia de datos por Wi-Fi/BLE ni el control de pinza.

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

