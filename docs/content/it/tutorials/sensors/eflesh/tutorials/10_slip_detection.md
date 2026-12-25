---
title: "Passo 10: usare la notifica di slittamento e comprenderne l'ambito"
description: "Eseguire la funzione di notifica di slittamento e comprendere che un allarme indica solo una perturbazione meccanica."
---

# Passo 10: usare la notifica di slittamento e comprenderne l'ambito

> **Obiettivo**: Eseguire la funzione di notifica di slittamento e comprendere che un allarme indica solo una perturbazione meccanica.
>
> **Prima di iniziare**: Completare il Passo 07, con il sistema calibrato e il file del classificatore di slittamento disponibile.
>
> **Stato di completamento**: La funzione di notifica di slittamento funziona; gli allarmi non controllano una pinza e non dimostrano da soli uno slittamento reale.

[Torna all'indice dei tutorial](README.md)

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

## Verifiche di completamento

- [ ] Lo script legge la configurazione e completa l'inferenza a 50 Hz
- [ ] È chiaro che anche le pressioni forti attivano allarmi
- [ ] L'allarme non è collegato direttamente a un attuatore

## Passo successivo

- Tutorial successivo: [Passo 11: addestrare i modelli ufficiali di caratterizzazione](11_characterization_training.md)
- Tutorial precedente: [Passo 09: eseguire l'inferenza della forza normale e della posizione spaziale](09_model_inference.md)
