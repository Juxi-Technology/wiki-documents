---
title: "01단계: eFlesh 시스템 및 사용 범위 이해"
description: "시스템의 신호 체인, 기능 진입점, 사용 범위를 이해합니다."
---

# 01단계: eFlesh 시스템 및 사용 범위 이해

> **목표**: 시스템의 신호 체인, 기능 진입점, 사용 범위를 이해합니다.
>
> **시작하기 전에**: 없음. 이 단계를 먼저 읽으세요. 하드웨어 연결은 필요하지 않습니다.
>
> **완료 상태**: 자기 센서에서 PC까지 신호가 어떻게 전달되는지 설명하고 각 기능의 목적과 한계를 이해합니다.

[튜토리얼 목차로 돌아가기](README.md)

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

## 완료 확인

- [ ] ESP32-S3와 공식 QT Py/SAMD21의 두 컨트롤러 경로를 파악했습니다
- [ ] 5X PCB에서 호스트 프로그램까지 15개 자기 축이 전달되는 경로를 이해했습니다
- [ ] 각 기능의 목적과 출력 한계를 이해했습니다

## 다음 단계

- 다음 튜토리얼: [02단계: 실행 환경 및 안전 경계 준비](02_environment_and_safety.md)
