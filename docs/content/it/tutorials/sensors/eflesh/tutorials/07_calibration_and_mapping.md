---
title: "Passo 07: registrare la baseline a vuoto e verificare la mappatura attuale"
description: "Aggiornare la baseline a vuoto senza contatto mantenendo la mappatura attuale dei canali."
---

# Passo 07: registrare la baseline a vuoto e verificare la mappatura attuale

> **Obiettivo**: Aggiornare la baseline a vuoto senza contatto mantenendo la mappatura attuale dei canali.
>
> **Prima di iniziare**: Completare il Passo 05. Rimuovere qualsiasi contatto, lasciare riscaldare il gruppo e mantenerlo fermo.
>
> **Stato di completamento**: La baseline a vuoto è aggiornata nella configurazione, mentre l'ordine e i segni della mappatura non vengono sovrascritti da una supposizione.

[Torna all'indice dei tutorial](README.md)

## 8. Calibrazione e sostituzione dell'hardware

### 8.1 Calibrazione a vuoto

Rimuovere qualsiasi contatto, mantenere il gruppo fermo e lasciare riscaldare per qualche minuto prima di eseguire:

```powershell
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
```

`--no-suggest` mantiene l'ordine e i segni attuali dei canali e aggiorna solo la porta, la baseline a vuoto e le statistiche di calibrazione. Eseguire di nuovo la calibrazione a vuoto dopo aver cambiato la porta del PC, dopo che la struttura ha raggiunto una temperatura stabile o dopo aver corretto una deriva della baseline.

### 8.2 Mappatura e sostituzione della scheda

Il file `scripts/eflesh_runtime_config.json` fornito contiene già l'ordine dei canali, i segni XYZ e la baseline a vuoto dell'unità assemblata. L'inferenza normale e quella spaziale usano direttamente questa configurazione.

Se si sostituisce la PCB 5X o se cambiano l'orientamento della PCB, la polarità dei magneti, l'ordine di cablaggio o l'ordine degli indirizzi dei sensori, verificare di nuovo la mappatura dei canali e le direzioni di pressione. Non usare direttamente la configurazione di una scheda precedente per l'inferenza su una nuova scheda.

## Verifiche di completamento

- [ ] Il gruppo era senza carico e fermo durante l'acquisizione
- [ ] La calibrazione riporta ancora la mappatura [2,3,4,0,1] e i segni [+1,-1,-1]
- [ ] La configurazione contiene ora la nuova baseline, il rumore e le statistiche di temperatura

## Passo successivo

- Tutorial successivo: [Passo 08: confrontare le baseline di campo zero tra schede 5X](08_compare_boards.md)
- Tutorial precedente: [Passo 06: acquisire e ispezionare i dati CSV](06_capture_csv.md)
