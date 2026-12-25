---
title: "步驟 03：連接硬體（ESP32-S3 與官方 QT Py/SAMD21 路線）"
description: "為所選的控制器開發板連接 5X PCB、電源與電腦。"
---

# 步驟 03：連接硬體（ESP32-S3 與官方 QT Py/SAMD21 路線）

> **目標**：為所選的控制器開發板連接 5X PCB、電源與電腦。
>
> **開始前**：完成步驟 02，並準備 5X PCB、控制器開發板、連接線與 USB 資料線。
>
> **完成狀態**：已選定控制器路線、檢查接線，且電腦能偵測到對應的序列埠。

[返回教學索引](README.md)

## 4. 硬體連接

在以下指令中，`COMx` 是佔位符，代表裝置管理員所顯示的實際序列埠，例如 `COM3`。隨附設定使用 `port: null`，不會為特定電腦預先選取連接埠。

### 4.1 ESP32-S3 Super Mini

使用 Arduino `esp32s3` 變體的預設 I²C 腳位：

| 5X PCB J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **僅限 3.3 V；絕不可接 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

請核對訊號名稱與腳位順序，不要只憑線色判斷。隨附韌體透過原生 USB 通訊，裝置 ID 為 `VID:PID=303A:1001`。更換 5X PCB 前，請先關閉電源。

### 4.2 官方 QT Py SAMD21

使用 Adafruit QT Py SAMD21（產品編號 4600）或 Trinket M0。以 Qwiic/STEMMA 連接線將 5X PCB 連接到開發板，並以 USB-C 將開發板連接到電腦。在此路線上，韌體會自動使用官方 `SERIAL_PORT_USBVIRTUAL` 路徑。

## 完成檢查

- [ ] 已選定 ESP32-S3 Super Mini 或官方 QT Py/SAMD21 路線
- [ ] 已檢查 I²C 腳位、共地與 3.3 V 電源
- [ ] 已確認實際的本機序列埠，並確認 COMx 僅為佔位符

## 下一步

- 下一篇教學：[步驟 04：為兩條路線建置並燒錄韌體](04_build_and_flash.md)
- 上一篇教學：[步驟 02：準備執行環境與安全界限](02_environment_and_safety.md)
