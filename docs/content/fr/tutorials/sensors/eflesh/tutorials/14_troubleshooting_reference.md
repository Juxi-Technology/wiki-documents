---
title: "Étape 14 : Dépannage et référence des commandes"
description: "Diagnostiquer les symptômes courants et retrouver au même endroit les commandes de chaque étape."
---

# Étape 14 : Dépannage et référence des commandes

> **Objectif** : Diagnostiquer les symptômes courants et retrouver au même endroit les commandes de chaque étape.
>
> **Avant de commencer** : Suivre les étapes dans l'ordre jusqu'à l'étape en cours, puis consulter l'entrée concernée en cas de problème.
>
> **État final** : Vérifier d'abord l'alimentation, le câblage, le port et le débit en bauds avant de diagnostiquer un problème de micrologiciel, de ligne de base ou de modèle.

[Retour au sommaire des tutoriels](README.md)

## 15. Problèmes courants

| Symptôme | Vérification et action |
|---|---|
| Aucun port COM | Vérifiez le câble de données et le mode USB. Le Gestionnaire de périphériques Windows doit afficher un périphérique série USB avec `303A:1001`. Utilisez `esptool chip_id` pour une vérification de la puce en lecture seule. |
| Le port existe, mais aucune donnée n'arrive | Vérifiez qu'aucun autre logiciel n'utilise le port et que le micrologiciel de ce projet est bien programmé. Pour l'ESP32-S3, utilisez l'option USB CDC On Boot ou le port UART approprié. |
| La fréquence de trame n'est pas de 100 Hz | Vérifiez que l'ESP32-S3 utilise l'environnement `esp32s3_supermini` et la définition de carte fournie avec le projet. |
| Certains canaux restent à zéro ou tous les canaux semblent anormaux | Coupez l'alimentation et vérifiez le 3,3 V, GND, SDA/SCL, les connecteurs et les connexions des capteurs. |
| Le bruit ou la ligne de base dérive lentement | Laissez chauffer pendant plusieurs minutes, laissez l'assemblage à vide et immobile, puis réétalonnez. Tenez les mains, les objets ferromagnétiques et les outils magnétiques puissants à l'écart pendant l'utilisation. |
| Le sens de la réponse normale ou spatiale paraît incorrect | Vérifiez l'ordre et les signes dans `scripts/eflesh_runtime_config.json`. Confirmez que l'orientation de la carte PCB, la polarité des aimants et l'ordre de câblage n'ont pas changé. |
| La sortie normale est légèrement négative à vide | Le modèle présente un décalage à vide. Réétalonnez lorsque l'assemblage est à vide et stable. La sortie n'est pas une valeur de force étalonnée. |
| La sortie spatiale varie brusquement | L'entrée se situe en dehors de la plage adaptée au modèle spatial. Réduisez la force d'appui. La sortie spatiale est destinée uniquement à l'observation en recherche. |
| La notification de glissement apparaît au repos ou pendant des appuis forts | Au repos, vérifiez d'abord les connexions et la ligne de base. Pendant des appuis forts, l'alerte constitue une notification de perturbation et ne prouve pas un glissement réel. |

## 17. Index des commandes

```powershell
cd eFlesh
mkdir data -Force
python scripts\check_eflesh_stream.py --port COMx --seconds 5
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\capture.csv --label test
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25
python scripts\run_slip.py --port COMx --seconds 0
python visualizer\viz_eflesh.py --port COMx
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

Ce dépôt est la version d'ingénierie locale d'eFlesh. L'article, le code, la licence et les noms des fichiers de modèles d'origine du projet eFlesh amont restent attribués à leurs sources respectives.

## Vérifications de fin d'étape

- [ ] Les problèmes série sont d'abord vérifiés dans le Gestionnaire de périphériques et par le contrôle des ports occupés
- [ ] Pour les problèmes de données, vérifiez d'abord le 3,3 V, le câblage et l'initialisation des capteurs
- [ ] Dans chaque commande copiée, COMx a été remplacé par le port local réel

## Étape suivante

- Vous avez atteint la fin de la série ordonnée ; revenez au [sommaire des tutoriels](README.md) ou consultez [Dépannage et commandes](14_troubleshooting_reference.md).
- Tutoriel précédent : [Étape 13 : Utiliser les outils Blender de structure et les ressources officielles de microstructure](13_structure_and_microstructure.md)
