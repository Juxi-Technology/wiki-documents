---
title: "第 11 步：训练官方表征模型"
description: "理解 normal、spatial、shear 的训练命令、数据要求和模型适用边界。"
---

# 第 11 步：训练官方表征模型

> **本步目标**：理解 normal、spatial、shear 的训练命令、数据要求和模型适用边界。
>
> **开始前**：完成第 09 步；已安装训练依赖并备份现有权重。
>
> **完成后**：能够按指定数据集重训模型，并了解输出限制和适用模型类型。

[返回分步教程目录](README.md)

## 11. 模型训练（开发用途）

日常使用不需要训练模型。需要基于自有数据重训时，可使用 `characterization/train.py`。训练前请备份 `artifacts` 目录中的现有权重。

```powershell
# 在 eFlesh 根目录运行；结果写入对应数据集的 artifacts 目录
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

训练程序读取 `states.csv` 和 `sensor_post_baselines.csv`，保存 `eflesh_<mode>_mlp128.pt`。

- `normal` 模型使用 15 维输入，输出法向相对响应。
- `spatial` 模型使用 15 维输入，输出三维位置响应，仅供研究。
- `shear` 官方数据使用 30 维输入，单块 5X 不能直接训练或运行官方切向力模型，需要两路触觉输入或自行调整模型结构。

## 完成检查

- [ ] 重训前已备份原权重
- [ ] 所选模式与输入维度匹配
- [ ] 已了解 spatial 仅用于研究，shear 需要 30 维输入

## 下一步

- 下一教程：[第 12 步：了解上游滑移训练与 VisuoSkin 研究代码](12_upstream_research.md)
- 上一教程：[第 10 步：使用滑移提示并了解报警范围](10_slip_detection.md)
