---
title: "Step 02: Prepare the Runtime Environment and Safety Boundaries"
description: "Install host dependencies and review power, magnet, and model-output safety boundaries."
---

# Step 02: Prepare the Runtime Environment and Safety Boundaries

> **Goal**: Install host dependencies and review power, magnet, and model-output safety boundaries.
>
> **Before starting**: Complete Step 01 and understand the system components.
>
> **Completion state**: Host dependencies are installed, VDD is understood to be 3.3 V only, and model outputs can be interpreted correctly.

[Back to the tutorial index](README.md)

## 3. PC Environment

Windows is supported. Python 3.10 is recommended. Install:

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

Firmware builds require PlatformIO 6. PlatformIO downloads the required platform, framework, and compiler on the first build. Blender scripts require a separate Blender installation and run in Blender's Python environment.

## 16. Safety and Limitations

- Connect VDD to **3.3 V only**, never 5 V.
- N52 magnets are encapsulated and require no power. Do not disassemble, heat, or puncture them. Keep them away from children, magnetic cards, medical implants, and field-sensitive devices.
- Motors, magnetic encoders, speakers, strong magnetic tools, and ferromagnetic materials can disturb readings.
- Normal response is not a calibrated value in newtons or grams. Spatial response is not a basis for positioning or dimensional measurement. A slip alert alone is not proof of true slip and must not be used as an actuator control signal.
- On-board model inference, on-board slip alarms, Wi-Fi/BLE data transfer, and gripper control are not provided.

## Completion checks

- [ ] Python and host dependencies are installed
- [ ] VDD is confirmed as 3.3 V only, never 5 V
- [ ] Normal-model output is confirmed not to be a calibrated value in N or g

## Next step

- Next tutorial: [Step 03: Connect the Hardware (ESP32-S3 and Official QT Py/SAMD21 Routes)](03_hardware_connections.md)
- Previous tutorial: [Step 01: Understand the eFlesh System and Usage Scope](01_project_overview.md)
