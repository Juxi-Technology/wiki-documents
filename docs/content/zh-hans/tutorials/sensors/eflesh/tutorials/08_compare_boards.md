---
title: "第 08 步：对比多块 5X 板的零场基线"
description: "在更换 5X PCB 时，用独立快照比较不同板的零偏、温度、噪声和相关性。"
---

# 第 08 步：对比多块 5X 板的零场基线

> **本步目标**：在更换 5X PCB 时，用独立快照比较不同板的零偏、温度、噪声和相关性。
>
> **开始前**：完成第 07 步；准备两块板的零载快照。此步在换板时执行，不要求每次启动都做。
>
> **完成后**：获得两块板的零场对比结果，并了解相关性不能代替方向确认。

[返回分步教程目录](README.md)

## 8. 校准与更换硬件

### 8.3 对比不同 5X 板的零场数据

需要对比两块板时，为每块板保存独立快照，避免覆盖正在使用的运行配置：

```powershell
# 当前板完成空载校准后保存快照
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# 断电换板，重新上电并预热，将新板保存到独立快照
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# 比较零场数据
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

对比结果包含各传感器的零场偏移、噪声、温度和相关性。该工具只比较空载数据，不判断按压方向。新板用于推理前仍需重新校准并确认方向映射。

## 完成检查

- [ ] 两块板各自保存独立快照
- [ ] 报告包含零偏、温度、噪声 RMS 和相关性
- [ ] 未将旧快照用于新板的法向推理

## 下一步

- 下一教程：[第 09 步：运行法向与空间位置推理](09_model_inference.md)
- 上一教程：[第 07 步：采集空载基线并核对当前设备映射](07_calibration_and_mapping.md)
