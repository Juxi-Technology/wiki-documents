---
title: "Étape 07 : Enregistrer la ligne de base à vide et vérifier la correspondance actuelle des canaux"
description: "Mettre à jour la ligne de base à vide sans contact tout en conservant la correspondance actuelle des canaux."
---

# Étape 07 : Enregistrer la ligne de base à vide et vérifier la correspondance actuelle des canaux

> **Objectif** : Mettre à jour la ligne de base à vide sans contact tout en conservant la correspondance actuelle des canaux.
>
> **Avant de commencer** : Terminer l'étape 05. Retirez tout contact, laissez l'assemblage préchauffer et maintenez-le immobile.
>
> **État final** : La ligne de base à vide est mise à jour dans la configuration, sans que l'ordre et les signes de la correspondance soient remplacés par une supposition.

[Retour au sommaire des tutoriels](README.md)

## 8. Étalonnage et remplacement du matériel

### 8.1 Étalonnage à vide

Retirez tout contact, maintenez l'assemblage immobile et laissez-le préchauffer quelques minutes avant de lancer la commande :

```powershell
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
```

`--no-suggest` conserve l'ordre et les signes actuels des canaux et ne met à jour que le port, la ligne de base à vide et les statistiques d'étalonnage. Relancez l'étalonnage à vide après avoir changé le port du PC, laissé la structure atteindre une température stable ou corrigé une dérive de la ligne de base.

### 8.2 Correspondance des canaux et remplacement de la carte

La configuration `scripts/eflesh_runtime_config.json` fournie contient déjà l'ordre des canaux, les signes XYZ et la ligne de base à vide de l'unité assemblée. L'inférence normale et l'inférence spatiale utilisent directement cette configuration.

Si la carte PCB 5X est remplacée, ou si l'orientation de la carte PCB, la polarité des aimants, l'ordre de câblage ou l'ordre des adresses des capteurs changent, vérifiez à nouveau la correspondance des canaux et les directions d'appui. N'utilisez pas directement la configuration d'une ancienne carte pour l'inférence sur une nouvelle carte.

## Vérifications de fin d'étape

- [ ] L'assemblage était à vide et immobile pendant l'acquisition
- [ ] L'étalonnage indique toujours la correspondance [2,3,4,0,1] et les signes [+1,-1,-1]
- [ ] La configuration a enregistré la nouvelle ligne de base ainsi que les statistiques de bruit et de température

## Étape suivante

- Tutoriel suivant : [Étape 08 : Comparer les lignes de base au champ nul des cartes 5X](08_compare_boards.md)
- Tutoriel précédent : [Étape 06 : Enregistrer et inspecter les données CSV](06_capture_csv.md)
