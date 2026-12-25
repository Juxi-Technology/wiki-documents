---
title: "Étape 12 : Comprendre l'entraînement au glissement en amont et le code de recherche VisuoSkin"
description: "Identifier le code qui relève de projets de recherche amont et les infrastructures externes de robotique et d'entraînement qu'il nécessite."
---

# Étape 12 : Comprendre l'entraînement au glissement en amont et le code de recherche VisuoSkin

> **Objectif** : Identifier quels codes font partie des projets de recherche amont et quelles infrastructures externes de robotique et d'entraînement ils nécessitent.
>
> **Avant de commencer** : Terminer l'étape 01. Ce parcours de recherche est facultatif et ne nécessite aucun environnement robotique existant.
>
> **État final** : La démonstration de glissement en amont et VisuoSkin ne sont pas des fonctions activables en un clic pour la configuration ESP32-S3 actuelle à flux unique.

[Retour au sommaire des tutoriels](README.md)

## 12. Ressources amont de recherche et de développement de structures

La démonstration robotique dans `slip_detection/` nécessite un robot Stretch, des caméras, les services AnySkin/reskin, `openteach` et d'autres infrastructures externes. `visuoskin/` est un module distinct de recherche sur les politiques visuotactiles. Sa configuration par défaut nécessite quatre vues de caméra, deux capteurs tactiles à 15 dimensions, des démonstrations xArm et un GPU ; elle ne contient pas de poids de la politique prêts à l'emploi. Ces ressources sont destinées aux développeurs et ne font pas partie de l'utilisation quotidienne.

## Vérifications de fin d'étape

- [ ] Les services externes et les dépendances requis par la démonstration Stretch sont compris
- [ ] Les exigences par défaut de VisuoSkin en matière de caméras multiples, de deux capteurs tactiles et de données robotiques sont comprises
- [ ] Le code sans points de contrôle de la politique n'est pas considéré comme une fonction prête à déployer

## Étape suivante

- Tutoriel suivant : [Étape 13 : Utiliser les outils Blender de structure et les ressources officielles de microstructure](13_structure_and_microstructure.md)
- Tutoriel précédent : [Étape 11 : Entraîner les modèles officiels de caractérisation](11_characterization_training.md)
