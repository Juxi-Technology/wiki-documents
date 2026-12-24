---
title: "第 06 步：采集并检查 CSV 数据"
description: "按帧保存时间、标签和全部传感器字段，并利用噪声统计检查信号质量。"
---

# 第 06 步：采集并检查 CSV 数据

> **本步目标**：按帧保存时间、标签和全部传感器字段，并利用噪声统计检查信号质量。
>
> **开始前**：完成第 05 步，读流稳定，已知本机实际串口。
>
> **完成后**：生成 CSV 文件，列结构正确，并能读懂帧数、帧率和每颗传感器的噪声统计。

[返回分步教程目录](README.md)

## 7. 采集 CSV 数据

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

列依次为 `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`。`time` 是电脑接收到该帧的时间。

采集结束后，程序输出帧数、帧率和时长，并列出每颗传感器各轴的起始均值、结束均值和标准差，可用于查看静止噪声和基线漂移。

## 完成检查

- [ ] CSV 含 time、label 和 S0–S4 的 t/x/y/z
- [ ] 输出帧率约 100 Hz
- [ ] 可根据统计结果判断静止噪声与漂移

## 下一步

- 下一教程：[第 07 步：采集空载基线并核对当前设备映射](07_calibration_and_mapping.md)
- 上一教程：[第 05 步：完成首次读流和实时可视化](05_stream_and_visualize.md)
