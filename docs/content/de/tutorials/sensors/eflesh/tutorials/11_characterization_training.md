---
title: "Schritt 11: Die offiziellen Charakterisierungsmodelle trainieren"
description: "Trainingsbefehle für Modelle der Normalenrichtung, der räumlichen Reaktion und der Scherkraft sowie ihre Datenanforderungen und Einsatzgrenzen verstehen."
---

# Schritt 11: Die offiziellen Charakterisierungsmodelle trainieren

> **Ziel**: Trainingsbefehle für Modelle der Normalenrichtung, der räumlichen Reaktion und der Scherkraft sowie ihre Datenanforderungen und Einsatzgrenzen verstehen.
>
> **Voraussetzungen**: Schließen Sie Schritt 09 ab, installieren Sie die Trainingsabhängigkeiten und sichern Sie die vorhandenen Gewichte.
>
> **Abschlusszustand**: Modelle können mit den angegebenen Datensätzen neu trainiert werden; die Ausgabegrenzen und die einsetzbaren Modelltypen sind verstanden.

[Zurück zur Tutorial-Übersicht](README.md)

## 11. Modelltraining (Entwicklernutzung)

Für den täglichen Gebrauch ist kein Modelltraining erforderlich. Um mit eigenen Daten neu zu trainieren, verwenden Sie `characterization/train.py`. Sichern Sie zuerst die vorhandenen Gewichte im Verzeichnis `artifacts`.

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

Der Trainer liest `states.csv` und `sensor_post_baselines.csv` und speichert `eflesh_<mode>_mlp128.pt`.

- `normal` verwendet 15 Eingaben und gibt eine relative Reaktion in Normalenrichtung aus.
- `spatial` verwendet 15 Eingaben und gibt eine dreiachsige räumliche Reaktion für die Forschung aus.
- `shear`: Die offiziellen Daten verwenden 30 Eingaben. Ein 5X-PCB kann das offizielle Scherkraftmodell weder direkt trainieren noch betreiben; erforderlich sind zwei taktile Eingaben oder eine angepasste Modellstruktur.

## Abschlusskontrolle

- [ ] Die vorhandenen Gewichte wurden vor dem Neutraining gesichert
- [ ] Der gewählte Modus passt zu den Eingabedimensionen
- [ ] Es ist klar, dass die räumliche Reaktion nur für die Forschung bestimmt ist und der Scherkraftmodus 30-dimensionale Eingaben erfordert

## Nächster Schritt

- Nächstes Tutorial: [Schritt 12: Upstream-Schlupftraining und VisuoSkin-Forschungscode verstehen](12_upstream_research.md)
- Vorheriges Tutorial: [Schritt 10: Schlupfmeldung verwenden und Geltungsbereich des Alarms verstehen](10_slip_detection.md)
