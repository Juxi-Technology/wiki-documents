---
title: "Étape 09 : Exécuter l'inférence de force normale et de position spatiale"
description: "Charger les points de contrôle MLP128 sur le PC et comprendre la signification, le statut et les limites des deux types de sortie."
---

# Étape 09 : Exécuter l'inférence de force normale et de position spatiale

> **Objectif** : Charger les points de contrôle MLP128 sur le PC et comprendre la signification, le statut et les limites des deux types de sortie.
>
> **Avant de commencer** : Terminer l'étape 07. La configuration d'exécution et les points de contrôle des modèles sont disponibles, et le port local réel est renseigné.
>
> **État final** : L'inférence s'exécute et peut enregistrer un fichier CSV ; la sortie normale est utilisée comme réponse relative et la sortie spatiale est réservée à l'observation en recherche.

[Retour au sommaire des tutoriels](README.md)

## 9. Réponses normale et spatiale

```powershell
# Run normal and spatial models until Ctrl+C
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25 --csv data\live_characterization.csv

# Run for 10 seconds
python scripts\run_characterization.py --port COMx --model both --seconds 10
```

Pour le modèle normal uniquement, remplacez `--model both` par `--model normal`. Pour le modèle spatial uniquement, utilisez `--model spatial`.

Le programme lit 15 axes magnétiques, applique l'ordre et les signes configurés, soustrait la ligne de base à vide et produit une réponse normale unidimensionnelle ou une réponse spatiale tridimensionnelle. Les modèles s'exécutent sur le PC ; la carte de développement acquiert uniquement les signaux magnétiques.

- **Réponse normale** : la valeur augmente pendant un appui et diminue après le relâchement. Elle n'est pas convertie en newtons ou en grammes. Utilisez-la pour la direction de l'appui et la variation relative, et non comme une valeur de force étalonnée.
- **Réponse spatiale** : la sortie est une variation `x/y/z` sur trois axes destinée à l'observation en recherche. Aucune correspondance fiable entre la position et une valeur numérique n'a été établie. Ne l'utilisez ni pour mesurer des dimensions, ni pour un positionnement précis, ni pour une commande en boucle fermée.

Lorsque `--csv` est défini, le fichier de prédiction contient l'horodatage, 15 deltas mis en correspondance, la sortie normale et les valeurs spatiales `x/y/z`.

## Vérifications de fin d'étape

- [ ] Le modèle normal ou les deux modèles s'exécutent
- [ ] Le CSV contient l'horodatage, 15 deltas mis en correspondance et les sorties des modèles
- [ ] La sortie normale n'est pas interprétée en N/g et la sortie spatiale n'est pas assimilée à des coordonnées étalonnées

## Étape suivante

- Tutoriel suivant : [Étape 10 : Utiliser la notification de glissement et comprendre la portée des alertes](10_slip_detection.md)
- Tutoriel précédent : [Étape 08 : Comparer les lignes de base au champ nul des cartes 5X](08_compare_boards.md)
