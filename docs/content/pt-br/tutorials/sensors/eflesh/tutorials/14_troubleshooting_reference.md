---
title: "Etapa 14: Solução de problemas e referência de comandos"
description: "Diagnostique sintomas comuns e consulte os comandos de cada etapa em um só lugar."
---

# Etapa 14: Solução de problemas e referência de comandos

> **Objetivo**: Diagnosticar sintomas comuns e consultar os comandos de cada etapa em um só lugar.
>
> **Antes de começar**: Conclua as etapas em ordem até a etapa atual e consulte o item correspondente quando ocorrer um problema.
>
> **Resultado esperado**: Você verifica alimentação, fiação, porta e taxa de transmissão antes de diagnosticar problemas de firmware, linha de base ou modelo.

[Voltar ao índice dos tutoriais](README.md)

## 15. Problemas comuns

| Sintoma | Verificação e ação |
|---|---|
| Nenhuma porta COM | Verifique o cabo de dados e o modo USB. O Gerenciador de Dispositivos do Windows deve mostrar um dispositivo serial USB com `303A:1001`. Use `esptool chip_id` para uma verificação somente leitura do chip. |
| A porta existe, mas não chegam dados | Confirme que nenhum outro programa está usando a porta e que o firmware deste projeto está gravado. Para o ESP32-S3, use USB CDC On Boot ou a UART correta. |
| A taxa de quadros não é 100 Hz | Confirme que o ESP32-S3 usa o ambiente `esp32s3_supermini` e a definição de placa incluída no projeto. |
| Alguns canais ficam em zero ou todos parecem anormais | Desligue e verifique 3,3 V, GND, SDA/SCL, conectores e as conexões dos sensores. |
| Ruído ou linha de base com deriva lenta | Deixe aquecer por vários minutos, mantenha o conjunto sem carga e parado e depois recalibre. Mantenha mãos, objetos ferromagnéticos e ferramentas magnéticas fortes afastados durante o uso. |
| A direção normal ou espacial parece errada | Verifique a ordem e os sinais em `scripts/eflesh_runtime_config.json`. Confirme que a orientação da PCB, a polaridade dos ímãs e a ordem da fiação não mudaram. |
| A saída normal fica ligeiramente negativa sem carga | O modelo tem um deslocamento sem carga. Recalibre sem carga e com o conjunto estável. A saída não é um valor de força calibrado. |
| A saída espacial muda abruptamente | A entrada está fora da faixa adequada do modelo espacial. Reduza a força de pressão. A saída espacial destina-se apenas à observação em pesquisa. |
| A notificação de deslizamento aparece em repouso ou durante pressões fortes | Em repouso, verifique primeiro as conexões e a linha de base. Durante pressões fortes, o alerta é uma notificação de perturbação e não comprova deslizamento real. |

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

Este repositório é a versão de engenharia local do eFlesh. O artigo, o código, a licença e os nomes originais dos arquivos de modelo do projeto original do eFlesh continuam atribuídos às respectivas fontes.

## Verificações finais

- [ ] Você verifica primeiro problemas seriais no Gerenciador de Dispositivos e se há portas ocupadas
- [ ] Para problemas de dados, você verifica primeiro a alimentação de 3,3 V, a fiação e a inicialização dos sensores
- [ ] Você substituiu cada COMx nos comandos copiados pela porta local real

## Próxima etapa

- Você chegou ao final da série ordenada; retorne ao [índice dos tutoriais](README.md) ou use [Solução de problemas e comandos](14_troubleshooting_reference.md).
- Tutorial anterior: [Etapa 13: Use as ferramentas estruturais do Blender e os recursos oficiais de microestrutura](13_structure_and_microstructure.md)
