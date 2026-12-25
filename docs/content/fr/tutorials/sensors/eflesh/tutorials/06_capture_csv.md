---
title: "Étape 06 : Enregistrer et inspecter les données CSV"
description: "Enregistrer l'horodatage de chaque trame, les étiquettes et tous les champs des capteurs, puis utiliser les statistiques de bruit pour évaluer la qualité du signal."
---

# Étape 06 : Enregistrer et inspecter les données CSV

> **Objectif** : Enregistrer l'horodatage de chaque trame, les étiquettes et tous les champs des capteurs, puis utiliser les statistiques de bruit pour évaluer la qualité du signal.
>
> **Avant de commencer** : Terminer l'étape 05, avec un flux stable et le port série local réel connu.
>
> **État final** : Un fichier CSV est généré avec les colonnes attendues, et le nombre de trames, la fréquence ainsi que les statistiques de bruit par capteur peuvent être interprétés.

[Retour au sommaire des tutoriels](README.md)

## 7. Acquisition des données CSV

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

Les colonnes sont `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`. `time` correspond à l'heure de réception de la trame par le PC.

À la fin, le programme indique le nombre de trames, la fréquence et la durée, puis liste la moyenne initiale, la moyenne finale et l'écart type de chaque axe. Utilisez ces valeurs pour vérifier le bruit au repos et la dérive de la ligne de base.

## Vérifications de fin d'étape

- [ ] Le CSV contient l'horodatage, l'étiquette et les valeurs t/x/y/z pour S0 à S4
- [ ] La fréquence indiquée est d'environ 100 Hz
- [ ] Le bruit au repos et la dérive peuvent être évalués à partir des statistiques

## Étape suivante

- Tutoriel suivant : [Étape 07 : Enregistrer la ligne de base à vide et vérifier la correspondance actuelle des canaux](07_calibration_and_mapping.md)
- Tutoriel précédent : [Étape 05 : Vérifier le premier flux et la visualisation en temps réel](05_stream_and_visualize.md)
