---
title: "Etapa 08: Compare as linhas de base de campo zero entre placas 5X"
description: "Ao substituir uma PCB 5X, compare deslocamentos, temperatura, ruído e correlação entre as placas usando instantâneos separados."
---

# Etapa 08: Compare as linhas de base de campo zero entre placas 5X

> **Objetivo**: Ao substituir uma PCB 5X, comparar deslocamentos, temperatura, ruído e correlação entre as placas usando instantâneos separados.
>
> **Antes de começar**: Conclua a Etapa 07 e prepare instantâneos sem carga para duas placas. Execute esta etapa ao substituir uma placa, não a cada inicialização.
>
> **Resultado esperado**: Um resultado de comparação de campo zero é gerado para as duas placas, e você entende que a correlação não substitui a confirmação das direções de pressão.

[Voltar ao índice dos tutoriais](README.md)

## 8. Calibração e substituição de hardware

### 8.3 Comparação de dados de campo zero entre placas 5X diferentes

Para comparar duas placas, salve um instantâneo separado para cada placa e deixe a configuração de execução ativa intacta:

```powershell
# Save a snapshot after empty-load calibration
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# Power off, swap boards, power on, and warm up; save the new board to a separate snapshot
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# Compare zero-field data
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

O resultado lista deslocamentos de campo zero, ruído, temperatura e correlação para cada sensor. Esta ferramenta compara apenas dados sem carga e não determina direções de pressão. Antes da inferência em uma placa nova, recalibre-a e confirme o mapeamento direcional.

## Verificações finais

- [ ] Cada placa tem seu próprio instantâneo
- [ ] O relatório inclui deslocamentos, temperatura, RMS de ruído e correlação
- [ ] Nenhum instantâneo antigo é usado para inferência normal em uma placa de substituição

## Próxima etapa

- Próximo tutorial: [Etapa 09: Execute a inferência de força normal e posição espacial](09_model_inference.md)
- Tutorial anterior: [Etapa 07: Registre a linha de base sem carga e verifique o mapeamento atual](07_calibration_and_mapping.md)
