---
title: "Passo 11: addestrare i modelli ufficiali di caratterizzazione"
description: "Comprendere i comandi di addestramento per i modelli normale, spaziale e della forza di taglio, i relativi requisiti dei dati e i limiti di applicabilità."
---

# Passo 11: addestrare i modelli ufficiali di caratterizzazione

> **Obiettivo**: Comprendere i comandi di addestramento per i modelli normale, spaziale e della forza di taglio, i relativi requisiti dei dati e i limiti di applicabilità.
>
> **Prima di iniziare**: Completare il Passo 09, installare le dipendenze di addestramento e fare il backup dei pesi esistenti.
>
> **Stato di completamento**: I modelli possono essere riaddestrati sui dataset indicati, conoscendo i limiti di output e i tipi di modello applicabili.

[Torna all'indice dei tutorial](README.md)

## 11. Addestramento dei modelli (uso da sviluppatore)

L'addestramento dei modelli non è necessario per l'uso quotidiano. Per riaddestrare con dati personalizzati, usare `characterization/train.py`. Eseguire prima il backup dei pesi esistenti nella directory `artifacts`.

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

Il programma di addestramento legge `states.csv` e `sensor_post_baselines.csv` e salva `eflesh_<mode>_mlp128.pt`.

- `normal` usa 15 input e restituisce una risposta normale relativa.
- `spatial` usa 15 input e restituisce una risposta spaziale su tre assi a scopo di ricerca.
- I dati ufficiali `shear` usano 30 input. Con una sola scheda 5X non è possibile addestrare o eseguire direttamente il modello ufficiale della forza di taglio; servono due input tattili o una struttura del modello modificata.

## Verifiche di completamento

- [ ] È stato eseguito il backup dei pesi esistenti prima del riaddestramento
- [ ] La modalità selezionata corrisponde alle dimensioni dell'input
- [ ] È chiaro che spatial è solo per la ricerca e che shear richiede un input a 30 dimensioni

## Passo successivo

- Tutorial successivo: [Passo 12: comprendere il codice di ricerca upstream su slittamento e VisuoSkin](12_upstream_research.md)
- Tutorial precedente: [Passo 10: usare la notifica di slittamento e comprenderne l'ambito](10_slip_detection.md)
