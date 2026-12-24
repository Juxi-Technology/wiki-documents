---
title: "eFlesh User Guide"
description: "This project is a local implementation of the open-source eFlesh magnetic tactile sensing approach. This guide is for customers and everyday users and explains wiring, firmware flashing, data capture, calibration, model outputs, and slip notifications."
---

# eFlesh User Guide

Official QT Py/SAMD21 route and local ESP32-S3 Super Mini route

> Step-by-step tutorials: [Ordered tutorial index](tutorials/README.md)

This project is a local implementation of the open-source **eFlesh** magnetic tactile sensing approach. This guide is for customers and everyday users and explains wiring, firmware flashing, data capture, calibration, model outputs, and slip notifications. The original eFlesh authors, paper, license, and file names are retained.

## 1. Functions and Scope

| Function | Entry point | Usage |
|---|---|---|
| ESP32-S3 controller route | `esp32s3_supermini` | Local route supplied with the product; records at a fixed 100 Hz |
| Official QT Py route | `qt_py_samd21` | For Adafruit QT Py SAMD21 or officially supported Trinket M0; uses the official USB serial path and timing |
| Magnetic signal reading | `check_eflesh_stream.py` | Reads five MLX90393 devices and outputs 15 magnetic axes plus five temperature fields |
| CSV capture | `capture_tactile.py` | Saves receive time, label, axis data, and noise statistics |
| Live visualization | `visualizer/viz_eflesh.py` | Shows magnetic changes at five sensor positions and supports rebaselining |
| Empty-load calibration | `calibrate_eflesh.py` | Updates the zero-load baseline while preserving the current channel mapping |
| Normal response | `run_characterization.py --model normal` | Shows relative normal response to pressing; not a value in newtons or grams |
| Spatial response | `run_characterization.py --model spatial` | For research observation only; not for positioning, distance measurement, or calibrated coordinates |
| Slip notification | `run_slip.py` | Gives a PC-side alert for mechanical disturbance. Strong presses can also trigger it. It is not proof of true slip and must not control a gripper directly |
| Shear-force function | Official training workflow | The official model requires 30 inputs and cannot run directly from one 5X board |
| Model training | `characterization/train.py` | Developer use; retrains normal, spatial, or shear models |
| Structure tools | `scripts/make_*.py` | Developer use; require Blender and generate magnet pouches, bases, split parts, and SO-101 components |
| Microstructure resources | `microstructure/` | Upstream development resources for microstructure generation and printing |

Normal and spatial outputs are model values without conversion to physical measurement units. For product use, rely on relative changes and the operating guidance in this manual.

## 2. System Components

```text
contact or deformation
→ TPU 95A structure and four encapsulated N52 magnets
→ 5X magnetic sensor PCB with five MLX90393 devices
→ ESP32-S3 or official QT Py SAMD21
→ serial data at 115200 baud
→ PC application
```

Each frame contains five `float32` groups: `t, x, y, z`. `t` is the chip temperature and `x/y/z` are magnetic axes. The host models use the 15 magnetic axes and do not use temperature.

## 3. PC Environment

Windows is supported. Python 3.10 is recommended. Install:

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

Firmware builds require PlatformIO 6. PlatformIO downloads the required platform, framework, and compiler on the first build. Blender scripts require a separate Blender installation and run in Blender's Python environment.

## 4. Hardware Connections

In the commands below, `COMx` is a placeholder for the actual serial port shown in Device Manager, for example `COM3`. The supplied configuration uses `port: null` and does not preselect a port for a particular computer.

### 4.1 ESP32-S3 Super Mini

Use the default I²C pins of the Arduino `esp32s3` variant:

| 5X PCB J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **3.3 V only; never 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

Verify signal names and pin order instead of relying on wire color. The supplied firmware communicates through native USB with device ID `VID:PID=303A:1001`. Power off before replacing the 5X PCB.

### 4.2 Official QT Py SAMD21

Use an Adafruit QT Py SAMD21 (product 4600) or Trinket M0. Connect the 5X PCB to the board with a Qwiic/STEMMA cable and connect the board to the PC with USB-C. On this route, the firmware automatically uses the official `SERIAL_PORT_USBVIRTUAL` path.

## 5. Build and Flash

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

Both boards use the same firmware source; the build environment selects the matching implementation.

ESP32-S3 uses `boards/esp32s3_supermini.json` with 4 MB Flash and `default.csv` partitions. Use the `esp32s3_supermini` environment supplied with the project. Do not replace it with a generic 8 MB or no-PSRAM configuration.

After flashing, both routes use 115200 baud. ESP32-S3 outputs at about 100 Hz. The official QT Py route keeps its original timing.

## 6. Data Reading and Live Visualization

Run from the project root:

```powershell
cd eFlesh

# Check data reading
python scripts\check_eflesh_stream.py --port COMx --seconds 5

# Open live visualization
python visualizer\viz_eflesh.py --port COMx
```

The reader displays the port, frame rate, value range, and temperature and X/Y/Z means for S0–S4. A normal ESP32-S3 stream is about 100 Hz, and all five sensors should report normal values without long zero periods or fixed abnormal numbers.

The visualization window shows magnetic changes at five sensor positions: green lines show XY changes, red circles show Z changes, and `No Contact` appears when total change is small. Click the window or press `B` to capture a new baseline. Close the window to stop the program. Close other software using the serial port before starting the visualizer.

## 7. Capture CSV Data

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

Columns are `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`. `time` records when the PC received the frame.

At the end, the program reports frame count, rate, and duration, and lists the starting mean, ending mean, and standard deviation for each axis. Use these values to check resting noise and baseline drift.

## 8. Calibration and Hardware Replacement

### 8.1 Empty-Load Calibration

Remove all contact, keep the assembly still, and allow a few minutes of warm-up before running:

```powershell
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
```

`--no-suggest` keeps the current channel order and signs and updates only the port, zero-load baseline, and calibration statistics. Run empty-load calibration again after changing the PC port, allowing the structure to reach a stable temperature, or correcting baseline drift.

### 8.2 Mapping and Board Replacement

The supplied `scripts/eflesh_runtime_config.json` already contains the channel order, XYZ signs, and zero-load baseline for the assembled unit. Normal and spatial inference use this configuration directly.

If the 5X PCB is replaced, or PCB orientation, magnet polarity, wiring order, or sensor address order changes, confirm the channel mapping and press directions again. Do not use an old board's configuration directly for inference on a new board.

### 8.3 Compare Zero-Field Data from Different 5X Boards

To compare two boards, save a separate snapshot for each board and leave the active runtime configuration untouched:

```powershell
# Save a snapshot after empty-load calibration
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# Power off, swap boards, power on, and warm up; save the new board to a separate snapshot
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# Compare zero-field data
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

The result lists zero-field offsets, noise, temperature, and correlation for each sensor. This tool compares unloaded data only and does not determine press directions. Before inference on a new board, recalibrate it and confirm the directional mapping.

## 9. Normal and Spatial Responses

```powershell
# Run normal and spatial models until Ctrl+C
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25 --csv data\live_characterization.csv

# Run for 10 seconds
python scripts\run_characterization.py --port COMx --model both --seconds 10
```

For the normal model only, change `--model both` to `--model normal`. For the spatial model only, use `--model spatial`.

The program reads 15 magnetic axes, applies the configured order and signs, subtracts the zero-load baseline, and outputs a one-dimensional normal response or a three-dimensional spatial response. The models run on the PC; the development board only acquires magnetic signals.

- **Normal response**: the value rises during a press and falls after release. It is not converted to newtons or grams. Use it for press direction and relative change, not as a calibrated force value.
- **Spatial response**: the output is a three-axis `x/y/z` change for research observation. A reliable mapping from position to numerical value has not been established. Do not use it for dimensional measurement, precise positioning, or closed-loop control.

When `--csv` is set, the prediction file contains time, 15 mapped deltas, normal output, and spatial `x/y/z`.

## 10. Slip Notification

```powershell
python scripts\run_slip.py --port COMx --seconds 10 --csv data\live_slip.csv
```

The program reads 15 magnetic axes, applies smoothing and a time window, and issues a PC-side slip notification. On an alert, the terminal prints `SLIP ALARM` and records the result in the specified CSV file.

Usage:

- This function indicates a rapid change in contact state. It should not keep alarming while the object is still or held normally.
- Strong presses, quick releases, or impacts can also trigger an alert. An alert means noticeable disturbance was detected; it does not prove by itself that an object is slipping.
- The program does not connect to or control a gripper. Do not use its alert directly to open a gripper, trigger an emergency stop, or drive another actuator.
- For a specific grasping task, observe the alert behavior under the actual speed, force, and contact material before deciding whether to use it.

## 11. Model Training (Developer Use)

Model training is not needed for everyday use. To retrain with custom data, use `characterization/train.py`. Back up the existing weights in the `artifacts` directory first.

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

The trainer reads `states.csv` and `sensor_post_baselines.csv` and saves `eflesh_<mode>_mlp128.pt`.

- `normal` uses 15 inputs and outputs a relative normal response.
- `spatial` uses 15 inputs and outputs a three-axis spatial response for research use.
- `shear` official data use 30 inputs. One 5X board cannot directly train or run the official shear model; two tactile inputs or a modified model structure are required.

## 12. Upstream Research and Structure Development Resources

The robot demo in `slip_detection/` requires a Stretch robot, cameras, AnySkin/reskin services, `openteach`, and other external infrastructure. `visuoskin/` is a separate visuotactile policy research module. Its default setup requires four camera views, two 15-D tactile sensors, xArm demonstrations, and a GPU, and it does not include ready-to-use policy weights. These resources are for developers and are not part of daily operation.

## 13. Blender Structure Tools (Developer Use)

Daily data collection, inference, and slip notification do not require Blender. The following scripts modify structures and check assembly geometry and require Blender. `lattice.obj` is a placeholder for the actual lattice OBJ; `out\...` is an example output directory.

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py`: creates four magnet pouches, the base, and the PCB slot, and exports STL, Blend, and previews. `--pouch-z`, `--slot-width`, and `--slot-depth` adjust the structure.
- `make_split_parts.py`: creates the upper lattice, bottom tray, cable notch, and section preview.
- `make_so101_pad.py`, `make_so101_jaw.py`, and `make_so101_adapter.py`: create SO-101 pads, jaws, and adapter plates.
- `render_preview.py`: renders previews from an existing structural model.
- `check_axes.py`, `check_slot.py`, and `check_split.py`: check import orientation, the PCB slot, bottom tray, cable notch, and split fit.

The scripts output structural prototypes. Before printing, check thin walls, overhangs, supports, magnet polarity, and PCB assembly tolerances in slicer software.

## 14. Microstructure Resources

`microstructure/` contains the eFlesh microstructure generation and printing workflow. `cut-cell.ipynb` and `regular.ipynb` depend on C++/CGAL/Eigen tools built on Linux. Blender or TinkerCAD is used to add magnet pouches, and OrcaSlicer with TPU 95A is used for printing. Official STL downloads offered separately by the upstream project are not part of this source tree and are not guaranteed to match the current eFlesh product structure.

## 15. Common Issues

| Symptom | Check and action |
|---|---|
| No COM port | Check the data cable and USB mode. Windows Device Manager should show a USB serial device with `303A:1001`. Use `esptool chip_id` for a read-only chip check. |
| Port exists but no data arrives | Confirm no other software is using the port and this project's firmware is flashed. For ESP32-S3, use USB CDC On Boot or the correct UART. |
| Frame rate is not 100 Hz | Confirm ESP32-S3 uses the `esp32s3_supermini` environment and the board definition included with the project. |
| Some channels stay zero or all look abnormal | Power off and check 3.3 V, GND, SDA/SCL, connectors, and sensor connections. |
| Noise or baseline drifts slowly | Warm up for several minutes, leave the assembly unloaded and still, then recalibrate. Keep hands, ferromagnetic objects, and strong magnetic tools away during use. |
| Normal or spatial direction looks wrong | Check the order and signs in `scripts/eflesh_runtime_config.json`. Confirm PCB orientation, magnet polarity, and wiring order have not changed. |
| Normal output is slightly negative when unloaded | The model has a zero-load offset. Recalibrate while unloaded and stable. The output is not a calibrated force value. |
| Spatial output changes sharply | Input is outside the suitable range of the spatial model. Reduce press force. Spatial output is for research observation only. |
| Slip notification appears at rest or during strong presses | At rest, check connections and baseline first. During strong presses, the alert is a disturbance notification and does not prove true slip. |

## 16. Safety and Limitations

- Connect VDD to **3.3 V only**, never 5 V.
- N52 magnets are encapsulated and require no power. Do not disassemble, heat, or puncture them. Keep them away from children, magnetic cards, medical implants, and field-sensitive devices.
- Motors, magnetic encoders, speakers, strong magnetic tools, and ferromagnetic materials can disturb readings.
- Normal response is not a calibrated value in newtons or grams. Spatial response is not a basis for positioning or dimensional measurement. A slip alert alone is not proof of true slip and must not be used as an actuator control signal.
- On-board model inference, on-board slip alarms, Wi-Fi/BLE data transfer, and gripper control are not provided.

## 17. Command Index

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

This repository is the local eFlesh engineering release. The upstream eFlesh paper, code, license, and original model file names remain credited to their sources.

