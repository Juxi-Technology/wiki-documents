---
title: "步驟 04：為兩條路線建置並燒錄韌體"
description: "為 ESP32-S3 與官方 QT Py/SAMD21 兩條路線建置相同的韌體，再燒錄所選的開發板。"
---

# 步驟 04：為兩條路線建置並燒錄韌體

> **目標**：為 ESP32-S3 與官方 QT Py/SAMD21 兩條路線建置相同的韌體，再燒錄所選的開發板。
>
> **開始前**：完成步驟 03。PlatformIO 與所需的開發板支援均已就緒，且已確認實際的本機連接埠。
>
> **完成狀態**：目標環境完成建置、所選開發板已燒錄，且序列通訊協定為 115200 baud。

[返回教學索引](README.md)

## 5. 建置與燒錄

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

兩款開發板使用相同的韌體原始碼；建置環境會選用對應的實作。

ESP32-S3 使用 `boards/esp32s3_supermini.json`，搭載 4 MB Flash 與 `default.csv` 分割區。請使用專案隨附的 `esp32s3_supermini` 環境，不要改用一般的 8 MB 或無 PSRAM 設定。

燒錄後，兩條路線皆使用 115200 baud。ESP32-S3 約以 100 Hz 輸出。官方 QT Py 路線維持其原始時序。

## 完成檢查

- [ ] ESP32-S3 環境可完成建置
- [ ] 官方 QT Py/SAMD21 環境可完成建置
- [ ] 已完成所選路線的燒錄

## 下一步

- 下一篇教學：[步驟 05：驗證首次串流與即時視覺化](05_stream_and_visualize.md)
- 上一篇教學：[步驟 03：連接硬體（ESP32-S3 與官方 QT Py/SAMD21 路線）](03_hardware_connections.md)
