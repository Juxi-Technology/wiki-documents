---
title: "步驟 08：比較不同 5X 板卡的零場基線"
description: "更換 5X PCB 時，使用各自獨立的快照比較板卡偏移、溫度、雜訊與相關性。"
---

# 步驟 08：比較不同 5X 板卡的零場基線

> **目標**：更換 5X PCB 時，使用各自獨立的快照比較板卡偏移、溫度、雜訊與相關性。
>
> **開始前**：完成步驟 07，並為兩塊板卡準備零負載快照。請在更換板卡時執行此步驟，不必每次啟動都執行。
>
> **完成狀態**：已為兩塊板卡產生零場比較結果，並瞭解相關性不能取代按壓方向確認。

[返回教學索引](README.md)

## 8. 校準與硬體替換

### 8.3 比較不同 5X 板卡的零場資料

若要比較兩塊板卡，請為每塊板卡各存一份快照，且不要更動使用中的執行期設定：

```powershell
# Save a snapshot after empty-load calibration
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# Power off, swap boards, power on, and warm up; save the new board to a separate snapshot
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# Compare zero-field data
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

結果會列出各感測器的零場偏移、雜訊、溫度與相關性。此工具僅比較無負載資料，不會判定按壓方向。在新板卡上執行推論前，請先重新校準並確認方向對應。

## 完成檢查

- [ ] 每塊板卡都有各自的快照
- [ ] 報告包含偏移、溫度、雜訊 RMS 與相關性
- [ ] 未將舊快照用於更換後板卡的法向推論

## 下一步

- 下一篇教學：[步驟 09：執行法向力與空間位置推論](09_model_inference.md)
- 上一篇教學：[步驟 07：記錄空載基線並確認目前對應](07_calibration_and_mapping.md)
