---
title: "Step 03: Connect the Hardware (ESP32-S3 and Official QT Py/SAMD21 Routes)"
description: "Connect the 5X PCB, power, and PC for the selected controller board."
---

# Step 03: Connect the Hardware (ESP32-S3 and Official QT Py/SAMD21 Routes)

> **Goal**: Connect the 5X PCB, power, and PC for the selected controller board.
>
> **Before starting**: Complete Step 02 and prepare the 5X PCB, controller board, cable, and USB data cable.
>
> **Completion state**: A controller route is selected, wiring has been checked, and the PC detects the corresponding serial port.

[Back to the tutorial index](README.md)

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

## Completion checks

- [ ] ESP32-S3 Super Mini or official QT Py/SAMD21 route is selected
- [ ] I²C pins, common ground, and 3.3 V power were checked
- [ ] The real local serial port is identified, and COMx is confirmed to be only a placeholder

## Next step

- Next tutorial: [Step 04: Build and Flash Firmware for Both Routes](04_build_and_flash.md)
- Previous tutorial: [Step 02: Prepare the Runtime Environment and Safety Boundaries](02_environment_and_safety.md)
