---
title: "Passo 12: Compreender o treino de escorregamento a montante e o código de investigação VisuoSkin"
description: "Identificar que código pertence a projetos de investigação a montante e que infraestrutura externa de robótica e treino é necessária."
---

# Passo 12: Compreender o treino de escorregamento a montante e o código de investigação VisuoSkin

> **Objetivo**: Identificar que código pertence a projetos de investigação a montante e que infraestrutura externa de robótica e treino é necessária.
>
> **Antes de começar**: Conclua o passo 01. Este é um percurso de investigação opcional e não requer um ambiente robótico já existente.
>
> **Estado final**: É claro que a demonstração de escorregamento a montante e o VisuoSkin não são funcionalidades que se ativam com um clique na atual configuração de fluxo único da placa ESP32-S3.

[Voltar ao índice dos tutoriais](README.md)

## 12. Recursos de investigação a montante e de desenvolvimento de estruturas

A demonstração robótica em `slip_detection/` requer um robô Stretch, câmaras, serviços AnySkin/reskin, `openteach` e outra infraestrutura externa. `visuoskin/` é um módulo separado de investigação sobre políticas visuotácteis. A configuração predefinida requer quatro vistas de câmara, dois sensores tácteis de 15 dimensões, demonstrações com xArm e uma GPU, mas não inclui pesos da política prontos a utilizar. Estes recursos destinam-se a programadores e não fazem parte do funcionamento diário.

## Verificações de conclusão

- [ ] Compreendem-se os serviços externos e as dependências necessários à demonstração com Stretch
- [ ] Compreendem-se os requisitos predefinidos do VisuoSkin: várias câmaras, dois sensores tácteis e dados de robô
- [ ] O código sem ficheiros de pesos da política não é encarado como uma função pronta a utilizar

## Passo seguinte

- Tutorial seguinte: [Passo 13: Utilizar as ferramentas de estrutura em Blender e os recursos oficiais de microestrutura](13_structure_and_microstructure.md)
- Tutorial anterior: [Passo 11: Treinar os modelos oficiais de caracterização](11_characterization_training.md)
