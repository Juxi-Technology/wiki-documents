---
title: "08단계: 5X 보드 간 제로 자기장 기준값 비교"
description: "5X PCB를 교체할 때 별도 스냅샷으로 보드 오프셋, 온도, 노이즈, 상관관계를 비교합니다."
---

# 08단계: 5X 보드 간 제로 자기장 기준값 비교

> **목표**: 5X PCB를 교체할 때 별도 스냅샷으로 보드 오프셋, 온도, 노이즈, 상관관계를 비교합니다.
>
> **시작하기 전에**: 07단계를 완료하고 두 보드의 무부하 스냅샷을 준비합니다. 이 단계는 매번 시작할 때가 아니라 보드를 교체할 때 수행합니다.
>
> **완료 상태**: 두 보드의 제로 자기장 비교 결과가 생성되고, 상관관계가 누름 방향 확인을 대체하지 않는다는 점을 이해합니다.

[튜토리얼 목차로 돌아가기](README.md)

## 8. 보정 및 하드웨어 교체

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

## 완료 확인

- [ ] 각 보드에 자체 스냅샷이 있습니다
- [ ] 보고서에 오프셋, 온도, 노이즈 RMS, 상관관계가 포함되어 있습니다
- [ ] 교체 보드의 법선 추론에 이전 스냅샷을 사용하지 않습니다

## 다음 단계

- 다음 튜토리얼: [09단계: 법선력 및 공간 위치 추론 실행](09_model_inference.md)
- 이전 튜토리얼: [07단계: 무부하 기준값 기록 및 현재 매핑 확인](07_calibration_and_mapping.md)
