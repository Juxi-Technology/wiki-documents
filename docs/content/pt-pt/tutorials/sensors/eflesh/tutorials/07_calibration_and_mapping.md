---
title: "Passo 07: Registar a linha de base sem carga e verificar o mapeamento atual"
description: "Atualizar a linha de base sem carga e sem contacto, preservando o mapeamento atual dos canais."
---

# Passo 07: Registar a linha de base sem carga e verificar o mapeamento atual

> **Objetivo**: Atualizar a linha de base sem carga e sem contacto, preservando o mapeamento atual dos canais.
>
> **Antes de começar**: Conclua o passo 05. Remova todo o contacto, deixe o conjunto aquecer e mantenha-o imóvel.
>
> **Estado final**: A linha de base sem carga é atualizada na configuração, sem alterar a ordem e os sinais do mapeamento nem recorrer a suposições.

[Voltar ao índice dos tutoriais](README.md)

## 8. Calibração e substituição de hardware

### 8.1 Calibração sem carga

Remova todo o contacto, mantenha o conjunto imóvel e deixe-o aquecer durante alguns minutos antes de executar:

```powershell
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
```

`--no-suggest` mantém a ordem e os sinais atuais dos canais e atualiza apenas a porta, a linha de base sem carga e as estatísticas de calibração. Execute novamente a calibração sem carga após mudar de porta no PC, deixar a estrutura atingir uma temperatura estável ou corrigir a deriva da linha de base.

### 8.2 Mapeamento e substituição da placa

O ficheiro `scripts/eflesh_runtime_config.json` fornecido já contém a ordem dos canais, os sinais XYZ e a linha de base sem carga do conjunto montado. A inferência normal e espacial utiliza diretamente esta configuração.

Se substituir a PCB 5X ou se alterar a orientação da PCB, a polaridade dos ímanes, a ordem da cablagem ou a ordem dos endereços dos sensores, confirme novamente o mapeamento dos canais e as direções da pressão. Não utilize diretamente a configuração de uma placa antiga para inferência numa placa nova.

## Verificações de conclusão

- [ ] O conjunto estava sem carga e imóvel durante a captura
- [ ] A calibração continua a indicar o mapeamento [2,3,4,0,1] e os sinais [+1,-1,-1]
- [ ] A configuração guardou as novas estatísticas da linha de base, do ruído e da temperatura

## Passo seguinte

- Tutorial seguinte: [Passo 08: Comparar linhas de base de campo nulo entre placas 5X](08_compare_boards.md)
- Tutorial anterior: [Passo 06: Capturar e inspecionar dados CSV](06_capture_csv.md)
