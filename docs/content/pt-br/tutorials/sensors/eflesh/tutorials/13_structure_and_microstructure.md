---
title: "Etapa 13: Use as ferramentas estruturais do Blender e os recursos oficiais de microestrutura"
description: "Entenda os scripts de peças padrão, peças divididas, componentes SO-101, prévias e verificações de geometria, além dos recursos de microestrutura do projeto original."
---

# Etapa 13: Use as ferramentas estruturais do Blender e os recursos oficiais de microestrutura

> **Objetivo**: Entender os scripts para peças padrão, peças divididas, componentes SO-101, prévias e verificações de geometria, além dos recursos de microestrutura do projeto original.
>
> **Antes de começar**: Conclua a Etapa 01. A pesquisa estrutural requer o Blender e os modelos de entrada correspondentes.
>
> **Resultado esperado**: Você seleciona o script estrutural e o verificador corretos e reconhece que são necessárias verificações no fatiador antes da fabricação.

[Voltar ao índice dos tutoriais](README.md)

## 13. Ferramentas estruturais no Blender (para desenvolvedores)

A coleta de dados, a inferência e a notificação de deslizamento para uso cotidiano não requerem o Blender. Os scripts a seguir modificam estruturas, verificam a geometria de montagem e requerem o Blender. `lattice.obj` é um espaço reservado para o OBJ da treliça real; `out\...` é um diretório de saída de exemplo.

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py`: cria quatro compartimentos para ímãs, a base e a ranhura da PCB, e exporta STL, Blend e prévias. `--pouch-z`, `--slot-width` e `--slot-depth` ajustam a estrutura.
- `make_split_parts.py`: cria a treliça superior, a bandeja inferior, o entalhe para cabo e a prévia da seção.
- `make_so101_pad.py`, `make_so101_jaw.py` e `make_so101_adapter.py`: criam almofadas, mandíbulas e placas adaptadoras SO-101.
- `render_preview.py`: renderiza prévias de um modelo estrutural existente.
- `check_axes.py`, `check_slot.py` e `check_split.py`: verificam a orientação de importação, a ranhura da PCB, a bandeja inferior, o entalhe para cabo e o encaixe das peças divididas.

Os scripts geram protótipos estruturais. Antes de imprimir, verifique paredes finas, saliências, suportes, polaridade dos ímãs e tolerâncias de montagem da PCB no software de fatiamento.

## 14. Recursos de microestrutura

`microstructure/` contém o fluxo de geração e impressão de microestruturas do eFlesh. `cut-cell.ipynb` e `regular.ipynb` dependem de ferramentas C++/CGAL/Eigen compiladas no Linux. O Blender ou o TinkerCAD é usado para adicionar compartimentos para ímãs, e o OrcaSlicer com TPU 95A é usado para impressão. Os downloads oficiais de STL oferecidos separadamente pelo projeto original não fazem parte desta árvore de código-fonte e não têm garantia de corresponder à estrutura atual do produto eFlesh.

## Verificações finais

- [ ] Você confirmou que o fluxo de dados e a inferência no uso cotidiano não requerem o Blender
- [ ] Você consegue selecionar os scripts estruturais pelas entradas e saídas
- [ ] Você entende que essas geometrias são protótipos estruturais que ainda requerem inspeção antes da impressão

## Próxima etapa

- Próximo tutorial: [Etapa 14: Solução de problemas e referência de comandos](14_troubleshooting_reference.md)
- Tutorial anterior: [Etapa 12: Entenda o treinamento de deslizamento do projeto original e o código de pesquisa VisuoSkin](12_upstream_research.md)
