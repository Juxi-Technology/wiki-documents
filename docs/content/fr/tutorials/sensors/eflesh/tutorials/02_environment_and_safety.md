---
title: "Étape 02 : Préparer l'environnement d'exécution et les limites de sécurité"
description: "Installer les dépendances de l'hôte et examiner les limites de sécurité liées à l'alimentation, aux aimants et aux sorties des modèles."
---

# Étape 02 : Préparer l'environnement d'exécution et les limites de sécurité

> **Objectif** : Installer les dépendances de l'hôte et examiner les limites de sécurité liées à l'alimentation, aux aimants et aux sorties des modèles.
>
> **Avant de commencer** : Terminer l'étape 01 et comprendre les composants du système.
>
> **État final** : Les dépendances de l'hôte sont installées, vous avez compris que VDD doit être à 3,3 V uniquement, et les sorties des modèles peuvent être interprétées correctement.

[Retour au sommaire des tutoriels](README.md)

## 3. Environnement du PC

Windows est pris en charge. Python 3.10 est recommandé. Installez :

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

La compilation du micrologiciel nécessite PlatformIO 6. PlatformIO télécharge la plateforme, le framework et le compilateur nécessaires lors de la première compilation. Les scripts Blender nécessitent une installation distincte de Blender et s'exécutent dans l'environnement Python de Blender.

## 16. Sécurité et limites

- Raccordez VDD à **3,3 V uniquement**, jamais à 5 V.
- Les aimants N52 sont encapsulés et ne nécessitent aucune alimentation. Ne les démontez pas, ne les chauffez pas et ne les percez pas. Tenez-les à l'écart des enfants, des cartes magnétiques, des implants médicaux et des dispositifs sensibles aux champs magnétiques.
- Les moteurs, les encodeurs magnétiques, les haut-parleurs, les outils magnétiques puissants et les matériaux ferromagnétiques peuvent perturber les relevés.
- La réponse normale n'est pas une valeur étalonnée en newtons ou en grammes. La réponse spatiale ne constitue pas une base pour le positionnement ou la mesure dimensionnelle. Une alerte de glissement seule ne prouve pas un glissement réel et ne doit pas servir de signal de commande d'un actionneur.
- L'inférence embarquée des modèles, les alarmes de glissement embarquées, le transfert de données Wi-Fi/BLE et la commande de pince ne sont pas fournis.

## Vérifications de fin d'étape

- [ ] Python et les dépendances de l'hôte sont installés
- [ ] Vous avez confirmé que VDD doit être à 3,3 V uniquement, jamais à 5 V
- [ ] Vous avez confirmé que la sortie du modèle normal n'est pas une valeur étalonnée en N ou g

## Étape suivante

- Tutoriel suivant : [Étape 03 : Connecter le matériel (variante ESP32-S3 et variante officielle QT Py/SAMD21)](03_hardware_connections.md)
- Tutoriel précédent : [Étape 01 : Comprendre le système eFlesh et son périmètre d'utilisation](01_project_overview.md)
