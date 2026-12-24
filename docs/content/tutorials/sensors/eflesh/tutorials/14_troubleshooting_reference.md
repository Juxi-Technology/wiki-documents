---
title: "Step 14: Troubleshooting and Command Reference"
description: "Diagnose common symptoms and look up commands from each stage in one place."
---

# Step 14: Troubleshooting and Command Reference

> **Goal**: Diagnose common symptoms and look up commands from each stage in one place.
>
> **Before starting**: Complete up to the current stage in order, then use the relevant entry when a problem occurs.
>
> **Completion state**: Check power, wiring, port, and baud rate first before diagnosing firmware, baseline, or model issues.

[Back to the tutorial index](README.md)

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

## Completion checks

- [ ] Serial issues are checked with Device Manager and for occupied ports first
- [ ] Data issues are checked through 3.3 V, wiring, and sensor initialization first
- [ ] Every COMx in copied commands has been replaced with the actual local port

## Next step

- You reached the end of the ordered series; return to the [tutorial index](README.md) or use [Troubleshooting and Commands](14_troubleshooting_reference.md).
- Previous tutorial: [Step 13: Use Blender Structure Tools and Official Microstructure Resources](13_structure_and_microstructure.md)
