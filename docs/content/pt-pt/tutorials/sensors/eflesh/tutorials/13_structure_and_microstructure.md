---
title: "Passo 13: Utilizar as ferramentas de estrutura em Blender e os recursos oficiais de microestrutura"
description: "Compreender os scripts para peças padrão, peças separadas, componentes SO-101, pré-visualizações e verificações geométricas, bem como os recursos de microestrutura a montante."
---

# Passo 13: Utilizar as ferramentas de estrutura em Blender e os recursos oficiais de microestrutura

> **Objetivo**: Compreender os scripts para peças padrão, peças separadas, componentes SO-101, pré-visualizações e verificações geométricas, bem como os recursos de microestrutura a montante.
>
> **Antes de começar**: Conclua o passo 01. A investigação estrutural requer Blender e os modelos de entrada correspondentes.
>
> **Estado final**: É capaz de selecionar o script e o verificador de estrutura corretos e de reconhecer que as verificações no software de fatiamento são necessárias antes do fabrico.

[Voltar ao índice dos tutoriais](README.md)

## 13. Ferramentas de estrutura em Blender (para fins de desenvolvimento)

No dia a dia, a recolha de dados, a inferência e a notificação de escorregamento não requerem Blender. Os seguintes scripts modificam estruturas, verificam a geometria do conjunto e requerem Blender. `lattice.obj` é um marcador de posição para o ficheiro OBJ real da treliça; `out\...` é um diretório de saída de exemplo.

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py`: cria quatro alojamentos para ímanes, a base e a ranhura da PCB, e exporta STL, Blend e pré-visualizações. `--pouch-z`, `--slot-width` e `--slot-depth` ajustam a estrutura.
- `make_split_parts.py`: cria a treliça superior, a bandeja inferior, o entalhe para o cabo e a pré-visualização da secção.
- `make_so101_pad.py`, `make_so101_jaw.py` e `make_so101_adapter.py`: criam almofadas, garras e placas adaptadoras SO-101.
- `render_preview.py`: gera pré-visualizações a partir de um modelo estrutural existente.
- `check_axes.py`, `check_slot.py` e `check_split.py`: verificam a orientação de importação, a ranhura da PCB, a bandeja inferior, o entalhe para o cabo e o ajuste das peças separadas.

Os scripts produzem protótipos estruturais. Antes de imprimir, verifique no software de fatiamento as paredes finas, as saliências, os suportes, a polaridade dos ímanes e as tolerâncias de montagem da PCB.

## 14. Recursos de microestrutura

`microstructure/` contém o fluxo de trabalho do eFlesh para a geração e impressão de microestruturas. `cut-cell.ipynb` e `regular.ipynb` dependem de ferramentas C++/CGAL/Eigen compiladas em Linux. O Blender ou o TinkerCAD é utilizado para adicionar alojamentos para ímanes e o OrcaSlicer com TPU 95A é utilizado para a impressão. Os ficheiros STL oficiais disponibilizados separadamente pelo projeto a montante não fazem parte desta árvore de código-fonte e não é garantido que correspondam à estrutura atual do produto eFlesh.

## Verificações de conclusão

- [ ] Está confirmado que o fluxo de dados e a inferência diários não requerem Blender
- [ ] Os scripts de estrutura podem ser selecionados com base nas respetivas entradas e saídas
- [ ] Estas geometrias são compreendidas como protótipos estruturais que ainda requerem inspeção antes da impressão

## Passo seguinte

- Tutorial seguinte: [Passo 14: Resolução de problemas e referência de comandos](14_troubleshooting_reference.md)
- Tutorial anterior: [Passo 12: Compreender o treino de escorregamento a montante e o código de investigação VisuoSkin](12_upstream_research.md)
