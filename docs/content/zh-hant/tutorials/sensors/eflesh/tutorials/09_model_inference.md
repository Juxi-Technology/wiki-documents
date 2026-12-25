---
title: "步驟 09：執行法向力與空間位置推論"
description: "在電腦上載入 MLP128 檢查點，並瞭解兩種輸出的意義、性質與限制。"
---

# 步驟 09：執行法向力與空間位置推論

> **目標**：在電腦上載入 MLP128 檢查點，並瞭解兩種輸出的意義、性質與限制。
>
> **開始前**：完成步驟 07。已備妥執行期設定與模型檢查點，且已填入實際的本機連接埠。
>
> **完成狀態**：推論可執行並儲存 CSV；法向輸出作為相對響應使用，空間輸出僅供研究觀察。

[返回教學索引](README.md)

## 9. 法向與空間響應

```powershell
# Run normal and spatial models until Ctrl+C
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25 --csv data\live_characterization.csv

# Run for 10 seconds
python scripts\run_characterization.py --port COMx --model both --seconds 10
```

若只需執行法向模型，請將 `--model both` 改為 `--model normal`。若只需執行空間模型，請使用 `--model spatial`。

本程式讀取 15 個磁軸，套用設定好的順序與正負號，扣除零負載基線，然後輸出一維法向響應或三維空間響應。模型在電腦上執行；開發板僅負責擷取磁訊號。

- **法向響應**：按壓時數值上升，放開後下降。此數值不會換算為牛頓或公克。可用於判斷按壓方向與相對變化，不可當作經校準的力值。
- **空間響應**：輸出為三軸 `x/y/z` 變化，供研究觀察。位置與數值之間的可靠對應關係尚未建立。請勿用於尺寸量測、精確定位或閉迴路控制。

設定 `--csv` 時，預測檔包含時間、15 個對應後的差值、法向輸出與空間 `x/y/z`。

## 完成檢查

- [ ] normal 或 both 模式可執行
- [ ] CSV 包含時間、15 個對應後的差值與模型輸出
- [ ] 未將法向輸出解讀為 N/g，也未將空間輸出當作經校準的座標

## 下一步

- 下一篇教學：[步驟 10：使用滑移通知並瞭解警報範圍](10_slip_detection.md)
- 上一篇教學：[步驟 08：比較不同 5X 板卡的零場基線](08_compare_boards.md)
