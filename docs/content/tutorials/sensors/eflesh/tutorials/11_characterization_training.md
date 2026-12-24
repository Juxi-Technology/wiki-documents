---
title: "Step 11: Train the Official Characterization Models"
description: "Understand training commands for normal, spatial, and shear models, their data requirements, and applicability limits."
---

# Step 11: Train the Official Characterization Models

> **Goal**: Understand training commands for normal, spatial, and shear models, their data requirements, and applicability limits.
>
> **Before starting**: Complete Step 09, install training dependencies, and back up existing weights.
>
> **Completion state**: Models can be retrained on the specified datasets, with output limits and applicable model types understood.

[Back to the tutorial index](README.md)

## 11. Model Training (Developer Use)

Model training is not needed for everyday use. To retrain with custom data, use `characterization/train.py`. Back up the existing weights in the `artifacts` directory first.

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

The trainer reads `states.csv` and `sensor_post_baselines.csv` and saves `eflesh_<mode>_mlp128.pt`.

- `normal` uses 15 inputs and outputs a relative normal response.
- `spatial` uses 15 inputs and outputs a three-axis spatial response for research use.
- `shear` official data use 30 inputs. One 5X board cannot directly train or run the official shear model; two tactile inputs or a modified model structure are required.

## Completion checks

- [ ] Existing weights were backed up before retraining
- [ ] The selected mode matches the input dimensions
- [ ] Spatial is understood to be for research only, and shear requires 30-dimensional input

## Next step

- Next tutorial: [Step 12: Understand Upstream Slip Training and VisuoSkin Research Code](12_upstream_research.md)
- Previous tutorial: [Step 10: Use Slip Notification and Understand Alert Scope](10_slip_detection.md)
