---
title: "Passo 01: comprendere il sistema eFlesh e l'ambito di utilizzo"
description: "Comprendere la catena del segnale del sistema, i punti di ingresso delle funzioni e l'ambito di utilizzo."
---

# Passo 01: comprendere il sistema eFlesh e l'ambito di utilizzo

> **Obiettivo**: Comprendere la catena del segnale del sistema, i punti di ingresso delle funzioni e l'ambito di utilizzo.
>
> **Prima di iniziare**: Nessuno. Leggere prima questo passo; non è necessario alcun collegamento hardware.
>
> **Stato di completamento**: Saper spiegare come i segnali viaggiano dai sensori magnetici al PC e comprendere lo scopo e i limiti di ciascuna funzione.

[Torna all'indice dei tutorial](README.md)

Questo progetto è un'implementazione locale dell'approccio open source **eFlesh** al rilevamento tattile magnetico. La guida è destinata a clienti e utenti abituali e illustra cablaggio, caricamento del firmware, acquisizione dei dati, calibrazione, output dei modelli e notifiche di slittamento. La guida cita gli autori originali di eFlesh e l'articolo e riporta la licenza e i nomi dei file.

## 1. Funzioni e ambito di utilizzo

| Funzione | Punto di ingresso | Utilizzo |
|---|---|---|
| Soluzione con controller ESP32-S3 | `esp32s3_supermini` | Soluzione locale fornita con il prodotto; acquisisce a 100 Hz fissi |
| Soluzione ufficiale QT Py | `qt_py_samd21` | Per Adafruit QT Py SAMD21 o Trinket M0 supportato ufficialmente; usa il percorso seriale USB e la temporizzazione ufficiali |
| Lettura del segnale magnetico | `check_eflesh_stream.py` | Legge cinque dispositivi MLX90393 e restituisce 15 assi magnetici più cinque campi di temperatura |
| Acquisizione CSV | `capture_tactile.py` | Salva l'istante di ricezione, l'etichetta, i dati degli assi e le statistiche di rumore |
| Visualizzazione in tempo reale | `visualizer/viz_eflesh.py` | Mostra le variazioni magnetiche in cinque posizioni dei sensori e consente di acquisire una nuova baseline |
| Calibrazione a vuoto | `calibrate_eflesh.py` | Aggiorna la baseline a vuoto mantenendo la mappatura attuale dei canali |
| Risposta normale | `run_characterization.py --model normal` | Mostra la risposta normale relativa alla pressione; non è un valore in newton o grammi |
| Risposta spaziale | `run_characterization.py --model spatial` | Solo a scopo di ricerca; non serve per il posizionamento, la misurazione delle distanze o le coordinate calibrate |
| Notifica di slittamento | `run_slip.py` | Fornisce un avviso sul PC per una perturbazione meccanica. Anche le pressioni forti possono attivarla. Non dimostra uno slittamento reale e non deve essere usato per controllare direttamente una pinza |
| Funzione della forza di taglio | Procedura di addestramento ufficiale | Il modello ufficiale richiede 30 input e non può essere eseguito direttamente con una sola scheda 5X |
| Addestramento dei modelli | `characterization/train.py` | Uso da sviluppatore; riaddestra i modelli normale, spaziale e della forza di taglio |
| Strumenti per strutture | `scripts/make_*.py` | Uso da sviluppatore; richiedono Blender e generano alloggiamenti per magneti, basi, parti separate e componenti SO-101 |
| Risorse per microstrutture | `microstructure/` | Risorse di sviluppo upstream per la generazione e la stampa di microstrutture |

Gli output normale e spaziale sono valori del modello non convertiti in unità di misura fisiche. Per l'uso del prodotto, fare riferimento alle variazioni relative e alle indicazioni operative di questo manuale.

## 2. Componenti del sistema

```text
contact or deformation
→ TPU 95A structure and four encapsulated N52 magnets
→ 5X magnetic sensor PCB with five MLX90393 devices
→ ESP32-S3 or official QT Py SAMD21
→ serial data at 115200 baud
→ PC application
```

Ogni frame contiene cinque gruppi `float32`: `t, x, y, z`. `t` è la temperatura del chip e `x/y/z` sono gli assi magnetici. I modelli sul PC usano i 15 assi magnetici e non usano la temperatura.

## Verifiche di completamento

- [ ] Sono identificate entrambe le soluzioni con controller: ESP32-S3 e la soluzione ufficiale QT Py/SAMD21
- [ ] È chiaro il percorso dei 15 assi magnetici dalla PCB 5X al programma sul PC
- [ ] Sono chiari lo scopo e i limiti di output di ciascuna funzione

## Passo successivo

- Tutorial successivo: [Passo 02: preparare l'ambiente di esecuzione e i limiti di sicurezza](02_environment_and_safety.md)
