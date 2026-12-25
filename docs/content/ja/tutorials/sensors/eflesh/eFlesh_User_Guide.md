---
title: "eFlesh ユーザーガイド"
description: "オープンソースの eFlesh 磁気触覚センシング手法をローカルに実装したプロジェクトです。本ガイドでは、配線、ファームウェアの書き込み、データの記録、キャリブレーション、モデル出力、滑り通知を、お客様と一般ユーザー向けに説明します。"
---

# eFlesh ユーザーガイド

公式 QT Py/SAMD21 ルートとローカル ESP32-S3 Super Mini ルート

> ステップ形式のチュートリアル：[順序付きチュートリアル一覧](tutorials/README.md)

このプロジェクトは、オープンソースの **eFlesh** 磁気触覚センシング手法をローカルに実装したものです。本ガイドは、お客様と一般ユーザーを対象に、配線、ファームウェアの書き込み、データの記録、キャリブレーション、モデル出力、滑り通知について説明します。eFlesh の原著者、論文、ライセンス、ファイル名のクレジットは、原典のとおり保持しています。

## 1. 機能と適用範囲

| 機能 | 実行方法 | 用途 |
|---|---|---|
| ESP32-S3 コントローラールート | `esp32s3_supermini` | 本製品に付属するローカルルート。100 Hz の固定レートで記録します |
| 公式 QT Py ルート | `qt_py_samd21` | Adafruit QT Py SAMD21 または公式サポート対象の Trinket M0 向け。公式の USB シリアルパスとタイミングを使用します |
| 磁気信号の読み取り | `check_eflesh_stream.py` | 5 個の MLX90393 を読み取り、15 軸分の磁気データと 5 個の温度フィールドを出力します |
| CSV 記録 | `capture_tactile.py` | 受信時刻、ラベル、軸データ、ノイズ統計を保存します |
| リアルタイム可視化 | `visualizer/viz_eflesh.py` | 5 か所のセンサー位置における磁気変化を表示し、ベースラインの再取得に対応します |
| 無負荷キャリブレーション | `calibrate_eflesh.py` | 現在のチャネルマッピングを保持したまま、無負荷ベースラインを更新します |
| 法線応答 | `run_characterization.py --model normal` | 押下に対する相対的な法線応答を表示します。ニュートンやグラムの値ではありません |
| 空間応答 | `run_characterization.py --model spatial` | 研究用の観察専用です。位置決め、距離測定、キャリブレーション済み座標には使用できません |
| 滑り通知 | `run_slip.py` | 機械的な外乱に対する PC 側の警告を表示します。強い押下でも発生することがあります。実際の滑りを証明するものではなく、グリッパーを直接制御してはいけません |
| せん断力機能 | 公式の学習手順 | 公式モデルは 30 次元の入力が必要で、1 枚の 5X ボードから直接実行できません |
| モデルの学習 | `characterization/train.py` | 開発者向け。法線、空間、せん断モデルを再学習します |
| 構造ツール | `scripts/make_*.py` | 開発者向け。Blender が必要で、磁石用ポケット、ベース、分割パーツ、SO-101 用部品を生成します |
| 微細構造リソース | `microstructure/` | 微細構造の生成と印刷のためのアップストリーム開発リソース |

法線応答と空間応答は、物理単位に換算されていないモデル出力値です。製品で使用する際は、相対変化と本マニュアルの運用ガイダンスを基準にしてください。

## 2. システム構成

```text
contact or deformation
→ TPU 95A structure and four encapsulated N52 magnets
→ 5X magnetic sensor PCB with five MLX90393 devices
→ ESP32-S3 or official QT Py SAMD21
→ serial data at 115200 baud
→ PC application
```

各フレームには、`float32` のグループが 5 組（`t, x, y, z`）含まれます。`t` はチップ温度、`x/y/z` は磁気の各軸成分です。ホスト側のモデルは 15 軸分の磁気データを使用し、温度は使用しません。

## 3. PC 環境

Windows に対応しています。Python 3.10 を推奨します。次のパッケージをインストールしてください。

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

ファームウェアのビルドには PlatformIO 6 が必要です。PlatformIO は初回ビルド時に必要なプラットフォーム、フレームワーク、コンパイラをダウンロードします。Blender スクリプトには別途 Blender のインストールが必要で、Blender の Python 環境で実行します。

## 4. ハードウェアの接続

以下のコマンドでは、`COMx` はデバイスマネージャーに表示される実際のシリアルポート（例：`COM3`）のプレースホルダーです。付属の設定では `port: null` を使用しており、特定のコンピューターのポートを事前に選択することはありません。

### 4.1 ESP32-S3 Super Mini

Arduino の `esp32s3` バリアントのデフォルト I²C ピンを使用します。

| 5X PCB J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **3.3 V 専用。5 V は絶対に使用しないこと** |
| SDA | GPIO8 |
| SCL | GPIO9 |

電線の色に頼らず、信号名とピンの順序を確認してください。付属のファームウェアはネイティブ USB 経由で通信し、デバイス ID は `VID:PID=303A:1001` です。5X PCB を交換する前に電源を切ってください。

### 4.2 公式 QT Py SAMD21

Adafruit QT Py SAMD21（製品番号 4600）または Trinket M0 を使用します。5X PCB とボードを Qwiic/STEMMA ケーブルで接続し、ボードと PC を USB-C で接続します。このルートでは、ファームウェアが公式の `SERIAL_PORT_USBVIRTUAL` パスを自動的に使用します。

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

## 6. データの読み取りとリアルタイム可視化

プロジェクトのルートで実行してください。

```powershell
cd eFlesh

# Check data reading
python scripts\check_eflesh_stream.py --port COMx --seconds 5

# Open live visualization
python visualizer\viz_eflesh.py --port COMx
```

読み取りツールは、ポート、フレームレート、値の範囲、S0〜S4 の温度と X/Y/Z の平均値を表示します。正常な ESP32-S3 のストリームは約 100 Hz で、5 個のセンサーすべてが、長時間ゼロが続いたり、同じ異常値が出続けたりせず、正常な値を出力するはずです。

可視化ウィンドウには、5 か所のセンサー位置の磁気変化が表示されます。緑の線は XY の変化、赤い丸は Z の変化を示し、全体の変化が小さい場合は `No Contact` と表示されます。ウィンドウをクリックするか `B` キーを押して、新しいベースラインを取得します。プログラムを停止するには、ウィンドウを閉じてください。可視化ツールを起動する前に、シリアルポートを使用している他のソフトウェアを終了してください。

## 7. CSV データの記録

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

列は `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z` です。`time` は PC がフレームを受信した時刻を記録します。

終了時に、プログラムはフレーム数、レート、計測時間を報告し、各軸の開始時の平均、終了時の平均、標準偏差を一覧表示します。これらの値を使用して、静止時のノイズとベースラインのドリフトを確認します。

## 8. キャリブレーションとハードウェアの交換

### 8.1 無負荷キャリブレーション

すべての接触を取り除き、アセンブリを静止させ、数分間ウォームアップしてから実行してください。

```powershell
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
```

`--no-suggest` は現在のチャネル順序と符号を維持し、ポート、無負荷ベースライン、キャリブレーション統計のみを更新します。PC のポートを変更したとき、構造部が安定した温度に達したとき、またはベースラインのドリフトを補正したときは、無負荷キャリブレーションを再実行してください。

### 8.2 マッピングとボードの交換

付属の `scripts/eflesh_runtime_config.json` には、組み立て済みユニットのチャネル順序、XYZ の符号、無負荷ベースラインがすでに含まれています。法線推論と空間推論は、この設定を直接使用します。

5X PCB を交換した場合や、PCB の向き、磁石の極性、配線順序、センサーアドレスの順序が変わった場合は、チャネルマッピングと押下方向を再度確認してください。新しいボードでの推論に古いボードの設定をそのまま使用しないでください。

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

## 9. 法線応答と空間応答

```powershell
# Run normal and spatial models until Ctrl+C
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25 --csv data\live_characterization.csv

# Run for 10 seconds
python scripts\run_characterization.py --port COMx --model both --seconds 10
```

法線モデルだけを実行するには、`--model both` を `--model normal` に変更します。空間モデルだけを実行するには、`--model spatial` を使用します。

プログラムは 15 軸分の磁気データを読み取り、設定された順序と符号を適用し、無負荷ベースラインを差し引いて、1 次元の法線応答または 3 次元の空間応答を出力します。モデルは PC で実行され、開発ボードは磁気信号を取得するだけです。

- **法線応答**：押下中に値が上昇し、離すと下降します。ニュートンやグラムに換算されません。押下方向と相対的な変化の判断に使用し、キャリブレーション済みの力値としては使用しないでください。
- **空間応答**：出力は研究用の観察を目的とした 3 軸 `x/y/z` の変化です。位置と数値の信頼できる対応関係は確立されていません。寸法測定、精密な位置決め、閉ループ制御には使用しないでください。

`--csv` を指定した場合、予測ファイルには時刻、マッピング済みの 15 個の差分、法線出力、空間 `x/y/z` が含まれます。

## 10. 滑り通知

```powershell
python scripts\run_slip.py --port COMx --seconds 10 --csv data\live_slip.csv
```

プログラムは 15 軸分の磁気データを読み取り、平滑化と時間窓を適用して、PC 側に滑り通知を出力します。警告が発生すると、端末に `SLIP ALARM` と表示され、結果が指定した CSV ファイルに記録されます。

使用上の注意：

- この機能は、接触状態の急激な変化を示します。物体が静止している場合や通常どおり保持されている場合、警告が鳴り続けることはないはずです。
- 強い押下、素早い解放、衝撃によっても警告が発生することがあります。警告は、目立った外乱が検出されたことを示すものですが、それだけで物体が滑っていることを証明するものではありません。
- プログラムはグリッパーへの接続や制御を行いません。警告を直接使ってグリッパーを開いたり、非常停止を作動させたり、別のアクチュエーターを駆動したりしないでください。
- 特定の把持タスクで使用するかどうかを判断する前に、実際の速度、力、接触材料の条件下で警告の挙動を観察してください。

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

## 12. アップストリームの研究および構造開発リソース

`slip_detection/` のロボットデモには、Stretch ロボット、カメラ、AnySkin/reskin サービス、`openteach`、その他の外部インフラが必要です。`visuoskin/` は独立した視触覚ポリシーの研究モジュールです。デフォルト構成では、4 つのカメラ視点、2 個の 15 次元触覚センサー、xArm のデモンストレーション、GPU が必要で、すぐに使用できるポリシーの重みは含まれていません。これらのリソースは開発者向けで、日常運用には含まれません。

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

## 16. 安全と制限事項

- VDD は **3.3 V 専用** とし、5 V は絶対に使用しないでください。
- N52 磁石は封入済みで、電源は不要です。分解、加熱、穴あけをしないでください。子供、磁気カード、医療用インプラント、磁界に影響されやすい機器から離してください。
- モーター、磁気エンコーダー、スピーカー、強い磁気を帯びた工具、強磁性材料は測定値に影響を与える可能性があります。
- 法線応答は、ニュートンやグラムでキャリブレーションされた値ではありません。空間応答は、位置決めや寸法測定の根拠にはなりません。滑りの警告だけでは実際の滑りを証明できないため、アクチュエーターの制御信号として使用してはいけません。
- オンボードでのモデル推論、オンボードの滑り警告、Wi-Fi/BLE によるデータ転送、グリッパー制御は提供されていません。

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

