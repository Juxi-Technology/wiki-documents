---
title: "Step 07: Record the Empty-Load Baseline and Verify the Current Mapping"
description: "Update the zero-load baseline without contact while preserving the current channel mapping."
---

# Step 07: Record the Empty-Load Baseline and Verify the Current Mapping

> **Goal**: Update the zero-load baseline without contact while preserving the current channel mapping.
>
> **Before starting**: Complete Step 05. Remove all contact, let the assembly warm up, and keep it still.
>
> **Completion state**: The zero-load baseline is updated in the configuration, while mapping order and signs are not overwritten by a guess.

[Back to the tutorial index](README.md)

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

## Completion checks

- [ ] The assembly was unloaded and still during capture
- [ ] Calibration still reports mapping [2,3,4,0,1] and signs [+1,-1,-1]
- [ ] The configuration saved the new baseline, noise, and temperature statistics

## Next step

- Next tutorial: [Step 08: Compare Zero-Field Baselines Across 5X Boards](08_compare_boards.md)
- Previous tutorial: [Step 06: Capture and Inspect CSV Data](06_capture_csv.md)
