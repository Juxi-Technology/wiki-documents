---
title: "Step 13: Use Blender Structure Tools and Official Microstructure Resources"
description: "Understand the scripts for standard parts, split parts, SO-101 components, previews, and geometry checks, plus upstream microstructure resources."
---

# Step 13: Use Blender Structure Tools and Official Microstructure Resources

> **Goal**: Understand the scripts for standard parts, split parts, SO-101 components, previews, and geometry checks, plus upstream microstructure resources.
>
> **Before starting**: Complete Step 01. Structural research requires Blender and the corresponding input models.
>
> **Completion state**: Select the correct structure script and checker, and recognize that slicer checks are required before fabrication.

[Back to the tutorial index](README.md)

## 13. Blender Structure Tools (Developer Use)

Daily data collection, inference, and slip notification do not require Blender. The following scripts modify structures and check assembly geometry and require Blender. `lattice.obj` is a placeholder for the actual lattice OBJ; `out\...` is an example output directory.

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py`: creates four magnet pouches, the base, and the PCB slot, and exports STL, Blend, and previews. `--pouch-z`, `--slot-width`, and `--slot-depth` adjust the structure.
- `make_split_parts.py`: creates the upper lattice, bottom tray, cable notch, and section preview.
- `make_so101_pad.py`, `make_so101_jaw.py`, and `make_so101_adapter.py`: create SO-101 pads, jaws, and adapter plates.
- `render_preview.py`: renders previews from an existing structural model.
- `check_axes.py`, `check_slot.py`, and `check_split.py`: check import orientation, the PCB slot, bottom tray, cable notch, and split fit.

The scripts output structural prototypes. Before printing, check thin walls, overhangs, supports, magnet polarity, and PCB assembly tolerances in slicer software.

## 14. Microstructure Resources

`microstructure/` contains the eFlesh microstructure generation and printing workflow. `cut-cell.ipynb` and `regular.ipynb` depend on C++/CGAL/Eigen tools built on Linux. Blender or TinkerCAD is used to add magnet pouches, and OrcaSlicer with TPU 95A is used for printing. Official STL downloads offered separately by the upstream project are not part of this source tree and are not guaranteed to match the current eFlesh product structure.

## Completion checks

- [ ] Daily streaming and inference are confirmed not to require Blender
- [ ] Structure scripts can be selected by their inputs and outputs
- [ ] These geometries are understood to be structural prototypes that still require inspection before printing

## Next step

- Next tutorial: [Step 14: Troubleshooting and Command Reference](14_troubleshooting_reference.md)
- Previous tutorial: [Step 12: Understand Upstream Slip Training and VisuoSkin Research Code](12_upstream_research.md)
