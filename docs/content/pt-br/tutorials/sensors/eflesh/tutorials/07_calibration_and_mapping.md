---
title: "Etapa 07: Registre a linha de base sem carga e verifique o mapeamento atual"
description: "Atualize a linha de base sem carga e sem contato, preservando o mapeamento atual dos canais."
---

# Etapa 07: Registre a linha de base sem carga e verifique o mapeamento atual

> **Objetivo**: Atualizar a linha de base sem carga e sem contato, preservando o mapeamento atual dos canais.
>
> **Antes de começar**: Conclua a Etapa 05. Remova todo contato, deixe o conjunto aquecer e mantenha-o parado.
>
> **Resultado esperado**: A linha de base sem carga é atualizada na configuração, sem que uma suposição sobrescreva a ordem e os sinais do mapeamento.

[Voltar ao índice dos tutoriais](README.md)

## 8. Calibração e substituição de hardware

### 8.1 Calibração sem carga

Remova todo contato, mantenha o conjunto parado e aguarde alguns minutos de aquecimento antes de executar:

```powershell
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
```

`--no-suggest` mantém a ordem e os sinais atuais dos canais e atualiza apenas a porta, a linha de base sem carga e as estatísticas de calibração. Execute a calibração sem carga novamente depois de alterar a porta do PC, deixar a estrutura alcançar uma temperatura estável ou corrigir a deriva da linha de base.

### 8.2 Mapeamento e substituição de placa

O arquivo `scripts/eflesh_runtime_config.json` fornecido já contém a ordem dos canais, os sinais XYZ e a linha de base sem carga da unidade montada. A inferência normal e a espacial usam essa configuração diretamente.

Se a PCB 5X for substituída, ou se a orientação da PCB, a polaridade dos ímãs, a ordem da fiação ou a ordem dos endereços dos sensores mudarem, confirme novamente o mapeamento dos canais e as direções de pressão. Não use diretamente a configuração de uma placa antiga para inferência em uma placa nova.

## Verificações finais

- [ ] O conjunto estava sem carga e parado durante a captura
- [ ] A calibração ainda informa o mapeamento [2,3,4,0,1] e os sinais [+1,-1,-1]
- [ ] A configuração salvou a nova linha de base e as estatísticas de ruído e temperatura

## Próxima etapa

- Próximo tutorial: [Etapa 08: Compare as linhas de base de campo zero entre placas 5X](08_compare_boards.md)
- Tutorial anterior: [Etapa 06: Capture e inspecione dados CSV](06_capture_csv.md)
