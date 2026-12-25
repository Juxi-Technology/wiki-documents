---
title: "ステップ 14：トラブルシューティングとコマンドリファレンス"
description: "よくある症状を診断し、各ステップのコマンドを一か所で調べられるようにします。"
---

# ステップ 14：トラブルシューティングとコマンドリファレンス

> **目標**：よくある症状を診断し、各ステップのコマンドを一か所で調べられるようにする。
>
> **前提条件**：現在のステップまで順番に完了していること。問題が発生したときは、対応する項目を参照してください。
>
> **完了条件**：ファームウェア、ベースライン、モデルの問題を診断する前に、まず電源、配線、ポート、ボーレートを確認する。

[チュートリアル一覧に戻る](README.md)

## 15. よくある問題

| 症状 | 確認と対処 |
|---|---|
| COM ポートが表示されない | データケーブルと USB モードを確認してください。Windows のデバイスマネージャーに、`303A:1001` を持つ USB シリアルデバイスが表示されるはずです。チップの読み取りだけを行う確認には `esptool chip_id` を使用します |
| ポートは存在するがデータが届かない | 他のソフトウェアがポートを使用していないことと、このプロジェクトのファームウェアが書き込まれていることを確認してください。ESP32-S3 では、「USB CDC On Boot」を使用するか、適切な UART を使用してください |
| フレームレートが 100 Hz にならない | ESP32-S3 で `esp32s3_supermini` 環境と、プロジェクトに含まれるボード定義を使用していることを確認してください |
| 一部のチャネルがゼロのままになる、またはすべてが異常に見える | 電源を切り、3.3 V、GND、SDA/SCL、コネクター、センサーの接続を確認してください |
| ノイズやベースラインがゆっくりドリフトする | 数分間ウォームアップし、アセンブリを無負荷のまま静止させてから再キャリブレーションしてください。使用中は、手、強磁性体、強い磁気を帯びた工具を近づけないでください |
| 法線または空間の方向が正しくない | `scripts/eflesh_runtime_config.json` の順序と符号を確認してください。PCB の向き、磁石の極性、配線順序が変わっていないことを確認してください |
| 無負荷時に法線出力がわずかに負になる | モデルには無負荷オフセットがあります。無負荷で安定した状態で再キャリブレーションしてください。この出力はキャリブレーション済みの力値ではありません |
| 空間出力が急激に変化する | 入力が空間モデルの適切な範囲外です。押下する力を弱めてください。空間出力は研究用の観察専用です |
| 静止時または強い押下時に滑り通知が表示される | 静止時は、まず接続とベースラインを確認してください。強い押下時には、警告は外乱の通知であり、実際の滑りを証明するものではありません |

## 17. コマンド一覧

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

このリポジトリは、eFlesh をローカルに実装したエンジニアリングリリースです。eFlesh のアップストリームの論文、コード、ライセンス、元のモデルファイル名のクレジットは、引き続き各出典に帰属します。

## 完了チェック

- [ ] シリアルに関する問題は、まずデバイスマネージャーと使用中のポートを確認した
- [ ] データに関する問題は、まず 3.3 V、配線、センサーの初期化を確認した
- [ ] コピーしたコマンド内のすべての COMx を、実際のローカルポートに置き換えた

## 次のステップ

- 順序付きチュートリアルは以上で終わりです。[チュートリアル一覧](README.md) に戻るか、[トラブルシューティングとコマンド](14_troubleshooting_reference.md) を使用してください。
- 前のチュートリアル：[ステップ 13：Blender 構造ツールと公式の微細構造リソースを使用する](13_structure_and_microstructure.md)
