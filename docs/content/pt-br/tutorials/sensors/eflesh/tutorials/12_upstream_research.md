---
title: "Etapa 12: Entenda o treinamento de deslizamento do projeto original e o código de pesquisa VisuoSkin"
description: "Identifique qual código pertence a projetos de pesquisa originais e qual infraestrutura externa de robótica e treinamento ele exige."
---

# Etapa 12: Entenda o treinamento de deslizamento do projeto original e o código de pesquisa VisuoSkin

> **Objetivo**: Identificar qual código pertence a projetos de pesquisa originais e qual infraestrutura externa de robótica e treinamento ele requer.
>
> **Antes de começar**: Conclua a Etapa 01. Este é um caminho de pesquisa opcional e não requer um ambiente robótico existente.
>
> **Resultado esperado**: Você entende que a demonstração de deslizamento do projeto original e o VisuoSkin não podem ser executados com um clique na configuração atual do ESP32-S3 com fluxo único.

[Voltar ao índice dos tutoriais](README.md)

## 12. Pesquisa do projeto original e recursos de desenvolvimento estrutural

A demonstração de robô em `slip_detection/` requer um robô Stretch, câmeras, serviços AnySkin/reskin, `openteach` e outra infraestrutura externa. `visuoskin/` é um módulo separado de pesquisa em políticas visuotáteis. Sua configuração padrão requer quatro vistas de câmera, dois sensores táteis 15-D, demonstrações com xArm e uma GPU, e não inclui pesos da política prontos para uso. Esses recursos são destinados a desenvolvedores e não fazem parte da operação diária.

## Verificações finais

- [ ] Você entende os serviços externos e as dependências necessárias para a demonstração Stretch
- [ ] Você entende os requisitos padrão do VisuoSkin: múltiplas câmeras, dois sensores táteis e dados de robô
- [ ] Você não trata código sem checkpoints da política como uma função pronta para implantação

## Próxima etapa

- Próximo tutorial: [Etapa 13: Use as ferramentas estruturais do Blender e os recursos oficiais de microestrutura](13_structure_and_microstructure.md)
- Tutorial anterior: [Etapa 11: Treine os modelos de caracterização oficiais](11_characterization_training.md)
