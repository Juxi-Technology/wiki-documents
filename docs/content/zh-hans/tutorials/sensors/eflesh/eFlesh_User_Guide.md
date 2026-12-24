---
title: "eFlesh 使用教程"
description: "本工程基于公开的 eFlesh 磁感应方案，面向客户和日常使用者，说明接线、固件烧录、数据采集、校准、模型推理和滑移提示的操作方法及使用范围。"
---

# eFlesh 使用教程

官方 QT Py/SAMD21 路线与本地 ESP32-S3 Super Mini 路线

> 分步学习入口：[按顺序教程目录](tutorials/README.md)

本工程基于公开的 **eFlesh** 磁感应方案，面向客户和日常使用者，说明接线、固件烧录、数据采集、校准、模型推理和滑移提示的操作方法及使用范围。原 eFlesh 的作者、论文、许可证和原始文件名继续保留。

## 1. 功能与适用范围

| 功能 | 入口 | 使用说明 |
|---|---|---|
| ESP32-S3 主控路线 | `esp32s3_supermini` | 当前配套使用的本地路线，固定 100 Hz 采集 |
| 官方 QT Py 路线 | `qt_py_samd21` | 用于 Adafruit QT Py SAMD21 或官方支持的 Trinket M0，保留官方 USB 串口和时序 |
| 磁信号读取 | `check_eflesh_stream.py` | 读取 5 颗 MLX90393，输出 15 个磁轴和 5 个温度字段 |
| CSV 采集 | `capture_tactile.py` | 保存接收时间、标签、各轴数据和噪声统计 |
| 实时可视化 | `visualizer/viz_eflesh.py` | 在 5 个传感器位置显示磁场变化，支持重新归零 |
| 空载校准 | `calibrate_eflesh.py` | 更新零载基线，保留当前通道映射 |
| 法向响应 | `run_characterization.py --model normal` | 输出按压引起的相对法向响应，不作为牛顿值或克数使用 |
| 空间位置响应 | `run_characterization.py --model spatial` | 仅供研究观察，不作为定位、测距或标定坐标使用 |
| 滑移提示 | `run_slip.py` | 对机械扰动给出电脑端提示。强按压等动作也可能触发报警，不能作为真实滑移的确判，也不能直接控制夹爪 |
| 切向力功能 | 官方训练流程 | 官方模型需要 30 维输入，单块 5X 板不能直接使用 |
| 模型训练 | `characterization/train.py` | 开发用途，可重训 normal、spatial、shear 模型 |
| 结构开发工具 | `scripts/make_*.py` | 开发用途，需要 Blender，可生成磁袋、底座、分体件和 SO-101 零件 |
| 微结构资源 | `microstructure/` | 上游开发资源，包含微结构生成和打印流程 |

法向响应、空间位置响应均为未换算为物理计量单位的模型输出。商品使用请以本教程说明的相对变化和操作范围为限。

## 2. 系统组成

```text
接触或形变
→ TPU 95A 结构件和 4 颗封装 N52 磁铁
→ 5X 磁传感 PCB（5 颗 MLX90393）
→ ESP32-S3 或官方 QT Py SAMD21
→ 115200 baud 串口数据
→ 电脑端程序
```

每帧包含 5 组 `float32`，每组为 `t, x, y, z`。`t` 是芯片温度，`x/y/z` 是磁轴。主机端模型使用 15 个磁轴，不使用温度。

## 3. 电脑端环境

支持 Windows 主机。推荐 Python 3.10，并安装：

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

固件编译需要 PlatformIO 6。PlatformIO 首次编译时会下载对应平台、框架和编译器。Blender 脚本需要单独安装 Blender，并在 Blender 的 Python 环境中运行。

## 4. 硬件连接

教程命令中的 `COMx` 是串口占位符。运行前请替换为设备管理器显示的实际端口，例如 `COM3`。随附配置的 `port` 为 `null`，不会预设某台电脑的端口。

### 4.1 ESP32-S3 Super Mini

使用 Arduino `esp32s3` 变体的默认 I²C 引脚：

| 5X PCB J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **3.3 V，禁止接 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

接线时核对信号名称和线序，不要只凭线色。配套固件通过原生 USB 与电脑通信，设备 ID 为 `VID:PID=303A:1001`。更换 5X PCB 前先断电。

### 4.2 官方 QT Py SAMD21

使用 Adafruit QT Py SAMD21（产品 4600）或 Trinket M0。用 Qwiic/STEMMA 线连接 5X PCB 和开发板，用 USB-C 线连接电脑。选择该路线时，固件自动使用官方的 `SERIAL_PORT_USBVIRTUAL` 串口路径。

## 5. 编译与烧录

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# ESP32-S3 编译
pio run -e esp32s3_supermini

# ESP32-S3 烧录；替换为实际端口
pio run -e esp32s3_supermini -t upload --upload-port COMx

# 官方 QT Py SAMD21 编译
pio run -e qt_py_samd21
```

两块开发板共用同一份固件源码，由编译环境自动选择对应实现。

ESP32-S3 使用 `boards/esp32s3_supermini.json`，配置为 4 MB Flash 和 `default.csv` 分区。请使用工程中的 `esp32s3_supermini` 环境，不要换成 8 MB 或无 PSRAM 的通用配置。

烧录完成后，串口速率统一为 115200 baud。ESP32-S3 正常输出约为 100 Hz；官方 QT Py 路线保持官方原始时序。

## 6. 读取数据与实时可视化

在工程根目录运行：

```powershell
cd eFlesh

# 检查数据读取
python scripts\check_eflesh_stream.py --port COMx --seconds 5

# 打开实时可视化
python visualizer\viz_eflesh.py --port COMx
```

读流工具会显示端口、帧率、数值范围以及 S0–S4 的温度和三轴均值。ESP32-S3 正常读数约为 100 Hz，5 颗传感器都应有正常数据，不应长期为零或出现固定异常值。

可视化窗口在 5 个传感器位置显示磁场变化：绿色线段表示 XY 方向变化，红色圆表示 Z 方向变化；变化较小时显示 `No Contact`。点击窗口或按 `B` 可重新采集基线，关闭窗口后程序停止。使用前请关闭占用串口的其他软件。

## 7. 采集 CSV 数据

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

列依次为 `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`。`time` 是电脑接收到该帧的时间。

采集结束后，程序输出帧数、帧率和时长，并列出每颗传感器各轴的起始均值、结束均值和标准差，可用于查看静止噪声和基线漂移。

## 8. 校准与更换硬件

### 8.1 空载校准

移除全部接触，保持结构静止，建议预热几分钟后运行：

```powershell
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
```

`--no-suggest` 会保留当前通道顺序和符号，只更新端口、零载基线和校准统计。更换电脑端口、结构温度稳定或基线漂移后，应重新执行空载校准。

### 8.2 映射与板卡更换

随附的 `scripts/eflesh_runtime_config.json` 已为配套总成设置好通道顺序、XYZ 符号和零载基线。直接运行法向或空间模型时，软件会按该配置处理数据。

如果更换 5X PCB，或改变了 PCB 朝向、磁体极性、线序、传感器地址顺序，需要重新确认通道映射和按压方向。旧板配置不能直接用于新板推理。

### 8.3 对比不同 5X 板的零场数据

需要对比两块板时，为每块板保存独立快照，避免覆盖正在使用的运行配置：

```powershell
# 当前板完成空载校准后保存快照
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# 断电换板，重新上电并预热，将新板保存到独立快照
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# 比较零场数据
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

对比结果包含各传感器的零场偏移、噪声、温度和相关性。该工具只比较空载数据，不判断按压方向。新板用于推理前仍需重新校准并确认方向映射。

## 9. 法向与空间位置响应

```powershell
# 同时运行法向和空间模型，按 Ctrl+C 结束
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25 --csv data\live_characterization.csv

# 固定运行 10 秒
python scripts\run_characterization.py --port COMx --model both --seconds 10
```

只运行法向模型时，将 `--model both` 改为 `--model normal`；只运行空间模型时改为 `--model spatial`。

程序读取 15 个磁轴，按配置重排并扣除零载基线后，输出一维法向响应或三维空间响应。模型在电脑端运行，开发板只负责采集磁信号。

- **法向响应**：按压时数值上升，释放后回落。输出没有换算成牛顿或克，请用于判断按压方向和相对变化，不要作为标称力值使用。
- **空间位置响应**：输出 `x/y/z` 三轴变化，适合研究观察，未建立可靠的位置到数值对应关系，请勿用于尺寸测量、精确定位或闭环控制。

勾选 `--csv` 时，预测文件包含时间、15 个映射后的差值、法向输出和空间 `x/y/z`。

## 10. 滑移提示

```powershell
python scripts\run_slip.py --port COMx --seconds 10 --csv data\live_slip.csv
```

程序读取 15 个磁轴，经平滑和时间窗计算后，在电脑端输出滑移提示。报警时终端会显示 `SLIP ALARM`，并将结果写入指定的 CSV 文件。

使用说明：

- 该功能用于提示接触状态发生了快速变化。静止或正常保持接触时通常不应持续报警。
- 强按压、快速松开或碰撞等动作也可能触发报警。报警只表示检测到明显扰动，不能单独证明物体正在打滑。
- 程序不会连接或控制夹爪。请勿把报警信号直接用于夹爪松开、急停或其他执行器动作。
- 用于具体抓取任务时，应在实际速度、力度和接触材料下观察报警表现，再决定是否采用该提示。

## 11. 模型训练（开发用途）

日常使用不需要训练模型。需要基于自有数据重训时，可使用 `characterization/train.py`。训练前请备份 `artifacts` 目录中的现有权重。

```powershell
# 在 eFlesh 根目录运行；结果写入对应数据集的 artifacts 目录
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

训练程序读取 `states.csv` 和 `sensor_post_baselines.csv`，保存 `eflesh_<mode>_mlp128.pt`。

- `normal` 模型使用 15 维输入，输出法向相对响应。
- `spatial` 模型使用 15 维输入，输出三维位置响应，仅供研究。
- `shear` 官方数据使用 30 维输入，单块 5X 不能直接训练或运行官方切向力模型，需要两路触觉输入或自行调整模型结构。

## 12. 上游研究与结构开发资源

`slip_detection/` 中的机器人演示需要 Stretch 机器人、相机、AnySkin/reskin 服务和 `openteach` 等外部环境。`visuoskin/` 是独立的视触觉策略研究模块，默认需要 4 路相机、两路 15 维触觉传感器、xArm 示教数据和 GPU，不包含可直接使用的策略权重。这些内容供开发人员参考，不属于日常操作步骤。

## 13. Blender 结构工具（开发用途）

日常采流、推理和滑移提示不需要 Blender。以下脚本用于修改结构和检查装配几何，需要安装 Blender。示例中的 `lattice.obj` 是输入占位名，请替换为实际的晶格 OBJ；`out\...` 是输出目录示例。

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py`：生成四磁铁袋、底座和 PCB 槽，导出 STL、Blend 和预览；`--pouch-z`、`--slot-width`、`--slot-depth` 等参数可调整结构。
- `make_split_parts.py`：生成上部点阵、底托、出线缺口和剖切预览。
- `make_so101_pad.py`、`make_so101_jaw.py`、`make_so101_adapter.py`：生成 SO-101 指垫、夹爪和转接板。
- `render_preview.py`：给已有结构模型生成预览图。
- `check_axes.py`、`check_slot.py`、`check_split.py`：检查导入朝向、PCB 槽、底托、出线缺口和分体配合。

脚本输出为结构原型。打印前请在切片软件中检查薄壁、悬垂、支撑、磁体极性和 PCB 装配公差。

## 14. 微结构资源

`microstructure/` 包含 eFlesh 的微结构生成与打印流程。`cut-cell.ipynb` 和 `regular.ipynb` 依赖 Linux 下编译的 C++/CGAL/Eigen 工具；Blender 或 TinkerCAD 用于添加磁袋，OrcaSlicer 和 TPU 95A 用于打印。官方页面另行提供的 STL 下载件不属于本工程源码，也不保证与当前 eFlesh 商品结构完全相同。

## 15. 常见问题

| 现象 | 检查与处理 |
|---|---|
| 找不到 COM 口 | 检查数据线和 USB 模式；Windows 设备管理器应显示 USB 串行设备 `303A:1001`；可用 `esptool chip_id` 只读查看芯片信息 |
| 端口存在但没有数据 | 确认端口未被其他软件占用，并已烧录本工程固件；ESP32-S3 使用 USB CDC On Boot 或正确 UART |
| 帧率不是 100 Hz | 确认 ESP32-S3 使用 `esp32s3_supermini` 环境和工程内板级配置 |
| 部分通道长期为零或全部异常 | 断电检查 3.3 V、GND、SDA/SCL、连接器和传感器连接状态 |
| 噪声或基线缓慢漂移 | 预热数分钟，空载静止后重新校准；使用时应远离手、铁磁物和强磁工具 |
| 法向或空间响应方向异常 | 核对 `scripts/eflesh_runtime_config.json` 的映射顺序和符号，确认 PCB 朝向、磁体极性和线序未变 |
| 法向空载时显示小幅负值 | 模型存在零载偏移，可在空载稳定后重新校准；该输出不是物理力值 |
| 空间输出大幅变化 | 输入超出空间模型适用区间，请减小按压力度；空间输出仅供研究观察 |
| 滑移提示在静止或强按压时出现 | 静止时先检查连接和基线；强按压时出现属于扰动提示，不能据此判断真实滑移 |

## 16. 安全与使用限制

- VDD 仅接 **3.3 V**，禁止接 5 V。
- N52 磁铁已封装且不需要供电。不要拆解、加热或刺穿；远离儿童、磁卡、医疗植入设备和磁场敏感器件。
- 电机、磁编码器、扬声器、强磁工具和铁磁材料可能干扰读数。
- 法向响应不是计量后的牛顿值或克数；空间响应不能作为定位或尺寸依据；滑移提示不能单独作为真实滑移判断或执行器控制信号。
- 当前不提供开发板端模型推理、板端滑移报警、Wi-Fi/BLE 数据传输和夹爪控制功能。

## 17. 命令索引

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

本仓库为 eFlesh 的本地工程版本，上游 eFlesh 的论文、代码、许可证和原始模型文件名按其来源保留。

