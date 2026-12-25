---
title: "Passo 08: Comparar linhas de base de campo nulo entre placas 5X"
description: "Ao substituir uma PCB 5X, comparar os desvios da placa, a temperatura, o ruído e a correlação com instantâneos separados."
---

# Passo 08: Comparar linhas de base de campo nulo entre placas 5X

> **Objetivo**: Ao substituir uma PCB 5X, comparar os desvios da placa, a temperatura, o ruído e a correlação com instantâneos separados.
>
> **Antes de começar**: Conclua o passo 07 e prepare instantâneos sem carga para duas placas. Execute este passo quando substituir uma placa, não em cada arranque.
>
> **Estado final**: É gerado um resultado de comparação de campo nulo para ambas as placas e compreende-se que a correlação não substitui a confirmação das direções da pressão.

[Voltar ao índice dos tutoriais](README.md)

## 8. Calibração e substituição de hardware

### 8.3 Comparar dados de campo nulo de diferentes placas 5X

Para comparar duas placas, guarde um instantâneo separado para cada placa e não altere a configuração de execução ativa:

```powershell
# Save a snapshot after empty-load calibration
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# Power off, swap boards, power on, and warm up; save the new board to a separate snapshot
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# Compare zero-field data
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

O resultado apresenta os desvios de campo nulo, o ruído, a temperatura e a correlação para cada sensor. Esta ferramenta compara apenas dados sem carga e não determina as direções da pressão. Antes de executar a inferência numa placa nova, volte a calibrá-la e confirme o mapeamento direcional.

## Verificações de conclusão

- [ ] Cada placa tem o seu próprio instantâneo
- [ ] O relatório inclui desvios, temperatura, ruído RMS e correlação
- [ ] Nenhum instantâneo antigo é usado para inferência normal numa placa de substituição

## Passo seguinte

- Tutorial seguinte: [Passo 09: Executar a inferência de força normal e de posição espacial](09_model_inference.md)
- Tutorial anterior: [Passo 07: Registar a linha de base sem carga e verificar o mapeamento atual](07_calibration_and_mapping.md)
