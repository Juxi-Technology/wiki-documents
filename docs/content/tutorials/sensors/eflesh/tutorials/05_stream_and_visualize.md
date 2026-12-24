---
title: "Step 05: Verify the First Stream and Live Visualization"
description: "Confirm that the host receives 5-sensor frames at about 100 Hz and observe magnetic changes in Pygame."
---

# Step 05: Verify the First Stream and Live Visualization

> **Goal**: Confirm that the host receives 5-sensor frames at about 100 Hz and observe magnetic changes in Pygame.
>
> **Before starting**: Complete Step 04. The selected route is flashed, connected to the PC, and its serial port is free.
>
> **Completion state**: The stream check reports about 100 Hz and means for all five sensors; the visualization opens and can rebaseline.

[Back to the tutorial index](README.md)

## 6. Data Reading and Live Visualization

Run from the project root:

```powershell
cd eFlesh

# Check data reading
python scripts\check_eflesh_stream.py --port COMx --seconds 5

# Open live visualization
python visualizer\viz_eflesh.py --port COMx
```

The reader displays the port, frame rate, value range, and temperature and X/Y/Z means for S0–S4. A normal ESP32-S3 stream is about 100 Hz, and all five sensors should report normal values without long zero periods or fixed abnormal numbers.

The visualization window shows magnetic changes at five sensor positions: green lines show XY changes, red circles show Z changes, and `No Contact` appears when total change is small. Click the window or press `B` to capture a new baseline. Close the window to stop the program. Close other software using the serial port before starting the visualizer.

## Completion checks

- [ ] The stream rate is about 100 Hz
- [ ] S0–S4 all show normal magnetic-axis values
- [ ] Clicking the window or pressing B acquires a new baseline

## Next step

- Next tutorial: [Step 06: Capture and Inspect CSV Data](06_capture_csv.md)
- Previous tutorial: [Step 04: Build and Flash Firmware for Both Routes](04_build_and_flash.md)
