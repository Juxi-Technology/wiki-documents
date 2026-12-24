---
title: "第 04 步：编译并烧录两条路线的固件"
description: "使用同一份固件分别构建 ESP32-S3 与官方 QT Py/SAMD21 路线，并烧录所选板卡。"
---

# 第 04 步：编译并烧录两条路线的固件

> **本步目标**：使用同一份固件分别构建 ESP32-S3 与官方 QT Py/SAMD21 路线，并烧录所选板卡。
>
> **开始前**：完成第 03 步，PlatformIO 与对应板卡依赖可用，端口填写为本机实际端口。
>
> **完成后**：目标环境编译成功；所选主控板已烧录，串口协议为 115200 baud。

[返回分步教程目录](README.md)

## 5. 编译与烧录

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# ESP32-S3 编译
pio run -e esp32s3_supermini

# ESP32-S3 烧录；替换为实际端口
pio run -e esp32s3_supermini -t upload --upload-port COMx

# 官方 QT Py SAMD21 编译
pio run -e qt_py_samd21
```

两块开发板共用同一份固件源码，由编译环境自动选择对应实现。

ESP32-S3 使用 `boards/esp32s3_supermini.json`，配置为 4 MB Flash 和 `default.csv` 分区。请使用工程中的 `esp32s3_supermini` 环境，不要换成 8 MB 或无 PSRAM 的通用配置。

烧录完成后，串口速率统一为 115200 baud。ESP32-S3 正常输出约为 100 Hz；官方 QT Py 路线保持官方原始时序。

## 完成检查

- [ ] ESP32-S3 环境可以编译
- [ ] 官方 QT Py/SAMD21 环境可以编译
- [ ] 已烧录要使用的路线

## 下一步

- 下一教程：[第 05 步：完成首次读流和实时可视化](05_stream_and_visualize.md)
- 上一教程：[第 03 步：连接硬件（ESP32-S3 与官方 QT Py/SAMD21 两条路线）](03_hardware_connections.md)
