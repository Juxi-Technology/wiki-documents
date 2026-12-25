---
title: "11단계: 공식 특성 평가 모델 학습"
description: "법선, 공간, 전단 모델의 학습 명령과 데이터 요구 사항, 적용 한계를 이해합니다."
---

# 11단계: 공식 특성 평가 모델 학습

> **목표**: 법선, 공간, 전단 모델의 학습 명령, 데이터 요구 사항, 적용 한계를 이해합니다.
>
> **시작하기 전에**: 09단계를 완료하고 학습 의존성을 설치한 뒤 기존 가중치를 백업합니다.
>
> **완료 상태**: 지정된 데이터셋에서 모델을 재학습할 수 있으며, 출력 한계와 적용 가능한 모델 유형을 이해합니다.

[튜토리얼 목차로 돌아가기](README.md)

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

## 완료 확인

- [ ] 재학습 전에 기존 가중치를 백업했습니다
- [ ] 선택한 모드가 입력 차원과 일치합니다
- [ ] 공간 모델은 연구 전용이며 전단 모델은 30차원 입력이 필요함을 이해합니다

## 다음 단계

- 다음 튜토리얼: [12단계: 업스트림 슬립 학습 및 VisuoSkin 연구 코드 이해](12_upstream_research.md)
- 이전 튜토리얼: [10단계: 슬립 알림 사용 및 경보 범위 이해](10_slip_detection.md)
