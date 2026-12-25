---
title: "Tutoriais passo a passo do eFlesh"
description: "Esta série apresenta as instruções de utilização em 14 tutoriais ordenados. Cada lição indica o objetivo, os pré-requisitos, o procedimento e as verificações de conclusão."
---

# Tutoriais passo a passo do eFlesh

Esta série apresenta as instruções de utilização em 14 tutoriais ordenados. Cada lição indica o objetivo, os pré-requisitos, o procedimento e as verificações de conclusão. O manual completo é o [Guia do utilizador do eFlesh](../eFlesh_User_Guide.md).

Execute todos os comandos a partir da raiz do projeto `eFlesh`. `COMx` é um marcador de posição para a porta série e deve ser substituído pela porta local correta antes da execução. A configuração fornecida utiliza `port: null` e não pré-seleciona uma porta.

Escolha a via do controlador no passo 03. Depois de selecionar a placa ESP32-S3 Super Mini ou a via oficial QT Py/SAMD21, compile e grave o firmware do ambiente correspondente no passo 04.

| Ordem | Tutorial | Objetivo de aprendizagem | Quando utilizar |
|---|---|---|---|
| 01 | [Sistema e âmbito de utilização](01_project_overview.md) | Compreender a cadeia de sinal, os pontos de entrada e o âmbito de utilização | Obrigatório |
| 02 | [Ambiente e segurança](02_environment_and_safety.md) | Instalar as dependências do PC e rever os limites de segurança e das saídas | Obrigatório |
| 03 | [Ligações de hardware](03_hardware_connections.md) | Ligar a ESP32-S3 ou a via oficial QT Py/SAMD21 | Obrigatório; escolha uma via |
| 04 | [Compilar e gravar](04_build_and_flash.md) | Compilar e gravar o firmware do ambiente selecionado | Obrigatório |
| 05 | [Leitura de dados e visualização](05_stream_and_visualize.md) | Ver os dados em tempo real e confirmar que a ligação ao PC funciona | Obrigatório |
| 06 | [Captura de CSV](06_capture_csv.md) | Guardar dados e rever as estatísticas de ruído | Recomendado |
| 07 | [Calibração sem carga e mapeamento atual](07_calibration_and_mapping.md) | Atualizar a linha de base sem carga e manter o mapeamento atual | Obrigatório após alterações à montagem ou deriva |
| 08 | [Comparação de campo nulo ao substituir uma placa](08_compare_boards.md) | Comparar dados sem carga de diferentes placas 5X | Ao substituir uma placa |
| 09 | [Respostas normal e espacial](09_model_inference.md) | Executar os modelos e interpretar corretamente as saídas | Ao utilizar a inferência |
| 10 | [Notificação de escorregamento](10_slip_detection.md) | Executar a notificação e compreender o âmbito do alerta | Quando necessário |
| 11 | [Treino de modelos](11_characterization_training.md) | Voltar a treinar modelos com dados personalizados | Para fins de desenvolvimento |
| 12 | [Recursos de investigação e de desenvolvimento de estruturas](12_upstream_research.md) | Rever os requisitos das demonstrações robóticas e do VisuoSkin | Referência para programadores |
| 13 | [Ferramentas de estrutura e microestrutura](13_structure_and_microstructure.md) | Utilizar os scripts do Blender e os recursos de microestrutura | Para fins de desenvolvimento |
| 14 | [Problemas comuns e referência de comandos](14_troubleshooting_reference.md) | Resolver problemas comuns e consultar comandos | Referência |

## Ordem sugerida

- **Utilização básica**: 01 → 02 → 03 → 04 → 05.
- **Capturar dados e utilizar modelos**: 01 → 02 → 03 → 04 → 05 → 06 → 07 → 09.
- **Substituir uma PCB 5X**: conclua 07, execute 08 e, em seguida, calibre novamente e confirme as direções da pressão.
- **Notificação de escorregamento**: conclua 07 e passe ao 10.
- **Desenvolvimento e treino**: conclua 01–05 e utilize 11–13 conforme necessário.
- **Resolução de problemas**: consulte 14.

