---
title: "Step 04: Build and Flash Firmware for Both Routes"
description: "Build the same firmware for both ESP32-S3 and official QT Py/SAMD21 routes, then flash the selected board."
---

# Step 04: Build and Flash Firmware for Both Routes

> **Goal**: Build the same firmware for both ESP32-S3 and official QT Py/SAMD21 routes, then flash the selected board.
>
> **Before starting**: Complete Step 03. PlatformIO and the required board support are available, and the real local port has been identified.
>
> **Completion state**: The target environment completes its build, the selected board is flashed, and the serial protocol is 115200 baud.

[Back to the tutorial index](README.md)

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

## Completion checks

- [ ] The ESP32-S3 environment builds
- [ ] The official QT Py/SAMD21 environment builds
- [ ] The intended route is flashed

## Next step

- Next tutorial: [Step 05: Verify the First Stream and Live Visualization](05_stream_and_visualize.md)
- Previous tutorial: [Step 03: Connect the Hardware (ESP32-S3 and Official QT Py/SAMD21 Routes)](03_hardware_connections.md)
