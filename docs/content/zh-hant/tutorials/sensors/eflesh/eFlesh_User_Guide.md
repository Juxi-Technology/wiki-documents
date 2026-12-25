---
title: "eFlesh 使用指南"
description: "本專案是開源 eFlesh 磁觸覺感測技術的本地實作。本指南適用於客戶與一般使用者，說明接線、韌體燒錄、資料擷取、校準、模型輸出與滑移通知。"
---

# eFlesh 使用指南

官方 QT Py/SAMD21 路線與本地 ESP32-S3 Super Mini 路線

> 逐步教學：[依序編排的教學索引](tutorials/README.md)

本專案是開源 **eFlesh** 磁觸覺感測技術的本地實作。本指南適用於客戶與一般使用者，說明接線、韌體燒錄、資料擷取、校準、模型輸出與滑移通知。原 eFlesh 作者、論文、授權與檔名均予保留。

## 1. 功能與範圍

| 功能 | 入口 | 用途 |
|---|---|---|
| ESP32-S3 控制器路線 | `esp32s3_supermini` | 產品隨附的本地路線；以固定 100 Hz 記錄 |
| 官方 QT Py 路線 | `qt_py_samd21` | 適用於 Adafruit QT Py SAMD21 或官方支援的 Trinket M0；採用官方 USB 序列埠路徑與時序 |
| 磁訊號讀取 | `check_eflesh_stream.py` | 讀取 5 顆 MLX90393，輸出 15 個磁軸與 5 個溫度欄位 |
| CSV 擷取 | `capture_tactile.py` | 儲存接收時間、標籤、各軸資料與雜訊統計 |
| 即時視覺化 | `visualizer/viz_eflesh.py` | 顯示 5 個感測器位置的磁場變化，並支援重新建立基線 |
| 空載校準 | `calibrate_eflesh.py` | 更新零負載基線，同時保留目前的通道對應 |
| 法向響應 | `run_characterization.py --model normal` | 顯示按壓時的相對法向響應；並非以牛頓或公克為單位的數值 |
| 空間響應 | `run_characterization.py --model spatial` | 僅供研究觀察；不可用於定位、距離量測，也不可當作經校準的座標 |
| 滑移通知 | `run_slip.py` | 針對機械擾動提供電腦端警報。大力按壓也可能觸發。這不能證明真的發生滑移，且不得直接控制夾爪 |
| 剪力功能 | 官方訓練流程 | 官方模型需要 30 個輸入，無法直接以一塊 5X 板執行 |
| 模型訓練 | `characterization/train.py` | 開發用途；重新訓練法向、空間或剪力模型 |
| 結構工具 | `scripts/make_*.py` | 開發用途；需要 Blender，可產生磁鐵槽、底座、分割件與 SO-101 零件 |
| 微結構資源 | `microstructure/` | 用於微結構生成與列印的上游開發資源 |

法向與空間輸出均為模型值，未換算為物理量測單位。使用產品時，請依相對變化與本指南的操作指引判斷。

## 2. 系統元件

```text
contact or deformation
→ TPU 95A structure and four encapsulated N52 magnets
→ 5X magnetic sensor PCB with five MLX90393 devices
→ ESP32-S3 or official QT Py SAMD21
→ serial data at 115200 baud
→ PC application
```

每個訊框包含 5 組 `float32`：`t, x, y, z`。`t` 是晶片溫度，`x/y/z` 是磁軸。主機端模型使用 15 個磁軸，不使用溫度。

## 3. 電腦端環境

支援 Windows。建議使用 Python 3.10。請安裝：

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

建置韌體需要 PlatformIO 6。PlatformIO 會在首次建置時下載所需的平台、框架與編譯器。Blender 指令碼需要另行安裝 Blender，並在 Blender 的 Python 環境中執行。

## 4. 硬體連接

在以下指令中，`COMx` 是佔位符，代表裝置管理員所顯示的實際序列埠，例如 `COM3`。隨附設定使用 `port: null`，不會為特定電腦預先選取連接埠。

### 4.1 ESP32-S3 Super Mini

使用 Arduino `esp32s3` 變體的預設 I²C 腳位：

| 5X PCB J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **僅限 3.3 V；絕不可接 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

請核對訊號名稱與腳位順序，不要只憑線色判斷。隨附韌體透過原生 USB 通訊，裝置 ID 為 `VID:PID=303A:1001`。更換 5X PCB 前，請先關閉電源。

### 4.2 官方 QT Py SAMD21

使用 Adafruit QT Py SAMD21（產品編號 4600）或 Trinket M0。以 Qwiic/STEMMA 連接線將 5X PCB 連接到開發板，並以 USB-C 將開發板連接到電腦。在此路線上，韌體會自動使用官方 `SERIAL_PORT_USBVIRTUAL` 路徑。

## 5. 建置與燒錄

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

兩款開發板使用相同的韌體原始碼；建置環境會選用對應的實作。

ESP32-S3 使用 `boards/esp32s3_supermini.json`，搭載 4 MB Flash 與 `default.csv` 分割區。請使用專案隨附的 `esp32s3_supermini` 環境，不要改用一般的 8 MB 或無 PSRAM 設定。

燒錄後，兩條路線皆使用 115200 baud。ESP32-S3 約以 100 Hz 輸出。官方 QT Py 路線維持其原始時序。

## 6. 資料讀取與即時視覺化

從專案根目錄執行：

```powershell
cd eFlesh

# Check data reading
python scripts\check_eflesh_stream.py --port COMx --seconds 5

# Open live visualization
python visualizer\viz_eflesh.py --port COMx
```

讀取程式會顯示連接埠、訊框速率、數值範圍，以及 S0–S4 的溫度與 X/Y/Z 平均值。正常的 ESP32-S3 串流約為 100 Hz，且 5 顆感測器都應回報正常數值，不應長時間為零或固定出現異常數值。

視覺化視窗會在 5 個感測器位置顯示磁場變化：綠色線條代表 XY 變化，紅色圓圈代表 Z 變化；總變化很小時會顯示 `No Contact`。按一下視窗或按 `B` 鍵，即可擷取新的基線。關閉視窗即可停止程式。啟動視覺化程式前，請先關閉其他正在使用序列埠的軟體。

## 7. 擷取 CSV 資料

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

欄位為 `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`。`time` 記錄電腦收到該訊框的時間。

程式結束時會回報訊框數、速率與持續時間，並列出各軸的起始平均、結束平均與標準差。可利用這些數值檢查靜置時的雜訊與基線漂移。

## 8. 校準與硬體替換

### 8.1 空載校準

執行前請確認組件未接觸任何物體、保持靜止，並先預熱數分鐘：

```powershell
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
```

`--no-suggest` 會保留目前的通道順序與正負號，只更新連接埠、零負載基線與校準統計資料。變更電腦連接埠、待結構達到穩定溫度，或修正基線漂移後，請重新執行空載校準。

### 8.2 對應設定與更換板卡

隨附的 `scripts/eflesh_runtime_config.json` 內含已組裝單元的通道順序、XYZ 正負號與零負載基線。法向與空間推論會直接使用此設定。

若更換 5X PCB，或 PCB 方向、磁鐵極性、接線順序、感測器位址順序有所改變，請重新確認通道對應與按壓方向。請勿直接將舊板卡的設定用於新板卡的推論。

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

## 10. 滑移通知

```powershell
python scripts\run_slip.py --port COMx --seconds 10 --csv data\live_slip.csv
```

本程式讀取 15 個磁軸，套用平滑處理與時間視窗，並發出電腦端滑移通知。警報觸發時，終端機會顯示 `SLIP ALARM`，並將結果記錄到指定的 CSV 檔。

使用方式：

- 此功能用於提示接觸狀態的快速變化。物件靜止或正常握持時，不應持續發出警報。
- 大力按壓、快速放開或撞擊也可能觸發警報。警報表示偵測到明顯的擾動，本身不能證明物件正在滑移。
- 本程式不會連線至夾爪，也不會控制夾爪。請勿直接依照警報開啟夾爪、觸發緊急停止或驅動其他致動器。
- 針對特定的抓取任務，請先在實際的速度、力量與接觸材質條件下觀察警報行為，再決定是否採用。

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

## 12. 上游研究與結構開發資源

`slip_detection/` 中的機器人示範需要 Stretch 機器人、相機、AnySkin/reskin 服務、`openteach` 及其他外部基礎設施。`visuoskin/` 是獨立的視覺觸覺策略研究模組。其預設設定需要 4 個相機視角、2 個 15 維觸覺感測器、xArm 示範與 GPU，且未包含可直接使用的策略權重。這些資源供開發者使用，不屬於日常操作的一部分。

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

## 15. 常見問題

| 症狀 | 檢查與處理 |
|---|---|
| 找不到 COM 埠 | 檢查資料線與 USB 模式。Windows 裝置管理員應顯示具有 `303A:1001` 的 USB 序列裝置。可使用 `esptool chip_id` 進行唯讀的晶片檢查。 |
| 連接埠存在但收不到資料 | 確認沒有其他軟體佔用該連接埠，且已燒錄本專案的韌體。若是 ESP32-S3，請使用 USB CDC On Boot 或正確的 UART。 |
| 訊框速率不是 100 Hz | 確認 ESP32-S3 使用 `esp32s3_supermini` 環境與專案隨附的開發板定義。 |
| 部分通道持續為零，或全部通道看起來都不正常 | 關閉電源，檢查 3.3 V、GND、SDA/SCL、連接器與感測器連線。 |
| 雜訊或基線緩慢漂移 | 預熱數分鐘，讓組件保持無負載且靜止，再重新校準。使用時，請避免手部、鐵磁性物體與強力磁性工具靠近組件。 |
| 法向或空間方向看起來有誤 | 檢查 `scripts/eflesh_runtime_config.json` 中的順序與正負號。確認 PCB 方向、磁鐵極性與接線順序沒有改變。 |
| 無負載時法向輸出略為負值 | 模型具有零負載偏移。請在無負載且穩定的狀態下重新校準。輸出並非經校準的力值。 |
| 空間輸出劇烈變化 | 輸入超出空間模型的適用範圍。請減輕按壓力道。空間輸出僅供研究觀察。 |
| 靜止或大力按壓時出現滑移通知 | 靜止時，請先檢查連線與基線。大力按壓時，警報屬於擾動通知，並不證明真的發生滑移。 |

## 16. 安全與限制

- VDD 僅可連接 **3.3 V**，絕不可接 5 V。
- N52 磁鐵已封裝，不需供電。請勿拆解、加熱或刺穿。請遠離兒童、磁性卡片、醫療植入物與對磁場敏感的裝置。
- 馬達、磁性編碼器、喇叭、強力磁性工具與鐵磁性材料都可能干擾讀值。
- 法向響應不是以牛頓或公克表示的校準數值。空間響應不能作為定位或尺寸量測的依據。單憑滑移警報不足以證明真的發生滑移，且不得用作致動器的控制訊號。
- 本產品不提供板載模型推論、板載滑移警報、Wi-Fi/BLE 資料傳輸與夾爪控制。

## 17. 指令索引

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

此儲存庫是 eFlesh 的本地工程版本。上游 eFlesh 的論文、程式碼、授權與原始模型檔名，均保留原始出處的署名。

