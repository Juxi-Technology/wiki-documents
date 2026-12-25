---
title: "步驟 14：疑難排解與指令參考"
description: "在同一處診斷常見症狀，並查詢各階段的指令。"
---

# 步驟 14：疑難排解與指令參考

> **目標**：在同一處診斷常見症狀，並查詢各階段的指令。
>
> **開始前**：依序完成至目前階段，遇到問題時再查閱相關項目。
>
> **完成狀態**：診斷韌體、基線或模型問題之前，先檢查電源、接線、連接埠與鮑率。

[返回教學索引](README.md)

## 15. 常見問題

| 症狀 | 檢查與處理 |
|---|---|
| 找不到 COM 埠 | 檢查資料線與 USB 模式。Windows 裝置管理員應顯示具有 `303A:1001` 的 USB 序列裝置。可使用 `esptool chip_id` 進行唯讀的晶片檢查。 |
| 連接埠存在但收不到資料 | 確認沒有其他軟體佔用該連接埠，且已燒錄本專案的韌體。若是 ESP32-S3，請使用 USB CDC On Boot 或正確的 UART。 |
| 訊框速率不是 100 Hz | 確認 ESP32-S3 使用 `esp32s3_supermini` 環境與專案隨附的開發板定義。 |
| 部分通道持續為零，或全部通道看起來都不正常 | 關閉電源，檢查 3.3 V、GND、SDA/SCL、連接器與感測器連線。 |
| 雜訊或基線緩慢漂移 | 預熱數分鐘，讓組件保持無負載且靜止，再重新校準。使用時，請避免手部、鐵磁性物體與強力磁性工具靠近組件。 |
| 法向或空間方向看起來有誤 | 檢查 `scripts/eflesh_runtime_config.json` 中的順序與正負號。確認 PCB 方向、磁鐵極性與接線順序沒有改變。 |
| 無負載時法向輸出略為負值 | 模型具有零負載偏移。請在無負載且穩定的狀態下重新校準。輸出並非經校準的力值。 |
| 空間輸出劇烈變化 | 輸入超出空間模型的適用範圍。請減輕按壓力道。空間輸出僅供研究觀察。 |
| 靜止或大力按壓時出現滑移通知 | 靜止時，請先檢查連線與基線。大力按壓時，警報屬於擾動通知，並不證明真的發生滑移。 |

## 17. 指令索引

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

此儲存庫是 eFlesh 的本地工程版本。上游 eFlesh 的論文、程式碼、授權與原始模型檔名，均保留原始出處的署名。

## 完成檢查

- [ ] 序列問題先檢查裝置管理員，並確認連接埠是否被佔用
- [ ] 資料問題先檢查 3.3 V、接線與感測器初始化
- [ ] 已將複製指令中的每個 COMx 替換為實際的本機連接埠

## 下一步

- 您已完成這一系列的教學；請返回[教學索引](README.md)，或使用[疑難排解與指令](14_troubleshooting_reference.md)。
- 上一篇教學：[步驟 13：使用 Blender 結構工具與官方微結構資源](13_structure_and_microstructure.md)
