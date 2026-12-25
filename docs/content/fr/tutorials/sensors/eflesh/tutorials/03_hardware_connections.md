---
title: "Étape 03 : Connecter le matériel (variante ESP32-S3 et variante officielle QT Py/SAMD21)"
description: "Connecter la carte PCB 5X, l'alimentation et le PC pour la carte contrôleur sélectionnée."
---

# Étape 03 : Connecter le matériel (variante ESP32-S3 et variante officielle QT Py/SAMD21)

> **Objectif** : Connecter la carte PCB 5X, l'alimentation et le PC pour la carte contrôleur sélectionnée.
>
> **Avant de commencer** : Terminer l'étape 02 et préparer la carte PCB 5X, la carte contrôleur, le câble et le câble USB de données.
>
> **État final** : Une variante de contrôleur est sélectionnée, le câblage a été vérifié et le PC détecte le port série correspondant.

[Retour au sommaire des tutoriels](README.md)

## 4. Connexions matérielles

Dans les commandes ci-dessous, `COMx` est un espace réservé pour le port série réel affiché dans le Gestionnaire de périphériques, par exemple `COM3`. La configuration fournie utilise `port: null` et ne présélectionne aucun port pour un ordinateur particulier.

### 4.1 ESP32-S3 Super Mini

Utilisez les broches I²C par défaut de la variante Arduino `esp32s3` :

| Carte PCB 5X J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **3,3 V uniquement ; jamais 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

Vérifiez les noms des signaux et l'ordre des broches plutôt que de vous fier à la couleur des fils. Le micrologiciel fourni communique via l'USB natif avec l'identifiant `VID:PID=303A:1001`. Coupez l'alimentation avant de remplacer la carte PCB 5X.

### 4.2 Variante officielle QT Py SAMD21

Utilisez une carte Adafruit QT Py SAMD21 (produit 4600) ou Trinket M0. Reliez la carte PCB 5X à la carte contrôleur avec un câble Qwiic/STEMMA, puis reliez la carte contrôleur au PC avec un câble USB-C. Sur cette variante, le micrologiciel utilise automatiquement le chemin officiel `SERIAL_PORT_USBVIRTUAL`.

## Vérifications de fin d'étape

- [ ] La variante ESP32-S3 Super Mini ou la variante officielle QT Py/SAMD21 est sélectionnée
- [ ] Les broches I²C, la masse commune et l'alimentation 3,3 V ont été vérifiées
- [ ] Le port série local réel est identifié et vous avez confirmé que COMx n'est qu'un espace réservé

## Étape suivante

- Tutoriel suivant : [Étape 04 : Compiler et programmer le micrologiciel pour les deux variantes](04_build_and_flash.md)
- Tutoriel précédent : [Étape 02 : Préparer l'environnement d'exécution et les limites de sécurité](02_environment_and_safety.md)
