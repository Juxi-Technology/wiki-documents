---
title: "Step 08: Compare Zero-Field Baselines Across 5X Boards"
description: "When replacing a 5X PCB, compare board offsets, temperature, noise, and correlation using separate snapshots."
---

# Step 08: Compare Zero-Field Baselines Across 5X Boards

> **Goal**: When replacing a 5X PCB, compare board offsets, temperature, noise, and correlation using separate snapshots.
>
> **Before starting**: Complete Step 07 and prepare zero-load snapshots for two boards. Perform this step when replacing a board, not on every startup.
>
> **Completion state**: A zero-field comparison result is produced for both boards, and correlation is understood not to replace press-direction confirmation.

[Back to the tutorial index](README.md)

## 8. Calibration and Hardware Replacement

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

## Completion checks

- [ ] Each board has its own snapshot
- [ ] The report includes offsets, temperature, noise RMS, and correlation
- [ ] No old snapshot is used for normal inference on a replacement board

## Next step

- Next tutorial: [Step 09: Run Normal-Force and Spatial-Position Inference](09_model_inference.md)
- Previous tutorial: [Step 07: Record the Empty-Load Baseline and Verify the Current Mapping](07_calibration_and_mapping.md)
