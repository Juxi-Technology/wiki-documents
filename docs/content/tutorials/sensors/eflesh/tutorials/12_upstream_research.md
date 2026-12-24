---
title: "Step 12: Understand Upstream Slip Training and VisuoSkin Research Code"
description: "Identify which code belongs to upstream research projects and what external robot and training infrastructure they require."
---

# Step 12: Understand Upstream Slip Training and VisuoSkin Research Code

> **Goal**: Identify which code belongs to upstream research projects and what external robot and training infrastructure they require.
>
> **Before starting**: Complete Step 01. This is an optional research path and does not require an existing robot environment.
>
> **Completion state**: It is clear that the upstream slip demo and VisuoSkin are not one-click functions for the current single-stream ESP32-S3 setup.

[Back to the tutorial index](README.md)

## 12. Upstream Research and Structure Development Resources

The robot demo in `slip_detection/` requires a Stretch robot, cameras, AnySkin/reskin services, `openteach`, and other external infrastructure. `visuoskin/` is a separate visuotactile policy research module. Its default setup requires four camera views, two 15-D tactile sensors, xArm demonstrations, and a GPU, and it does not include ready-to-use policy weights. These resources are for developers and are not part of daily operation.

## Completion checks

- [ ] The external services and dependencies required by the Stretch demo are understood
- [ ] VisuoSkin's default multi-camera, dual-tactile, and robot-data requirements are understood
- [ ] Code without policy checkpoints is not treated as a ready-to-deploy function

## Next step

- Next tutorial: [Step 13: Use Blender Structure Tools and Official Microstructure Resources](13_structure_and_microstructure.md)
- Previous tutorial: [Step 11: Train the Official Characterization Models](11_characterization_training.md)
