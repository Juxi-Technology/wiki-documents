---
title: "Passo 09: eseguire l'inferenza della forza normale e della posizione spaziale"
description: "Caricare i checkpoint MLP128 sul PC e comprendere il significato, lo stato e i limiti di entrambi i tipi di output."
---

# Passo 09: eseguire l'inferenza della forza normale e della posizione spaziale

> **Obiettivo**: Caricare i checkpoint MLP128 sul PC e comprendere il significato, lo stato e i limiti di entrambi i tipi di output.
>
> **Prima di iniziare**: Completare il Passo 07. La configurazione di runtime e i checkpoint dei modelli sono disponibili e la porta seriale locale effettiva è stata inserita.
>
> **Stato di completamento**: L'inferenza funziona e può salvare CSV; l'output normale viene usato come risposta relativa e l'output spaziale solo a scopo di ricerca.

[Torna all'indice dei tutorial](README.md)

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

## Verifiche di completamento

- [ ] La modalità normal o both funziona
- [ ] Il CSV contiene tempo, 15 delta mappati e output dei modelli
- [ ] L'output normale non viene interpretato come N/g e l'output spaziale non viene trattato come coordinate calibrate

## Passo successivo

- Tutorial successivo: [Passo 10: usare la notifica di slittamento e comprenderne l'ambito](10_slip_detection.md)
- Tutorial precedente: [Passo 08: confrontare le baseline di campo zero tra schede 5X](08_compare_boards.md)
