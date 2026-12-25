---
title: "Passo 08: confrontare le baseline di campo zero tra schede 5X"
description: "In caso di sostituzione di una PCB 5X, confrontare offset, temperatura, rumore e correlazione delle schede usando istantanee separate."
---

# Passo 08: confrontare le baseline di campo zero tra schede 5X

> **Obiettivo**: In caso di sostituzione di una PCB 5X, confrontare offset, temperatura, rumore e correlazione delle schede usando istantanee separate.
>
> **Prima di iniziare**: Completare il Passo 07 e preparare istantanee a vuoto per due schede. Eseguire questo passo quando si sostituisce una scheda, non a ogni avvio.
>
> **Stato di completamento**: Viene prodotto un risultato di confronto in campo zero per entrambe le schede ed è chiaro che la correlazione non sostituisce la conferma della direzione di pressione.

[Torna all'indice dei tutorial](README.md)

## 8. Calibrazione e sostituzione dell'hardware

### 8.3 Confronto dei dati di campo zero tra schede 5X diverse

Per confrontare due schede, salvare un'istantanea separata per ciascuna e lasciare invariata la configurazione di runtime attiva:

```powershell
# Save a snapshot after empty-load calibration
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# Power off, swap boards, power on, and warm up; save the new board to a separate snapshot
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# Compare zero-field data
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

Il risultato elenca, per ciascun sensore, offset di campo zero, rumore, temperatura e correlazione. Questo strumento confronta solo dati a vuoto e non determina le direzioni di pressione. Prima dell'inferenza su una nuova scheda, ricalibrarla e confermare la mappatura direzionale.

## Verifiche di completamento

- [ ] Ogni scheda ha la propria istantanea
- [ ] Il risultato include offset, temperatura, RMS del rumore e correlazione
- [ ] Nessuna istantanea precedente viene usata per l'inferenza normale su una scheda sostitutiva

## Passo successivo

- Tutorial successivo: [Passo 09: eseguire l'inferenza della forza normale e della posizione spaziale](09_model_inference.md)
- Tutorial precedente: [Passo 07: registrare la baseline a vuoto e verificare la mappatura attuale](07_calibration_and_mapping.md)
