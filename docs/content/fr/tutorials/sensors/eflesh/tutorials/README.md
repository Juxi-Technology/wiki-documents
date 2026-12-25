---
title: "Tutoriels eFlesh pas à pas"
description: "Cette série présente le mode d'emploi sous la forme de 14 tutoriels ordonnés. Chaque leçon indique son objectif, ses prérequis, sa procédure et ses vérifications de fin d'étape."
---

# Tutoriels eFlesh pas à pas

Cette série présente les instructions d'utilisation sous la forme de 14 tutoriels ordonnés. Chaque leçon indique son objectif, ses prérequis, sa procédure et ses vérifications de fin d'étape. Le manuel complet est le [Guide d'utilisation eFlesh](../eFlesh_User_Guide.md).

Exécutez toutes les commandes depuis la racine du projet `eFlesh`. `COMx` est un espace réservé pour le port série et doit être remplacé par le port local réel avant l'exécution. La configuration fournie utilise `port: null` et ne présélectionne aucun port pour un ordinateur particulier.

Choisissez la variante de contrôleur à l'étape 03. Après avoir sélectionné l'ESP32-S3 Super Mini ou la variante officielle QT Py/SAMD21, compilez et programmez le micrologiciel avec l'environnement correspondant à l'étape 04.

| Ordre | Tutoriel | Objectif d'apprentissage | Quand l'utiliser |
|---|---|---|---|
| 01 | [Système et périmètre d'utilisation](01_project_overview.md) | Comprendre la chaîne de signaux, les points d'entrée et le périmètre d'utilisation | Obligatoire |
| 02 | [Environnement et sécurité](02_environment_and_safety.md) | Installer les dépendances du PC et examiner les limites de sécurité et de sortie | Obligatoire |
| 03 | [Connexions matérielles](03_hardware_connections.md) | Câbler l'ESP32-S3 ou la variante officielle QT Py/SAMD21 | Obligatoire ; choisissez une variante |
| 04 | [Compilation et programmation du micrologiciel](04_build_and_flash.md) | Compiler et programmer le micrologiciel pour l'environnement sélectionné | Obligatoire |
| 05 | [Lecture des données et visualisation](05_stream_and_visualize.md) | Afficher les données en direct et confirmer le bon fonctionnement de la connexion au PC | Obligatoire |
| 06 | [Acquisition des données CSV](06_capture_csv.md) | Enregistrer des données et examiner les statistiques de bruit | Recommandé |
| 07 | [Étalonnage à vide et correspondance actuelle des canaux](07_calibration_and_mapping.md) | Mettre à jour la ligne de base à vide et conserver la correspondance actuelle | Obligatoire après modification de l'assemblage ou dérive |
| 08 | [Comparaison au champ nul lors du remplacement d'une carte](08_compare_boards.md) | Comparer les données sans charge de différentes cartes 5X | Lors du remplacement d'une carte |
| 09 | [Réponses normale et spatiale](09_model_inference.md) | Exécuter les modèles et interpréter correctement les sorties | Lors de l'utilisation de l'inférence |
| 10 | [Notification de glissement](10_slip_detection.md) | Exécuter la fonction de notification et comprendre la portée des alertes | Au besoin |
| 11 | [Entraînement des modèles](11_characterization_training.md) | Réentraîner les modèles avec vos propres données | Usage développeur |
| 12 | [Ressources de recherche et de développement de structures](12_upstream_research.md) | Examiner les prérequis des démonstrations robotiques et de VisuoSkin | Référence pour les développeurs |
| 13 | [Outils de structure et de microstructure](13_structure_and_microstructure.md) | Utiliser les scripts Blender et les ressources de microstructure | Usage développeur |
| 14 | [Problèmes courants et référence des commandes](14_troubleshooting_reference.md) | Résoudre les problèmes courants et rechercher des commandes | Référence |

## Ordre conseillé

- **Utilisation de base** : 01 → 02 → 03 → 04 → 05.
- **Acquisition des données et utilisation des modèles** : 01 → 02 → 03 → 04 → 05 → 06 → 07 → 09.
- **Remplacement d'une carte PCB 5X** : terminez l'étape 07, réalisez l'étape 08, puis réétalonnez et confirmez les directions d'appui.
- **Notification de glissement** : terminez l'étape 07, puis passez à l'étape 10.
- **Développement et entraînement** : effectuez les étapes 01 à 05, puis consultez les étapes 11 à 13 selon vos besoins.
- **Dépannage** : consultez l'étape 14.

