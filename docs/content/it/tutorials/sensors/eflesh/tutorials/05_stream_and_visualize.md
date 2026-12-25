---
title: "Passo 05: verificare il primo flusso e la visualizzazione in tempo reale"
description: "Confermare che il PC riceva frame da 5 sensori a circa 100 Hz e osservare le variazioni magnetiche in Pygame."
---

# Passo 05: verificare il primo flusso e la visualizzazione in tempo reale

> **Obiettivo**: Confermare che il PC riceva frame da 5 sensori a circa 100 Hz e osservare le variazioni magnetiche in Pygame.
>
> **Prima di iniziare**: Completare il Passo 04. Il firmware della soluzione selezionata è stato caricato, la scheda è collegata al PC e la sua porta seriale è libera.
>
> **Stato di completamento**: Il controllo del flusso riporta circa 100 Hz e i valori medi di tutti e cinque i sensori; la visualizzazione si apre e consente di acquisire una nuova baseline.

[Torna all'indice dei tutorial](README.md)

## 6. Lettura dei dati e visualizzazione in tempo reale

Eseguire dalla radice del progetto:

```powershell
cd eFlesh

# Check data reading
python scripts\check_eflesh_stream.py --port COMx --seconds 5

# Open live visualization
python visualizer\viz_eflesh.py --port COMx
```

Il lettore mostra la porta, la frequenza dei frame, l'intervallo dei valori e i valori medi di temperatura e X/Y/Z per S0–S4. Un flusso ESP32-S3 normale ha una frequenza di circa 100 Hz e tutti e cinque i sensori devono riportare valori normali, senza lunghi periodi a zero o valori anomali fissi.

La finestra di visualizzazione mostra le variazioni magnetiche in cinque posizioni dei sensori: le linee verdi indicano le variazioni XY, i cerchi rossi indicano le variazioni Z e `No Contact` compare quando la variazione totale è piccola. Fare clic nella finestra o premere `B` per acquisire una nuova baseline. Chiudere la finestra per arrestare il programma. Prima di avviare il visualizzatore, chiudere gli altri programmi che usano la porta seriale.

## Verifiche di completamento

- [ ] La frequenza del flusso è di circa 100 Hz
- [ ] S0–S4 mostrano valori normali per tutti gli assi magnetici
- [ ] Fare clic nella finestra o premere B per acquisire una nuova baseline

## Passo successivo

- Tutorial successivo: [Passo 06: acquisire e ispezionare i dati CSV](06_capture_csv.md)
- Tutorial precedente: [Passo 04: compilare e caricare il firmware per entrambe le soluzioni](04_build_and_flash.md)
