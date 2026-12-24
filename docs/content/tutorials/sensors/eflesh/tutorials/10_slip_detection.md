---
title: "Step 10: Use Slip Notification and Understand Alert Scope"
description: "Run the slip notification function and understand that an alert only indicates mechanical disturbance."
---

# Step 10: Use Slip Notification and Understand Alert Scope

> **Goal**: Run the slip notification function and understand that an alert only indicates mechanical disturbance.
>
> **Before starting**: Complete Step 07, with the system calibrated and the slip classifier file available.
>
> **Completion state**: The slip notification function runs; alerts do not control a gripper and do not alone prove true slip.

[Back to the tutorial index](README.md)

## 10. Slip Notification

```powershell
python scripts\run_slip.py --port COMx --seconds 10 --csv data\live_slip.csv
```

The program reads 15 magnetic axes, applies smoothing and a time window, and issues a PC-side slip notification. On an alert, the terminal prints `SLIP ALARM` and records the result in the specified CSV file.

Usage:

- This function indicates a rapid change in contact state. It should not keep alarming while the object is still or held normally.
- Strong presses, quick releases, or impacts can also trigger an alert. An alert means noticeable disturbance was detected; it does not prove by itself that an object is slipping.
- The program does not connect to or control a gripper. Do not use its alert directly to open a gripper, trigger an emergency stop, or drive another actuator.
- For a specific grasping task, observe the alert behavior under the actual speed, force, and contact material before deciding whether to use it.

## Completion checks

- [ ] The script reads the configuration and completes 50 Hz inference
- [ ] Strong presses are understood to also trigger alarms
- [ ] The alarm is not connected directly to an actuator

## Next step

- Next tutorial: [Step 11: Train the Official Characterization Models](11_characterization_training.md)
- Previous tutorial: [Step 09: Run Normal-Force and Spatial-Position Inference](09_model_inference.md)
