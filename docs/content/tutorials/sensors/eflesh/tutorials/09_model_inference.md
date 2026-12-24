---
title: "Step 09: Run Normal-Force and Spatial-Position Inference"
description: "Load MLP128 checkpoints on the PC and understand the meaning, status, and limits of both output types."
---

# Step 09: Run Normal-Force and Spatial-Position Inference

> **Goal**: Load MLP128 checkpoints on the PC and understand the meaning, status, and limits of both output types.
>
> **Before starting**: Complete Step 07. The runtime configuration and model checkpoints are available, and the real local port is filled in.
>
> **Completion state**: Inference runs and can save CSV; normal output is used as a relative response, and spatial output is for research observation only.

[Back to the tutorial index](README.md)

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

## Completion checks

- [ ] normal or both mode runs
- [ ] The CSV contains time, 15 mapped deltas, and model outputs
- [ ] Normal output is not interpreted as N/g, and spatial output is not treated as calibrated coordinates

## Next step

- Next tutorial: [Step 10: Use Slip Notification and Understand Alert Scope](10_slip_detection.md)
- Previous tutorial: [Step 08: Compare Zero-Field Baselines Across 5X Boards](08_compare_boards.md)
