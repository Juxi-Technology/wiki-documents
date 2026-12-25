---
title: "Tutorial passo passo di eFlesh"
description: "Questa serie presenta le istruzioni operative in 14 tutorial ordinati. Ogni lezione indica obiettivo, prerequisiti, procedura e verifiche di completamento."
---

# Tutorial passo passo di eFlesh

Questa serie presenta le istruzioni operative in 14 tutorial ordinati. Ogni lezione indica obiettivo, prerequisiti, procedura e verifiche di completamento. Il manuale completo è la [Guida utente di eFlesh](../eFlesh_User_Guide.md).

Eseguire tutti i comandi dalla radice del progetto `eFlesh`. `COMx` è un segnaposto per la porta seriale e deve essere sostituito con la porta locale effettiva prima dell'esecuzione. La configurazione fornita usa `port: null` e non preseleziona una porta.

Scegliere la soluzione con controller nel Passo 03. Dopo aver selezionato ESP32-S3 Super Mini o la soluzione ufficiale QT Py/SAMD21, compilare e caricare l'ambiente corrispondente nel Passo 04.

| Ordine | Tutorial | Obiettivo di apprendimento | Quando usarlo |
|---|---|---|---|
| 01 | [Sistema e ambito di utilizzo](01_project_overview.md) | Comprendere la catena del segnale, i punti di ingresso e l'ambito di utilizzo | Obbligatorio |
| 02 | [Ambiente e sicurezza](02_environment_and_safety.md) | Installare le dipendenze sul PC e rivedere sicurezza e limiti degli output | Obbligatorio |
| 03 | [Collegamento dell'hardware](03_hardware_connections.md) | Collegare ESP32-S3 o la soluzione ufficiale QT Py/SAMD21 | Obbligatorio; scegliere una soluzione |
| 04 | [Compilazione e caricamento del firmware](04_build_and_flash.md) | Compilare e caricare l'ambiente selezionato | Obbligatorio |
| 05 | [Lettura dei dati e visualizzazione](05_stream_and_visualize.md) | Visualizzare i dati in tempo reale e confermare che il collegamento al PC funzioni | Obbligatorio |
| 06 | [Acquisizione CSV](06_capture_csv.md) | Salvare i dati e rivedere le statistiche di rumore | Consigliato |
| 07 | [Calibrazione a vuoto e mappatura attuale](07_calibration_and_mapping.md) | Aggiornare la baseline a vuoto e mantenere la mappatura attuale | Obbligatorio dopo modifiche al gruppo o deriva |
| 08 | [Confronto in campo zero durante la sostituzione di una scheda](08_compare_boards.md) | Confrontare i dati a vuoto di schede 5X diverse | In caso di sostituzione di una scheda |
| 09 | [Risposte normali e spaziali](09_model_inference.md) | Eseguire i modelli e interpretare correttamente gli output | Quando si usa l'inferenza |
| 10 | [Notifica di slittamento](10_slip_detection.md) | Eseguire la funzione di notifica e comprenderne l'ambito di allarme | Quando necessario |
| 11 | [Addestramento dei modelli](11_characterization_training.md) | Riaddestrare i modelli con dati personalizzati | Uso da sviluppatore |
| 12 | [Risorse di ricerca e sviluppo strutturale](12_upstream_research.md) | Rivedere i requisiti per le demo robotiche e VisuoSkin | Riferimento per sviluppatori |
| 13 | [Strumenti per strutture e microstrutture](13_structure_and_microstructure.md) | Usare gli script Blender e le risorse per le microstrutture | Uso da sviluppatore |
| 14 | [Problemi comuni e riferimento dei comandi](14_troubleshooting_reference.md) | Risolvere i problemi comuni e consultare i comandi | Riferimento |

## Ordine consigliato

- **Uso di base**: 01 → 02 → 03 → 04 → 05.
- **Acquisizione dei dati e uso dei modelli**: 01 → 02 → 03 → 04 → 05 → 06 → 07 → 09.
- **Sostituzione di una PCB 5X**: completare il Passo 07, eseguire il Passo 08, poi ricalibrare e confermare le direzioni di pressione.
- **Notifica di slittamento**: completare il Passo 07, poi passare al Passo 10.
- **Sviluppo e addestramento**: completare i Passi 01–05, poi usare i Passi 11–13 secondo necessità.
- **Risoluzione dei problemi**: vedere il Passo 14.

