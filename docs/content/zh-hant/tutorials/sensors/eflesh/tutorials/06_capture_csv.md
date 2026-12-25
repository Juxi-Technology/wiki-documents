---
title: "步驟 06：擷取並檢查 CSV 資料"
description: "儲存逐訊框的時間戳記、標籤與所有感測器欄位，再利用雜訊統計評估訊號品質。"
---

# 步驟 06：擷取並檢查 CSV 資料

> **目標**：儲存逐訊框的時間戳記、標籤與所有感測器欄位，再利用雜訊統計評估訊號品質。
>
> **開始前**：完成步驟 05，確認串流穩定，且已知實際的本機序列埠。
>
> **完成狀態**：已產生具備預期欄位的 CSV 檔，並能解讀訊框數、速率與各感測器的雜訊統計資料。

[返回教學索引](README.md)

## 7. 擷取 CSV 資料

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

欄位為 `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`。`time` 記錄電腦收到該訊框的時間。

程式結束時會回報訊框數、速率與持續時間，並列出各軸的起始平均、結束平均與標準差。可利用這些數值檢查靜置時的雜訊與基線漂移。

## 完成檢查

- [ ] CSV 包含時間、標籤，以及 S0–S4 的 t/x/y/z
- [ ] 回報的速率約為 100 Hz
- [ ] 可根據統計資料評估靜置時的雜訊與漂移

## 下一步

- 下一篇教學：[步驟 07：記錄空載基線並確認目前對應](07_calibration_and_mapping.md)
- 上一篇教學：[步驟 05：驗證首次串流與即時視覺化](05_stream_and_visualize.md)
