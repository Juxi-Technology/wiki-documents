---
title: "14단계: 문제 해결 및 명령 참조"
description: "자주 발생하는 증상을 진단하고 각 단계의 명령을 한곳에서 찾아봅니다."
---

# 14단계: 문제 해결 및 명령 참조

> **목표**: 자주 발생하는 증상을 진단하고 각 단계의 명령을 한곳에서 찾아봅니다.
>
> **시작하기 전에**: 현재 단계까지 순서대로 완료한 뒤, 문제가 발생하면 해당 항목을 참고합니다.
>
> **완료 상태**: 펌웨어, 기준값, 모델 문제를 진단하기 전에 먼저 전원, 배선, 포트, 보드레이트를 확인합니다.

[튜토리얼 목차로 돌아가기](README.md)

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

## 완료 확인

- [ ] 시리얼 문제는 먼저 장치 관리자와 포트 점유 여부를 확인합니다
- [ ] 데이터 문제는 먼저 3.3 V, 배선, 센서 초기화를 확인합니다
- [ ] 복사한 명령의 COMx를 모두 실제 로컬 포트로 바꿨습니다

## 다음 단계

- 순서대로 진행하는 시리즈가 여기서 끝입니다. [튜토리얼 목차](README.md)로 돌아가거나 [문제 해결 및 명령](14_troubleshooting_reference.md)을 참고하세요.
- 이전 튜토리얼: [13단계: Blender 구조 도구 및 공식 미세 구조 리소스 사용](13_structure_and_microstructure.md)
