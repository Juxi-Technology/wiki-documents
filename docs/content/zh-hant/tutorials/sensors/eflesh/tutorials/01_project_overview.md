---
title: "步驟 01：瞭解 eFlesh 系統與使用範圍"
description: "瞭解系統訊號鏈、功能入口與使用範圍。"
---

# 步驟 01：瞭解 eFlesh 系統與使用範圍

> **目標**：瞭解系統訊號鏈、功能入口與使用範圍。
>
> **開始前**：無。請先閱讀本步驟；不需要連接硬體。
>
> **完成狀態**：能說明訊號如何從磁感測器傳到電腦，並瞭解各功能的用途與限制。

[返回教學索引](README.md)

本專案是開源 **eFlesh** 磁觸覺感測技術的本地實作。本指南適用於客戶與一般使用者，說明接線、韌體燒錄、資料擷取、校準、模型輸出與滑移通知。原 eFlesh 作者、論文、授權與檔名均予保留。

## 1. 功能與範圍

| 功能 | 入口 | 用途 |
|---|---|---|
| ESP32-S3 控制器路線 | `esp32s3_supermini` | 產品隨附的本地路線；以固定 100 Hz 記錄 |
| 官方 QT Py 路線 | `qt_py_samd21` | 適用於 Adafruit QT Py SAMD21 或官方支援的 Trinket M0；採用官方 USB 序列埠路徑與時序 |
| 磁訊號讀取 | `check_eflesh_stream.py` | 讀取 5 顆 MLX90393，輸出 15 個磁軸與 5 個溫度欄位 |
| CSV 擷取 | `capture_tactile.py` | 儲存接收時間、標籤、各軸資料與雜訊統計 |
| 即時視覺化 | `visualizer/viz_eflesh.py` | 顯示 5 個感測器位置的磁場變化，並支援重新建立基線 |
| 空載校準 | `calibrate_eflesh.py` | 更新零負載基線，同時保留目前的通道對應 |
| 法向響應 | `run_characterization.py --model normal` | 顯示按壓時的相對法向響應；並非以牛頓或公克為單位的數值 |
| 空間響應 | `run_characterization.py --model spatial` | 僅供研究觀察；不可用於定位、距離量測，也不可當作經校準的座標 |
| 滑移通知 | `run_slip.py` | 針對機械擾動提供電腦端警報。大力按壓也可能觸發。這不能證明真的發生滑移，且不得直接控制夾爪 |
| 剪力功能 | 官方訓練流程 | 官方模型需要 30 個輸入，無法直接以一塊 5X 板執行 |
| 模型訓練 | `characterization/train.py` | 開發用途；重新訓練法向、空間或剪力模型 |
| 結構工具 | `scripts/make_*.py` | 開發用途；需要 Blender，可產生磁鐵槽、底座、分割件與 SO-101 零件 |
| 微結構資源 | `microstructure/` | 用於微結構生成與列印的上游開發資源 |

法向與空間輸出均為模型值，未換算為物理量測單位。使用產品時，請依相對變化與本指南的操作指引判斷。

## 2. 系統元件

```text
contact or deformation
→ TPU 95A structure and four encapsulated N52 magnets
→ 5X magnetic sensor PCB with five MLX90393 devices
→ ESP32-S3 or official QT Py SAMD21
→ serial data at 115200 baud
→ PC application
```

每個訊框包含 5 組 `float32`：`t, x, y, z`。`t` 是晶片溫度，`x/y/z` 是磁軸。主機端模型使用 15 個磁軸，不使用溫度。

## 完成檢查

- [ ] 已辨識兩條控制器路線：ESP32-S3 與官方 QT Py/SAMD21
- [ ] 已瞭解 15 個磁軸從 5X PCB 到主機端程式的路徑
- [ ] 已瞭解各功能的用途與輸出限制

## 下一步

- 下一篇教學：[步驟 02：準備執行環境與安全界限](02_environment_and_safety.md)
