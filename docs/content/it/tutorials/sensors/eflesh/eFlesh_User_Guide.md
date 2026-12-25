---
title: "Guida utente di eFlesh"
description: "Questo progetto è un'implementazione locale dell'approccio open source eFlesh al rilevamento tattile magnetico. La guida è destinata a clienti e utenti abituali e illustra cablaggio, caricamento del firmware, acquisizione dei dati, calibrazione, output dei modelli e notifiche di slittamento."
---

# Guida utente di eFlesh

Soluzione ufficiale QT Py/SAMD21 e soluzione locale ESP32-S3 Super Mini

> Tutorial passo passo: [Indice ordinato dei tutorial](tutorials/README.md)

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

## 3. Ambiente PC

Windows è supportato. Si consiglia Python 3.10. Installare:

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

La compilazione del firmware richiede PlatformIO 6. PlatformIO scarica la piattaforma, il framework e il compilatore necessari alla prima compilazione. Gli script per Blender richiedono un'installazione separata di Blender e vanno eseguiti nell'ambiente Python di Blender.

## 4. Collegamenti hardware

Nei comandi seguenti, `COMx` è un segnaposto per la porta seriale effettiva mostrata in Gestione dispositivi, ad esempio `COM3`. La configurazione fornita usa `port: null` e non preseleziona una porta per un computer specifico.

### 4.1 ESP32-S3 Super Mini

Usare i pin I²C predefiniti della variante `esp32s3` di Arduino:

| PCB 5X J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **Solo 3.3 V; mai 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

Verificare i nomi dei segnali e l'ordine dei pin invece di affidarsi al colore dei fili. Il firmware fornito comunica tramite USB nativo con ID dispositivo `VID:PID=303A:1001`. Spegnere prima di sostituire la PCB 5X.

### 4.2 QT Py SAMD21 ufficiale

Usare un Adafruit QT Py SAMD21 (prodotto 4600) o un Trinket M0. Collegare la PCB 5X alla scheda con un cavo Qwiic/STEMMA e la scheda al PC con USB-C. In questa soluzione, il firmware usa automaticamente il percorso `SERIAL_PORT_USBVIRTUAL` ufficiale.

## 5. Compilazione e caricamento

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

Entrambe le schede usano lo stesso codice sorgente del firmware; l'ambiente di build seleziona l'implementazione corrispondente.

ESP32-S3 usa `boards/esp32s3_supermini.json` con 4 MB di Flash e partizioni `default.csv`. Usare l'ambiente `esp32s3_supermini` fornito con il progetto. Non sostituirlo con una configurazione generica da 8 MB o senza PSRAM.

Dopo il caricamento, entrambe le soluzioni comunicano a 115200 baud. ESP32-S3 trasmette a circa 100 Hz. La soluzione ufficiale QT Py mantiene la temporizzazione originale.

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

## 7. Acquisizione dei dati CSV

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

Le colonne sono `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`. `time` registra il momento in cui il PC ha ricevuto il frame.

Al termine, il programma riporta il numero di frame, la frequenza e la durata e indica, per ogni asse, il valore medio iniziale, il valore medio finale e la deviazione standard. Usare questi valori per controllare il rumore a riposo e la deriva della baseline.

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

## 9. Risposte normali e spaziali

```powershell
# Run normal and spatial models until Ctrl+C
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25 --csv data\live_characterization.csv

# Run for 10 seconds
python scripts\run_characterization.py --port COMx --model both --seconds 10
```

Per usare solo il modello normale, sostituire `--model both` con `--model normal`. Per usare solo il modello spaziale, usare `--model spatial`.

Il programma legge 15 assi magnetici, applica l'ordine e i segni configurati, sottrae la baseline a vuoto e restituisce una risposta normale monodimensionale o una risposta spaziale tridimensionale. I modelli vengono eseguiti sul PC; la scheda di sviluppo acquisisce solo i segnali magnetici.

- **Risposta normale**: il valore aumenta durante una pressione e diminuisce dopo il rilascio. Non è convertito in newton o grammi. Usarla per la direzione della pressione e la variazione relativa, non come valore di forza calibrato.
- **Risposta spaziale**: l'output è una variazione `x/y/z` su tre assi a scopo di ricerca. Non è stata stabilita una mappatura affidabile dalla posizione al valore numerico. Non usarla per misurazioni dimensionali, posizionamento preciso o controllo a ciclo chiuso.

Quando si imposta `--csv`, il file di predizione contiene il tempo, 15 delta mappati, l'output normale e i valori `x/y/z` spaziali.

## 10. Notifica di slittamento

```powershell
python scripts\run_slip.py --port COMx --seconds 10 --csv data\live_slip.csv
```

Il programma legge 15 assi magnetici, applica un livellamento e una finestra temporale e invia una notifica di slittamento sul PC. In caso di allarme, il terminale stampa `SLIP ALARM` e registra il risultato nel file CSV indicato.

Utilizzo:

- Questa funzione segnala un cambiamento rapido dello stato di contatto. Non deve continuare a generare allarmi mentre l'oggetto è fermo o viene tenuto normalmente.
- Anche pressioni forti, rilasci rapidi o urti possono attivare un allarme. Un allarme indica che è stata rilevata una perturbazione evidente; non dimostra da solo che un oggetto stia slittando.
- Il programma non si collega a una pinza né la controlla. Non usare il suo allarme direttamente per aprire una pinza, attivare un arresto di emergenza o comandare un altro attuatore.
- Per un compito di presa specifico, osservare il comportamento dell'allarme con la velocità, la forza e il materiale di contatto effettivi prima di decidere se usarlo.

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

## 12. Risorse di ricerca upstream e di sviluppo strutturale

La demo robotica in `slip_detection/` richiede un robot Stretch, telecamere, i servizi AnySkin/reskin, `openteach` e altre infrastrutture esterne. `visuoskin/` è un modulo separato di ricerca su policy visuo-tattili. La sua configurazione predefinita richiede quattro viste da telecamera, due sensori tattili 15D, dimostrazioni con xArm e una GPU, e non include pesi della policy pronti all'uso. Queste risorse sono destinate agli sviluppatori e non fanno parte dell'uso quotidiano.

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

## 16. Sicurezza e limiti

- Collegare VDD **solo a 3.3 V**, mai a 5 V.
- I magneti N52 sono incapsulati e non richiedono alimentazione. Non smontarli, non riscaldarli e non forarli. Tenerli lontani da bambini, carte magnetiche, impianti medici e dispositivi sensibili ai campi magnetici.
- Motori, encoder magnetici, altoparlanti, strumenti magnetici potenti e materiali ferromagnetici possono disturbare le letture.
- La risposta normale non è un valore calibrato in newton o grammi. La risposta spaziale non è una base per il posizionamento o la misurazione dimensionale. Un allarme di slittamento da solo non dimostra uno slittamento reale e non deve essere usato come segnale di controllo di un attuatore.
- Non sono forniti l'inferenza dei modelli a bordo, gli allarmi di slittamento a bordo, il trasferimento dati Wi-Fi/BLE e il controllo della pinza.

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

