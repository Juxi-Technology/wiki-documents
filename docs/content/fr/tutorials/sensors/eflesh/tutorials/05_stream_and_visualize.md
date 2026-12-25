---
title: "Étape 05 : Vérifier le premier flux et la visualisation en temps réel"
description: "Confirmer que l'hôte reçoit des trames de 5 capteurs à environ 100 Hz et observer les variations magnétiques dans Pygame."
---

# Étape 05 : Vérifier le premier flux et la visualisation en temps réel

> **Objectif** : Confirmer que l'hôte reçoit des trames de 5 capteurs à environ 100 Hz et observer les variations magnétiques dans Pygame.
>
> **Avant de commencer** : Terminer l'étape 04. La variante sélectionnée est programmée, connectée au PC, et son port série est libre.
>
> **État final** : La vérification du flux indique environ 100 Hz et affiche les moyennes des cinq capteurs ; la visualisation s'ouvre et permet de définir une nouvelle ligne de base.

[Retour au sommaire des tutoriels](README.md)

## 6. Lecture des données et visualisation en temps réel

Exécutez les commandes depuis la racine du projet :

```powershell
cd eFlesh

# Check data reading
python scripts\check_eflesh_stream.py --port COMx --seconds 5

# Open live visualization
python visualizer\viz_eflesh.py --port COMx
```

Le programme de lecture affiche le port, la fréquence de trame, la plage de valeurs ainsi que les moyennes de température et d'axes X/Y/Z pour S0 à S4. Un flux ESP32-S3 normal se situe autour de 100 Hz, et les cinq capteurs doivent tous fournir des valeurs normales, sans longues périodes à zéro ni valeurs anormales figées.

La fenêtre de visualisation affiche les variations magnétiques aux cinq positions des capteurs : les lignes vertes indiquent les variations XY, les cercles rouges les variations Z, et `No Contact` s'affiche lorsque la variation totale est faible. Cliquez dans la fenêtre ou appuyez sur `B` pour définir une nouvelle ligne de base. Fermez la fenêtre pour arrêter le programme. Fermez les autres logiciels utilisant le port série avant de lancer le visualiseur.

## Vérifications de fin d'étape

- [ ] La fréquence du flux est d'environ 100 Hz
- [ ] S0 à S4 affichent tous des valeurs normales sur les axes magnétiques
- [ ] Un clic dans la fenêtre ou un appui sur B définit une nouvelle ligne de base

## Étape suivante

- Tutoriel suivant : [Étape 06 : Enregistrer et inspecter les données CSV](06_capture_csv.md)
- Tutoriel précédent : [Étape 04 : Compiler et programmer le micrologiciel pour les deux variantes](04_build_and_flash.md)
