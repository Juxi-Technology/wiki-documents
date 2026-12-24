---
title: "第 14 步：故障排查与命令速查"
description: "按现象定位常见问题，并集中查阅各阶段的命令。"
---

# 第 14 步：故障排查与命令速查

> **本步目标**：按现象定位常见问题，并集中查阅各阶段的命令。
>
> **开始前**：按顺序完成到当前阶段；遇到问题时再进入对应条目。
>
> **完成后**：能够先检查供电、接线、端口和波特率，再判断固件、基线或模型问题。

[返回分步教程目录](README.md)

## 15. 常见问题

| 现象 | 检查与处理 |
|---|---|
| 找不到 COM 口 | 检查数据线和 USB 模式；Windows 设备管理器应显示 USB 串行设备 `303A:1001`；可用 `esptool chip_id` 只读查看芯片信息 |
| 端口存在但没有数据 | 确认端口未被其他软件占用，并已烧录本工程固件；ESP32-S3 使用 USB CDC On Boot 或正确 UART |
| 帧率不是 100 Hz | 确认 ESP32-S3 使用 `esp32s3_supermini` 环境和工程内板级配置 |
| 部分通道长期为零或全部异常 | 断电检查 3.3 V、GND、SDA/SCL、连接器和传感器连接状态 |
| 噪声或基线缓慢漂移 | 预热数分钟，空载静止后重新校准；使用时应远离手、铁磁物和强磁工具 |
| 法向或空间响应方向异常 | 核对 `scripts/eflesh_runtime_config.json` 的映射顺序和符号，确认 PCB 朝向、磁体极性和线序未变 |
| 法向空载时显示小幅负值 | 模型存在零载偏移，可在空载稳定后重新校准；该输出不是物理力值 |
| 空间输出大幅变化 | 输入超出空间模型适用区间，请减小按压力度；空间输出仅供研究观察 |
| 滑移提示在静止或强按压时出现 | 静止时先检查连接和基线；强按压时出现属于扰动提示，不能据此判断真实滑移 |

## 17. 命令索引

```powershell
cd eFlesh
mkdir data -Force
python scripts\check_eflesh_stream.py --port COMx --seconds 5
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\capture.csv --label test
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25
python scripts\run_slip.py --port COMx --seconds 0
python visualizer\viz_eflesh.py --port COMx
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

本仓库为 eFlesh 的本地工程版本，上游 eFlesh 的论文、代码、许可证和原始模型文件名按其来源保留。

## 完成检查

- [ ] 端口问题先查设备管理器与占用程序
- [ ] 数据异常时先查 3.3 V、接线和传感器初始化
- [ ] 所有命令中的 COMx 已换成本机实际端口

## 下一步

- 已完成顺序教程，可返回 [分步教程目录](README.md) 或查阅 [故障排查与命令速查](14_troubleshooting_reference.md)。
- 上一教程：[第 13 步：使用 Blender 结构工具与官方微结构资源](13_structure_and_microstructure.md)
