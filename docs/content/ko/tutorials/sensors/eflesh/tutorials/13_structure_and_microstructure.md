---
title: "13단계: Blender 구조 도구 및 공식 미세 구조 리소스 사용"
description: "표준 부품, 분할 부품, SO-101 구성품, 미리보기, 형상 확인용 스크립트와 업스트림 미세 구조 리소스를 이해합니다."
---

# 13단계: Blender 구조 도구 및 공식 미세 구조 리소스 사용

> **목표**: 표준 부품, 분할 부품, SO-101 구성품, 미리보기, 형상 확인용 스크립트와 업스트림 미세 구조 리소스를 이해합니다.
>
> **시작하기 전에**: 01단계를 완료합니다. 구조 연구에는 Blender와 해당 입력 모델이 필요합니다.
>
> **완료 상태**: 올바른 구조 스크립트와 검사 도구를 선택하고, 제작 전에 슬라이서 확인이 필요함을 인식합니다.

[튜토리얼 목차로 돌아가기](README.md)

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

## 완료 확인

- [ ] 일상적인 스트리밍과 추론에는 Blender가 필요하지 않음을 확인했습니다
- [ ] 입력과 출력에 따라 구조 스크립트를 선택할 수 있습니다
- [ ] 이 형상들이 출력 전에 검사가 필요한 구조 프로토타입임을 이해합니다

## 다음 단계

- 다음 튜토리얼: [14단계: 문제 해결 및 명령 참조](14_troubleshooting_reference.md)
- 이전 튜토리얼: [12단계: 업스트림 슬립 학습 및 VisuoSkin 연구 코드 이해](12_upstream_research.md)
