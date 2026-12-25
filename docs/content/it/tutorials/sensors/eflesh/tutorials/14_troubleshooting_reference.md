---
title: "Passo 14: risoluzione dei problemi e riferimento dei comandi"
description: "Diagnosticare i sintomi comuni e consultare in un unico punto i comandi di ciascuna fase."
---

# Passo 14: risoluzione dei problemi e riferimento dei comandi

> **Obiettivo**: Diagnosticare i sintomi comuni e consultare in un unico punto i comandi di ciascuna fase.
>
> **Prima di iniziare**: Completare in ordine fino alla fase attuale, poi usare la voce pertinente quando si verifica un problema.
>
> **Stato di completamento**: Controllare anzitutto alimentazione, cablaggio, porta e velocità in baud, prima di diagnosticare problemi di firmware, baseline o modello.

[Torna all'indice dei tutorial](README.md)

## 15. Problemi comuni

| Sintomo | Controllo e azione |
|---|---|
| Nessuna porta COM | Controllare il cavo dati e la modalità USB. In Gestione dispositivi di Windows dovrebbe comparire un dispositivo seriale USB con `303A:1001`. Usare `esptool chip_id` per una verifica del chip in sola lettura. |
| La porta esiste ma non arrivano dati | Verificare che nessun altro software stia usando la porta e che sia stato caricato il firmware di questo progetto. Per ESP32-S3, usare USB CDC On Boot o la UART corretta. |
| La frequenza dei frame non è 100 Hz | Verificare che ESP32-S3 usi l'ambiente `esp32s3_supermini` e la definizione della scheda inclusa nel progetto. |
| Alcuni canali restano a zero o tutti sembrano anomali | Spegnere e controllare 3.3 V, GND, SDA/SCL, connettori e collegamenti dei sensori. |
| Il rumore o la baseline presentano una deriva lenta | Lasciare riscaldare per diversi minuti, tenere il gruppo senza carico e fermo, poi ricalibrare. Durante l'uso, tenere lontani dal gruppo le mani, gli oggetti ferromagnetici e gli strumenti magnetici potenti. |
| La direzione della risposta normale o spaziale sembra errata | Controllare l'ordine e i segni in `scripts/eflesh_runtime_config.json`. Verificare che l'orientamento della PCB, la polarità dei magneti e l'ordine di cablaggio non siano cambiati. |
| L'output normale è leggermente negativo a vuoto | Il modello ha un offset a vuoto. Ricalibrare quando il gruppo è senza carico e stabile. L'output non è un valore di forza calibrato. |
| L'output spaziale cambia bruscamente | L'input è fuori dall'intervallo adatto al modello spaziale. Ridurre la forza applicata. L'output spaziale serve solo a scopo di ricerca. |
| La notifica di slittamento compare a riposo o durante pressioni forti | A riposo, controllare anzitutto i collegamenti e la baseline. Durante pressioni forti, l'allarme è una notifica di perturbazione e non dimostra uno slittamento reale. |

## 17. Indice dei comandi

```powershell
cd eFlesh
mkdir data -Force
python scripts\check_eflesh_stream.py --port COMx --seconds 5
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\capture.csv --label test
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25
python scripts\run_slip.py --port COMx --seconds 0
python visualizer\viz_eflesh.py --port COMx
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

Questo repository contiene la release ingegneristica locale di eFlesh. L'articolo, il codice, la licenza e i nomi originali dei file dei modelli upstream di eFlesh continuano a essere attribuiti alle rispettive fonti.

## Verifiche di completamento

- [ ] I problemi seriali vanno verificati anzitutto in Gestione dispositivi, controllando le porte occupate
- [ ] Per i problemi dei dati, verificare anzitutto 3.3 V, cablaggio e inizializzazione dei sensori
- [ ] Ogni COMx nei comandi copiati è stato sostituito con la porta locale effettiva

## Passo successivo

- Questa è la fine della serie ordinata; tornare all'[indice dei tutorial](README.md) o consultare [Risoluzione dei problemi e comandi](14_troubleshooting_reference.md).
- Tutorial precedente: [Passo 13: usare gli strumenti per le strutture in Blender e le risorse ufficiali per le microstrutture](13_structure_and_microstructure.md)
