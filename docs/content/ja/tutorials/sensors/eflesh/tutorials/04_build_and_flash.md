---
title: "ステップ 04：両ルートのファームウェアをビルドして書き込む"
description: "ESP32-S3 と公式 QT Py/SAMD21 の両ルート向けに同じファームウェアをビルドし、選択したボードに書き込みます。"
---

# ステップ 04：両ルートのファームウェアをビルドして書き込む

> **目標**：ESP32-S3 と公式 QT Py/SAMD21 の両ルート向けに同じファームウェアをビルドし、選択したボードに書き込む。
>
> **前提条件**：ステップ 03 を完了していること。PlatformIO と必要なボードサポートが利用可能で、実際のローカルポートを特定している。
>
> **完了条件**：対象環境のビルドと選択したボードへの書き込みが完了し、シリアル通信のボーレートが 115200 ボーである。

[チュートリアル一覧に戻る](README.md)

## 5. ビルドと書き込み

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

どちらのボードも同じファームウェアソースを使用します。ビルド環境が対応する実装を選択します。

ESP32-S3 では `boards/esp32s3_supermini.json` を使用し、4 MB のフラッシュと `default.csv` パーティションを使用します。プロジェクトに付属する `esp32s3_supermini` 環境を使用してください。汎用の 8 MB 構成や PSRAM なしの構成に置き換えないでください。

書き込み後、どちらのルートも 115200 ボーで通信します。ESP32-S3 は約 100 Hz で出力します。公式 QT Py ルートは元のタイミングを維持します。

## 完了チェック

- [ ] ESP32-S3 環境がビルドされる
- [ ] 公式 QT Py/SAMD21 環境がビルドされる
- [ ] 対象のルートに書き込まれている

## 次のステップ

- 次のチュートリアル：[ステップ 05：最初のストリームとリアルタイム可視化を確認する](05_stream_and_visualize.md)
- 前のチュートリアル：[ステップ 03：ハードウェアを接続する（ESP32-S3 と公式 QT Py/SAMD21 ルート）](03_hardware_connections.md)
