---
title: "Tutoriais passo a passo do eFlesh"
description: "Esta série apresenta as instruções de operação em 14 tutoriais sequenciais. Cada lição traz objetivo, pré-requisitos, procedimento e verificações finais."
---

# Tutoriais passo a passo do eFlesh

Esta série apresenta as instruções de operação em 14 tutoriais ordenados. Cada lição indica seu objetivo, pré-requisitos, procedimento e verificações finais. O manual completo é o [Manual do usuário do eFlesh](../eFlesh_User_Guide.md).

Execute todos os comandos a partir da raiz do projeto `eFlesh`. `COMx` é um espaço reservado para a porta serial e deve ser substituído pela porta local real antes da execução. A configuração fornecida usa `port: null` e não pré-seleciona uma porta.

Escolha a rota do controlador na Etapa 03. Depois de selecionar ESP32-S3 Super Mini ou QT Py/SAMD21 oficial, compile e grave o firmware usando o ambiente correspondente na Etapa 04.

| Ordem | Tutorial | Objetivo de aprendizagem | Quando usar |
|---|---|---|---|
| 01 | [Sistema e escopo de uso](01_project_overview.md) | Entenda a cadeia de sinais, os pontos de entrada e o escopo de uso | Obrigatório |
| 02 | [Ambiente e segurança](02_environment_and_safety.md) | Instale as dependências no PC e revise a segurança e os limites de saída | Obrigatório |
| 03 | [Conexões de hardware](03_hardware_connections.md) | Conecte o ESP32-S3 ou o QT Py/SAMD21 oficial | Obrigatório; escolha uma rota |
| 04 | [Compilação e gravação](04_build_and_flash.md) | Compile e grave o firmware usando o ambiente selecionado | Obrigatório |
| 05 | [Leitura de dados e visualização](05_stream_and_visualize.md) | Veja os dados em tempo real e confirme que a conexão com o PC funciona | Obrigatório |
| 06 | [Captura de CSV](06_capture_csv.md) | Salve os dados e revise as estatísticas de ruído | Recomendado |
| 07 | [Calibração sem carga e mapeamento atual](07_calibration_and_mapping.md) | Atualize a linha de base sem carga e mantenha o mapeamento atual | Obrigatório após alterações na montagem ou deriva |
| 08 | [Comparação de campo zero ao substituir uma placa](08_compare_boards.md) | Compare dados sem carga de placas 5X diferentes | Ao substituir uma placa |
| 09 | [Respostas normal e espacial](09_model_inference.md) | Execute os modelos e interprete as saídas corretamente | Ao usar a inferência |
| 10 | [Notificação de deslizamento](10_slip_detection.md) | Execute a função de notificação e entenda o escopo do alerta | Quando necessário |
| 11 | [Treinamento de modelos](11_characterization_training.md) | Treine novamente os modelos com dados próprios | Uso para desenvolvedores |
| 12 | [Recursos de pesquisa e desenvolvimento estrutural](12_upstream_research.md) | Revise os requisitos para demonstrações de robô e VisuoSkin | Referência para desenvolvedores |
| 13 | [Ferramentas estruturais e microestrutura](13_structure_and_microstructure.md) | Use os scripts do Blender e os recursos de microestrutura | Uso para desenvolvedores |
| 14 | [Problemas comuns e referência de comandos](14_troubleshooting_reference.md) | Resolva problemas comuns e consulte comandos | Referência |

## Ordem sugerida

- **Uso básico**: 01 → 02 → 03 → 04 → 05.
- **Captura de dados e uso de modelos**: 01 → 02 → 03 → 04 → 05 → 06 → 07 → 09.
- **Substituir uma PCB 5X**: conclua a 07, execute a 08 e então recalibre e confirme as direções de pressão.
- **Notificação de deslizamento**: conclua a 07 e depois vá para a 10.
- **Desenvolvimento e treinamento**: conclua 01–05 e depois use 11–13 conforme necessário.
- **Solução de problemas**: consulte a 14.

