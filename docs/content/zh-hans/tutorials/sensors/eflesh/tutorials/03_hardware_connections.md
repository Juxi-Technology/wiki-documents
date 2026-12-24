---
title: "第 03 步：连接硬件（ESP32-S3 与官方 QT Py/SAMD21 两条路线）"
description: "根据实际主控板完成 5X PCB、供电和电脑连接。"
---

# 第 03 步：连接硬件（ESP32-S3 与官方 QT Py/SAMD21 两条路线）

> **本步目标**：根据实际主控板完成 5X PCB、供电和电脑连接。
>
> **开始前**：完成第 02 步，准备好 5X PCB、主控板、连接线和 USB 数据线。
>
> **完成后**：选定一条主控路线，接线检查完毕，电脑能够识别对应串口。

[返回分步教程目录](README.md)

## 4. 硬件连接

教程命令中的 `COMx` 是串口占位符。运行前请替换为设备管理器显示的实际端口，例如 `COM3`。随附配置的 `port` 为 `null`，不会预设某台电脑的端口。

### 4.1 ESP32-S3 Super Mini

使用 Arduino `esp32s3` 变体的默认 I²C 引脚：

| 5X PCB J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **3.3 V，禁止接 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

接线时核对信号名称和线序，不要只凭线色。配套固件通过原生 USB 与电脑通信，设备 ID 为 `VID:PID=303A:1001`。更换 5X PCB 前先断电。

### 4.2 官方 QT Py SAMD21

使用 Adafruit QT Py SAMD21（产品 4600）或 Trinket M0。用 Qwiic/STEMMA 线连接 5X PCB 和开发板，用 USB-C 线连接电脑。选择该路线时，固件自动使用官方的 `SERIAL_PORT_USBVIRTUAL` 串口路径。

## 完成检查

- [ ] 已选定 ESP32-S3 Super Mini 或官方 QT Py/SAMD21 路线
- [ ] I²C 引脚、共地和 3.3 V 供电已核对
- [ ] 已找到本机实际串口号，并确认 COMx 只是占位符

## 下一步

- 下一教程：[第 04 步：编译并烧录两条路线的固件](04_build_and_flash.md)
- 上一教程：[第 02 步：准备运行环境并确认安全边界](02_environment_and_safety.md)
