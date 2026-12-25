---
title: "步驟 13：使用 Blender 結構工具與官方微結構資源"
description: "瞭解標準件、分割件、SO-101 零件、預覽與幾何檢查的指令碼，以及上游微結構資源。"
---

# 步驟 13：使用 Blender 結構工具與官方微結構資源

> **目標**：瞭解標準件、分割件、SO-101 零件、預覽與幾何檢查的指令碼，以及上游微結構資源。
>
> **開始前**：完成步驟 01。結構研究需要 Blender 與對應的輸入模型。
>
> **完成狀態**：選用正確的結構指令碼與檢查工具，並瞭解製作前必須進行切片軟體檢查。

[返回教學索引](README.md)

## 13. Blender 結構工具（開發用途）

日常的資料收集、推論與滑移通知不需要 Blender。下列指令碼會修改結構並檢查組裝幾何，且需要 Blender。`lattice.obj` 是實際晶格 OBJ 檔的佔位符；`out\...` 是輸出目錄範例。

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py`：建立 4 個磁鐵槽、底座與 PCB 插槽，並匯出 STL、Blend 與預覽圖。`--pouch-z`、`--slot-width` 與 `--slot-depth` 可調整結構。
- `make_split_parts.py`：建立上層晶格、底部托盤、線纜缺口與剖面預覽。
- `make_so101_pad.py`、`make_so101_jaw.py` 與 `make_so101_adapter.py`：建立 SO-101 襯墊、夾爪與轉接板。
- `render_preview.py`：從現有結構模型算繪預覽圖。
- `check_axes.py`、`check_slot.py` 與 `check_split.py`：檢查匯入方向、PCB 插槽、底部托盤、線纜缺口與分割件的密合度。

這些指令碼輸出的是結構原型。列印前，請先在切片軟體中檢查薄壁、懸空結構、支撐、磁鐵極性與 PCB 組裝公差。

## 14. 微結構資源

`microstructure/` 包含 eFlesh 的微結構生成與列印流程。`cut-cell.ipynb` 與 `regular.ipynb` 相依於 Linux 上建置的 C++/CGAL/Eigen 工具。使用 Blender 或 TinkerCAD 加入磁鐵槽，並使用 OrcaSlicer 搭配 TPU 95A 列印。上游專案另行提供的官方 STL 下載檔案不屬於此原始碼樹，且不保證與目前的 eFlesh 產品結構相符。

## 完成檢查

- [ ] 確認日常的串流與推論不需要 Blender
- [ ] 可依輸入與輸出選用結構指令碼
- [ ] 瞭解這些幾何只是結構原型，列印前仍須檢查

## 下一步

- 下一篇教學：[步驟 14：疑難排解與指令參考](14_troubleshooting_reference.md)
- 上一篇教學：[步驟 12：瞭解上游滑移訓練與 VisuoSkin 研究程式碼](12_upstream_research.md)
