---
title: "Passo 06: acquisire e ispezionare i dati CSV"
description: "Salvare timestamp, etichette e tutti i campi dei sensori frame per frame, poi usare le statistiche di rumore per valutare la qualità del segnale."
---

# Passo 06: acquisire e ispezionare i dati CSV

> **Obiettivo**: Salvare timestamp, etichette e tutti i campi dei sensori frame per frame, poi usare le statistiche di rumore per valutare la qualità del segnale.
>
> **Prima di iniziare**: Completare il Passo 05, con un flusso stabile e la porta seriale locale effettiva nota.
>
> **Stato di completamento**: Viene generato un file CSV con le colonne previste ed è possibile interpretare il numero di frame, la frequenza e le statistiche di rumore per ciascun sensore.

[Torna all'indice dei tutorial](README.md)

## 7. Acquisizione dei dati CSV

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

Le colonne sono `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`. `time` registra il momento in cui il PC ha ricevuto il frame.

Al termine, il programma riporta il numero di frame, la frequenza e la durata e indica, per ogni asse, il valore medio iniziale, il valore medio finale e la deviazione standard. Usare questi valori per controllare il rumore a riposo e la deriva della baseline.

## Verifiche di completamento

- [ ] Il CSV contiene tempo, etichetta e t/x/y/z per S0–S4
- [ ] La frequenza riportata è di circa 100 Hz
- [ ] Il rumore a riposo e la deriva possono essere valutati dalle statistiche

## Passo successivo

- Tutorial successivo: [Passo 07: registrare la baseline a vuoto e verificare la mappatura attuale](07_calibration_and_mapping.md)
- Tutorial precedente: [Passo 05: verificare il primo flusso e la visualizzazione in tempo reale](05_stream_and_visualize.md)
