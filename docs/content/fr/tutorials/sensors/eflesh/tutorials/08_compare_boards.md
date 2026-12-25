---
title: "Étape 08 : Comparer les lignes de base au champ nul des cartes 5X"
description: "Lors du remplacement d'une carte PCB 5X, comparer les décalages, la température, le bruit et la corrélation des cartes à l'aide d'instantanés distincts."
---

# Étape 08 : Comparer les lignes de base au champ nul des cartes 5X

> **Objectif** : Lors du remplacement d'une carte PCB 5X, comparer les décalages, la température, le bruit et la corrélation des cartes à l'aide d'instantanés distincts.
>
> **Avant de commencer** : Terminer l'étape 07 et préparer des instantanés à vide pour deux cartes. Réalisez cette étape lors du remplacement d'une carte, et non à chaque démarrage.
>
> **État final** : Un résultat de comparaison au champ nul est produit pour les deux cartes, et la corrélation ne remplace pas la confirmation des directions d'appui.

[Retour au sommaire des tutoriels](README.md)

## 8. Étalonnage et remplacement du matériel

### 8.3 Comparer les données au champ nul de différentes cartes 5X

Pour comparer deux cartes, enregistrez un instantané distinct pour chaque carte et ne modifiez pas la configuration d'exécution active :

```powershell
# Save a snapshot after empty-load calibration
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# Power off, swap boards, power on, and warm up; save the new board to a separate snapshot
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# Compare zero-field data
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

Le résultat liste les décalages au champ nul, le bruit, la température et la corrélation de chaque capteur. Cet outil compare uniquement des données sans charge et ne détermine pas les directions d'appui. Avant toute inférence sur une nouvelle carte, réétalonnez-la et confirmez la correspondance des directions.

## Vérifications de fin d'étape

- [ ] Chaque carte dispose de son propre instantané
- [ ] Le rapport inclut les décalages, la température, le bruit RMS et la corrélation
- [ ] Aucun ancien instantané n'est utilisé pour l'inférence normale sur une carte de remplacement

## Étape suivante

- Tutoriel suivant : [Étape 09 : Exécuter l'inférence de force normale et de position spatiale](09_model_inference.md)
- Tutoriel précédent : [Étape 07 : Enregistrer la ligne de base à vide et vérifier la correspondance actuelle des canaux](07_calibration_and_mapping.md)
