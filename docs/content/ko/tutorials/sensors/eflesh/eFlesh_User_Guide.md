---
title: "eFlesh 사용자 가이드"
description: "이 프로젝트는 오픈소스 eFlesh 자기장 기반 촉각 감지 방식의 로컬 구현입니다. 이 가이드는 고객과 일반 사용자를 대상으로 배선, 펌웨어 플래시, 데이터 캡처, 보정, 모델 출력, 슬립 알림을 설명합니다."
---

# eFlesh 사용자 가이드

공식 QT Py/SAMD21 경로 및 로컬 ESP32-S3 Super Mini 경로

> 단계별 튜토리얼: [순서대로 보는 튜토리얼 목차](tutorials/README.md)

이 프로젝트는 오픈소스 **eFlesh** 자기장 기반 촉각 감지 방식의 로컬 구현입니다. 이 가이드는 고객과 일반 사용자를 대상으로 배선, 펌웨어 플래시, 데이터 캡처, 보정, 모델 출력, 슬립 알림을 설명합니다. 원본 eFlesh의 저자, 논문, 라이선스, 파일 이름은 그대로 유지됩니다.

## 1. 기능 및 적용 범위

| 기능 | 진입점 | 사용 방법 |
|---|---|---|
| ESP32-S3 컨트롤러 경로 | `esp32s3_supermini` | 제품과 함께 제공되는 로컬 경로, 100 Hz 고정 속도로 기록 |
| 공식 QT Py 경로 | `qt_py_samd21` | Adafruit QT Py SAMD21 또는 공식 지원 Trinket M0용, 공식 USB 시리얼 경로와 타이밍 사용 |
| 자기 신호 읽기 | `check_eflesh_stream.py` | MLX90393 5개를 읽고 15개 자기 축과 5개 온도 필드를 출력 |
| CSV 캡처 | `capture_tactile.py` | 수신 시간, 레이블, 축 데이터, 노이즈 통계를 저장 |
| 실시간 시각화 | `visualizer/viz_eflesh.py` | 5개 센서 위치의 자기장 변화를 표시하고 기준값 재설정 지원 |
| 무부하 보정 | `calibrate_eflesh.py` | 현재 채널 매핑을 유지하면서 무부하 기준값을 갱신 |
| 법선 응답 | `run_characterization.py --model normal` | 누름에 대한 상대 법선 응답을 표시, 뉴턴 또는 그램 값이 아님 |
| 공간 응답 | `run_characterization.py --model spatial` | 연구 관찰 전용이며 위치 파악, 거리 측정, 보정된 좌표에는 사용할 수 없음 |
| 슬립 알림 | `run_slip.py` | PC에서 기계적 교란 경보를 제공. 강한 누름에도 경보가 발생할 수 있음. 실제 슬립의 증거가 아니며 그리퍼를 직접 제어해서는 안 됨 |
| 전단력 기능 | 공식 학습 워크플로 | 공식 모델은 입력 30개가 필요하며 5X 보드 한 개로 직접 실행할 수 없음 |
| 모델 학습 | `characterization/train.py` | 개발자용. 법선·공간·전단 모델 재학습 |
| 구조 도구 | `scripts/make_*.py` | 개발자용, Blender 필요. 자석 포켓, 베이스, 분할 부품, SO-101 구성품 생성 |
| 미세 구조 리소스 | `microstructure/` | 미세 구조 생성 및 출력용 업스트림 개발 리소스 |

법선 및 공간 출력은 물리 측정 단위로 변환되지 않은 모델 값입니다. 제품 사용 시에는 상대적 변화와 이 매뉴얼의 사용 지침을 기준으로 판단하세요.

## 2. 시스템 구성

```text
contact or deformation
→ TPU 95A structure and four encapsulated N52 magnets
→ 5X magnetic sensor PCB with five MLX90393 devices
→ ESP32-S3 or official QT Py SAMD21
→ serial data at 115200 baud
→ PC application
```

각 프레임에는 `float32` 그룹 5개가 있으며, 각 그룹은 `t, x, y, z`입니다. `t`는 칩 온도이고 `x/y/z`는 자기 축입니다. 호스트 모델은 15개 자기 축을 사용하며 온도는 사용하지 않습니다.

## 3. PC 환경

Windows를 지원합니다. Python 3.10을 권장합니다. 다음을 설치하세요:

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

펌웨어 빌드에는 PlatformIO 6이 필요합니다. PlatformIO는 첫 빌드 시 필요한 플랫폼, 프레임워크, 컴파일러를 다운로드합니다. Blender 스크립트에는 별도의 Blender 설치가 필요하며 Blender의 Python 환경에서 실행합니다.

## 4. 하드웨어 연결

아래 명령에서 `COMx`는 장치 관리자에 표시되는 실제 시리얼 포트(예: `COM3`)를 나타내는 자리표시자입니다. 제공된 구성은 `port: null`을 사용하며 특정 컴퓨터의 포트를 미리 선택하지 않습니다.

### 4.1 ESP32-S3 Super Mini

Arduino `esp32s3` 변형의 기본 I²C 핀을 사용합니다:

| 5X PCB J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **3.3 V 전용, 5 V 연결 금지** |
| SDA | GPIO8 |
| SCL | GPIO9 |

와이어 색상에 의존하지 말고 신호 이름과 핀 순서를 확인하세요. 제공된 펌웨어는 장치 ID `VID:PID=303A:1001`로 네이티브 USB를 통해 통신합니다. 5X PCB를 교체하기 전에 전원을 끄세요.

### 4.2 공식 QT Py SAMD21

Adafruit QT Py SAMD21(제품 4600) 또는 Trinket M0를 사용합니다. Qwiic/STEMMA 케이블로 5X PCB를 보드에 연결하고 USB-C로 보드를 PC에 연결합니다. 이 경로에서 펌웨어는 공식 `SERIAL_PORT_USBVIRTUAL` 경로를 자동으로 사용합니다.

## 5. 빌드 및 플래시

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

두 보드는 같은 펌웨어 소스를 사용하며, 빌드 환경이 보드에 맞는 구현을 선택합니다.

ESP32-S3는 `boards/esp32s3_supermini.json`을 사용하며, 4 MB 플래시와 `default.csv` 파티션으로 구성됩니다. 프로젝트에 포함된 `esp32s3_supermini` 환경을 사용하세요. 범용 8 MB 또는 PSRAM 없는 구성으로 대체하지 마세요.

플래시가 끝나면 두 경로 모두 115200 baud를 사용합니다. ESP32-S3는 약 100 Hz로 출력합니다. 공식 QT Py 경로는 원래 타이밍을 유지합니다.

## 6. 데이터 읽기 및 실시간 시각화

프로젝트 루트에서 실행합니다:

```powershell
cd eFlesh

# Check data reading
python scripts\check_eflesh_stream.py --port COMx --seconds 5

# Open live visualization
python visualizer\viz_eflesh.py --port COMx
```

읽기 프로그램은 포트, 프레임 속도, 값 범위, S0–S4의 온도 및 X/Y/Z 평균값을 표시합니다. 정상적인 ESP32-S3 스트림은 약 100 Hz이며, 5개 센서 모두 0이 길게 이어지거나 비정상 값이 고정되지 않고 정상 값을 보고해야 합니다.

시각화 창은 5개 센서 위치의 자기장 변화를 표시합니다. 녹색 선은 XY 변화, 빨간색 원은 Z 변화를 나타내며, 전체 변화가 작으면 `No Contact`가 표시됩니다. 창을 클릭하거나 `B`를 눌러 새 기준값을 설정합니다. 프로그램을 중지하려면 창을 닫습니다. 시각화 프로그램을 시작하기 전에 시리얼 포트를 사용 중인 다른 소프트웨어를 닫으세요.

## 7. CSV 데이터 캡처

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

열은 `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`입니다. `time`은 PC가 프레임을 수신한 시각을 기록합니다.

프로그램은 종료 시 프레임 수, 속도, 지속 시간을 보고하고 각 축의 시작 평균값, 끝 평균값, 표준편차를 나열합니다. 이 값으로 정지 상태 노이즈와 기준값 드리프트를 확인하세요.

## 8. 보정 및 하드웨어 교체

### 8.1 무부하 보정

모든 접촉을 제거하고 조립품을 움직이지 않은 채 몇 분 동안 예열한 뒤 실행하세요:

```powershell
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
```

`--no-suggest`는 현재 채널 순서와 부호를 유지하고 포트, 무부하 기준값, 보정 통계만 갱신합니다. PC 포트를 바꿨거나, 구조물이 안정된 온도에 도달했거나, 기준값 드리프트를 보정했다면 무부하 보정을 다시 실행하세요.

### 8.2 매핑 및 보드 교체

제공된 `scripts/eflesh_runtime_config.json`에는 조립된 유닛의 채널 순서, XYZ 부호, 무부하 기준값이 이미 포함되어 있습니다. 법선 및 공간 추론은 이 구성을 그대로 사용합니다.

5X PCB를 교체하거나 PCB 방향, 자석 극성, 배선 순서, 센서 주소 순서가 바뀌면 채널 매핑과 누름 방향을 다시 확인하세요. 이전 보드의 구성을 새 보드의 추론에 그대로 사용하지 마세요.

### 8.3 서로 다른 5X 보드의 제로 자기장 데이터 비교

두 보드를 비교하려면 각 보드의 스냅샷을 따로 저장하되, 활성 런타임 구성은 그대로 두세요:

```powershell
# Save a snapshot after empty-load calibration
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# Power off, swap boards, power on, and warm up; save the new board to a separate snapshot
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# Compare zero-field data
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

결과에는 센서별 제로 자기장 오프셋, 노이즈, 온도, 상관관계가 나열됩니다. 이 도구는 무부하 데이터만 비교하며 누름 방향을 판별하지 않습니다. 새 보드로 추론하기 전에 다시 보정하고 방향 매핑을 확인하세요.

## 9. 법선 및 공간 응답

```powershell
# Run normal and spatial models until Ctrl+C
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25 --csv data\live_characterization.csv

# Run for 10 seconds
python scripts\run_characterization.py --port COMx --model both --seconds 10
```

법선 모델만 실행하려면 `--model both`를 `--model normal`로 바꾸세요. 공간 모델만 실행하려면 `--model spatial`을 사용하세요.

프로그램은 15개 자기 축을 읽어 구성된 순서와 부호를 적용하고 무부하 기준값을 뺀 뒤, 1차원 법선 응답 또는 3차원 공간 응답을 출력합니다. 모델은 PC에서 실행되며 개발 보드는 자기 신호만 수집합니다.

- **법선 응답**: 값은 누르는 동안 상승하고 놓으면 하강합니다. 뉴턴이나 그램으로 변환되지 않습니다. 보정된 힘 값이 아니라 누름 방향과 상대적 변화를 판단하는 데 사용하세요.
- **공간 응답**: 출력은 연구 관찰용 3축 `x/y/z` 변화입니다. 위치와 수치 간의 신뢰할 수 있는 매핑은 확립되어 있지 않습니다. 치수 측정, 정밀 위치 파악, 폐루프 제어에 사용하지 마세요.

`--csv`를 지정하면 예측 파일에 시간, 매핑된 15개 변화량, 법선 출력, 공간 `x/y/z`가 포함됩니다.

## 10. 슬립 알림

```powershell
python scripts\run_slip.py --port COMx --seconds 10 --csv data\live_slip.csv
```

프로그램은 15개 자기 축을 읽어 평활화와 시간 창을 적용하고 PC에서 슬립 알림을 표시합니다. 경보가 발생하면 터미널에 `SLIP ALARM`이 출력되고 지정된 CSV 파일에 결과가 기록됩니다.

사용 방법:

- 이 기능은 접촉 상태의 급격한 변화를 나타냅니다. 물체가 정지해 있거나 정상적으로 잡혀 있을 때는 계속 경보가 발생하지 않아야 합니다.
- 강한 누름, 빠른 해제, 충격도 경보를 유발할 수 있습니다. 경보는 눈에 띄는 교란이 감지되었다는 뜻일 뿐, 그 자체로 물체가 미끄러지고 있다는 증거가 되지는 않습니다.
- 이 프로그램은 그리퍼에 연결하거나 그리퍼를 제어하지 않습니다. 이 경보를 그리퍼를 열거나 비상 정지를 작동시키거나 다른 액추에이터를 구동하는 데 사용하지 마세요.
- 특정 파지 작업에 사용하려면 실제 속도, 힘, 접촉 재질 조건에서 경보 동작을 관찰한 뒤 사용 여부를 결정하세요.

## 11. 모델 학습(개발자용)

모델 학습은 일상적인 사용에는 필요하지 않습니다. 사용자 지정 데이터로 재학습하려면 `characterization/train.py`를 사용하세요. 먼저 `artifacts` 디렉터리에 있는 기존 가중치를 백업하세요.

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

학습 스크립트는 `states.csv`와 `sensor_post_baselines.csv`를 읽고 `eflesh_<mode>_mlp128.pt`를 저장합니다.

- `normal`은 입력 15개를 사용해 상대 법선 응답을 출력합니다.
- `spatial`은 입력 15개를 사용해 연구용 3축 공간 응답을 출력합니다.
- `shear`의 공식 데이터는 입력 30개를 사용합니다. 5X 보드 한 개로는 공식 전단 모델을 직접 학습하거나 실행할 수 없으며, 촉각 입력 2개 또는 수정된 모델 구조가 필요합니다.

## 12. 업스트림 연구 및 구조 개발 리소스

`slip_detection/`의 로봇 데모에는 Stretch 로봇, 카메라, AnySkin/reskin 서비스, `openteach`, 기타 외부 인프라가 필요합니다. `visuoskin/`은 별도의 시각촉각 정책 연구 모듈입니다. 기본 구성에는 카메라 뷰 4개, 15차원 촉각 센서 2개, xArm 시연, GPU가 필요하며, 바로 사용할 수 있는 정책 가중치는 포함되어 있지 않습니다. 이 리소스는 개발자용이며 일상 운영에는 포함되지 않습니다.

## 13. Blender 구조 도구(개발자용)

일상적인 데이터 수집, 추론, 슬립 알림에는 Blender가 필요하지 않습니다. 다음 스크립트는 구조를 수정하고 조립 형상을 확인하는 데 쓰이며, Blender가 필요합니다. `lattice.obj`는 실제 격자 OBJ를 나타내는 자리표시자이고, `out\...`은 예시 출력 디렉터리입니다.

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py`: 자석 포켓 4개, 베이스, PCB 슬롯을 만들고 STL, Blend, 미리보기를 내보냅니다. `--pouch-z`, `--slot-width`, `--slot-depth`로 구조를 조정합니다.
- `make_split_parts.py`: 상부 격자, 하단 트레이, 케이블 노치, 단면 미리보기를 만듭니다.
- `make_so101_pad.py`, `make_so101_jaw.py`, `make_so101_adapter.py`: SO-101 패드, 턱, 어댑터 플레이트를 만듭니다.
- `render_preview.py`: 기존 구조 모델에서 미리보기를 렌더링합니다.
- `check_axes.py`, `check_slot.py`, `check_split.py`: 가져오기 방향, PCB 슬롯, 하단 트레이, 케이블 노치, 분할 부품의 끼워맞춤을 확인합니다.

이 스크립트들은 구조 프로토타입을 생성합니다. 출력하기 전에 슬라이서 소프트웨어에서 얇은 벽, 오버행, 서포트, 자석 극성, PCB 조립 공차를 확인하세요.

## 14. 미세 구조 리소스

`microstructure/`에는 eFlesh 미세 구조 생성 및 출력 워크플로가 포함되어 있습니다. `cut-cell.ipynb`와 `regular.ipynb`는 Linux에서 빌드한 C++/CGAL/Eigen 도구에 의존합니다. 자석 포켓을 추가할 때는 Blender 또는 TinkerCAD를 사용하고, 출력에는 TPU 95A와 OrcaSlicer를 사용합니다. 업스트림 프로젝트에서 별도로 제공하는 공식 STL 다운로드는 이 소스 트리에 포함되지 않으며, 현재 eFlesh 제품 구조와 일치한다고 보장되지 않습니다.

## 15. 자주 발생하는 문제

| 증상 | 확인 및 조치 |
|---|---|
| COM 포트 없음 | 데이터 케이블과 USB 모드를 확인하세요. Windows 장치 관리자에 USB 시리얼 장치(`303A:1001`)가 표시되어야 합니다. 칩 확인은 `esptool chip_id`로 읽기만 하면 됩니다. |
| 포트는 있지만 데이터가 수신되지 않음 | 다른 소프트웨어가 포트를 사용 중이 아닌지, 이 프로젝트의 펌웨어가 플래시되어 있는지 확인하세요. ESP32-S3의 경우 USB CDC On Boot 또는 올바른 UART를 사용하세요. |
| 프레임 속도가 100 Hz가 아님 | ESP32-S3가 `esp32s3_supermini` 환경과 프로젝트에 포함된 보드 정의를 사용하는지 확인하세요. |
| 일부 채널이 계속 0이거나 모두 비정상으로 보임 | 전원을 끄고 3.3 V, GND, SDA/SCL, 커넥터, 센서 연결을 확인하세요. |
| 노이즈 또는 기준값이 서서히 드리프트됨 | 몇 분 동안 예열한 뒤 조립품을 무부하 상태로 가만히 둔 후 다시 보정하세요. 사용 중에는 손, 강자성 물체, 강력한 자성 공구를 멀리하세요. |
| 법선 또는 공간 방향이 잘못된 것으로 보임 | `scripts/eflesh_runtime_config.json`의 순서와 부호를 확인하세요. PCB 방향, 자석 극성, 배선 순서가 바뀌지 않았는지 확인하세요. |
| 무부하 상태에서 법선 출력이 약간 음수로 표시됨 | 모델에는 무부하 오프셋이 있습니다. 무부하 상태에서 안정될 때 다시 보정하세요. 이 출력은 보정된 힘 값이 아닙니다. |
| 공간 출력이 급격하게 변함 | 입력이 공간 모델의 적합한 범위를 벗어났습니다. 누르는 힘을 줄이세요. 공간 출력은 연구 관찰 전용입니다. |
| 정지 상태 또는 강한 누름 중에 슬립 알림이 나타남 | 정지 상태에서는 먼저 연결과 기준값을 확인하세요. 강한 누름 중에 나타나는 경보는 교란 알림이며 실제 슬립을 증명하지 않습니다. |

## 16. 안전 및 한계

- VDD는 **3.3 V에만** 연결하고 절대 5 V에 연결하지 마세요.
- N52 자석은 캡슐화되어 있으며 전원이 필요 없습니다. 분해하거나 가열하거나 구멍을 뚫지 마세요. 어린이, 마그네틱 카드, 의료용 임플란트, 자기장에 민감한 장치에서 멀리 두세요.
- 모터, 자기식 엔코더, 스피커, 강력한 자성 공구, 강자성 물질은 측정값에 영향을 줄 수 있습니다.
- 법선 응답은 뉴턴 또는 그램으로 보정된 값이 아닙니다. 공간 응답은 위치 결정이나 치수 측정의 근거가 될 수 없습니다. 슬립 경보만으로는 실제 슬립을 증명할 수 없으며 액추에이터 제어 신호로 사용해서는 안 됩니다.
- 온보드 모델 추론, 온보드 슬립 경보, Wi-Fi/BLE 데이터 전송, 그리퍼 제어는 제공되지 않습니다.

## 17. 명령 색인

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

이 저장소는 eFlesh의 로컬 엔지니어링 릴리스입니다. 업스트림 eFlesh 논문, 코드, 라이선스, 원래 모델 파일 이름의 출처 표기는 그대로 유지됩니다.
