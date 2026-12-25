---
title: "Passo 11: Treinar os modelos oficiais de caracterização"
description: "Compreender os comandos de treino dos modelos normal, espacial e de corte, os respetivos requisitos de dados e os limites de aplicação."
---

# Passo 11: Treinar os modelos oficiais de caracterização

> **Objetivo**: Compreender os comandos de treino dos modelos normal, espacial e de corte, os respetivos requisitos de dados e os limites de aplicação.
>
> **Antes de começar**: Conclua o passo 09, instale as dependências de treino e faça uma cópia de segurança dos pesos existentes.
>
> **Estado final**: É possível voltar a treinar os modelos com os conjuntos de dados indicados e compreender os limites das saídas e os tipos de modelo aplicáveis.

[Voltar ao índice dos tutoriais](README.md)

## 11. Treino de modelos (para fins de desenvolvimento)

O treino de modelos não é necessário para a utilização diária. Para voltar a treinar com dados personalizados, utilize `characterization/train.py`. Faça primeiro uma cópia de segurança dos pesos existentes no diretório `artifacts`.

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

O programa de treino lê `states.csv` e `sensor_post_baselines.csv` e guarda `eflesh_<mode>_mlp128.pt`.

- `normal` utiliza 15 entradas e gera uma resposta normal relativa.
- `spatial` utiliza 15 entradas e gera uma resposta espacial de três eixos para uso em investigação.
- Os dados oficiais de `shear` utilizam 30 entradas. Uma única placa 5X não pode treinar nem executar diretamente o modelo oficial de corte; são necessárias duas entradas tácteis ou uma estrutura de modelo modificada.

## Verificações de conclusão

- [ ] Foi feita uma cópia de segurança dos pesos existentes antes do novo treino
- [ ] O modo selecionado corresponde às dimensões da entrada
- [ ] Compreende-se que o modo espacial se destina apenas à investigação e que o modo de corte requer uma entrada de 30 dimensões

## Passo seguinte

- Tutorial seguinte: [Passo 12: Compreender o treino de escorregamento a montante e o código de investigação VisuoSkin](12_upstream_research.md)
- Tutorial anterior: [Passo 10: Utilizar a notificação de escorregamento e compreender o âmbito do alerta](10_slip_detection.md)
