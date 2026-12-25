---
title: "Étape 01 : Comprendre le système eFlesh et son périmètre d'utilisation"
description: "Comprendre la chaîne de signaux du système, les points d'entrée des fonctionnalités et le périmètre d'utilisation."
---

# Étape 01 : Comprendre le système eFlesh et son périmètre d'utilisation

> **Objectif** : Comprendre la chaîne de signaux du système, les points d'entrée des fonctionnalités et le périmètre d'utilisation.
>
> **Avant de commencer** : Aucun prérequis. Lisez d'abord cette étape ; aucun branchement matériel n'est nécessaire.
>
> **État final** : Expliquer le trajet des signaux depuis les capteurs magnétiques jusqu'au PC et comprendre le rôle et les limites de chaque fonction.

[Retour au sommaire des tutoriels](README.md)

Ce projet est une implémentation locale de l'approche open source de perception tactile magnétique **eFlesh**. Ce guide s'adresse aux clients et aux utilisateurs au quotidien et explique le câblage, la programmation du micrologiciel, l'acquisition des données, l'étalonnage, les sorties des modèles et les notifications de glissement. Les références aux auteurs d'origine d'eFlesh, à l'article, à la licence et aux noms de fichiers sont conservées.

## 1. Fonctions et périmètre

| Fonction | Point d'entrée | Utilisation |
|---|---|---|
| Variante de contrôleur ESP32-S3 | `esp32s3_supermini` | Variante locale fournie avec le produit ; acquisition à une fréquence fixe de 100 Hz |
| Variante officielle QT Py | `qt_py_samd21` | Pour une carte Adafruit QT Py SAMD21 ou une carte Trinket M0 officiellement prise en charge ; utilise le chemin série USB et le cadencement officiels |
| Lecture des signaux magnétiques | `check_eflesh_stream.py` | Lit cinq capteurs MLX90393 et fournit 15 axes magnétiques ainsi que cinq champs de température |
| Acquisition CSV | `capture_tactile.py` | Enregistre l'heure de réception, l'étiquette, les données d'axes et les statistiques de bruit |
| Visualisation en temps réel | `visualizer/viz_eflesh.py` | Affiche les variations magnétiques aux cinq positions des capteurs et permet de définir une nouvelle ligne de base |
| Étalonnage à vide | `calibrate_eflesh.py` | Met à jour la ligne de base à vide tout en conservant la correspondance actuelle des canaux |
| Réponse normale | `run_characterization.py --model normal` | Affiche la réponse normale relative à un appui ; ne donne pas une valeur en newtons ou en grammes |
| Réponse spatiale | `run_characterization.py --model spatial` | Réservée à l'observation en recherche ; ne convient pas au positionnement, à la mesure de distance ni à des coordonnées étalonnées |
| Notification de glissement | `run_slip.py` | Émet une alerte côté PC en cas de perturbation mécanique. Des appuis forts peuvent aussi la déclencher. Elle ne prouve pas un glissement réel et ne doit pas commander directement une pince |
| Fonction de force de cisaillement | Procédure officielle d'entraînement | Le modèle officiel nécessite 30 entrées et ne peut pas être exécuté directement sur une seule carte 5X |
| Entraînement des modèles | `characterization/train.py` | Usage développeur ; réentraîne les modèles normal, spatial ou de cisaillement |
| Outils de structure | `scripts/make_*.py` | Usage développeur ; nécessitent Blender et génèrent des logements d'aimants, des bases, des pièces en deux parties et des composants SO-101 |
| Ressources de microstructure | `microstructure/` | Ressources de développement amont pour la génération et l'impression de microstructures |

Les sorties normale et spatiale sont des valeurs de modèle sans conversion en unités de mesure physiques. Pour l'utilisation du produit, fiez-vous aux variations relatives et aux consignes d'utilisation de ce manuel.

## 2. Composants du système

```text
contact or deformation
→ TPU 95A structure and four encapsulated N52 magnets
→ 5X magnetic sensor PCB with five MLX90393 devices
→ ESP32-S3 or official QT Py SAMD21
→ serial data at 115200 baud
→ PC application
```

Chaque trame contient cinq groupes `float32` : `t, x, y, z`. `t` correspond à la température de la puce et `x/y/z` aux axes magnétiques. Les modèles exécutés sur l'hôte utilisent les 15 axes magnétiques et n'utilisent pas la température.

## Vérifications de fin d'étape

- [ ] Les deux variantes de contrôleur sont identifiées : ESP32-S3 et la variante officielle QT Py/SAMD21
- [ ] Le trajet des 15 axes magnétiques depuis la carte PCB 5X jusqu'au programme hôte est compris
- [ ] Le rôle et les limites de sortie de chaque fonction sont compris

## Étape suivante

- Tutoriel suivant : [Étape 02 : Préparer l'environnement d'exécution et les limites de sécurité](02_environment_and_safety.md)
