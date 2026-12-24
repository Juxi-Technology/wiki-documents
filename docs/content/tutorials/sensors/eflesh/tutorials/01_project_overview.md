---
title: "Step 01: Understand the eFlesh System and Usage Scope"
description: "Understand the system signal chain, feature entry points, and usage scope."
---

# Step 01: Understand the eFlesh System and Usage Scope

> **Goal**: Understand the system signal chain, feature entry points, and usage scope.
>
> **Before starting**: None. Read this step first; no hardware connection is required.
>
> **Completion state**: Explain how signals travel from the magnetic sensors to the PC and understand the purpose and limits of each function.

[Back to the tutorial index](README.md)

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

## Completion checks

- [ ] Both controller routes are identified: ESP32-S3 and official QT Py/SAMD21
- [ ] The path of the 15 magnetic axes from the 5X PCB to the host program is understood
- [ ] The purpose and output limits of each function are understood

## Next step

- Next tutorial: [Step 02: Prepare the Runtime Environment and Safety Boundaries](02_environment_and_safety.md)
