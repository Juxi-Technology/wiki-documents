---
title: "Étape 10 : Utiliser la notification de glissement et comprendre la portée des alertes"
description: "Exécuter la fonction de notification de glissement et comprendre qu'une alerte indique uniquement une perturbation mécanique."
---

# Étape 10 : Utiliser la notification de glissement et comprendre la portée des alertes

> **Objectif** : Exécuter la fonction de notification de glissement et comprendre qu'une alerte indique uniquement une perturbation mécanique.
>
> **Avant de commencer** : Terminer l'étape 07, avec le système étalonné et le fichier du classifieur de glissement disponible.
>
> **État final** : La fonction de notification de glissement s'exécute ; les alertes ne commandent pas de pince et ne prouvent pas à elles seules un glissement réel.

[Retour au sommaire des tutoriels](README.md)

## 10. Notification de glissement

```powershell
python scripts\run_slip.py --port COMx --seconds 10 --csv data\live_slip.csv
```

Le programme lit 15 axes magnétiques, applique un lissage et une fenêtre temporelle, puis émet une notification de glissement côté PC. Lors d'une alerte, le terminal affiche `SLIP ALARM` et consigne le résultat dans le fichier CSV indiqué.

Utilisation :

- Cette fonction signale une variation rapide de l'état de contact. Elle ne doit pas continuer à alerter lorsque l'objet est immobile ou tenu normalement.
- Des appuis forts, des relâchements rapides ou des impacts peuvent aussi déclencher une alerte. Une alerte signifie qu'une perturbation notable a été détectée ; elle ne prouve pas à elle seule qu'un objet glisse.
- Le programme n'est relié à aucune pince et ne la commande pas. N'utilisez pas directement son alerte pour ouvrir une pince, déclencher un arrêt d'urgence ou piloter un autre actionneur.
- Pour une tâche de préhension donnée, observez le comportement des alertes dans les conditions réelles de vitesse, de force et de matériau de contact avant de décider de l'utiliser.

## Vérifications de fin d'étape

- [ ] Le script lit la configuration et exécute l'inférence à 50 Hz
- [ ] Les appuis forts peuvent aussi déclencher des alarmes
- [ ] L'alerte n'est pas reliée directement à un actionneur

## Étape suivante

- Tutoriel suivant : [Étape 11 : Entraîner les modèles officiels de caractérisation](11_characterization_training.md)
- Tutoriel précédent : [Étape 09 : Exécuter l'inférence de force normale et de position spatiale](09_model_inference.md)
