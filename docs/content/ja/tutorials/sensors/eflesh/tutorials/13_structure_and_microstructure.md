---
title: "ステップ 13：Blender 構造ツールと公式の微細構造リソースを使用する"
description: "標準パーツ、分割パーツ、SO-101 用部品、プレビュー、形状チェックのためのスクリプト、およびアップストリームの微細構造リソースを理解します。"
---

# ステップ 13：Blender 構造ツールと公式の微細構造リソースを使用する

> **目標**：標準パーツ、分割パーツ、SO-101 用部品、プレビュー、形状チェックのためのスクリプト、およびアップストリームの微細構造リソースを理解する。
>
> **前提条件**：ステップ 01 を完了していること。構造研究には Blender と対応する入力モデルが必要である。
>
> **完了条件**：適切な構造スクリプトとチェッカーを選択でき、製作前にスライサーでの確認が必要であることを認識している。

[チュートリアル一覧に戻る](README.md)

## 13. Blender 構造ツール（開発者向け）

日常的なデータ収集、推論、滑り通知に Blender は不要です。以下のスクリプトは構造を変更し、アセンブリの形状をチェックするもので、Blender が必要です。`lattice.obj` は実際のラティス OBJ のプレースホルダーで、`out\...` は出力ディレクトリの例です。

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py`：4 つの磁石用ポケット、ベース、PCB スロットを作成し、STL、Blend、プレビューをエクスポートします。`--pouch-z`、`--slot-width`、`--slot-depth` で構造を調整できます。
- `make_split_parts.py`：上部ラティス、下部トレイ、ケーブル用ノッチ、断面プレビューを作成します。
- `make_so101_pad.py`、`make_so101_jaw.py`、`make_so101_adapter.py`：SO-101 用パッド、ジョー、アダプタープレートを作成します。
- `render_preview.py`：既存の構造モデルからプレビューをレンダリングします。
- `check_axes.py`、`check_slot.py`、`check_split.py`：インポート時の向き、PCB スロット、下部トレイ、ケーブル用ノッチ、分割部の嵌め合いをチェックします。

スクリプトが出力するのは構造プロトタイプです。印刷前に、スライサーソフトウェアで薄肉部、オーバーハング、サポート、磁石の極性、PCB の組立公差を確認してください。

## 14. 微細構造リソース

`microstructure/` には、eFlesh の微細構造を生成して印刷するワークフローが含まれています。`cut-cell.ipynb` と `regular.ipynb` は、Linux 上でビルドされた C++/CGAL/Eigen ツールに依存します。磁石用ポケットの追加には Blender または TinkerCAD を使用し、TPU 95A での印刷には OrcaSlicer を使用します。アップストリームプロジェクトが別途提供している公式の STL ダウンロードは、このソースツリーには含まれておらず、現在の eFlesh 製品の構造と一致することは保証されていません。

## 完了チェック

- [ ] 日常的なストリーミングと推論に Blender が不要であることを確認している
- [ ] 入力と出力に応じて構造スクリプトを選択できる
- [ ] これらの形状が、印刷前に確認が必要な構造プロトタイプであることを理解している

## 次のステップ

- 次のチュートリアル：[ステップ 14：トラブルシューティングとコマンドリファレンス](14_troubleshooting_reference.md)
- 前のチュートリアル：[ステップ 12：アップストリームの滑り学習と VisuoSkin 研究コードを理解する](12_upstream_research.md)
