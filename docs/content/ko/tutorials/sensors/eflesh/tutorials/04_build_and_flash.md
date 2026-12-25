---
title: "04단계: 두 경로용 펌웨어 빌드 및 플래시"
description: "ESP32-S3와 공식 QT Py/SAMD21 경로 모두에 같은 펌웨어를 빌드한 뒤 선택한 보드를 플래시합니다."
---

# 04단계: 두 경로용 펌웨어 빌드 및 플래시

> **목표**: ESP32-S3와 공식 QT Py/SAMD21 경로 모두에 같은 펌웨어를 빌드한 뒤 선택한 보드를 플래시합니다.
>
> **시작하기 전에**: 03단계를 완료합니다. PlatformIO와 필요한 보드 지원이 준비되어 있어야 하며, 실제 로컬 포트를 파악해야 합니다.
>
> **완료 상태**: 대상 환경의 빌드가 완료되고 선택한 보드가 플래시되었으며, 시리얼 프로토콜은 115200 baud입니다.

[튜토리얼 목차로 돌아가기](README.md)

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

## 완료 확인

- [ ] ESP32-S3 환경이 빌드됩니다
- [ ] 공식 QT Py/SAMD21 환경이 빌드됩니다
- [ ] 의도한 경로가 플래시되었습니다

## 다음 단계

- 다음 튜토리얼: [05단계: 첫 스트림 및 실시간 시각화 확인](05_stream_and_visualize.md)
- 이전 튜토리얼: [03단계: 하드웨어 연결(ESP32-S3 및 공식 QT Py/SAMD21 경로)](03_hardware_connections.md)
