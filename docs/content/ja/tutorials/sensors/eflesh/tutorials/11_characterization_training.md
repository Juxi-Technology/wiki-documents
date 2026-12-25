---
title: "ステップ 11：公式の特性評価モデルを学習する"
description: "法線、空間、せん断モデルの学習コマンド、データ要件、適用上の制限を理解します。"
---

# ステップ 11：公式の特性評価モデルを学習する

> **目標**：法線、空間、せん断モデルの学習コマンド、データ要件、適用上の制限を理解する。
>
> **前提条件**：ステップ 09 を完了し、学習用の依存パッケージをインストールし、既存の重みをバックアップしていること。
>
> **完了条件**：指定されたデータセットでモデルを再学習でき、出力の制限と対象モデルの種類を理解している。

[チュートリアル一覧に戻る](README.md)

## 11. モデルの学習（開発者向け）

日常的な使用では、モデルの学習は不要です。独自のデータで再学習するには、`characterization/train.py` を使用します。先に `artifacts` ディレクトリにある既存の重みをバックアップしてください。

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

学習スクリプトは `states.csv` と `sensor_post_baselines.csv` を読み取り、`eflesh_<mode>_mlp128.pt` を保存します。

- `normal` は 15 次元の入力を使用し、相対的な法線応答を出力します。
- `spatial` は 15 次元の入力を使用し、研究用の 3 軸の空間応答を出力します。
- `shear` の公式データは 30 次元の入力を使用します。1 枚の 5X ボードでは公式のせん断モデルを直接学習または実行できないため、2 系統の触覚入力、またはモデル構造の変更が必要です。

## 完了チェック

- [ ] 再学習の前に既存の重みをバックアップした
- [ ] 選択したモードが入力の次元数と一致している
- [ ] 空間が研究専用であり、せん断には 30 次元の入力が必要であることを理解している

## 次のステップ

- 次のチュートリアル：[ステップ 12：アップストリームの滑り学習と VisuoSkin 研究コードを理解する](12_upstream_research.md)
- 前のチュートリアル：[ステップ 10：滑り通知を使用し、警告の範囲を理解する](10_slip_detection.md)
