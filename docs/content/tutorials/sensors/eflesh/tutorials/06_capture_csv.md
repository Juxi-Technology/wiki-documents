---
title: "Step 06: Capture and Inspect CSV Data"
description: "Save frame-by-frame timestamps, labels, and all sensor fields, then use noise statistics to assess signal quality."
---

# Step 06: Capture and Inspect CSV Data

> **Goal**: Save frame-by-frame timestamps, labels, and all sensor fields, then use noise statistics to assess signal quality.
>
> **Before starting**: Complete Step 05, with a stable stream and the real local serial port known.
>
> **Completion state**: A CSV file is generated with the expected columns, and frame count, rate, and per-sensor noise statistics can be interpreted.

[Back to the tutorial index](README.md)

## 7. Capture CSV Data

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

Columns are `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`. `time` records when the PC received the frame.

At the end, the program reports frame count, rate, and duration, and lists the starting mean, ending mean, and standard deviation for each axis. Use these values to check resting noise and baseline drift.

## Completion checks

- [ ] The CSV contains time, label, and t/x/y/z for S0–S4
- [ ] The reported rate is about 100 Hz
- [ ] Rest noise and drift can be assessed from the statistics

## Next step

- Next tutorial: [Step 07: Record the Empty-Load Baseline and Verify the Current Mapping](07_calibration_and_mapping.md)
- Previous tutorial: [Step 05: Verify the First Stream and Live Visualization](05_stream_and_visualize.md)
