---
title: "步驟 11：訓練官方特性分析模型"
description: "瞭解法向、空間與剪力模型的訓練指令、資料需求與適用限制。"
---

# 步驟 11：訓練官方特性分析模型

> **目標**：瞭解法向、空間與剪力模型的訓練指令、資料需求與適用限制。
>
> **開始前**：完成步驟 09，安裝訓練相依套件並備份現有權重。
>
> **完成狀態**：可依指定資料集重新訓練模型，並瞭解輸出限制與適用的模型類型。

[返回教學索引](README.md)

## 11. 模型訓練（開發用途）

日常使用不需要訓練模型。若要以自訂資料重新訓練，請使用 `characterization/train.py`。請先備份 `artifacts` 目錄中的現有權重。

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

訓練程式會讀取 `states.csv` 與 `sensor_post_baselines.csv`，並儲存 `eflesh_<mode>_mlp128.pt`。

- `normal` 使用 15 個輸入，輸出相對法向響應。
- `spatial` 使用 15 個輸入，輸出三軸空間響應，供研究使用。
- `shear` 官方資料使用 30 個輸入。單塊 5X 板無法直接訓練或執行官方剪力模型；需要兩組觸覺輸入或修改模型結構。

## 完成檢查

- [ ] 重新訓練前已備份現有權重
- [ ] 所選模式與輸入維度相符
- [ ] 瞭解空間模型僅供研究，剪力模型需要 30 維輸入

## 下一步

- 下一篇教學：[步驟 12：瞭解上游滑移訓練與 VisuoSkin 研究程式碼](12_upstream_research.md)
- 上一篇教學：[步驟 10：使用滑移通知並瞭解警報範圍](10_slip_detection.md)
