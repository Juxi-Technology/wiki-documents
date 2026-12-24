---
title: "eFlesh Step-by-Step Tutorials"
description: "This series presents the operating instructions as 14 ordered tutorials. Each lesson states its goal, prerequisites, procedure, and completion checks."
---

# eFlesh Step-by-Step Tutorials

This series presents the operating instructions as 14 ordered tutorials. Each lesson states its goal, prerequisites, procedure, and completion checks. The complete manual is [eFlesh User Guide](../eFlesh_User_Guide.md).

Run all commands from the `eFlesh` project root. `COMx` is a serial-port placeholder and must be replaced with the actual local port before running. The supplied configuration uses `port: null` and does not preselect a port.

Choose the controller route in Step 03. After selecting ESP32-S3 Super Mini or official QT Py/SAMD21, build and flash the matching environment in Step 04.

| Order | Tutorial | Learning goal | When to use |
|---|---|---|---|
| 01 | [System and Usage Scope](01_project_overview.md) | Understand the signal chain, entry points, and usage scope | Required |
| 02 | [Environment and Safety](02_environment_and_safety.md) | Install PC dependencies and review safety and output limits | Required |
| 03 | [Hardware Connections](03_hardware_connections.md) | Wire ESP32-S3 or official QT Py/SAMD21 | Required; choose one route |
| 04 | [Build and Flash](04_build_and_flash.md) | Build and flash the selected environment | Required |
| 05 | [Data Reading and Visualization](05_stream_and_visualize.md) | View live data and confirm the PC connection works | Required |
| 06 | [CSV Capture](06_capture_csv.md) | Save data and review noise statistics | Recommended |
| 07 | [Empty-Load Calibration and Current Mapping](07_calibration_and_mapping.md) | Update the zero-load baseline and keep the current mapping | Required after assembly changes or drift |
| 08 | [Zero-Field Comparison When Replacing a Board](08_compare_boards.md) | Compare unloaded data from different 5X boards | When replacing a board |
| 09 | [Normal and Spatial Responses](09_model_inference.md) | Run models and interpret outputs correctly | When using inference |
| 10 | [Slip Notification](10_slip_detection.md) | Run the notification function and understand its alert scope | When needed |
| 11 | [Model Training](11_characterization_training.md) | Retrain models with custom data | Developer use |
| 12 | [Research and Structure Development Resources](12_upstream_research.md) | Review requirements for robot demos and VisuoSkin | Developer reference |
| 13 | [Structure and Microstructure Tools](13_structure_and_microstructure.md) | Use Blender scripts and microstructure resources | Developer use |
| 14 | [Common Issues and Command Reference](14_troubleshooting_reference.md) | Resolve common issues and look up commands | Reference |

## Suggested Order

- **Basic use**: 01 → 02 → 03 → 04 → 05.
- **Capture data and use models**: 01 → 02 → 03 → 04 → 05 → 06 → 07 → 09.
- **Replace a 5X PCB**: complete 07, run 08, then recalibrate and confirm press directions.
- **Slip notification**: complete 07, then go to 10.
- **Development and training**: finish 01–05, then use 11–13 as needed.
- **Troubleshooting**: see 14.

