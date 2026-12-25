---
title: "Etapa 11: Treine os modelos de caracterização oficiais"
description: "Entenda os comandos de treinamento dos modelos normal, espacial e de cisalhamento, seus requisitos de dados e limites de aplicação."
---

# Etapa 11: Treine os modelos de caracterização oficiais

> **Objetivo**: Entender os comandos de treinamento dos modelos normal, espacial e de cisalhamento, seus requisitos de dados e limites de aplicação.
>
> **Antes de começar**: Conclua a Etapa 09, instale as dependências de treinamento e faça uma cópia de segurança dos pesos existentes.
>
> **Resultado esperado**: Os modelos podem ser treinados novamente nos conjuntos de dados especificados, e você entende os limites das saídas e os tipos de modelo aplicáveis.

[Voltar ao índice dos tutoriais](README.md)

## 11. Treinamento de modelos (para desenvolvedores)

O treinamento de modelos não é necessário para o uso cotidiano. Para treinar novamente com dados próprios, use `characterization/train.py`. Faça uma cópia de segurança dos pesos existentes no diretório `artifacts` antes.

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

O script de treinamento lê `states.csv` e `sensor_post_baselines.csv` e salva `eflesh_<mode>_mlp128.pt`.

- `normal` usa 15 entradas e gera uma resposta normal relativa.
- `spatial` usa 15 entradas e gera uma resposta espacial de três eixos para uso em pesquisa.
- Os dados oficiais de `shear` usam 30 entradas. Uma única placa 5X não pode treinar nem executar diretamente o modelo oficial de cisalhamento; são necessárias duas entradas táteis ou uma estrutura modificada do modelo.

## Verificações finais

- [ ] Você fez uma cópia de segurança dos pesos existentes antes do novo treinamento
- [ ] O modo selecionado corresponde às dimensões de entrada
- [ ] Você entende que o modo espacial serve apenas à pesquisa e que o modo de cisalhamento requer entrada de 30 dimensões

## Próxima etapa

- Próximo tutorial: [Etapa 12: Entenda o treinamento de deslizamento do projeto original e o código de pesquisa VisuoSkin](12_upstream_research.md)
- Tutorial anterior: [Etapa 10: Use a notificação de deslizamento e entenda o escopo do alerta](10_slip_detection.md)
