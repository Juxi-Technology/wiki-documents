---
title: "ステップ 08：5X ボード間でゼロ磁場ベースラインを比較する"
description: "5X PCB を交換する際は、個別のスナップショットを使用して、ボードのオフセット、温度、ノイズ、相関を比較します。"
---

# ステップ 08：5X ボード間でゼロ磁場ベースラインを比較する

> **目標**：5X PCB を交換する際は、個別のスナップショットを使用して、ボードのオフセット、温度、ノイズ、相関を比較する。
>
> **前提条件**：ステップ 07 を完了し、2 枚のボードの無負荷スナップショットを用意していること。このステップはボード交換時に行い、起動のたびには行わない。
>
> **完了条件**：両方のボードのゼロ磁場比較結果が作成され、相関が押下方向の確認に代わるものではないことを理解している。

[チュートリアル一覧に戻る](README.md)

## 8. キャリブレーションとハードウェアの交換

### 8.3 異なる 5X ボードのゼロ磁場データを比較する

2 枚のボードを比較するには、ボードごとに個別のスナップショットを保存し、現在有効なランタイム設定を変更しないでください。

```powershell
# Save a snapshot after empty-load calibration
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# Power off, swap boards, power on, and warm up; save the new board to a separate snapshot
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# Compare zero-field data
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

結果には、各センサーのゼロ磁場オフセット、ノイズ、温度、相関が一覧表示されます。このツールは無負荷時のデータのみを比較し、押下方向は判定しません。新しいボードで推論を行う前に、再キャリブレーションして方向マッピングを確認してください。

## 完了チェック

- [ ] 各ボードに個別のスナップショットがある
- [ ] レポートにオフセット、温度、ノイズ RMS、相関が含まれている
- [ ] 交換後のボードの法線推論に古いスナップショットを使用していない

## 次のステップ

- 次のチュートリアル：[ステップ 09：法線力と空間位置の推論を実行する](09_model_inference.md)
- 前のチュートリアル：[ステップ 07：無負荷ベースラインを記録し、現在のマッピングを確認する](07_calibration_and_mapping.md)
