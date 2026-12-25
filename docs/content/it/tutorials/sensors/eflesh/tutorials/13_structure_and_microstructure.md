---
title: "Passo 13: usare gli strumenti per le strutture in Blender e le risorse ufficiali per le microstrutture"
description: "Comprendere gli script per parti standard, parti separate, componenti SO-101, anteprime e controlli geometrici, oltre alle risorse upstream per le microstrutture."
---

# Passo 13: usare gli strumenti per le strutture in Blender e le risorse ufficiali per le microstrutture

> **Obiettivo**: Comprendere gli script per parti standard, parti separate, componenti SO-101, anteprime e controlli geometrici, nonché le risorse upstream per le microstrutture.
>
> **Prima di iniziare**: Completare il Passo 01. La ricerca strutturale richiede Blender e i corrispondenti modelli di input.
>
> **Stato di completamento**: È possibile scegliere lo script strutturale e il controllo corretti e riconoscere che prima della fabbricazione sono necessari controlli nel software di slicing.

[Torna all'indice dei tutorial](README.md)

## 13. Strumenti Blender per le strutture (uso da sviluppatore)

L'acquisizione quotidiana dei dati, l'inferenza e la notifica di slittamento non richiedono Blender. Gli script seguenti modificano le strutture, controllano la geometria di montaggio e richiedono Blender. `lattice.obj` è un segnaposto per l'effettivo file OBJ del reticolo; `out\...` è una directory di output di esempio.

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py`: crea quattro alloggiamenti per magneti, la base e la fessura per la PCB ed esporta STL, Blend e anteprime. `--pouch-z`, `--slot-width` e `--slot-depth` regolano la struttura.
- `make_split_parts.py`: crea il reticolo superiore, il vassoio inferiore, l'intaglio per il cavo e l'anteprima della sezione.
- `make_so101_pad.py`, `make_so101_jaw.py` e `make_so101_adapter.py`: creano pastiglie, ganasce e piastre adattatrici SO-101.
- `render_preview.py`: genera anteprime da un modello strutturale esistente.
- `check_axes.py`, `check_slot.py` e `check_split.py`: controllano l'orientamento all'importazione, la fessura per la PCB, il vassoio inferiore, l'intaglio per il cavo e l'accoppiamento delle parti separate.

Gli script producono prototipi strutturali. Prima di stampare, controllare nel software di slicing pareti sottili, sbalzi, supporti, polarità dei magneti e tolleranze di montaggio della PCB.

## 14. Risorse per microstrutture

`microstructure/` contiene il flusso di lavoro eFlesh per la generazione e la stampa di microstrutture. `cut-cell.ipynb` e `regular.ipynb` dipendono da strumenti C++/CGAL/Eigen compilati su Linux. Per aggiungere gli alloggiamenti per magneti si usa Blender o TinkerCAD; per la stampa si usa OrcaSlicer con TPU 95A. I download STL ufficiali distribuiti separatamente dal progetto upstream non fanno parte di questo albero dei sorgenti e non è garantito che corrispondano alla struttura attuale del prodotto eFlesh.

## Verifiche di completamento

- [ ] È confermato che il flusso e l'inferenza quotidiani non richiedono Blender
- [ ] Gli script strutturali possono essere scelti in base ai loro input e output
- [ ] È chiaro che queste geometrie sono prototipi strutturali che richiedono ancora un'ispezione prima della stampa

## Passo successivo

- Tutorial successivo: [Passo 14: risoluzione dei problemi e riferimento dei comandi](14_troubleshooting_reference.md)
- Tutorial precedente: [Passo 12: comprendere il codice di ricerca upstream su slittamento e VisuoSkin](12_upstream_research.md)
