---
title: "Passo 06: Capturar e inspecionar dados CSV"
description: "Guardar as marcas temporais, os rótulos e todos os campos dos sensores trama a trama e, em seguida, utilizar as estatísticas de ruído para avaliar a qualidade do sinal."
---

# Passo 06: Capturar e inspecionar dados CSV

> **Objetivo**: Guardar as marcas temporais, os rótulos e todos os campos dos sensores trama a trama e, em seguida, utilizar as estatísticas de ruído para avaliar a qualidade do sinal.
>
> **Antes de começar**: Conclua o passo 05, com um fluxo estável e a porta série local correta identificada.
>
> **Estado final**: É gerado um ficheiro CSV com as colunas esperadas e é possível interpretar o número de tramas, a taxa e as estatísticas de ruído por sensor.

[Voltar ao índice dos tutoriais](README.md)

## 7. Capturar dados CSV

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

As colunas são `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`. `time` regista o momento em que o PC recebeu a trama.

No final, o programa indica o número de tramas, a taxa e a duração, e apresenta a média inicial, a média final e o desvio-padrão de cada eixo. Utilize estes valores para verificar o ruído em repouso e a deriva da linha de base.

## Verificações de conclusão

- [ ] O CSV contém o tempo, o rótulo e t/x/y/z para S0–S4
- [ ] A taxa indicada é de cerca de 100 Hz
- [ ] O ruído em repouso e a deriva podem ser avaliados a partir das estatísticas

## Passo seguinte

- Tutorial seguinte: [Passo 07: Registar a linha de base sem carga e verificar o mapeamento atual](07_calibration_and_mapping.md)
- Tutorial anterior: [Passo 05: Verificar o primeiro fluxo de dados e a visualização em tempo real](05_stream_and_visualize.md)
