---
title: "第 13 步：使用 Blender 结构工具与官方微结构资源"
description: "了解标准件、分体件、SO-101 零件、渲染和几何检查脚本，以及上游微结构生成资源。"
---

# 第 13 步：使用 Blender 结构工具与官方微结构资源

> **本步目标**：了解标准件、分体件、SO-101 零件、渲染和几何检查脚本，以及上游微结构生成资源。
>
> **开始前**：完成第 01 步；仅做结构研究时需要 Blender 和相应输入模型。
>
> **完成后**：能够选择正确的结构脚本和检查工具，并知道打印前必须在切片软件中复核。

[返回分步教程目录](README.md)

## 13. Blender 结构工具（开发用途）

日常采流、推理和滑移提示不需要 Blender。以下脚本用于修改结构和检查装配几何，需要安装 Blender。示例中的 `lattice.obj` 是输入占位名，请替换为实际的晶格 OBJ；`out\...` 是输出目录示例。

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py`：生成四磁铁袋、底座和 PCB 槽，导出 STL、Blend 和预览；`--pouch-z`、`--slot-width`、`--slot-depth` 等参数可调整结构。
- `make_split_parts.py`：生成上部点阵、底托、出线缺口和剖切预览。
- `make_so101_pad.py`、`make_so101_jaw.py`、`make_so101_adapter.py`：生成 SO-101 指垫、夹爪和转接板。
- `render_preview.py`：给已有结构模型生成预览图。
- `check_axes.py`、`check_slot.py`、`check_split.py`：检查导入朝向、PCB 槽、底托、出线缺口和分体配合。

脚本输出为结构原型。打印前请在切片软件中检查薄壁、悬垂、支撑、磁体极性和 PCB 装配公差。

## 14. 微结构资源

`microstructure/` 包含 eFlesh 的微结构生成与打印流程。`cut-cell.ipynb` 和 `regular.ipynb` 依赖 Linux 下编译的 C++/CGAL/Eigen 工具；Blender 或 TinkerCAD 用于添加磁袋，OrcaSlicer 和 TPU 95A 用于打印。官方页面另行提供的 STL 下载件不属于本工程源码，也不保证与当前 eFlesh 商品结构完全相同。

## 完成检查

- [ ] 已确认日常采流与推理不需要 Blender
- [ ] 已能按输入和输出选择结构脚本
- [ ] 已确认这些文件属于结构原型，打印前仍需检查

## 下一步

- 下一教程：[第 14 步：故障排查与命令速查](14_troubleshooting_reference.md)
- 上一教程：[第 12 步：了解上游滑移训练与 VisuoSkin 研究代码](12_upstream_research.md)
