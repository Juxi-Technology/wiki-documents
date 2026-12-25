---
title: "Passo 02: preparare l'ambiente di esecuzione e i limiti di sicurezza"
description: "Installare le dipendenze sul PC e rivedere i limiti di sicurezza per alimentazione, magneti e output dei modelli."
---

# Passo 02: preparare l'ambiente di esecuzione e i limiti di sicurezza

> **Obiettivo**: Installare le dipendenze sul PC e rivedere i limiti di sicurezza per alimentazione, magneti e output dei modelli.
>
> **Prima di iniziare**: Completare il Passo 01 e comprendere i componenti del sistema.
>
> **Stato di completamento**: Le dipendenze per il PC sono installate, è chiaro che VDD va collegato solo a 3.3 V e gli output dei modelli possono essere interpretati correttamente.

[Torna all'indice dei tutorial](README.md)

## 3. Ambiente PC

Windows è supportato. Si consiglia Python 3.10. Installare:

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

La compilazione del firmware richiede PlatformIO 6. PlatformIO scarica la piattaforma, il framework e il compilatore necessari alla prima compilazione. Gli script per Blender richiedono un'installazione separata di Blender e vanno eseguiti nell'ambiente Python di Blender.

## 16. Sicurezza e limiti

- Collegare VDD **solo a 3.3 V**, mai a 5 V.
- I magneti N52 sono incapsulati e non richiedono alimentazione. Non smontarli, non riscaldarli e non forarli. Tenerli lontani da bambini, carte magnetiche, impianti medici e dispositivi sensibili ai campi magnetici.
- Motori, encoder magnetici, altoparlanti, strumenti magnetici potenti e materiali ferromagnetici possono disturbare le letture.
- La risposta normale non è un valore calibrato in newton o grammi. La risposta spaziale non è una base per il posizionamento o la misurazione dimensionale. Un allarme di slittamento da solo non dimostra uno slittamento reale e non deve essere usato come segnale di controllo di un attuatore.
- Non sono forniti l'inferenza dei modelli a bordo, gli allarmi di slittamento a bordo, il trasferimento dati Wi-Fi/BLE e il controllo della pinza.

## Verifiche di completamento

- [ ] Python e le dipendenze per il PC sono installati
- [ ] È confermato che VDD va collegato solo a 3.3 V, mai a 5 V
- [ ] È confermato che l'output del modello normale non è un valore calibrato in N o g

## Passo successivo

- Tutorial successivo: [Passo 03: collegare l'hardware (soluzioni: ESP32-S3 e QT Py/SAMD21 ufficiale)](03_hardware_connections.md)
- Tutorial precedente: [Passo 01: comprendere il sistema eFlesh e l'ambito di utilizzo](01_project_overview.md)
