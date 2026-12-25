---
title: "步驟 02：準備執行環境與安全界限"
description: "安裝主機端相依套件，並檢閱電源、磁鐵與模型輸出的安全界限。"
---

# 步驟 02：準備執行環境與安全界限

> **目標**：安裝主機端相依套件，並檢閱電源、磁鐵與模型輸出的安全界限。
>
> **開始前**：完成步驟 01，並瞭解系統元件。
>
> **完成狀態**：已安裝主機端相依套件、瞭解 VDD 僅可接 3.3 V，並能正確解讀模型輸出。

[返回教學索引](README.md)

## 3. 電腦端環境

支援 Windows。建議使用 Python 3.10。請安裝：

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

建置韌體需要 PlatformIO 6。PlatformIO 會在首次建置時下載所需的平台、框架與編譯器。Blender 指令碼需要另行安裝 Blender，並在 Blender 的 Python 環境中執行。

## 16. 安全與限制

- VDD 僅可連接 **3.3 V**，絕不可接 5 V。
- N52 磁鐵已封裝，不需供電。請勿拆解、加熱或刺穿。請遠離兒童、磁性卡片、醫療植入物與對磁場敏感的裝置。
- 馬達、磁性編碼器、喇叭、強力磁性工具與鐵磁性材料都可能干擾讀值。
- 法向響應不是以牛頓或公克表示的校準數值。空間響應不能作為定位或尺寸量測的依據。單憑滑移警報不足以證明真的發生滑移，且不得用作致動器的控制訊號。
- 本產品不提供板載模型推論、板載滑移警報、Wi-Fi/BLE 資料傳輸與夾爪控制。

## 完成檢查

- [ ] 已安裝 Python 與主機端相依套件
- [ ] 已確認 VDD 僅可接 3.3 V，絕不可接 5 V
- [ ] 已確認法向模型輸出不是以 N 或 g 為單位的校準數值

## 下一步

- 下一篇教學：[步驟 03：連接硬體（ESP32-S3 與官方 QT Py/SAMD21 路線）](03_hardware_connections.md)
- 上一篇教學：[步驟 01：瞭解 eFlesh 系統與使用範圍](01_project_overview.md)
