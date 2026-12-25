---
title: "Passo 14: Resolução de problemas e referência de comandos"
description: "Diagnosticar sintomas comuns e consultar os comandos de cada etapa num único local."
---

# Passo 14: Resolução de problemas e referência de comandos

> **Objetivo**: Diagnosticar sintomas comuns e consultar os comandos de cada etapa num único local.
>
> **Antes de começar**: Conclua, pela ordem indicada, os passos até à etapa atual e, quando ocorrer um problema, consulte a entrada relevante.
>
> **Estado final**: A alimentação, as ligações, a porta e a taxa de transmissão em baud foram verificadas em primeiro lugar, antes de diagnosticar problemas de firmware, linha de base ou modelo.

[Voltar ao índice dos tutoriais](README.md)

## 15. Problemas comuns

| Sintoma | Verificação e ação |
|---|---|
| Nenhuma porta COM | Verifique o cabo de dados e o modo USB. O Gestor de Dispositivos do Windows deve mostrar um dispositivo série USB com `303A:1001`. Utilize `esptool chip_id` para uma verificação apenas de leitura do chip. |
| A porta existe, mas não chegam dados | Confirme que nenhum outro software está a utilizar a porta e que o firmware deste projeto está gravado. Para a placa ESP32-S3, ative a opção USB CDC On Boot ou utilize a UART correta. |
| A taxa de tramas não é de 100 Hz | Confirme que a placa ESP32-S3 utiliza o ambiente `esp32s3_supermini` e a definição de placa fornecida com o projeto. |
| Alguns canais ficam a zero ou todos parecem anómalos | Desligue a alimentação e verifique os 3,3 V, GND, SDA/SCL, os conetores e as ligações dos sensores. |
| O ruído ou a linha de base apresenta uma deriva lenta | Deixe aquecer durante vários minutos, mantenha o conjunto sem carga e imóvel e calibre novamente. Durante a utilização, mantenha afastados as mãos, os objetos ferromagnéticos e as ferramentas magnéticas fortes. |
| A direção normal ou espacial parece incorreta | Verifique a ordem e os sinais em `scripts/eflesh_runtime_config.json`. Confirme que a orientação da PCB, a polaridade dos ímanes e a ordem da cablagem não foram alteradas. |
| A saída normal é ligeiramente negativa sem carga | O modelo apresenta um desvio sem carga. Volte a calibrar com o conjunto sem carga e estável. A saída não é um valor de força calibrado. |
| A saída espacial varia bruscamente | A entrada está fora do intervalo adequado do modelo espacial. Reduza a força da pressão. A saída espacial destina-se apenas à observação no âmbito da investigação. |
| A notificação de escorregamento surge em repouso ou durante pressões fortes | Em repouso, verifique primeiro as ligações e a linha de base. Durante pressões fortes, o alerta é uma notificação de perturbação e não prova a existência de escorregamento real. |

## 17. Índice de comandos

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

Este repositório corresponde à versão de engenharia local do eFlesh. O artigo, o código, a licença e os nomes originais dos ficheiros do eFlesh a montante continuam a ser atribuídos às respetivas fontes.

## Verificações de conclusão

- [ ] Os problemas de série são primeiro verificados no Gestor de Dispositivos e na ocupação das portas
- [ ] Os problemas de dados são primeiro verificados nos 3,3 V, nas ligações e na inicialização dos sensores
- [ ] Todos os COMx nos comandos copiados foram substituídos pela porta local correta

## Passo seguinte

- Chegou ao fim da série ordenada; volte ao [índice dos tutoriais](README.md) ou utilize [Resolução de problemas e comandos](14_troubleshooting_reference.md).
- Tutorial anterior: [Passo 13: Utilizar as ferramentas de estrutura em Blender e os recursos oficiais de microestrutura](13_structure_and_microstructure.md)
