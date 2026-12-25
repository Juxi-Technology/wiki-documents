---
title: "Étape 11 : Entraîner les modèles officiels de caractérisation"
description: "Comprendre les commandes d'entraînement des modèles normal, spatial et de cisaillement, leurs exigences en matière de données et leurs limites d'applicabilité."
---

# Étape 11 : Entraîner les modèles officiels de caractérisation

> **Objectif** : Comprendre les commandes d'entraînement des modèles normal, spatial et de cisaillement, leurs exigences en matière de données et leurs limites d'applicabilité.
>
> **Avant de commencer** : Terminer l'étape 09, installer les dépendances d'entraînement et sauvegarder les poids existants.
>
> **État final** : Les modèles peuvent être réentraînés sur les jeux de données indiqués ; vous comprenez les limites des sorties et les types de modèles applicables.

[Retour au sommaire des tutoriels](README.md)

## 11. Entraînement des modèles (usage développeur)

L'entraînement des modèles n'est pas nécessaire à l'usage quotidien. Pour réentraîner les modèles avec vos propres données, utilisez `characterization/train.py`. Faites d'abord une copie de sauvegarde des poids existants du répertoire `artifacts`.

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

Le programme d'entraînement lit `states.csv` et `sensor_post_baselines.csv`, puis enregistre `eflesh_<mode>_mlp128.pt`.

- `normal` utilise 15 entrées et produit une réponse normale relative.
- `spatial` utilise 15 entrées et produit une réponse spatiale sur trois axes à des fins de recherche.
- Les données officielles de `shear` utilisent 30 entrées. Une seule carte 5X ne permet pas d'entraîner ni d'exécuter directement le modèle officiel de cisaillement ; deux entrées tactiles ou une structure de modèle modifiée sont nécessaires.

## Vérifications de fin d'étape

- [ ] Les poids existants ont été sauvegardés avant le réentraînement
- [ ] Le mode sélectionné correspond aux dimensions des entrées
- [ ] Le modèle spatial est bien compris comme réservé à la recherche, et le modèle de cisaillement exige une entrée à 30 dimensions

## Étape suivante

- Tutoriel suivant : [Étape 12 : Comprendre l'entraînement au glissement en amont et le code de recherche VisuoSkin](12_upstream_research.md)
- Tutoriel précédent : [Étape 10 : Utiliser la notification de glissement et comprendre la portée des alertes](10_slip_detection.md)
