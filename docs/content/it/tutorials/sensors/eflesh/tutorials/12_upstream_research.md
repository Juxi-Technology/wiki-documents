---
title: "Passo 12: comprendere il codice di ricerca upstream su slittamento e VisuoSkin"
description: "Individuare quale codice appartiene ai progetti di ricerca upstream e quale infrastruttura robotica e di addestramento esterna richiede."
---

# Passo 12: comprendere il codice di ricerca upstream su slittamento e VisuoSkin

> **Obiettivo**: Individuare quale codice appartiene ai progetti di ricerca upstream e quale infrastruttura robotica e di addestramento esterna richiede.
>
> **Prima di iniziare**: Completare il Passo 01. Questo è un percorso di ricerca facoltativo e non richiede un ambiente robotico già esistente.
>
> **Stato di completamento**: È chiaro che la demo di slittamento upstream e VisuoSkin non sono funzioni pronte all'uso per l'attuale configurazione ESP32-S3 a flusso singolo.

[Torna all'indice dei tutorial](README.md)

## 12. Risorse di ricerca upstream e di sviluppo strutturale

La demo robotica in `slip_detection/` richiede un robot Stretch, telecamere, i servizi AnySkin/reskin, `openteach` e altre infrastrutture esterne. `visuoskin/` è un modulo separato di ricerca su policy visuo-tattili. La sua configurazione predefinita richiede quattro viste da telecamera, due sensori tattili 15D, dimostrazioni con xArm e una GPU, e non include pesi della policy pronti all'uso. Queste risorse sono destinate agli sviluppatori e non fanno parte dell'uso quotidiano.

## Verifiche di completamento

- [ ] Sono compresi i servizi e le dipendenze esterne richiesti dalla demo Stretch
- [ ] Sono compresi i requisiti predefiniti di VisuoSkin per più telecamere, due sensori tattili e dati robotici
- [ ] Il codice privo di checkpoint della policy non viene considerato una funzione pronta per la distribuzione

## Passo successivo

- Tutorial successivo: [Passo 13: usare gli strumenti per le strutture in Blender e le risorse ufficiali per le microstrutture](13_structure_and_microstructure.md)
- Tutorial precedente: [Passo 11: addestrare i modelli ufficiali di caratterizzazione](11_characterization_training.md)
