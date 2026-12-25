---
title: "Etapa 06: Capture e inspecione dados CSV"
description: "Salve, para cada quadro, os carimbos de data/hora, os rótulos e todos os campos dos sensores e use as estatísticas de ruído para avaliar a qualidade do sinal."
---

# Etapa 06: Capture e inspecione dados CSV

> **Objetivo**: Salvar, para cada quadro, os carimbos de data/hora, os rótulos e todos os campos dos sensores; em seguida, usar as estatísticas de ruído para avaliar a qualidade do sinal.
>
> **Antes de começar**: Conclua a Etapa 05, com fluxo estável e a porta serial local real já identificada.
>
> **Resultado esperado**: Você gera um arquivo CSV com as colunas esperadas e consegue interpretar a contagem de quadros, a taxa e as estatísticas de ruído por sensor.

[Voltar ao índice dos tutoriais](README.md)

## 7. Captura de dados CSV

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

As colunas são `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`. `time` registra o momento em que o PC recebeu o quadro.

Ao final, o programa informa a contagem de quadros, a taxa e a duração, e lista a média inicial, a média final e o desvio padrão de cada eixo. Use esses valores para verificar o ruído em repouso e a deriva da linha de base.

## Verificações finais

- [ ] O CSV contém tempo, rótulo e t/x/y/z para S0–S4
- [ ] A taxa informada é de cerca de 100 Hz
- [ ] Você consegue avaliar o ruído em repouso e a deriva a partir das estatísticas

## Próxima etapa

- Próximo tutorial: [Etapa 07: Registre a linha de base sem carga e verifique o mapeamento atual](07_calibration_and_mapping.md)
- Tutorial anterior: [Etapa 05: Verifique o primeiro fluxo e a visualização em tempo real](05_stream_and_visualize.md)
